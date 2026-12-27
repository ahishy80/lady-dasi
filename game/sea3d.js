/* 3D window of the game. uses three.js r162, MIT licence, Copyright 2010-2024 three.js authors */
var SEA3D=(()=>{var jl=Object.defineProperty;var Hp=Object.getOwnPropertyDescriptor;var Wp=Object.getOwnPropertyNames;var Xp=Object.prototype.hasOwnProperty;var qp=(s,t)=>{for(var e in t)jl(s,e,{get:t[e],enumerable:!0})},Yp=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Wp(t))!Xp.call(s,i)&&i!==e&&jl(s,i,{get:()=>t[i],enumerable:!(n=Hp(t,i))||n.enumerable});return s};var Zp=s=>Yp(jl({},"__esModule",{value:!0}),s);var yy={};qp(yy,{ok:()=>Ea,open:()=>vy});var $p=0,od=1,Jp=2;var Yf=1,Ru=2,Ns=3,gr=0,yn=1,ie=2,as=0,Bo=1,ad=2,cd=3,ld=4,Pu=5,Wr=100,Kp=101,jp=102,hd=103,ud=104,Iu=200,Lu=201,Qp=202,t0=203,ka=204,Ga=205,e0=206,n0=207,i0=208,s0=209,r0=210,o0=211,a0=212,c0=213,l0=214,h0=0,u0=1,d0=2,el=3,f0=4,p0=5,m0=6,g0=7,Zf=0,x0=1,v0=2,cs=0,y0=1,_0=2,M0=3,b0=4,w0=5,S0=6,E0=7,dd="attached",A0="detached",$f=300,Vo=301,Ho=302,Oh=303,Bh=304,Ll=306,Va=1e3,ki=1001,kh=1002,xn=1003,fd=1004;var Ra=1005;var mn=1006,Ql=1007;var Fs=1008;var ls=1009,T0=1010,C0=1011,Du=1012,Jf=1013,mr=1014,Gi=1015,Zr=1016,Kf=1017,jf=1018,qr=1020,R0=1021,zn=1023,P0=1024,I0=1025,Yr=1026,Wo=1027,Qf=1028,tp=1029,L0=1030,ep=1031,np=1033,th=33776,eh=33777,nh=33778,ih=33779,pd=35840,md=35841,gd=35842,xd=35843,ip=36196,vd=37492,yd=37496,_d=37808,Md=37809,bd=37810,wd=37811,Sd=37812,Ed=37813,Ad=37814,Td=37815,Cd=37816,Rd=37817,Pd=37818,Id=37819,Ld=37820,Dd=37821,sh=36492,Nd=36494,Fd=36495,D0=36283,Ud=36284,zd=36285,Od=36286;var nl=2300,il=2301,rh=2302,Bd=2400,kd=2401,Gd=2402;var N0=3200,F0=3201,sp=0,U0=1,pr="",rs="srgb",us="srgb-linear",Nu="display-p3",Dl="display-p3-linear",sl="linear",Re="srgb",rl="rec709",ol="p3";var vo=7680;var Vd=519,z0=512,O0=513,B0=514,rp=515,k0=516,G0=517,V0=518,H0=519,Hd=35044;var al="300 es",Gh=1035,Us=2e3,cl=2001,xr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oh=Math.PI/180,Vh=180/Math.PI;function to(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[s&255]+An[s>>8&255]+An[s>>16&255]+An[s>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function vn(s,t,e){return Math.max(t,Math.min(e,s))}function W0(s,t){return(s%t+t)%t}function ah(s,t,e){return(1-e)*s+e*t}function Wd(s){return(s&s-1)===0&&s!==0}function Hh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Pa(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Zn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var bt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],y=i[0],m=i[3],p=i[6],v=i[1],x=i[4],_=i[7],b=i[2],w=i[5],E=i[8];return r[0]=o*y+a*v+c*b,r[3]=o*m+a*x+c*w,r[6]=o*p+a*_+c*E,r[1]=l*y+h*v+d*b,r[4]=l*m+h*x+d*w,r[7]=l*p+h*_+d*E,r[2]=f*y+u*v+g*b,r[5]=f*m+u*x+g*w,r[8]=f*p+u*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,u=l*r-o*c,g=e*d+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(i*l-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=f*y,t[4]=(h*e-i*c)*y,t[5]=(i*r-a*e)*y,t[6]=u*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ch.makeScale(t,e)),this}rotate(t){return this.premultiply(ch.makeRotation(-t)),this}translate(t,e){return this.premultiply(ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ch=new jt;function op(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ll(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function X0(){let s=ll("canvas");return s.style.display="block",s}var Xd={};function q0(s){s in Xd||(Xd[s]=!0,console.warn(s))}var qd=new jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Yd=new jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ac={[us]:{transfer:sl,primaries:rl,toReference:s=>s,fromReference:s=>s},[rs]:{transfer:Re,primaries:rl,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Dl]:{transfer:sl,primaries:ol,toReference:s=>s.applyMatrix3(Yd),fromReference:s=>s.applyMatrix3(qd)},[Nu]:{transfer:Re,primaries:ol,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Yd),fromReference:s=>s.applyMatrix3(qd).convertLinearToSRGB()}},Y0=new Set([us,Dl]),ve={enabled:!0,_workingColorSpace:us,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Y0.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Ac[t].toReference,i=Ac[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Ac[s].primaries},getTransfer:function(s){return s===pr?sl:Ac[s].transfer}};function ko(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lh(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var yo,hl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{yo===void 0&&(yo=ll("canvas")),yo.width=t.width,yo.height=t.height;let n=yo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=yo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ll("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ko(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ko(e[n]/255)*255):e[n]=ko(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Z0=0,ul=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=to(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(hh(i[o].image)):r.push(hh(i[o]))}else r=hh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function hh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $0=0,di=class s extends xr{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ki,i=ki,r=mn,o=Fs,a=zn,c=ls,l=s.DEFAULT_ANISOTROPY,h=pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=to(),this.name="",this.source=new ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$f)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Va:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case kh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Va:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case kh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=$f;di.DEFAULT_ANISOTROPY=1;var pe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,_=(u+1)/2,b=(p+1)/2,w=(h+f)/4,E=(d+y)/4,A=(g+m)/4;return x>_&&x>b?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=E/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=A/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=E/r,i=A/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-y)/v,this.z=(f-h)/v,this.w=Math.acos((l+u+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wh=class extends xr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new di(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ul(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vi=class extends Wh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},dl=class extends di{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xh=class extends di{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var se=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],f=r[o+0],u=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=y;return}if(d!==y||c!==f||l!==u||h!==g){let m=1-a,p=c*f+l*u+h*g+d*y,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let b=Math.sqrt(x),w=Math.atan2(b,p*v);m=Math.sin(m*w)/b,a=Math.sin(a*w)/b}let _=a*v;if(c=c*m+f*_,l=l*m+u*_,h=h*m+g*_,d=d*m+y*_,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*u-l*f,t[e+1]=c*g+h*f+l*d-a*u,t[e+2]=l*g+h*u+a*f-c*d,t[e+3]=h*g-a*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),f=c(n/2),u=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uh.copy(this).projectOnVector(t),this.sub(uh)}reflect(t){return this.sub(uh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new H,Zd=new se,Ai=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tc.copy(n.boundingBox)),Tc.applyMatrix4(t.matrixWorld),this.union(Tc)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ia),Cc.subVectors(this.max,Ia),_o.subVectors(t.a,Ia),Mo.subVectors(t.b,Ia),bo.subVectors(t.c,Ia),cr.subVectors(Mo,_o),lr.subVectors(bo,Mo),zr.subVectors(_o,bo);let e=[0,-cr.z,cr.y,0,-lr.z,lr.y,0,-zr.z,zr.y,cr.z,0,-cr.x,lr.z,0,-lr.x,zr.z,0,-zr.x,-cr.y,cr.x,0,-lr.y,lr.x,0,-zr.y,zr.x,0];return!dh(e,_o,Mo,bo,Cc)||(e=[1,0,0,0,1,0,0,0,1],!dh(e,_o,Mo,bo,Cc))?!1:(Rc.crossVectors(cr,lr),e=[Rc.x,Rc.y,Rc.z],dh(e,_o,Mo,bo,Cc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Rs=[new H,new H,new H,new H,new H,new H,new H,new H],Ui=new H,Tc=new Ai,_o=new H,Mo=new H,bo=new H,cr=new H,lr=new H,zr=new H,Ia=new H,Cc=new H,Rc=new H,Or=new H;function dh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Or.fromArray(s,r);let a=i.x*Math.abs(Or.x)+i.y*Math.abs(Or.y)+i.z*Math.abs(Or.z),c=t.dot(Or),l=e.dot(Or),h=n.dot(Or);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var J0=new Ai,La=new H,fh=new H,hs=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):J0.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(La,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(fh)),this.expandByPoint(La.copy(t.center).sub(fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ps=new H,ph=new H,Pc=new H,hr=new H,mh=new H,Ic=new H,gh=new H,Ha=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ps.copy(this.origin).addScaledVector(this.direction,e),Ps.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ph.copy(t).add(e).multiplyScalar(.5),Pc.copy(e).sub(t).normalize(),hr.copy(this.origin).sub(ph);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Pc),a=hr.dot(this.direction),c=-hr.dot(Pc),l=hr.lengthSq(),h=Math.abs(1-o*o),d,f,u,g;if(h>0)if(d=o*c-a,f=o*a-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let y=1/h;d*=y,f*=y,u=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ph).addScaledVector(Pc,f),u}intersectSphere(t,e){Ps.subVectors(t.center,this.origin);let n=Ps.dot(this.direction),i=Ps.dot(Ps)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ps)!==null}intersectTriangle(t,e,n,i,r){mh.subVectors(e,t),Ic.subVectors(n,t),gh.crossVectors(mh,Ic);let o=this.direction.dot(gh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hr.subVectors(this.origin,t);let c=a*this.direction.dot(Ic.crossVectors(hr,Ic));if(c<0)return null;let l=a*this.direction.dot(mh.cross(hr));if(l<0||c+l>o)return null;let h=-a*hr.dot(gh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class s{constructor(t,e,n,i,r,o,a,c,l,h,d,f,u,g,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,f,u,g,y,m)}set(t,e,n,i,r,o,a,c,l,h,d,f,u,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/wo.setFromMatrixColumn(t,0).length(),r=1/wo.setFromMatrixColumn(t,1).length(),o=1/wo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,g=a*h,y=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,u=c*d,g=l*h,y=l*d;e[0]=f+y*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,u=c*d,g=l*h,y=l*d;e[0]=f-y*a,e[4]=-o*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,u=o*d,g=a*h,y=a*d;e[0]=c*h,e[4]=g*l-u,e[8]=f*l+y,e[1]=c*d,e[5]=y*l+f,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,u=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-f*d,e[8]=g*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+g,e[10]=f-y*d}else if(t.order==="XZY"){let f=o*c,u=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+y,e[5]=o*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(K0,t,j0)}lookAt(t,e,n){let i=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),ur.crossVectors(n,hi),ur.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),ur.crossVectors(n,hi)),ur.normalize(),Lc.crossVectors(hi,ur),i[0]=ur.x,i[4]=Lc.x,i[8]=hi.x,i[1]=ur.y,i[5]=Lc.y,i[9]=hi.y,i[2]=ur.z,i[6]=Lc.z,i[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],y=n[6],m=n[10],p=n[14],v=n[3],x=n[7],_=n[11],b=n[15],w=i[0],E=i[4],A=i[8],C=i[12],M=i[1],S=i[5],P=i[9],U=i[13],I=i[2],z=i[6],L=i[10],k=i[14],G=i[3],V=i[7],$=i[11],tt=i[15];return r[0]=o*w+a*M+c*I+l*G,r[4]=o*E+a*S+c*z+l*V,r[8]=o*A+a*P+c*L+l*$,r[12]=o*C+a*U+c*k+l*tt,r[1]=h*w+d*M+f*I+u*G,r[5]=h*E+d*S+f*z+u*V,r[9]=h*A+d*P+f*L+u*$,r[13]=h*C+d*U+f*k+u*tt,r[2]=g*w+y*M+m*I+p*G,r[6]=g*E+y*S+m*z+p*V,r[10]=g*A+y*P+m*L+p*$,r[14]=g*C+y*U+m*k+p*tt,r[3]=v*w+x*M+_*I+b*G,r[7]=v*E+x*S+_*z+b*V,r[11]=v*A+x*P+_*L+b*$,r[15]=v*C+x*U+_*k+b*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+r*c*d-i*l*d-r*a*f+n*l*f+i*a*u-n*c*u)+y*(+e*c*u-e*l*f+r*o*f-i*o*u+i*l*h-r*c*h)+m*(+e*l*d-e*a*u-r*o*d+n*o*u+r*a*h-n*l*h)+p*(-i*a*h-e*c*d+e*a*f+i*o*d-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],y=t[13],m=t[14],p=t[15],v=d*m*l-y*f*l+y*c*u-a*m*u-d*c*p+a*f*p,x=g*f*l-h*m*l-g*c*u+o*m*u+h*c*p-o*f*p,_=h*y*l-g*d*l+g*a*u-o*y*u-h*a*p+o*d*p,b=g*d*c-h*y*c-g*a*f+o*y*f+h*a*m-o*d*m,w=e*v+n*x+i*_+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=v*E,t[1]=(y*f*r-d*m*r-y*i*u+n*m*u+d*i*p-n*f*p)*E,t[2]=(a*m*r-y*c*r+y*i*l-n*m*l-a*i*p+n*c*p)*E,t[3]=(d*c*r-a*f*r-d*i*l+n*f*l+a*i*u-n*c*u)*E,t[4]=x*E,t[5]=(h*m*r-g*f*r+g*i*u-e*m*u-h*i*p+e*f*p)*E,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*p-e*c*p)*E,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*u+e*c*u)*E,t[8]=_*E,t[9]=(g*d*r-h*y*r-g*n*u+e*y*u+h*n*p-e*d*p)*E,t[10]=(o*y*r-g*a*r+g*n*l-e*y*l-o*n*p+e*a*p)*E,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*u-e*a*u)*E,t[12]=b*E,t[13]=(h*y*i-g*d*i+g*n*f-e*y*f-h*n*m+e*d*m)*E,t[14]=(g*a*i-o*y*i-g*n*c+e*y*c+o*n*m-e*a*m)*E,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,u=r*h,g=r*d,y=o*h,m=o*d,p=a*d,v=c*l,x=c*h,_=c*d,b=n.x,w=n.y,E=n.z;return i[0]=(1-(y+p))*b,i[1]=(u+_)*b,i[2]=(g-x)*b,i[3]=0,i[4]=(u-_)*w,i[5]=(1-(f+p))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(g+x)*E,i[9]=(m-v)*E,i[10]=(1-(f+y))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=wo.set(i[0],i[1],i[2]).length(),o=wo.set(i[4],i[5],i[6]).length(),a=wo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],zi.copy(this);let l=1/r,h=1/o,d=1/a;return zi.elements[0]*=l,zi.elements[1]*=l,zi.elements[2]*=l,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=d,zi.elements[9]*=d,zi.elements[10]*=d,e.setFromRotationMatrix(zi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Us){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),u,g;if(a===Us)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===cl)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Us){let c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(o-r),f=(e+t)*l,u=(n+i)*h,g,y;if(a===Us)g=(o+r)*d,y=-2*d;else if(a===cl)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wo=new H,zi=new Gt,K0=new H(0,0,0),j0=new H(1,1,1),ur=new H,Lc=new H,hi=new H,$d=new Gt,Jd=new se,Ve=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var fl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Q0=0,Kd=new H,So=new se,Is=new Gt,Dc=new H,Da=new H,tm=new H,em=new se,jd=new H(1,0,0),Qd=new H(0,1,0),tf=new H(0,0,1),nm={type:"added"},im={type:"removed"},xh={type:"childadded",child:null},vh={type:"childremoved",child:null},Rn=class s extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new H,e=new Ve,n=new se,i=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new jt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.multiply(So),this}rotateOnWorldAxis(t,e){return So.setFromAxisAngle(t,e),this.quaternion.premultiply(So),this}rotateX(t){return this.rotateOnAxis(jd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return Kd.copy(t).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dc.copy(t):Dc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(Da,Dc,this.up):Is.lookAt(Dc,Da,this.up),this.quaternion.setFromRotationMatrix(Is),i&&(Is.extractRotation(i.matrixWorld),So.setFromRotationMatrix(Is),this.quaternion.premultiply(So.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(nm),xh.child=t,this.dispatchEvent(xh),xh.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(im),vh.child=t,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Is.multiply(t.parent.matrixWorld)),t.applyMatrix4(Is),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Rn.DEFAULT_UP=new H(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new H,Ls=new H,yh=new H,Ds=new H,Eo=new H,Ao=new H,ef=new H,_h=new H,Mh=new H,bh=new H,Fo=class s{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Oi.subVectors(t,e),i.cross(Oi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Oi.subVectors(i,e),Ls.subVectors(n,e),yh.subVectors(t,e);let o=Oi.dot(Oi),a=Oi.dot(Ls),c=Oi.dot(yh),l=Ls.dot(Ls),h=Ls.dot(yh),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Ds)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ds.x),c.addScaledVector(o,Ds.y),c.addScaledVector(a,Ds.z),c)}static isFrontFacing(t,e,n,i){return Oi.subVectors(n,e),Ls.subVectors(t,e),Oi.cross(Ls).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),Ls.subVectors(this.a,this.b),Oi.cross(Ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Eo.subVectors(i,n),Ao.subVectors(r,n),_h.subVectors(t,n);let c=Eo.dot(_h),l=Ao.dot(_h);if(c<=0&&l<=0)return e.copy(n);Mh.subVectors(t,i);let h=Eo.dot(Mh),d=Ao.dot(Mh);if(h>=0&&d<=h)return e.copy(i);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Eo,o);bh.subVectors(t,r);let u=Eo.dot(bh),g=Ao.dot(bh);if(g>=0&&u<=g)return e.copy(r);let y=u*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ao,a);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return ef.subVectors(r,i),a=(d-h)/(d-h+(u-g)),e.copy(i).addScaledVector(ef,a);let p=1/(m+y+f);return o=y*p,a=f*p,e.copy(n).addScaledVector(Eo,o).addScaledVector(Ao,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},Nc={h:0,s:0,l:0};function wh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rs){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ve.workingColorSpace){if(t=W0(t,1),e=vn(e,0,1),n=vn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wh(o,r,t+1/3),this.g=wh(o,r,t),this.b=wh(o,r,t-1/3)}return ve.toWorkingColorSpace(this,i),this}setStyle(t,e=rs){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rs){let n=ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}copyLinearToSRGB(t){return this.r=lh(t.r),this.g=lh(t.g),this.b=lh(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rs){return ve.fromWorkingColorSpace(Tn.copy(this),t),Math.round(vn(Tn.r*255,0,255))*65536+Math.round(vn(Tn.g*255,0,255))*256+Math.round(vn(Tn.b*255,0,255))}getHexString(t=rs){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(Tn.copy(this),e);let n=Tn.r,i=Tn.g,r=Tn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=rs){ve.fromWorkingColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,i=Tn.b;return t!==rs?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(dr),this.setHSL(dr.h+t,dr.s+e,dr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(dr),t.getHSL(Nc);let n=ah(dr.h,Nc.h,e),i=ah(dr.s,Nc.s,e),r=ah(dr.l,Nc.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Yt;Yt.NAMES=ap;var sm=0,vr=class extends xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=to(),this.name="",this.type="Material",this.blending=Bo,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=Ga,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bo&&(n.blending=this.blending),this.side!==gr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==Wr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==el&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wa=class extends vr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new H,Fc=new bt,Ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return q0("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fc.fromBufferAttribute(this,e),Fc.applyMatrix3(t),this.setXY(e,Fc.x,Fc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pa(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Zn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pa(e,this.array)),e}setX(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pa(e,this.array)),e}setY(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pa(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pa(e,this.array)),e}setW(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Zn(e,this.array),n=Zn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Zn(e,this.array),n=Zn(n,this.array),i=Zn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Zn(e,this.array),n=Zn(n,this.array),i=Zn(i,this.array),r=Zn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hd&&(t.usage=this.usage),t}};var pl=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ml=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},rm=0,Si=new Gt,Sh=new Rn,To=new H,ui=new Ai,Na=new Ai,pn=new H,Ee=class s extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(op(t)?ml:pl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Na.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(ui.min,Na.min),ui.expandByPoint(pn),pn.addVectors(ui.max,Na.max),ui.expandByPoint(pn)):(ui.expandByPoint(Na.min),ui.expandByPoint(Na.max))}ui.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)pn.fromBufferAttribute(a,l),c&&(To.fromBufferAttribute(t,l),pn.add(To)),i=Math.max(i,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new H,c[A]=new H;let l=new H,h=new H,d=new H,f=new bt,u=new bt,g=new bt,y=new H,m=new H;function p(A,C,M){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,A),u.fromBufferAttribute(r,C),g.fromBufferAttribute(r,M),h.sub(l),d.sub(l),u.sub(f),g.sub(f);let S=1/(u.x*g.y-g.x*u.y);isFinite(S)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(S),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(S),a[A].add(y),a[C].add(y),a[M].add(y),c[A].add(m),c[C].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,C=v.length;A<C;++A){let M=v[A],S=M.start,P=M.count;for(let U=S,I=S+P;U<I;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let x=new H,_=new H,b=new H,w=new H;function E(A){b.fromBufferAttribute(i,A),w.copy(b);let C=a[A];x.copy(C),x.sub(b.multiplyScalar(b.dot(C))).normalize(),_.crossVectors(w,C);let S=_.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,S)}for(let A=0,C=v.length;A<C;++A){let M=v[A],S=M.start,P=M.count;for(let U=S,I=S+P;U<I;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,d=new H;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),u=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?u=c[y]*a.data.stride+a.offset:u=c[y]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new Ge(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nf=new Gt,Br=new Ha,Uc=new hs,sf=new H,Co=new H,Ro=new H,Po=new H,Eh=new H,zc=new H,Oc=new bt,Bc=new bt,kc=new bt,rf=new H,of=new H,af=new H,Gc=new H,Vc=new H,ht=class extends Rn{constructor(t=new Ee,e=new Wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){zc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Eh.fromBufferAttribute(d,t),o?zc.addScaledVector(Eh,h):zc.addScaledVector(Eh.sub(e),h))}e.add(zc)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(r),Br.copy(t.ray).recast(t.near),!(Uc.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Uc,sf)===null||Br.origin.distanceToSquared(sf)>(t.far-t.near)**2))&&(nf.copy(r).invert(),Br.copy(t.ray).applyMatrix4(nf),!(n.boundingBox!==null&&Br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Br)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,u.start),x=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=v,b=x;_<b;_+=3){let w=a.getX(_),E=a.getX(_+1),A=a.getX(_+2);i=Hc(this,p,t,n,l,h,d,w,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let m=g,p=y;m<p;m+=3){let v=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);i=Hc(this,o,t,n,l,h,d,v,x,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,u.start),x=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let _=v,b=x;_<b;_+=3){let w=_,E=_+1,A=_+2;i=Hc(this,p,t,n,l,h,d,w,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,u.start),y=Math.min(c.count,u.start+u.count);for(let m=g,p=y;m<p;m+=3){let v=m,x=m+1,_=m+2;i=Hc(this,o,t,n,l,h,d,v,x,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function om(s,t,e,n,i,r,o,a){let c;if(t.side===yn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===gr,a),c===null)return null;Vc.copy(a),Vc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Vc);return l<e.near||l>e.far?null:{distance:l,point:Vc.clone(),object:s}}function Hc(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Co),s.getVertexPosition(c,Ro),s.getVertexPosition(l,Po);let h=om(s,t,e,n,Co,Ro,Po,Gc);if(h){i&&(Oc.fromBufferAttribute(i,a),Bc.fromBufferAttribute(i,c),kc.fromBufferAttribute(i,l),h.uv=Fo.getInterpolation(Gc,Co,Ro,Po,Oc,Bc,kc,new bt)),r&&(Oc.fromBufferAttribute(r,a),Bc.fromBufferAttribute(r,c),kc.fromBufferAttribute(r,l),h.uv1=Fo.getInterpolation(Gc,Co,Ro,Po,Oc,Bc,kc,new bt)),o&&(rf.fromBufferAttribute(o,a),of.fromBufferAttribute(o,c),af.fromBufferAttribute(o,l),h.normal=Fo.getInterpolation(Gc,Co,Ro,Po,rf,of,af,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};Fo.getNormal(Co,Ro,Po,d.normal),h.face=d}return h}var re=class s extends Ee{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function g(y,m,p,v,x,_,b,w,E,A,C){let M=_/E,S=b/A,P=_/2,U=b/2,I=w/2,z=E+1,L=A+1,k=0,G=0,V=new H;for(let $=0;$<L;$++){let tt=$*S-U;for(let ut=0;ut<z;ut++){let J=ut*M-P;V[y]=J*v,V[m]=tt*x,V[p]=I,l.push(V.x,V.y,V.z),V[y]=0,V[m]=0,V[p]=w>0?1:-1,h.push(V.x,V.y,V.z),d.push(ut/E),d.push(1-$/A),k+=1}}for(let $=0;$<A;$++)for(let tt=0;tt<E;tt++){let ut=f+tt+z*$,J=f+tt+z*($+1),X=f+(tt+1)+z*($+1),j=f+(tt+1)+z*$;c.push(ut,J,j),c.push(J,X,j),G+=6}a.addGroup(u,G,C),u+=G,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xo(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Un(s){let t={};for(let e=0;e<s.length;e++){let n=Xo(s[e]);for(let i in n)t[i]=n[i]}return t}function am(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function cp(s){return s.getRenderTarget()===null?s.outputColorSpace:ve.workingColorSpace}var cm={clone:Xo,merge:Un},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends vr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xo(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},gl=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Us}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fr=new H,cf=new bt,lf=new bt,Cn=class extends gl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vh*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fr.x,fr.y).multiplyScalar(-t/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fr.x,fr.y).multiplyScalar(-t/fr.z)}getViewSize(t,e){return this.getViewBounds(t,cf,lf),e.subVectors(lf,cf)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oh*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Io=-90,Lo=1,qh=class extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Cn(Io,Lo,t,e);i.layers=this.layers,this.add(i);let r=new Cn(Io,Lo,t,e);r.layers=this.layers,this.add(r);let o=new Cn(Io,Lo,t,e);o.layers=this.layers,this.add(o);let a=new Cn(Io,Lo,t,e);a.layers=this.layers,this.add(a);let c=new Cn(Io,Lo,t,e);c.layers=this.layers,this.add(c);let l=new Cn(Io,Lo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Us)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===cl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xl=class extends di{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Vo,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yh=class extends Vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new xl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new re(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Xo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:as});r.uniforms.tEquirect.value=e;let o=new ht(i,r),a=e.minFilter;return e.minFilter===Fs&&(e.minFilter=mn),new qh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Ah=new H,um=new H,dm=new jt,Bi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ah.subVectors(n,e).cross(um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ah),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dm.getNormalMatrix(t),i=this.coplanarPoint(Ah).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},kr=new hs,Wc=new H,Xa=class{constructor(t=new Bi,e=new Bi,n=new Bi,i=new Bi,r=new Bi,o=new Bi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Us){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],f=i[7],u=i[8],g=i[9],y=i[10],m=i[11],p=i[12],v=i[13],x=i[14],_=i[15];if(n[0].setComponents(c-r,f-l,m-u,_-p).normalize(),n[1].setComponents(c+r,f+l,m+u,_+p).normalize(),n[2].setComponents(c+o,f+h,m+g,_+v).normalize(),n[3].setComponents(c-o,f-h,m-g,_-v).normalize(),n[4].setComponents(c-a,f-d,m-y,_-x).normalize(),e===Us)n[5].setComponents(c+a,f+d,m+y,_+x).normalize();else if(e===cl)n[5].setComponents(a,d,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(t){return kr.center.set(0,0,0),kr.radius=.7071067811865476,kr.applyMatrix4(t.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Wc.x=i.normal.x>0?t.max.x:t.min.x,Wc.y=i.normal.y>0?t.max.y:t.min.y,Wc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lp(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function fm(s,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let d=l.array,f=l.usage,u=d.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,d,f),l.onUploadCallback();let y;if(d instanceof Float32Array)y=s.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)y=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=s.SHORT;else if(d instanceof Uint32Array)y=s.UNSIGNED_INT;else if(d instanceof Int32Array)y=s.INT;else if(d instanceof Int8Array)y=s.BYTE;else if(d instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,d){let f=h.array,u=h._updateRange,g=h.updateRanges;if(s.bindBuffer(d,l),u.count===-1&&g.length===0&&s.bufferSubData(d,0,f),g.length!==0){for(let y=0,m=g.length;y<m;y++){let p=g[y];e?s.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}u.count!==-1&&(e?s.bufferSubData(d,u.offset*f.BYTES_PER_ELEMENT,f,u.offset,u.count):s.bufferSubData(d,u.offset*f.BYTES_PER_ELEMENT,f.subarray(u.offset,u.offset+u.count)),u.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,i(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var $n=class s extends Ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,f=e/c,u=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let x=0;x<l;x++){let _=x*d-r;g.push(_,-v,0),y.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let x=v+l*p,_=v+l*(p+1),b=v+1+l*(p+1),w=v+1+l*p;u.push(x,_,w),u.push(_,b,w)}this.setIndex(u),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(y,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,Om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`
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
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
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
}`,n1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,i1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o1=`uniform bool receiveShadow;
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
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,c1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d1=`PhysicalMaterial material;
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
#endif`,f1=`struct PhysicalMaterial {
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
}`,p1=`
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,_1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,M1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S1=`#if defined( USE_POINTS_UV )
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
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R1=`#ifdef USE_MORPHNORMALS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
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
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,L1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q1=`float getShadowMask() {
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
}`,t2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e2=`#ifdef USE_SKINNING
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
#endif`,n2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i2=`#ifdef USE_SKINNING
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
#endif`,s2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c2=`#ifdef USE_TRANSMISSION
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
#endif`,l2=`#ifdef USE_TRANSMISSION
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
#endif`,h2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m2=`uniform sampler2D t2D;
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
}`,g2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_2=`#include <common>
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
}`,M2=`#if DEPTH_PACKING == 3200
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
}`,b2=`#define DISTANCE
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
}`,w2=`#define DISTANCE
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
}`,S2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A2=`uniform float scale;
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
}`,T2=`uniform vec3 diffuse;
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
}`,C2=`#include <common>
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
}`,R2=`uniform vec3 diffuse;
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
}`,P2=`#define LAMBERT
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
}`,I2=`#define LAMBERT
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
}`,L2=`#define MATCAP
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
}`,D2=`#define MATCAP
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
}`,N2=`#define NORMAL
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
}`,F2=`#define NORMAL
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
}`,U2=`#define PHONG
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
}`,z2=`#define PHONG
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
}`,O2=`#define STANDARD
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
}`,B2=`#define STANDARD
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
}`,k2=`#define TOON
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
}`,G2=`#define TOON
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
}`,V2=`uniform float size;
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
}`,H2=`uniform vec3 diffuse;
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
}`,W2=`#include <common>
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
}`,X2=`uniform vec3 color;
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
}`,q2=`uniform float rotation;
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
}`,Y2=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:xm,alphatest_fragment:vm,alphatest_pars_fragment:ym,aomap_fragment:_m,aomap_pars_fragment:Mm,batching_pars_vertex:bm,batching_vertex:wm,begin_vertex:Sm,beginnormal_vertex:Em,bsdfs:Am,iridescence_fragment:Tm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Lm,color_fragment:Dm,color_pars_fragment:Nm,color_pars_vertex:Fm,color_vertex:Um,common:zm,cube_uv_reflection_fragment:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:km,displacementmap_vertex:Gm,emissivemap_fragment:Vm,emissivemap_pars_fragment:Hm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Zm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:a1,envmap_vertex:Jm,fog_vertex:Km,fog_pars_vertex:jm,fog_fragment:Qm,fog_pars_fragment:t1,gradientmap_pars_fragment:e1,lightmap_fragment:n1,lightmap_pars_fragment:i1,lights_lambert_fragment:s1,lights_lambert_pars_fragment:r1,lights_pars_begin:o1,lights_toon_fragment:c1,lights_toon_pars_fragment:l1,lights_phong_fragment:h1,lights_phong_pars_fragment:u1,lights_physical_fragment:d1,lights_physical_pars_fragment:f1,lights_fragment_begin:p1,lights_fragment_maps:m1,lights_fragment_end:g1,logdepthbuf_fragment:x1,logdepthbuf_pars_fragment:v1,logdepthbuf_pars_vertex:y1,logdepthbuf_vertex:_1,map_fragment:M1,map_pars_fragment:b1,map_particle_fragment:w1,map_particle_pars_fragment:S1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:A1,morphinstance_vertex:T1,morphcolor_vertex:C1,morphnormal_vertex:R1,morphtarget_pars_vertex:P1,morphtarget_vertex:I1,normal_fragment_begin:L1,normal_fragment_maps:D1,normal_pars_fragment:N1,normal_pars_vertex:F1,normal_vertex:U1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:B1,clearcoat_pars_fragment:k1,iridescence_pars_fragment:G1,opaque_fragment:V1,packing:H1,premultiplied_alpha_fragment:W1,project_vertex:X1,dithering_fragment:q1,dithering_pars_fragment:Y1,roughnessmap_fragment:Z1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:J1,shadowmap_pars_vertex:K1,shadowmap_vertex:j1,shadowmask_pars_fragment:Q1,skinbase_vertex:t2,skinning_pars_vertex:e2,skinning_vertex:n2,skinnormal_vertex:i2,specularmap_fragment:s2,specularmap_pars_fragment:r2,tonemapping_fragment:o2,tonemapping_pars_fragment:a2,transmission_fragment:c2,transmission_pars_fragment:l2,uv_pars_fragment:h2,uv_pars_vertex:u2,uv_vertex:d2,worldpos_vertex:f2,background_vert:p2,background_frag:m2,backgroundCube_vert:g2,backgroundCube_frag:x2,cube_vert:v2,cube_frag:y2,depth_vert:_2,depth_frag:M2,distanceRGBA_vert:b2,distanceRGBA_frag:w2,equirect_vert:S2,equirect_frag:E2,linedashed_vert:A2,linedashed_frag:T2,meshbasic_vert:C2,meshbasic_frag:R2,meshlambert_vert:P2,meshlambert_frag:I2,meshmatcap_vert:L2,meshmatcap_frag:D2,meshnormal_vert:N2,meshnormal_frag:F2,meshphong_vert:U2,meshphong_frag:z2,meshphysical_vert:O2,meshphysical_frag:B2,meshtoon_vert:k2,meshtoon_frag:G2,points_vert:V2,points_frag:H2,shadow_vert:W2,shadow_frag:X2,sprite_vert:q2,sprite_frag:Y2},Dt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},os={basic:{uniforms:Un([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Un([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Un([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Un([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Un([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Un([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Un([Dt.points,Dt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Un([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Un([Dt.common,Dt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Un([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Un([Dt.sprite,Dt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Un([Dt.common,Dt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Un([Dt.lights,Dt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};os.physical={uniforms:Un([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Xc={r:0,b:0,g:0},Gr=new Ve,Z2=new Gt;function $2(s,t,e,n,i,r,o){let a=new Yt(0),c=r===!0?0:1,l,h,d=null,f=0,u=null;function g(m,p){let v=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?y(a,c):x&&x.isColor&&(y(x,1),v=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ll)?(h===void 0&&(h=new ht(new re(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Xo(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Gr.copy(p.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Z2.makeRotationFromEuler(Gr)),h.material.toneMapped=ve.getTransfer(x.colorSpace)!==Re,(d!==x||f!==x.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,u=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ht(new $n(2,2),new _n({name:"BackgroundMaterial",uniforms:Xo(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ve.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,d=x,f=x.version,u=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function y(m,p){m.getRGB(Xc,cp(s)),n.buffers.color.setClear(Xc.r,Xc.g,Xc.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,y(a,c)},render:g}}function J2(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function d(I,z,L,k,G){let V=!1;if(o){let $=y(k,L,z);l!==$&&(l=$,u(l.object)),V=p(I,k,L,G),V&&v(I,k,L,G)}else{let $=z.wireframe===!0;(l.geometry!==k.id||l.program!==L.id||l.wireframe!==$)&&(l.geometry=k.id,l.program=L.id,l.wireframe=$,V=!0)}G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(V||h)&&(h=!1,A(I,z,L,k),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function u(I){return n.isWebGL2?s.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?s.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function y(I,z,L){let k=L.wireframe===!0,G=a[I.id];G===void 0&&(G={},a[I.id]=G);let V=G[z.id];V===void 0&&(V={},G[z.id]=V);let $=V[k];return $===void 0&&($=m(f()),V[k]=$),$}function m(I){let z=[],L=[],k=[];for(let G=0;G<i;G++)z[G]=0,L[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:k,object:I,attributes:{},index:null}}function p(I,z,L,k){let G=l.attributes,V=z.attributes,$=0,tt=L.getAttributes();for(let ut in tt)if(tt[ut].location>=0){let X=G[ut],j=V[ut];if(j===void 0&&(ut==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),ut==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),X===void 0||X.attribute!==j||j&&X.data!==j.data)return!0;$++}return l.attributesNum!==$||l.index!==k}function v(I,z,L,k){let G={},V=z.attributes,$=0,tt=L.getAttributes();for(let ut in tt)if(tt[ut].location>=0){let X=V[ut];X===void 0&&(ut==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),ut==="instanceColor"&&I.instanceColor&&(X=I.instanceColor));let j={};j.attribute=X,X&&X.data&&(j.data=X.data),G[ut]=j,$++}l.attributes=G,l.attributesNum=$,l.index=k}function x(){let I=l.newAttributes;for(let z=0,L=I.length;z<L;z++)I[z]=0}function _(I){b(I,0)}function b(I,z){let L=l.newAttributes,k=l.enabledAttributes,G=l.attributeDivisors;L[I]=1,k[I]===0&&(s.enableVertexAttribArray(I),k[I]=1),G[I]!==z&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,z),G[I]=z)}function w(){let I=l.newAttributes,z=l.enabledAttributes;for(let L=0,k=z.length;L<k;L++)z[L]!==I[L]&&(s.disableVertexAttribArray(L),z[L]=0)}function E(I,z,L,k,G,V,$){$===!0?s.vertexAttribIPointer(I,z,L,G,V):s.vertexAttribPointer(I,z,L,k,G,V)}function A(I,z,L,k){if(n.isWebGL2===!1&&(I.isInstancedMesh||k.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let G=k.attributes,V=L.getAttributes(),$=z.defaultAttributeValues;for(let tt in V){let ut=V[tt];if(ut.location>=0){let J=G[tt];if(J===void 0&&(tt==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),tt==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let X=J.normalized,j=J.itemSize,ot=e.get(J);if(ot===void 0)continue;let pt=ot.buffer,W=ot.type,at=ot.bytesPerElement,Pt=n.isWebGL2===!0&&(W===s.INT||W===s.UNSIGNED_INT||J.gpuType===Jf);if(J.isInterleavedBufferAttribute){let Rt=J.data,O=Rt.stride,ft=J.offset;if(Rt.isInstancedInterleavedBuffer){for(let it=0;it<ut.locationSize;it++)b(ut.location+it,Rt.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let it=0;it<ut.locationSize;it++)_(ut.location+it);s.bindBuffer(s.ARRAY_BUFFER,pt);for(let it=0;it<ut.locationSize;it++)E(ut.location+it,j/ut.locationSize,W,X,O*at,(ft+j/ut.locationSize*it)*at,Pt)}else{if(J.isInstancedBufferAttribute){for(let Rt=0;Rt<ut.locationSize;Rt++)b(ut.location+Rt,J.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Rt=0;Rt<ut.locationSize;Rt++)_(ut.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,pt);for(let Rt=0;Rt<ut.locationSize;Rt++)E(ut.location+Rt,j/ut.locationSize,W,X,j*at,j/ut.locationSize*Rt*at,Pt)}}else if($!==void 0){let X=$[tt];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(ut.location,X);break;case 3:s.vertexAttrib3fv(ut.location,X);break;case 4:s.vertexAttrib4fv(ut.location,X);break;default:s.vertexAttrib1fv(ut.location,X)}}}}w()}function C(){P();for(let I in a){let z=a[I];for(let L in z){let k=z[L];for(let G in k)g(k[G].object),delete k[G];delete z[L]}delete a[I]}}function M(I){if(a[I.id]===void 0)return;let z=a[I.id];for(let L in z){let k=z[L];for(let G in k)g(k[G].object),delete k[G];delete z[L]}delete a[I.id]}function S(I){for(let z in a){let L=a[z];if(L[I.id]===void 0)continue;let k=L[I.id];for(let G in k)g(k[G].object),delete k[G];delete L[I.id]}}function P(){U(),h=!0,l!==c&&(l=c,u(l.object))}function U(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:P,resetDefaultState:U,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:_,disableUnusedAttributes:w}}function K2(s,t,e,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,d){s.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,f){if(f===0)return;let u,g;if(i)u=s,g="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[g](r,h,d,f),e.update(d,r,f)}function l(h,d,f){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<f;g++)this.render(h[g],d[g]);else{u.multiDrawArraysWEBGL(r,h,0,d,0,f);let g=0;for(let y=0;y<f;y++)g+=d[y];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function j2(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,_=o||t.has("OES_texture_float"),b=x&&_,w=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:u,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:_,floatVertexTextures:b,maxSamples:w}}function Q2(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Bi,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,x=v*4,_=p.clippingState||null;c.value=_,_=h(g,f,x,u);for(let b=0;b!==x;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=u+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=u;x!==y;++x,_+=4)o.copy(d[x]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function tg(s){let t=new WeakMap;function e(o,a){return a===Oh?o.mapping=Vo:a===Bh&&(o.mapping=Ho),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oh||a===Bh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Yh(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qo=class extends gl{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uo=4,hf=[.125,.215,.35,.446,.526,.582],Xr=20,Th=new qo,uf=new Yt,Ch=null,Rh=0,Ph=0,Hr=(1+Math.sqrt(5))/2,Do=1/Hr,df=[new H(1,1,1),new H(-1,1,1),new H(1,1,-1),new H(-1,1,-1),new H(0,Hr,Do),new H(0,Hr,-Do),new H(Do,0,Hr),new H(-Do,0,Hr),new H(Hr,Do,0),new H(-Hr,Do,0)],Yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ch=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ch,Rh,Ph),t.scissorTest=!1,qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vo||t.mapping===Ho?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ch=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Zr,format:zn,colorSpace:us,depthBuffer:!1},i=ff(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ff(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(r)),this._blurMaterial=ng(r,t,e)}return i}_compileMaterial(t){let e=new ht(this._lodPlanes[0],t);this._renderer.compile(e,Th)}_sceneToCubeUV(t,e,n,i){let a=new Cn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(uf),h.toneMapping=cs,h.autoClear=!1;let u=new Wa({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new ht(new re,u),y=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,y=!0):(u.color.copy(uf),y=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;qc(i,v*x,p>2?x:0,x,x),h.setRenderTarget(i),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Vo||t.mapping===Ho;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;qc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Th)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=df[(i-1)%df.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ht(this._lodPlanes[i],l),f=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Xr-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Xr;m>Xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xr}`);let p=[],v=0;for(let E=0;E<Xr;++E){let A=E/y,C=Math.exp(-A*A/2);p.push(C),E===0?v+=C:E<m&&(v+=2*C)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let _=this._sizeLods[i],b=3*_*(i>x-Uo?i-x+Uo:0),w=4*(this._cubeSize-_);qc(e,b,w,3*_,2*_),c.setRenderTarget(e),c.render(d,Th)}};function eg(s){let t=[],e=[],n=[],i=s,r=s-Uo+1+hf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Uo?c=hf[o-s+Uo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,y=3,m=2,p=1,v=new Float32Array(y*g*u),x=new Float32Array(m*g*u),_=new Float32Array(p*g*u);for(let w=0;w<u;w++){let E=w%3*2/3-1,A=w>2?0:-1,C=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];v.set(C,y*g*w),x.set(f,m*g*w);let M=[w,w,w,w,w,w];_.set(M,p*g*w)}let b=new Ee;b.setAttribute("position",new Ge(v,y)),b.setAttribute("uv",new Ge(x,m)),b.setAttribute("faceIndex",new Ge(_,p)),t.push(b),i>Uo&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ff(s,t,e){let n=new Vi(s,t,e);return n.texture.mapping=Ll,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qc(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ng(s,t,e){let n=new Float32Array(Xr),i=new H(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function pf(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function mf(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Fu(){return`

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
	`}function ig(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oh||c===Bh,h=c===Vo||c===Ho;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new Yo(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&i(d)){e===null&&(e=new Yo(s));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function rg(s,t,e,n){let i={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}f.removeEventListener("dispose",o),delete i[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let y=u[g];for(let m=0,p=y.length;m<p;m++)t.update(y[m],s.ARRAY_BUFFER)}}function l(d){let f=[],u=d.index,g=d.attributes.position,y=0;if(u!==null){let v=u.array;y=u.version;for(let x=0,_=v.length;x<_;x+=3){let b=v[x+0],w=v[x+1],E=v[x+2];f.push(b,w,w,E,E,b)}}else if(g!==void 0){let v=g.array;y=g.version;for(let x=0,_=v.length/3-1;x<_;x+=3){let b=x+0,w=x+1,E=x+2;f.push(b,w,w,E,E,b)}}else return;let m=new(op(f)?ml:pl)(f,1);m.version=y;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function og(s,t,e,n){let i=n.isWebGL2,r;function o(u){r=u}let a,c;function l(u){a=u.type,c=u.bytesPerElement}function h(u,g){s.drawElements(r,g,a,u*c),e.update(g,r,1)}function d(u,g,y){if(y===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,u*c,y),e.update(g,r,y)}function f(u,g,y){if(y===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<y;p++)this.render(u[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,u,0,y);let p=0;for(let v=0;v<y;v++)p+=g[v];e.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function ag(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function cg(s,t){return s[0]-t[0]}function lg(s,t){return Math.abs(t[1])-Math.abs(s[1])}function hg(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,o=new pe,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=u!==void 0?u.length:0,y=r.get(h);if(y===void 0||y.count!==g){let P=function(){M.dispose(),r.delete(h),h.removeEventListener("dispose",P)};y!==void 0&&y.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],_=h.morphAttributes.normal||[],b=h.morphAttributes.color||[],w=0;m===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let E=h.attributes.position.count*w,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let C=new Float32Array(E*A*4*g),M=new dl(C,E,A,g);M.type=Gi,M.needsUpdate=!0;let S=w*4;for(let U=0;U<g;U++){let I=x[U],z=_[U],L=b[U],k=E*A*4*U;for(let G=0;G<I.count;G++){let V=G*S;m===!0&&(o.fromBufferAttribute(I,G),C[k+V+0]=o.x,C[k+V+1]=o.y,C[k+V+2]=o.z,C[k+V+3]=0),p===!0&&(o.fromBufferAttribute(z,G),C[k+V+4]=o.x,C[k+V+5]=o.y,C[k+V+6]=o.z,C[k+V+7]=0),v===!0&&(o.fromBufferAttribute(L,G),C[k+V+8]=o.x,C[k+V+9]=o.y,C[k+V+10]=o.z,C[k+V+11]=L.itemSize===4?o.w:1)}}y={count:g,texture:M,size:new bt(E,A)},r.set(h,y),h.addEventListener("dispose",P)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let m=0;for(let v=0;v<f.length;v++)m+=f[v];let p=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(s,"morphTargetBaseInfluence",p),d.getUniforms().setValue(s,"morphTargetInfluences",f)}d.getUniforms().setValue(s,"morphTargetsTexture",y.texture,e),d.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{let u=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==u){g=[];for(let x=0;x<u;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<u;x++){let _=g[x];_[0]=x,_[1]=f[x]}g.sort(lg);for(let x=0;x<8;x++)x<u&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(cg);let y=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let _=a[x],b=_[0],w=_[1];b!==Number.MAX_SAFE_INTEGER&&w?(y&&h.getAttribute("morphTarget"+x)!==y[b]&&h.setAttribute("morphTarget"+x,y[b]),m&&h.getAttribute("morphNormal"+x)!==m[b]&&h.setAttribute("morphNormal"+x,m[b]),i[x]=w,p+=w):(y&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let v=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(s,"morphTargetBaseInfluence",v),d.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function ug(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return d}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var vl=class extends di{constructor(t,e,n,i,r,o,a,c,l,h){if(h=h!==void 0?h:Yr,h!==Yr&&h!==Wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Yr&&(n=mr),n===void 0&&h===Wo&&(n=qr),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xn,this.minFilter=c!==void 0?c:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hp=new di,up=new vl(1,1);up.compareFunction=rp;var dp=new dl,fp=new Xh,pp=new xl,gf=[],xf=[],vf=new Float32Array(16),yf=new Float32Array(9),_f=new Float32Array(4);function jo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=gf[i];if(r===void 0&&(r=new Float32Array(i),gf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function nn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function sn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Nl(s,t){let e=xf[t];e===void 0&&(e=new Int32Array(t),xf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function dg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2fv(this.addr,t),sn(e,t)}}function pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;s.uniform3fv(this.addr,t),sn(e,t)}}function mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4fv(this.addr,t),sn(e,t)}}function gg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;_f.set(n),s.uniformMatrix2fv(this.addr,!1,_f),sn(e,n)}}function xg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;yf.set(n),s.uniformMatrix3fv(this.addr,!1,yf),sn(e,n)}}function vg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;vf.set(n),s.uniformMatrix4fv(this.addr,!1,vf),sn(e,n)}}function yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2iv(this.addr,t),sn(e,t)}}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3iv(this.addr,t),sn(e,t)}}function bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4iv(this.addr,t),sn(e,t)}}function wg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2uiv(this.addr,t),sn(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3uiv(this.addr,t),sn(e,t)}}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4uiv(this.addr,t),sn(e,t)}}function Tg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?up:hp;e.setTexture2D(t||r,i)}function Cg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||fp,i)}function Rg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||pp,i)}function Pg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||dp,i)}function Ig(s){switch(s){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return _g;case 35668:case 35672:return Mg;case 35669:case 35673:return bg;case 5125:return wg;case 36294:return Sg;case 36295:return Eg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Pg}}function Lg(s,t){s.uniform1fv(this.addr,t)}function Dg(s,t){let e=jo(t,this.size,2);s.uniform2fv(this.addr,e)}function Ng(s,t){let e=jo(t,this.size,3);s.uniform3fv(this.addr,e)}function Fg(s,t){let e=jo(t,this.size,4);s.uniform4fv(this.addr,e)}function Ug(s,t){let e=jo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function zg(s,t){let e=jo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Og(s,t){let e=jo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Bg(s,t){s.uniform1iv(this.addr,t)}function kg(s,t){s.uniform2iv(this.addr,t)}function Gg(s,t){s.uniform3iv(this.addr,t)}function Vg(s,t){s.uniform4iv(this.addr,t)}function Hg(s,t){s.uniform1uiv(this.addr,t)}function Wg(s,t){s.uniform2uiv(this.addr,t)}function Xg(s,t){s.uniform3uiv(this.addr,t)}function qg(s,t){s.uniform4uiv(this.addr,t)}function Yg(s,t,e){let n=this.cache,i=t.length,r=Nl(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||hp,r[o])}function Zg(s,t,e){let n=this.cache,i=t.length,r=Nl(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||fp,r[o])}function $g(s,t,e){let n=this.cache,i=t.length,r=Nl(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||pp,r[o])}function Jg(s,t,e){let n=this.cache,i=t.length,r=Nl(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||dp,r[o])}function Kg(s){switch(s){case 5126:return Lg;case 35664:return Dg;case 35665:return Ng;case 35666:return Fg;case 35674:return Ug;case 35675:return zg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return kg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Hg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Jg}}var Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ig(e.type)}},$h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}},Jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function Mf(s,t){s.seq.push(t),s.map[t.id]=t}function jg(s,t,e){let n=s.name,i=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),o=Ih.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Mf(e,l===void 0?new Zh(a,s,t):new $h(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Jh(a),Mf(e,d)),e=d}}}var Go=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);jg(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function bf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Qg=37297,tx=0;function ex(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function nx(s){let t=ve.getPrimaries(ve.workingColorSpace),e=ve.getPrimaries(s),n;switch(t===e?n="":t===ol&&e===rl?n="LinearDisplayP3ToLinearSRGB":t===rl&&e===ol&&(n="LinearSRGBToLinearDisplayP3"),s){case us:case Dl:return[n,"LinearTransferOETF"];case rs:case Nu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function wf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+ex(s.getShaderSource(t),o)}else return i}function ix(s,t){let e=nx(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function sx(s,t){let e;switch(t){case y0:e="Linear";break;case _0:e="Reinhard";break;case M0:e="OptimizedCineon";break;case b0:e="ACESFilmic";break;case S0:e="AgX";break;case E0:e="Neutral";break;case w0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function rx(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(zo).join(`
`)}function ox(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function ax(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function zo(s){return s!==""}function Sf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ef(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(s){return s.replace(lx,ux)}var hx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ux(s,t){let e=ee[t];if(e===void 0){let n=hx.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Kh(e)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(s){return s.replace(dx,fx)}function fx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Tf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function px(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ns&&(t="SHADOWMAP_TYPE_VSM"),t}function mx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Vo:case Ho:t="ENVMAP_TYPE_CUBE";break;case Ll:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ho&&(t="ENVMAP_MODE_REFRACTION"),t}function xx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Zf:t="ENVMAP_BLENDING_MULTIPLY";break;case x0:t="ENVMAP_BLENDING_MIX";break;case v0:t="ENVMAP_BLENDING_ADD";break}return t}function vx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function yx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=px(e),l=mx(e),h=gx(e),d=xx(e),f=vx(e),u=e.isWebGL2?"":rx(e),g=ox(e),y=ax(r),m=i.createProgram(),p,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(zo).join(`
`),p.length>0&&(p+=`
`),v=[u,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(zo).join(`
`),v.length>0&&(v+=`
`)):(p=[Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),v=[u,Tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?ee.tonemapping_pars_fragment:"",e.toneMapping!==cs?sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,ix("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zo).join(`
`)),o=Kh(o),o=Sf(o,e),o=Ef(o,e),a=Kh(a),a=Sf(a,e),a=Ef(a,e),o=Af(o),a=Af(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=x+p+o,b=x+v+a,w=bf(i,i.VERTEX_SHADER,_),E=bf(i,i.FRAGMENT_SHADER,b);i.attachShader(m,w),i.attachShader(m,E),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function A(P){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(m).trim(),I=i.getShaderInfoLog(w).trim(),z=i.getShaderInfoLog(E).trim(),L=!0,k=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,E);else{let G=wf(i,w,"vertex"),V=wf(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+G+`
`+V)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||z==="")&&(k=!1);k&&(P.diagnostics={runnable:L,programLog:U,vertexShader:{log:I,prefix:p},fragmentShader:{log:z,prefix:v}})}i.deleteShader(w),i.deleteShader(E),C=new Go(i,m),M=cx(i,m)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(m,Qg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}var _x=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qh(t),e.set(t,n)),n}},Qh=class{constructor(t){this.id=_x++,this.code=t,this.usedTimes=0}};function Mx(s,t,e,n,i,r,o){let a=new fl,c=new jh,l=new Set,h=[],d=i.isWebGL2,f=i.logarithmicDepthBuffer,u=i.vertexTextures,g=i.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,S,P,U,I){let z=U.fog,L=I.geometry,k=M.isMeshStandardMaterial?U.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||k),V=G&&G.mapping===Ll?G.image.height:null,$=y[M.type];M.precision!==null&&(g=i.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let tt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ut=tt!==void 0?tt.length:0,J=0;L.morphAttributes.position!==void 0&&(J=1),L.morphAttributes.normal!==void 0&&(J=2),L.morphAttributes.color!==void 0&&(J=3);let X,j,ot,pt;if($){let fe=os[$];X=fe.vertexShader,j=fe.fragmentShader}else X=M.vertexShader,j=M.fragmentShader,c.update(M),ot=c.getVertexShaderID(M),pt=c.getFragmentShaderID(M);let W=s.getRenderTarget(),at=I.isInstancedMesh===!0,Pt=I.isBatchedMesh===!0,Rt=!!M.map,O=!!M.matcap,ft=!!G,it=!!M.aoMap,mt=!!M.lightMap,lt=!!M.bumpMap,It=!!M.normalMap,Lt=!!M.displacementMap,dt=!!M.emissiveMap,Nt=!!M.metalnessMap,N=!!M.roughnessMap,R=M.anisotropy>0,K=M.clearcoat>0,st=M.iridescence>0,vt=M.sheen>0,gt=M.transmission>0,_t=R&&!!M.anisotropyMap,wt=K&&!!M.clearcoatMap,xt=K&&!!M.clearcoatNormalMap,Et=K&&!!M.clearcoatRoughnessMap,Vt=st&&!!M.iridescenceMap,Mt=st&&!!M.iridescenceThicknessMap,de=vt&&!!M.sheenColorMap,qt=vt&&!!M.sheenRoughnessMap,kt=!!M.specularMap,Ut=!!M.specularColorMap,zt=!!M.specularIntensityMap,te=gt&&!!M.transmissionMap,$t=gt&&!!M.thicknessMap,le=!!M.gradientMap,Y=!!M.alphaMap,Tt=M.alphaTest>0,nt=!!M.alphaHash,Ct=!!M.extensions,Ot=cs;M.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ot=s.toneMapping);let ne={isWebGL2:d,shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:X,fragmentShader:j,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:pt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:Pt,instancing:at,instancingColor:at&&I.instanceColor!==null,instancingMorph:at&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:W===null?s.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:us,alphaToCoverage:!!M.alphaToCoverage,map:Rt,matcap:O,envMap:ft,envMapMode:ft&&G.mapping,envMapCubeUVHeight:V,aoMap:it,lightMap:mt,bumpMap:lt,normalMap:It,displacementMap:u&&Lt,emissiveMap:dt,normalMapObjectSpace:It&&M.normalMapType===U0,normalMapTangentSpace:It&&M.normalMapType===sp,metalnessMap:Nt,roughnessMap:N,anisotropy:R,anisotropyMap:_t,clearcoat:K,clearcoatMap:wt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Et,iridescence:st,iridescenceMap:Vt,iridescenceThicknessMap:Mt,sheen:vt,sheenColorMap:de,sheenRoughnessMap:qt,specularMap:kt,specularColorMap:Ut,specularIntensityMap:zt,transmission:gt,transmissionMap:te,thicknessMap:$t,gradientMap:le,opaque:M.transparent===!1&&M.blending===Bo&&M.alphaToCoverage===!1,alphaMap:Y,alphaTest:Tt,alphaHash:nt,combine:M.combine,mapUv:Rt&&m(M.map.channel),aoMapUv:it&&m(M.aoMap.channel),lightMapUv:mt&&m(M.lightMap.channel),bumpMapUv:lt&&m(M.bumpMap.channel),normalMapUv:It&&m(M.normalMap.channel),displacementMapUv:Lt&&m(M.displacementMap.channel),emissiveMapUv:dt&&m(M.emissiveMap.channel),metalnessMapUv:Nt&&m(M.metalnessMap.channel),roughnessMapUv:N&&m(M.roughnessMap.channel),anisotropyMapUv:_t&&m(M.anisotropyMap.channel),clearcoatMapUv:wt&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:xt&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:de&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:qt&&m(M.sheenRoughnessMap.channel),specularMapUv:kt&&m(M.specularMap.channel),specularColorMapUv:Ut&&m(M.specularColorMap.channel),specularIntensityMapUv:zt&&m(M.specularIntensityMap.channel),transmissionMapUv:te&&m(M.transmissionMap.channel),thicknessMapUv:$t&&m(M.thicknessMap.channel),alphaMapUv:Y&&m(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(It||R),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Rt||Y),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:I.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:J,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ot,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Rt&&M.map.isVideoTexture===!0&&ve.getTransfer(M.map.colorSpace)===Re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ie,flipSided:M.side===yn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Ct&&M.extensions.derivatives===!0,extensionFragDepth:Ct&&M.extensions.fragDepth===!0,extensionDrawBuffers:Ct&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ct&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ct&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Ct&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function v(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(x(S,M),_(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function x(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function _(M,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.instancingMorph&&a.enable(4),S.matcap&&a.enable(5),S.envMap&&a.enable(6),S.normalMapObjectSpace&&a.enable(7),S.normalMapTangentSpace&&a.enable(8),S.clearcoat&&a.enable(9),S.iridescence&&a.enable(10),S.alphaTest&&a.enable(11),S.vertexColors&&a.enable(12),S.vertexAlphas&&a.enable(13),S.vertexUv1s&&a.enable(14),S.vertexUv2s&&a.enable(15),S.vertexUv3s&&a.enable(16),S.vertexTangents&&a.enable(17),S.anisotropy&&a.enable(18),S.alphaHash&&a.enable(19),S.batching&&a.enable(20),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),M.push(a.mask)}function b(M){let S=y[M.type],P;if(S){let U=os[S];P=cm.clone(U.uniforms)}else P=M.uniforms;return P}function w(M,S){let P;for(let U=0,I=h.length;U<I;U++){let z=h[U];if(z.cacheKey===S){P=z,++P.usedTimes;break}}return P===void 0&&(P=new yx(s,S,M,r),h.push(P)),P}function E(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:b,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function bx(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function wx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Cf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Rf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,f,u,g,y,m){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},s[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),t++,p}function a(d,f,u,g,y,m){let p=o(d,f,u,g,y,m);u.transmission>0?n.push(p):u.transparent===!0?i.push(p):e.push(p)}function c(d,f,u,g,y,m){let p=o(d,f,u,g,y,m);u.transmission>0?n.unshift(p):u.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||wx),n.length>1&&n.sort(f||Cf),i.length>1&&i.sort(f||Cf)}function h(){for(let d=t,f=s.length;d<f;d++){let u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Sx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Rf,s.set(n,[o])):i>=r.length?(o=new Rf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ex(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Yt};break;case"SpotLight":e={position:new H,direction:new H,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function Ax(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Tx=0;function Cx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Rx(s,t){let e=new Ex,n=Ax(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new H);let r=new H,o=new Gt,a=new Gt;function c(h,d){let f=0,u=0,g=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let y=0,m=0,p=0,v=0,x=0,_=0,b=0,w=0,E=0,A=0,C=0;h.sort(Cx);let M=d===!0?Math.PI:1;for(let P=0,U=h.length;P<U;P++){let I=h[P],z=I.color,L=I.intensity,k=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=z.r*L*M,u+=z.g*L*M,g+=z.b*L*M;else if(I.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(I.sh.coefficients[V],L);C++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity*M),I.castShadow){let $=I.shadow,tt=n.get(I);tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,i.directionalShadow[y]=tt,i.directionalShadowMap[y]=G,i.directionalShadowMatrix[y]=I.shadow.matrix,_++}i.directional[y]=V,y++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(z).multiplyScalar(L*M),V.distance=k,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[p]=V;let $=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,$.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[p]=$.matrix,I.castShadow){let tt=n.get(I);tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,i.spotShadow[p]=tt,i.spotShadowMap[p]=G,w++}p++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(z).multiplyScalar(L),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),i.rectArea[v]=V,v++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity*M),V.distance=I.distance,V.decay=I.decay,I.castShadow){let $=I.shadow,tt=n.get(I);tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,tt.shadowCameraNear=$.camera.near,tt.shadowCameraFar=$.camera.far,i.pointShadow[m]=tt,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=I.shadow.matrix,b++}i.point[m]=V,m++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(L*M),V.groundColor.copy(I.groundColor).multiplyScalar(L*M),i.hemi[x]=V,x++}}v>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=g;let S=i.hash;(S.directionalLength!==y||S.pointLength!==m||S.spotLength!==p||S.rectAreaLength!==v||S.hemiLength!==x||S.numDirectionalShadows!==_||S.numPointShadows!==b||S.numSpotShadows!==w||S.numSpotMaps!==E||S.numLightProbes!==C)&&(i.directional.length=y,i.spot.length=p,i.rectArea.length=v,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=w+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,S.directionalLength=y,S.pointLength=m,S.spotLength=p,S.rectAreaLength=v,S.hemiLength=x,S.numDirectionalShadows=_,S.numPointShadows=b,S.numSpotShadows=w,S.numSpotMaps=E,S.numLightProbes=C,i.version=Tx++)}function l(h,d){let f=0,u=0,g=0,y=0,m=0,p=d.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let _=h[v];if(_.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),f++}else if(_.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),a.identity(),o.copy(_.matrixWorld),o.premultiply(p),a.extractRotation(o),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let b=i.point[u];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:i}}function Pf(s,t){let e=new Rx(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(d){n.push(d)}function a(d){i.push(d)}function c(d){e.setup(n,d)}function l(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Px(s,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Pf(s,t),e.set(r,[c])):o>=a.length?(c=new Pf(s,t),a.push(c)):c=a[o],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var tu=class extends vr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eu=class extends vr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lx=`uniform sampler2D shadow_pass;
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
}`;function Dx(s,t,e){let n=new Xa,i=new bt,r=new bt,o=new pe,a=new tu({depthPacking:F0}),c=new eu,l={},h=e.maxTextureSize,d={[gr]:yn,[yn]:gr,[ie]:ie},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Ix,fragmentShader:Lx}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yf;let p=this.type;this.render=function(w,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let C=s.getRenderTarget(),M=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),P=s.state;P.setBlending(as),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=p!==Ns&&this.type===Ns,I=p===Ns&&this.type!==Ns;for(let z=0,L=w.length;z<L;z++){let k=w[z],G=k.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let V=G.getFrameExtents();if(i.multiply(V),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/V.x),i.x=r.x*V.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/V.y),i.y=r.y*V.y,G.mapSize.y=r.y)),G.map===null||U===!0||I===!0){let tt=this.type!==Ns?{minFilter:xn,magFilter:xn}:{};G.map!==null&&G.map.dispose(),G.map=new Vi(i.x,i.y,tt),G.map.texture.name=k.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let $=G.getViewportCount();for(let tt=0;tt<$;tt++){let ut=G.getViewport(tt);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),P.viewport(o),G.updateMatrices(k,tt),n=G.getFrustum(),_(E,A,G.camera,k,this.type)}G.isPointLightShadow!==!0&&this.type===Ns&&v(G,A),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(C,M,S)};function v(w,E){let A=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Vi(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,A,f,y,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,A,u,y,null)}function x(w,E,A,C){let M=null,S=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)M=S;else if(M=A.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let P=M.uuid,U=E.uuid,I=l[P];I===void 0&&(I={},l[P]=I);let z=I[U];z===void 0&&(z=M.clone(),I[U]=z,E.addEventListener("dispose",b)),M=z}if(M.visible=E.visible,M.wireframe=E.wireframe,C===Ns?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=s.properties.get(M);P.light=A}return M}function _(w,E,A,C,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ns)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let U=t.update(w),I=w.material;if(Array.isArray(I)){let z=U.groups;for(let L=0,k=z.length;L<k;L++){let G=z[L],V=I[G.materialIndex];if(V&&V.visible){let $=x(w,V,C,M);w.onBeforeShadow(s,w,E,A,U,$,G),s.renderBufferDirect(A,null,U,$,w,G),w.onAfterShadow(s,w,E,A,U,$,G)}}}else if(I.visible){let z=x(w,I,C,M);w.onBeforeShadow(s,w,E,A,U,z,null),s.renderBufferDirect(A,null,U,z,w,null),w.onAfterShadow(s,w,E,A,U,z,null)}}let P=w.children;for(let U=0,I=P.length;U<I;U++)_(P[U],E,A,C,M)}function b(w){w.target.removeEventListener("dispose",b);for(let A in l){let C=l[A],M=w.target.uuid;M in C&&(C[M].dispose(),delete C[M])}}}function Nx(s,t,e){let n=e.isWebGL2;function i(){let Y=!1,Tt=new pe,nt=null,Ct=new pe(0,0,0,0);return{setMask:function(Ot){nt!==Ot&&!Y&&(s.colorMask(Ot,Ot,Ot,Ot),nt=Ot)},setLocked:function(Ot){Y=Ot},setClear:function(Ot,ne,fe,tn,ze){ze===!0&&(Ot*=tn,ne*=tn,fe*=tn),Tt.set(Ot,ne,fe,tn),Ct.equals(Tt)===!1&&(s.clearColor(Ot,ne,fe,tn),Ct.copy(Tt))},reset:function(){Y=!1,nt=null,Ct.set(-1,0,0,0)}}}function r(){let Y=!1,Tt=null,nt=null,Ct=null;return{setTest:function(Ot){Ot?at(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(Ot){Tt!==Ot&&!Y&&(s.depthMask(Ot),Tt=Ot)},setFunc:function(Ot){if(nt!==Ot){switch(Ot){case h0:s.depthFunc(s.NEVER);break;case u0:s.depthFunc(s.ALWAYS);break;case d0:s.depthFunc(s.LESS);break;case el:s.depthFunc(s.LEQUAL);break;case f0:s.depthFunc(s.EQUAL);break;case p0:s.depthFunc(s.GEQUAL);break;case m0:s.depthFunc(s.GREATER);break;case g0:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=Ot}},setLocked:function(Ot){Y=Ot},setClear:function(Ot){Ct!==Ot&&(s.clearDepth(Ot),Ct=Ot)},reset:function(){Y=!1,Tt=null,nt=null,Ct=null}}}function o(){let Y=!1,Tt=null,nt=null,Ct=null,Ot=null,ne=null,fe=null,tn=null,ze=null;return{setTest:function(xe){Y||(xe?at(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(xe){Tt!==xe&&!Y&&(s.stencilMask(xe),Tt=xe)},setFunc:function(xe,Te,ci){(nt!==xe||Ct!==Te||Ot!==ci)&&(s.stencilFunc(xe,Te,ci),nt=xe,Ct=Te,Ot=ci)},setOp:function(xe,Te,ci){(ne!==xe||fe!==Te||tn!==ci)&&(s.stencilOp(xe,Te,ci),ne=xe,fe=Te,tn=ci)},setLocked:function(xe){Y=xe},setClear:function(xe){ze!==xe&&(s.clearStencil(xe),ze=xe)},reset:function(){Y=!1,Tt=null,nt=null,Ct=null,Ot=null,ne=null,fe=null,tn=null,ze=null}}}let a=new i,c=new r,l=new o,h=new WeakMap,d=new WeakMap,f={},u={},g=new WeakMap,y=[],m=null,p=!1,v=null,x=null,_=null,b=null,w=null,E=null,A=null,C=new Yt(0,0,0),M=0,S=!1,P=null,U=null,I=null,z=null,L=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,V=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec($)[1]),G=V>=1):$.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=V>=2);let tt=null,ut={},J=s.getParameter(s.SCISSOR_BOX),X=s.getParameter(s.VIEWPORT),j=new pe().fromArray(J),ot=new pe().fromArray(X);function pt(Y,Tt,nt,Ct){let Ot=new Uint8Array(4),ne=s.createTexture();s.bindTexture(Y,ne),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let fe=0;fe<nt;fe++)n&&(Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY)?s.texImage3D(Tt,0,s.RGBA,1,1,Ct,0,s.RGBA,s.UNSIGNED_BYTE,Ot):s.texImage2D(Tt+fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ot);return ne}let W={};W[s.TEXTURE_2D]=pt(s.TEXTURE_2D,s.TEXTURE_2D,1),W[s.TEXTURE_CUBE_MAP]=pt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(W[s.TEXTURE_2D_ARRAY]=pt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),W[s.TEXTURE_3D]=pt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),at(s.DEPTH_TEST),c.setFunc(el),Lt(!1),dt(od),at(s.CULL_FACE),lt(as);function at(Y){f[Y]!==!0&&(s.enable(Y),f[Y]=!0)}function Pt(Y){f[Y]!==!1&&(s.disable(Y),f[Y]=!1)}function Rt(Y,Tt){return u[Y]!==Tt?(s.bindFramebuffer(Y,Tt),u[Y]=Tt,n&&(Y===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Tt),Y===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Tt)),!0):!1}function O(Y,Tt){let nt=y,Ct=!1;if(Y){nt=g.get(Tt),nt===void 0&&(nt=[],g.set(Tt,nt));let Ot=Y.textures;if(nt.length!==Ot.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let ne=0,fe=Ot.length;ne<fe;ne++)nt[ne]=s.COLOR_ATTACHMENT0+ne;nt.length=Ot.length,Ct=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,Ct=!0);if(Ct)if(e.isWebGL2)s.drawBuffers(nt);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(nt);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ft(Y){return m!==Y?(s.useProgram(Y),m=Y,!0):!1}let it={[Wr]:s.FUNC_ADD,[Kp]:s.FUNC_SUBTRACT,[jp]:s.FUNC_REVERSE_SUBTRACT};if(n)it[hd]=s.MIN,it[ud]=s.MAX;else{let Y=t.get("EXT_blend_minmax");Y!==null&&(it[hd]=Y.MIN_EXT,it[ud]=Y.MAX_EXT)}let mt={[Iu]:s.ZERO,[Lu]:s.ONE,[Qp]:s.SRC_COLOR,[ka]:s.SRC_ALPHA,[r0]:s.SRC_ALPHA_SATURATE,[i0]:s.DST_COLOR,[e0]:s.DST_ALPHA,[t0]:s.ONE_MINUS_SRC_COLOR,[Ga]:s.ONE_MINUS_SRC_ALPHA,[s0]:s.ONE_MINUS_DST_COLOR,[n0]:s.ONE_MINUS_DST_ALPHA,[o0]:s.CONSTANT_COLOR,[a0]:s.ONE_MINUS_CONSTANT_COLOR,[c0]:s.CONSTANT_ALPHA,[l0]:s.ONE_MINUS_CONSTANT_ALPHA};function lt(Y,Tt,nt,Ct,Ot,ne,fe,tn,ze,xe){if(Y===as){p===!0&&(Pt(s.BLEND),p=!1);return}if(p===!1&&(at(s.BLEND),p=!0),Y!==Pu){if(Y!==v||xe!==S){if((x!==Wr||w!==Wr)&&(s.blendEquation(s.FUNC_ADD),x=Wr,w=Wr),xe)switch(Y){case Bo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ad:s.blendFunc(s.ONE,s.ONE);break;case cd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ld:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Bo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ad:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case cd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ld:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}_=null,b=null,E=null,A=null,C.set(0,0,0),M=0,v=Y,S=xe}return}Ot=Ot||Tt,ne=ne||nt,fe=fe||Ct,(Tt!==x||Ot!==w)&&(s.blendEquationSeparate(it[Tt],it[Ot]),x=Tt,w=Ot),(nt!==_||Ct!==b||ne!==E||fe!==A)&&(s.blendFuncSeparate(mt[nt],mt[Ct],mt[ne],mt[fe]),_=nt,b=Ct,E=ne,A=fe),(tn.equals(C)===!1||ze!==M)&&(s.blendColor(tn.r,tn.g,tn.b,ze),C.copy(tn),M=ze),v=Y,S=!1}function It(Y,Tt){Y.side===ie?Pt(s.CULL_FACE):at(s.CULL_FACE);let nt=Y.side===yn;Tt&&(nt=!nt),Lt(nt),Y.blending===Bo&&Y.transparent===!1?lt(as):lt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),c.setFunc(Y.depthFunc),c.setTest(Y.depthTest),c.setMask(Y.depthWrite),a.setMask(Y.colorWrite);let Ct=Y.stencilWrite;l.setTest(Ct),Ct&&(l.setMask(Y.stencilWriteMask),l.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),l.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),N(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(Y){P!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),P=Y)}function dt(Y){Y!==$p?(at(s.CULL_FACE),Y!==U&&(Y===od?s.cullFace(s.BACK):Y===Jp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),U=Y}function Nt(Y){Y!==I&&(G&&s.lineWidth(Y),I=Y)}function N(Y,Tt,nt){Y?(at(s.POLYGON_OFFSET_FILL),(z!==Tt||L!==nt)&&(s.polygonOffset(Tt,nt),z=Tt,L=nt)):Pt(s.POLYGON_OFFSET_FILL)}function R(Y){Y?at(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function K(Y){Y===void 0&&(Y=s.TEXTURE0+k-1),tt!==Y&&(s.activeTexture(Y),tt=Y)}function st(Y,Tt,nt){nt===void 0&&(tt===null?nt=s.TEXTURE0+k-1:nt=tt);let Ct=ut[nt];Ct===void 0&&(Ct={type:void 0,texture:void 0},ut[nt]=Ct),(Ct.type!==Y||Ct.texture!==Tt)&&(tt!==nt&&(s.activeTexture(nt),tt=nt),s.bindTexture(Y,Tt||W[Y]),Ct.type=Y,Ct.texture=Tt)}function vt(){let Y=ut[tt];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function gt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function wt(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Et(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Vt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function de(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qt(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function kt(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ut(Y){j.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),j.copy(Y))}function zt(Y){ot.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),ot.copy(Y))}function te(Y,Tt){let nt=d.get(Tt);nt===void 0&&(nt=new WeakMap,d.set(Tt,nt));let Ct=nt.get(Y);Ct===void 0&&(Ct=s.getUniformBlockIndex(Tt,Y.name),nt.set(Y,Ct))}function $t(Y,Tt){let Ct=d.get(Tt).get(Y);h.get(Tt)!==Ct&&(s.uniformBlockBinding(Tt,Ct,Y.__bindingPointIndex),h.set(Tt,Ct))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},tt=null,ut={},u={},g=new WeakMap,y=[],m=null,p=!1,v=null,x=null,_=null,b=null,w=null,E=null,A=null,C=new Yt(0,0,0),M=0,S=!1,P=null,U=null,I=null,z=null,L=null,j.set(0,0,s.canvas.width,s.canvas.height),ot.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:at,disable:Pt,bindFramebuffer:Rt,drawBuffers:O,useProgram:ft,setBlending:lt,setMaterial:It,setFlipSided:Lt,setCullFace:dt,setLineWidth:Nt,setPolygonOffset:N,setScissorTest:R,activeTexture:K,bindTexture:st,unbindTexture:vt,compressedTexImage2D:gt,compressedTexImage3D:_t,texImage2D:qt,texImage3D:kt,updateUBOMapping:te,uniformBlockBinding:$t,texStorage2D:Mt,texStorage3D:de,texSubImage2D:wt,texSubImage3D:xt,compressedTexSubImage2D:Et,compressedTexSubImage3D:Vt,scissor:Ut,viewport:zt,reset:le}}function Fx(s,t,e,n,i,r,o){let a=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new bt,d=new WeakMap,f,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,R){return g?new OffscreenCanvas(N,R):ll("canvas")}function m(N,R,K,st){let vt=1,gt=Nt(N);if((gt.width>st||gt.height>st)&&(vt=st/Math.max(gt.width,gt.height)),vt<1||R===!0)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let _t=R?Hh:Math.floor,wt=_t(vt*gt.width),xt=_t(vt*gt.height);f===void 0&&(f=y(wt,xt));let Et=K?y(wt,xt):f;return Et.width=wt,Et.height=xt,Et.getContext("2d").drawImage(N,0,0,wt,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+wt+"x"+xt+")."),Et}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),N;return N}function p(N){let R=Nt(N);return Wd(R.width)&&Wd(R.height)}function v(N){return a?!1:N.wrapS!==ki||N.wrapT!==ki||N.minFilter!==xn&&N.minFilter!==mn}function x(N,R){return N.generateMipmaps&&R&&N.minFilter!==xn&&N.minFilter!==mn}function _(N){s.generateMipmap(N)}function b(N,R,K,st,vt=!1){if(a===!1)return R;if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let gt=R;if(R===s.RED&&(K===s.FLOAT&&(gt=s.R32F),K===s.HALF_FLOAT&&(gt=s.R16F),K===s.UNSIGNED_BYTE&&(gt=s.R8)),R===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(gt=s.R8UI),K===s.UNSIGNED_SHORT&&(gt=s.R16UI),K===s.UNSIGNED_INT&&(gt=s.R32UI),K===s.BYTE&&(gt=s.R8I),K===s.SHORT&&(gt=s.R16I),K===s.INT&&(gt=s.R32I)),R===s.RG&&(K===s.FLOAT&&(gt=s.RG32F),K===s.HALF_FLOAT&&(gt=s.RG16F),K===s.UNSIGNED_BYTE&&(gt=s.RG8)),R===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(gt=s.RG8UI),K===s.UNSIGNED_SHORT&&(gt=s.RG16UI),K===s.UNSIGNED_INT&&(gt=s.RG32UI),K===s.BYTE&&(gt=s.RG8I),K===s.SHORT&&(gt=s.RG16I),K===s.INT&&(gt=s.RG32I)),R===s.RGBA){let _t=vt?sl:ve.getTransfer(st);K===s.FLOAT&&(gt=s.RGBA32F),K===s.HALF_FLOAT&&(gt=s.RGBA16F),K===s.UNSIGNED_BYTE&&(gt=_t===Re?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(gt=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(gt=s.RGB5_A1)}return(gt===s.R16F||gt===s.R32F||gt===s.RG16F||gt===s.RG32F||gt===s.RGBA16F||gt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function w(N,R,K){return x(N,K)===!0||N.isFramebufferTexture&&N.minFilter!==xn&&N.minFilter!==mn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function E(N){return N===xn||N===fd||N===Ra?s.NEAREST:s.LINEAR}function A(N){let R=N.target;R.removeEventListener("dispose",A),M(R),R.isVideoTexture&&d.delete(R)}function C(N){let R=N.target;R.removeEventListener("dispose",C),P(R)}function M(N){let R=n.get(N);if(R.__webglInit===void 0)return;let K=N.source,st=u.get(K);if(st){let vt=st[R.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&S(N),Object.keys(st).length===0&&u.delete(K)}n.remove(N)}function S(N){let R=n.get(N);s.deleteTexture(R.__webglTexture);let K=N.source,st=u.get(K);delete st[R.__cacheKey],o.memory.textures--}function P(N){let R=n.get(N);if(N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(R.__webglFramebuffer[st]))for(let vt=0;vt<R.__webglFramebuffer[st].length;vt++)s.deleteFramebuffer(R.__webglFramebuffer[st][vt]);else s.deleteFramebuffer(R.__webglFramebuffer[st]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[st])}else{if(Array.isArray(R.__webglFramebuffer))for(let st=0;st<R.__webglFramebuffer.length;st++)s.deleteFramebuffer(R.__webglFramebuffer[st]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let st=0;st<R.__webglColorRenderbuffer.length;st++)R.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[st]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let K=N.textures;for(let st=0,vt=K.length;st<vt;st++){let gt=n.get(K[st]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(K[st])}n.remove(N)}let U=0;function I(){U=0}function z(){let N=U;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),U+=1,N}function L(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function k(N,R){let K=n.get(N);if(N.isVideoTexture&&Lt(N),N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){let st=N.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(K,N,R);return}}e.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+R)}function G(N,R){let K=n.get(N);if(N.version>0&&K.__version!==N.version){ot(K,N,R);return}e.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+R)}function V(N,R){let K=n.get(N);if(N.version>0&&K.__version!==N.version){ot(K,N,R);return}e.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+R)}function $(N,R){let K=n.get(N);if(N.version>0&&K.__version!==N.version){pt(K,N,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+R)}let tt={[Va]:s.REPEAT,[ki]:s.CLAMP_TO_EDGE,[kh]:s.MIRRORED_REPEAT},ut={[xn]:s.NEAREST,[fd]:s.NEAREST_MIPMAP_NEAREST,[Ra]:s.NEAREST_MIPMAP_LINEAR,[mn]:s.LINEAR,[Ql]:s.LINEAR_MIPMAP_NEAREST,[Fs]:s.LINEAR_MIPMAP_LINEAR},J={[z0]:s.NEVER,[H0]:s.ALWAYS,[O0]:s.LESS,[rp]:s.LEQUAL,[B0]:s.EQUAL,[V0]:s.GEQUAL,[k0]:s.GREATER,[G0]:s.NOTEQUAL};function X(N,R,K){if(R.type===Gi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===mn||R.magFilter===Ql||R.magFilter===Ra||R.magFilter===Fs||R.minFilter===mn||R.minFilter===Ql||R.minFilter===Ra||R.minFilter===Fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),K?(s.texParameteri(N,s.TEXTURE_WRAP_S,tt[R.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,tt[R.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,tt[R.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,ut[R.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,ut[R.minFilter])):(s.texParameteri(N,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(N,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(R.wrapS!==ki||R.wrapT!==ki)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(N,s.TEXTURE_MAG_FILTER,E(R.magFilter)),s.texParameteri(N,s.TEXTURE_MIN_FILTER,E(R.minFilter)),R.minFilter!==xn&&R.minFilter!==mn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),R.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,J[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===xn||R.minFilter!==Ra&&R.minFilter!==Fs||R.type===Gi&&t.has("OES_texture_float_linear")===!1||a===!1&&R.type===Zr&&t.has("OES_texture_half_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function j(N,R){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",A));let st=R.source,vt=u.get(st);vt===void 0&&(vt={},u.set(st,vt));let gt=L(R);if(gt!==N.__cacheKey){vt[gt]===void 0&&(vt[gt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,K=!0),vt[gt].usedTimes++;let _t=vt[N.__cacheKey];_t!==void 0&&(vt[N.__cacheKey].usedTimes--,_t.usedTimes===0&&S(R)),N.__cacheKey=gt,N.__webglTexture=vt[gt].texture}return K}function ot(N,R,K){let st=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(st=s.TEXTURE_3D);let vt=j(N,R),gt=R.source;e.bindTexture(st,N.__webglTexture,s.TEXTURE0+K);let _t=n.get(gt);if(gt.version!==_t.__version||vt===!0){e.activeTexture(s.TEXTURE0+K);let wt=ve.getPrimaries(ve.workingColorSpace),xt=R.colorSpace===pr?null:ve.getPrimaries(R.colorSpace),Et=R.colorSpace===pr||wt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Vt=v(R)&&p(R.image)===!1,Mt=m(R.image,Vt,!1,i.maxTextureSize);Mt=dt(R,Mt);let de=p(Mt)||a,qt=r.convert(R.format,R.colorSpace),kt=r.convert(R.type),Ut=b(R.internalFormat,qt,kt,R.colorSpace,R.isVideoTexture);X(st,R,de);let zt,te=R.mipmaps,$t=a&&R.isVideoTexture!==!0&&Ut!==ip,le=_t.__version===void 0||vt===!0,Y=gt.dataReady,Tt=w(R,Mt,de);if(R.isDepthTexture)Ut=s.DEPTH_COMPONENT,a?R.type===Gi?Ut=s.DEPTH_COMPONENT32F:R.type===mr?Ut=s.DEPTH_COMPONENT24:R.type===qr?Ut=s.DEPTH24_STENCIL8:Ut=s.DEPTH_COMPONENT16:R.type===Gi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),R.format===Yr&&Ut===s.DEPTH_COMPONENT&&R.type!==Du&&R.type!==mr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),R.type=mr,kt=r.convert(R.type)),R.format===Wo&&Ut===s.DEPTH_COMPONENT&&(Ut=s.DEPTH_STENCIL,R.type!==qr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),R.type=qr,kt=r.convert(R.type))),le&&($t?e.texStorage2D(s.TEXTURE_2D,1,Ut,Mt.width,Mt.height):e.texImage2D(s.TEXTURE_2D,0,Ut,Mt.width,Mt.height,0,qt,kt,null));else if(R.isDataTexture)if(te.length>0&&de){$t&&le&&e.texStorage2D(s.TEXTURE_2D,Tt,Ut,te[0].width,te[0].height);for(let nt=0,Ct=te.length;nt<Ct;nt++)zt=te[nt],$t?Y&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,zt.width,zt.height,qt,kt,zt.data):e.texImage2D(s.TEXTURE_2D,nt,Ut,zt.width,zt.height,0,qt,kt,zt.data);R.generateMipmaps=!1}else $t?(le&&e.texStorage2D(s.TEXTURE_2D,Tt,Ut,Mt.width,Mt.height),Y&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt.width,Mt.height,qt,kt,Mt.data)):e.texImage2D(s.TEXTURE_2D,0,Ut,Mt.width,Mt.height,0,qt,kt,Mt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){$t&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Ut,te[0].width,te[0].height,Mt.depth);for(let nt=0,Ct=te.length;nt<Ct;nt++)zt=te[nt],R.format!==zn?qt!==null?$t?Y&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,zt.width,zt.height,Mt.depth,qt,zt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,Ut,zt.width,zt.height,Mt.depth,0,zt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?Y&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,zt.width,zt.height,Mt.depth,qt,kt,zt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,Ut,zt.width,zt.height,Mt.depth,0,qt,kt,zt.data)}else{$t&&le&&e.texStorage2D(s.TEXTURE_2D,Tt,Ut,te[0].width,te[0].height);for(let nt=0,Ct=te.length;nt<Ct;nt++)zt=te[nt],R.format!==zn?qt!==null?$t?Y&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,zt.width,zt.height,qt,zt.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,Ut,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?Y&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,zt.width,zt.height,qt,kt,zt.data):e.texImage2D(s.TEXTURE_2D,nt,Ut,zt.width,zt.height,0,qt,kt,zt.data)}else if(R.isDataArrayTexture)$t?(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Ut,Mt.width,Mt.height,Mt.depth),Y&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,qt,kt,Mt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,Mt.width,Mt.height,Mt.depth,0,qt,kt,Mt.data);else if(R.isData3DTexture)$t?(le&&e.texStorage3D(s.TEXTURE_3D,Tt,Ut,Mt.width,Mt.height,Mt.depth),Y&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,qt,kt,Mt.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,Mt.width,Mt.height,Mt.depth,0,qt,kt,Mt.data);else if(R.isFramebufferTexture){if(le)if($t)e.texStorage2D(s.TEXTURE_2D,Tt,Ut,Mt.width,Mt.height);else{let nt=Mt.width,Ct=Mt.height;for(let Ot=0;Ot<Tt;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,Ut,nt,Ct,0,qt,kt,null),nt>>=1,Ct>>=1}}else if(te.length>0&&de){if($t&&le){let nt=Nt(te[0]);e.texStorage2D(s.TEXTURE_2D,Tt,Ut,nt.width,nt.height)}for(let nt=0,Ct=te.length;nt<Ct;nt++)zt=te[nt],$t?Y&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,qt,kt,zt):e.texImage2D(s.TEXTURE_2D,nt,Ut,qt,kt,zt);R.generateMipmaps=!1}else if($t){if(le){let nt=Nt(Mt);e.texStorage2D(s.TEXTURE_2D,Tt,Ut,nt.width,nt.height)}Y&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,qt,kt,Mt)}else e.texImage2D(s.TEXTURE_2D,0,Ut,qt,kt,Mt);x(R,de)&&_(st),_t.__version=gt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function pt(N,R,K){if(R.image.length!==6)return;let st=j(N,R),vt=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+K);let gt=n.get(vt);if(vt.version!==gt.__version||st===!0){e.activeTexture(s.TEXTURE0+K);let _t=ve.getPrimaries(ve.workingColorSpace),wt=R.colorSpace===pr?null:ve.getPrimaries(R.colorSpace),xt=R.colorSpace===pr||_t===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Et=R.isCompressedTexture||R.image[0].isCompressedTexture,Vt=R.image[0]&&R.image[0].isDataTexture,Mt=[];for(let nt=0;nt<6;nt++)!Et&&!Vt?Mt[nt]=m(R.image[nt],!1,!0,i.maxCubemapSize):Mt[nt]=Vt?R.image[nt].image:R.image[nt],Mt[nt]=dt(R,Mt[nt]);let de=Mt[0],qt=p(de)||a,kt=r.convert(R.format,R.colorSpace),Ut=r.convert(R.type),zt=b(R.internalFormat,kt,Ut,R.colorSpace),te=a&&R.isVideoTexture!==!0,$t=gt.__version===void 0||st===!0,le=vt.dataReady,Y=w(R,de,qt);X(s.TEXTURE_CUBE_MAP,R,qt);let Tt;if(Et){te&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Y,zt,de.width,de.height);for(let nt=0;nt<6;nt++){Tt=Mt[nt].mipmaps;for(let Ct=0;Ct<Tt.length;Ct++){let Ot=Tt[Ct];R.format!==zn?kt!==null?te?le&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,0,0,Ot.width,Ot.height,kt,Ot.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,zt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,0,0,Ot.width,Ot.height,kt,Ut,Ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,zt,Ot.width,Ot.height,0,kt,Ut,Ot.data)}}}else{if(Tt=R.mipmaps,te&&$t){Tt.length>0&&Y++;let nt=Nt(Mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Y,zt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Vt){te?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Mt[nt].width,Mt[nt].height,kt,Ut,Mt[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,zt,Mt[nt].width,Mt[nt].height,0,kt,Ut,Mt[nt].data);for(let Ct=0;Ct<Tt.length;Ct++){let ne=Tt[Ct].image[nt].image;te?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,0,0,ne.width,ne.height,kt,Ut,ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,zt,ne.width,ne.height,0,kt,Ut,ne.data)}}else{te?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,kt,Ut,Mt[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,zt,kt,Ut,Mt[nt]);for(let Ct=0;Ct<Tt.length;Ct++){let Ot=Tt[Ct];te?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,0,0,kt,Ut,Ot.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,zt,kt,Ut,Ot.image[nt])}}}x(R,qt)&&_(s.TEXTURE_CUBE_MAP),gt.__version=vt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function W(N,R,K,st,vt,gt){let _t=r.convert(K.format,K.colorSpace),wt=r.convert(K.type),xt=b(K.internalFormat,_t,wt,K.colorSpace);if(!n.get(R).__hasExternalTextures){let Vt=Math.max(1,R.width>>gt),Mt=Math.max(1,R.height>>gt);vt===s.TEXTURE_3D||vt===s.TEXTURE_2D_ARRAY?e.texImage3D(vt,gt,xt,Vt,Mt,R.depth,0,_t,wt,null):e.texImage2D(vt,gt,xt,Vt,Mt,0,_t,wt,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),It(R)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,vt,n.get(K).__webglTexture,0,lt(R)):(vt===s.TEXTURE_2D||vt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,vt,n.get(K).__webglTexture,gt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(N,R,K){if(s.bindRenderbuffer(s.RENDERBUFFER,N),R.depthBuffer&&!R.stencilBuffer){let st=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(K||It(R)){let vt=R.depthTexture;vt&&vt.isDepthTexture&&(vt.type===Gi?st=s.DEPTH_COMPONENT32F:vt.type===mr&&(st=s.DEPTH_COMPONENT24));let gt=lt(R);It(R)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,st,R.width,R.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,st,R.width,R.height)}else s.renderbufferStorage(s.RENDERBUFFER,st,R.width,R.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,N)}else if(R.depthBuffer&&R.stencilBuffer){let st=lt(R);K&&It(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,s.DEPTH24_STENCIL8,R.width,R.height):It(R)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,s.DEPTH24_STENCIL8,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,N)}else{let st=R.textures;for(let vt=0;vt<st.length;vt++){let gt=st[vt],_t=r.convert(gt.format,gt.colorSpace),wt=r.convert(gt.type),xt=b(gt.internalFormat,_t,wt,gt.colorSpace),Et=lt(R);K&&It(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,xt,R.width,R.height):It(R)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,xt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,xt,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),k(R.depthTexture,0);let st=n.get(R.depthTexture).__webglTexture,vt=lt(R);if(R.depthTexture.format===Yr)It(R)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,vt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(R.depthTexture.format===Wo)It(R)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,vt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Rt(N){let R=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Pt(R.__webglFramebuffer,N)}else if(K){R.__webglDepthbuffer=[];for(let st=0;st<6;st++)e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[st]),R.__webglDepthbuffer[st]=s.createRenderbuffer(),at(R.__webglDepthbuffer[st],N,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer=s.createRenderbuffer(),at(R.__webglDepthbuffer,N,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function O(N,R,K){let st=n.get(N);R!==void 0&&W(st.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&Rt(N)}function ft(N){let R=N.texture,K=n.get(N),st=n.get(R);N.addEventListener("dispose",C);let vt=N.textures,gt=N.isWebGLCubeRenderTarget===!0,_t=vt.length>1,wt=p(N)||a;if(_t||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=R.version,o.memory.textures++),gt){K.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(a&&R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer[xt]=[];for(let Et=0;Et<R.mipmaps.length;Et++)K.__webglFramebuffer[xt][Et]=s.createFramebuffer()}else K.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(a&&R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer=[];for(let xt=0;xt<R.mipmaps.length;xt++)K.__webglFramebuffer[xt]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(_t)if(i.drawBuffers)for(let xt=0,Et=vt.length;xt<Et;xt++){let Vt=n.get(vt[xt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=s.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&N.samples>0&&It(N)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let xt=0;xt<vt.length;xt++){let Et=vt[xt];K.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[xt]);let Vt=r.convert(Et.format,Et.colorSpace),Mt=r.convert(Et.type),de=b(Et.internalFormat,Vt,Mt,Et.colorSpace,N.isXRRenderTarget===!0),qt=lt(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,de,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,K.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),at(K.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(gt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),X(s.TEXTURE_CUBE_MAP,R,wt);for(let xt=0;xt<6;xt++)if(a&&R.mipmaps&&R.mipmaps.length>0)for(let Et=0;Et<R.mipmaps.length;Et++)W(K.__webglFramebuffer[xt][Et],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else W(K.__webglFramebuffer[xt],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);x(R,wt)&&_(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let xt=0,Et=vt.length;xt<Et;xt++){let Vt=vt[xt],Mt=n.get(Vt);e.bindTexture(s.TEXTURE_2D,Mt.__webglTexture),X(s.TEXTURE_2D,Vt,wt),W(K.__webglFramebuffer,N,Vt,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,0),x(Vt,wt)&&_(s.TEXTURE_2D)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(a?xt=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(xt,st.__webglTexture),X(xt,R,wt),a&&R.mipmaps&&R.mipmaps.length>0)for(let Et=0;Et<R.mipmaps.length;Et++)W(K.__webglFramebuffer[Et],N,R,s.COLOR_ATTACHMENT0,xt,Et);else W(K.__webglFramebuffer,N,R,s.COLOR_ATTACHMENT0,xt,0);x(R,wt)&&_(xt),e.unbindTexture()}N.depthBuffer&&Rt(N)}function it(N){let R=p(N)||a,K=N.textures;for(let st=0,vt=K.length;st<vt;st++){let gt=K[st];if(x(gt,R)){let _t=N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,wt=n.get(gt).__webglTexture;e.bindTexture(_t,wt),_(_t),e.unbindTexture()}}}function mt(N){if(a&&N.samples>0&&It(N)===!1){let R=N.textures,K=N.width,st=N.height,vt=s.COLOR_BUFFER_BIT,gt=[],_t=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(N),xt=R.length>1;if(xt)for(let Et=0;Et<R.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Et=0;Et<R.length;Et++){gt.push(s.COLOR_ATTACHMENT0+Et),N.depthBuffer&&gt.push(_t);let Vt=wt.__ignoreDepthValues!==void 0?wt.__ignoreDepthValues:!1;if(Vt===!1&&(N.depthBuffer&&(vt|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&(vt|=s.STENCIL_BUFFER_BIT)),xt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Et]),Vt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[_t]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_t])),xt){let Mt=n.get(R[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Mt,0)}s.blitFramebuffer(0,0,K,st,0,0,K,st,vt,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,gt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<R.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Et]);let Vt=n.get(R[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,Vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}}function lt(N){return Math.min(i.maxSamples,N.samples)}function It(N){let R=n.get(N);return a&&N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Lt(N){let R=o.render.frame;d.get(N)!==R&&(d.set(N,R),N.update())}function dt(N,R){let K=N.colorSpace,st=N.format,vt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||N.format===Gh||K!==us&&K!==pr&&(ve.getTransfer(K)===Re?a===!1?t.has("EXT_sRGB")===!0&&st===zn?(N.format=Gh,N.minFilter=mn,N.generateMipmaps=!1):R=hl.sRGBToLinear(R):(st!==zn||vt!==ls)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),R}function Nt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=I,this.setTexture2D=k,this.setTexture2DArray=G,this.setTexture3D=V,this.setTextureCube=$,this.rebindTextures=O,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=W,this.useMultisampledRTT=It}function Ux(s,t,e){let n=e.isWebGL2;function i(r,o=pr){let a,c=ve.getTransfer(o);if(r===ls)return s.UNSIGNED_BYTE;if(r===Kf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===jf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===T0)return s.BYTE;if(r===C0)return s.SHORT;if(r===Du)return s.UNSIGNED_SHORT;if(r===Jf)return s.INT;if(r===mr)return s.UNSIGNED_INT;if(r===Gi)return s.FLOAT;if(r===Zr)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===R0)return s.ALPHA;if(r===zn)return s.RGBA;if(r===P0)return s.LUMINANCE;if(r===I0)return s.LUMINANCE_ALPHA;if(r===Yr)return s.DEPTH_COMPONENT;if(r===Wo)return s.DEPTH_STENCIL;if(r===Gh)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Qf)return s.RED;if(r===tp)return s.RED_INTEGER;if(r===L0)return s.RG;if(r===ep)return s.RG_INTEGER;if(r===np)return s.RGBA_INTEGER;if(r===th||r===eh||r===nh||r===ih)if(c===Re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===th)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===eh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===nh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ih)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===th)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===eh)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===nh)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ih)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===pd||r===md||r===gd||r===xd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===pd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===md)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===xd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ip)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===vd||r===yd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===vd)return c===Re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===yd)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_d||r===Md||r===bd||r===wd||r===Sd||r===Ed||r===Ad||r===Td||r===Cd||r===Rd||r===Pd||r===Id||r===Ld||r===Dd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===_d)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Md)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===bd)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===wd)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Sd)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ed)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ad)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Td)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Cd)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Rd)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Pd)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Id)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ld)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Dd)return c===Re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===sh||r===Nd||r===Fd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===sh)return c===Re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Nd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Fd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===D0||r===Ud||r===zd||r===Od)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===sh)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ud)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Od)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===qr?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var nu=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Xt=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zx={type:"move"},za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zx)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new di,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new _n({extensions:{fragDepth:!0},vertexShader:Ox,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ht(new $n(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},su=class extends xr{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null,y=new iu,m=e.getContextAttributes(),p=null,v=null,x=[],_=[],b=new bt,w=null,E=new Cn;E.layers.enable(1),E.viewport=new pe;let A=new Cn;A.layers.enable(2),A.viewport=new pe;let C=[E,A],M=new nu;M.layers.enable(1),M.layers.enable(2);let S=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=x[X];return j===void 0&&(j=new za,x[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=x[X];return j===void 0&&(j=new za,x[X]=j),j.getGripSpace()},this.getHand=function(X){let j=x[X];return j===void 0&&(j=new za,x[X]=j),j.getHandSpace()};function U(X){let j=_.indexOf(X.inputSource);if(j===-1)return;let ot=x[j];ot!==void 0&&(ot.update(X.inputSource,X.frame,l||o),ot.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",z);for(let X=0;X<x.length;X++){let j=_[X];j!==null&&(_[X]=null,x[X].disconnect(j))}S=null,P=null,y.reset(),t.setRenderTarget(p),u=null,f=null,d=null,i=null,v=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",I),i.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let j={antialias:i.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Vi(u.framebufferWidth,u.framebufferHeight,{format:zn,type:ls,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ot=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?Wo:Yr,ot=m.stencil?qr:mr);let W={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(W),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Vi(f.textureWidth,f.textureHeight,{format:zn,type:ls,depthTexture:new vl(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let at=t.properties.get(v);at.__ignoreDepthValues=f.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),J.setContext(i),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function z(X){for(let j=0;j<X.removed.length;j++){let ot=X.removed[j],pt=_.indexOf(ot);pt>=0&&(_[pt]=null,x[pt].disconnect(ot))}for(let j=0;j<X.added.length;j++){let ot=X.added[j],pt=_.indexOf(ot);if(pt===-1){for(let at=0;at<x.length;at++)if(at>=_.length){_.push(ot),pt=at;break}else if(_[at]===null){_[at]=ot,pt=at;break}if(pt===-1)break}let W=x[pt];W&&W.connect(ot)}}let L=new H,k=new H;function G(X,j,ot){L.setFromMatrixPosition(j.matrixWorld),k.setFromMatrixPosition(ot.matrixWorld);let pt=L.distanceTo(k),W=j.projectionMatrix.elements,at=ot.projectionMatrix.elements,Pt=W[14]/(W[10]-1),Rt=W[14]/(W[10]+1),O=(W[9]+1)/W[5],ft=(W[9]-1)/W[5],it=(W[8]-1)/W[0],mt=(at[8]+1)/at[0],lt=Pt*it,It=Pt*mt,Lt=pt/(-it+mt),dt=Lt*-it;j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(dt),X.translateZ(Lt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let Nt=Pt+Lt,N=Rt+Lt,R=lt-dt,K=It+(pt-dt),st=O*Rt/N*Nt,vt=ft*Rt/N*Nt;X.projectionMatrix.makePerspective(R,K,st,vt,Nt,N),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function V(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;y.texture!==null&&(X.near=y.depthNear,X.far=y.depthFar),M.near=A.near=E.near=X.near,M.far=A.far=E.far=X.far,(S!==M.near||P!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,P=M.far,E.near=S,E.far=P,A.near=S,A.far=P,E.updateProjectionMatrix(),A.updateProjectionMatrix(),X.updateProjectionMatrix());let j=X.parent,ot=M.cameras;V(M,j);for(let pt=0;pt<ot.length;pt++)V(ot[pt],j);ot.length===2?G(M,E,A):M.projectionMatrix.copy(E.projectionMatrix),$(X,M,j)};function $(X,j,ot){ot===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(ot.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Vh*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null};let tt=null;function ut(X,j){if(h=j.getViewerPose(l||o),g=j,h!==null){let ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let pt=!1;ot.length!==M.cameras.length&&(M.cameras.length=0,pt=!0);for(let at=0;at<ot.length;at++){let Pt=ot[at],Rt=null;if(u!==null)Rt=u.getViewport(Pt);else{let ft=d.getViewSubImage(f,Pt);Rt=ft.viewport,at===0&&(t.setRenderTargetTextures(v,ft.colorTexture,f.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(v))}let O=C[at];O===void 0&&(O=new Cn,O.layers.enable(at),O.viewport=new pe,C[at]=O),O.matrix.fromArray(Pt.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(Pt.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),at===0&&(M.matrix.copy(O.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),pt===!0&&M.cameras.push(O)}let W=i.enabledFeatures;if(W&&W.includes("depth-sensing")){let at=d.getDepthInformation(ot[0]);at&&at.isValid&&at.texture&&y.init(t,at,i.renderState)}}for(let ot=0;ot<x.length;ot++){let pt=_[ot],W=x[ot];pt!==null&&W!==void 0&&W.update(pt,j,l||o)}y.render(t,M),tt&&tt(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let J=new lp;J.setAnimationLoop(ut),this.setAnimationLoop=function(X){tt=X},this.dispose=function(){}}},Vr=new Ve,kx=new Gt;function Gx(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cp(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),x=v.envMap,_=v.envMapRotation;if(x&&(m.envMap.value=x,Vr.copy(_),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),m.envMapRotation.value.setFromMatrix4(kx.makeRotationFromEuler(Vr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let b=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*b,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Vx(s,t,e,n){let i={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){let _=x.program;n.uniformBlockBinding(v,_)}function l(v,x){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));let b=x.program;n.updateUBOMapping(v,b);let w=t.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let x=d();v.__bindingPointIndex=x;let _=s.createBuffer(),b=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let x=i[v.id],_=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,E=_.length;w<E;w++){let A=Array.isArray(_[w])?_[w]:[_[w]];for(let C=0,M=A.length;C<M;C++){let S=A[C];if(u(S,w,C,b)===!0){let P=S.__offset,U=Array.isArray(S.value)?S.value:[S.value],I=0;for(let z=0;z<U.length;z++){let L=U[z],k=y(L);typeof L=="number"||typeof L=="boolean"?(S.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,P+I,S.__data)):L.isMatrix3?(S.__data[0]=L.elements[0],S.__data[1]=L.elements[1],S.__data[2]=L.elements[2],S.__data[3]=0,S.__data[4]=L.elements[3],S.__data[5]=L.elements[4],S.__data[6]=L.elements[5],S.__data[7]=0,S.__data[8]=L.elements[6],S.__data[9]=L.elements[7],S.__data[10]=L.elements[8],S.__data[11]=0):(L.toArray(S.__data,I),I+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,x,_,b){let w=v.value,E=x+"_"+_;if(b[E]===void 0)return typeof w=="number"||typeof w=="boolean"?b[E]=w:b[E]=w.clone(),!0;{let A=b[E];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return b[E]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(v){let x=v.uniforms,_=0,b=16;for(let E=0,A=x.length;E<A;E++){let C=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,S=C.length;M<S;M++){let P=C[M],U=Array.isArray(P.value)?P.value:[P.value];for(let I=0,z=U.length;I<z;I++){let L=U[I],k=y(L),G=_%b;G!==0&&b-G<k.boundary&&(_+=b-G),P.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=k.storage}}}let w=_%b;return w>0&&(_+=b-w),v.__size=_,v.__cache={},this}function y(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){let x=v.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var qa=class{constructor(t={}){let{canvas:e=X0(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let u=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rs,this._useLegacyLights=!1,this.toneMapping=cs,this.toneMappingExposure=1;let x=this,_=!1,b=0,w=0,E=null,A=-1,C=null,M=new pe,S=new pe,P=null,U=new Yt(0),I=0,z=e.width,L=e.height,k=1,G=null,V=null,$=new pe(0,0,z,L),tt=new pe(0,0,z,L),ut=!1,J=new Xa,X=!1,j=!1,ot=null,pt=new Gt,W=new bt,at=new H,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Rt(){return E===null?k:1}let O=n;function ft(F,Z){for(let et=0;et<F.length;et++){let rt=F[et],Q=e.getContext(rt,Z);if(Q!==null)return Q}return null}try{let F={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Y,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),O===null){let Z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&Z.shift(),O=ft(Z,F),O===null)throw ft(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&O instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let it,mt,lt,It,Lt,dt,Nt,N,R,K,st,vt,gt,_t,wt,xt,Et,Vt,Mt,de,qt,kt,Ut,zt;function te(){it=new sg(O),mt=new j2(O,it,t),it.init(mt),kt=new Ux(O,it,mt),lt=new Nx(O,it,mt),It=new ag(O),Lt=new bx,dt=new Fx(O,it,lt,Lt,mt,kt,It),Nt=new tg(x),N=new ig(x),R=new fm(O,mt),Ut=new J2(O,it,R,mt),K=new rg(O,R,It,Ut),st=new ug(O,K,R,It),Mt=new hg(O,mt,dt),xt=new Q2(Lt),vt=new Mx(x,Nt,N,it,mt,Ut,xt),gt=new Gx(x,Lt),_t=new Sx,wt=new Px(it,mt),Vt=new $2(x,Nt,N,lt,st,f,c),Et=new Dx(x,st,mt),zt=new Vx(O,It,mt,lt),de=new K2(O,it,It,mt),qt=new og(O,it,It,mt),It.programs=vt.programs,x.capabilities=mt,x.extensions=it,x.properties=Lt,x.renderLists=_t,x.shadowMap=Et,x.state=lt,x.info=It}te();let $t=new su(x,O);this.xr=$t,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let F=it.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=it.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(F){F!==void 0&&(k=F,this.setSize(z,L,!1))},this.getSize=function(F){return F.set(z,L)},this.setSize=function(F,Z,et=!0){if($t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=F,L=Z,e.width=Math.floor(F*k),e.height=Math.floor(Z*k),et===!0&&(e.style.width=F+"px",e.style.height=Z+"px"),this.setViewport(0,0,F,Z)},this.getDrawingBufferSize=function(F){return F.set(z*k,L*k).floor()},this.setDrawingBufferSize=function(F,Z,et){z=F,L=Z,k=et,e.width=Math.floor(F*et),e.height=Math.floor(Z*et),this.setViewport(0,0,F,Z)},this.getCurrentViewport=function(F){return F.copy(M)},this.getViewport=function(F){return F.copy($)},this.setViewport=function(F,Z,et,rt){F.isVector4?$.set(F.x,F.y,F.z,F.w):$.set(F,Z,et,rt),lt.viewport(M.copy($).multiplyScalar(k).round())},this.getScissor=function(F){return F.copy(tt)},this.setScissor=function(F,Z,et,rt){F.isVector4?tt.set(F.x,F.y,F.z,F.w):tt.set(F,Z,et,rt),lt.scissor(S.copy(tt).multiplyScalar(k).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(F){lt.setScissorTest(ut=F)},this.setOpaqueSort=function(F){G=F},this.setTransparentSort=function(F){V=F},this.getClearColor=function(F){return F.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(F=!0,Z=!0,et=!0){let rt=0;if(F){let Q=!1;if(E!==null){let q=E.texture.format;Q=q===np||q===ep||q===tp}if(Q){let q=E.texture.type,ct=q===ls||q===mr||q===Du||q===qr||q===Kf||q===jf,yt=Vt.getClearColor(),Bt=Vt.getClearAlpha(),Wt=yt.r,St=yt.g,Zt=yt.b;ct?(u[0]=Wt,u[1]=St,u[2]=Zt,u[3]=Bt,O.clearBufferuiv(O.COLOR,0,u)):(g[0]=Wt,g[1]=St,g[2]=Zt,g[3]=Bt,O.clearBufferiv(O.COLOR,0,g))}else rt|=O.COLOR_BUFFER_BIT}Z&&(rt|=O.DEPTH_BUFFER_BIT),et&&(rt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Y,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),_t.dispose(),wt.dispose(),Lt.dispose(),Nt.dispose(),N.dispose(),st.dispose(),Ut.dispose(),zt.dispose(),vt.dispose(),$t.dispose(),$t.removeEventListener("sessionstart",ze),$t.removeEventListener("sessionend",xe),ot&&(ot.dispose(),ot=null),Te.stop()};function le(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Y(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let F=It.autoReset,Z=Et.enabled,et=Et.autoUpdate,rt=Et.needsUpdate,Q=Et.type;te(),It.autoReset=F,Et.enabled=Z,Et.autoUpdate=et,Et.needsUpdate=rt,Et.type=Q}function Tt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function nt(F){let Z=F.target;Z.removeEventListener("dispose",nt),Ct(Z)}function Ct(F){Ot(F),Lt.remove(F)}function Ot(F){let Z=Lt.get(F).programs;Z!==void 0&&(Z.forEach(function(et){vt.releaseProgram(et)}),F.isShaderMaterial&&vt.releaseShaderCache(F))}this.renderBufferDirect=function(F,Z,et,rt,Q,q){Z===null&&(Z=Pt);let ct=Q.isMesh&&Q.matrixWorld.determinant()<0,yt=wc(F,Z,et,rt,Q);lt.setMaterial(rt,ct);let Bt=et.index,Wt=1;if(rt.wireframe===!0){if(Bt=K.getWireframeAttribute(et),Bt===void 0)return;Wt=2}let St=et.drawRange,Zt=et.attributes.position,ae=St.start*Wt,Fn=(St.start+St.count)*Wt;q!==null&&(ae=Math.max(ae,q.start*Wt),Fn=Math.min(Fn,(q.start+q.count)*Wt)),Bt!==null?(ae=Math.max(ae,0),Fn=Math.min(Fn,Bt.count)):Zt!=null&&(ae=Math.max(ae,0),Fn=Math.min(Fn,Zt.count));let Ne=Fn-ae;if(Ne<0||Ne===1/0)return;Ut.setup(Q,rt,yt,et,Bt);let wi,Ce=de;if(Bt!==null&&(wi=R.get(Bt),Ce=qt,Ce.setIndex(wi)),Q.isMesh)rt.wireframe===!0?(lt.setLineWidth(rt.wireframeLinewidth*Rt()),Ce.setMode(O.LINES)):Ce.setMode(O.TRIANGLES);else if(Q.isLine){let Kt=rt.linewidth;Kt===void 0&&(Kt=1),lt.setLineWidth(Kt*Rt()),Q.isLineSegments?Ce.setMode(O.LINES):Q.isLineLoop?Ce.setMode(O.LINE_LOOP):Ce.setMode(O.LINE_STRIP)}else Q.isPoints?Ce.setMode(O.POINTS):Q.isSprite&&Ce.setMode(O.TRIANGLES);if(Q.isBatchedMesh)Ce.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else if(Q.isInstancedMesh)Ce.renderInstances(ae,Ne,Q.count);else if(et.isInstancedBufferGeometry){let Kt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,As=Math.min(et.instanceCount,Kt);Ce.renderInstances(ae,Ne,As)}else Ce.render(ae,Ne)};function ne(F,Z,et){F.transparent===!0&&F.side===ie&&F.forceSinglePass===!1?(F.side=yn,F.needsUpdate=!0,Es(F,Z,et),F.side=gr,F.needsUpdate=!0,Es(F,Z,et),F.side=ie):Es(F,Z,et)}this.compile=function(F,Z,et=null){et===null&&(et=F),m=wt.get(et),m.init(),v.push(m),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),F!==et&&F.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),m.setupLights(x._useLegacyLights);let rt=new Set;return F.traverse(function(Q){let q=Q.material;if(q)if(Array.isArray(q))for(let ct=0;ct<q.length;ct++){let yt=q[ct];ne(yt,et,Q),rt.add(yt)}else ne(q,et,Q),rt.add(q)}),v.pop(),m=null,rt},this.compileAsync=function(F,Z,et=null){let rt=this.compile(F,Z,et);return new Promise(Q=>{function q(){if(rt.forEach(function(ct){Lt.get(ct).currentProgram.isReady()&&rt.delete(ct)}),rt.size===0){Q(F);return}setTimeout(q,10)}it.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let fe=null;function tn(F){fe&&fe(F)}function ze(){Te.stop()}function xe(){Te.start()}let Te=new lp;Te.setAnimationLoop(tn),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(F){fe=F,$t.setAnimationLoop(F),F===null?Te.stop():Te.start()},$t.addEventListener("sessionstart",ze),$t.addEventListener("sessionend",xe),this.render=function(F,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),$t.enabled===!0&&$t.isPresenting===!0&&($t.cameraAutoUpdate===!0&&$t.updateCamera(Z),Z=$t.getCamera()),F.isScene===!0&&F.onBeforeRender(x,F,Z,E),m=wt.get(F,v.length),m.init(),v.push(m),pt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J.setFromProjectionMatrix(pt),j=this.localClippingEnabled,X=xt.init(this.clippingPlanes,j),y=_t.get(F,p.length),y.init(),p.push(y),ci(F,Z,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(G,V),this.info.render.frame++,X===!0&&xt.beginShadows();let et=m.state.shadowsArray;if(Et.render(et,F,Z),X===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset(),($t.enabled===!1||$t.isPresenting===!1||$t.hasDepthSensing()===!1)&&Vt.render(y,F),m.setupLights(x._useLegacyLights),Z.isArrayCamera){let rt=Z.cameras;for(let Q=0,q=rt.length;Q<q;Q++){let ct=rt[Q];ir(y,F,ct,ct.viewport)}}else ir(y,F,Z);E!==null&&(dt.updateMultisampleRenderTarget(E),dt.updateRenderTargetMipmap(E)),F.isScene===!0&&F.onAfterRender(x,F,Z),Ut.resetDefaultState(),A=-1,C=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function ci(F,Z,et,rt){if(F.visible===!1)return;if(F.layers.test(Z.layers)){if(F.isGroup)et=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Z);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||J.intersectsSprite(F)){rt&&at.setFromMatrixPosition(F.matrixWorld).applyMatrix4(pt);let ct=st.update(F),yt=F.material;yt.visible&&y.push(F,ct,yt,et,at.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||J.intersectsObject(F))){let ct=st.update(F),yt=F.material;if(rt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),at.copy(F.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),at.copy(ct.boundingSphere.center)),at.applyMatrix4(F.matrixWorld).applyMatrix4(pt)),Array.isArray(yt)){let Bt=ct.groups;for(let Wt=0,St=Bt.length;Wt<St;Wt++){let Zt=Bt[Wt],ae=yt[Zt.materialIndex];ae&&ae.visible&&y.push(F,ct,ae,et,at.z,Zt)}}else yt.visible&&y.push(F,ct,yt,et,at.z,null)}}let q=F.children;for(let ct=0,yt=q.length;ct<yt;ct++)ci(q[ct],Z,et,rt)}function ir(F,Z,et,rt){let Q=F.opaque,q=F.transmissive,ct=F.transparent;m.setupLightsView(et),X===!0&&xt.setGlobalState(x.clippingPlanes,et),q.length>0&&Aa(Q,q,Z,et),rt&&lt.viewport(M.copy(rt)),Q.length>0&&sr(Q,Z,et),q.length>0&&sr(q,Z,et),ct.length>0&&sr(ct,Z,et),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Aa(F,Z,et,rt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;let q=mt.isWebGL2;ot===null&&(ot=new Vi(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")?Zr:ls,minFilter:Fs,samples:q?4:0})),x.getDrawingBufferSize(W),q?ot.setSize(W.x,W.y):ot.setSize(Hh(W.x),Hh(W.y));let ct=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(U),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear();let yt=x.toneMapping;x.toneMapping=cs,sr(F,et,rt),dt.updateMultisampleRenderTarget(ot),dt.updateRenderTargetMipmap(ot);let Bt=!1;for(let Wt=0,St=Z.length;Wt<St;Wt++){let Zt=Z[Wt],ae=Zt.object,Fn=Zt.geometry,Ne=Zt.material,wi=Zt.group;if(Ne.side===ie&&ae.layers.test(rt.layers)){let Ce=Ne.side;Ne.side=yn,Ne.needsUpdate=!0,go(ae,et,rt,Fn,Ne,wi),Ne.side=Ce,Ne.needsUpdate=!0,Bt=!0}}Bt===!0&&(dt.updateMultisampleRenderTarget(ot),dt.updateRenderTargetMipmap(ot)),x.setRenderTarget(ct),x.setClearColor(U,I),x.toneMapping=yt}function sr(F,Z,et){let rt=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,q=F.length;Q<q;Q++){let ct=F[Q],yt=ct.object,Bt=ct.geometry,Wt=rt===null?ct.material:rt,St=ct.group;yt.layers.test(et.layers)&&go(yt,Z,et,Bt,Wt,St)}}function go(F,Z,et,rt,Q,q){F.onBeforeRender(x,Z,et,rt,Q,q),F.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Q.onBeforeRender(x,Z,et,rt,F,q),Q.transparent===!0&&Q.side===ie&&Q.forceSinglePass===!1?(Q.side=yn,Q.needsUpdate=!0,x.renderBufferDirect(et,Z,rt,Q,F,q),Q.side=gr,Q.needsUpdate=!0,x.renderBufferDirect(et,Z,rt,Q,F,q),Q.side=ie):x.renderBufferDirect(et,Z,rt,Q,F,q),F.onAfterRender(x,Z,et,rt,Q,q)}function Es(F,Z,et){Z.isScene!==!0&&(Z=Pt);let rt=Lt.get(F),Q=m.state.lights,q=m.state.shadowsArray,ct=Q.state.version,yt=vt.getParameters(F,Q.state,q,Z,et),Bt=vt.getProgramCacheKey(yt),Wt=rt.programs;rt.environment=F.isMeshStandardMaterial?Z.environment:null,rt.fog=Z.fog,rt.envMap=(F.isMeshStandardMaterial?N:Nt).get(F.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&F.envMap===null?Z.environmentRotation:F.envMapRotation,Wt===void 0&&(F.addEventListener("dispose",nt),Wt=new Map,rt.programs=Wt);let St=Wt.get(Bt);if(St!==void 0){if(rt.currentProgram===St&&rt.lightsStateVersion===ct)return rr(F,yt),St}else yt.uniforms=vt.getUniforms(F),F.onBuild(et,yt,x),F.onBeforeCompile(yt,x),St=vt.acquireProgram(yt,Bt),Wt.set(Bt,St),rt.uniforms=yt.uniforms;let Zt=rt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Zt.clippingPlanes=xt.uniform),rr(F,yt),rt.needsLights=Sc(F),rt.lightsStateVersion=ct,rt.needsLights&&(Zt.ambientLightColor.value=Q.state.ambient,Zt.lightProbe.value=Q.state.probe,Zt.directionalLights.value=Q.state.directional,Zt.directionalLightShadows.value=Q.state.directionalShadow,Zt.spotLights.value=Q.state.spot,Zt.spotLightShadows.value=Q.state.spotShadow,Zt.rectAreaLights.value=Q.state.rectArea,Zt.ltc_1.value=Q.state.rectAreaLTC1,Zt.ltc_2.value=Q.state.rectAreaLTC2,Zt.pointLights.value=Q.state.point,Zt.pointLightShadows.value=Q.state.pointShadow,Zt.hemisphereLights.value=Q.state.hemi,Zt.directionalShadowMap.value=Q.state.directionalShadowMap,Zt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Zt.spotShadowMap.value=Q.state.spotShadowMap,Zt.spotLightMatrix.value=Q.state.spotLightMatrix,Zt.spotLightMap.value=Q.state.spotLightMap,Zt.pointShadowMap.value=Q.state.pointShadowMap,Zt.pointShadowMatrix.value=Q.state.pointShadowMatrix),rt.currentProgram=St,rt.uniformsList=null,St}function xo(F){if(F.uniformsList===null){let Z=F.currentProgram.getUniforms();F.uniformsList=Go.seqWithValue(Z.seq,F.uniforms)}return F.uniformsList}function rr(F,Z){let et=Lt.get(F);et.outputColorSpace=Z.outputColorSpace,et.batching=Z.batching,et.instancing=Z.instancing,et.instancingColor=Z.instancingColor,et.instancingMorph=Z.instancingMorph,et.skinning=Z.skinning,et.morphTargets=Z.morphTargets,et.morphNormals=Z.morphNormals,et.morphColors=Z.morphColors,et.morphTargetsCount=Z.morphTargetsCount,et.numClippingPlanes=Z.numClippingPlanes,et.numIntersection=Z.numClipIntersection,et.vertexAlphas=Z.vertexAlphas,et.vertexTangents=Z.vertexTangents,et.toneMapping=Z.toneMapping}function wc(F,Z,et,rt,Q){Z.isScene!==!0&&(Z=Pt),dt.resetTextureUnits();let q=Z.fog,ct=rt.isMeshStandardMaterial?Z.environment:null,yt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:us,Bt=(rt.isMeshStandardMaterial?N:Nt).get(rt.envMap||ct),Wt=rt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,St=!!et.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Zt=!!et.morphAttributes.position,ae=!!et.morphAttributes.normal,Fn=!!et.morphAttributes.color,Ne=cs;rt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ne=x.toneMapping);let wi=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ce=wi!==void 0?wi.length:0,Kt=Lt.get(rt),As=m.state.lights;if(X===!0&&(j===!0||F!==C)){let Ze=F===C&&rt.id===A;xt.setState(rt,F,Ze)}let ye=!1;rt.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==As.state.version||Kt.outputColorSpace!==yt||Q.isBatchedMesh&&Kt.batching===!1||!Q.isBatchedMesh&&Kt.batching===!0||Q.isInstancedMesh&&Kt.instancing===!1||!Q.isInstancedMesh&&Kt.instancing===!0||Q.isSkinnedMesh&&Kt.skinning===!1||!Q.isSkinnedMesh&&Kt.skinning===!0||Q.isInstancedMesh&&Kt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Kt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Kt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Kt.instancingMorph===!1&&Q.morphTexture!==null||Kt.envMap!==Bt||rt.fog===!0&&Kt.fog!==q||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==xt.numPlanes||Kt.numIntersection!==xt.numIntersection)||Kt.vertexAlphas!==Wt||Kt.vertexTangents!==St||Kt.morphTargets!==Zt||Kt.morphNormals!==ae||Kt.morphColors!==Fn||Kt.toneMapping!==Ne||mt.isWebGL2===!0&&Kt.morphTargetsCount!==Ce)&&(ye=!0):(ye=!0,Kt.__version=rt.version);let li=Kt.currentProgram;ye===!0&&(li=Es(rt,Z,Q));let is=!1,ss=!1,or=!1,en=li.getUniforms(),Ts=Kt.uniforms;if(lt.useProgram(li.program)&&(is=!0,ss=!0,or=!0),rt.id!==A&&(A=rt.id,ss=!0),is||C!==F){en.setValue(O,"projectionMatrix",F.projectionMatrix),en.setValue(O,"viewMatrix",F.matrixWorldInverse);let Ze=en.map.cameraPosition;Ze!==void 0&&Ze.setValue(O,at.setFromMatrixPosition(F.matrixWorld)),mt.logarithmicDepthBuffer&&en.setValue(O,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&en.setValue(O,"isOrthographic",F.isOrthographicCamera===!0),C!==F&&(C=F,ss=!0,or=!0)}if(Q.isSkinnedMesh){en.setOptional(O,Q,"bindMatrix"),en.setOptional(O,Q,"bindMatrixInverse");let Ze=Q.skeleton;Ze&&(mt.floatVertexTextures?(Ze.boneTexture===null&&Ze.computeBoneTexture(),en.setValue(O,"boneTexture",Ze.boneTexture,dt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Q.isBatchedMesh&&(en.setOptional(O,Q,"batchingTexture"),en.setValue(O,"batchingTexture",Q._matricesTexture,dt));let Ta=et.morphAttributes;if((Ta.position!==void 0||Ta.normal!==void 0||Ta.color!==void 0&&mt.isWebGL2===!0)&&Mt.update(Q,et,li),(ss||Kt.receiveShadow!==Q.receiveShadow)&&(Kt.receiveShadow=Q.receiveShadow,en.setValue(O,"receiveShadow",Q.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Ts.envMap.value=Bt,Ts.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),ss&&(en.setValue(O,"toneMappingExposure",x.toneMappingExposure),Kt.needsLights&&Ur(Ts,or),q&&rt.fog===!0&&gt.refreshFogUniforms(Ts,q),gt.refreshMaterialUniforms(Ts,rt,k,L,ot),Go.upload(O,xo(Kt),Ts,dt)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Go.upload(O,xo(Kt),Ts,dt),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&en.setValue(O,"center",Q.center),en.setValue(O,"modelViewMatrix",Q.modelViewMatrix),en.setValue(O,"normalMatrix",Q.normalMatrix),en.setValue(O,"modelMatrix",Q.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let Ze=rt.uniformsGroups;for(let Cs=0,Ca=Ze.length;Cs<Ca;Cs++)if(mt.isWebGL2){let Ec=Ze[Cs];zt.update(Ec,li),zt.bind(Ec,li)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return li}function Ur(F,Z){F.ambientLightColor.needsUpdate=Z,F.lightProbe.needsUpdate=Z,F.directionalLights.needsUpdate=Z,F.directionalLightShadows.needsUpdate=Z,F.pointLights.needsUpdate=Z,F.pointLightShadows.needsUpdate=Z,F.spotLights.needsUpdate=Z,F.spotLightShadows.needsUpdate=Z,F.rectAreaLights.needsUpdate=Z,F.hemisphereLights.needsUpdate=Z}function Sc(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(F,Z,et){Lt.get(F.texture).__webglTexture=Z,Lt.get(F.depthTexture).__webglTexture=et;let rt=Lt.get(F);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=et===void 0,rt.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,Z){let et=Lt.get(F);et.__webglFramebuffer=Z,et.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(F,Z=0,et=0){E=F,b=Z,w=et;let rt=!0,Q=null,q=!1,ct=!1;if(F){let Bt=Lt.get(F);Bt.__useDefaultFramebuffer!==void 0?(lt.bindFramebuffer(O.FRAMEBUFFER,null),rt=!1):Bt.__webglFramebuffer===void 0?dt.setupRenderTarget(F):Bt.__hasExternalTextures&&dt.rebindTextures(F,Lt.get(F.texture).__webglTexture,Lt.get(F.depthTexture).__webglTexture);let Wt=F.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(ct=!0);let St=Lt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(St[Z])?Q=St[Z][et]:Q=St[Z],q=!0):mt.isWebGL2&&F.samples>0&&dt.useMultisampledRTT(F)===!1?Q=Lt.get(F).__webglMultisampledFramebuffer:Array.isArray(St)?Q=St[et]:Q=St,M.copy(F.viewport),S.copy(F.scissor),P=F.scissorTest}else M.copy($).multiplyScalar(k).floor(),S.copy(tt).multiplyScalar(k).floor(),P=ut;if(lt.bindFramebuffer(O.FRAMEBUFFER,Q)&&mt.drawBuffers&&rt&&lt.drawBuffers(F,Q),lt.viewport(M),lt.scissor(S),lt.setScissorTest(P),q){let Bt=Lt.get(F.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Bt.__webglTexture,et)}else if(ct){let Bt=Lt.get(F.texture),Wt=Z||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.__webglTexture,et||0,Wt)}A=-1},this.readRenderTargetPixels=function(F,Z,et,rt,Q,q,ct){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&ct!==void 0&&(yt=yt[ct]),yt){lt.bindFramebuffer(O.FRAMEBUFFER,yt);try{let Bt=F.texture,Wt=Bt.format,St=Bt.type;if(Wt!==zn&&kt.convert(Wt)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Zt=St===Zr&&(it.has("EXT_color_buffer_half_float")||mt.isWebGL2&&it.has("EXT_color_buffer_float"));if(St!==ls&&kt.convert(St)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&!(St===Gi&&(mt.isWebGL2||it.has("OES_texture_float")||it.has("WEBGL_color_buffer_float")))&&!Zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=F.width-rt&&et>=0&&et<=F.height-Q&&O.readPixels(Z,et,rt,Q,kt.convert(Wt),kt.convert(St),q)}finally{let Bt=E!==null?Lt.get(E).__webglFramebuffer:null;lt.bindFramebuffer(O.FRAMEBUFFER,Bt)}}},this.copyFramebufferToTexture=function(F,Z,et=0){let rt=Math.pow(2,-et),Q=Math.floor(Z.image.width*rt),q=Math.floor(Z.image.height*rt);dt.setTexture2D(Z,0),O.copyTexSubImage2D(O.TEXTURE_2D,et,0,0,F.x,F.y,Q,q),lt.unbindTexture()},this.copyTextureToTexture=function(F,Z,et,rt=0){let Q=Z.image.width,q=Z.image.height,ct=kt.convert(et.format),yt=kt.convert(et.type);dt.setTexture2D(et,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,et.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,et.unpackAlignment),Z.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,rt,F.x,F.y,Q,q,ct,yt,Z.image.data):Z.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,rt,F.x,F.y,Z.mipmaps[0].width,Z.mipmaps[0].height,ct,Z.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,rt,F.x,F.y,ct,yt,Z.image),rt===0&&et.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),lt.unbindTexture()},this.copyTextureToTexture3D=function(F,Z,et,rt,Q=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let q=Math.round(F.max.x-F.min.x),ct=Math.round(F.max.y-F.min.y),yt=F.max.z-F.min.z+1,Bt=kt.convert(rt.format),Wt=kt.convert(rt.type),St;if(rt.isData3DTexture)dt.setTexture3D(rt,0),St=O.TEXTURE_3D;else if(rt.isDataArrayTexture||rt.isCompressedArrayTexture)dt.setTexture2DArray(rt,0),St=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,rt.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,rt.unpackAlignment);let Zt=O.getParameter(O.UNPACK_ROW_LENGTH),ae=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Fn=O.getParameter(O.UNPACK_SKIP_PIXELS),Ne=O.getParameter(O.UNPACK_SKIP_ROWS),wi=O.getParameter(O.UNPACK_SKIP_IMAGES),Ce=et.isCompressedTexture?et.mipmaps[Q]:et.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,Ce.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ce.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,F.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,F.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,F.min.z),et.isDataTexture||et.isData3DTexture?O.texSubImage3D(St,Q,Z.x,Z.y,Z.z,q,ct,yt,Bt,Wt,Ce.data):rt.isCompressedArrayTexture?O.compressedTexSubImage3D(St,Q,Z.x,Z.y,Z.z,q,ct,yt,Bt,Ce.data):O.texSubImage3D(St,Q,Z.x,Z.y,Z.z,q,ct,yt,Bt,Wt,Ce),O.pixelStorei(O.UNPACK_ROW_LENGTH,Zt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Fn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ne),O.pixelStorei(O.UNPACK_SKIP_IMAGES,wi),Q===0&&rt.generateMipmaps&&O.generateMipmap(St),lt.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?dt.setTextureCube(F,0):F.isData3DTexture?dt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?dt.setTexture2DArray(F,0):dt.setTexture2D(F,0),lt.unbindTexture()},this.resetState=function(){b=0,w=0,E=null,lt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Nu?"display-p3":"srgb",e.unpackColorSpace=ve.workingColorSpace===Dl?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ru=class extends qa{};ru.prototype.isWebGL1Renderer=!0;var Zo=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var If=new H,Lf=new pe,Df=new pe,Hx=new H,Nf=new Gt,Yc=new H,Lh=new hs,Ff=new Gt,Dh=new Ha,yl=class extends ht{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dd,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Yc),this.boundingBox.expandByPoint(Yc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Yc),this.boundingSphere.expandByPoint(Yc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lh.copy(this.boundingSphere),Lh.applyMatrix4(i),t.ray.intersectsSphere(Lh)!==!1&&(Ff.copy(i).invert(),Dh.copy(t.ray).applyMatrix4(Ff),!(this.boundingBox!==null&&Dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Dh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new pe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===A0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Lf.fromBufferAttribute(i.attributes.skinIndex,t),Df.fromBufferAttribute(i.attributes.skinWeight,t),If.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Df.getComponent(r);if(o!==0){let a=Lf.getComponent(r);Nf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Hx.copy(If).applyMatrix4(Nf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ou=class extends Rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},$o=class extends di{constructor(t=null,e=1,n=1,i,r,o,a,c,l=xn,h=xn,d,f){super(null,o,a,c,l,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uf=new Gt,Wx=new Gt,_l=class s{constructor(t=[],e=[]){this.uuid=to(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Wx;Uf.multiplyMatrices(a,e[r]),Uf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new $o(e,t,t,zn,Gi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ou),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Ya=class extends Ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},No=new Gt,zf=new Gt,Zc=[],Of=new Ai,Xx=new Gt,Fa=new ht,Ua=new hs,He=class extends ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ya(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,No),Of.copy(t.boundingBox).applyMatrix4(No),this.boundingBox.union(Of)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,No),Ua.copy(t.boundingSphere).applyMatrix4(No),this.boundingSphere.union(Ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(n),t.ray.intersectsSphere(Ua)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,No),zf.multiplyMatrices(n,No),Fa.matrixWorld=zf,Fa.raycast(t,Zc);for(let o=0,a=Zc.length;o<a;o++){let c=Zc[o];c.instanceId=r,c.object=this,e.push(c)}Zc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ya(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $o(new Float32Array(i*this.count),i,this.count,Qf,Gi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var au=class extends vr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bf=new Gt,cu=new Ha,$c=new hs,Jc=new H,Ml=class extends Rn{constructor(t=new Ee,e=new au){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$c.copy(n.boundingSphere),$c.applyMatrix4(i),$c.radius+=r,t.ray.intersectsSphere($c)===!1)return;Bf.copy(i).invert(),cu.copy(t.ray).applyMatrix4(Bf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let g=f,y=u;g<y;g++){let m=l.getX(g);Jc.fromBufferAttribute(d,m),kf(Jc,m,c,i,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=f,y=u;g<y;g++)Jc.fromBufferAttribute(d,g),kf(Jc,g,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kf(s,t,e,n,i,r,o){let a=cu.distanceSqToPoint(s);if(a<e){let c=new H;cu.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,u=(o-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new bt:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new H,i=[],r=[],o=[],a=new H,c=new Gt;for(let u=0;u<=t;u++){let g=u/t;i[u]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(vn(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(vn(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],u*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Za=class extends Ti{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new bt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lu=class extends Za{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uu(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+d)+(c-a)/d;f*=h,u*=h,i(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Kc=new H,Nh=new Uu,Fh=new Uu,Uh=new Uu,Os=class extends Ti{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new H){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Kc.subVectors(i[0],i[1]).add(i[0]),l=Kc);let d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Kc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Kc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Nh.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,y,m),Fh.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,y,m),Uh.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Nh.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Fh.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Uh.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(Nh.calc(c),Fh.calc(c),Uh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new H().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gf(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function qx(s,t){let e=1-s;return e*e*t}function Yx(s,t){return 2*(1-s)*s*t}function Zx(s,t){return s*s*t}function Oa(s,t,e,n){return qx(s,t)+Yx(s,e)+Zx(s,n)}function $x(s,t){let e=1-s;return e*e*e*t}function Jx(s,t){let e=1-s;return 3*e*e*s*t}function Kx(s,t){return 3*(1-s)*s*s*t}function jx(s,t){return s*s*s*t}function Ba(s,t,e,n,i){return $x(s,t)+Jx(s,e)+Kx(s,n)+jx(s,i)}var bl=class extends Ti{constructor(t=new bt,e=new bt,n=new bt,i=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new bt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ba(t,i.x,r.x,o.x,a.x),Ba(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hu=class extends Ti{constructor(t=new H,e=new H,n=new H,i=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new H){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ba(t,i.x,r.x,o.x,a.x),Ba(t,i.y,r.y,o.y,a.y),Ba(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends Ti{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uu=class extends Ti{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends Ti{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Oa(t,i.x,r.x,o.x),Oa(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},El=class extends Ti{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Oa(t,i.x,r.x,o.x),Oa(t,i.y,r.y,o.y),Oa(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Gf(a,c.x,l.x,h.x,d.x),Gf(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new bt().fromArray(i))}return this}},Tl=Object.freeze({__proto__:null,ArcCurve:lu,CatmullRomCurve3:Os,CubicBezierCurve:bl,CubicBezierCurve3:hu,EllipseCurve:Za,LineCurve:wl,LineCurve3:uu,QuadraticBezierCurve:Sl,QuadraticBezierCurve3:El,SplineCurve:Al}),du=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Tl[i.type]().fromJSON(i))}return this}},Jo=class extends du{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wl(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Sl(this.currentPoint.clone(),new bt(t,e),new bt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new bl(this.currentPoint.clone(),new bt(t,e),new bt(n,i),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Al(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new Za(t,e,n,i,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yr=class s extends Ee{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=vn(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new H,f=new bt,u=new H,g=new H,y=new H,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-m,u.z=p*0,y.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),c.push(u.x,u.y,u.z),y.copy(g)}for(let v=0;v<=e;v++){let x=n+v*h*i,_=Math.sin(x),b=Math.cos(x);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*_,d.y=t[w].y,d.z=t[w].x*b,o.push(d.x,d.y,d.z),f.x=v/e,f.y=w/(t.length-1),a.push(f.x,f.y);let E=c[3*w+0]*_,A=c[3*w+1],C=c[3*w+0]*b;l.push(E,A,C)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){let _=x+v*t.length,b=_,w=_+t.length,E=_+t.length+1,A=_+1;r.push(b,w,A),r.push(E,A,w)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Bs=class s extends yr{constructor(t=1,e=1,n=4,i=8){let r=new Jo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}};var oe=class s extends Ee{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,y=[],m=n/2,p=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(u,2));function v(){let _=new H,b=new H,w=0,E=(e-t)/n;for(let A=0;A<=r;A++){let C=[],M=A/r,S=M*(e-t)+t;for(let P=0;P<=i;P++){let U=P/i,I=U*c+a,z=Math.sin(I),L=Math.cos(I);b.x=S*z,b.y=-M*n+m,b.z=S*L,d.push(b.x,b.y,b.z),_.set(z,E,L).normalize(),f.push(_.x,_.y,_.z),u.push(U,1-M),C.push(g++)}y.push(C)}for(let A=0;A<i;A++)for(let C=0;C<r;C++){let M=y[C][A],S=y[C+1][A],P=y[C+1][A+1],U=y[C][A+1];h.push(M,S,U),h.push(S,P,U),w+=6}l.addGroup(p,w,0),p+=w}function x(_){let b=g,w=new bt,E=new H,A=0,C=_===!0?t:e,M=_===!0?1:-1;for(let P=1;P<=i;P++)d.push(0,m*M,0),f.push(0,M,0),u.push(.5,.5),g++;let S=g;for(let P=0;P<=i;P++){let I=P/i*c+a,z=Math.cos(I),L=Math.sin(I);E.x=C*L,E.y=m*M,E.z=C*z,d.push(E.x,E.y,E.z),f.push(0,M,0),w.x=z*.5+.5,w.y=L*.5*M+.5,u.push(w.x,w.y),g++}for(let P=0;P<i;P++){let U=b+P,I=S+P;_===!0?h.push(I,I+1,U):h.push(I+1,I,U),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class s extends oe{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fu=class s extends Ee{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let x=new H,_=new H,b=new H;for(let w=0;w<e.length;w+=3)u(e[w+0],x),u(e[w+1],_),u(e[w+2],b),c(x,_,b,v)}function c(v,x,_,b){let w=b+1,E=[];for(let A=0;A<=w;A++){E[A]=[];let C=v.clone().lerp(_,A/w),M=x.clone().lerp(_,A/w),S=w-A;for(let P=0;P<=S;P++)P===0&&A===w?E[A][P]=C:E[A][P]=C.clone().lerp(M,P/S)}for(let A=0;A<w;A++)for(let C=0;C<2*(w-A)-1;C++){let M=Math.floor(C/2);C%2===0?(f(E[A][M+1]),f(E[A+1][M]),f(E[A][M])):(f(E[A][M+1]),f(E[A+1][M+1]),f(E[A+1][M]))}}function l(v){let x=new H;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(v),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let v=new H;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let _=m(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(_,1-b)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let x=o[v+0],_=o[v+2],b=o[v+4],w=Math.max(x,_,b),E=Math.min(x,_,b);w>.9&&E<.1&&(x<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,x){let _=v*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){let v=new H,x=new H,_=new H,b=new H,w=new bt,E=new bt,A=new bt;for(let C=0,M=0;C<r.length;C+=9,M+=6){v.set(r[C+0],r[C+1],r[C+2]),x.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),w.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),b.copy(v).add(x).add(_).divideScalar(3);let S=m(b);y(w,M+0,v,S),y(E,M+2,x,S),y(A,M+4,_,S)}}function y(v,x,_,b){b<0&&v.x===1&&(o[x]=v.x-1),_.x===0&&_.z===0&&(o[x]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Ei=class extends Jo{constructor(t){super(t),this.uuid=to(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Jo().fromJSON(i))}return this}},Qx={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=mp(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,f,u;if(n&&(r=sv(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let g=e;g<i;g+=e)d=s[g],f=s[g+1],d<a&&(a=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return $a(r,o,e,a,c,u,0),o}};function mp(s,t,e,n,i){let r,o;if(i===mv(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Vf(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Vf(r,s[r],s[r+1],o);return o&&Fl(o,o.next)&&(Ka(o),o=o.next),o}function Jr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Fl(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Ka(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $a(s,t,e,n,i,r,o){if(!s)return;!o&&r&&lv(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?ev(s,n,i,r):tv(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Ka(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=nv(Jr(s),t,e),$a(s,t,e,n,i,r,2)):o===2&&iv(s,t,e,n,i,r):$a(Jr(s),t,e,n,i,r,1);break}}}function tv(s){let t=s.prev,e=s,n=s.next;if(Oe(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&Oo(i,a,r,c,o,l,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ev(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Oe(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,d=r.y,f=o.y,u=a<c?a<l?a:l:c<l?c:l,g=h<d?h<f?h:f:d<f?d:f,y=a>c?a>l?a:l:c>l?c:l,m=h>d?h>f?h:f:d>f?d:f,p=pu(u,g,t,e,n),v=pu(y,m,t,e,n),x=s.prevZ,_=s.nextZ;for(;x&&x.z>=p&&_&&_.z<=v;){if(x.x>=u&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Oo(a,h,c,d,l,f,x.x,x.y)&&Oe(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=u&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Oo(a,h,c,d,l,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=u&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Oo(a,h,c,d,l,f,x.x,x.y)&&Oe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=u&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Oo(a,h,c,d,l,f,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function nv(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Fl(i,r)&&gp(i,n,n.next,r)&&Ja(i,r)&&Ja(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ka(n),Ka(n.next),n=s=r),n=n.next}while(n!==s);return Jr(n)}function iv(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dv(o,a)){let c=xp(o,a);o=Jr(o,o.next),c=Jr(c,c.next),$a(o,t,e,n,i,r,0),$a(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function sv(s,t,e,n){let i=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=mp(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(uv(l));for(i.sort(rv),r=0;r<i.length;r++)e=ov(i[r],e);return e}function rv(s,t){return s.x-t.x}function ov(s,t){let e=av(s,t);if(!e)return t;let n=xp(e,s);return Jr(n,n.next),Jr(e,e.next)}function av(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,c=i.x,l=i.y,h=1/0,d;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Oo(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Ja(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&cv(i,e)))&&(i=e,h=d)),e=e.next;while(e!==a);return i}function cv(s,t){return Oe(s.prev,s,t.prev)<0&&Oe(t.next,s,s.next)<0}function lv(s,t,e,n){let i=s;do i.z===0&&(i.z=pu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,hv(i)}function hv(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function pu(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function uv(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Oo(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function dv(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!fv(s,t)&&(Ja(s,t)&&Ja(t,s)&&pv(s,t)&&(Oe(s.prev,s,t.prev)||Oe(s,t.prev,t))||Fl(s,t)&&Oe(s.prev,s,s.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Fl(s,t){return s.x===t.x&&s.y===t.y}function gp(s,t,e,n){let i=Qc(Oe(s,t,e)),r=Qc(Oe(s,t,n)),o=Qc(Oe(e,n,s)),a=Qc(Oe(e,n,t));return!!(i!==r&&o!==a||i===0&&jc(s,e,t)||r===0&&jc(s,n,t)||o===0&&jc(e,s,n)||a===0&&jc(e,t,n))}function jc(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Qc(s){return s>0?1:s<0?-1:0}function fv(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&gp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ja(s,t){return Oe(s.prev,s,s.next)<0?Oe(s,t,s.next)>=0&&Oe(s,s.prev,t)>=0:Oe(s,t,s.prev)<0||Oe(s,s.next,t)<0}function pv(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function xp(s,t){let e=new mu(s.i,s.x,s.y),n=new mu(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vf(s,t,e,n){let i=new mu(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ka(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function mu(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mv(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var zs=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Hf(t),Wf(n,t);let o=t.length;e.forEach(Hf);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Wf(n,e[c]);let a=Qx.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Hf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Wf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Kr=class s extends Ee{constructor(t=new Ei([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Jt(i,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:gv,x,_=!1,b,w,E,A;p&&(x=p.getSpacedPoints(h),_=!0,f=!1,b=p.computeFrenetFrames(h,!1),w=new H,E=new H,A=new H),f||(m=0,u=0,g=0,y=0);let C=a.extractPoints(l),M=C.shape,S=C.holes;if(!zs.isClockWise(M)){M=M.reverse();for(let O=0,ft=S.length;O<ft;O++){let it=S[O];zs.isClockWise(it)&&(S[O]=it.reverse())}}let U=zs.triangulateShape(M,S),I=M;for(let O=0,ft=S.length;O<ft;O++){let it=S[O];M=M.concat(it)}function z(O,ft,it){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(ft,it)}let L=M.length,k=U.length;function G(O,ft,it){let mt,lt,It,Lt=O.x-ft.x,dt=O.y-ft.y,Nt=it.x-O.x,N=it.y-O.y,R=Lt*Lt+dt*dt,K=Lt*N-dt*Nt;if(Math.abs(K)>Number.EPSILON){let st=Math.sqrt(R),vt=Math.sqrt(Nt*Nt+N*N),gt=ft.x-dt/st,_t=ft.y+Lt/st,wt=it.x-N/vt,xt=it.y+Nt/vt,Et=((wt-gt)*N-(xt-_t)*Nt)/(Lt*N-dt*Nt);mt=gt+Lt*Et-O.x,lt=_t+dt*Et-O.y;let Vt=mt*mt+lt*lt;if(Vt<=2)return new bt(mt,lt);It=Math.sqrt(Vt/2)}else{let st=!1;Lt>Number.EPSILON?Nt>Number.EPSILON&&(st=!0):Lt<-Number.EPSILON?Nt<-Number.EPSILON&&(st=!0):Math.sign(dt)===Math.sign(N)&&(st=!0),st?(mt=-dt,lt=Lt,It=Math.sqrt(R)):(mt=Lt,lt=dt,It=Math.sqrt(R/2))}return new bt(mt/It,lt/It)}let V=[];for(let O=0,ft=I.length,it=ft-1,mt=O+1;O<ft;O++,it++,mt++)it===ft&&(it=0),mt===ft&&(mt=0),V[O]=G(I[O],I[it],I[mt]);let $=[],tt,ut=V.concat();for(let O=0,ft=S.length;O<ft;O++){let it=S[O];tt=[];for(let mt=0,lt=it.length,It=lt-1,Lt=mt+1;mt<lt;mt++,It++,Lt++)It===lt&&(It=0),Lt===lt&&(Lt=0),tt[mt]=G(it[mt],it[It],it[Lt]);$.push(tt),ut=ut.concat(tt)}for(let O=0;O<m;O++){let ft=O/m,it=u*Math.cos(ft*Math.PI/2),mt=g*Math.sin(ft*Math.PI/2)+y;for(let lt=0,It=I.length;lt<It;lt++){let Lt=z(I[lt],V[lt],mt);pt(Lt.x,Lt.y,-it)}for(let lt=0,It=S.length;lt<It;lt++){let Lt=S[lt];tt=$[lt];for(let dt=0,Nt=Lt.length;dt<Nt;dt++){let N=z(Lt[dt],tt[dt],mt);pt(N.x,N.y,-it)}}}let J=g+y;for(let O=0;O<L;O++){let ft=f?z(M[O],ut[O],J):M[O];_?(E.copy(b.normals[0]).multiplyScalar(ft.x),w.copy(b.binormals[0]).multiplyScalar(ft.y),A.copy(x[0]).add(E).add(w),pt(A.x,A.y,A.z)):pt(ft.x,ft.y,0)}for(let O=1;O<=h;O++)for(let ft=0;ft<L;ft++){let it=f?z(M[ft],ut[ft],J):M[ft];_?(E.copy(b.normals[O]).multiplyScalar(it.x),w.copy(b.binormals[O]).multiplyScalar(it.y),A.copy(x[O]).add(E).add(w),pt(A.x,A.y,A.z)):pt(it.x,it.y,d/h*O)}for(let O=m-1;O>=0;O--){let ft=O/m,it=u*Math.cos(ft*Math.PI/2),mt=g*Math.sin(ft*Math.PI/2)+y;for(let lt=0,It=I.length;lt<It;lt++){let Lt=z(I[lt],V[lt],mt);pt(Lt.x,Lt.y,d+it)}for(let lt=0,It=S.length;lt<It;lt++){let Lt=S[lt];tt=$[lt];for(let dt=0,Nt=Lt.length;dt<Nt;dt++){let N=z(Lt[dt],tt[dt],mt);_?pt(N.x,N.y+x[h-1].y,x[h-1].x+it):pt(N.x,N.y,d+it)}}}X(),j();function X(){let O=i.length/3;if(f){let ft=0,it=L*ft;for(let mt=0;mt<k;mt++){let lt=U[mt];W(lt[2]+it,lt[1]+it,lt[0]+it)}ft=h+m*2,it=L*ft;for(let mt=0;mt<k;mt++){let lt=U[mt];W(lt[0]+it,lt[1]+it,lt[2]+it)}}else{for(let ft=0;ft<k;ft++){let it=U[ft];W(it[2],it[1],it[0])}for(let ft=0;ft<k;ft++){let it=U[ft];W(it[0]+L*h,it[1]+L*h,it[2]+L*h)}}n.addGroup(O,i.length/3-O,0)}function j(){let O=i.length/3,ft=0;ot(I,ft),ft+=I.length;for(let it=0,mt=S.length;it<mt;it++){let lt=S[it];ot(lt,ft),ft+=lt.length}n.addGroup(O,i.length/3-O,1)}function ot(O,ft){let it=O.length;for(;--it>=0;){let mt=it,lt=it-1;lt<0&&(lt=O.length-1);for(let It=0,Lt=h+m*2;It<Lt;It++){let dt=L*It,Nt=L*(It+1),N=ft+mt+dt,R=ft+lt+dt,K=ft+lt+Nt,st=ft+mt+Nt;at(N,R,K,st)}}}function pt(O,ft,it){c.push(O),c.push(ft),c.push(it)}function W(O,ft,it){Pt(O),Pt(ft),Pt(it);let mt=i.length/3,lt=v.generateTopUV(n,i,mt-3,mt-2,mt-1);Rt(lt[0]),Rt(lt[1]),Rt(lt[2])}function at(O,ft,it,mt){Pt(O),Pt(ft),Pt(mt),Pt(ft),Pt(it),Pt(mt);let lt=i.length/3,It=v.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);Rt(It[0]),Rt(It[1]),Rt(It[3]),Rt(It[1]),Rt(It[2]),Rt(It[3])}function Pt(O){i.push(c[O*3+0]),i.push(c[O*3+1]),i.push(c[O*3+2])}function Rt(O){r.push(O.x),r.push(O.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Tl[i.type]().fromJSON(i)),new s(n,t.options)}},gv={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new bt(r,o),new bt(a,c),new bt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[i*3],u=t[i*3+1],g=t[i*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new bt(o,1-c),new bt(l,1-d),new bt(f,1-g),new bt(y,1-p)]:[new bt(a,1-c),new bt(h,1-d),new bt(u,1-g),new bt(m,1-p)]}};function xv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hi=class s extends fu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Cl=class s extends Ee{constructor(t=new Ei([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Jt(i,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function l(h){let d=i.length/3,f=h.extractPoints(e),u=f.shape,g=f.holes;zs.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];zs.isClockWise(v)===!0&&(g[m]=v.reverse())}let y=zs.triangulateShape(u,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];u=u.concat(v)}for(let m=0,p=u.length;m<p;m++){let v=u[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=y.length;m<p;m++){let v=y[m],x=v[0]+d,_=v[1]+d,b=v[2]+d;n.push(x,_,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return vv(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function vv(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var ce=class s extends Ee{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new H,f=new H,u=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let v=[],x=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let w=b/e;d.x=-t*Math.cos(i+w*r)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(i+w*r)*Math.sin(o+x*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),m.push(w+_,1-x),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let x=h[p][v+1],_=h[p][v],b=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&u.push(x,_,w),(p!==n-1||c<Math.PI)&&u.push(_,b,w)}this.setIndex(u),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(y,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pe=class s extends Ee{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new H,d=new H,f=new H;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){let y=g/i*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){let y=(i+1)*u+g-1,m=(i+1)*(u-1)+g-1,p=(i+1)*(u-1)+g,v=(i+1)*u+g;o.push(y,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var _r=class s extends Ee{constructor(t=new El(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new bt,h=new H,d=[],f=[],u=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(u,2));function y(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),v(),p()}function m(x){h=t.getPointAt(x/e,h);let _=o.normals[x],b=o.binormals[x];for(let w=0;w<=i;w++){let E=w/i*Math.PI*2,A=Math.sin(E),C=-Math.cos(E);c.x=C*_.x+A*b.x,c.y=C*_.y+A*b.y,c.z=C*_.z+A*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=i;_++){let b=(i+1)*(x-1)+(_-1),w=(i+1)*x+(_-1),E=(i+1)*x+_,A=(i+1)*(x-1)+_;g.push(b,w,A),g.push(w,E,A)}}function v(){for(let x=0;x<=e;x++)for(let _=0;_<=i;_++)l.x=x/e,l.y=_/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Tl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Rl=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ae=class extends vr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sp,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function tl(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function yv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ko=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gu=class extends Ko{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bd,endingEnd:Bd}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case kd:r=t,a=2*e-n;break;case Gd:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kd:o=t,c=2*n-e;break;case Gd:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(i-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,x=(-1-u)*m+(1.5+u)*y+.5*g,_=u*m-u*y;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+v*o[l+b]+x*o[c+b]+_*o[d+b];return r}},xu=class extends Ko{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},vu=class extends Ko{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Wi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tl(e,this.TimeBufferType),this.values=tl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tl(t.times,Array),values:tl(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case nl:e=this.InterpolantFactoryMethodDiscrete;break;case il:e=this.InterpolantFactoryMethodLinear;break;case rh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nl;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&yv(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===rh,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let d=a*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[f+g]||y!==e[u+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=il;var jr=class extends Wi{};jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=nl;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends Wi{};yu.prototype.ValueTypeName="color";var _u=class extends Wi{};_u.prototype.ValueTypeName="number";var Mu=class extends Ko{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)se.slerpFlat(r,0,o,l-a,o,l,c);return r}},ja=class extends Wi{InterpolantFactoryMethodLinear(t){return new Mu(this.times,this.values,this.getValueSize(),t)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.DefaultInterpolation=il;ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends Wi{};Qr.prototype.ValueTypeName="string";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=nl;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var bu=class extends Wi{};bu.prototype.ValueTypeName="vector";var wu=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},_v=new wu,Su=class{constructor(t){this.manager=t!==void 0?t:_v,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Su.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eu=class extends Rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var zh=new Gt,Xf=new H,qf=new H,Au=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xf),qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qf),e.updateMatrixWorld(),zh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Tu=class extends Au{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pl=class extends Eu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new Tu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zu="\\[\\]\\.:\\/",Mv=new RegExp("["+zu+"]","g"),Ou="[^"+zu+"]",bv="[^"+zu.replace("\\.","")+"]",wv=/((?:WC+[\/:])*)/.source.replace("WC",Ou),Sv=/(WCOD+)?/.source.replace("WCOD",bv),Ev=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),Av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),Tv=new RegExp("^"+wv+Sv+Ev+Av+"$"),Cv=["material","materials","bones","map"],Cu=class{constructor(t,e,n){let i=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mv,"")}static parseTrackName(t){let e=Tv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Cv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Cu;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var My=new Float32Array(1);var Il=class{constructor(){this.type="ShapePath",this.color=new Yt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Jo,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let v=[];for(let x=0,_=p.length;x<_;x++){let b=p[x],w=new Ei;w.curves=b.curves,v.push(w)}return v}function n(p,v){let x=v.length,_=!1;for(let b=x-1,w=0;w<x;b=w++){let E=v[b],A=v[w],C=A.x-E.x,M=A.y-E.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(E=v[w],C=-C,A=v[b],M=-M),p.y<E.y||p.y>A.y)continue;if(p.y===E.y){if(p.x===E.x)return!0}else{let S=M*(p.x-E.x)-C*(p.y-E.y);if(S===0)return!0;if(S<0)continue;_=!_}}else{if(p.y!==E.y)continue;if(A.x<=p.x&&p.x<=E.x||E.x<=p.x&&p.x<=A.x)return!0}}return _}let i=zs.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new Ei,c.curves=a.curves,l.push(c),l;let h=!i(r[0].getPoints());h=t?!h:h;let d=[],f=[],u=[],g=0,y;f[g]=void 0,u[g]=[];for(let p=0,v=r.length;p<v;p++)a=r[p],y=a.getPoints(),o=i(y),o=t?!o:o,o?(!h&&f[g]&&g++,f[g]={s:new Ei,p:y},f[g].s.curves=a.curves,h&&g++,u[g]=[]):u[g].push({h:a,p:y[0]});if(!f[0])return e(r);if(f.length>1){let p=!1,v=0;for(let x=0,_=f.length;x<_;x++)d[x]=[];for(let x=0,_=f.length;x<_;x++){let b=u[x];for(let w=0;w<b.length;w++){let E=b[w],A=!0;for(let C=0;C<f.length;C++)n(E.p,f[C].p)&&(x!==C&&v++,A?(A=!1,d[C].push(E)):p=!0);A&&d[x].push(E)}}v>0&&p===!1&&(u=d)}let m;for(let p=0,v=f.length;p<v;p++){c=f[p].s,l.push(c),m=u[p];for(let x=0,_=m.length;x<_;x++)c.holes.push(m[x].h)}return l}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var Rv=new H(0,1,0),Pv=[.078,.0165,.0105],Bu=(s,t)=>{let e=new Float32Array(s*s);for(let n=0;n<s;n++)for(let i=0;i<s;i++)e[n*s+i]=t(i/s,n/s,i,n);return e};function ks(s,t){let e=new Float32Array(s*s),n=t*9301+49297;for(let r=0;r<s*s;r++)n=n*16807%2147483647,e[r]=n/2147483647;let i=r=>r*r*r*(r*(r*6-15)+10);return(r,o)=>{let a=r*s,c=o*s,l=Math.floor(a),h=Math.floor(c),d=i(a-l),f=i(c-h),u=(l%s+s)%s,g=(h%s+s)%s,y=(u+1)%s,m=(g+1)%s;return(e[g*s+u]*(1-d)+e[g*s+y]*d)*(1-f)+(e[m*s+u]*(1-d)+e[m*s+y]*d)*f}}var vp=(s,t,e)=>{let n=new $o(s,t,t,zn,ls);return n.wrapS=n.wrapT=Va,n.magFilter=mn,n.minFilter=Fs,n.generateMipmaps=!0,n.anisotropy=e||4,n.needsUpdate=!0,n};function ku(s,t,e,n,i){let r=1e9,o=-1e9;for(let l of s)l<r&&(r=l),l>o&&(o=l);let a=new Uint8Array(t*t*4),c=(l,h)=>s[(h+t)%t*t+(l+t)%t];for(let l=0;l<t;l++)for(let h=0;h<t;h++){let d=(l*t+h)*4,f=(c(h-1,l)-c(h+1,l))*e*t*.5,u=(c(h,l-1)-c(h,l+1))*e*t*.5;a[d]=127.5+127.5*Math.max(-1,Math.min(1,f)),a[d+1]=127.5+127.5*Math.max(-1,Math.min(1,u)),a[d+2]=255*(s[l*t+h]-r)/(o-r||1),a[d+3]=n?255*Math.max(0,Math.min(1,n(h/t,l/t,h,l))):255}return vp(a,t,i)}var Vu={};function Hu(s){let t=Vu[s?1:0]||(Vu[s?1:0]={}),e=Iv(s,t);return t.rough?[]:[()=>e.next(),()=>e.next(),()=>e.next(),()=>e.next()]}function*Iv(s,t){let e=s?256:512,n=256,i=11,r=()=>(i=i*16807%2147483647)/2147483647,o=[];for(let A=0;A<46;A++){let C=1.6+Math.pow(r(),1.6)*15,M=(r()-.5)*2.5+(r()<.3?1.4:0),S=Math.round(Math.cos(M)*C),P=Math.round(Math.sin(M)*C);(S||P)&&o.push([S,P,r()*6.283,1/Math.pow(Math.hypot(S,P),1.35)])}let a=Bu(n,(A,C)=>{let M=0;for(let[S,P,U,I]of o)M+=Math.sin(6.28318*(S*A+P*C)+U)*I;return M});t.water=ku(a,n,.075,null,8),yield;let c=s?384:560,l=new Float32Array(n*n),h=.03;for(let A=0;A<c;A++)for(let C=0;C<c;C++){let M=C/c,S=A/c,P=0,U=0;for(let ut=0;ut<o.length;ut+=1){let[J,X,j,ot]=o[ut],pt=Math.cos(6.28318*(J*M+X*S)+j)*ot*6.28318;P+=pt*J,U+=pt*X}let I=((M-P*h*.0155)%1+1)%1*n,z=((S-U*h*.0155)%1+1)%1*n,L=I|0,k=z|0,G=I-L,V=z-k,$=(L+1)%n,tt=(k+1)%n;l[k*n+L]+=(1-G)*(1-V),l[k*n+$]+=G*(1-V),l[tt*n+L]+=(1-G)*V,l[tt*n+$]+=G*V}let d=new Uint8Array(n*n*4),f=c*c/n/n;for(let A=0;A<n*n;A++){let C=Math.min(1,l[A]/f/5.2);d[A*4]=d[A*4+1]=d[A*4+2]=d[A*4+3]=255*Math.sqrt(C)}t.caus=vp(d,n,4),yield;let u=ks(4,3),g=ks(9,5),y=ks(32,7),m=ks(128,8),p=ks(256,9),v=Bu(e,(A,C)=>{let M=(u(A,C)-.5)*.2+(g(A,C)-.5)*.055,S=(C+M)*9*6.28318+Math.sin(A*6.28318)*1.2;return Math.pow(.5+.5*Math.sin(S),1.7)*.62*(.55+.9*u(A+.3,C+.6))+y(A,C)*.13+m(A,C)*.055+p(A,C)*.04});t.sand=ku(v,e,.0135,(A,C)=>{let M=p(A*1,C*1),S=m(A+.21,C+.4);return .5+(M-.5)*.55+(S-.5)*.35+(y(A+.5,C)-.5)*.25+(M>.968?.4:0)-(M<.03?.35:0)},8),yield;let x=ks(6,21),_=ks(16,22),b=ks(48,23),w=ks(128,24),E=Bu(256,(A,C)=>(1-Math.abs(x(A,C)*2-1))*.5+(1-Math.abs(_(A,C)*2-1))*.28+b(A,C)*.16+w(A,C)*.08);t.rough=ku(E,256,.03,(A,C)=>_(A+.3,C+.1)*.55+b(A,C)*.3+w(A,C)*.15,8)}var Gu=`
#define PI 3.14159265
/* the sky of a clear summer day, and as the sun comes down the sky of an evening: warm where the sun is, rose behind us, deep blue above */
vec3 skyCol(vec3 d,vec3 s){float h=max(d.y,0.),ev=smoothstep(.46,.16,s.y);vec3 c=mix(vec3(.40,.72,1.02),vec3(.030,.165,.60),pow(h,.46));c=mix(c,vec3(.80,.90,1.0),exp(-h*9.)*.45);float m=max(dot(d,s),0.),az=dot(normalize(d.xz+1e-5),normalize(s.xz))*.5+.5;
 vec3 e=mix(mix(vec3(.86,.56,.50),vec3(1.38,.66,.26),az*az),vec3(.17,.29,.52),pow(h,.40));e+=vec3(1.1,.50,.16)*exp(-h*7.)*az*az*.55;c=mix(c,e,ev);
 c+=mix(vec3(1.,.80,.55),vec3(1.5,.62,.22),ev)*(pow(m,6.)*mix(.16,.34,ev)+pow(m,60.)*mix(.55,1.1,ev));return c*1.12;}
/* the water around us, by direction and depth. up is bright, down is deep */
vec3 deepCol(vec3 d,vec3 s,float y){float u=d.y*.5+.5,ev=smoothstep(.46,.16,s.y);vec3 c=mix(vec3(.003,.050,.110),vec3(.012,.195,.385),smoothstep(.05,.62,u));c=mix(c,vec3(.085,.52,.78),smoothstep(.55,1.,u)*.8);float m=max(dot(d,s),0.);c*=mix(vec3(1.),vec3(1.05,.66,.62),ev);c+=mix(vec3(.30,.72,.80),vec3(1.05,.62,.34),ev)*(pow(m,5.)*.26+pow(m,26.)*.55);return c*exp(y*.045);}
`,Lv=`vec3 clouds(vec3 c,vec3 n,vec3 s){if(n.y<.015)return c;vec2 p=n.xz/(n.y+.22)*.105+t*.0004;vec4 a=texture2D(tR,p*vec2(.55,1.5)+.1),b=texture2D(tR,p*2.7+a.a*.10);float k=a.a*.62+b.a*.30+a.b*.16;float m=max(dot(n,s),0.);float ci=smoothstep(.50,.86,k)*smoothstep(.10,.38,n.y)*.26;float ev=smoothstep(.46,.16,s.y);vec3 lit=mix(mix(vec3(.86,.90,.96),vec3(1.12,1.06,.98),.45+.55*m),mix(vec3(.80,.50,.52),vec3(1.5,.80,.42),.3+.7*m),ev);c=mix(c,lit*1.25,ci);
 float az=atan(n.x,n.z);if(n.y<.55){/* heaps of summer cloud, lit from the side of the sun */
 #define FB(q) (texture2D(tR,(q)*vec2(3.,.35)).b*.50+texture2D(tR,(q)*vec2(7.,.9)+.3).a*.26+texture2D(tR,(q)*vec2(19.,2.6)).a*.15+texture2D(tR,(q)*vec2(51.,7.)).a*.09)
 float a1=az*.1591549;vec2 q=vec2(a1,n.y*2.1-.02);float hb=texture2D(tR,vec2(a1*2.+.37,.3)).b,big=smoothstep(.30,.75,hb);float top=.05+.21*big,cv=.49-.13*big+.55*smoothstep(top*.35,top,n.y)+.30*smoothstep(.05,.02,n.y);float dn=FB(q),d2=FB(q+vec2(sign(sin(atan(s.x,s.z)-az))*.0049,.045));float cu=smoothstep(cv,cv+.10,dn);float li=clamp(.62+(dn-d2)*5.5+(n.y-.10)*.9,0.,1.);vec3 cc=mix(mix(vec3(.56,.64,.76),vec3(1.22,1.14,1.03),li),mix(vec3(.40,.33,.46),vec3(1.55,.86,.52),li),ev);c=mix(c,cc*1.18,cu*smoothstep(.015,.05,n.y)*.94);}return c;}`,Dv=`
float wH(vec2 p,float t){return sin(p.x*.42+t*.85)*.034+sin(p.y*.55-t*.72+1.3)*.030+sin((p.x+p.y)*.83+t*1.25)*.016+sin((p.x-p.y)*1.2-t*1.5)*.011;}
vec2 wS(vec2 p,float t,float D){vec2 g=vec2(cos(p.x*.42+t*.85)*.0143+cos((p.x+p.y)*.83+t*1.25)*.0133+cos((p.x-p.y)*1.2-t*1.5)*.0132,cos(p.y*.55-t*.72+1.3)*.0165+cos((p.x+p.y)*.83+t*1.25)*.0133-cos((p.x-p.y)*1.2-t*1.5)*.0132);
 vec2 a=texture(tW,p*.115+vec2(t*.016,t*.010)).xy*2.-1.,b=texture(tW,p.yx*.27+vec2(-t*.024,t*.018)).xy*2.-1.,c=texture(tW,p*.71+vec2(t*.030,-t*.036)).xy*2.-1.;float f=1./(1.+D*.03);return -g*1.7+(a*.155+b.yx*.12+c*.060*f)*mix(1.,.42,smoothstep(8.,110.,D));}
`,Nv="in vec3 position;out vec2 uv;void main(){uv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Fv="precision highp float;precision highp sampler2D;in vec2 uv;out vec4 O;",Gs=(s,t)=>new Rl({glslVersion:al,vertexShader:Nv,fragmentShader:Fv+s,uniforms:t,depthTest:!1,depthWrite:!1,blending:as}),Qo=class{constructor(t,e={}){let n=this.r=new qa({canvas:t,context:e.context,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"default"});this.o=e,this.q=e.q??2,n.toneMapping=cs,n.outputColorSpace=us,n.autoClear=!0,n.shadowMap.enabled=!0,n.shadowMap.type=Ru,n.setPixelRatio(1),this.type=Zr,this.scene=new Zo,this.cam=new Cn(50,1,.08,600),this.time={value:0};for(let c of Hu(e.low))c();this.T=Vu[e.low?1:0];let i=this.sun=new Pl("#FFF0D8",4.6);i.castShadow=!0,i.shadow.mapSize.set(e.shmap||2048,e.shmap||2048),i.shadow.bias=-6e-4,i.shadow.normalBias=.022,i.shadow.radius=3,i.shadow.camera.near=1,i.shadow.camera.far=80,this.sunDir=new H(.46,.8,-.38).normalize(),this.scene.add(i,i.target),this.shared={uT:this.time,tC:{value:this.T.caus},tS:{value:this.T.sand},tR:{value:this.T.rough},uS:{value:this.sunDir},uWet:{value:0},uAmb:{value:1}};let r=new ht(new ce(400,32,20),new _n({side:yn,depthWrite:!1,uniforms:{s:{value:this.sunDir},tR:{value:this.T.rough},t:this.time},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:Gu+"varying vec3 d;uniform vec3 s;uniform sampler2D tR;uniform float t;"+Lv+"void main(){vec3 n=normalize(d);vec3 c=skyCol(n,s);c=clouds(c,n,s);{float ev=smoothstep(.46,.16,s.y);c+=mix(vec3(1.,.9,.72),vec3(1.,.55,.22),ev)*smoothstep(mix(.99955,.9990,ev),mix(.9998,.9993,ev),dot(n,s))*mix(40.,14.,ev);}gl_FragColor=vec4(c,900.);}"}));r.frustumCulled=!1,r.renderOrder=-9,this.scene.add(r),this.sky=r,this.envs(),this.scene.environment=this.envA,this.fsc=new Zo,this.fq=new ht(new $n(2,2)),this.fq.frustumCulled=!1,this.fsc.add(this.fq),this.fc=new qo(-1,1,1,-1,0,1);let o=this.U={tA:{value:null},tG:{value:null},tM:{value:null},tW:{value:this.T.water},tC:{value:this.T.caus},t:this.time,s:{value:this.sunDir},cp:{value:new H},rx:{value:new H},uy:{value:new H},fw:{value:new H},px:{value:new bt},mvp:{value:new Gt},vp:{value:new Gt},tSh:{value:null},SM:{value:new Gt},sd:{value:new pe(0,0,0,0)},mir:{value:0},mo:{value:new pe(0,0,0,0)},qk:{value:2},floor0:{value:-5},wash:{value:new pe(0,0,0,0)},jet:{value:new pe(0,0,0,0)},spl:{value:[0,1,2,3,4,5].map(()=>new pe(0,0,0,0))},spn:{value:0}},a=Gu+`uniform sampler2D tA,tG,tM,tW,tC;uniform float t,mir,qk,floor0;uniform vec4 mo;uniform vec4 wash,jet,spl[6];uniform float spn;uniform vec3 s,cp,rx,uy,fw;uniform vec2 px;uniform mat4 mvp,vp,SM;uniform sampler2D tSh;uniform vec4 sd;/* on, bias, dice, */
float shd(vec3 q){vec3 sr=refract(-s,vec3(0.,1.,0.),.752);vec3 p=q.y<0.?q-sr*(q.y/sr.y):q;vec4 h=SM*vec4(p,1.);vec3 c=h.xyz/h.w;if(c.x<0.||c.y<0.||c.x>1.||c.y>1.)return 1.;vec2 g=smoothstep(vec2(.5),vec2(.40),abs(c.xy-.5));return mix(1.,step(c.z-sd.y,dot(texture(tSh,c.xy),vec4(5.937181e-8,1.519918e-5,.00389099,.99609375))),g.x*g.y*step(c.z,1.));}
const vec3 SG=vec3(${Pv.join(",")});
vec3 ray(vec2 u){return normalize(fw+rx*(u.x*2.-1.)+uy*(u.y*2.-1.));}
`+Dv;this.mG=Gs(a+`float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float ca(vec2 p){return min(texture(tC,p*.085+vec2(t*.011,t*.007)).r,texture(tC,p*.085*1.31+vec2(-t*.009,t*.012)).r);}
void main(){vec3 d=ray(uv);float D=texture(tA,uv).a,g=0.,ao=1.;vec2 fr=gl_FragCoord.xy;
 bool wet=(cp+d*.12).y<wH(cp.xz+d.xz*.12,t);
 if(wet){float e=min(D,24.);if(d.y>.001)e=min(e,-cp.y/d.y);const int N=14;float j=ign(fr);for(int i=0;i<N;i++){float x=(float(i)+j)/float(N);float l=x*x*e;vec3 p=cp+d*l;vec2 q=p.xz-s.xz/s.y*p.y;float c=ca(q);g+=smoothstep(.40,.86,c)*exp(p.y*.10-l*.045)*2.*x;}g*=e/float(N)*.72;}
 /* corners: neighbours that stand in front of this point take some of its light */
 if(D<60.&&qk>1.5){vec3 p=cp+d*D;float r=.34/D,a0=ign(fr+17.)*6.283,o=0.;for(int i=0;i<9;i++){float a=a0+float(i)*2.39996,k=sqrt((float(i)+.5)/9.);vec2 u2=uv+vec2(cos(a),sin(a)*px.x/px.y)*k*r*.62;float D2=texture(tA,u2).a;float df=D-D2;o+=smoothstep(.02,.12,df)*smoothstep(.75,.25,df);}ao=1.-o/9.*.95;}
 O=vec4(g,ao,min(D,900.),1.);}`,o),this.mGb=Gs("uniform sampler2D tG;uniform vec2 px;void main(){vec4 c=texture(tG,uv);vec2 s=vec2(0.);float w=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec4 q=texture(tG,uv+vec2(x,y)*px);float k=exp(-abs(q.b-c.b)*2.2/max(.4,c.b*.12))+.0001;s+=q.rg*k;w+=k;}O=vec4(s/w,c.b,1.);}",{tG:{value:null},px:{value:new bt}}),this.mW=Gs(a+`
vec3 air(vec3 c,float D,vec3 d){float h=1.-exp(-max(0.,D-25.)*.0016);return mix(c,mix(vec3(.70,.84,.95)*1.15,vec3(1.02,.66,.50),smoothstep(.46,.16,s.y)),h);}
/* light after a way of l metres in the water */
vec3 sea(vec3 c,float l,vec3 d,float y,float g){vec3 T=exp(-SG*l);float m=max(dot(d,s),0.);return c*T+deepCol(d,s,y)*(1.-exp(-SG*l*vec3(.55,.9,1.)))*(1.+.0)+vec3(.45,.92,.98)*g*(.28+1.15*pow(m,3.));}
void main(){vec3 d=ray(uv);vec4 A=texture(tA,uv);float D=A.a;vec3 G=texture(tG,uv).rgb;
 /* a dot on the edge holds two things: something near, and the sea behind it. they are taken apart, the water is laid on the part behind, and then they are put together again. so ropes, rails and hulls keep a clean edge over the water */
 float ed=0.;vec3 nr=vec3(0.);if(cp.y>.05&&d.y<.02){vec4 F=A;float Dn=D;for(int i=0;i<8;i++){float a=float(i)*.7854;vec4 q=texture(tA,uv+vec2(cos(a),sin(a))*1.42/px);if(q.a>F.a)F=q;Dn=min(Dn,q.a);}float e0=d.y<-1e-4?-cp.y/d.y:1e4;if(F.a>Dn*1.06+.25&&Dn<e0&&F.a>e0){ed=clamp((F.a-D)/(F.a-Dn),0.,1.);if(ed>.985)ed=1.;if(ed>0.&&ed<1.){nr=max(A.rgb-F.rgb*(1.-ed),vec3(0.));A=F;D=F.a;}else ed=0.;}}
 vec3 lens=cp+d*.12;float hl=wH(lens.xz,t);bool wet=lens.y<hl;vec3 col=A.rgb*mix(1.,G.g,step(D,80.));
 /* where the ray meets the surface */
 float e=-1.;if(abs(d.y)>1e-4){e=(0.-cp.y)/d.y;for(int i=0;i<3;i++){if(e<=0.||e>600.)break;vec3 p=cp+d*e;e=(wH(p.xz,t)-cp.y)/d.y;}}
 bool hit=e>0.&&e<D&&(wet?d.y>0.:d.y<0.);
 if(!hit&&!wet&&d.y<0.&&D>300.){hit=true;e=min(600.,max(e,300.));}
 if(!wet){
  if(!hit){col=air(col,D>300.?0.:D,d);}
  else{vec3 p=cp+d*e;vec2 sl=wS(p.xz,t,e);vec3 n=normalize(vec3(sl.x,1.,sl.y));float cs=max(dot(-d,n),0.);float F=.02+.98*pow(1.-cs,5.);F*=mix(1.,.72,smoothstep(20.,140.,e));
   /* through: the picture behind, pushed aside by the wave */
   float th=D-e;vec2 of=sl*min(1.,th*.35)*vec2(px.y/px.x,1.)*(-.20)/(1.+e*.12);vec4 B=texture(tA,uv+of);if(B.a<e||(B.a<300.&&cp.y+ray(uv+of).y*B.a>.02)){of*=.3;B=texture(tA,uv+of);if(B.a<e||(B.a<300.&&cp.y+ray(uv+of).y*B.a>.02))B=A;}float w=max(B.a-e,0.);w=min(w,(cp.y+5.)/max(.08,-d.y)*1.6);vec3 rf=refract(d,n,.752);
   vec3 un=B.a>300.?vec3(0.):B.rgb;float up=.55+.45*smoothstep(0.,.25,-d.y);float ev=smoothstep(.46,.16,s.y);vec3 body=mix(vec3(.012,.30,.38)*(sd.x>.5?1.35:1.),vec3(.030,.155,.215),ev)*up;body=mix(body,mix(vec3(.006,.13,.27),vec3(.05,.085,.15),ev),smoothstep(12.,90.,e));if(sd.x>.5&&e<70.){float a=0.;for(int i=0;i<4;i++){float z=(float(i)+fract(sd.z+fract(sin(dot(uv,vec2(12.9898,78.233)))*43758.5)))/4.;a+=shd(p+rf*z*z*min(w,7.));}body*=mix(.30,1.06,a*.25);}vec3 T=exp(-SG*w*1.35);/* far away and deep the bottom isn't seen: without this a slope under the water ends in a hard line */T*=1.-smoothstep(10.,30.,e)*smoothstep(.5,2.2,-(cp.y+d.y*B.a));vec3 thru=un*T+body*(1.-exp(-vec3(.16,.13,.12)*w));
   /* mirrored: the sky, the sun, and our own boat */
   vec3 rr=reflect(d,n);rr.y=abs(rr.y);vec3 sk=skyCol(normalize(rr),s);if(mir>.5){vec3 mp=p-vec3(mo.x,0.,mo.y)*smoothstep(13.,8.,length(p.xz-mo.zw));vec4 q=mvp*vec4(mp,1.);/* the waves bend what is far more than what is near: a hill in the water breaks up, a hull stays */float ml=texture(tM,clamp(q.xy/q.w*.5+.5,0.,1.)).a;ml=ml>300.?70.:max(ml-e,.4);q=mvp*vec4(mp+vec3(sl.x,0.,sl.y)*(.6+1.5*e*ml/(e+ml)),1.);vec2 mu=q.xy/q.w*.5+.5;if(mu.x>0.&&mu.x<1.&&mu.y>0.&&mu.y<1.){vec4 M=texture(tM,mu);sk=mix(sk,M.rgb,step(M.a,300.));}}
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
 if(ed>0.)col=col*(1.-ed)+nr*mix(1.,G.g,.5);
 O=vec4(max(col,0.),hit?e:D);}`,o),this.mD=Gs("uniform sampler2D tA;uniform vec2 px,rg;void main(){vec4 s=vec4(0.);for(int i=0;i<4;i++){vec2 o=(vec2(i&1,i>>1)*2.-1.)*px;vec4 q=texture(tA,uv+o);float w=smoothstep(rg.x,rg.y,q.a)+.0005;s+=vec4(min(q.rgb,vec3(8.))*w,w);}O=s*.25;}",{tA:{value:null},px:{value:new bt},rg:{value:new bt(1e4,2e4)}}),this.mE=Gs("uniform sampler2D tA;uniform vec2 px;void main(){vec4 s=texture(tA,uv)*2.;for(int i=0;i<8;i++){float a=float(i)*.7854;s+=texture(tA,uv+vec2(cos(a),sin(a))*px*(1.2+float(i&1)*1.1));}O=s*.1;}",{tA:{value:null},px:{value:new bt}}),this.mB=Gs("uniform sampler2D tA;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;vec3 q=min(texture(tA,uv+o*px).rgb,vec3(30.));float l=max(q.r,max(q.g,q.b));c+=q*smoothstep(th,th*2.2+.001,l)/(1.+l*.08);}O=vec4(c*.25,1.);}",{tA:{value:null},px:{value:new bt},th:{value:1.05}}),this.mU=Gs("uniform sampler2D tA,tG;uniform vec2 px;uniform float k;void main(){vec3 c=texture(tA,uv).rgb*4.;c+=texture(tA,uv+vec2(px.x,0.)).rgb*2.+texture(tA,uv-vec2(px.x,0.)).rgb*2.+texture(tA,uv+vec2(0.,px.y)).rgb*2.+texture(tA,uv-vec2(0.,px.y)).rgb*2.;c+=texture(tA,uv+px).rgb+texture(tA,uv-px).rgb+texture(tA,uv+vec2(px.x,-px.y)).rgb+texture(tA,uv+vec2(-px.x,px.y)).rgb;O=vec4(c/16.+texture(tG,uv).rgb*k,1.);}",{tA:{value:null},tG:{value:null},px:{value:new bt},k:{value:0}}),this.mAc=Gs("uniform sampler2D a,b;uniform float k;void main(){vec4 x=texture(a,uv),y=texture(b,uv);y.rgb=min(y.rgb,vec3(14.));O=vec4(mix(x.rgb,y.rgb,k),mix(x.a,y.a,k));}",{a:{value:null},b:{value:null},k:{value:1}}),this.mF=Gs(`uniform sampler2D tA,tG,tF;uniform vec2 rg,px;uniform float t,ex,sh;vec3 film(vec3 c){const mat3 a=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=a*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(b*c,0.,1.);}
void main(){vec4 c0=texture(tA,uv);vec3 c=c0.rgb;if(sh>0.){/* a little sharper, never past the brightest and darkest neighbour */vec3 a=texture(tA,uv+vec2(px.x,0.)).rgb,b=texture(tA,uv-vec2(px.x,0.)).rgb,d=texture(tA,uv+vec2(0.,px.y)).rgb,e=texture(tA,uv-vec2(0.,px.y)).rgb;vec3 mn=min(c,min(min(a,b),min(d,e))),mx=max(c,max(max(a,b),max(d,e)));c=clamp(c+(c*4.-a-b-d-e)*sh,mn*.92,mx*1.06);}if(c0.a>rg.x&&rg.x<9e3){vec4 f=texture(tF,uv);c=mix(c,f.rgb/max(f.a,1e-4),smoothstep(rg.x,rg.y,c0.a)*.62);}c+=texture(tG,uv).rgb*.10;vec2 q=uv-.5;c*=ex*(1.-dot(q,q)*.42);c=film(c*1.55);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.13);c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));float n=fract(sin(dot(gl_FragCoord.xy+t*61.,vec2(12.9898,78.233)))*43758.5453);O=vec4(c+(n-.5)*.012,1.);}`,{tA:{value:null},tG:{value:null},tF:{value:null},rg:this.mD.uniforms.rg,t:this.time,ex:{value:1},sh:{value:0},px:{value:new bt}})}rt(t,e,n={}){return new Vi(Math.max(1,Math.round(t)),Math.max(1,Math.round(e)),{type:this.type,format:zn,minFilter:mn,magFilter:mn,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,...n})}envs(){this.envA?.dispose(),this.envW?.dispose();let t=new Yo(this.r),e=n=>{let i=new Zo;return i.add(new ht(new ce(50,32,24),new _n({side:yn,uniforms:{s:{value:this.sunDir}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Gu+"varying vec3 d;uniform vec3 s;void main(){vec3 n=normalize(d);vec3 c;"+n+"/* light that comes back from white walls and stone takes the blue out of the shade */c=mix(vec3(dot(c,vec3(.333))),c,.60)*vec3(1.05,1.,.95);gl_FragColor=vec4(c,1.);}"}))),t.fromScene(i,.02).texture};this.envA=e("c=n.y>0.?skyCol(n,s)+vec3(1.,.85,.6)*pow(max(dot(n,s),0.),220.)*9.:mix(vec3(.17,.34,.41),vec3(.07,.26,.33),-n.y)*.8;"),this.envW=e("float w=smoothstep(.60,.70,n.y);c=deepCol(n,s,-2.)*1.5;c=mix(c,skyCol(normalize(vec3(n.x*1.33,n.y,n.z*1.33)),s)*vec3(.42,.92,1.)*1.15+vec3(.8,1.,.9)*pow(max(dot(n,s),0.),60.)*5.,w);c=mix(c,vec3(.34,.40,.29)*.85,smoothstep(-.05,-.5,n.y));"),t.dispose()}size(t,e,n=1){this.w=Math.round(t*n),this.h=Math.round(e*n),this.css=[t,e],this.r.setSize(this.w,this.h,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.drop();let i=this.w,r=this.h,o=this.q>1?4:this.q>0?2:0;this.A=this.rt(i,r,{depthBuffer:!0,samples:this.o.ms??o}),this.B=this.rt(i,r),this.G=this.rt(i/3,r/3),this.H=this.rt(i/3,r/3),this.M=this.rt(i*.45,r*.45,{depthBuffer:!0}),this.b1=this.rt(i/4,r/4),this.b2=this.rt(i/8,r/8),this.b3=this.rt(i/16,r/16),this.u2=this.rt(i/8,r/8),this.u1=this.rt(i/4,r/4),this.F=this.rt(i/4,r/4),this.E=this.rt(i/4,r/4),this.fresh=1;let a=this.r.properties;a.get(this.A).__ignoreDepthValues=!0}drop(){this.ri=null;for(let t of["X","Y","A","B","G","H","M","b1","b2","b3","u2","u1","F","E"])this[t]?.dispose(),this[t]=null}focus(t){this.mD.uniforms.rg.value.set(Math.max(26,t*3.2),Math.max(150,t*14))}hour(t,e){this.sunDir.set(...e).normalize(),this.sun.color.set(t>.5?"#FFA765":"#FFE6C8"),this.sun.intensity=t>.5?6.6:6.2,this.ev=t;let n=this.sunDir.toArray().map(i=>i.toFixed(2)).join();this.envId!==n&&(this.envId=n,this.envs(),this.scene.environment=this.envA,this.fresh=1)}light(t,e){this.lp=t.clone(),this.lh=e,this.ev>.5&&(e*=1.35);let n=this.sun.shadow.camera,i=this.sun.shadow.mapSize.x,r=e*2/i;this.half!==e&&(this.half=e,n.left=n.bottom=-e,n.right=n.top=e,n.updateProjectionMatrix());let o=this.sunDir,a=new H(0,1,0).cross(o).normalize(),c=o.clone().cross(a),l=this.body?.position,h=t.dot(a)-(l?l.dot(a):0),d=t.dot(c)-(l?l.dot(c):0),f=t.clone().addScaledVector(a,Math.round(h/r)*r-h).addScaledVector(c,Math.round(d/r)*r-d);this.sun.target.position.copy(f),this.sun.position.copy(f).addScaledVector(o,40),this.sun.target.updateMatrixWorld()}run(t,e){this.fq.material=t,this.r.setRenderTarget(e),this.r.render(this.fsc,this.fc)}draw(){if(this.ri!=null)return this.finer();this.paint(),this.post(this.B)}paint(){let t=this.r,e=this.cam,n=this.U,i=this.time.value;if(!this.A||this.skip)return;Math.abs(i-(this.t0??-9))>.25&&(this.fresh=1),this.t0=i;let r=this.fresh,o=(this.fn=(this.fn||0)+1)&1;this.fresh=0,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0,e.updateMatrixWorld();let a=e.position.y<0;this.mF.uniforms.ex.value+=((a?1.42:this.ev>.5?1.1:.95)-this.mF.uniforms.ex.value)*(this.lit?.06:1),this.lit=1,this.shared.uWet.value=a?1:0;let c=a?this.envW:this.envA;this.scene.environment!==c&&(this.scene.environment=c);let l=Math.tan(e.fov*Math.PI/360),h=e.matrixWorld.elements;n.cp.value.copy(e.position),n.rx.value.set(h[0],h[1],h[2]).multiplyScalar(l*e.aspect),n.uy.value.set(h[4],h[5],h[6]).multiplyScalar(l),n.fw.value.set(-h[8],-h[9],-h[10]),n.qk.value=this.q,this.before?.();let d=!a&&this.q>0&&e.position.y>.12&&this.mirror;if(d||(n.mir.value=0),d&&(r||o||!n.mir.value)){let f=this.K||(this.K=new Cn);f.fov=e.fov,f.aspect=e.aspect,f.near=e.near,f.far=e.far,f.updateProjectionMatrix();let u=n.fw.value;f.position.set(e.position.x,-e.position.y,e.position.z),f.up.set(0,1,0),f.lookAt(f.position.x+u.x,f.position.y-u.y,f.position.z+u.z),f.updateMatrixWorld();{let g=(this.cl||(this.cl=new Bi)).set(Rv,.02).applyMatrix4(f.matrixWorldInverse),y=(this.c4||(this.c4=new pe)).set(g.normal.x,g.normal.y,g.normal.z,g.constant),m=f.projectionMatrix.elements,p=(this.q4||(this.q4=new pe)).set((Math.sign(y.x)+m[8])/m[0],(Math.sign(y.y)+m[9])/m[5],-1,(1+m[10])/m[14]);y.multiplyScalar(2/y.dot(p)),m[2]=y.x,m[6]=y.y,m[10]=y.z+1,m[14]=y.w,f.projectionMatrixInverse.copy(f.projectionMatrix).invert()}n.mvp.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),this.mirror(!0),t.setRenderTarget(this.M),t.render(this.scene,f),this.mirror(!1),n.tM.value=this.M.texture,n.mir.value=1,this.body&&(this.mb||(this.mb=new H)).copy(this.body.position)}if(this.body&&this.mb){let f=this.body.position,u=this.mb;n.mo.value.set(f.x-u.x,f.z-u.z,f.x,f.z)}if(t.setRenderTarget(this.A),t.render(this.scene,e),!this.acc){let f=this.sun.shadow.map;n.sd.value.set(f&&!a&&this.q>0?1:0,.0016,this.dice||0,0),f&&(n.tSh.value=f.texture,n.SM.value.copy(this.sun.shadow.matrix))}n.tA.value=this.A.texture,n.px.value.set(this.w,this.h),n.tG.value=null,this.run(this.mG,this.G),this.mGb.uniforms.tG.value=this.G.texture,this.mGb.uniforms.px.value.set(1/this.G.width,1/this.G.height),this.run(this.mGb,this.H),n.tG.value=this.H.texture,this.run(this.mW,this.B)}post(t){let e=(r,o,a)=>{let c=this.mB.uniforms;c.tA.value=r.texture,c.px.value.set(1/r.width,1/r.height),c.th.value=a,this.run(this.mB,o)},n=(r,o,a,c)=>{let l=this.mU.uniforms;l.tA.value=r.texture,l.tG.value=o.texture,l.px.value.set(1/r.width,1/r.height),l.k.value=c,this.run(this.mU,a)};e(t,this.b1,.95),e(this.b1,this.b2,0),e(this.b2,this.b3,0),n(this.b3,this.b2,this.u2,.8),n(this.u2,this.b1,this.u1,.7);let i=this.mF.uniforms;i.rg.value.x<9e3&&this.q>0?(this.mD.uniforms.tA.value=t.texture,this.mD.uniforms.px.value.set(1/this.w,1/this.h),this.run(this.mD,this.F),this.mE.uniforms.tA.value=this.F.texture,this.mE.uniforms.px.value.set(1/this.F.width,1/this.F.height),this.run(this.mE,this.E),i.tF.value=this.E.texture):this.q<=0&&i.rg.value.set(1e4,2e4),i.sh.value=this.q>0?.17:0,i.px.value.set(1/this.w,1/this.h),i.tA.value=t.texture,i.tG.value=this.u1.texture,this.run(this.mF,null)}finer(){let t=this.ri++;if(t>=24||!this.A)return;let e=this.cam,n=h=>{let d=1,f=0,u=t+1;for(;u>0;)d/=h,f+=d*(u%h),u=Math.floor(u/h);return f},i=this.sunDir.clone(),r=new H(0,1,0).cross(i).normalize(),o=i.clone().cross(r),a=.017*Math.sqrt(n(5)),c=n(7)*6.2832;this.X||(this.X=this.rt(this.w,this.h),this.Y=this.rt(this.w,this.h)),e.setViewOffset(this.w,this.h,n(2)-.5,n(3)-.5,this.w,this.h),this.sunDir.addScaledVector(r,a*Math.cos(c)).addScaledVector(o,a*Math.sin(c)).normalize(),this.lp&&this.light(this.lp,this.lh),this.sunDir.copy(i),this.fresh=1,this.dice=n(3),this.paint(),this.dice=0,e.clearViewOffset();let l=this.mAc.uniforms;l.a.value=this.X.texture,l.b.value=this.B.texture,l.k.value=1/(t+1),this.run(this.mAc,this.Y),[this.X,this.Y]=[this.Y,this.X],this.post(this.X)}rest(t){t?this.ri==null&&(this.ri=0):this.ri!=null&&(this.ri=null,this.X?.dispose(),this.Y?.dispose(),this.X=this.Y=null,this.fresh=1,this.lp&&this.light(this.lp,this.lh))}solid(t,e={}){let n=this.shared;return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n,e.u||{}),i.vertexShader=`varying vec3 vW,vO;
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
{gl_FragColor.a=length(vViewPosition);}`),e.more?.(i)},t.customProgramCacheKey=()=>"hd"+(e.key||""),t.envMapIntensity=e.env??1,t.userData.key=e.key||"",t}end(){this.scene.traverse(t=>{t.geometry?.dispose();for(let e of[].concat(t.material||[]))e.dispose()});for(let t in this.T)this.T[t].dispose();this.drop(),this.sun.shadow.map?.dispose(),this.r.dispose(),this.r.forceContextLoss?.()}};function Ul(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count,o=0,a=Object.keys(s.attributes),c={},l={},h=[],d=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let v=0,x=a.length;v<x;v++){let _=a[v],b=s.attributes[_];c[_]=new Ge(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let w=s.morphAttributes[_];w&&(l[_]=new Ge(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized))}let u=t*.5,g=Math.log10(1/t),y=Math.pow(10,g),m=u*y;for(let v=0;v<r;v++){let x=n?n.getX(v):v,_="";for(let b=0,w=a.length;b<w;b++){let E=a[b],A=s.getAttribute(E),C=A.itemSize;for(let M=0;M<C;M++)_+=`${~~(A[d[M]](x)*y+m)},`}if(_ in e)h.push(e[_]);else{for(let b=0,w=a.length;b<w;b++){let E=a[b],A=s.getAttribute(E),C=s.morphAttributes[E],M=A.itemSize,S=c[E],P=l[E];for(let U=0;U<M;U++){let I=d[U],z=f[U];if(S[z](o,A[I](x)),C)for(let L=0,k=C.length;L<k;L++)P[L][z](o,C[L][I](x))}}e[_]=o,h.push(o),o++}}let p=s.clone();for(let v in s.attributes){let x=c[v];if(p.setAttribute(v,new Ge(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),v in l)for(let _=0;_<l[v].length;_++){let b=l[v][_];p.morphAttributes[v][_]=new Ge(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)}}return p.setIndex(h),p}function Qa(s,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,i=[new H,new H,new H],r=new H,o=new H,a=new H,c=new H;function l(y){let m=~~(y.x*n),p=~~(y.y*n),v=~~(y.z*n);return`${m},${p},${v}`}let h=s.index?s.toNonIndexed():s,d=h.attributes.position,f={};for(let y=0,m=d.count/3;y<m;y++){let p=3*y,v=i[0].fromBufferAttribute(d,p+0),x=i[1].fromBufferAttribute(d,p+1),_=i[2].fromBufferAttribute(d,p+2);r.subVectors(_,x),o.subVectors(v,x);let b=new H().crossVectors(r,o).normalize();for(let w=0;w<3;w++){let E=i[w],A=l(E);A in f||(f[A]=[]),f[A].push(b)}}let u=new Float32Array(d.count*3),g=new Ge(u,3,!1);for(let y=0,m=d.count/3;y<m;y++){let p=3*y,v=i[0].fromBufferAttribute(d,p+0),x=i[1].fromBufferAttribute(d,p+1),_=i[2].fromBufferAttribute(d,p+2);r.subVectors(_,x),o.subVectors(v,x),a.crossVectors(r,o).normalize();for(let b=0;b<3;b++){let w=i[b],E=l(w),A=f[E];c.set(0,0,0);for(let C=0,M=A.length;C<M;C++){let S=A[C];a.dot(S)>e&&c.add(S)}c.normalize(),g.setXYZ(p+b,c.x,c.y,c.z)}}return h.setAttribute("normal",g),h}var yp="M-38.87 -1.23c-.5 .08-.97 .12-1.42 .12-1.25 0-2.21-.25-2.87-.75-.65-.5-1.08-1.09-1.29-1.75-.21-.67-.27-1.26-.19-1.76 .08-.5 .21-.75 .38-.75 .11 0 .18 .04 .21 .12 .14 .14 .15 .4 .04 .76-.11 .36-.07 .67 .13 .91 .42 .53 .94 .92 1.57 1.17 .62 .25 1.3 .38 2.02 .38 .42 0 .85-.03 1.3-.1 .45-.07 .89-.19 1.34-.36 .56-.92 .99-1.65 1.32-2.2 .32-.54 .61-1.03 .87-1.46 .27-.43 .57-.92 .9-1.46 .34-.54 .8-1.26 1.39-2.16 .33-.5 .73-1.11 1.21-1.84 .47-.72 1.02-1.36 1.65-1.92 .63-.56 1.31-.84 2.03-.84 .47 0 .88 .15 1.21 .44 .34 .29 .52 .67 .55 1.15 .08 1.11-.15 2.27-.68 3.45-.53 1.19-1.25 2.31-2.17 3.37-.92 1.06-1.94 2-3.05 2.83-1.12 .82-2.25 1.45-3.39 1.9-.75 1.28-1.56 2.63-2.43 4.05-.86 1.42-1.7 2.75-2.51 3.98 .87-.09 1.72-.16 2.55-.21 .84-.06 1.66-.08 2.47-.08 1.45 0 2.75 .12 3.89 .35 1.14 .24 2.02 .62 2.64 1.15 .61 .53 .84 1.24 .67 2.13-.03 .11-.05 .23-.07 .34-.01 .11-.04 .22-.1 .33-.03 .03-.06 .04-.09 .04-.05 0-.08-.08-.08-.24-.14-.45-.59-.8-1.34-1.06-.75-.25-1.7-.44-2.84-.56-1.14-.13-2.4-.19-3.77-.19-1.84 0-3.68 .08-5.52 .25-.33 .45-.72 .94-1.17 1.47-.44 .53-.94 .98-1.48 1.36-.55 .38-1.14 .56-1.78 .56-.61 0-1.1-.21-1.44-.65-.35-.43-.64-.95-.86-1.57-.17 .03-.32 .06-.46 .09-.14 .03-.26 .07-.37 .12-.12-.19-.13-.5-.04-.92 .08-.41 .27-.66 .58-.75 .72-.25 1.56-.5 2.5-.75 .95-.25 1.94-.48 2.98-.67 .8-1.2 1.66-2.5 2.56-3.91 .91-1.41 1.73-2.71 2.45-3.91zM-34.35 -4.7c.75-.56 1.51-1.21 2.28-1.95 .77-.74 1.48-1.49 2.13-2.27 .66-.79 1.19-1.51 1.6-2.18 .4-.67 .63-1.21 .71-1.63 .07-.42-.11-.63-.53-.63-.25 0-.6 .25-1.04 .75-.45 .5-.94 1.14-1.46 1.9-.53 .77-1.05 1.56-1.56 2.37-.5 .81-.94 1.55-1.34 2.22-.38 .67-.65 1.14-.79 1.42zM-48.11 9.19c.11 .25 .26 .47 .44 .66 .18 .19 .37 .29 .57 .29 .08 0 .13-.01 .16-.04 .31-.08 .81-.55 1.51-1.42-.48 .11-.94 .2-1.39 .27-.44 .07-.87 .15-1.29 .24zM-48.11 9.19M-23.18 3.96c.08 .08 .17 .12 .25 .12 .23 0 .53-.17 .9-.52 .38-.35 .79-.79 1.24-1.32 .44-.53 .87-1.07 1.29-1.61 .41-.54 .76-1.01 1.04-1.4 .28-.39 .44-.62 .47-.67 .16 0 .29 .02 .37 .06 .08 .05 .15 .18 .21 .4-.19 .31-.53 .82-1.02 1.55-.49 .72-1.05 1.48-1.68 2.28-.63 .79-1.27 1.48-1.94 2.05-.67 .57-1.29 .86-1.84 .86-.34 0-.65-.14-.92-.42-.42-.39-.64-.9-.66-1.53-.01-.62 .03-1.22 .12-1.78 .02-.08 .04-.17 .04-.25-.42 .67-.86 1.36-1.33 2.07-.45 .71-.9 1.34-1.34 1.88-.43 .55-.84 .9-1.22 1.07-.03 0-.06 .01-.11 .03-.04 .01-.09 .01-.14 .01-.12 0-.22-.02-.32-.06-.1-.04-.21-.09-.35-.15-.67-.3-1.05-.84-1.13-1.61-.09-.77 .02-1.65 .33-2.65 .31-1.01 .73-2.02 1.28-3.04 .54-1.01 1.12-1.94 1.73-2.77 .61-.84 1.17-1.47 1.67-1.89 .59-.5 1.11-.75 1.56-.75 .22 0 .42 .05 .6 .15 .18 .09 .33 .21 .44 .35 .48 .5 .7 1.06 .66 1.7-.02 .62-.12 1.24-.28 1.85 .22-.08 .4-.12 .54-.12 .47 0 .9 .23 1.3 .71 .14 .14 .21 .24 .21 .29 0 .06-.09 .14-.25 .26-.43 .33-.77 .87-1.03 1.63-.27 .75-.44 1.38-.53 1.88-.19 .64-.24 1.09-.16 1.34zM-24.9 -3.16c-.42 .45-.88 1.09-1.38 1.93-.5 .83-.97 1.71-1.4 2.61-.43 .91-.76 1.7-.98 2.37-.23 .67-.27 1.07-.12 1.21 .22 0 .55-.3 1-.92 .45-.62 .96-1.35 1.53-2.2 .57-.85 1.11-1.62 1.61-2.32 .11-.22 .21-.43 .32-.63 .12-.19 .27-.36 .47-.5 .17-1.36 .08-2.05-.25-2.05-.11 0-.23 .05-.35 .15-.13 .1-.28 .22-.45 .35zM-24.9 -3.16M-7.75 -12.15c.56 0 1.02 .18 1.38 .55 .36 .36 .45 .64 .25 .83-.31 .31-.72 .93-1.25 1.87-.53 .93-1.1 2.03-1.72 3.28-.61 1.26-1.21 2.54-1.8 3.87-.59 1.32-1.09 2.56-1.52 3.72-.43 1.16-.73 2.09-.9 2.8-.17 .71-.14 1.07 .08 1.07 .17 0 .47-.23 .9-.67 .44-.45 .92-1.01 1.46-1.68 .55-.67 1.08-1.35 1.61-2.05 .54-.69 .99-1.31 1.37-1.84 .37-.52 .6-.87 .68-1.04 .03-.03 .07-.04 .13-.04 .23 0 .38 .16 .46 .5-.08 .14-.21 .33-.37 .58-.17 .25-.37 .53-.59 .85 0 .08-.03 .15-.08 .2-.28 .42-.69 1-1.22 1.76-.53 .75-1.11 1.52-1.73 2.32-.63 .79-1.24 1.46-1.84 2.01-.6 .54-1.11 .81-1.53 .81-.05 0-.11-.01-.17-.02-.06-.01-.11-.03-.16-.06-.2-.09-.4-.24-.59-.46-.2-.23-.35-.52-.46-.88-.11-.64-.13-1.32-.05-2.02 .09-.72 .27-1.46 .55-2.24-.23 .41-.52 .92-.88 1.52-.36 .6-.75 1.2-1.17 1.8-.42 .6-.81 1.13-1.19 1.59-.38 .46-.71 .74-.99 .85-.05 .03-.12 .05-.21 .05-.08 0-.15 0-.2 0-.42 0-.77-.19-1.03-.57-.26-.37-.41-.77-.43-1.19-.09-.83 .03-1.82 .33-2.97 .31-1.14 .73-2.26 1.28-3.35 .54-1.08 1.15-1.99 1.83-2.72 .69-.72 1.38-1.08 2.08-1.08 .55 0 .99 .21 1.31 .63 .32 .42 .51 .89 .57 1.42 .69-1.67 1.43-3.3 2.21-4.87 .79-1.58 1.47-2.91 2.05-4 .2-.36 .39-.64 .59-.84 .2-.19 .52-.29 .96-.29zM-14.81 -2.23c-.31 0-.69 .3-1.14 .89-.45 .6-.88 1.34-1.3 2.2-.41 .86-.78 1.72-1.1 2.58-.32 .84-.51 1.51-.56 1.98-.03 .36 .02 .54 .16 .54 .17 0 .42-.19 .75-.56 .34-.38 .72-.87 1.15-1.47 .44-.59 .87-1.23 1.3-1.9 .43-.67 .81-1.28 1.15-1.84 .09-.19 .14-.34 .18-.44 .05-.1 .1-.24 .16-.44 0-.2-.05-.5-.15-.92-.1-.41-.3-.62-.6-.62zM-14.81 -2.23M-11.22 15.29c-1.03 0-1.79-.37-2.27-1.11-.49-.74-.8-1.57-.91-2.49-.03-.11-.04-.24-.04-.4 0-.15 .07-.2 .21-.14 .19 .02 .32 .19 .38 .5 .08 .59 .25 1.09 .52 1.52 .26 .44 .74 .66 1.44 .66 .86 0 1.7-.4 2.51-1.18 .81-.78 1.57-1.78 2.3-3.01 .72-1.22 1.38-2.52 1.98-3.88 .6-1.37 1.13-2.63 1.57-3.77-.19 .31-.47 .77-.83 1.38-.37 .62-.77 1.25-1.22 1.89-.44 .63-.89 1.19-1.35 1.65-.46 .45-.9 .67-1.32 .64-.62-.03-1.06-.26-1.32-.71-.26-.44-.41-.92-.44-1.42-.05-.92 .11-1.97 .49-3.15 .37-1.19 .86-2.34 1.46-3.46 .6-1.11 1.18-2.02 1.73-2.72 .09-.14 .18-.25 .28-.33 .1-.09 .21-.13 .35-.13 .3 0 .6 .07 .87 .19 .29 .13 .48 .34 .59 .65 .17 .25 .13 .5-.12 .75-.45 .5-.89 1.13-1.32 1.9-.43 .77-.8 1.48-1.11 2.12-.05 .11-.2 .43-.44 .96-.23 .53-.47 1.12-.71 1.78-.23 .66-.39 1.23-.46 1.72-.07 .48 .02 .73 .27 .73 .25 0 .62-.28 1.11-.82 .49-.55 1.02-1.25 1.61-2.11 .58-.87 1.16-1.76 1.74-2.7 .57-.93 1.08-1.79 1.52-2.57 .45-.78 .77-1.37 .97-1.76 .05-.17 .15-.27 .31-.31 .15-.05 .32-.07 .48-.07 .34 0 .69 .09 1.05 .25 .36 .17 .46 .48 .29 .92-.2 .39-.38 .81-.56 1.24-.18 .43-.37 .86-.57 1.28-.3 .69-.69 1.61-1.15 2.76-.46 1.14-.99 2.37-1.58 3.7-.61 1.32-1.27 2.61-2 3.86-.72 1.26-1.51 2.33-2.36 3.22-.85 .89-1.75 1.48-2.69 1.76-.2 .03-.41 .07-.63 .13-.23 .05-.44 .08-.63 .08zM-11.22 15.29M18.35 -11.02c.5 0 .86 .2 1.08 .58-1.95 2.96-3.77 5.94-5.48 8.94-1.7 3-3.16 6.04-4.38 9.13 1.39-.77 2.84-1.71 4.34-2.81 1.51-1.11 2.95-2.31 4.31-3.61 1.37-1.29 2.57-2.61 3.6-3.94 1.03-1.34 1.8-2.62 2.3-3.85 .5-1.23 .62-2.33 .35-3.31-.26-.97-1-1.76-2.21-2.36-1.21-.6-3.02-.91-5.42-.95l-.29 0c-1.5 0-3.01 .21-4.52 .63-1.5 .42-2.87 .99-4.11 1.7-1.25 .71-2.24 1.49-2.97 2.34-.74 .85-1.08 1.72-1.03 2.61 .14 .73 .32 1.26 .54 1.59 .22 .34 .45 .57 .67 .69 .22 .13 .38 .21 .46 .25 .08 .05 .06 .15-.08 .31-.09 .12-.23 .18-.42 .18-.45 0-.95-.33-1.5-.98-.56-.66-.88-1.51-.97-2.54-.08-1.19 .16-2.28 .74-3.24 .57-.96 1.38-1.79 2.42-2.49 1.05-.7 2.22-1.28 3.53-1.76 1.31-.47 2.67-.82 4.06-1.04 1.4-.23 2.73-.34 4.02-.34 1.28 0 2.57 .16 3.87 .48 1.29 .33 2.44 .88 3.44 1.66 1.01 .78 1.69 1.87 2.05 3.26 .34 1.26 .22 2.62-.35 4.1-.57 1.48-1.46 2.98-2.65 4.5-1.2 1.51-2.58 2.98-4.14 4.39-1.57 1.41-3.18 2.66-4.84 3.77-1.66 1.1-3.23 1.97-4.72 2.6-1.5 .64-2.76 .97-3.79 .97-1 0-1.69-.31-2.05-.92 .53-.03 1.11-.15 1.74-.34 .62-.19 1.31-.44 2.07-.75-.09-.2-.12-.4-.09-.62 .03-.23 .09-.45 .17-.67 1.15-3.01 2.38-5.89 3.7-8.62 1.33-2.74 2.85-5.53 4.59-8.37 .22-.39 .52-.68 .9-.87 .37-.2 .72-.3 1.06-.3zM18.35 -11.02M32.03 3.96c.08 .08 .16 .12 .25 .12 .22 0 .52-.17 .9-.52 .37-.35 .78-.79 1.23-1.32 .45-.53 .88-1.07 1.29-1.61 .42-.54 .77-1.01 1.05-1.4 .28-.39 .43-.62 .46-.67 .17 0 .3 .02 .38 .06 .08 .05 .15 .18 .2 .4-.19 .31-.53 .82-1.02 1.55-.49 .72-1.05 1.48-1.67 2.28-.63 .79-1.28 1.48-1.95 2.05-.67 .57-1.28 .86-1.84 .86-.33 0-.64-.14-.92-.42-.42-.39-.64-.9-.65-1.53-.01-.62 .02-1.22 .11-1.78 .03-.08 .04-.17 .04-.25-.42 .67-.86 1.36-1.32 2.07-.46 .71-.9 1.34-1.34 1.88-.43 .55-.84 .9-1.23 1.07-.02 0-.06 .01-.1 .03-.05 .01-.1 .01-.15 .01-.11 0-.22-.02-.32-.06-.09-.04-.21-.09-.35-.15-.67-.3-1.04-.84-1.13-1.61-.08-.77 .03-1.65 .33-2.65 .31-1.01 .74-2.02 1.28-3.04 .55-1.01 1.13-1.94 1.74-2.77 .61-.84 1.17-1.47 1.67-1.89 .59-.5 1.11-.75 1.55-.75 .23 0 .43 .05 .61 .15 .18 .09 .32 .21 .44 .35 .47 .5 .69 1.06 .66 1.7-.03 .62-.12 1.24-.29 1.85 .23-.08 .41-.12 .54-.12 .48 0 .91 .23 1.3 .71 .14 .14 .21 .24 .21 .29 0 .06-.08 .14-.25 .26-.42 .33-.76 .87-1.03 1.63-.26 .75-.44 1.38-.52 1.88-.19 .64-.25 1.09-.16 1.34zM30.31 -3.16c-.42 .45-.88 1.09-1.38 1.93-.5 .83-.97 1.71-1.41 2.61-.43 .91-.75 1.7-.98 2.37-.22 .67-.26 1.07-.12 1.21 .22 0 .56-.3 1.01-.92 .44-.62 .95-1.35 1.52-2.2 .58-.85 1.11-1.62 1.61-2.32 .11-.22 .22-.43 .33-.63 .11-.19 .27-.36 .47-.5 .16-1.36 .08-2.05-.26-2.05-.11 0-.22 .05-.35 .15-.13 .1-.27 .22-.44 .35zM30.31 -3.16M33.07 5.38c-.11-.39-.11-.59 0-.59 .06 0 .11 .03 .17 .08 .05 .12 .26 .22 .63 .3 .36 .08 .76 .12 1.21 .12 .58 0 1.15-.1 1.69-.31 .54-.21 .84-.62 .9-1.23 .06-.31-.02-.71-.23-1.21-.21-.51-.43-1.07-.67-1.68-.24-.61-.4-1.26-.49-1.94-.08-.69 .03-1.4 .34-2.13 .31-.74 .9-1.46 1.76-2.16 .31-.28 .61-.47 .9-.56 .3-.1 .58-.15 .86-.15 .58 0 1.05 .17 1.4 .5 .34 .34 .44 .56 .27 .67-.81 .42-1.59 .94-2.34 1.56-.75 .63-1.28 1.36-1.59 2.18-.31 .82-.22 1.74 .25 2.74 .3 .56 .57 1.17 .79 1.84 .23 .67 .24 1.31 .04 1.93-.13 .5-.53 .92-1.19 1.26-.65 .33-1.34 .5-2.07 .5-.58 0-1.12-.14-1.61-.41-.49-.26-.82-.7-1.02-1.31zM33.07 5.38M48.54 -12.15c.31 0 .6 .1 .88 .32 .28 .21 .46 .43 .55 .68 .05 .12 .04 .23-.03 .35-.06 .11-.13 .2-.18 .28-.62 .87-1.22 1.74-1.8 2.62-.59 .87-1.19 1.76-1.8 2.65-.11 .17-.18 .25-.21 .25-.06 0-.11-.12-.17-.37-.05-.64 .04-1.37 .27-2.17 .24-.82 .55-1.6 .93-2.37 .37-.76 .74-1.4 1.11-1.91 .19-.22 .34-.33 .45-.33zM48.54 -1.31c.2 0 .34 .15 .42 .46-.2 .27-.4 .56-.6 .85-.21 .3-.4 .6-.57 .9-.25 .34-.62 .81-1.11 1.42-.48 .62-1.03 1.25-1.62 1.89-.6 .64-1.2 1.18-1.79 1.63-.58 .44-1.09 .67-1.5 .67-.59 0-1.08-.3-1.49-.9-.4-.6-.46-1.26-.18-1.99 .08-.19 .24-.59 .5-1.19 .24-.6 .54-1.28 .89-2.05 .35-.77 .7-1.51 1.05-2.24 .35-.72 .67-1.32 .96-1.8 .3-.47 .51-.71 .66-.71 .05 0 .13 .02 .23 .04 .09 .03 .2 .07 .31 .13 .3 .14 .6 .34 .91 .59 .31 .25 .35 .58 .13 1l-.04 .08c-.5 .75-1 1.56-1.49 2.43-.48 .86-.93 1.71-1.35 2.55-.06 .11-.19 .4-.4 .86-.21 .46-.38 .91-.5 1.36-.13 .45-.11 .72 .06 .83 .03 .03 .06 .04 .09 .04 .1 0 .3-.08 .58-.25 1.14-.89 2.17-1.9 3.09-3.05 .92-1.14 1.82-2.3 2.68-3.47 .03-.05 .05-.08 .06-.08 .02 0 .02 0 .02 0zM48.54 -1.31";var Ol=null,Wu="",Mp=s=>{s!==Wu&&(Wu=s||"",Ol=null)},Uv=()=>{if(Ol)return Ol;let s=new Il,t=(Wu||yp).match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+)/g),e=0,n="",i=0,r=0,o=0,a=0,c=()=>+t[e++];for(;e<t.length;){if(/[a-zA-Z]/.test(t[e])&&(n=t[e++]),n==="z"){i=o,r=a;continue}if(n==="M")i=c(),r=c(),s.moveTo(i,r),o=i,a=r;else if(n==="l")i+=c(),r+=c(),s.lineTo(i,r);else if(n==="c"){let l=[c(),c(),c(),c(),c(),c()];s.bezierCurveTo(i+l[0],r+l[1],i+l[2],r+l[3],i+l[4],r+l[5]),i+=l[4],r+=l[5]}else break}return Ol=new Cl(s.toShapes(!0),4)},B=(s,t,e)=>s+(t-s)*e,Ft=(s,t=0,e=1)=>s<t?t:s>e?e:s,D=(s,t,e)=>(e=Ft((e-s)/(t-s)),e*e*e*(e*(e*6-15)+10)),T=(s,t,e)=>new H(s,t,e),Jn=s=>()=>(s=s*16807%2147483647)/2147483647,At=(s,t={})=>new Ae({color:s,roughness:.55,metalness:0,...t});function We(s,t,e){let n=new Ee;return n.setAttribute("position",new Jt(s,3)),e&&n.setAttribute("color",new Jt(e,3)),t&&n.setIndex(t),n.computeVertexNormals(),n}function Mr(s,t){let e=s[0].length,n=[],i=[],r=[],o=new Yt;return s.forEach((a,c)=>a.forEach((l,h)=>{if(n.push(...l),t&&(o.set(t(l,c/(s.length-1),h/(e-1))),r.push(o.r,o.g,o.b)),c&&h){let d=c*e+h;i.push(d,d-1,d-e-1,d,d-e-1,d-e)}})),We(n,i,t?r:null)}function rn(s,t,e,n,i,r=.4,o,a=0,c=.06){let l=new Ei,h=s-c,d=t+c,f=e-c,u=h-a;l.moveTo(-u+r,-d),l.lineTo(u-r,-d),l.quadraticCurveTo(u,-d,u+(h-u)*.12,-d-r),l.lineTo(h,-f+r),l.quadraticCurveTo(h,-f,h-r,-f),l.lineTo(-h+r,-f),l.quadraticCurveTo(-h,-f,-h,-f+r),l.lineTo(-u-(h-u)*.12,-d-r),l.quadraticCurveTo(-u,-d,-u+r,-d);let g=new Kr(l,{depth:Math.max(.01,i-n-c*2),bevelEnabled:!0,bevelThickness:c,bevelSize:c,bevelSegments:3,curveSegments:12});return g.rotateX(-Math.PI/2),g.translate(0,n+c,0),new ht(Qa(g,.7),o)}function Ht(s,t,e,n,i=6){let r=t.clone().sub(s),o=new oe(e,e,r.length(),i,1),a=new ht(o,n);return a.position.copy(s).addScaledVector(r,.5),a.quaternion.setFromUnitVectors(T(0,1,0),r.normalize()),a}var fi=(s,t,e,n=40,i=7)=>new ht(new _r(new Os(s),n,t,i),e),_p="#F4C9A6",zl="#F7E6D6";function Bl(s={}){let t=new Xt,e=At("#EDEBE4",{roughness:.22}),n=At("#E9E3D2",{roughness:.8}),i=At("#3E5963",{roughness:.05,metalness:.88}),r=At("#DDE2E5",{roughness:.18,metalness:1}),o=At("#23404E",{roughness:.6}),a=At("#C69A63",{roughness:.8});a.userData.teak=1;let c=(M,S,P,U)=>{let I=new ht(new yr([[0,0],[1,0],[1,.1],[.86,.16],[.74,.34],[.7,.62],[.76,.92],[.9,1.06],[.92,1.22],[.8,1.28],[.78,1.36],[.3,1.38],[.28,1.3],[0,1.3]].map(z=>new bt(z[0]*U,z[1]*U)),22),r);return I.position.set(M,S,P),t.add(I),I},l=At("#8E979B",{roughness:.35,metalness:.6}),h=At("#2C424C",{roughness:.05,metalness:.88}),d=At(zl,{roughness:.92}),f=At("#A79F8B",{roughness:.9}),u=At("#E9E4D4",{roughness:.9}),g=new Ae({vertexColors:!0,roughness:.2,side:ie}),y=2.62;for(let M of[-1,1]){let P=[];for(let J=0;J<=30;J++){let X=J/30,j=B(-6.1,6.1,X),ot=.86*Math.pow(Ft(X/.42),.62)*(1-.16*D(.72,1,X))+.035,pt=.62*Math.pow(Math.sin(Math.PI*Ft(X*.93+.05)),.55),W=1.92-.18*X,at=[],Pt=[-pt,-pt*.82,-pt*.55,-pt*.25,.05,.056,.13,.136,.535,.541,.94,.946,1.3,W],Rt=Pt.map(O=>[ot*(O<0?Math.pow(Ft(1+O/pt),.42)*.86:B(.86,1,D(0,1,O))),O]);for(let[O,ft]of[...Rt].reverse())at.push([M*y-O,ft,j+(1-X)*.1*(ft-.8)*(X<.3?1-X/.3:0)]);for(let[O,ft]of Rt.slice(1))at.push([M*y+O,ft,j+(1-X)*.1*(ft-.8)*(X<.3?1-X/.3:0)]);P.push(at)}let U=P[0].length-1,I=new ht(Mr(P,(J,X)=>J[1]<.053?"#2A5F8F":J[1]<.133?"#F6F4EC":J[1]>.538&&J[1]<.943?"#E8661A":"#F6F4EC"),g);t.add(I);let z=[];for(let J of P)z.push([J[0],[J[0][0],J[0][1]+.03,J[0][2]],[J[U][0],J[U][1]+.03,J[U][2]],J[U]]);t.add(new ht(Mr(z),(()=>{let J=n.clone();return J.side=ie,J})()));let L=P[30],k=[];for(let J of L)k.push(J);let G=new ht(Mr([L,L.map(J=>[M*y,J[1],J[2]+.02])]),g);G.material=e.clone(),G.material.side=ie,t.add(G);for(let J=0;J<3;J++){let X=new ht(new re(1.34,.12,.42),J?e:a);X.position.set(M*y,.38+J*.42,6.62-J*.36),t.add(X)}for(let J of[-1,1]){let X=new Ei;X.moveTo(6.02,.02),X.lineTo(6.92,.02),X.quadraticCurveTo(7,.34,6.86,.6),X.bezierCurveTo(6.66,.98,6.52,1.06,6.4,1.4),X.quadraticCurveTo(6.32,1.72,6.02,1.745),X.closePath();let j=new Kr(X,{depth:.05,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:4,curveSegments:16});j.rotateY(-Math.PI/2);let ot=new ht(Qa(j,.7),e);ot.position.set(M*y+J*.7+.025,0,0),t.add(ot)}let V=new ht(new re(1.3,.55,1.05),e);V.position.set(M*y,.22,6.3),t.add(V);let $=(J,X)=>{let j=(J+6.1)/12.2;return(.86*Math.pow(Ft(j/.42),.62)*(1-.16*D(.72,1,j))+.035)*B(.86,1,D(0,1,X))},tt=(J,X,j,ot=1)=>[M*y+M*ot*($(J,X)+j),X,J];for(let J of[1,-1])for(let[X,j]of[[-2.7,1.55],[.35,1.95],[3.2,1.25]]){let ot=(pt,W,at,Pt)=>{let Rt=[];for(let it=0;it<=26;it++){let mt=-Math.cos(it/26*Math.PI),lt=j/2+W,It=X+mt*lt,Lt=pt*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(Math.abs(mt)*lt-(lt-pt))/pt),2)));Rt.push([tt(It,.74-Lt-.001,at,J),tt(It,.74,at,J),tt(It,.74+Lt+.001,at,J)])}let ft=new ht(Mr(Rt),Pt);Pt.side=ie,t.add(ft)};ot(.145,.045,.004,l),ot(.11,0,.008,h)}{let J=Uv().clone(),X=J.attributes.position,j=2.45/100;J.deleteAttribute("uv");for(let pt=0;pt<X.count;pt++){let W=-4.42-M*X.getX(pt)*j,at=1.405-X.getY(pt)*j,Pt=(W+6.1)/12.2,Rt=tt(W,at,.018);Rt[2]+=(1-Pt)*.1*(at-.8)*(Pt<.3?1-Pt/.3:0),X.setXYZ(pt,...Rt)}J.computeVertexNormals();let ot=new ht(J,At("#14181B",{roughness:.45}));ot.material.side=ie,t.add(ot)}t.add(fi([...Array(15)].map((J,X)=>{let j=B(-5.95,6.05,X/14);return T(...tt(j,1.88-.18*(j+6.1)/12.2,.012))}),.022,At("#D9D6CC",{roughness:.5}),40,5));let ut=[-5.7,-4.1,-2.5,-.9,.9,2.7,4.5].map(J=>{let X=(J+6.1)/12.2,j=.86*Math.pow(Ft(X/.42),.62)*.9;return T(M*(y+j),1.92-.18*X,J)});for(let J of ut)t.add(Ht(J,J.clone().setY(J.y+.68),.016,r,5));for(let J of[.36,.67])t.add(fi(ut.map(X=>X.clone().setY(X.y+J)),.012,r,24,4));for(let J of[-5.35,-.2,5.35]){let X=new Xt;for(let ot of[-.07,.07])X.add(Ht(T(0,0,ot),T(0,.11,ot),.022,r));X.add(Ht(T(0,.12,-.2),T(0,.12,.2),.028,r));let j=(J+6.1)/12.2;X.position.set(M*(y+.05+(J>-5?.42:0)),1.95-.18*j,J),t.add(X),(t.userData.cleat||(t.userData.cleat={}))[(M<0?"p":"s")+(J<-5?"b":J<0?"m":"")]=X.position}}t.add(rn(2.75,-4.55,5.2,.86,1.86,.35,e));let m=rn(2.55,-4.35,-1.2,1.84,1.93,.4,n,0,.02);t.add(m);let p=rn(1.75,-2.75,-1.5,1.9,2.16,.25,At(zl,{roughness:.9}));t.add(p);for(let M of[-1.25,1.25]){let S=new ht(new re(.62,.05,.62),i);S.position.set(M,1.955,-3.6),t.add(S)}let v=new Xt;v.add(new ht(new re(.42,.1,1.1),r));for(let M of[-.17,.17]){let S=new ht(new re(.05,.3,.75),r);S.position.set(M,.1,-.25),v.add(S)}let x=new ht(new oe(.09,.09,.3,12),o);x.rotation.z=Math.PI/2,x.position.set(0,.07,-.55),v.add(x),v.position.set(0,1.9,-4.5),t.add(v),c(0,1.99,-3.55,.17);{let M=new ht(new re(.5,.09,.46),r);M.position.set(-.02,1.955,-3.55),t.add(M);let S=At("#C8402C",{roughness:.45});t.add(Ht(T(-.2,1.99,-3.4),T(-.31,2.18,-3.33),.017,r,8),Ht(T(-.295,2.155,-3.337),T(-.335,2.225,-3.315),.026,S,8));let P=At("#262D32",{roughness:.5}),U=new ht(new re(.1,.1,.17),P);U.position.set(.46,1.98,-3.52),t.add(U,Ht(T(.46,2.045,-3.7),T(.46,2.045,-3.34),.03,P,10))}s.lift||t.add(rn(2.72,-1.35,4.1,1.86,2.42,.7,e,.45)),t.add(rn(2.6,-1.2,3.95,2.4,3.18,.66,i,.5,.05));for(let M of[-2.55,2.55])for(let S of[.9,2.5]){let P=new ht(new re(.14,.8,.16),e);P.position.set(M,2.78,S),t.add(P)}for(let M of[-.85,.85]){let S=new ht(new re(.1,.8,.1),e);S.position.set(M,2.78,-1.2),t.add(S)}t.add(rn(2.85,-1.45,5.1,3.16,3.42,.75,e,.4,.09));for(let M of[-2.4,2.4])t.add(Ht(T(M,1.86,4.9),T(M,3.2,4.9),.05,r));t.add(rn(1.9,-.6,.35,3.42,3.72,.25,At(zl,{roughness:.9})));let _=rn(2.1,2.7,3.9,3.42,3.86,.25,At(zl,{roughness:.9}));t.add(_);let b=rn(.55,.95,1.35,3.42,4.28,.12,e);b.position.x=1.15,t.add(b);let w=new Xt,E=fi([...Array(17)].map((M,S)=>T(Math.cos(S/16*6.2832)*.36,Math.sin(S/16*6.2832)*.36,0)),.022,o,32,6);w.add(E);for(let M=0;M<3;M++){let S=M*2.0944;w.add(Ht(T(0,0,0),T(Math.cos(S)*.36,Math.sin(S)*.36,0),.014,r))}w.position.set(1.15,4.12,1.45),t.add(w);for(let M of[-2,2])for(let S of[.2,3.9])t.add(Ht(T(M,3.4,S),T(M*.94,5.35,S),.032,r));t.add(rn(2.2,-.1,4.2,5.32,5.42,.5,(()=>{let M=At(_p,{roughness:.9});return M.userData.canvas=1,M})(),0,.03)),t.add(Ht(T(0,3.4,-1),T(0,17.2,-1),.11,At("#E3E8EA",{roughness:.35,metalness:.1}),10)),t.add(Ht(T(0,6.05,-.95),T(0,5.95,4.9),.09,e,8));let A=fi([T(0,6.28,-.85),T(0,6.32,1.5),T(0,6.2,4.8)],.2,At(_p,{roughness:.95}),12,8);t.add(A),t.add(Ht(T(0,1.95,-5),T(0,15.6,-1.05),.05,At("#F3EFE2",{roughness:.9})));let C=Ht(T(-2.6,1.72,-5.05),T(2.6,1.72,-5.05),.085,e,10);t.add(C);for(let M of[-2.75,2.75])t.add(Ht(T(M,1.9,-.2),T(0,14.8,-1),.012,r,4));t.add(Ht(T(0,15.5,-1),T(0,17.1,-1),.012,r,4));{let M=(P,U,I,z,L,k,G,V=0)=>{let $=new ht(new re(P,U,I),z);return $.position.set(L,k,G),$.rotation.y=V,t.add($),$},S=(P,U,I,z,L,k,G,V=14)=>{let $=new ht(new oe(P,U,I,V),z);return $.position.set(L,k,G),t.add($),$};M(3.5,1.28,.05,i,0,2.52,4.02);for(let P of[-1.78,0,1.78])M(.07,1.34,.09,e,P,2.52,4.04);M(3.62,.07,.09,e,0,3.16,4.04),M(5.1,.03,1,a,0,1.875,4.62),t.add(rn(1.95,4.72,5.18,1.88,2.2,.16,d)),t.add(rn(1.95,5.1,5.24,2.12,2.52,.05,d,0,.03));for(let P of[-1,1]){for(let U=0;U<3;U++)M(1.26,.014,.34,a,P*2.62,.45+U*.42,6.64-U*.36);M(1.24,.014,.9,a,P*2.62,.503,6.34),t.add(fi([T(P*3.28,.62,6.62),T(P*3.3,1.32,6.45),T(P*3.3,1.95,5.75),T(P*3.28,2.3,5.2)],.016,r,18,6)),t.add(fi([T(P*2.56,3.46,-.9),T(P*2.6,3.56,-.6),T(P*2.6,3.56,3.6),T(P*2.56,3.46,3.9)],.014,r,16,5)),t.add(fi([T(P*3.1,1.95,-4.9),T(P*2.9,1.955,-2.4),T(P*2.88,1.9,1.2),T(P*2.95,1.86,4.9)],.009,u,20,4));for(let U of[-3.4,1.6])M(.5,.03,.5,l,P*2.62,1.94-.18*(U+6.1)/12.2,U),M(.42,.036,.42,i,P*2.62,1.943-.18*(U+6.1)/12.2,U);for(let U of[.66,1.68])P<0&&c(U,4.27,1.12,.062)}for(let P of[-.35,.1])c(P,3.43,.62,.085);M(3.9,.012,1.62,a,0,3.426,1.78),M(4.02,.01,1.74,l,0,3.423,1.78),M(.34,.09,.22,o,.45,3.47,.62);{let P=new Xt,U=(I,z,L,k,G,V,$,tt={})=>{let ut=new ht(new re(I,z,L),At(k,{roughness:.12,...tt}));ut.position.set(G,V,$),P.add(ut)};U(.66,.34,.05,"#1B262B",0,0,0,{roughness:.5}),U(.4,.28,.004,"#2F8FB0",-.11,0,.027),U(.13,.28,.004,"#E8DDB0",-.245,0,.0285),U(.07,.1,.004,"#E8DDB0",.02,.07,.0285),U(.012,.22,.004,"#D8402F",-.06,-.01,.03);for(let I of[-1,1])U(.13,.12,.004,"#16323C",.21,I*.075,.027);for(let I of[-1,1])U(.07,.012,.004,"#BFE9F2",.21,I*.075,.03);P.position.set(1.15,4.38,1.2),P.rotation.x=-.5,t.add(P)}S(.05,.05,.03,e,1.5,4.3,1.28);for(let[P,U,I,z]of[[3.725,-.55,.3,1.84],[3.865,2.75,3.85,2.04],[2.165,-2.7,-1.55,1.7]])for(let L=-2;L<=2;L++)M(.012,.012,I-U,f,L*z/2.6,P,(U+I)/2);M(.9,.012,.62,l,.95,1.936,-3.95);for(let P of[.75,1.15])M(.05,.02,.12,r,P,1.945,-3.7);for(let P of[8.6,12.4])t.add(Ht(T(-1.05,P+.1,-.7),T(0,P,-1),.03,At("#E3E8EA",{roughness:.35}),6),Ht(T(1.05,P+.1,-.7),T(0,P,-1),.03,At("#E3E8EA",{roughness:.35}),6));for(let P of[-.05,.05])t.add(Ht(T(P,3.5,-1.12),T(P,15,-1.12),.009,u,4));for(let P=0;P<5;P++)t.add(Ht(T(0,5.95+P%2*0,.2+P*1),T(0,6.5,.2+P*1),.012,u,4));for(let P of[.9,2,3.1])t.add(Ht(T(-2.14,5.31,P),T(2.14,5.31,P),.018,r,5))}if(s.lift){let M=new Xt,S=new Ai;for(let P of[...t.children])S.setFromObject(P),S.max.y>2.75&&M.add(P);t.add(M),t.userData.roof=M,t.userData.M={white:e,deckM:n,glass:i,steel:r,dark:o,teak:a,frame:l,cush:d}}return t.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)}),t.userData.roller=T(0,1.98,-5.12),t}var Kn=.215,Be=5,kl=1.95,Vs=(s,t)=>-Be+Math.sin(s*.31+1)*.1+Math.sin(t*.23+s*.12)*.12+Math.max(0,Math.hypot(s+4,t-10)-26)*.05,Xu={col:"{vec4 r=texture2D(tR,vO.xz*2.6+vO.y*1.7);diffuseColor.rgb*=.70+.42*r.a+.18*r.b;}",rough:"{vec4 r=texture2D(tR,vO.zx*3.1+vO.y*2.3);roughnessFactor=clamp(roughnessFactor+(r.a-.5)*.42,.08,1.);}",nor:"{vec2 r=texture2D(tR,vO.xz*3.7+vO.y*2.9).xy*2.-1.;normal=normalize(normal+vec3(r*.10,0.));}",key:"steel"};function Yu(s){let t=new Xt,e=s.solid(At("#CFCBC0",{roughness:.42,metalness:.72}),Xu),n=e,i=new Ei;i.moveTo(-.44,-.05),i.quadraticCurveTo(-.3,.4,.16,.42),i.quadraticCurveTo(.62,.42,.98,.23),i.lineTo(1.03,.08),i.quadraticCurveTo(.62,.25,.18,.25),i.quadraticCurveTo(-.12,.22,-.22,-.08),i.closePath();let r=new Kr(i,{depth:.045,bevelEnabled:!0,bevelThickness:.016,bevelSize:.016,bevelSegments:4,curveSegments:22});r.translate(0,0,-.022),r.rotateY(-Math.PI/2);let o=new ht(r,e);t.add(o);let a=[0,-.4,.72],c=[0,.02,-.5],l=[0,-.22,-.28];for(let f of[-1,1]){let u=[f*.4,.1,-.62],g=[f*.33,0,-.02],y=[f*.01,-.03,-.004],m=b=>[b[0]+y[0],b[1]+y[1],b[2]+y[2]],p=[],v=(...b)=>{for(let w of b)p.push(...w)},x=[[a,g,l],[l,g,u],[l,u,c]];for(let[b,w,E]of x)v(b,w,E),v(m(b),m(E),m(w));for(let[b,w]of[[a,g],[g,u],[u,c]])v(b,m(b),w),v(w,m(b),m(w));let _=new ht(We(p,null),s.solid(At("#CFCBC0",{roughness:.42,metalness:.72,side:ie,flatShading:!0}),{...Xu,key:"plate"}));t.add(_),t.add(Ht(T(...a),T(...g),.02,e,10),Ht(T(...g),T(...u),.02,e,10),Ht(T(...u),T(...c),.018,e,10));for(let b of[g,u,a]){let w=new ht(new ce(.021,10,8),e);w.position.set(...b),t.add(w)}for(let b=0;b<9;b++){let w=new ht(new ce(.017,6,5),e);w.position.set(f*.035,B(0,-.13,b/8),B(-.44,-.2,b/8)),t.add(w)}}t.add(Ht(T(...a),T(...l),.03,e,6),Ht(T(...l),T(...c),.03,e,6));let h=new ht(new Pe(.085,.021,12,28),e);h.position.set(0,.155,1.03),h.rotation.y=Math.PI/2,t.add(h);let d=Ht(T(-.075,.155,.965),T(.075,.155,.965),.021,e,10);t.add(d);for(let f of[-1,1]){let u=new ht(new oe(.034,.034,.022,6),e);u.rotation.z=Math.PI/2,u.position.set(f*.078,.155,.965),t.add(u)}return t.scale.setScalar(1.12),t.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),t.userData.eye=T(0,.155,1.08),t}function zv(s){let t=s.attributes.position,e=new Map,n=[],i=[];for(let r=0;r<t.count;r++){let o=[t.getX(r),t.getY(r),t.getZ(r)],a=o.map(l=>l.toFixed(4)).join(),c=e.get(a);c==null&&(c=n.length/3,n.push(...o),e.set(a,c)),i.push(c)}return We(n,i)}function Zu(s,t={value:0}){return s.solid(At("#D9C391",{roughness:1}),{u:{gr:t},fh:`uniform float gr;
`,key:"sand",env:.9,col:`vec2 q=vW.xz;float dd=length(vViewPosition);vec4 s1=texture2D(tS,q*.36),s2=texture2D(tS,mat2(.8,.6,-.6,.8)*q*1.45+.31),s3=texture2D(tR,q*.055);float nf=1./(1.+dd*.16);
{float h=s1.b;diffuseColor.rgb*=mix(.93,.60+.62*h,.35+.65*nf);diffuseColor.rgb*=mix(1.,.52+.96*s2.a,nf*1.0);diffuseColor.rgb*=.80+.42*s3.a;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.80,.86,.92),smoothstep(.55,.25,h)*.5);
float d=length((q-vec2(0.,2.4))*vec2(1.,.62));float gm=gr*smoothstep(4.8,3.0,d+(s3.b-.5)*2.6);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.060,.028),gm*.86);}`,nor:"{vec3 w=inverseTransformDirection(normal,viewMatrix);w.xz+=(s1.xy*2.-1.)*(.35+.75*nf)*.95+(mat2(.8,-.6,.6,.8)*(s2.xy*2.-1.))*.55*nf;normal=normalize((viewMatrix*vec4(normalize(w),0.)).xyz);}"})}function $u(s,t){let e=[];for(let r=0;r<28;r++){let o=r/28*6.2832,a=Math.cos(o),c=Math.sin(o);e.push(T(a*.06,c*.06+Math.sign(c)*.048*Math.min(1,Math.abs(c)*4),0))}let n=new _r(new Os(e,!0),t===2?11:t?16:28,.0195,t===2?5:t?6:9,!0),i=s.solid(At("#fff",{roughness:.38,metalness:.75}),Xu);return{g:n,m:i}}function Hs(s,t){let e=0;for(;e<s.length-1&&t>s[e+1][0];)e++;let n=s[e],i=s[Math.min(s.length-1,e+1)],r=e===s.length-1?1:Ft((t-n[0])/(i[0]-n[0]));return(a,c)=>{let l=s[Math.max(0,e-1)][a][c],h=n[a][c],d=i[a][c],f=s[Math.min(s.length-1,e+2)][a][c],u=s[Math.max(0,e-1)][0],g=n[0],y=i[0],m=s[Math.min(s.length-1,e+2)][0],p=y-g||1,v=y>u?(d-l)/(y-u)*p:0,x=m>g?(f-h)/(m-g)*p:0,_=r,b=_*_,w=b*_;return e===s.length-1?h:(2*w-3*b+1)*h+(w-2*b+_)*v+(-2*w+3*b)*d+(w-b)*x}}function Gl(s,t,e){if(s>=t+e-.001)return v=>{let x=s-e;return v<x?[t*Math.min(1,v/Math.max(.01,x)),0]:[t,v-x]};let n=Math.hypot(t,e);if(s<=n*1.0015)return v=>[t*v/s,e*v/s];let i=v=>{let x=v*Math.acosh(1+e/v),_=Math.sqrt(e*e+2*v*e);return t-x+_-s},r=.001,o=1e5;for(let v=0;v<70;v++){let x=Math.sqrt(r*o);i(x)>0?r=x:o=x}let a=r,c=a*Math.acosh(1+e/a),l=t-c;if(l>=0)return v=>{if(v<=l)return[v,0];let x=v-l;return[l+a*Math.asinh(x/a),Math.sqrt(a*a+x*x)-a]};let h=Math.sqrt(s*s-e*e),d=1e-4,f=60,u=v=>Math.sinh(v)/v;for(let v=0;v<60;v++){let x=(d+f)/2;u(x)<h/t?d=x:f=x}let g=t/(2*d),y=t/2-g*Math.atanh(e/s),m=g*Math.cosh(-y/g),p=g*Math.sinh(-y/g);return v=>{let x=y+g*Math.asinh((v+p)/g);return[x,g*Math.cosh((x-y)/g)-m]}}var bp={long:{L:24,n:"שרשרת ארוכה"},short:{L:10,n:"שרשרת קצרה"},grass:{L:24,n:"על עשב"}},on=1.5,qe=4.1,eo=5.3,Xe=9.6,Xi=12.6,br=17,Ov=br,Bv=[.6,3,4.9,8.4,11.2,16.6],kv={hit:qe,in:on+.62,go:on+1,pull:Xe,lay:[eo,Xe]},qu={long:[[0,"״עוגן למטה!״"],[on+.4,"יורדים איתו אל החול."],[qe,"העוגן נוגע בקרקעית ונשכב על הצד."],[eo,"הסירה נוסעת לאט אחורה, והשרשרת נפרסת על החול."],[Xe,"הסירה מושכת, והחוד ננעץ."],[Xi+.6,"העוגן מחזיק. השרשרת שוכבת על הקרקעית ומושכת אותו הצידה, לא למעלה.","ok"]],short:[[0,"״עוגן למטה!״"],[on+.4,"יורדים איתו אל החול."],[qe,"העוגן נוגע בקרקעית ונשכב על הצד."],[eo,"הסירה נוסעת אחורה, אבל יצאה רק מעט שרשרת."],[Xe,"כל השרשרת התרוממה מהקרקעית, והיא מושכת את העוגן למעלה."],[Xi+.6,"העוגן נגרר, והסירה זזה איתו. צריך לשחרר עוד שרשרת.","no"]],grass:[[0,"״עוגן למטה!״"],[on+.4,"יורדים איתו. הכתם הכהה הוא עשב."],[qe,"העוגן נוחת על העשב."],[eo,"השרשרת ארוכה ונפרסת יפה."],[Xe,"הסירה מושכת, אבל החוד לא מגיע אל החול."],[Xi+.6,"העוגן מחליק על העשב. מרימים אותו ומחפשים כתם בהיר של חול.","no"]]},wr=class{constructor(t,e={}){let n=this.S=new Qo(t,e),i=Jn(7);this.kind=e.kind||"long",this.ev=e.ev||0,this.yaw=this.pit=0,this.gr={value:0},this.zoom=1,n.cam.fov=e.fov||50;{let h=new $n(130,130,110,110);h.rotateX(-Math.PI/2);let d=h.attributes.position;for(let g=0;g<d.count;g++){let y=d.getX(g),m=d.getZ(g);y=Math.sign(y)*Math.pow(Math.abs(y)/65,1.7)*65,m=Math.sign(m)*Math.pow(Math.abs(m)/65,1.7)*65+8,d.setXYZ(g,y,Vs(y,m),m)}h.computeVertexNormals();let f=Zu(n,this.gr),u=this.sand=new ht(h,f);u.receiveShadow=!0,n.scene.add(u)}{let l=this.furN=90,h=[-.8,-.62,-.44,-.27,-.12,0,.12,.27,.44,.62,.8],d=[-.03,.06,.13,.07,.018,.012,.018,.07,.13,.06,-.03],f=[1,1.02,1.02,.84,.62,.54,.62,.84,1.02,1.02,1],u=h.length,g=[],y=[],m=[];for(let v=0;v<=l;v++)for(let x=0;x<u;x++){let _=v/l*7,b=Math.min(1,v/5),w=h[x]*(1+.1*Math.sin(_*2.3+x*.4));g.push(w,d[x]*(d[x]>0?b*(1+.3*Math.sin(_*3.1+(x<5?0:2)))-(1-b)*.03:1)+Vs(w,_-.2)-Vs(0,0)+.012,_);let E=B(1,f[x],b);if(m.push(E,E,E),v&&x){let A=v*u+x;y.push(A,A-u-1,A-1,A,A-u,A-u-1)}}let p=this.sand.material.clone();p.onBeforeCompile=this.sand.material.onBeforeCompile,p.customProgramCacheKey=()=>"hdfur",p.vertexColors=!0,p.side=ie,this.fur=new ht(We(g,y,m),p),this.fur.receiveShadow=!0,this.fur.frustumCulled=!1,n.scene.add(this.fur);{let v=[],x=[];for(let w=0;w<=12;w++)for(let E=0;E<=30;E++){let A=E/30*6.2832,C=w/12*1.25,M=Math.cos(A)*C,S=Math.sin(A)*C,P=1+.16*Math.sin(M*7+1)+.14*Math.cos(S*8);if(v.push(M,.27*Math.exp(-Math.pow(C/.56,2))*P-.035*D(.8,1.25,C),S*.85),E&&w){let U=w*31+E;x.push(U,U-30-2,U-30-1,U,U-1,U-30-2)}}this.heap=new ht(We(v,x),this.sand.material),this.heap.receiveShadow=!0,n.scene.add(this.heap)}}let r=n.solid(At("#6E6A5C",{roughness:.95}),{key:"rock",col:"vec3 aw=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));vec4 r1=texture2D(tR,vW.xz*.42)*aw.y+texture2D(tR,vW.xy*.42)*aw.z+texture2D(tR,vW.zy*.42)*aw.x,r2=texture2D(tR,vW.xz*1.7)*aw.y+texture2D(tR,vW.xy*1.7)*aw.z+texture2D(tR,vW.zy*1.7)*aw.x;{diffuseColor.rgb*=.42+.95*r1.b*(.6+.8*r2.b);float mo=smoothstep(.35,.85,inverseTransformDirection(normalize(vNormal),viewMatrix).y+r1.a*.7-.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.115,.035)*(.6+.9*r2.a),mo*.75);}",nor:"{vec3 w=inverseTransformDirection(normal,viewMatrix);w+=vec3(r1.x*2.-1.,0.,r1.y*2.-1.)*.9+vec3(r2.x*2.-1.,0.,r2.y*2.-1.)*.55;normal=normalize((viewMatrix*vec4(normalize(w),0.)).xyz);}"});for(let[l,h,d]of[[-6.4,-3,1.3],[-7.5,-1.4,.7],[-5.6,-1.7,.35],[7.8,9,1.7],[9.2,7.6,.8],[-9,14,2.1],[-7.2,16.2,.7],[-5.4,20,1],[6.2,-7,.9],[5.2,24,1.4],[4.6,5.2,.22],[-3.6,7.4,.26]]){let f=new Hi(d,d>.6?7:4),u=f.attributes.position,g=(m,p,v)=>Math.sin(m*1.9+d*3)*Math.cos(p*2.3-d)*Math.sin(v*1.7+d*5);for(let m=0;m<u.count;m++){let p=u.getX(m)/d,v=u.getY(m)/d,x=u.getZ(m)/d,_=.86+.24*g(p,v,x)+.13*g(p*2.3+1,v*2.1,x*2.4)+.06*g(p*5,v*5.3+2,x*4.7);u.setXYZ(m,p*_*d*1.12,v*_*d*.66,x*_*d)}let y=new ht(zv(f),r);y.position.set(l,Vs(l,h)+d*.1,h),y.castShadow=y.receiveShadow=!0,n.scene.add(y)}let o=(l,h,d,f,u)=>{let g=new $n(.052,1,2,7);g.translate(0,.5,0);let y=g.attributes.position;for(let E=0;E<y.count;E++){let A=y.getY(E),C=y.getX(E)*(1-Math.pow(A,3)*.82);y.setXYZ(E,C,A,Math.abs(C)*.35+A*A*.16)}g.computeVertexNormals();let m=n.solid(At("#fff",{roughness:.62,side:ie}),{key:"blade",env:.8,u:{uTv:this.sway,aP:this.aP},vh:`uniform vec4 aP;uniform float uTv;
`,vb:"vec3 transformed=position;{vec3 o=instanceMatrix[3].xyz;float k=position.y*position.y;vec3 sw=vec3(sin(uTv+o.x*.9+o.z*.7)*.22+sin(uTv*2.1+o.z*2.+position.y*2.)*.05+.10,0.,cos(uTv*.8+o.z*1.1)*.16)*k;vec2 d=o.xz-aP.xz;d.y*=.8;float l=length(d);float pr=smoothstep(1.05,.25,l)*aP.w;transformed.y*=1.-pr*.72;sw.xz+=normalize(d+.001)*pr*.55*k;transformed+=sw;}",col:"diffuseColor.rgb*=mix(.30,1.25,smoothstep(0.,.9,vO.y))*(.8+.4*texture2D(tR,vec2(vO.x*9.,vO.y*1.3+vW.x)).a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.27,.13),smoothstep(.72,1.,vO.y)*.35);",nor:"normal=normalize(normal+(viewMatrix*vec4(0.,.55,0.,0.)).xyz);",more:E=>{E.fragmentShader=E.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.24,.18)*(.3+vO.y)*uWet;`)}}),p=new He(g,m,l),v=new Gt,x=new se,_=new Yt,b=new Yt(f),w=new Yt(u);for(let E=0;E<l;E++){let[A,C]=h(E),M=d*(.6+i()*.7);x.setFromEuler(new Ve((i()-.5)*.3,i()*6.28,(i()-.5)*.3)),v.compose(T(A,Vs(A,C)-.03,C),x,T(.8+i()*.6,M,1)),p.setMatrixAt(E,v),p.setColorAt(E,_.copy(b).lerp(w,i()))}return p.frustumCulled=!1,p.receiveShadow=!0,n.scene.add(p),p};this.sway={value:0},this.aP={value:new class{constructor(){this.x=0,this.y=0,this.z=0,this.w=0}set(l,h,d,f){return this.x=l,this.y=h,this.z=d,this.w=f,this}}},this.aP.value.isVector4=!0;let a=[[-5,6,1.5],[6.6,2.8,1.3],[8.4,15,2.6],[-7.8,-6,2],[-4.4,15,1.2]];o(e.low?260:620,l=>{let[h,d,f]=a[l%a.length],u=i()*6.28,g=Math.sqrt(i())*f;return[h+Math.cos(u)*g,d+Math.sin(u)*g]},.75,"#33501F","#76833A"),this.meadow=o(e.low?1100:2600,()=>{for(;;){let l=(i()*2-1)*4.1,h=2.4+(i()*2-1)*6.6;if(Math.hypot(l,(h-2.4)*.62)<4.1)return[l,h]}},.62,"#24421B","#67783A");{let l=[],h=[],d=[],g=x=>x<.8?Math.pow(Math.sin(Math.PI*Math.pow(x/.8,.62)),.75)*.06+.004:B(.012,.004,(x-.8)/.2);for(let x=0;x<=16;x++){let _=x/16,b=.19-_*.36,w=g(_)*(_>.8?1:1.25),E=g(_)*(_>.8?.25:.46);for(let A=0;A<=10;A++){let C=A/10*6.2832,M=Math.cos(C),S=Math.sin(C);l.push(b,M*w*(M<0?1.05:1),S*E);let P=M*.5+.5,U=Math.sin(_*34)>.55&&_>.2&&_<.74?.62:1;if(h.push(B(.95,.34,P*P)*U,B(.97,.42,P*P)*U,B(.95,.46,P*P)*U),x&&A){let I=x*11+A;d.push(I,I-10-2,I-1,I,I-10-1,I-10-2)}}}let y=(...x)=>{let _=l.length/3;for(let[b,w]of x)l.push(b,w,0),h.push(.3,.36,.38);for(let b=1;b<x.length-1;b++)d.push(_,_+b,_+b+1)};y([-.15,0],[-.255,.085],[-.222,0]),y([-.15,0],[-.222,0],[-.255,-.085]),y([.075,.062],[.01,.094],[-.085,.062],[-.09,.04],[.04,.05]),y([-.02,-.062],[-.075,-.085],[-.1,-.035]);let m=We(l,d,h);this.fishN=e.low?16:34;let p=n.solid(At("#fff",{roughness:.26,metalness:.45,side:ie,vertexColors:!0}),{key:"fish",u:{uTv:this.sway},vh:`uniform float uTv;
`,vb:"vec3 transformed=position;{float b=.19-position.x;transformed.z+=sin(uTv*8.+instanceMatrix[3].x*3.+instanceMatrix[3].z*2.-b*13.)*b*b*.42;}"});this.fish=new He(m,p,this.fishN);let v=new Yt;for(let x=0;x<this.fishN;x++)this.fish.setColorAt(x,v.set(x%5?"#C9D6DA":"#D9B25A"));this.fish.frustumCulled=!1,n.scene.add(this.fish),this.fq=[...Array(this.fishN)].map(()=>[i()*2-1,i()*2-1,i()*2-1,.7+i()*.7])}let c=(l,h,d,f)=>{let u=new Ee,g=new Float32Array(l*3);u.setAttribute("position",new Jt(g,3)),u.setAttribute("a",new Jt(new Float32Array(l*2),2));let y=new _n({transparent:!0,depthWrite:!1,blending:Pu,blendSrc:ka,blendDst:Ga,blendSrcAlpha:Iu,blendDstAlpha:Lu,uniforms:{c:{value:new Yt(h)},s:{value:d},px:{value:600},tR:n.shared.tR},vertexShader:"attribute vec2 a;uniform float s,px;varying float o,r0;void main(){vec4 p=modelViewMatrix*vec4(position,1.);o=a.x*smoothstep(.15,.6,-p.z);r0=position.x*7.+position.z*5.+a.y;gl_PointSize=s*a.y*px/max(.3,-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 c;uniform sampler2D tR;varying float o,r0;void main(){vec2 u=gl_PointCoord*2.-1.;float r=dot(u,u);if(r>1.)discard;${f==="b"?"float e=smoothstep(.45,.96,r)*smoothstep(1.,.96,r)*1.0+smoothstep(.10,.0,length(u+vec2(.36,.38))-.05)*1.4+.10;vec3 q=c;":f==="m"?"float e=pow(1.-r,2.);vec3 q=c;":"float n=texture2D(tR,gl_PointCoord*.42+fract(r0)).b;float e=pow(1.-r,1.4)*smoothstep(.12,.75,n+.30*(1.-r));vec3 q=c*(.62+.55*n-.25*u.y);"}gl_FragColor=vec4(q,e*o);}`}),m=new Ml(u,y);return m.frustumCulled=!1,m.renderOrder=7,n.scene.add(m),m.userData.q=[...Array(l)].map(()=>[i(),i(),i(),i()]),m};this.dust=c(e.low?80:190,"#9C8F68",1.15,"s"),this.bub=c(e.low?40:90,"#D8F6F4",.085,"b"),this.snow=c(e.low?90:220,"#BFE6DF",.016,"m"),this.a=Yu(n),n.scene.add(this.a);{let{g:l,m:h}=$u(n,e.low);this.maxL=Math.ceil(24.5/Kn),this.ch=new He(l,h,this.maxL);let d=new Yt;for(let f=0;f<this.maxL;f++){let u=f*Kn;this.ch.setColorAt(f,d.set(Math.abs(u-10)<.55||Math.abs(u-20)<.55?"#E0560E":"#BDC1C0"))}this.ch.castShadow=!0,this.ch.receiveShadow=!0,this.ch.frustumCulled=!1,n.scene.add(this.ch)}this.b=Bl();{let l=new Map;this.b.traverse(h=>{h.isMesh&&(l.has(h.material)||l.set(h.material,n.solid(h.material,{key:"boat",col:"diffuseColor.rgb*=.96+.06*texture2D(tR,vO.xz*.3+vO.y*.3).a;",ca:.6})))})}n.scene.add(this.b),n.mirror=l=>{this.sand.visible=this.fish.visible=!l;for(let h of this.under)h.visible=!l;l||(this.meadow.visible=this.kind==="grass")},this.under=n.scene.children.filter(l=>l!==this.b&&l!==this.a&&l!==this.ch&&l!==n.sky&&!l.isLight&&l!==n.sun.target),this.set(this.kind)}set(t){this.kind=t;{let e=this.ev||0;this.S.hour(e,e>.5?[.62,.42,-.62]:[.46,.8,-.38])}this.meadow.visible=t==="grass",this.gr.value=t==="grass"?1:0,this.L=bp[t].L}size(t,e,n=1){this.S.size(t,e,n);let i=e*(this.dpr=arguments[2]||1)/(2*Math.tan(this.S.cam.fov*Math.PI/360));for(let r of[this.dust,this.bub,this.snow])r.material.uniforms.px.value=i}say(t){let e=qu[this.kind][0];for(let n of qu[this.kind])t>=n[0]&&(e=n);return e}pose(t){let e=this.kind,n=kl+Be,i=this.L,r=Math.sin(this.S.time.value*1.1)*.05,o=Ft((t-on)/(qe-on)),a=kl-.55,c=Vs(0,0)+.44,l=t<on?a+Math.max(0,0):o<1?B(a,c,o<.12?o*o/.12*.9:B(.108,1,(o-.12)/.88)):c,h=Math.sqrt(i*i-Math.pow(n-(e==="long"?.3:.62),2)),d=i-n,f=D(eo,Xe,t),u=D(Xe-.3,Xi-.4,t),g=d*f;g=B(g,h*(e==="short"?.9985:.992)+1.1*(e==="long"?0:1),u);let y=0,m=0,p=1.15,v=0,x=0,_=D(Xe-.6,Xe+.7,t);if(e==="long")y=.85*u,m=D(Xe+.3,Xi,t),p=B(1.15,0,_),v=.3*m;else{let b=Ft((t-Xe)/(br-Xe));y=(e==="short"?5.4:4.6)*b*b*(3-2*b)*1+(t>br?(t-br)*.22*Math.exp(-(t-br)*.25):0),p=B(1.15,.38+.22*Math.sin(y*3.1),_),x=_*(e==="short"?-.02+.09*Math.abs(Math.sin(y*2.7)):.1+.05*Math.sin(y*4)),v=e==="short"?-.3*_:-.05*_}return{T:t,f:o,y:l,X:g+y,dz:y,dig:m,roll:p*D(qe-.25,qe+.5,t),pitch:v,lift:x,bob:r,L:t<qe?Math.max(0,kl-l):Math.min(i,n+g+(t<Xe?0:9)),tight:u,drag:e!=="long"?Ft((t-Xe)/1)*(t>br?Math.exp(-(t-br)*.4):1):m>0&&m<1?.6:0}}at(t,e=t){let n=this.S,i=this.p=(n.time.value=e,this.sway.value=e*1.1,this.pose(t)),r=this.a,o=this.kind,a=t<qe?D(on+.5,qe,t):1;r.position.set(0,i.y-i.dig*.4+i.lift+(t>qe?-.17*D(qe,qe+.35,t)+.17*D(Xe-.6,Xe+.7,t):0),i.dz);let c=t<qe?B(0,-1.25,D(on-.1,on+.5,t)):B(-1.25,0,D(qe-.05,qe+.6,t));r.rotation.set(c+i.pitch,Math.sin(t*1.3)*.25*(t>on&&t<qe?1:0),i.roll,"YXZ"),r.updateMatrixWorld(),this.aP.value.set(r.position.x,0,i.dz,D(-Be+1.6,-Be+.5,r.position.y));let l=this.a.userData.eye.clone().applyMatrix4(r.matrixWorld),h=T(0,kl+i.bob,i.X);this.b.position.set(0,i.bob-.03,i.X+5.12),this.b.rotation.set(Math.sin(e*1.1+.6)*.006-i.tight*.006,0,Math.sin(e*.83)*.01);{let u=new Gt,g=new se,y=T(0,1,0),m=T(0,0,0),p;if(i.Lr=h.distanceTo(l),t<qe)p=_=>{let b=_/Math.max(.01,h.distanceTo(l));return T(B(l.x,h.x,b),B(l.y,h.y,b),B(l.z,h.z,b))};else{let _=B(Math.min(l.y,-Be+.6),l.y,o==="short"?i.tight:0),b=h.y-_,w=Math.max(.02,h.z-l.z),E=Gl(i.Lr=B(b+w,Math.max(i.L,Math.hypot(b,w)),D(Xe-.3,Xe+.4,t)),w,b);p=A=>{let[C,M]=E(A),S=l.z+C,P=Math.sin(A*.62)*.55*(1-i.tight)*D(0,3,A)*Ft(1-M/1.5),U=Vs(P,S)+.035,I=D(1.6,0,A),z=o==="short"?1-i.tight:1,L=D(1.2,0,M)*z;return T(P+l.x*I,Math.max(U,B(M<.02&&z>.5?U:U*L+(_+M)*(1-L),l.y,I)),S)}}let v=[],x=Math.min(this.maxL,Math.max(0,Math.floor(i.Lr/Kn)));for(let _=0;_<=x;_++)v.push(p(_*Kn));for(let _=0;_<this.maxL;_++){if(_<x){let b=v[_],w=v[_+1];m.copy(w).sub(b).normalize(),g.setFromUnitVectors(y,m),g.multiply(new se().setFromAxisAngle(y,_%2*1.5708)),u.compose(b.clone().add(w).multiplyScalar(.5),g,T(1,1,1))}else u.makeScale(0,0,0);this.ch.setMatrixAt(_,u)}this.ch.instanceMatrix.needsUpdate=!0}let d=o==="grass"?0:i.dz,f=Vs(0,0);this.fur.visible=d>.1,this.fur.position.set(0,f+.005,-.2),this.fur.geometry.setDrawRange(0,Math.floor(Ft((d+.35)/7)*this.furN)*60),this.heap.visible=i.dig>.05,this.heap.position.set(0,f-.06,i.dz+.32),this.heap.scale.set(1,Math.max(.01,i.dig*1.15),1);{let u=this.dust,g=u.geometry.attributes.position,y=u.geometry.attributes.a,m=g.count;for(let p=0;p<m;p++){let[v,x,_,b]=u.userData.q[p],w,E,A=0,C=1;if(p<m*.4)w=qe+.02+v*.12,E=0;else{if(w=Xe+.2+p*.37%1*2.2,o!=="long"||t<Xi)for(;w+2.2<t;)w+=2.2;E=this.pose(w).dz+.2,(w>t||(o==="long"?w>Xi-.3:w>br+1.5))&&(w=1e9)}let M=t-w;if(M>0&&M<2.4){let S=x*6.283,P=(.25+_*.95)*(1-Math.exp(-M*2.2));g.setXYZ(p,Math.cos(S)*P,f+.08+b*.55*(1-Math.exp(-M*1.7)),E+Math.sin(S)*P*.8+M*.05),A=(o==="grass"?.22:.5)*Math.min(1,M*7)*Math.pow(1-M/2.4,1.6),C=.35+M*.42}y.setXY(p,A,C)}g.needsUpdate=y.needsUpdate=!0}{let u=this.bub,g=u.geometry.attributes.position,y=u.geometry.attributes.a,m=g.count;for(let p=0;p<m;p++){let[v,x,_,b]=u.userData.q[p],w=on+.42+v*v*1.5,E=t-w,A=0;if(E>0){let C=this.pose(w).y+E*(.8+_*.9);if(C<-.05){A=.8*Math.min(1,E*6);let M=.12+.1*E;g.setXYZ(p,Math.sin(x*20+E*4)*M,C,Math.cos(b*20+E*3)*M)}}y.setXY(p,A,.5+b*1.1)}g.needsUpdate=y.needsUpdate=!0}{let u=this.snow,g=u.geometry.attributes.position,y=u.geometry.attributes.a,m=n.cam.position,p=7;for(let v=0;v<g.count;v++){let[x,_,b,w]=u.userData.q[v],E=(S,P)=>P+((S-P)%p+p*1.5)%p-p/2,A=E(x*p+e*.05+Math.sin(e*.3+w*6)*.1,m.x),C=E(_*p-e*.03,m.y),M=E(b*p+Math.cos(e*.2+w*9)*.12,m.z);g.setXYZ(v,A,C,M),y.setXY(v,C<-.15&&C>-Be?.1+.3*w:0,.5+w*1.4)}g.needsUpdate=y.needsUpdate=!0}{let u=new Gt,g=new se;this.fq.forEach(([y,m,p,v],x)=>{let _=x%2,b=e*(.32+.05*_)+(_?2.4:0),w=[Math.cos(b)*(_?6:4.6),-Be+1.9+_*.8,7.5+Math.sin(b)*(_?7:5)],E=Math.atan2(Math.cos(b)*(_?7:5),-Math.sin(b)*(_?6:4.6)),A=Math.sin(e*7+x*1.7)*.16;g.setFromEuler(new Ve(0,-E+A*.4,0)),u.compose(T(w[0]+y*1,w[1]+m*.5+Math.sin(e+x)*.06,w[2]+p*1.1),g,T(v,v,v)),this.fish.setMatrixAt(x,u)}),this.fish.instanceMatrix.needsUpdate=!0}this.look(t,i,l);{let u=n.cam.position.y<0,g=D(Xi+.4,Xi+2.6,t);u?n.light(T(0,B(-Be+.4,-Be*.5,g),B(Ft(this.eyeAt.z,-2,24),7,g)),B(4.6,15,g)):n.light(T(0,.5,i.X+3),9)}n.draw()}look(t,e,n){let i=[[0,[5.6,2.9,-5.4],[0,1.3,.6]],[on,[4.4,1.35,-4.2],[0,.9,.2]],[on+.62,[3.5,.28,-3.3],[0,-.2,0]],[on+.95,[3.3,-.55,-3],[0,-1.2,0]],[qe-.1,[2.6,-Be+1.65,-2.3],[0,-Be+.6,.15]],[eo+.1,[3,-Be+1.7,-2.2],[0,-Be+.5,.4]],[eo+1.9,[5.4,-Be+2.6,-1.2],[0,-Be+.7,3.4]],[Xe-.5,[4.4,-Be+1.8,-.9],[0,-Be+.6,1.1]],[Xe+.5,[3.9,-Be+1.5,-.9],[0,-Be+.45,.25]],[Xi+.2,[3.7,-Be+1.4,-1.3],[0,-Be+.4,.35]],[Xi+3,[2.2,-Be+2.3,-5.2],[-.75,-Be+1.6,5]]],r=Hs(i,t),o=T(r(1,0),r(1,1),r(1,2)),a=T(r(2,0),r(2,1),r(2,2)),c=t>Xe?e.dz*.92:0;o.z+=c,a.z+=c,t<qe&&(a.y=B(a.y,n.y-.3,D(on+.2,on+.9,t)*.6)),this.eyeAt=a;let l=o.sub(a),h=l.length()*this.zoom*(this.far||1),d=Math.atan2(l.x,l.z)+this.yaw,f=Ft(Math.asin(l.y/l.length())+this.pit,-.5,1.35),u=T(a.x+Math.sin(d)*Math.cos(f)*h,a.y+Math.sin(f)*h,a.z+Math.cos(d)*Math.cos(f)*h),g=this.S.cam;t>on+.8?u.y=Ft(u.y,Vs(u.x,u.z)+.35,-.35):(this.yaw||this.pit)&&(u.y=Math.max(.5,u.y)),g.position.copy(u),g.lookAt(a)}end(){this.S.end()}};wr.prototype.marks=function(){return qu[this.kind]};Object.assign(wr,{KIND:bp,END:Ov,STOPS:Bv,AT:kv,first:"long",title:"צוללים עם העוגן",wait:"יורדים למים"});var Gv=["#CF9A74","#BD8159","#DDAA86","#9E6A47"],Vv=["#2B1D14","#4A2F1C","#17130F","#6B4F33"],an=(s,t=18,e=4)=>{t=Math.max(8,Math.round(t*.68)),e=Math.min(e,3);let n=[];for(let a=0;a<s.length-1;a++){let c=[s[Math.max(0,a-1)],s[a],s[a+1],s[Math.min(s.length-1,a+2)]];for(let l=0;l<e;l++){let h=l/e,d=f=>{let[u,g,y,m]=c.map(p=>p[f]||0);return .5*(2*g+(y-u)*h+(2*u-5*g+4*y-m)*h*h+(3*g-u-3*y+m)*h*h*h)};n.push([d(0),Math.max(.002,d(1)),Math.max(.002,d(2)),d(3)])}}n.push([...s.at(-1),0].slice(0,4));let i=[],r=[];if(n.forEach((a,c)=>{for(let l=0;l<=t;l++){let h=l/t*6.2832;if(i.push(Math.cos(h)*a[1],a[0],Math.sin(h)*a[2]-(a[3]||0)),c&&l){let d=c*(t+1)+l;r.push(d,d-1,d-t-2,d,d-t-2,d-t-1)}}}),n.at(-1)[0]>n[0][0])for(let a=0;a<r.length;a+=3)[r[a+1],r[a+2]]=[r[a+2],r[a+1]];return We(i,r)},Hv=s=>s.wear||(s.wear=s.solid(new Ae({vertexColors:!0,roughness:.9,side:ie}),{key:"wear",bones:1,env:.92,vh:`attribute vec2 aM;varying vec2 vM;
`,vb:"vec3 transformed=position;vM=aM;",fh:`varying vec2 vM;
`,col:"{float n=texture2D(tR,vO.xy*mix(3.,2.3,vM.x)+vO.z).a;diffuseColor.rgb*=mix(.93+.12*n,.84+.26*n,vM.x);}",rough:"roughnessFactor=mix(.58,.92,vM.x);",nor:"if(vM.x>.5){vec2 a=texture2D(tR,vec2(vO.x*1.5+vO.z*1.2,vO.y*.62)).xy*2.-1.,b=texture2D(tR,vec2(vO.x+vO.z,vO.y*2.)*.55+.4).xy*2.-1.;normal=normalize(normal+vec3(a*.42+b*.30,0.));}"})),Wv=new Gt().makeScale(0,0,0),Ju=new Gt,ta=class{constructor(t,e={}){let n=this.g=new Xt,i=(e.i||0)%4,r=e.skin||Gv[i],o=e.hair||Vv[i],a=e.shirt||"#F2701D",c=e.pants||"#22405A",l={cloth:1},h={cloth:0},d=[],f=[],u=p=>{let v=d.indexOf(p);return v<0&&(v=d.push(p)-1),v},g=(p,v,x)=>{let _=u(x);for(let b of p.a)f.push({g:b.g,m:b.m,c:b.c,r:v.cloth,b:_})};this.up=new Xt,n.add(this.up);{let p=new Ie;p.add(an([[-.06,.186,.14,0],[-.01,.176,.13,0],[.1,.15,.109,0],[.26,.163,.113,.004],[.38,.182,.114,.006],[.45,.192,.098,0],[.5,.184,.086,-.006],[.538,.134,.074,-.008],[.566,.078,.064,-.006]],22),a),p.add(e.collar?an([[.548,.092,.07,-.008],[.566,.073,.064,-.005],[.586,.066,.062,.002]],18,2):an([[.558,.079,.066,-.006],[.57,.07,.061,-.005],[.567,.062,.056,-.004]],18,2),e.collar||a),g(p,l,this.up);let v=new Ie;v.add(an([[.53,.066,.06,-.004],[.585,.055,.056,-.002],[.655,.054,.056,.004]],14,2),r),g(v,h,this.up)}{let p=new Ie;p.add(an([[.05,.138,.1,0],[0,.155,.114,0],[-.06,.156,.114,0],[-.115,.1,.085,0]],20),c),this.hip=new Xt,n.add(this.hip),g(p,l,this.hip)}this.hd=new Xt,this.hd.position.y=.66,this.hd.scale.setScalar(1.065),this.up.add(this.hd);{let p=new Ie,v=(_,b,w,E,A,C,M,S=0,P=0,U=6)=>p.add(new ce(1,U+4,U),_,b,w,E,0,S,P,[A,C,M]);p.add(an([[-.062,.012,.016,.044],[-.052,.034,.04,.036],[-.03,.052,.064,.024],[.005,.063,.08,.012],[.045,.069,.089,.005],[.09,.073,.094,0],[.135,.069,.089,-.003],[.172,.05,.066,-.004],[.192,.018,.026,-.004]],20),r),v(r,0,.04,-.1,.0115,.022,.016,.25),v(r,0,.028,-.105,.0135,.01,.012);for(let _ of[-1,1])v(r,_*.071,.042,.004,.01,.024,.016,0,_*.12),v("#EFEAE0",_*.0275,.059,-.0832,.0118,.007,.008),v("#241810",_*.0275,.0588,-.0888,.0056,.0058,.0045),v(r,_*.0275,.0655,-.0838,.0135,.0062,.0092,.25),v(r,_*.0275,.0515,-.083,.013,.0045,.0082,-.2),p.add(new Bs(.0038,.022,1,5),o,_*.029,.0785,-.0885,_*.22,0,1.5708+_*.1);v("#A8644F",0,.0055,-.0865,.0165,.0032,.006),v("#B47460",0,5e-4,-.0862,.0135,.0036,.006),e.beard&&p.add(an([[-.066,.01,.014,.047],[-.055,.037,.043,.037],[-.03,.055,.067,.025],[-.01,.0635,.081,.0135]],20,3),"#3B2A1E");let x=new ce(1,16,10,0,6.2832,0,1.72);if(p.add(x,o,0,.086,.004,0,.26,0,e.cap?[.0775,.112,.1]:[.0835,.134,.113]),e.long&&p.add(an([[.1,.074,.045,-.052],[.02,.07,.036,-.066],[-.08,.06,.026,-.072],[-.13,.03,.014,-.07]],16,3),o),e.glass){for(let _ of[-1,1])v("#14181B",_*.029,.06,-.0925,.0225,.0165,.007,0,_*-.08);p.add(new Bs(.003,.02,3,6),"#14181B",0,.064,-.097,0,0,1.5708);for(let _ of[-1,1])p.add(new Bs(.0028,.075,3,6),"#14181B",_*.066,.066,-.046,0,1.5708)}if(e.cap){let _=e.cap===1?"#F4F1E8":e.cap;p.add(new ce(1,16,7,0,6.2832,0,1.5708),_,0,.108,.002,0,.06,0,[.0835,.093,.106]);let b=14,w=[],E=[];for(let C=0;C<=b;C++){let M=B(-1.25,1.25,C/b),S=Math.cos(M/1.25*1.5708);for(let[P,U]of[[0,0],[.5,.003],[1,0]])w.push(Math.sin(M)*(.08-.004*P),.112-S*.012*P-Math.abs(Math.sin(M))*.012*P+U,-Math.cos(M)*.1-P*.062*Math.pow(Math.max(0,S),.6));if(C)for(let P of[1,2]){let U=C*3+P;E.push(U,U-1,U-4,U,U-4,U-3)}}let A=E.slice().reverse();p.add(We(w,E),_),p.add(We(w,A),_)}g(p,h,this.hd)}let y=p=>{let v=new Ie,x=(w,E,A,C,M,S=0,P=.0098)=>v.add(new Bs(P,C,2,6),r,w,E,A,0,M,S);v.add(an([[.022,.021,.017,0],[0,.03,.018,0],[-.03,.038,.016,0],[-.052,.036,.013,0]],14,3),r);for(let w=0;w<4;w++){let E=-.0275+w*.0183,A=[.9,1.05,1,.82][w];x(E,-.066*A,-.007,.026*A,.38,(w-1.5)*.05),x(E,-.088*A,-.029,.018,1.45),x(E,-.08*A,-.049,.012,2.6)}x(-.038,-.026,-.018,.026,.7,-.62,.0115),x(-.043,-.05,-.036,.018,1.15,-.12,.0105);let _=new Xt,b=new Gt().makeRotationY(Math.PI);p>0&&b.premultiply(new Gt().makeScale(-1,1,1));for(let w of v.a)w.m.premultiply(b);return g(v,h,_),_};this.arm=[-1,1].map(p=>{let v=new Xt,x=new Xt,_=new Ie,b=new Ie,w=new Ie;_.add(an([[.034,.008,.012,0],[.029,.028,.036,0],[.012,.046,.053,0],[-.02,.055,.059,0],[-.08,.056,.058,0],[-.145,.061,.062,0]],16),a),_.add(an([[-.137,.0615,.0625,0],[-.147,.0618,.0628,0]],16,1),e.collar||a),b.add(an([[-.05,.042,.046,0],[-.14,.039,.043,0],[-.225,.034,.037,0],[-.262,.03,.03,0]],14),r),g(_,l,v),g(b,h,v),x.position.y=-.2416,w.add(an([[.026,.028,.03,0],[-.02,.035,.037,0],[-.07,.037,.038,0],[-.15,.03,.03,0],[-.225,.023,.021,0],[-.262,.021,.018,0]],14),r),e.watch&&p<0&&w.add(an([[-.205,.0275,.0255,0],[-.226,.0265,.0245,0]],14,1),"#22282C"),g(w,h,x),v.add(x);let E=y(p);return E.position.y=-.2716,x.add(E),v.position.set(p*.178,.462,0),this.up.add(v),{a:v,b:x,e:E}}),this.leg=[-1,1].map(p=>{let v=new Xt,x=new Xt,_=new Ie,b=new Ie,w=new Ie;_.add(an([[.03,.03,.055,0],[-.02,.072,.088,0],[-.1,.084,.096,0],[-.22,.082,.09,0],[-.295,.084,.09,0]],16),c),b.add(an([[-.2,.06,.066,0],[-.29,.052,.056,0],[-.345,.046,.05,.004]],14),r),g(_,l,v),g(b,h,v),x.position.y=-.3324,w.add(an([[.035,.04,.044,.004],[-.01,.047,.051,.006],[-.06,.045,.05,-.004],[-.13,.048,.056,-.012],[-.22,.038,.042,-.006],[-.31,.029,.032,0],[-.345,.031,.035,0]],14),r);let E=new Ie,A=new Xt,C=["#F3F1EA","#2C4A66","#E9E2D0","#3C7A78"][i];return E.add(an([[-.315,.036,.044,0],[-.345,.044,.085,.03],[-.372,.047,.112,.046],[-.385,.046,.114,.047]],18,3),C,0,.345,0),E.add(an([[-.38,.049,.119,.047],[-.402,.05,.12,.047],[-.4025,.002,.004,.047]],18,2),"#FBFAF6",0,.345,0),g(w,h,x),A.position.y=-.345,g(E,h,A),x.add(A),v.add(x),v.position.set(p*.084,0,0),n.add(v),{a:v,b:x,e:x,f:A}}),t.scene.add(n),this.S=t,this.v=0,this.ph=(e.i||0)*1.3,this.bn=d;let m=this.skin=new yl(tc(f,{col:1,uni:1,bone:1}),Hv(t));this.sk=new _l(d,d.map(()=>Ju)),m.bind(this.sk,Ju),m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0,t.scene.add(m)}hide(t){let e=[this.hd,this.up,this.hip];this.bn.forEach((n,i)=>{this.sk.boneInverses[i]=t&&e.includes(n)?Wv:Ju})}pose(t={}){let e=this.cr=t.crouch||0,n=t.step||0,i=t.sit!=null,r=t.go?[0,.1,.35]:null,o=r||t.l||[0,.12,.25],a=r||t.r||[0,.12,.25],c=!n&&!e&&!t.lean&&!i?1:0,l=i?Math.acos(Ft((t.sit+.105-.4025)/.3324,-1,1)):0,h=d=>{let f=d?1:-1;return i?[l+.05*f,f*(t.wide||.06),-l]:[e*.9+n*f+(c&&d?.1:0),(c?-.1:t.wide||.05)*f,-e*1.7-Math.max(0,-n*f)*.6-(c&&d?.16:0)]};this.set([-(t.lean||0),t.twist||0,(t.side||0)-(c?.025:0),o[0]||0,-(o[1]??.12),o[2]??.25,a[0]||0,a[1]??.12,a[2]??.25,-(t.wrist??.3),...h(0),...h(1),c*.035,-(t.nod||0)+(t.lean||0)*.35,t.look||0,t.go?1:0]),this.sit=i}set(t){let e=this.S.time.value;this.jt!==e&&(this.j0=this.j,this.jd=e-this.jt,this.jt=e);let n=this.j0,i=this.jd;if(n&&i>0&&i<.25){let r=1-Math.exp(-i*15),o=11*i;for(let a=0;a<t.length;a++)t[a]=n[a]+Ft((t[a]-n[a])*r,-o,o)}this.j=t,this.up.rotation.set(t[0],t[1],t[2]),this.arm.forEach((r,o)=>{r.a.rotation.set(t[3+o*3],0,t[4+o*3]),r.b.rotation.x=t[5+o*3],r.e.rotation.x=t[9]}),this.hip.rotation.z=t[16],this.hd.rotation.set(t[17],t[18],0)}at(t,e,n,i){let r=this.j,o=this.S.time.value;this.yt!==o&&(this.y0=this.y1,this.yd=o-this.yt,this.yt=o,this.p0=this.ph);let a=this.yd,c=this.y0!=null&&a>0&&a<.25;if(c){let u=(i-this.y0)%6.2832;u>Math.PI&&(u-=6.2832),u<-Math.PI&&(u+=6.2832),i=this.y0+Ft(u*(1-Math.exp(-a*9)),-5.5*a,5.5*a)}this.y1=i;let l=this.sit?0:this.v,h=Math.min(.47,Math.abs(l)*.29),d=Math.min(1,h/.2);c&&(this.ph=this.p0+Math.PI*l*a/(1.47*Math.sin(Math.max(.16,h)))),r[19]>.01&&this.arm.forEach((u,g)=>{u.a.rotation.x+=r[19]*(g?1:-1)*h*1.05*Math.sin(this.ph)});let f=0;return this.leg.forEach((u,g)=>{let y=10+g*3,m=(g?-1:1)*Math.sin(this.ph),p=(g?-1:1)*Math.cos(this.ph),v=r[y]*(1-d*.8)+h*m,x=r[y+1]*(1-d*.5),_=r[y+2]*(1-d*.8)-Math.max(0,p)*h*1.5-d*.06;u.a.rotation.set(v,0,x),u.b.rotation.x=_;let b=Ft(-(v+_),-1,.75);u.f.rotation.set(b,0,-x);let w=(-.3324-.345*Math.cos(_))*Math.cos(x)*Math.cos(v)+.345*Math.sin(_)*Math.sin(v),E=v+_+b;f=Math.min(f,w-.0575*Math.cos(E)-Math.max(-.167*Math.sin(E),.073*Math.sin(E)))}),this.stand={x:t,y:e,z:n,c:this.sit?.72:this.cr||0},this.g.position.set(t,e-f,n),this.g.rotation.y=i,this}reach(t,e,n=1){this.g.updateMatrixWorld(!0);let i=this.arm[t],r=this.up.worldToLocal(e.clone()).sub(i.a.position),o=.2416,a=.335,c=Ft(r.length(),.2,o+a-.004);r.setLength(c);let l=Math.acos(Ft((c*c-o*o-a*a)/(2*o*a),-1,1)),h=-o-a*Math.cos(l),d=-a*Math.sin(l),f=Math.asin(Ft(r.x/-h,-1,1)),g=(Math.atan2(r.z,r.y)-Math.atan2(d,h*Math.cos(f))-i.a.rotation.x)%6.2832;return g>Math.PI&&(g-=6.2832),g<-Math.PI&&(g+=6.2832),i.a.rotation.x+=g*n,i.a.rotation.z=B(i.a.rotation.z,f,n),i.b.rotation.x=B(i.b.rotation.x,l,n),this}hand(t,e){return this.g.updateMatrixWorld(!0),this.arm[t].e.localToWorld((e||T(0,0,0)).set(0,-.066,.026))}};function tc(s,t={}){let e=0,n=0;for(let v of s)e+=v.g.attributes.position.count,n+=v.g.index?v.g.index.count:v.g.attributes.position.count;let i=new Float32Array(e*3),r=new Float32Array(e*3),o=t.col&&new Float32Array(e*3),a=t.uni&&new Float32Array(e*2),c=t.bone&&new Uint8Array(e*4),l=t.uv&&new Float32Array(e*2),h=e>65535?new Uint32Array(n):new Uint16Array(n),d=new Yt,f=new jt,u=new H,g=0,y=0;for(let v of s){let x=v.g.attributes.position,_=v.g.attributes.normal,b=v.g.attributes.color,w=v.g.attributes.uv,E=v.m;E&&f.getNormalMatrix(E),d.set(v.c??"#fff");for(let S=0;S<x.count;S++){if(u.fromBufferAttribute(x,S),E&&u.applyMatrix4(E),u.toArray(i,(g+S)*3),u.fromBufferAttribute(_,S),E&&u.applyMatrix3(f).normalize(),u.toArray(r,(g+S)*3),o){let P=(g+S)*3;o[P]=d.r*(b?b.getX(S):1),o[P+1]=d.g*(b?b.getY(S):1),o[P+2]=d.b*(b?b.getZ(S):1)}a&&(a[(g+S)*2]=v.r??.6,a[(g+S)*2+1]=v.t??0),c&&(c[(g+S)*4]=v.b||0),l&&w&&(l[(g+S)*2]=w.getX(S),l[(g+S)*2+1]=w.getY(S))}let A=v.g.index,C=A?A.count:x.count,M=E&&E.determinant()<0;for(let S=0;S<C;S++){let P=M?S-S%3+[0,2,1][S%3]:S;h[y+S]=g+(A?A.getX(P):P)}g+=x.count,y+=C}let m=new Ee,p=(v,x,_,b)=>m.setAttribute(v,new Ge(x,_,b));if(p("position",i,3),p("normal",r,3),o&&p("color",o,3),a&&p("aM",a,2),l&&p("uv",l,2),c){p("skinIndex",c,4);let v=new Float32Array(e*4);for(let x=0;x<e;x++)v[x*4]=1;p("skinWeight",v,4)}return m.setIndex(new Ge(h,1)),m}var Ie=class s{constructor(){this.a=[]}add(t,e,n=0,i=0,r=0,o=0,a=0,c=0,l=1){return this.a.push({g:t,c:e,m:new Gt().compose(T(n,i,r),new se().setFromEuler(new Ve(a,o,c)),typeof l=="number"?T(l,l,l):T(...l)),x:n}),this}box(t,e,n,i,r,o,a,c=0){return this.add(s.cube||(s.cube=new re(1,1,1)),i,r,o+e/2,a,c,0,0,[t,e,n])}mesh(t){let e=new ht(tc(this.a,{col:1}),t);return e.castShadow=e.receiveShadow=!0,this.a=[],e}strips(t,e=13){let n=new Map,i=new Xt;for(let r of this.a){let o=Math.floor(r.x/e);n.has(o)||n.set(o,[]),n.get(o).push(r)}for(let r of n.values()){let o=new ht(tc(r,{col:1}),t);o.castShadow=o.receiveShadow=!0,o.userData.live=1,i.add(o)}return this.a=[],i}},wp={boat:1,cloth:1,iron:1,plain:1},Xv=(s,t)=>(s.uniM||(s.uniM={}))[t]||(s.uniM[t]=s.solid(new Ae({vertexColors:!0,side:t}),{key:"uni"+t,vh:`attribute vec2 aM;varying vec2 vM;
`,vb:"vec3 transformed=position;vM=aM;",fh:`varying vec2 vM;
`,col:"{vec4 a=texture2D(tR,vO.xz*.3+vO.y*.3);diffuseColor.rgb*=.95+.07*a.a;if(vM.x>.85)diffuseColor.rgb*=.84+.24*texture2D(tR,vO.xz*1.9+vO.y*1.4).a;}",rough:"roughnessFactor=vM.x*(.9+.25*texture2D(tR,vO.zy*.35+vO.x*.2).b);",nor:"metalnessFactor=max(vM.y,0.);if(vM.y<-.5){/* the sun comes through the canvas */vec3 cn=inverseTransformDirection(normal,viewMatrix);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.5,1.35,1.15)*smoothstep(.1,-.7,cn.y)*(.35+1.1*uS.y);}"}));function Mn(s,t){s.updateMatrixWorld(!0);let e=s.matrixWorld.clone().invert(),n=new Map,i=[];s.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||r.isSkinnedMesh||r.userData.live||Array.isArray(r.material))return;let o=r.material,a=t&&wp[o.userData.key],c=!!r.geometry.attributes.color,l=(a?"u"+o.side:o.uuid+c)+r.castShadow+r.receiveShadow;n.has(l)||n.set(l,[]),n.get(l).push(r)});for(let r of n.values()){let o=r[0].material,a=t&&wp[o.userData.key];if(r.length<2&&!a)continue;let c=o.userData.key==="rope",l=!!r[0].geometry.attributes.color,h=tc(r.map(f=>({g:f.geometry,m:e.clone().multiply(f.matrixWorld),c:a?f.material.color:void 0,r:f.material.roughness,t:f.material.metalness})),{col:a||l,uni:a,uv:c}),d=new ht(h,a?Xv(t,o.side):o);d.castShadow=r[0].castShadow,d.receiveShadow=r[0].receiveShadow;for(let f of r)f.parent.remove(f),f.geometry.dispose();i.push(d)}for(let r of i)s.add(r);return s}var qv=s=>s.solid(new Ae({vertexColors:!0,roughness:.92,side:ie}),{key:"wall",col:`{vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix);float side=1.-step(.7,abs(wn.y));vec2 q=side<.5?vW.xz:vec2(vW.x+vW.z,vW.y);vec4 r=texture2D(tR,q*.21),r2=texture2D(tR,q*1.3),dr=texture2D(tR,vec2(q.x*.19,q.y*.035));float pale=smoothstep(.5,.8,min(diffuseColor.r,diffuseColor.b));diffuseColor.rgb*=.82+.20*r.a+.10*r2.b;
  float st=side*pale;diffuseColor.rgb*=1.-st*.17*smoothstep(.45,.80,dr.a*.8+.22*r2.a);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.68,.60),st*smoothstep(1.1,.0,vW.y-1.15+r.b*.7));float bare=st*smoothstep(.75,.80,r.b*.72+r2.b*.24);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.37,.27)*(.6+.6*r2.a),bare*.85);}`,nor:"{vec2 r=texture2D(tR,vec2(vW.x+vW.z,vW.y)*.9).xy*2.-1.,r3=texture2D(tR,vec2(vW.x+vW.z,vW.y)*.21).xy*2.-1.;normal=normalize(normal+vec3(r*.16+r3*.10,0.));}"}),Sp=s=>s.solid(new Ae({vertexColors:!0,roughness:.85,side:ie}),{key:"tile",col:"vec3 tn=inverseTransformDirection(normalize(vNormal),viewMatrix);vec2 tq=abs(tn.x)>abs(tn.z)?vec2(vW.z,vW.y*2.6):vec2(vW.x,vW.y*2.6);tq*=vec2(4.4,1.9);tq.y+=0.;vec2 tf=fract(tq),ti=floor(tq);float th=fract(sin(dot(ti,vec2(12.98,78.23)))*43758.5),far=smoothstep(.2,.6,fwidth(tq.x));float arch=abs(sin(tq.x*3.14159));diffuseColor.rgb*=mix((.45+.65*pow(arch,.6))*(.62+.45*smoothstep(.0,.22,tf.y)),.86,far)*(.80+.36*th)*(.8+.35*texture2D(tR,vW.xz*.3).a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.38,.27),.28*smoothstep(.55,.8,texture2D(tR,vW.xz*.7).b));",nor:"{vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1),hh=(arch*.05-tf.y*.03)*(1.-far);vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(dt)*normal-gr*step(length(gr),abs(dt)*3.));}"}),Ku=s=>s.solid(new Ae({vertexColors:!0,roughness:.8,side:ie}),{key:"leaf",env:.8,vb:"vec3 transformed=position;vL=aL;{float sw=smoothstep(1.5,5.,position.y)*step(.5,aL.z);transformed.x+=sin(uT*1.3+position.x*.7+position.z*.9)*.045*sw+sin(uT*3.7+position.y*3.+position.z*4.)*.016*sw*(aL.x+aL.y);transformed.y+=sin(uT*2.9+position.x*5.)*.010*sw;}",vh:`uniform float uT;attribute vec3 aL;varying vec3 vL;
`,fh:`varying vec3 vL;
`,col:`float k0=0.;if(vL.z>.5){vec2 p=vL.xy*2.-1.;float a=0.;/* a few leaves around the middle, each a pointed oval */
  if(vL.z<1.5){vec2 q=vL.xy*3.2;vec2 id=floor(q);for(int i=0;i<2;i++){vec2 c=id+float(i)*vec2(.5);vec2 f=q-c-.5;float h=fract(sin(dot(c,vec2(12.9,78.2))+floor(vL.z*97.))*4375.5),an=h*6.28;f=mat2(cos(an),-sin(an),sin(an),cos(an))*f;float l=1.-smoothstep(.0,.10,abs(f.y)-.25*(1.-f.x*f.x*4.2));l*=step(abs(f.x),.49);if(l>a){a=l;k0=h*.6+.4*smoothstep(.0,.02,abs(f.y));}}a*=smoothstep(1.02,.86,length(p));}
  else{float r=length(p),an=atan(p.y,p.x);float n=abs(fract(an*4.6+sin(an*7.)*.35)-.5)*2.;a=smoothstep(.62,.40,n*r+.12)*smoothstep(1.,.88,r+.12*sin(an*9.));k0=.35+.6*(1.-n);}
  if(a<.5)discard;}
 float lit=.55+.75*k0;vec4 l1=texture2D(tR,vW.xz*.55+vW.y*.4);diffuseColor.rgb*=vL.z>.5?lit*(.72+.55*l1.a):(.5+.6*texture2D(tR,vec2(vW.x+vW.z,vW.y*.35)*2.).a);`,nor:"if(vL.z>.5&&!gl_FrontFacing)normal=-normal;",more:t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
if(vL.z>.5){/* the sun shines through thin leaves */vec3 sv=normalize((viewMatrix*vec4(uS,0.)).xyz);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.25,.35)*pow(max(dot(-normalize(vViewPosition),sv),0.),3.)*.9;}`)}}),Yv={toon:0},no=class s{constructor(t){this.R=t,this.P=[],this.N=[],this.C=[],this.L=[],this.I=[],this.J=[]}solid(t,e,n){let i=this.P.length/3,r=t.attributes.position,o=t.attributes.normal,a=new Yt(e),c=T(0,0,0),l=new jt().getNormalMatrix(n);for(let h=0;h<r.count;h++)c.fromBufferAttribute(r,h).applyMatrix4(n),this.P.push(c.x,c.y,c.z),c.fromBufferAttribute(o,h).applyMatrix3(l).normalize(),this.N.push(c.x,c.y,c.z),this.C.push(a.r,a.g,a.b),this.L.push(0,0,0);for(let h=0;h<t.index.count;h++)this.J.push(i+t.index.getX(h))}trunk(t,e,n,i,r,o,a,c="#6B543C"){return this.solid(new oe(i,r,o,7,1,!0),c,new Gt().compose(T(t,e+o/2,n),new se().setFromEuler(new Ve(0,0,a)),T(1,1,1))),this}blob(t,e,n,i,r,{flat:o=.8,n:a=26,size:c=.62,kind:l=1,mid:h}={}){if(Yv.toon){let y=new Yt(r).multiplyScalar(2.1);return this.solid(s.ball||(s.ball=new ce(1,20,14)),y,new Gt().compose(T(t,e,n),new se,T(i*1.02,i*o*1.05,i*1.02))),this}let d=this.R,f=new Yt(r),u=f.clone().multiplyScalar(.42);this.solid(s.core||(s.core=new ce(1,7,5)),u,new Gt().compose(T(t,e,n),new se,T(i*.8,i*o*.78,i*.8)));let g=h||[t,e-i*.35,n];for(let y=0;y<a;y++){let m=1-(y+.5)/a*1.72,p=y*2.39996+d()*.5,v=Math.sqrt(1-m*m),x=Math.cos(p)*v,_=Math.sin(p)*v,b=i*(.8+d()*.24),w=t+x*b,E=e+m*b*o,A=n+_*b,C=i*c*(.8+d()*.5),M=T(x+d()*.9-.45,m+d()*.9-.45,_+d()*.9-.45).normalize(),S=T(-M.z,d()*.6-.3,M.x).normalize(),P=M.clone().cross(S),U=T(w-g[0],(E-g[1])*1.15,A-g[2]).normalize(),I=this.P.length/3,z=.62+.38*Math.max(0,Math.min(1,(m+.9)/1.5)),L=.86+d()*.28;for(let[k,G]of[[0,0],[1,0],[1,1],[0,1]]){let V=(k-.5)*C,$=(G-.5)*C;this.P.push(w+S.x*V+P.x*$,E+S.y*V+P.y*$,A+S.z*V+P.z*$),this.N.push(U.x,U.y,U.z),this.C.push(f.r*z*L,f.g*z*L,f.b*z*L),this.L.push(k,G,l+d()*.3)}this.I.push(I,I+1,I+2,I,I+2,I+3)}return this}mesh(t){let e=new Ee,n=(r,o,a)=>e.setAttribute(r,new Jt(o,a));n("position",this.P,3),n("normal",this.N,3),n("color",this.C,3),n("aL",this.L,3);let i=new Xt;return[this.J,this.I].forEach((r,o)=>{let a=new Ee;for(let l in e.attributes)a.setAttribute(l,e.attributes[l]);a.setIndex(r);let c=new ht(a,t);c.receiveShadow=!0,c.castShadow=!o,c.userData.live=1,i.add(c)}),i}},Zv=s=>s.solid(new Ae({color:"#B9AE98",roughness:.95}),{key:"stone",env:.8,col:"vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix);vec2 q=wn.y>.6?vW.xz*vec2(.95,1.35)+(texture2D(tR,vW.xz*.05).xy-.5)*.10:vec2(abs(wn.x)>.6?vW.z:vW.x,vW.y)*vec2(.80,1.6);float rw=floor(q.y);q.x+=mod(rw,2.)*.5+sin(rw*7.)*.12;vec2 f=fract(q),id=floor(q);float jt=min(min(f.x,1.-f.x)*1.6,min(f.y,1.-f.y)*1.2);float gp=smoothstep(.012,.05,jt);float h1=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5);vec4 r1=texture2D(tR,vW.xz*.33+vW.y*.4),r2=texture2D(tR,vW.xz*1.7+vW.y*1.3);vec4 r3=texture2D(tR,vW.xz*5.3+vW.y*3.),r4=texture2D(tR,vW.xz*.045);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.315,.22),.35*smoothstep(.4,.9,fract(h1*7.3)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.32,.33),.25*step(.72,fract(h1*3.7)));diffuseColor.rgb*=(.74+.40*h1)*(.62+.34*r1.a+.24*r2.b+.22*r3.a)*mix(.38,1.,gp);diffuseColor.rgb*=1.-.38*smoothstep(.55,.72,r4.a*.7+r1.b*.35)*step(.6,wn.y);float edgeW=smoothstep(.75,.6,jt*14.)*r3.a;float wl=smoothstep(.55,.05,vW.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.095,.045)*(.6+r2.a),wl*.85*(1.-step(.6,wn.y)));",nor:"{vec2 hb=(r2.xy*2.-1.)*.24+(r3.xy*2.-1.)*.30+(r1.xy*2.-1.)*.16;vec3 nw=inverseTransformDirection(normal,viewMatrix);nw.xz+=hb*step(.6,nw.y);nw.y+=hb.x*(1.-step(.6,nw.y));/* each stone lies a little differently */nw.xz+=(vec2(h1,fract(h1*17.))-.5)*.07;vec2 bv=(f-.5)*2.;bv=sign(bv)*smoothstep(.86,1.,abs(bv))*.35;nw.xz+=bv*step(.6,nw.y);normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}",rough:"roughnessFactor=mix(roughnessFactor*(.72+.35*r2.a),.35,wl*.7);"});function na(s,t={}){let e={props:!t.low,film:!t.low,...t},n=new Xt,i=Jn(29),r=Zv(s),o=qv(s),a=1.15;if(!e.mini){let _=new ht(new re(120,8,11),r);_.position.set(0,a-4,5.5),_.receiveShadow=_.castShadow=!0,n.add(_);let b=new ht(new re(120,.16,.55),r);b.position.set(0,a+.04,.27),b.receiveShadow=b.castShadow=!0,n.add(b);let w=new ht(new re(160,8,60),s.solid(At("#B9A67E",{roughness:1}),{key:"land",col:"diffuseColor.rgb*=.75+.4*texture2D(tR,vW.xz*.08).a;"}));w.position.set(0,a-3.95,41),w.receiveShadow=!0,n.add(w)}let c=s.solid(At("#2B3338",{roughness:.5,metalness:.8}),{key:"iron"}),l=_=>{let b=new ht(new yr([[0,0],[.17,0],[.15,.05],[.105,.12],[.1,.3],[.17,.36],[.18,.43],[.12,.48],[0,.49]].map(w=>new bt(...w)),18),c);return b.position.set(_,a+.1,.62),b.castShadow=b.receiveShadow=!0,n.add(b),T(_,a+.38,.62)};n.userData.post=e.posts||e.mini?{}:{s:l(3.1),p:l(-3.1)},n.userData.ring=_=>{let b=new ht(new Pe(.1,.018,8,20),c);b.rotation.x=Math.PI/2-.25,b.position.set(_,a+.15,.5),b.castShadow=!0,n.add(b)},n.userData.mk=l;for(let _ of e.mini?[]:e.posts||[-14.5,-9.4,9.4,14.5,20])l(_);let h=new Ie,d=new Ie,f=new Ie,u=["#F4EFE4","#F6E7C8","#F1D9BE","#EFE9DD","#F3E2D6","#E9EFF0"],g=["#2C6E9B","#2F7F78","#3F6FA8","#7A4B35"],y="#B8623D",m=(_,b,w,E,A,C,M,S)=>{if(h.box(w,A,E,C,_,a,b),S)h.box(w+.2,.28,E+.2,"#FFFFFF",_,a+A,b);else{let I=[],z=w/2+.35,L=E/2+.35,k=1.25;I.push([-z,0,-L],[z,0,-L],[-z*.72,k,0],[z,0,-L],[z*.72,k,0],[-z*.72,k,0],[z,0,L],[-z,0,L],[z*.72,k,0],[-z,0,L],[-z*.72,k,0],[z*.72,k,0],[-z,0,L],[-z,0,-L],[-z*.72,k,0],[z,0,-L],[z,0,L],[z*.72,k,0]);let G=We(I.flat(),null);d.add(G,y,_,a+A,b),h.box(w+.5,.14,E+.5,"#E9DFCB",_,a+A-.1,b)}let P=b-E/2,U=Math.max(2,Math.round(w/2.3));for(let I=0;I<Math.floor(A/2.8);I++)for(let z=0;z<U;z++){let L=_-w/2+w*(z+.5)/U,k=a+I*2.8;if(I===0&&z===U>>1){h.box(1,2.15,.1,M,L,k,P-.02),h.box(1.25,.14,.18,"#fff",L,k+2.15,P-.04);continue}f.box(.8,1.18,.02,"#22343D",L,k+.96,P-.012);for(let V of[-1,1])h.box(.09,1.36,.12,"#FBF8F1",L+V*.44,k+.9,P-.04);h.box(.97,.1,.12,"#FBF8F1",L,k+2.16,P-.04),h.box(1.1,.09,.24,"#E9E2D2",L,k+.83,P-.08),h.box(.045,1.18,.05,M,L,k+.96,P-.03),h.box(.8,.045,.05,M,L,k+1.66,P-.03);let G=i()<.35?.55:0;for(let V of[-1,1]){let $=L+V*(.7-G*.14),tt=P-.06-G*.2,ut=V*G*1.5;if(h.box(.42,1.24,.035,M,$,k+.93,tt,ut),I<2)for(let J=0;J<7;J++)h.box(.34,.05,.055,M,$,k+1.02+J*.16,tt,ut)}if(I&&i()<.45){h.box(1.9,.1,.75,"#EDE6D6",L,k+.68,P-.38);for(let V=-4;V<=4;V++)h.box(.03,.7,.03,"#39474C",L+V*.22,k+.75,P-.72);if(h.box(1.9,.04,.04,"#39474C",L,k+1.45,P-.72),i()<.7)for(let V=0;V<3;V++)h.add(new Hi(.17,1),i()<.6?"#C2386B":"#4E7A36",L-.6+V*.55,k+.95,P-.68)}}};if(e.mini)return e.mini({G:n,R:i,P:h,PT:d,PG:f,house:m,stone:r,wall:o,iron:c,Y:a,post:l,TILE:Sp,Crown:no,Pile:Ie}),s.scene.add(Mn(n,s)),n;let p=e.film?-66:-34;for(;p<(e.film?66:36);){let _=5+i()*3.2,b=i()<.35?3.4:i()<.8?6.1:8.8;m(p+_/2,14.5+i()*1.2+4,_,8,b,u[Math.floor(i()*u.length)],g[Math.floor(i()*g.length)],i()<.45),p+=_+(i()<.25?1.6:.12)}for(let _=0;_<(e.film?26:16);_++){let b=5+i()*3;m(-40-(e.film?28:0)+_*5.4+i()*2,30+i()*5,b,7,6+i()*4,u[Math.floor(i()*u.length)],g[Math.floor(i()*g.length)],i()<.5)}{let _=[13.5,33];h.box(6,6.4,8,"#FBF8F1",_[0],a+3.2,_[1]),h.add(new oe(2.1,2.1,1.6,24),"#FBF8F1",_[0],a+10.3,_[1]),h.add(new ce(2.25,28,14,0,6.2832,0,1.5708),"#2F6FB0",_[0],a+11.1,_[1]),h.box(.12,1.1,.12,"#fff",_[0],a+13.3,_[1]),h.box(.6,.12,.12,"#fff",_[0],a+13.9,_[1])}for(let _=0;_<4;_++){let b=-15.5+_*2.5,w=10.4+_%2*.9;h.add(new oe(.45,.45,.05,18),"#F7F4EA",b,a+.76,w),h.add(new oe(.04,.05,.75,8),"#39474C",b,a+.38,w);for(let E of[-1,1]){h.box(.42,.05,.42,"#2C6E9B",b+E*.78,a+.45,w),h.box(.05,.5,.42,"#2C6E9B",b+E*.98,a+.46,w);for(let A of[-.17,.17])for(let C of[-.17,.17])h.box(.035,.45,.035,"#2C6E9B",b+E*.78+A,a,w+C)}}for(let _=0;_<8;_++)h.box(1.25,.06,3.4,_%2?"#F7F4EA":"#3F7FB5",-16.5+_*1.25,a+3,12.2);for(let _ of[-16.9,-7.5])h.box(.09,3,.09,"#E9E3D2",_,a,10.6);for(let _ of[-26,-12.4,12.9,26])h.add(new oe(.05,.08,3.8,10),"#2F3B40",_,a+1.9,9.3),h.add(new ce(.2,14,10),"#FFF6DC",_,a+3.95,9.3),h.add(new oe(.26,.12,.12,12),"#2F3B40",_,a+4.16,9.3);n.add(h.strips(o),d.strips(Sp(s)));{let _=s.solid(new Ae({vertexColors:!0,roughness:.06,metalness:.35}),{key:"glass",env:1.5,col:"{float c=texture2D(tR,vec2(vW.x,vW.y)*.16).a;diffuseColor.rgb*=.5+1.1*c;}",nor:"{vec2 r=texture2D(tR,vec2(vW.x,vW.y)*.5).xy*2.-1.;normal=normalize(normal+vec3(r*.035,0.));}"});{let b=f.strips(_,26);b.traverse(w=>{w.castShadow=!1}),n.add(b)}}let v=Ku(s),x=(_,b,w,E)=>{let A=new no(i);A.trunk(_,a,b,.075*w,.15*w,2.3*w,(i()-.5)*.12,"#7A6550");for(let C=0;C<8;C++){let M=C*2.4,S=C?.66*w*(.7+i()*.5):0;A.blob(_+Math.cos(M)*S,a+2.55*w+C%3*.3*w,b+Math.sin(M)*S,(.8-.04*C)*w,E,{n:30,mid:[_,a+2.2*w,b]})}n.add(A.mesh(v))};x(-22.5,9.6,1.3,"#667F3C"),x(9.6,13,1.35,"#708A42"),x(22.5,9.6,1.4,"#5D7836"),x(1.4,13.2,1.2,"#69853D");{let _=new Ie;for(let b=0;b<14;b++){let w=-46+b*7+i()*4,E=5+i()*3.5,A=new $r(.85,E,9,5),C=A.attributes.position;for(let M=0;M<C.count;M++){let S=1+.22*Math.sin(M*7.3+b);C.setX(M,C.getX(M)*S),C.setZ(M,C.getZ(M)*S)}A.computeVertexNormals(),_.add(A,"#33502F",w,a+4+E/2+i()*2,40+i()*8)}n.add(_.mesh(s.solid(new Ae({vertexColors:!0,roughness:.95}),{key:"far",col:"diffuseColor.rgb*=.5+.9*texture2D(tR,vec2(vW.x+vW.z,vW.y)*.5).b;"})))}{let w=[],E=[];for(let M=0;M<=14;M++)for(let S=0;S<=70;S++){let P=S/70,U=M/14,I=B(-230,230,P),z=B(46,170,U),L=(Math.sin(I*.021+1)*13+Math.sin(I*.047+2.1)*6+Math.sin(I*.11+U*4)*2.2+31)*Math.pow(U,.75)*(1-.25*U);if(w.push(I,L+a-1.5,z),S&&M){let k=M*71+S;E.push(k,k-70-2,k-1,k,k-70-1,k-70-2)}}let A=We(w,E),C=new ht(A,s.solid(At("#8A8A5C",{roughness:1,side:ie}),{key:"hill",col:"{vec4 a=texture2D(tR,vW.xz*.012),b=texture2D(tR,vW.xz*.075+vW.y*.05);diffuseColor.rgb=mix(vec3(.40,.35,.22),vec3(.125,.185,.075),smoothstep(.30,.62,b.a*.75+a.b*.45));diffuseColor.rgb*=.75+.5*b.b;}"}));C.receiveShadow=!1,n.add(C)}if(e.props&&$v(s,n,h,o,v,i,a),e.film){let _=Jn(41),b=(S,P)=>(Math.sin(S*.021+1)*13+Math.sin(S*.047+2.1)*6+Math.sin(S*.11+P*4)*2.2+31)*Math.pow(P,.75)*(1-.25*P)+a-1.5,w=new Ie,E=new Ie,A=["#4E5F33","#5D6C3A","#3E5230","#6E7646","#56683A"],C=[0,1,2].map(S=>{let P=new Hi(1,1),U=P.attributes.position;for(let I=0;I<U.count;I++){let z=U.getX(I),L=U.getY(I),k=U.getZ(I),G=.72+.34*Math.sin(z*4.1+S*2)*Math.cos(k*3.7+S)+.22*Math.sin(L*6.3+z*5+S*4);U.setXYZ(I,z*G,L*G,k*G)}return P.computeVertexNormals(),P});for(let S=0;S<900;S++){let P=(_()*2-1)*215,U=.1+Math.pow(_(),.8)*.86,I=_(),z=.8+I*I*2.2;Math.sin(P*.09+U*9)+Math.sin(P*.031-U*17)<-.75+_()*.6||w.add(C[S%3],A[S%5],P,b(P,U)+z*.12,46+124*U,_()*6,0,0,[z*1.25,z*(.6+_()*.45),z])}for(let S=0;S<34;S++){let P=(_()*2-1)*120,U=.14+_()*.42,I=b(P,U)-.8,z=46+124*U,L=5+_()*4,k=3.6+_()*2.6;E.box(L,k,6,u[S%6],P,I,z),E.box(L+.5,.5,6.5,S%3?"#B8623D":"#FFFFFF",P,I+k,z);for(let G=0;G<3;G++)E.box(.8,1.2,.1,"#2C4654",P-L*.3+G*L*.3,I+k*.5,z-3.02)}let M=[w.mesh(s.solid(new Ae({vertexColors:!0,roughness:1}),{key:"far2",env:.7,col:"diffuseColor.rgb*=.55+.8*texture2D(tR,vW.xz*.3+vW.y*.4).a;"})),E.mesh(o)];for(let S of M)S.castShadow=!1;n.add(...M)}return s.scene.add(Mn(n,s)),n}function $v(s,t,e,n,i,r,o){let a=new Ie,c=(h,d,f,u)=>{a.add(new oe(.26*f,.19*f,.42*f,16),"#B5673F",h,o+.21*f,d),a.add(new oe(.29*f,.29*f,.06*f,16),"#C27449",h,o+.42*f,d);let g=new no(r);for(let y=0;y<5;y++){let m=y*1.7;g.blob(h+Math.cos(m)*.15*f,o+(.6+y*.05)*f,d+Math.sin(m)*.15*f,.2*f,"#5F7F39",{n:22,size:1}),g.blob(h+Math.cos(m+.8)*.19*f,o+(.68+y*.05)*f,d+Math.sin(m+.8)*.19*f,.13*f,u,{n:16,size:1.05})}t.add(g.mesh(i))};c(4,4.6,1.15,"#C2386B"),c(3.1,5.1,.95,"#D9507E"),c(9.9,6.3,1.1,"#C2386B"),c(-5.6,6.2,1.1,"#C2386B"),c(-3.2,6.6,1,"#E9E3D2");let l=(h,d)=>{a.box(.34,1.05,.26,"#F1EEE5",h,o,d),a.box(.36,.1,.28,"#2F6FB0",h,o+1.05,d),a.box(.24,.26,.02,"#2B3A44",h,o+.62,d-.14);for(let f of[-.06,.06])a.add(new oe(.035,.035,.05,12),"#2F6FB0",h+f,o+.42,d-.15,0,1.57);a.add(new Pe(.13,.022,8,24),"#2C6E9B",h+.2,o+.45,d,1.57)};l(4.4,5.9),l(-5.6,3.4);for(let h=0;h<6;h++)a.add(new Pe(.3-.035*h,.022,8,40),"#E9E1CC",6.5,o+.025+.004*h,2.5,0,1.5708);for(let h=0;h<3;h++)a.add(new Pe(.27-.05*h,.022,8,40),"#E3D9C0",6.5,o+.065,2.5,0,1.5708);{let h="#D9A05B",u=(g,y,m,p,v,x,_=0,b=0)=>a.add(new ce(1,18,14),h,5.2+g,o+y,2.5+m,0,_,b,[p,v,x]);u(0,.13,0,.085,.12,.12,.35),u(0,.2,-.05,.066,.1,.065),u(0,.315,-.085,.058,.052,.056);for(let g of[-1,1])a.add(new $r(.02,.045,8),h,5.2+g*.034,o+.372,2.5-.08),u(g*.034,.05,-.12,.02,.055,.022),u(g*.06,.05,.02,.045,.05,.075);a.add(new Pe(.12,.017,8,20,2.6),h,5.2+.02,o+.02,2.5+.06,0,1.5708,.4)}t.add(a.mesh(n));{let f=[],u=[];for(let y=0;y<=6;y++)for(let m=0;m<=160;m++){let p=m/160*2-1,v=y/6,x=p*430,_=Math.max(0,11+Math.sin(x*.013+2.6)*13+Math.sin(x*.031+4)*8+Math.sin(x*.083)*3.4+Math.sin(x*.21)*1.6+Math.sin(x*.47)*.7);if(f.push(x,_*v-1,-330-Math.abs(p)*20-v*60),m&&y){let b=y*161+m;u.push(b,b-1,b-160-2,b,b-160-2,b-160-1)}}let g=new ht(We(f,u),s.solid(At("#7F8A74",{roughness:1,side:ie}),{key:"isle",col:"diffuseColor.rgb*=.7+.6*texture2D(tR,vW.xy*.03).b;"}));g.castShadow=!1,t.add(g)}}function Ep(s,t={}){let e=new Xt,n=t.L||11.5,i=t.B||3.7,r=t.hull||"#F3F1EA",o=26,a=[],c=x=>1.35-.38*Math.sin(Math.PI*Ft(x*1.05))+.18*(1-x);for(let x=0;x<=o;x++){let _=x/o,b=B(-n/2,n/2,_),w=i/2*Math.pow(Ft(_/.55),.72)*(1-.2*D(.62,1,_))+.02,E=.55*Math.pow(Math.sin(Math.PI*Ft(_*.9+.06)),.6),A=c(_),C=[-E,-E*.7,-E*.3,.06,.066,.16,.166,A*.55,A*.8,A*.803,A*.93,A*.933,A],M=[],S=C.map(P=>[w*(P<0?Math.pow(Ft(1+P/E),.55)*.86:B(.86,1,D(0,.9,P))),P]);for(let[P,U]of[...S].reverse())M.push([-P,U,b-(1-_)*(1-_)*.55*(U>0?U:0)]);for(let[P,U]of S.slice(1))M.push([P,U,b-(1-_)*(1-_)*.55*(U>0?U:0)]);a.push([M,A])}let l=a[0][0].length,h=s.solid(new Ae({vertexColors:!0,roughness:.22,side:ie}),{key:"boat"});e.add(new ht(Mr(a.map(x=>x[0]),(x,_)=>{let b=c(_),w=x[1]/b;return x[1]<.063?"#7C2F28":x[1]<.163?"#F7F5EE":w>.8015&&w<.9315?t.band||"#24507A":r}),h));let d=s.solid(At("#C9A877",{roughness:.75,side:ie}),{key:"teak",col:"{float s=smoothstep(.06,.0,abs(fract(vO.x*9.)-.5)-.44);diffuseColor.rgb*=mix(1.,.45,1.-s)*(.85+.3*texture2D(tR,vO.xz*vec2(3.,.4)).a);}"}),f=s.solid(At("#EFEDE6",{roughness:.25}),{key:"boat"}),u=s.solid(At("#0B1A22",{roughness:.05,metalness:.2}),{key:"boat"}),g=s.solid(At("#DDE2E5",{roughness:.18,metalness:1}),{key:"boat"}),y=s.solid(At(t.sail||"#24507A",{roughness:.95}),{key:"cloth"});e.add(new ht(Mr(a.map(([x])=>[x[0],[x[0][0]*.5,x[0][1]+.04,x[0][2]],[x[l-1][0]*.5,x[l-1][1]+.04,x[l-1][2]],x[l-1]])),d));let m=a[o][0];e.add(new ht(Mr([m,m.map(x=>[0,x[1],x[2]+.02])]),(()=>{let x=f.clone();return x.side=ie,s.solid(x,{key:"boat"}),x})())),e.add(rn(i*.29,-n*.26,n*.12,1.02,1.42,.5,f,.25)),e.add(rn(i*.275,-n*.23,n*.09,1.14,1.3,.45,u,.22,.03));for(let x of[-1,1])e.add(rn(.16,n*.13,n*.42,1.05,1.42,.12,f)),e.children.at(-1).position.x=x*i*.3;let p=t.mast||15,v=-n*.09;e.add(Ht(T(0,1.3,v),T(0,p,v),.085,g,10)),e.add(Ht(T(0,2.35,v),T(0,2.25,n*.33),.07,g,8)),e.add(fi([T(0,2.52,v+.15),T(0,2.58,n*.1),T(0,2.44,n*.32)],.17,y,14,8)),e.add(Ht(T(0,1.35,-n/2+.25),T(0,p*.93,v-.05),.045,s.solid(At("#F0ECDF",{roughness:.9}),{key:"cloth"}),7)),e.add(Ht(T(0,1.1,n/2-.05),T(0,p,v),.011,g,4));for(let x of[-1,1])e.add(Ht(T(x*i*.46,1.2,v+.1),T(0,p*.97,v),.011,g,4)),e.add(Ht(T(0,p*.62,v),T(x*.8,p*.6,v+.1),.03,g,6));for(let x of[-1,1]){let _=[.08,.26,.44,.62,.8,.95].map(b=>T(x*(i/2*Math.pow(Ft(b/.55),.72)*(1-.2*D(.62,1,b))-.05),c(b),B(-n/2,n/2,b)-(1-b)*(1-b)*.5));for(let b of _)e.add(Ht(b,b.clone().setY(b.y+.62),.013,g,5));for(let b of[.32,.61])e.add(fi(_.map(w=>w.clone().setY(w.y+b)),.009,g,20,4))}if(t.bimini!==0){for(let x of[-1,1])for(let _ of[n*.18,n*.36])e.add(Ht(T(x*i*.33,1.35,_),T(x*i*.31,3.05,_),.02,g,6));e.add(rn(i*.36,n*.16,n*.39,3.03,3.1,.3,y,0,.03))}return e.traverse(x=>{x.isMesh&&(x.castShadow=x.receiveShadow=!0)}),Mn(e,s)}function ec(s,t){let e=new Xt,n=new ht(new yr([[0,-.36],[.06,-.355],[.1,-.33],[.125,-.26],[.13,-.1],[.13,.1],[.125,.26],[.1,.33],[.05,.36],[.035,.41],[0,.415]].map(i=>new bt(...i)),18),t);return e.add(n),e.traverse(i=>{i.castShadow=i.receiveShadow=!0}),e}var Ue=class{constructor(t,e=.028,n="#F2EFE4",i=36){this.n=i,this.uR={value:e},this.r=e,this.k=9;let r=this.g=new Ee,o=(i+1)*(this.k+1);r.setAttribute("position",new Jt(new Float32Array(o*3),3)),r.setAttribute("normal",new Jt(new Float32Array(o*3),3)),r.setAttribute("uv",new Jt(new Float32Array(o*2),2));let a=[];for(let c=1;c<=i;c++)for(let l=1;l<=this.k;l++){let h=c*(this.k+1)+l;a.push(h,h-1,h-this.k-2,h,h-this.k-2,h-this.k-1)}r.setIndex(a),this.e=new ht(r,t.solid(new Ae({color:n,roughness:.85}),{key:"rope",env:.62,vh:`varying vec2 vU;
uniform float uR;
`,vb:"vec3 transformed=position;vU=uv;{/* never thinner than a dot of the screen, or it breaks into dashes */float dz=length((modelViewMatrix*vec4(position,1.)).xyz);transformed+=normal*max(0.,dz*.0010-uR);}",u:{uR:this.uR},fh:`varying vec2 vU;
uniform float uR;
`,col:"float ph=(vU.x*10./(uR*7.)+vU.y)*3.,sh=abs(sin(ph*3.14159)),far=smoothstep(.25,.7,fwidth(ph));diffuseColor.rgb*=mix(.34+.74*pow(sh,.55),.90,far)*(.86+.22*texture2D(tR,vec2(vU.x*60.,vU.y*2.)).a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.14,.36),(1.-far)*.8*step(.5,fract(ph/3.+.02)*3.-2.2)*step(.35,fract(ph*2.)));",nor:"{vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1),hh=pow(sh,.6)*uR*.55*(1.-far);vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(dt)*normal-gr);}"})),this.e.castShadow=this.e.receiveShadow=!0,this.e.frustumCulled=!1,t.scene.add(this.e)}set(t){this.uR.value=this.r;let{n:e,k:n,r:i,g:r}=this,o=r.attributes.position,a=r.attributes.normal,c=r.attributes.uv,l=[],h=T(0,0,0);for(let u=0;u<=e;u++)l.push(t(u/e));let d=0,f=T(0,1,0);for(let u=0;u<=e;u++){let g=l[Math.min(e,u+1)].clone().sub(l[Math.max(0,u-1)]);g.lengthSq()<1e-9&&g.set(0,-1,0),g.normalize();let y=Math.abs(g.y)>.96?T(1,0,0):f,m=y.clone().cross(g).normalize(),p=g.clone().cross(m);u&&(d+=l[u].distanceTo(l[u-1]));for(let v=0;v<=n;v++){let x=v/n*6.2832,_=Math.cos(x),b=Math.sin(x);h.copy(m).multiplyScalar(_).addScaledVector(p,b);let w=u*(n+1)+v;a.setXYZ(w,h.x,h.y,h.z),o.setXYZ(w,l[u].x+h.x*i,l[u].y+h.y*i,l[u].z+h.z*i),c.setXY(w,d*.1,v/n)}}o.needsUpdate=a.needsUpdate=c.needsUpdate=!0,this.e.visible=!0}},Je=(s,t,e=.4)=>n=>T(B(s.x,t.x,n),B(s.y,t.y,n)-e*4*n*(1-n),B(s.z,t.z,n)),Ci=class{constructor(t,e,n=.026){let i=this.g=new Xt,r=new Os([...Array(25)].map((a,c)=>{let l=c/24*6.2832*2;return T(Math.sin(l)*.085,.075+Math.sin(l*.5)*.018+c*.0012,Math.cos(l*.5)*.17)}),!1),o=new ht(new _r(r,70,n,8),e);o.castShadow=!0,i.add(o),i.visible=!1,t.scene.add(i)}at(t,e,n){this.g.visible=n,this.g.position.copy(t),this.g.rotation.y=e}},ea=class{constructor(t,e="#E23B2E",n=.95,i=.55){let o=this.g=new $n(n,i,14,4);o.translate(n/2,0,0);let a=o.attributes.position;for(let c=0;c<a.count;c++)a.setY(c,a.getY(c)*(1-a.getX(c)/n*.94));this.b=a.array.slice(),this.l=n,this.e=new ht(o,t.solid(At(e,{roughness:.8,side:ie}),{key:"cloth"})),this.e.castShadow=!0}set(t,e,n=1){let i=this.g.attributes.position,r=this.b;for(let o=0;o<i.count;o++){let a=r[o*3],c=a/this.l,l=Math.sin(c*7.5-e*9)*.12*c*n+Math.sin(c*13-e*13)*.035*c;i.setXYZ(o,a*(1-.05*c),r[o*3+1]-c*c*.16*(1.2-n),l)}i.needsUpdate=!0,this.g.computeVertexNormals(),this.e.rotation.y=-t}};var Ap=(s,t=12,e)=>{let n=[],i=[],r=[];return s.forEach(([o,a,c,l=0],h)=>{for(let d=0;d<=t;d++){let f=d/t*6.2832,u=Math.cos(f),g=Math.sin(f);if(n.push(o,l+u*a,g*c),r.push(...e(h/(s.length-1),u)),h&&d){let y=h*(t+1)+d;i.push(y,y-t-2,y-1,y,y-t-1,y-t-2)}}}),{P:n,I:i,C:r}},nc=(s,t,...e)=>{let n=s.P.length/3;for(let i of e)s.P.push(...i),s.C.push(...t);for(let i=1;i<e.length-1;i++)s.I.push(n,n+i,n+i+1)},Sr=class{constructor(t,e=42,n=[0,-2,0],i=[3,.6,2],r=3){let o=Jn(r*97+5),a=Ap([...Array(13)].map((c,l)=>{let h=l/12,d=h<.8?Math.pow(Math.sin(Math.PI*Math.pow(h/.8,.62)),.75)*.06+.004:.012;return[.19-h*.36,d*1.25,d*.46]}),8,(c,l)=>{let h=l*.5+.5;return[B(.92,.24,h*h),B(.95,.34,h*h),B(.94,.38,h*h)]});nc(a,[.3,.36,.38],[-.15,0,0],[-.255,.085,0],[-.222,0,0],[-.255,-.085,0]),nc(a,[.3,.36,.38],[.075,.062,0],[.01,.094,0],[-.085,.062,0],[-.09,.04,0]),this.e=new He(We(a.P,a.I,a.C),t.solid(new Ae({vertexColors:!0,roughness:.26,metalness:.4,side:ie}),{key:"sch",vb:"vec3 transformed=position;{float b=.19-position.x;transformed.z+=sin(uT*9.+instanceMatrix[3].x*3.+instanceMatrix[3].z*2.-b*13.)*b*b*.42;}",vh:`uniform float uT;
`}),e),this.e.frustumCulled=!1,this.e.castShadow=!0,t.scene.add(this.e),this.at=n,this.r=i,this.q=[...Array(e)].map(()=>[o()*2-1,o()*2-1,o()*2-1,.8+o()*.8]),this.M=new Gt,this.Q=new se}set(t,e=this.at){let n=t*.23,[i,r,o]=e,a=this.r[0],c=this.r[2];this.q.forEach(([l,h,d,f],u)=>{let g=n+l*.35,y=i+Math.cos(g)*a*(1+d*.22),m=o+Math.sin(g)*c*(1+d*.22),p=Math.atan2(-Math.cos(g)*c,-Math.sin(g)*a);this.Q.setFromEuler(new Ve(0,p+Math.sin(t*2+u)*.12,0)),this.M.compose(T(y,r+h*this.r[1]+Math.sin(t*.8+u)*.05,m),this.Q,T(f,f,f)),this.e.setMatrixAt(u,this.M)}),this.e.instanceMatrix.needsUpdate=!0}},ia=class{constructor(t,e=5,n=[0,18,-14],i=11){this.c=n,this.r=i;let r=t.solid(At("#F4F6F5",{roughness:.8}),{key:"cloth"}),o=t.solid(new Ae({vertexColors:!0,roughness:.8,side:ie}),{key:"plain"}),a=t.solid(At("#E8A32B",{roughness:.6}),{key:"cloth"});this.a=[...Array(e)].map((c,l)=>{let h=new Xt,d=new ht(new ce(1,14,10),r);d.scale.set(.24,.075,.08);let f=new ht(new ce(.058,12,10),r);f.position.set(.25,.035,0);let u=new ht(new ce(1,8,6),a);u.scale.set(.045,.014,.014),u.position.set(.32,.025,0);let g=new ht(We([-.2,0,-.03,-.2,0,.03,-.36,.005,.07,-.36,.005,-.07],[0,2,1,0,3,2]),r);h.add(d,f,u,g);let y=[1,-1].map(m=>{let p=new Xt,v=[],x=[],_=[];return[[0,.11,-.1,0],[.22,.12,-.09,.05],[.4,.09,-.1,.06],[.58,.02,-.1,.03],[.7,-.07,-.1,0]].forEach(([b,w,E,A],C)=>{for(let M of[w,E]){v.push(M,A,b*m);let S=C>3?.1:C>2?.45:.78;_.push(S,S,S*1.03)}if(C){let M=C*2;x.push(M,M-2,M-1,M,M-1,M+1)}}),p.add(new ht(We(v,x,_),o)),p.position.y=.03,h.add(p),p});return h.traverse(m=>{m.castShadow=!0}),h.userData.W=y,t.scene.add(h),h})}set(t){this.a.forEach((e,n)=>{let i=t*(.26+n*.013)+n*1.9,r=this.r*(1+.35*Math.sin(n*2.1)),[o,a,c]=this.c;e.position.set(o+Math.cos(i)*r,a+n*1.1+Math.sin(t*.5+n)*.7,c+Math.sin(i)*r*.8),e.rotation.set(0,-i-Math.PI/2,0);let l=D(.1,.6,Math.sin(t*.7+n*2)),h=.1+Math.sin(t*9+n)*.55*l;e.userData.W[0].rotation.x=-h,e.userData.W[1].rotation.x=h,e.rotation.x=.3})}},ic=class{constructor(t){let e=[[1.18,.012,.012,-.06],[1.14,.03,.032,-.058],[1.02,.038,.045,-.05],[.96,.055,.062,-.035],[.9,.115,.11,.01],[.8,.15,.145,.03],[.62,.19,.18,.03],[.38,.225,.205,.02],[.1,.235,.205,.01],[-.2,.205,.17,0],[-.5,.15,.115,-.01],[-.8,.095,.062,-.015],[-1.02,.055,.03,-.01],[-1.14,.026,.02,0]],n=Ap(e,18,(o,a)=>{let c=D(-.45,.25,a+(o<.12?-.2:0)),l=D(-.05,.35,a)*(1-D(.35,.75,a))*.12;return[B(.8,.135,c)+l,B(.83,.185,c)+l,B(.86,.225,c)+l]}),i=[.115,.16,.2];nc(n,i,[.12,.22,.012],[.02,.36,.006],[-.13,.5,0],[-.12,.36,0],[-.17,.2,0]);for(let o of[1,-1])nc(n,i,[.58,-.1,o*.15],[.46,-.2,o*.34],[.26,-.27,o*.46],[.3,-.2,o*.32],[.36,-.13,o*.16]),nc(n,i,[-1.02,0,0],[-1.16,0,o*.18],[-1.34,0,o*.34],[-1.26,0,o*.14],[-1.22,0,0]);this.u={uB:{value:0},uR:{value:0}};let r=We(n.P,n.I,n.C);this.e=new ht(r,t.solid(new Ae({vertexColors:!0,roughness:.16,side:ie}),{key:"dol",env:1.2,u:this.u,vh:`uniform float uB,uR;
`,vb:"vec3 transformed=position;{float x=position.x;transformed.y-=uB*x*x*.42;transformed.y+=uR*step(x,0.)*x*x*.22;}"}));for(let o of[1,-1]){let a=new ht(new ce(.018,10,8),t.solid(At("#06090b",{roughness:.05}),{key:"boat"}));a.position.set(.86,.02,o*.123),this.e.add(a)}this.e.castShadow=!0,this.e.frustumCulled=!1,t.scene.add(this.e)}swim(t,e,n,i=0){this.e.visible=!0,this.e.position.copy(t),this.e.rotation.set(0,e,i+Math.sin(n*5.2)*.05,"YXZ"),this.u.uB.value=.1*Math.sin(n*5.2+1),this.u.uR.value=Math.sin(n*5.2)*1.1}set(t,e,n,i=0){let o=((t+i)/2.6%1+1)%1,a=Math.floor((t+i)/2.6),c=(a+o)*7.2,l=.46,h=o<l?-.35+Math.sin(o/l*Math.PI)*1.75:-.35-Math.sin((o-l)/(1-l)*Math.PI)*.85,d=o<l?Math.cos(o/l*Math.PI)*1.75*Math.PI/l:-Math.cos((o-l)/(1-l)*Math.PI)*.85*Math.PI/(1-l),f=Math.atan2(d/2.6,7.2/2.6);return this.e.position.set(e.x+Math.cos(n)*c,h,e.z-Math.sin(n)*c),this.e.rotation.set(0,n,f*.92,"YXZ"),this.u.uB.value=o<l?.55*Math.sin(o/l*Math.PI):-.25*Math.sin((o-l)/(1-l)*Math.PI),this.u.uR.value=Math.sin(t*9+i*7)*(o<l?.25:.8),{k:o,air:l,p:this.e.position}}},Vl=class{constructor(t){this.S=t,this.d=[new ic(t),new ic(t),new ic(t)];let e=this.n=84;this.e=new He(new ce(1,6,5),t.solid(At("#EAF7FA",{roughness:.12}),{key:"boat"}),e),this.e.frustumCulled=!1,t.scene.add(this.e);let n=Jn(61);this.q=[...Array(e)].map(()=>[n()*6.283,.5+n()*1.5,1.2+n()*2.3,.01+n()*.024]),this.M=new Gt,this.Q=new se,this.off()}off(){for(let t of this.d)t.e.visible=!1;this.e.visible=!1,this.S.U.spn.value=0}set(t,e,n){this.e.visible=!0;let i=this.S.U.spl.value,r=[];this.d.forEach((a,c)=>{a.e.visible=!0;let l=c*.83,h=T(e.x+Math.sin(n)*(c-1)*1.7-Math.cos(n)*c*1.5,0,e.z+Math.cos(n)*(c-1)*1.7),{k:d,air:f}=a.set(t,h,n,l),u=2.6,g=Math.floor((t+l)/u),y=p=>T(h.x+Math.cos(n)*p*7.2,0,h.z-Math.sin(n)*p*7.2),m=d>f?[y(g+f),(d-f)*u,1]:[y(g-1+f),(d+1-f)*u,1];r.push(m,[y(g),d*u,.55])}),r.slice(0,6).forEach(([a,c,l],h)=>i[h].set(a.x,a.z,c,l)),this.S.U.spn.value=1;let o=this.n/6;for(let a=0;a<this.n;a++){let[c,l,h]=r[Math.floor(a/o)],[d,f,u,g]=this.q[a],y=u*l*h-4.9*l*l,m=y>-.05&&l<1.4?g*(.6+.6*h):0;this.M.compose(T(c.x+Math.cos(d)*(.12+f*l*.8),y,c.z+Math.sin(d)*(.12+f*l*.8)),this.Q,T(m,m*1.3,m)),this.e.setMatrixAt(a,this.M)}this.e.instanceMatrix.needsUpdate=!0}};var bn=(s,t,e)=>{let i=Ft((e-s)/(t-s)),r=1/(1-.16);return i<.16?r*i*i/(2*.16):i>1-.16?1-r*(1-i)*(1-i)/(2*.16):r*(i-.16/2)},Cp=4.4,cn=1.15,pi=(s,t)=>-Cp+Math.sin(s*.29+1)*.09+Math.sin(t*.21+s*.1)*.11-D(-12,-60,t)*2.4,ln={crew:{n:"צוות"},up:{n:"מבט מעל"},skip:{n:"סקיפר"}},ju={anchor:"עוגן",din:"דינגי",rope:"זורק",deck:"סיפון",bow:"חרטום",stern:"ירכתיים"},Tp=(s,t,e)=>s.clone().lerp(t,e),ds=class{constructor(t,e={}){this.shot=0;let n=this.S=new(e.HD||Qo)(t,e);if(this.o=e,this.R=Jn(5),this.yaw=this.pit=0,this.zoom=1,n.U.floor0.value=this.deep??-Cp,n.sunDir.set(.7,.66,.3).normalize(),n.sun.intensity=5.6,this.w=e.w||1,this.ev=e.ev||0,this.plain!==!1){let i=new $n(170,110,90,70);i.rotateX(-Math.PI/2);let r=i.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getZ(o)-53;r.setXYZ(o,a,pi(a,c),c)}i.computeVertexNormals(),this.sand=new ht(i,Zu(n)),this.sand.receiveShadow=!0,n.scene.add(this.sand),this.hid=[this.sand]}else this.hid=[];n.mirror=i=>{for(let r of this.hid)r.visible=!i;this.P&&this.show(i?null:this.eyeP)},this.build(e),this.set(e.kind||"up",e.role)}bedAt(t,e){return pi(t,e)}yachts(t){let e=this.S;this.nb=t.slice(0,this.o.low?4:6).map(([n,i,r,o,a,c,l=-1.5-i/2,h=0],d)=>{let f=Ep(e,{L:i,B:r,hull:o,band:a,sail:c,mast:13.5+d%3*1.1,bimini:d%3?1:0});f.userData.p=[n,l,d,h],e.scene.add(f);let u=new ea(e,["#E23B2E","#2F6FB0","#F2B33D"][d%3],.8,.42);if(u.e.position.set(0,12.6+d%3*1.1,-i*.09),f.add(u.e),!h)for(let g of[-1,1]){let y=new Ue(e,.02,"#E9E2CF",12),m=T(n+g*1.9,cn+.15,.42);this.H.userData.ring(n+g*1.9),y.set(Je(T(n+g*r*.36,1.25,-1.7),m,.1))}return{g:f,f:u}})}ours(t,e=1){let n=this.S,i=this.b=Bl({lift:this.lift});n.body=i,this.fit?.(i);{let l=new Map;i.traverse(d=>{d.isMesh&&!l.has(d.material)&&l.set(d.material,d.material.userData.teak?n.solid(d.material,{key:"plank",col:"{float s=smoothstep(.40,.47,abs(fract(vO.x*8.)-.5));vec4 a=texture2D(tR,vO.xz*vec2(3.,.35)+floor(vO.x*8.)*.37);diffuseColor.rgb*=mix(1.,.30,s*step(abs(dFdx(vO.x))+abs(dFdy(vO.x)),.06))*(.78+.42*a.a);}"}):n.solid(d.material,{key:"boat",col:"diffuseColor.rgb*=.96+.06*texture2D(tR,vO.xz*.3+vO.y*.3).a;"})),d.isMesh&&(d.material.side||(d.material.side=0)),d.isMesh&&d.material.userData.canvas&&(d.material.metalness=-1)});let h=i.userData.roof;h&&i.remove(h),Mn(i,n),h&&(Mn(h,n),i.add(h))}n.scene.add(i);let r=n.solid(At("#2A5C94",{roughness:.42}),{key:"boat"}),o=n.solid(At("#EFEDE6",{roughness:.9}),{key:"cloth"});this.fd=[];for(let[l,h]of t){let d=new Xt,f=ec(n,r),u=h>-3?3.62:B(3.62,3.05,(-h-3)/2);f.scale.setScalar(1.12),d.add(f,Ht(T(0,.44,0),T(-l*.13,1.55,0),.011,o,5)),Mn(d,n),d.position.set(l*u,.86,h),d.userData={q:l,y:.86},i.add(d),this.fd.push(d)}if(e)for(let l of[-1,1]){let h=new Xt,d=ec(n,r);d.rotation.z=Math.PI/2,d.scale.setScalar(1.12),h.add(d,Ht(T(-.4,.05,0),T(-.4,.75,-.35),.011,o,5),Ht(T(.4,.05,0),T(.4,.75,-.35),.011,o,5)),Mn(h,n),h.position.set(l*2.62,.72,6.98),h.userData={y:.72},i.add(h),this.fd.push(h)}let a=n.solid(At("#DDE2E5",{roughness:.2,metalness:1}),{key:"boat"});if(i.add(Ht(T(-2.25,3.42,4.7),T(-2.25,6.9,4.7),.022,a,8)),this.fl=new ea(n,"#E23B2E",1.25,.66),this.fl.e.position.set(-2.25,6.5,4.7),i.add(this.fl.e),this.nb=this.nb||[],this.plain===!1)return;let c=n.solid(At("#E9E3D2",{roughness:.5}),{key:"boat"});n.scene.add(this.pole=Ht(T(-5.6,cn,10.4),T(-5.6,cn+5.2,10.4),.045,c,10)),this.fq=new ea(n,"#2F6FB0",1.5,.8),this.fq.e.position.set(-5.6,cn+4.75,10.4),n.scene.add(this.fq.e)}people(){this.o.low||this.alive();let t=this.S;this.P=[{shirt:"#E8641A",i:1,cap:1,pants:"#C9B88F",watch:1},{shirt:"#2A7F7A",i:2,pants:"#2B3A48",long:1},{shirt:"#F0BE3A",i:3,cap:"#20425F",pants:"#3B4A57"},{shirt:"#F3F0E6",i:0,cap:1,pants:"#22405A",collar:"#22405A",glass:1,beard:1,watch:1},{shirt:"#BD3463",i:0,pants:"#D8CDB4",hair:"#5A3A22",glass:1}].map(e=>new ta(t,e)),this.r1=new Ue(t,.026,"#F4F1E6",44),this.r2=new Ue(t,.026,"#F4F1E6",44),this.wr=[0,1].map(()=>new Ci(t,this.r1.e.material,.017)),this.co=[0,1].map(()=>{let e=new Xt;for(let n=0;n<7;n++){let i=new ht(new Pe(.17-.008*n,.014,8,30),this.r1.e.material);i.position.set(.019*(n-3),-.15-.006*(n%3),0),i.rotation.set(.1*(n%2),Math.PI/2+.09*(n-3)+.05*(n%2),0),i.castShadow=!0,e.add(i)}return Mn(e,t),t.scene.add(e),e})}gangway(){let t=this.S,e=this.gw=new Xt,n=t.solid(At("#C69A63",{roughness:.8}),{key:"cloth"}),i=t.solid(At("#D6DBDE",{roughness:.3,metalness:.9}),{key:"boat"}),r=new ht(new re(.46,.045,2.9),n);r.position.z=1.45,e.add(r);for(let o of[-1,1])e.add(Ht(T(o*.25,0,0),T(o*.25,0,2.9),.028,i,6));for(let o=0;o<8;o++){let a=new ht(new re(.44,.02,.03),i);a.position.set(0,.03,.2+o*.35),e.add(a)}e.add(Ht(T(.25,0,.3),T(.25,.85,.3),.014,i,6),Ht(T(.25,0,2.4),T(.25,.85,2.4),.014,i,6),Ht(T(.25,.85,.3),T(.25,.85,2.4),.012,i,6)),e.traverse(o=>{o.castShadow=o.receiveShadow=!0}),t.scene.add(Mn(e,t))}ground(t=165){let e=this.S;this.a=Yu(e),e.scene.add(this.a);let{g:n,m:i}=this.lk=$u(e,2);this.maxL=t,this.ch=new He(n,i,t);let r=new Yt;for(let o=0;o<t;o++)this.ch.setColorAt(o,r.set(o*Kn%10<.9&&o>40?"#E0560E":"#BDC1C0"));this.ch.castShadow=!0,this.ch.frustumCulled=!1,e.scene.add(this.ch),this.hid.push(this.ch)}finish(t,e){return{pull:D(e+.3,e+2,t),ropes:D(e+2.6,e+4.2,t),on:Ft((t-e-5)/1.5),tie:D(e+6.7,e+7,t),k:D(e+7.7,e+8.9,t),T0:e,still:t>e+2.1}}unload(t,e){return{on:1-Ft((t-e-2.7)/1.3),tie:t<e+2.3?1:0,k:1-D(e+.6,e+1.7,t),T0:e,still:t<e+4.3}}deckChain(t,e,n){let i=this.S;if(!this.dc){let{g:z,m:L}=this.lk;this.dc=new He(z,L,14),this.dc.castShadow=this.dc.receiveShadow=!0,this.dc.frustumCulled=!1,i.scene.add(this.dc),this.lr=[0,1].map(()=>new Ue(i,.011,"#F0A35E",26)),this.lw=new Ci(i,this.lr[0].e.material,.015),this.lw.g.scale.set(.8,.8,.85)}let r=-5.09,o=-4.42,a=-3.7,c=2.075,l=2.075,h=2.115,d=1.99,f=t.k,u=.035*f,g=t.still?.12:(this.Lr||0)%(2*Kn),y=T(0,l-.012*f,o-u),m=T(0,h,a),p=z=>{let L=Math.abs(r-o);if(z<L)return T(0,B(c,y.y,z/L),r+z*(1-u/L));let k=(z-L)/Math.abs(o-a),G=k>1?1:k;return T(f*.085*Math.sin(G*6.283)*(1-.2*G),Math.max(d,B(y.y,m.y,G)-f*.16*Math.sin(G*3.1416)),B(y.z,m.z,G)-(k>1,0)).add(T(0,k>1?-(k-1)*.7:0,k>1?(k-1)*.1:0))},v=1.36,x=new Gt,_=new se,b=T(0,1,0),w=T(0,0,0),E=T(1,1,1),A=.67%Kn;for(let z=0;z<14;z++){let L=(t.still?A-Kn*.5:-g)+z*Kn;if(L<-.06||L+Kn>v+.06)x.makeScale(0,0,0);else{let k=p(Math.max(0,L)),G=p(L+Kn);w.copy(G).sub(k).normalize(),_.setFromUnitVectors(b,w),_.multiply(new se().setFromAxisAngle(b,(z+(t.still?1:0))%2*1.5708+.02));let V=e(...k.add(G).multiplyScalar(.5).toArray());x.compose(V,_.premultiply(this.b.quaternion),E)}this.dc.setMatrixAt(z,x)}this.dc.instanceMatrix.needsUpdate=!0;let C=e(.46,2.075,-3.56),M=e(y.x+.01,y.y+.02,y.z),S=e(y.x-.01,y.y-.035,y.z+.02),P=Ft(t.on*2),U=Ft(t.on*2-1),I=B(.1,.004,f);if(this.lr[0].e.visible=P>.02,this.lr[1].e.visible=U>.02,P>.02){let z=Je(C,M,I);this.lr[0].set(L=>{let k=z(L*P);return k.y=Math.max(k.y,e(0,1.965,k.z-this.b.position.z).y),k})}if(U>.02){let z=Je(S,e(.46,2.075,-3.48),I*1.4);this.lr[1].set(L=>{let k=z(L*U);return k.y=Math.max(k.y,e(0,1.962,k.z-this.b.position.z).y),k})}this.lw.at(C.clone().add(T(0,-.085,.02)),this.b.rotation.y,t.tie>.5)}bowEnd(t,e,n,i,r){let o=n-e.T0,a=D(4.2,4.9,o)*(1-D(9.3,10,o)),c=this.S.time.value;t.pose(o<4.2?{l:[.35,.1,.4],r:[1.05,.05,.1],lean:.32,nod:.3}:o<7.1?{l:[.98,.02,.42],r:[1.02+.08*Math.sin(c*5),-.02,.36],lean:.72,crouch:.62,wide:.12}:o<9.1?{l:[.35,.1,.4],r:[1.15,.02,.15],lean:.4,crouch:.25,nod:.35}:o<11?{l:[.1,.12,.25],r:[2.7,.2,.15]}:i.idle),r(t,B(.72,.93,a),1.93,B(-4.08,-3.62,a),a*1.42)}bowOff(t,e,n,i){let r=n-e.T0,o=this.S.time.value;t.pose(r<1.8?{l:[.35,.1,.4],r:[1.15,.02,.15],lean:.4,crouch:.25,nod:.35}:r<4.2?{l:[.98,.02,.42],r:[1.02+.08*Math.sin(o*5),-.02,.36],lean:.72,crouch:.62,wide:.12}:{l:[.1,.12,.25],r:[2.7,.2,.15]}),i(t,.93,1.93,-3.62,1.42)}endSays(t){return[[t,t+1.8,3,"סקיפר","״מתיחה אחרונה!״"],[t+1.9,t+3.1,2,"עוגן","״השרשרת מתוחה!״"],[t+6.7,t+7.6,2,"עוגן","״קשור לברווז!״"],[t+7.7,t+8.8,2,"עוגן","״מורידים קצת!״"],[t+8.9,t+10.6,2,"עוגן","״הכננת נחה!״"]]}endLines(t,e){return[[t,"מתיחה אחרונה. קודם אוספים עוד קצת שרשרת בכננת."],[t+2.4,"ואז עוברים חבל אחרי חבל ומותחים מה שהתרופף."],[t+4.4,"חבל דק עובר בטבעת אחת של השרשרת ונקשר לברווז שליד הכננת."],[t+7.6,"נגיעה קטנה בהורדה, והחבל הדק מחזיק במקום הכננת."],...e]}chain(t,e){this.Lr=t;let n=Math.min(this.maxL,Math.floor(t/Kn)),i=new Gt,r=new se,o=T(0,1,0),a=T(0,0,0),c=e(0);for(let l=0;l<this.maxL;l++){if(l<n){let h=e((l+1)*Kn);a.copy(h).sub(c).normalize(),r.setFromUnitVectors(o,a),r.multiply(new se().setFromAxisAngle(o,l%2*1.5708)),i.compose(c.clone().add(h).multiplyScalar(.5),r,T(this.fat||1,1.12,this.fat||1)),c=h}else i.makeScale(0,0,0);this.ch.setMatrixAt(l,i)}this.ch.instanceMatrix.needsUpdate=!0}anchorAt(t,e,n,i,r,o,a){let l=o-5.12-.4,h=Ft((t-e)/(n-e)),d=this.bedAt(0,l)+.44,f=a(0,1.95,-5.12),u=t<e?1.95-.55:B(1.95-.55,d,h<.14?h*h/.14*.9:B(.126,1,(h-.14)/.86)),g=B(0,-1.25,D(e-.1,e+.4,t))*(1-D(n-.05,n+.5,t)),y=D(i-4.2,i-1.6,t);this.a.position.set(0,u-y*.3-(t>n?.17*D(n,n+.4,t)*(1-y):0),t<e?f.z-.4:l),this.a.rotation.set(g+y*.28,0,1.1*D(n-.2,n+.5,t)*(1-y),"YXZ"),this.a.updateMatrixWorld();let m=this.a.userData.eye.clone().applyMatrix4(this.a.matrixWorld),p=Math.max(.02,f.z-m.z),v=Math.min(m.y,d+.2),x=f.y-v;if(t<n){let A=f.distanceTo(m);return this.chain(A,C=>m.clone().lerp(f,C/Math.max(.01,A)))}let _=x+p,b=Math.hypot(p,x)*1.045,w=B(_,Math.min(_,b),D(i-3.7,i,t)*.55+.45*r),E=Gl(w,p,x);this.chain(w,A=>{let[C,M]=E(A),S=m.z+C,P=this.bedAt(0,S)+.035;return T(B(m.x,f.x,Ft(C/p)),Math.max(P,v+M-(M<.05?.2:0)),S)})}weigh(t,e,n,{AZ:i,BR:r,UP:o,OV:a}){let l=this.bedAt(0,i)+.44,h=n(0,1.95,-5.12),d=D(r,o-.5,t),f=D(r-.9,r+.4,t),u=1-f,g=D(r,r+.7,t)*(1-D(o-1.1,o-.4,t)),y=B(l-.17,1.95-.55,d),m=B(i,h.z-.4,D(r-.5,r+.8,t)*(t>o,1));this.a.position.set(B(0,h.x,D(r-.4,o-1,t)),y-u*.13+Math.sin(e*3)*.02*f*(1-d),m),this.a.rotation.set(-1.25*g+u*.28,this.b.rotation.y*d,0,"YXZ"),this.a.updateMatrixWorld();let p=this.a.userData.eye.clone().applyMatrix4(this.a.matrixWorld);if(t>r-.2){let A=h.distanceTo(p);return this.out=A,this.chain(A,C=>p.clone().lerp(h,C/Math.max(.01,A)))}let v=Math.max(.3,h.z-p.z),x=Math.min(p.y,l+.2),_=h.y-x,b=Math.hypot(v,_)*1.012,w=B(Math.min(_+v,b*1.05),b,D(a-6,a,t)),E=Gl(w,v,_);this.out=w,this.chain(w,A=>{let[C,M]=E(A),S=p.z+C,P=this.bedAt(0,S)+.035;return T(B(p.x,h.x,Ft(C/v)),Math.max(P,x+M-(M<.05?.2:0)),S)})}size(t,e,n=1){this.S.size(t,e,n)}set(t,e){let n=this.S.cam,i=this.constructor.ROLE||["rope"];this.kind&&this.shot&&(this.cut={p:n.position.clone(),q:n.quaternion.clone(),f:n.fov,at:this.S.time.value,wet:n.position.y<0}),this.kind=t,this.role=e&&i.includes(e)?e:this.role||i[0],this.sunny();let r=t==="up";for(let o of[this.r1,this.r2,this.r3,this.r4])o&&(o.r=r?.017:.0115)}sunny(){let t=this.ev||0;this.S.hour(t,t>.5?this.EVE||[.72,.2,-.62]:this.SUN||[.42,.74,.42])}fromAbove(t,e,n){let i=this.S.cam,r=this.b.position,o=e/(2*Math.tan(i.fov*Math.PI/360)*t),a=i.clone();a.position.set(r.x,o,r.z+.05*o),a.up.set(0,0,-1),a.lookAt(r.x,0,r.z),this.cut={at:n,p:a.position,q:a.quaternion,f:i.fov,wet:!1,d:2}}orbit(t,e,n){let i=this.b.position,r=e.position.clone().set(i.x,1.2,i.z),o=e.position.clone(),a=e.getWorldDirection(e.position.clone()),c=o.clone().addScaledVector(a,Math.max(2,r.clone().sub(o).dot(a))),l=o.clone().sub(c),h=l.length(),d=Math.atan2(l.x,l.z),f=Math.asin(l.y/h),u=t.p.clone().sub(r),g=u.length(),y=1.53,m=Math.exp(B(Math.log(g),Math.log(h),n)),p=d*n,v=B(y,f,n*n*(1.5-.5*n)),x=r.lerp(c,n),_=e.up.clone();e.position.set(x.x+m*Math.cos(v)*Math.sin(p),x.y+m*Math.sin(v),x.z+m*Math.cos(v)*Math.cos(p)),e.up.set(0,1,0),e.lookAt(x),e.up.copy(_)}shoot(){let t=this.S,e=t.cam,n=this.cut,i=t.time.value;if(n){let r=D(0,n.d||1.15,i-n.at),o=e.position.y<0;if(r>=1||i<n.at||n.wet!==o)this.cut=null;else{if(n.d)this.orbit(n,e,r);else{let c=n.p.distanceTo(e.position);e.position.lerpVectors(n.p,e.position.clone(),r),e.position.y+=Math.sin(r*Math.PI)*Math.min(2.6,c*.16),e.quaternion.slerpQuaternions(n.q,e.quaternion.clone(),r)}let a=B(n.f,e.fov,r);e.fov=a,e.updateProjectionMatrix(),this.eyeP=null,this.show(null)}}this.shot=1,t.focus(this.far1||8),t.draw(),n&&this.cut&&(e.fov=-1)}turn(){this.w*=-1,this.shot=0,this.cut=null}say(t){let e,n=this.lines(this.w);for(let i of n)(t>=i[0]||!e)&&(e=i);return e}says(){return[]}metres(t,e,n,i,r,o){let a=[],c=0;for(let l=e;l<n&&c<i.length;l+=.05)t(l)>=i[c]&&(a.push([l,0,r,o,`${i[c]} מטר!`]),c++);return a.forEach((l,h)=>l[1]=a[h+1]?Math.min(a[h+1][0],l[0]+1.7):l[0]+1.5),a}place(t,e,n,i,r=0,o=0){let a=this.b;return a.position.set(t,e,n),a.rotation.set(r,i,o),a.updateMatrixWorld(!0),(c,l,h)=>T(c,l,h).applyMatrix4(a.matrixWorld)}deck(t,e,n){let i=Math.abs(t),r=1.862-.0145*n;return e>3?3.43:e>2.1?2.16:n>5.15?1.78:n>3.95?i<2.5?1.89:B(1.89,r,Ft((i-2.5)/.3)):n<-3.15&&n>-4.05&&i>.99&&i<1.62?1.98:n<-1.3?i<2.4?1.93:B(1.93,r,Ft((i-2.4)/.3)):r}stand(t,e,n,i,r,o,a=0,c){let l=Math.abs(n);!c&&i<3&&r>4.4&&r<6&&l<2.12&&(r=Math.min(r,B(4.42,6,Ft((l-1.84)/.28))));let h=this.foot(t,n,r,c?i:this.deck(n,i,r),o),d=e(h[0],h[1],h[2]);return t.at(d.x,d.y,d.z,o+a)}around(t,e=5.32){return B(4.42,e,D(1.8,2.62,Math.abs(t)))}ashore(t,e,n,i){let r=this.foot(t,e,n,cn+.005,i);return t.at(r[0],r[1],r[2],i)}foot(t,e,n,i,r){let o=this.S.time.value;t.gt!==o&&(t.g0=t.g1,t.gd=o-t.gt,t.gt=o);let a=t.g0,c=t.gd,l=0,h=0,d=i,f=0;if(a&&c>0&&c<.25){l=a.ox,h=a.oz;let u=e-a.x-a.vx*c,g=n-a.z-a.vz*c;Math.hypot(u,g)>.045&&(l-=u,h-=g);let y=Math.hypot(l,h);if(y>3.4&&(l=h=y=0),y>0){let _=Math.max(0,y-1.7*c)/y;l*=_,h*=_}let m=e+l-a.x-a.ox,p=n+h-a.z-a.oz,v=Math.hypot(m,p)/c;d=Math.abs(i-a.y)>.7?i:a.y+Ft(i-a.y,-.9*c,.9*c);let x=-(m*Math.sin(r)+p*Math.cos(r))/c;f=v>6||v<.02?0:B(a.v,Math.abs(x)>v*.35?x:v*.6,1-Math.exp(-c*14))}if(t.g1={x:e,z:n,ox:l,oz:h,y:d,v:f,vx:0,vz:0},a&&c>0&&c<.25){let u=t.g1,g=(e-a.x)/c,y=(n-a.z)/c;Math.hypot(g,y)<8&&(u.vx=g,u.vz=y)}return t.v=f,[e+l,d,n+h]}wind(t,e){this.fl.set(e+this.b.rotation.y,t),this.fq?.set(e+.06,t+2);for(let{g:n,f:i}of this.nb){let[r,o,a,c]=n.userData.p;n.position.set(r+Math.sin(t*.5+a*2)*.04,Math.sin(t*.95+a*1.7)*.03,o),n.rotation.set(Math.sin(t*.9+a)*.005,c,Math.sin(t*.7+a*2.2)*.016),i.set(e+c+Math.sin(t*.6+a)*.1,t+a*1.3)}}fenders(t,e,n=t){this.fd.forEach((i,r)=>{let{q:o,y:a}=i.userData,c=D(e+r%4*.32,e+1+r%4*.32,t);i.visible=c>.01,i.position.y=B(a+1.35,a,c),i.rotation.z=o?-o*(1-c)*.9+Math.sin(n*1.7+r)*.02:0})}poses(t){this.live?.(t);let e=0,n=Math.sin(t*1.6)*.03,i=this.pose={hold:e?{l:[.8+n,-.16,.95],r:[.86+n,-.02,.82]}:{l:[.62,.1,1.05],r:[.55,.1,1]},idle:{l:[.06+n,.12,.25],r:[.06-n,.12,.25],look:Math.sin(t*.4)*.3},tie:{l:[.62,.02,.55],r:[.62+.12*Math.sin(t*6),.02,.55],lean:.85,crouch:.55,wide:.12},haul:r=>{let o=Math.sin(r*3.2);return{l:[.85+.25*o,.05,.85-.35*o],r:[.75-.25*o,.05,.95+.35*o],lean:-.1-.08*o,crouch:.22,wide:.14}}};if(e)for(let r of["hold","idle","tie"])i[r].wrist=.55;return i.throw=r=>r<-1.1?{...i.hold,lean:.04}:r<-.25?(o=>({l:[B(.62,.8,o),.15,.7],r:[B(.55,-1.05,o),B(.1,.55,o),.35],twist:B(0,-.55,o),lean:.02}))(D(-1.1,-.25,r)):r<.12?(o=>({l:[B(.8,.3,o),.2,.5],r:[B(-1.05,1.75,o),B(.55,.15,o),.1],twist:B(-.55,.45,o),lean:B(.02,.22,o),step:.2*o}))(D(-.25,.12,r)):null,i.work=(r,o,a,c)=>i.throw(r-o)||(r<a+.2?{l:[.9,.15,.3],r:[1.2,.2,.2],lean:.1}:r<c-.7?i.haul(r):r<c+.5?i.tie:i.idle),i}quay(t,e,n,i,r,o,a,c=e){let l=bn(...r,e),h=B(n,i,l),d=l>0&&l<1,f=Math.max(0,...o.map(y=>D(y-.9,y-.1,e)*(1-D(y+.2,y+.5,e)))),u=a.some(([y,m])=>e>y&&e<m),g=h>0?1:-1;return t.pose(d?{go:1}:f>.05?{l:[B(.2,1.75,f),.12,.25],r:[B(.2,1.85,f),.12,.2],lean:-.06}:u?this.pose.tie:e>o[0]-5&&e<o[0]-1?{l:[.1,.1,.3],r:[2.6,.35+Math.sin(c*5)*.25,.2]}:this.pose.idle),[h,d,u,g]}line(t,e,n,i,{T:r,t:o=r,h:a,c,k:l,cl:h,po:d,ph:f,side:u=1,end:g=.045}){let y=n.hand(1);if(e.visible=r<a,r<a){e.position.copy(y),t.set(Je(h,y.clone().add(T(0,-.12,0)),.55));return}let m=f.hand(1);if(r<c){let b=(r-a)/(c-a);return(!this[i]||r-a<.04)&&(this[i]=y.clone()),this.fly(t,h,this[i],m,b,.62,n.hand(0))}if(r>=c+.75)return this.back(t,n,f,h,h.clone().add(T(-u*.1,-.01,-.16)),d,{T:r,t:o,h:a,c,k:l,side:u,end:g});let p=D(c+.15,c+.75,r),v=m.clone().lerp(d,p),x=D(l-1,l,r),_=B(.62,g,x)+.012*Math.sin(o*1.6);this.knot(t,h,v,d,p,_,u,r<l-.6?n.hand(0).lerp(n.hand(1),.5):null,D(l-.9,l-.6,r))}fly(t,e,n,i,r,o,a){let c=e;a&&(c=a,t=(d=>({set:f=>d.set(u=>u<.16?Je(e,a,.16)(u/.16):f((u-.16)/.84))}))(t));let l=n.clone().lerp(i,r);l.y+=o*4*r*(1-r);let h=Ft(n.distanceTo(i)/5,.6,1.6);return t.set(d=>{let f=c.clone().lerp(l,d);return f.y+=Math.sin(d*Math.PI)*(o*.9*r*(1-r)*4*(.3+d)-.3*(1-r)-.25*r*h)+Math.sin(d*19-r*9)*.06*(1-r*.5)*Math.sin(d*Math.PI),f.x+=Math.sin(d*13-r*7)*.1*Math.sin(d*Math.PI),f}),l}knot(t,e,n,i,r,o,a,c,l=0){let h=c?c.clone().lerp(e,l):e;c&&(t=(d=>({set:f=>d.set(u=>u<.14?Je(e,h,.16*(1-l))(u/.14):f((u-.14)/.86))}))(t)),t.set(d=>{if(d>.82&&r>.98){let u=(d-.82)/.18*6.6+(a>0?1:2),g=.155;return T(i.x+Math.cos(u)*g,i.y-.12-.018*u,i.z+Math.sin(u)*g)}let f=d/(r>.98?.82:1);return Je(h,r>.98?Tp(i,h,.03).add(T(0,-.12,0)):n,o)(f)})}loopAt(t,e,n,i,r,o,a,c=0,l=1.25,h){let d=typeof i=="function"?i:()=>i,f=v=>{let x=d(v);return T(e.x+Math.cos(v)*x,e.y+c,e.z+Math.sin(v)*x)},u=Math.atan2(t.z-e.z,t.x-e.x),g=f(u+r*l),y=f(u+r*(6.2832-l)),m=(v,x,_,b)=>{let w=Je(v,x,_)(b);return h&&(w.y=Math.max(w.y,h(w.x,w.z))),w},p=v=>v<.38?m(t,g,o,v/.38):v<.62?f(u+r*B(l,6.2832-l,(v-.38)/.24)):m(y,n,a,(v-.62)/.38);return p.L=[t.distanceTo(g),(6.2832-2*l)*d(u+3.14),y.distanceTo(n)],p}loop(t,...e){t.set(this.loopAt(...e))}slip(t,e,...n){let i=this.loopAt(...n),[r,o,a]=i.L,c=(r+o+a)*(1-e);if(c<.05){t.e.visible=!1;return}let l=h=>h<r?i(.38*h/r):h<r+o?i(.38+.24*(h-r)/o):i(.62+.38*(h-r-o)/a);t.set(c>r+o?h=>h<.62?i(h):l(B(r+o,c,(h-.62)/.38)):c>r?h=>h<.6?l(r*h/.6):l(B(r,c,(h-.6)/.4)):h=>l(c*h))}back(t,e,n,i,r,o,{T:a,t:c,h:l,c:h,k:d,side:f,end:u=.05}){let g=h+.75,y=Math.max(g+.35,d-.8),m=D(d-.9,d,a),p=Ft((a-g)/(y-g)),v=n.hand(1).lerp(e.hand(0),p);v.y+=.5*4*p*(1-p);let x=D(d-.45,d,a);this.loop(t,i,o,v.lerp(r,x),.165,f>0?-1:1,B(.34,u,m)+.01*Math.sin(c*1.6),B(.3+.35*p*(1-p)*4,u,m)+.01*Math.sin(c*1.4+1),-.12)}sterns(t,e,n,i,r){let o=this.w,[a,c,,,l]=this.P,h=this.pose,d=(y,m,p,v,x)=>this.stand(y,n,m,p,v,x,i),f=y=>m=>d(m,y*2.66,1.77,5.32,Math.PI),u=y=>n(y*3.09,1.86,5.35),g=y=>y>0?this.post.s:this.post.p;if((!r.a0||t<r.a0)&&(a.pose(t<r.h1-1.1?h.hold:h.work(t,r.h1,r.c1,r.k1)),f(o)(a)),(!r.b0||t<r.b0)&&(c.pose(t<r.k1-.6?h.hold:h.work(t,r.h2,r.c2,r.k2)),f(-o)(c)),!r.q0||t<r.q0){let[y,m,p,v]=this.quay(l,t,o*2.55,-o*2.55,[r.k1-.55,r.h2-.55],[r.c1,r.c2],[[r.c1+.3,r.k1-.55],[r.c2+.3,r.k2-.4]],e);this.ashore(l,y,p?1.12:1.25,m?o>0?Math.PI/2:-Math.PI/2:p?v*.9:0)}this.line(this.r1,this.co[0],a,"e1",{T:t,t:e,h:r.h1,c:r.c1,k:r.k1,cl:u(o),po:g(o),ph:l,side:o,end:r.end}),this.line(this.r2,this.co[1],c,"e2",{T:t,t:e,h:r.h2,c:r.c2,k:r.k2,cl:u(-o),po:g(-o),ph:l,side:-o,end:r.end}),this.wr[0].at(u(o).add(T(0,-.02,0)),i,t>r.k1),this.wr[1].at(u(-o).add(T(0,-.02,0)),i,t>r.k2)}floorAt(t,e){return e>0?cn:0}alive(){let t=this.S,e=[new Sr(t,26,[4.6,-2.1,-9],[2.6,.5,4]),new Sr(t,22,[-4.4,-1.7,-3.4],[1.6,.4,2.2],9)],n=this.gulls=new ia(t),i=[[{shirt:"#F2E3C6",i:1,pants:"#5B7F95",cap:1},-20,1,8.2,0],[{shirt:"#7FB7C9",i:2,pants:"#E9E1CC",hair:"#6B4F33"},-20.7,1,7.6,.4]].map(([r,o,a,c,l])=>({p:new ta(t,r),x:o,d:a,z:c,o:l}));this.live=r=>{if(e.forEach((o,a)=>o.set(r+a*7)),n.set(r),(this.nn=(this.nn||0)+1)&1)for(let{p:o,x:a,d:c,z:l,o:h}of i)o.v=1.05,o.pose({go:1,look:Math.sin(r*.6+h)*.3}),o.at(a+c*r*1.05,cn+.005,l,c>0?-Math.PI/2:Math.PI/2)}}helm(t,e,n){let i=this.P[3];i.pose({l:[B(.92,.35,n),.1,.45],r:[B(.35,-.55,n),.14,.4],twist:.25*n,look:.35*n}),this.stand(i,t,1.15-.1*n,3.44,2.02-.05*n,n*2.55,e)}behind(t,e,n,i={}){let r=this.P[t];this.eyes(r,this.head(r),this.gaze(e,n,this.head(r)),i.light??13,i.side??1,i.back??(t===3?1.75:2.3),i.lift??(t===3?-.24:.5))}ramp(t,e,n){this.gw.visible=t>.01;let i=e(-n*2.62,1.34,6.45);this.gw.position.copy(i);let r=.75-i.z,o=Ft(r/2.9,.8,1.25);this.gw.scale.z=o,this.gw.rotation.set(B(-1.35,Math.atan2(i.y-(cn+.16),r),t),0,0)}aim(t,e,n=13){let i=t.clone().sub(e),r=D(-.9,1.3,t.y),o=i.length()*this.zoom*(1+.24*r),a=Math.atan2(i.x,i.z)+this.yaw,c=Ft(Math.asin(i.y/i.length())+this.pit*.8+.17*r,this.low??-.1,1.4),l=T(e.x+Math.sin(a)*Math.cos(c)*o,e.y+Math.sin(c)*o,e.z+Math.cos(a)*Math.cos(c)*o);t.y>.3&&(l.y=Math.max(B(-.6,l.z>-.4?cn+.9:.5,D(.3,1.1,t.y)),l.y)),this.far1=o,l.z>12.4&&(l.z=12.4);let h=this.S.cam;h.position.copy(l),h.lookAt(e),this.nip(),this.fov(this.wide||0),this.eyeP=null,this.show(null),this.S.light(T(e.x*.5,.5,Ft(e.z+2,-40,-3)),n)}path(t,e,n){let i=Hs(t,e);this.aim(T(i(1,0),i(1,1),i(1,2)),T(i(2,0),i(2,1),i(2,2)),n)}fov(t){let e=this.S.cam,n=e.aspect>1?44:52;Math.abs(e.fov-n-t)>.001&&(e.fov=n+t,e.updateProjectionMatrix())}nip(t=.08){let e=this.S.cam;e.near!==t&&(e.near=t,e.updateProjectionMatrix())}show(t){for(let e of this.P)e.hide(e===t)}head(t){let e=t.stand;return T(e.x,e.y+1.66-.62*Math.min(1.2,e.c),e.z)}eyes(t,e,n,i=11,r=1,o=2.15,a=.42){let c=n.clone().sub(e),l=Math.max(.6,c.length()),h=Math.atan2(c.x,c.z)-this.yaw*.9,d=Math.asin(c.y/c.length()),f=Ft((t===this.P[3]?Math.max(d*.55,-.17):d)-this.pit*.7,-1.35,1.2),u=T(Math.sin(h)*Math.cos(f),Math.sin(f),Math.cos(h)*Math.cos(f)),g=this.S.cam,y=Ft((this.zoom-.55)/.45,0,1)+Math.max(0,this.zoom-1)*1.5,m=o*y,p=m<.75;this.eyeP=p&&t?t:null,this.show(this.eyeP),this.nip(),g.position.set(e.x-Math.sin(h)*m+Math.cos(h)*r*.62*Math.min(1,y),e.y+a*Math.min(1,y)+Math.max(0,y-1)*(t===this.P[3]?.55:2),e.z-Math.cos(h)*m-Math.sin(h)*r*.62*Math.min(1,y)),g.position.y=Math.max(g.position.y,(this.floorAt?.(g.position.x,g.position.z)??0)+.55);{if(y>1&&Math.abs(r)>1.1){let x=Math.sign(r)*Math.min(3.2,(y-1)*1.5);g.position.x+=Math.cos(h)*x,g.position.z-=Math.sin(h)*x}let v=e.clone().addScaledVector(u,Math.max(l*(Math.abs(r)>1.1?.62:1),2.4));y>1&&t!==this.P[3]&&v.lerp(T(e.x,e.y-.7,e.z),Math.min(.62,(y-1)*.42)),y>=.6&&t!==this.P[3]&&this.clear(e),g.lookAt(v)}this.far1=Math.max(4,l+m),this.fov(8),t===this.P[3]&&y>.6&&this.nip(.75),y>=.6&&t&&this.keep(e,Math.min(1,(y-.6)*2.5)),this.S.light(T(Ft(e.x,-9,9),.5,Ft(e.z,-40,-3)),i)}clear(t){let e=this.S.cam,n=this.b,i=n.worldToLocal(t.clone());if(Math.abs(i.x)>3.4||Math.abs(i.z)>6.4||i.y<2.4)return;let r=n.worldToLocal(e.position.clone()),o=D(-2.7,-1.9,r.z)*(1-D(4.7,5.4,r.z));if(!(o<=0)){if(i.z<-1.6)r.z>-2.1&&Math.abs(r.x)<3.4&&(r.z=-2.1);else{let a=Ft(i.x/1.2,-1,1),c=Math.max(3.8,a*r.x)*a;r.y=B(r.y,Math.max(r.y,B(6.4,3.7,D(.9,2.2,Math.abs(i.x)))),o),a*r.x<3.8&&(r.x=B(r.x,c,o))}e.position.copy(n.localToWorld(r))}}keep(t,e){let n=this.S.cam;n.updateMatrixWorld(!0);let i=T(t.x,t.y-.45,t.z).applyMatrix4(n.matrixWorldInverse);if(i.z>-.5)return;let r=Math.tan(n.fov*Math.PI/360),o=r*n.aspect,a=Math.atan2(i.x,-i.z),c=Math.atan(o*.6),l=Math.abs(a)-c;l>0&&n.rotateOnWorldAxis(T(0,1,0),-Math.sign(a)*Math.min(l,.7)*e),n.updateMatrixWorld(!0);let h=T(t.x,t.y+.22,t.z).applyMatrix4(n.matrixWorldInverse),d=Math.atan2(h.y,-h.z)-Math.atan(r*.8);if(d>0)n.rotateX(Math.min(d,.5)*e);else{let f=T(t.x,t.y-.95,t.z).applyMatrix4(n.matrixWorldInverse),u=Math.atan2(f.y,-f.z)+Math.atan(r*.94);u<0&&f.z<-.4&&n.rotateX(Math.max(u,d,-.5)*e)}}gaze(t,e,n){let i=0;for(;i<t.length-1&&e>=t[i+1][0];)i++;let r=t[i],o=t[i-1];if(!o)return r[1].clone();let a=D(r[0],r[0]+(r[2]||.8),e);if(!n)return Tp(o[1],r[1],a);let c=o[1].clone().sub(n),l=r[1].clone().sub(n),h=Math.atan2(c.x,c.z),d=(Math.atan2(l.x,l.z)-h)%6.2832;d>Math.PI&&(d-=6.2832),d<-Math.PI&&(d+=6.2832);let f=h+d*a,u=B(Math.asin(c.y/c.length()),Math.asin(l.y/l.length()),a),g=B(c.length(),l.length(),a);return T(n.x+Math.sin(f)*Math.cos(u)*g,n.y+Math.sin(u)*g,n.z+Math.cos(f)*Math.cos(u)*g)}end(){this.S.end()}};var Rp=-9.1,Jv=-8.55,ra=1.3,Pn=3.1,On=11.2,oa=12,aa=13,Bn=14.6,sa=17,Qu=18,fs=19.2,io=20.8,_e=21,mi=32.4,ca=37.4,qi=class extends ds{build(t){let e=this.S;this.H=na(e,t),this.post=this.H.userData.post,this.yachts([[-7.35,11.6,3.7,"#F3F1EA","#24507A","#24507A"],[7.45,12.4,3.9,"#F5F3EC","#7A2F2A","#E9E1CC"],[-12.4,10.4,3.5,"#1F3E5C","#E9E1CC","#E9E1CC"],[12.6,11,3.6,"#F3F1EA","#2F7F78","#2F7F78"],[-17.6,12.6,3.9,"#F3F1EA","#24507A","#A8432F"],[17.8,10.8,3.6,"#EDE7D8","#3A3A3A","#24507A"]]),this.ours([[-1,-1.5],[-1,.7],[-1,2.9],[1,-1.5],[1,.7],[1,2.9]]),this.people(),this.gangway(),this.ground()}lines(t){let e=t>0?"ימין":"שמאל";return[[0,"הסקיפר: ״נכנסים אחורה. כולם לעמדות!״"],[ra-.1,"״עוגן למטה!״ הרחק מהרציף, מול המקום שלנו."],[Pn+.4,"נסוגים לאט, והשרשרת יוצאת איתנו."],[6.4,"פנדרים בצדדים ומאחור, לפני שמתקרבים לשכנים."],[9.4,`הדגל מראה: הרוח מ${e}.`],[oa-.9,`לכן חבל ${e} ראשון. זורקים מעל מי שמחכה.`],[aa+.3,"במרינה תמיד לייזי: החבל מקיף את העמוד, והקצה חוזר אלינו."],[Bn+.4,"את הקשר עושים כאן, על הברווז שבסירה. עכשיו החבל השני, באותה דרך."],[fs+.3,"שני הקצוות אצלנו, ולכן ביציאה משחררים בלי לרדת לרציף."],...this.endLines(_e,[[mi-.3,"קשורים! רק עכשיו מורידים את הכבש.","ok"]])]}says(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין",i=this.Z0??-37,r=a=>B(i,Rp,D(Pn,On,a)),o=a=>{for(let c=Pn;c<On;c+=.05)if(r(c)>-a-7)return c;return On};return[[0,1.1,3,"סקיפר","״לעמדות!״"],[ra-.2,Pn-.2,3,"סקיפר","״עוגן למטה!״"],[Pn,Pn+1.4,2,"עוגן","״בקרקעית!״"],...this.metres(a=>6+r(a)-i,Pn+1.4,On,[10,15,20,25],2,"עוגן"),[o(10),o(10)+1.2,0,"ירכתיים","״10 מטר לרציף!״"],[o(5),o(3.2),0,"ירכתיים","״5!״"],[o(3.2),On-.5,0,"ירכתיים","״3!״"],[On-.4,On+.7,0,"ירכתיים","״עצור!״"],[oa-1,oa+.3,3,"סקיפר",`״זרוק ${e}!״`],[Bn-.1,Bn+1.5,0,"ירכתיים",`״${e} קשור!״`],[sa-1,sa+.3,3,"סקיפר",`״זרוק ${n}!״`],[fs-.1,fs+1.5,1,"ירכתיים",`״${n} קשור!״`],...this.endSays(_e),[mi-.4,mi+1.8,3,"סקיפר","״קשורים! אפשר לרדת.״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P;n.time.value=e,this.poses(e);let o=this.Z0??-37,a=D(Pn,On,t),c=D(fs,io,t),l=this.finish(t,_e),h=B(B(o,Rp,a),Jv,c)-.28*l.pull+.05*l.k,d=D(7,aa+.4,t)*(1-D(aa+.6,Bn,t)),f=-i*.62*d,u=this.place(f,Math.sin(e*1.05)*.025,h,i*.035*d,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.007),g=this.b.rotation.y,y=(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22;this.wind(e,y),this.fenders(t,6.3,e),this.anchorAt(t,ra,Pn,On,c,o,u),this.deckChain(l,u,e);let m=(w,E,A,C,M)=>this.stand(w,u,E,A,C,M,g),p=this.pose,v=r[0],x=r[1],_=r[4];r[2].pose(t<Pn+.5?{l:[.35,.1,.4],r:[1.05,.05,.1],lean:.32,nod:.3}:t<On?{l:[.1,.12,.3],r:[1.5+Math.sin(e*2)*.05,.5,.1],lean:.1,nod:.15,twist:-.25}:p.idle),t>_e?this.bowEnd(r[2],l,t,p,m):m(r[2],.72,1.93,-4.08,0);let b=D(3,4,t)*(1-D(io,io+1.8,t));if(this.helm(u,g,b),this.sterns(t,e,u,g,{h1:oa,c1:aa,k1:Bn,h2:sa,c2:Qu,k2:fs,end:B(.045,.012,l.ropes)}),t>_e+2.4&&t<_e+4.6)for(let[w,E]of[[v,i],[x,-i]])w.pose(t<_e+3.9?p.haul(t*1.2):p.tie),m(w,E*2.66,1.77,5.32,Math.PI);if(this.ramp(D(mi-1.2,mi,t),u,i),n.U.wash.value.set(f,h,D(Pn,Pn+.8,t)*(1-D(On-.4,On+.8,t))+.55*D(io-1.2,io-.7,t)*(1-D(io,io+.8,t)),0),this.kind==="skip")return this.behind(3,[[0,u(0,1,-16)],[3,T(0,1.4,1),1.6],[6.2,u(-i*4.4,1,4)],[8,u(i*4.4,1,4)],[9.4,u(-2.25,6,4.7),.8],[11,u(i*3.2,1.4,9),.9],[Bn+.6,T(0,1.4,2),1],[sa-.6,u(-i*3.2,1.4,9),.9],[fs+.5,u(0,.8,-14),1.6],[_e+2.6,u(-i*3,1.4,8),1.2],[_e+4.8,u(0,.6,-12),1.2],[mi-.6,T(0,1.6,3),1.6]],t),this.shoot();if(this.kind==="crew"&&this.role==="anchor")return this.behind(2,[[0,u(0,.9,-11)],[ra-.6,u(0,.3,-6.7),.7],[Pn+1,u(0,-.4,-9.5),1.2],[On+.2,u(i*3.6,2,7),1.6],[Bn+1,u(0,.2,-10),1.6],[fs-.6,u(0,-.2,-8.5),1],[_e+4.4,u(.05,1.95,-4),.8],[mi-.6,u(0,1.4,-14),1.6]],t),this.shoot();if(this.kind==="crew"){let w=D(Bn+.1,Bn+2.3,t),E=this.head(v).lerp(this.head(x),w),A=this.head(_).add(T(0,-.85,0)),C=w>.5?-i:i;return this.eyes(w>.5?x:v,E,this.gaze([[0,T(0,2.2,2)],[6.2,u(i*4.3,.2,2.5)],[7.9,T(i*1.5,1.4,0)],[9.3,u(-2.25,6.3,4.7),.6],[10.6,A,.7],[aa+.5,T(i*3.2,1.5,.7),.5],[Bn-.9,T(i*3.7,1.1,1.6),.6],[Bn+.5,T(0,1.6,1.2),.6],[Bn+1.5,A,.7],[Qu+.5,T(-i*3.2,1.5,.7),.5],[fs-.9,T(-i*3.7,1.1,1.6),.6],[fs+.8,T(0,1.7,3),.9],[mi-1.4,u(-i*2.4,1.1,8.2),.8],[mi+1.2,T(-i*1,3.2,12),1.4]],t,E),13,B(i,-i,w)*1.12,2.95,.05),this.shoot()}this.path([[0,[13,9.5,-54],[0,1.2,-31]],[ra+.2,[6.4,3,-47.5],[0,.7,-41.6]],[Pn+.6,[9.8,4.2,-44],[0,1.2,-34]],[7,[i*9.2,3.4,-29],[i*1.4,1.5,-21]],[9.2,[i*4.2,3.3,3.8],[i*.1,3.9,-13]],[On,[i*7.4,3.3,4.6],[i*2.6,2.3,-3.8]],[oa+.4,[i*9,3.2,3.4],[i*3.1,2.15,-1.5]],[Bn+.1,[i*8.2,3,3.6],[i*3,1.85,-1.3]],[(Bn+sa)/2,[i*.6,4.3,7.4],[0,2,-3.6]],[sa-.2,[-i*7.6,3.3,4.8],[-i*2.8,2.1,-1.8]],[fs,[-i*8.4,3,3.5],[-i*3,1.85,-1.3]],[20.6,[-i*5.4,7.6,-7.5],[0,1.4,-9]],[_e+1.2,[-i*7,3.6,-21],[0,1.2,-13]],[_e+2.1,[-i*6.6,3.4,-20.4],[0,1.3,-12.2]],[_e+2.95,[-i*5.4,7.6,-7.5],[0,1.4,-8]],[_e+3.8,[-i*7.6,3.2,4],[-i*2.6,1.7,-2]],[_e+5.3,[-1.7,3.7,-14.9],[.14,2,-12.5]],[_e+7.2,[-1.5,3.6,-14.8],[.12,2,-12.6]],[_e+9.6,[-1.8,3.8,-15.1],[.14,2,-12.6]],[mi+.7,[-i*6.8,3.7,4.4],[-i*1.8,1.5,-2.6]],[(mi+ca)/2+.3,[-i*11.6,10.4,-9.5],[0,1.2,-6.5]],[ca,[-i*9.5,8.6,-27.5],[0,1,-7.5]]],t,B(13,17,D(mi-1,ca,t))),this.shoot()}};Object.assign(qi,{TIE:null,KIND:ln,ROLE:["anchor","rope"],views:1,ENTER:{anchor:.4,rope:9.6},END:ca,STOPS:[.7,2.2,7.2,10.4,12.6,17.7,_e+1,_e+3.4,_e+6,_e+7.3,_e+9.4,mi+.5,ca-.4],AT:{hit:Pn,in:ra+.5,go:0,pull:Bn-.8,lay:[Pn+.4,On-1],more:[[oa,"call"],[aa+.6,"cleat"],[Qu+.6,"cleat"],[_e+.4,"chain"],[_e+4.2,"cleat"],[_e+6.8,"cleat"],[_e+7.8,"chain"]]},first:"up",title:"נכנסים למרינה",wait:"נכנסים למרינה",warm:[2,9,13,_e+6,ca+1]});var Pp=-27,Ip=-8.7,Kv=-9.1,so=-31,ro=1,Yi=7.8,oo=8.8,sc=9.8,Ws=11.2,Hl=12.6,td=13.6,Er=14.9,Ke=15.7,ti=16.8,jn=17.4,la=21.2,kn=21.6,Xs=25,wn=25.9,Ri=1.5,Qn=28.2,qs=30.2,Wl=33.6,jv=(s,t,e,n)=>{let i=new re(s,t,e,22,14,22).toNonIndexed(),r=i.attributes.position,o=T(0,0,0),a=[s/2,t/2,e/2];for(let l=0;l<r.count;l++){o.fromBufferAttribute(r,l);let h=o.toArray(),d=.13,f=h.map((v,x)=>Math.sign(v)*Math.max(0,Math.abs(v)-a[x]+d)),u=Math.hypot(...f)||1,g=h.map((v,x)=>Math.sign(v)*Math.min(Math.abs(v),a[x]-d)+f[x]/u*Math.min(u,d)),y=Math.sin(g[0]*5+n)*Math.sin(g[1]*6+1)*Math.sin(g[2]*5.5+n*2)*.05+Math.sin(g[0]*17+g[2]*13)*Math.sin(g[1]*19+n)*.014,m=Math.max(0,Math.sin(g[0]*3.1+n)*Math.sin(g[2]*2.7+g[1]*3)-.55)*.16*(u>.02?1:0),p=1+y-m;r.setXYZ(l,g[0]*p,g[1]*p,g[2]*p)}i.deleteAttribute("uv"),i.deleteAttribute("normal");let c=Ul(i,.001);return c.computeVertexNormals(),c},ao=class extends ds{build(t){let e=this.S;this.H=na(e,t),this.post=this.H.userData.post,this.yachts([[-7.35,11.6,3.7,"#F3F1EA","#24507A","#24507A"],[7.45,12.4,3.9,"#F5F3EC","#7A2F2A","#E9E1CC"],[12.6,11,3.6,"#F3F1EA","#2F7F78","#2F7F78"],[-12.4,10.4,3.5,"#1F3E5C","#E9E1CC","#E9E1CC"],[-17.6,12.6,3.9,"#F3F1EA","#24507A","#A8432F"],[17.8,10.8,3.6,"#EDE7D8","#3A3A3A","#24507A"]]),this.ours([[-1,-1.5],[-1,.7],[-1,2.9],[1,-1.5],[1,.7],[1,2.9]]),this.people(),this.gangway();let n=e.solid(At("#8E8B7C",{roughness:1}),{key:"conc",col:"{vec4 a=texture2D(tR,vW.xz*.7+vW.y*.6),b=texture2D(tR,vW.xy*2.1);diffuseColor.rgb*=.55+.5*a.a+.2*b.b;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.15,.05),smoothstep(.40,.70,a.b+.25*smoothstep(-.2,.6,normalize(vNormal).y))*.85);vec4 e=texture2D(tR,vW.xz*4.3+vW.y*3.1);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.52,.44),smoothstep(.74,.80,e.b)*.7);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.16,.17),smoothstep(.66,.76,b.a)*.45);}",nor:"{vec2 r=texture2D(tR,vW.xz*1.6+vW.y*1.3).xy*2.-1.,r2=texture2D(tR,vW.xy*5.+vW.z*3.).xy*2.-1.;normal=normalize(normal+vec3(r*.55+r2*.45,0.));}"}),i=e.solid(At("#5B4A3A",{roughness:.8,metalness:.5}),{key:"iron"}),r=pi(0,so);this.block=T(0,r+.72,so);let o=new Xt;for(let a of[0,-7.4,7.5]){let c=pi(a,so),l=new ht(jv(1.7,1.1,1.7,a+3),n);l.position.set(a,c+.12,so),l.rotation.y=a*.07+.12;let h=new ht(new oe(.05,.05,.3,10),i);h.position.set(a,c+.72,so),o.add(l,h)}o.traverse(a=>{a.castShadow=a.receiveShadow=!0}),e.scene.add(o),this.hid.push(o),this.thin=[0,1].map(()=>new Ue(e,.012,"#C9BE93",40)),this.tail=[0,1].map(()=>new Ue(e,.012,"#A9A578",30)),this.fat=[0,1].map(()=>new Ue(e,.034,"#777350",56));for(let a of[...this.fat,...this.tail,...this.thin])this.hid.push(a.e);this.shell=new He(new Hi(.034,1),e.solid(At("#26282B",{roughness:.35}),{key:"boat"}),220),this.shell.castShadow=!0,this.shell.frustumCulled=!1,e.scene.add(this.shell),this.hid.push(this.shell);for(let a of[-7.35,7.45])for(let c of[-1,1]){let l=new Ue(e,.03,"#777350",30);l.set(Je(T(a+c*.35,1.15,-13),T(a*1.01+c*.2,pi(a,so)+.8,so),.5)),this.hid.push(l.e)}this.wb=[0,1].map(()=>new Ci(e,this.fat[0].e.material,.03)),this.H.userData.ring(1.35),this.H.userData.ring(-1.35)}lines(t){let e=t>0?"ימין":"שמאל";return[[0,"הסקיפר: ״כאן יש מורינג, אז לא מורידים עוגן.״"],[ro+1.6,"נסוגים לאט אל הרציף. הפנדרים כבר בחוץ."],[oo-1.4,`קודם מאחור: חבל ${e}, בצד הרוח.`],[Ws+.2,"שני החבלים לייזי: מקיפים את העמוד וחוזרים. קושרים בלוז, עוד לא מותחים."],[Ke-.2,"עכשיו לוקחים מהרציף את החבל הדק."],[jn-.1,"הולכים איתו לחרטום, והחבל עובר מחוץ למעקה. המדחף עומד."],[kn-.1,"מושכים עד שעולה החבל העבה. יש עליו צדפים, ולכן עובדים בכפפות."],[kn+2,"החבל העבה קשור לגוש בטון על הקרקעית, וזה מה שמחזיק מלפנים."],[wn-.2,"קושרים אותו לברווז ועושים אותו דבר בצד השני."],[Qn-.2,"כל החבלים קשורים. עכשיו מותחים ומשפרים."],[qs-.2,"קשורים! אפשר להוריד את הכבש.","ok"]]}says(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין",i=r=>{for(let o=ro;o<Yi;o+=.05)if(B(Pp,Ip,D(ro,Yi,o))>-r-7)return o;return Yi};return[[0,2.2,3,"סקיפר","״העוגן נשאר למעלה!״"],[i(10),i(5)-.1,0,"ירכתיים","״10 מטר!״"],[i(5),i(3),0,"ירכתיים","״5!״"],[i(3),Yi-.5,0,"ירכתיים","״3!״"],[Yi-.4,Yi+.4,0,"ירכתיים","״עצור!״"],[oo-.4,oo+.6,3,"סקיפר",`״זרוק ${e}!״`],[Ws-.1,Ws+1.3,0,"ירכתיים",`״${e} קשור, בלוז!״`],[Er-.1,Ke-.1,1,"ירכתיים",`״${n} קשור, בלוז!״`],[Ke,ti+.2,4,"רציף","״קחו את החבל הדק!״"],[kn+.1,kn+1.7,0,"חרטום","״מושכים!״"],[Xs-1.4,Xs,0,"חרטום","״החבל העבה אצלי!״"],[wn-.1,wn+1.3,0,"חרטום",`״${e} קשור!״`],[wn+Ri-.1,wn+Ri+1.2,1,"חרטום",`״${n} קשור!״`],[Qn,qs-.6,3,"סקיפר","״עכשיו מותחים!״"],[qs-.3,qs+2,3,"סקיפר","״קשורים! אפשר לרדת.״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P,o=this.kind==="crew";n.time.value=e,this.poses(e);let a=D(ro,Yi,t),c=D(Qn,Qn+1.4,t),l=B(B(Pp,Ip,a),Kv,D(wn,wn+2,t))+.35*c,h=D(5,sc+.4,t)*(1-D(sc+.6,Ws,t)),d=-i*.5*h,f=this.place(d,Math.sin(e*1.05)*.025,l,i*.03*h,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.007),u=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),this.fenders(t,-1,e);let g=(w,E,A,C,M)=>this.stand(w,f,E,A,C,M,u),y=this.pose,m=r[0],p=r[1],v=r[4];r[2].pose({l:[.5,.1,.5],r:[.5,.1,.5],sit:.235,look:Math.sin(e*.4)*.4}),g(r[2],0,1.93,-2.58,0);let x=D(1,2,t)*(1-D(Er,Ke,t));this.helm(f,u,x),this.gw.visible=!1,n.U.wash.value.set(d,l,D(ro,ro+.8,t)*(1-D(Yi-.4,Yi+.8,t))+.45*D(Qn,Qn+.4,t)*(1-D(Qn+1.2,Qn+2,t)),0);let _=[i,-i],b=(w,E,A)=>{let C=bn(jn,la,A),M=B(5.32,-4.75,C),S=E*(C<.12?B(2.66,2.93,C/.12):C>.88?B(2.93,2.62,(C-.88)/.12):2.93),P=1.77+.15*C,U=C>0&&C<1,I=E>0?1:-1;if(A<jn){let L=D(Ke,ti,A);return w.pose({l:[B(.2,.85,L),.1,.25],r:[B(.2,.95,L),.05,.2],lean:B(0,.42,L),crouch:.25*L}),g(w,E*2.66,1.77,5.32,Math.PI)}if(A<kn-.2){let L=D(jn,jn+.5,A);return w.pose({l:[.75,.05,.75],r:[.62,.12,.85],twist:-I*.35,lean:.08}),g(w,S,P,M,B(Math.PI,0,L)*I)}let z=-I*.62;w.pose(A<Xs?y.haul(A*1.25):A<wn+.6?y.tie:y.idle),g(w,E*2.62,1.92,-4.75,A<Xs?z*.6:(A<wn+.6,0))};if(this.sterns(t,e,f,u,{h1:oo,c1:sc,k1:Ws,h2:Hl,c2:td,k2:Er,a0:Ke,b0:Ke+Ri,q0:Er-.55,end:B(.3,.04,c)}),t>=Ke&&b(m,_[0],t),t>=Ke+Ri&&b(p,_[1],t-Ri),t>=Er-.55){let w=bn(Er-.55,Ke-.3,t),E=D(Ke-.4,Ke+.5,t)*(1-D(ti-.1,ti+.4,t)),A=bn(ti-.05,Ke+Ri+.35,t),C=D(Ke+Ri-.3,Ke+Ri+.5,t)*(1-D(ti+Ri-.1,ti+Ri+.4,t)),M=B(B(-i*2.55,i*1.9,w),-i*1.9,A),S=w<1?1:A>0&&A<1?-1:0;v.pose(S?{go:1}:E+C>.05?{l:[B(.2,1.15,E+C),.05,.2],r:[B(.2,1.2,E+C),.05,.15],lean:.3*(E+C)}:y.idle),this.ashore(v,M,.95,S?-S*i*Math.PI/2:0)}if(this.lines2(t,e,f,m,p,v),this.ramp(D(qs-1.2,qs,t),f,i),this.kind==="skip")return this.behind(3,[[0,f(0,1,-14)],[1.2,T(0,1.4,1),1.6],[4,f(-i*4.4,1,4)],[5.6,f(i*4.4,1,4)],[oo-1,f(i*3.2,1.4,9),.9],[Hl-.6,f(-i*3.2,1.4,9),.9],[Er+.4,T(i*1.6,1.4,1),1],[jn+.6,f(i*3.4,1.6,-3),1.4],[la-.6,f(i*2.8,1.4,-8),1.2],[wn+.8,f(-i*2.8,1.4,-8),1.3],[Qn,f(0,1,-12),1.2],[qs-.4,T(0,1.6,3),1.6]],t),this.shoot();if(o){let w=this.head(m),E=this.head(v).add(T(0,-.85,0)),A=f(i*3.4,.3,-9.5);return this.eyes(m,w,this.gaze([[0,T(0,2.2,2)],[3.4,f(i*4.3,.2,2.5)],[4.9,T(i*1.5,1.4,0)],[oo-1.4,E,.7],[sc+.5,T(i*3.2,1.5,.7),.5],[Ws-.9,T(i*3.7,1.1,1.6),.6],[Ws+.4,f(-i*2.6,2.3,5.3),.7],[td,T(-i*3.4,1.9,1),.7],[Ke-1,T(i*1.9,1.3,.9),.7],[jn-.1,f(i*3.6,1.5,-3),.8],[la-1.4,f(i*3.6,.9,-8.5),1],[kn,A,.6],[Xs-.2,f(i*2.7,1.7,-5.9),.5],[wn+.7,f(-i*2.6,2.2,-5.2),.9],[Qn,T(0,2.2,2),1.6]],t,w),13,i*B(1.12,-1.2,D(jn-.4,jn+1.4,t)),2.9,B(.05,.45,D(jn,la,t))),this.shoot()}this.path([[0,[i*10.5,5.4,-40],[0,1.6,-24]],[4.4,[i*9.6,3.6,-20],[i*1,1.5,-12]],[Yi,[i*7.4,3.3,4.6],[i*2.6,2.3,-3.8]],[Ws+.1,[i*8.2,3,3.6],[i*3,1.85,-1.3]],[(Ws+Hl)/2,[i*.6,4.3,7.4],[0,2,-3.6]],[Hl+.1,[-i*7.6,3.3,4.8],[-i*2.8,2.1,-1.8]],[Er,[-i*7,3.3,4.9],[-i*2.2,1.9,-1.4]],[Ke,[i*7,3.5,6],[i*2.2,1.7,-.8]],[jn+.2,[i*6.6,5.6,-.6],[i*2.5,1.7,-4.6]],[jn+2,[i*5.8,6.8,-10.5],[i*2.4,1.6,-10]],[la,[i*8.6,3.3,-19.4],[i*2.4,1.5,-13]],[kn+1.4,[i*7.6,2.6,-20.4],[i*2.2,1.1,-14]],[kn+2.3,[i*6.6,-1.3,-29.5],[i*.8,-2.4,-24]],[wn-.4,[i*4.4,-2.7,-36.4],[0,-3,-28]],[wn+.5,[i*2.6,-2.3,-36.6],[0,-3.3,-30]],[wn+1.8,[-i*7,3,-22.6],[-i*1.8,1.4,-14]],[Qn,[-i*7.8,3.6,-20],[-i*1.6,1.5,-12]],[qs,[-i*8.4,5.4,5.4],[0,1.4,-7]],[qs+1,[-i*8.2,5,5.2],[0,1.4,-6]],[Wl,[-i*11,9.6,-29],[0,.6,-9]]],t,B(13,17,D(Qn,Wl,t))),this.shoot()}lines2(t,e,n,i,r,o){let a=this.w,c=new Gt,l=new se,h=0;[[a,0,i],[-a,Ri,r]].forEach(([d,f,u],g)=>{let y=t-f,m=T(d*1.35,cn+.15,.44),p=this.block.clone().add(T(d*.16,0,.06)),v=n(d*2.67,2.05,-5.35),x=m,_=D(Ke-.1,Ke+.55,y),b=D(ti-.25,ti+.05,y);o&&y>Ke-.1&&y<ti+.1&&(x=m.clone().lerp(o.hand(1),_)),u&&y>ti-.25&&(x=x.clone().lerp(u.hand(0),b));let w=D(Xs,wn,y);u&&y>Xs&&(x=u.hand(0).lerp(v,w)),this.wb[g].at(v.clone().add(T(0,-.09,0)),this.b.rotation.y,w>.97);let E=D(kn,kn+1.5,y),A=D(kn+1.4,Xs,y)*.8+.2*D(Qn,Qn+1.4,t),C=x.clone(),M=u?D(ti-.1,jn+.2,y)*(1-w):0;if(M>0){let G=this.b.worldToLocal(x.clone());x=x.clone().lerp(n(d*(G.z<-3?B(3.46,3.02,(-3-G.z)/2):3.46),2.62,G.z-.12),M)}let S=M>.01?.05:0,P=G=>V=>V<S?C.clone().lerp(x,V/S):G((V-S)/(1-S)),U=p.clone().sub(x),I=Math.hypot(U.x,U.z),z=B(.8,0,D(jn,kn+1.5,y)*.55+.45*E),L=G=>{let V=x.clone().lerp(p,G),$=G*I,tt=pi(V.x,V.z)+.05,ut=tt+(x.y-tt)*Math.exp(-Math.pow($/B(1.1,3.2,D(la,kn+1,y)),1.35)),J=V.y-B(1.2,.3,A)*4*G*(1-G)*.5+Math.sin(e*1.05-G*2)*.02,X=(1-A)*Math.sin(G*17+g*2)*.42*Math.sin(G*3.14);return V.y=B(B(tt,ut,1-D(.86,1,G)),Math.max(tt,J),D(0,.7,A))+(1-A)*D(.9,1,G)*(p.y-tt)*.9,V.x+=X,V.z+=X*.3,V};this.thin[g].e.visible=z>.01,z>.01&&this.thin[g].set(P(G=>L(G*z))),this.fat[g].set(z>.01?G=>L(z+(1-z)*G):P(L));let k=y>ti-.2;if(this.tail[g].e.visible=k,k){let G=L(Math.max(.02+.33*D(kn+1,Xs,y),z));this.tail[g].set(V=>{let $=m.clone().lerp(G,V),tt=pi($.x,$.z)+.05;return $.y=Math.max(tt,B($.y,Math.max(tt,-1.9),Math.pow(Math.sin(V*3.14),.45))),$.x+=Math.sin(V*9+g)*.25*Math.sin(V*3.14),$})}for(let G=0;G<110;G++){let V=z+(1-z)*((G+.5)/110),$=L(V),tt=G*2.4;$.x+=Math.cos(tt)*.036,$.y+=Math.sin(tt)*.036,l.set(Math.sin(tt*3),Math.cos(tt),Math.sin(tt),1).normalize();let ut=.55+.75*(Math.sin(G*7.7)*.5+.5);c.compose($,l,T(ut*.8,ut*1.3,ut*.8)),this.shell.setMatrixAt(h++,c)}}),this.shell.instanceMatrix.needsUpdate=!0}};Object.assign(ao,{KIND:ln,ROLE:["rope"],views:1,ENTER:{rope:7.4},END:Wl,STOPS:[.7,5.5,10.2,14,16.5,19.5,22.6,25.4,27.4,33.2],AT:{hit:-1,in:-1,go:0,pull:kn,lay:[ro,Yi-1],lay0:"wash",more:[[oo,"call"],[sc+.6,"cleat"],[td+.6,"cleat"],[ti,"rope"],[wn,"cleat"],[wn+Ri,"cleat"]]},first:"up",title:"נקשרים במורינג",wait:"נכנסים למורינג",warm:[2,9,24,Wl+1]});var $s=8.6,Tr=9,Zs=10,Gn=11.6,ps=13.2,rc=14.2,gn=15.6,co=18.2,oc=19.2,hn=20.5,Ar=24.2,ac=25.2,Ys=26.5,gs=27.4,ms=30.6,cc=34.4,ha=[.4,-1.5,8.6,-8.6],Qv=.25,Cr=class extends ds{build(t){let e=this.S;this.H=na(e,{...t,posts:[-19,-13.5,13.5,19,...ha]}),this.po=ha.map(i=>T(i,cn+.38,.62));let n=-Math.PI/2;this.yachts([[17.2,11.6,3.7,"#F3F1EA","#24507A","#24507A",-2.25,n],[-17.6,12.4,3.9,"#F5F3EC","#7A2F2A","#E9E1CC",-2.35,n],[31,11,3.6,"#1F3E5C","#E9E1CC","#2F7F78",-2.2,n],[-32,10.8,3.6,"#EDE7D8","#3A3A3A","#A8432F",-2.2,n]]),this.ours([[1,-5.55],[1,-4.55],[1,-2.3],[1,-.1],[1,2],[1,4.3]],0),this.people(),this.r3=new Ue(e,.026,"#F4F1E6",40),this.r4=new Ue(e,.026,"#F4F1E6",40),this.wr.push(new Ci(e,this.r1.e.material,.017),new Ci(e,this.r1.e.material,.017))}lines(t){return[[0,"הסקיפר: ״הפעם נעמדים עם הצד לרציף.״"],[1.5,"הרציף בצד ימין, אז כל הפנדרים בימין, בגובה הרציף."],[3.1,"שני פנדרים בחרטום: אחד בקצה ואחד בפינה שעליה הסירה מסתובבת."],[5.4,"מתקרבים לאט, בזווית קטנה. החרטום מגיע ראשון."],[Tr-1,"החבל הראשון: מהחרטום אחורה. זה הספרינג הקדמי."],[Zs+.8,"גם הספרינג לייזי: מקיף את העמוד וחוזר אלינו. הוא עוצר את הסירה."],[ps-1.1,"עכשיו מהירכתיים קדימה: הספרינג האחורי."],[gn+.3,"עכשיו לא נוסעים קדימה ולא אחורה. קושרים חבל חרטום, כדי שגם לא נתרחק."],[hn+.4,"וחבל ירכתיים, מאותה סיבה."],[gs-.3,"מתיחה אחרונה: עוברים חבל אחרי חבל ומותחים מה שהתרופף."],[ms,"ארבעה חבלים, והסירה לא זזה. קשורים!","ok"]]}says(){return[[0,1.9,3,"סקיפר","״פנדרים בימין!״"],[4.4,6,0,"חרטום","״5 מטר לרציף!״"],[6,7.2,0,"חרטום","״3!״"],[7.2,$s,0,"חרטום","״1!״"],[Tr-.7,Tr+.4,3,"סקיפר","״ספרינג קדמי!״"],[Gn-.1,Gn+1.4,0,"חרטום","״קשור!״"],[ps-.9,ps+.4,3,"סקיפר","״ספרינג אחורי!״"],[gn-.1,gn+1.4,1,"ירכתיים","״קשור!״"],[co-1,co+.3,3,"סקיפר","״חבל חרטום!״"],[hn-.1,hn+1.4,0,"חרטום","״חרטום קשור!״"],[Ar-1,Ar+.3,3,"סקיפר","״חבל ירכתיים!״"],[Ys-.1,Ys+1.2,1,"ירכתיים","״ירכתיים קשור!״"],[gs-.1,gs+1.5,3,"סקיפר","״מתיחה אחרונה!״"],[ms-.5,ms+.7,0,"חרטום","״הכול מתוח!״"],[ms+.8,ms+3,3,"סקיפר","״סיימנו!״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P;n.time.value=e,this.poses(e);let o=Ft((t-.4)/($s-.4)),a=1-(1-o)*(1-o)*(1-o*.25),c=D($s+.4,Gn,t),l=Qv*(1-c)*(.6+.4*D(1,5,t)),h=.16*Math.sin(D(Gn+.2,ps+1.2,t)*Math.PI),d=B(-34,-.75,a)+.75*D($s,Zs+1,t)-h*2,f=B(-15,-5.02,a)+B(0,1.26,c),u=this.place(d,Math.sin(e*1.05)*.022,f,-Math.PI/2-l,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.006),g=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),this.fenders(t,1.7,e);let y=(ot,pt,W,at,Pt)=>this.stand(ot,u,pt,W,at,Pt,g),m=this.pose,[p,v,,,x]=r,_=-Math.PI/2,b=u(2.67,2.02,-5.35),w=u(3.09,1.86,5.35);r[2].pose({l:[.5,.1,.5],r:[.5,.1,.5],sit:.235,look:Math.sin(e*.4)*.4}),y(r[2],-.6,1.93,-2.58,-.1);let E=D(.5,2,t)*(1-D(gs-1,gs,t));r[3].pose({l:[.92,.1,.45],r:[.35,.12,.5],twist:-.35*E,look:-.5*E}),y(r[3],1.15,3.44,2.02,0),n.U.wash.value.set(0,-60,0,0);let A=(ot,pt=0)=>y(ot,2.45,1.9,-4.35,B(Math.PI+.75,_+.35,pt)),C=(ot,pt=0)=>y(ot,3,1.77,4.6,B(-.8,_-.3,pt));if(p.pose(t<Tr-1.1?m.hold:t<gn+.8?m.work(t,Tr,Zs,Gn):t<co-1.1?m.hold:m.work(t,co,oc,hn)),A(p,D(gn,gn+1,t)),v.pose(t<ps-1.1?m.hold:t<hn+.8?m.work(t,ps,rc,gn):t<Ar-1.1?m.hold:m.work(t,Ar,ac,Ys)),C(v,D(hn+.6,hn+1.6,t)),t>gs&&t<ms-.4)for(let[ot,pt]of[[p,A],[v,C]])ot.pose(t<ms-1?m.haul(t*1.1+(ot===v?1.3:0)):m.tie),pt(ot,1);let M=[ha[0]+.75,ha[1]-.75,ha[2]-.75,ha[3]+.75],S=[[Gn-.7,ps-.9],[gn-.7,co-.2],[hn-.7,Ar+.1]],P=[Zs,rc,oc,ac],U=[Gn,gn,hn,Ys],I=M[0],z=0;S.forEach(([ot,pt],W)=>{let at=bn(ot,pt,t);I=B(I,M[W+1],at),at>0&&at<1&&(z=Math.sign(M[W+1]-M[W]))});let L=Math.max(...P.map(ot=>D(ot-.9,ot-.1,t)*(1-D(ot+.2,ot+.5,t)))),k=P.some((ot,pt)=>t>ot+.3&&t<U[pt]-.7);x.pose(z?{go:1}:L>.05?{l:[B(.2,1.75,L),.12,.25],r:[B(.2,1.85,L),.12,.2],lean:-.06}:k?m.tie:t>4&&t<$s-1?{l:[.1,.1,.3],r:[2.6,.35+Math.sin(e*5)*.25,.2]}:m.idle);let G=P.findIndex((ot,pt)=>t<U[pt]+.2),V=[-.75,.7,-.5,.5][Math.max(0,G)];this.ashore(x,I,k?1.12:1.25,z?-z*Math.PI/2:k?[.9,-.9,-.9,.9][Math.max(0,G)]:V);let $=(ot,pt,W,at,Pt,Rt,O,ft,it)=>this.line(ot,pt,W,at,{T:t,t:e,h:Rt,c:O,k:ft,cl:it,po:this.po[Pt],ph:x,side:1,end:B(.05,.012,D(gs+.4,ms-.6,t))}),tt=this.co[0],ut=this.co[1],J={visible:0,position:T(0,0,0)};$(this.r1,tt,p,"e1",0,Tr,Zs,Gn,b),$(this.r2,ut,v,"e2",1,ps,rc,gn,w),t>gn+.8?$(this.r3,tt,p,"e3",2,co,oc,hn,b.clone().add(T(0,.02,0))):this.r3.set(()=>T(0,-9,0)),t>hn+.8?$(this.r4,ut,v,"e4",3,Ar,ac,Ys,w.clone().add(T(0,.02,0))):this.r4.set(()=>T(0,-9,0));let X=[Gn,gn,hn,Ys],j=[b,w,b,w];if(this.wr.forEach((ot,pt)=>ot.at(j[pt].clone().add(T(0,(pt>1?.035:0)-.05,0)),g,t>X[pt])),this.kind==="skip")return this.behind(3,[[0,u(0,1,-14)],[2,u(4.5,1.2,-7),1.4],[$s-1.6,u(4.2,1.4,-6),1],[Zs+.6,u(4,1.3,-4.4),.8],[ps-.6,u(4,1.3,5),1.6],[gn+.6,u(4,1.3,-7),1.8],[hn+.6,u(4,1.3,6.5),1.8],[gs,u(5,2,-6),1.8]],t,{side:-1}),this.shoot();if(this.kind==="crew"){let ot=D(Gn+.4,Gn+1.6,t)*(1-D(gn+.3,gn+1.6,t))+D(hn+.4,hn+1.8,t),pt=this.head(p).lerp(this.head(v),ot),W=this.head(x).add(T(0,-.8,0)),at=Pt=>this.po[Pt].clone().add(T(0,.5,.2));return pt.y+=Math.sin(ot*Math.PI)*.4,this.eyes(ot>.5?v:p,pt,this.gaze([[0,T(6,1.6,1)],[2.4,u(4.2,.3,-2.6)],[4.4,T(4,1.6,1.4)],[Tr-1.6,W,.7],[Zs+.5,at(0),.5],[Gn-1,b.clone().lerp(at(0),.25),.6],[Gn+.6,W,1],[rc+.5,at(1),.5],[gn-1,w.clone().lerp(at(1),.25),.6],[gn+.6,W,1],[oc+.5,at(2),.5],[hn-.9,b.clone().lerp(at(2),.3),.6],[hn+.6,W,1],[ac+.5,at(3),.5],[Ys-.9,w.clone().lerp(at(3),.3),.6],[Ys+.6,T(3,2,1),1.4]],t,pt),13,B(-1,1.1,D(hn+1.2,Ar-.8,t))),this.shoot()}this.path([[0,[-21,8.4,-37],[-33,1.4,-14]],[4.2,[1.5,3.6,5.8],[-10,2.4,-7]],[$s,[10.4,3.2,4.8],[3.2,2.2,-2.4]],[Zs+.2,[8.4,3,4.6],[2.6,2,-1.8]],[Gn,[7,2.9,5],[1.6,1.9,-1.6]],[ps-.5,[-8,3,4.8],[-2.8,2,-1.6]],[gn,[-7.2,2.9,4.8],[-2.4,1.9,-1.6]],[co-.4,[12.8,3.1,4.8],[6.2,2,-1.3]],[hn,[12.2,3,4.8],[6.4,1.9,-1.1]],[Ar-.5,[-13,3.1,4.8],[-6.4,2,-1.3]],[Ys,[-12.2,3,4.8],[-6.4,1.9,-1.1]],[gs+1.6,[-9,4.2,7.2],[-3.5,1.6,-1.6]],[ms-.6,[7.6,3.8,6.8],[3,1.7,-1.6]],[cc,[.6,7.4,9.6],[0,1.2,-2]]],t,B(13,16,D(ms,cc,t))),this.shoot()}};Object.assign(Cr,{KIND:ln,ROLE:["rope"],views:1,ENTER:{rope:7.6},END:cc,STOPS:[.8,2.8,6.6,9.6,11.4,14.8,19.8,25.8,gs+1.6,cc-.4],AT:{hit:$s+.5,in:-1,go:0,pull:Gn-.8,lay:[.4,$s-1],lay0:"wash",more:[[Tr,"call"],[Zs+.6,"cleat"],[rc+.6,"cleat"],[oc+.6,"cleat"],[ac+.6,"cleat"]]},first:"up",title:"עומדים לצד הרציף",wait:"לונג סייד",warm:[2,9,16,cc+1]});var Lp=(s,t)=>Math.sin(s*.31+1.3)*Math.cos(t*.27+.4)*.5+Math.sin(s*.83+t*.61)*.25+Math.sin(s*1.9-t*1.6+2)*.13,xs=s=>1.2+Math.sin(s*.21+.6)*1.1+Math.sin(s*.57)*.5-Math.pow(Math.max(0,Math.abs(s)-13)/9,1.7)*7,Sn=(s,t)=>{let e=t-xs(s),n=D(12,30,Math.abs(s));if(e<0){let c=-e;return-(5.9*(1-Math.exp(-c*B(.115,.26,n)))+Math.min(3.2,c*.03))+Lp(s*.7,t*.7)*.22*D(0,6,c)}let i=B(.16,.62,n),r=e*i+Math.pow(Math.max(0,e-B(5.5,1.5,n)),1.05)*B(.34,.22,n),o=17+7*Math.sin(s*.043+.8)+4*Math.sin(s*.11+t*.02);return o*(1-Math.exp(-r/o))+Lp(s,t)*D(1,9,e)*1.1+Math.sin(s*.16+t*.09)*D(8,26,e)*1.7};function Dp(s,t={}){let e=new Xt,n=Jn(77);{let f=t.low?100:140,u=t.low?90:120,g=[],y=[];for(let v=0;v<=u;v++)for(let x=0;x<=f;x++){let _=x/f*2-1,b=v/u,w=Math.sign(_)*Math.pow(Math.abs(_),1.55)*130,E=b<.62?B(-150,-14,Math.pow(b/.62,.62)):B(-14,95,Math.pow((b-.62)/.38,1.7));if(g.push(w,Sn(w,E),E),x&&v){let A=v*(f+1)+x;y.push(A,A-f-2,A-1,A,A-f-1,A-f-2)}}let m=s.solid(new Ae({color:"#fff",roughness:1,side:ie}),{key:"cove",env:.85,col:`vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix);if(!gl_FrontFacing)wn=-wn;vec4 a=texture2D(tR,vW.xz*.033),b=texture2D(tR,vW.xz*.21),c=texture2D(tR,vW.xz*1.3),e=texture2D(tR,vW.xz*.52+.3);float h=vW.y,sl=clamp(wn.y,0.,1.);
    vec3 sand=vec3(.66,.565,.40)*(.82+.30*c.a),peb=mix(vec3(.62,.58,.50),vec3(.40,.37,.32),smoothstep(.35,.75,c.b))*(.75+.5*c.a),lime=mix(vec3(.62,.585,.51),vec3(.36,.33,.28),b.a*.8)*(.62+.62*c.a),soil=mix(vec3(.36,.25,.15),vec3(.52,.44,.30),b.b),bush=mix(vec3(.042,.082,.030),vec3(.145,.180,.075),clamp(c.b*.7+e.a*.55-.12,0.,1.));bush=mix(bush,vec3(.34,.29,.15)*(.7+.5*c.a),smoothstep(.50,.72,a.a*.45+e.b*.55)*.75);
    float weed=smoothstep(.55,.75,a.b*.6+b.b*.45)*smoothstep(-1.6,-3.0,h)*.92;vec3 g=mix(sand,vec3(.055,.085,.045)*(.6+c.a),weed);float st=smoothstep(.62,.40,sl);g=mix(g,lime*.8,st*step(h,0.));
    vec3 up=mix(peb,lime,smoothstep(.55,1.6,h+b.a*1.2));float gr=smoothstep(2.0,4.2,h+a.b*2.2)*smoothstep(.52,.72,sl+e.b*.25)*smoothstep(.20,.44,e.b*.65+b.a*.45);up=mix(up,soil,smoothstep(1.8,3.6,h)*.6*smoothstep(.5,.8,sl));up=mix(up,bush,gr);
    /* where it is steep the stone is laid on from the side, or it would run down in streaks: pale limestone in layers, rust where water ran */vec2 cq=abs(wn.x)>abs(wn.z)?vW.zy:vW.xy;vec4 k1=texture2D(tR,cq*vec2(.07,.13)),k2=texture2D(tR,cq*vec2(.34,.62)+k1.xy*.12);float stp=smoothstep(.74,.52,sl+(k2.a-.5)*.26)*smoothstep(.2,.9,h);vec3 cl=mix(vec3(.64,.595,.50),vec3(.34,.295,.235),smoothstep(.34,.72,k1.a*.55+k2.b*.5))*(.55+.75*k2.a);cl=mix(cl,vec3(.50,.32,.18)*(.6+.5*k2.a),smoothstep(.62,.80,k1.b)*.45);cl*=.80+.24*smoothstep(-.4,.5,sin(h*2.3+k1.b*7.+k2.a*2.));up=mix(up,cl,stp);
    diffuseColor.rgb=mix(g,up,smoothstep(-.12,.10,h));diffuseColor.rgb*=mix(1.,.52,smoothstep(.28,.02,abs(h-.04)));`,nor:"normal=normalize(normal+vec3((c.xy*2.-1.)*.30+(b.xy*2.-1.)*.18,0.)*(1.-stp)+vec3((k2.xy*2.-1.)*.75+(k1.xy*2.-1.)*.5,0.)*stp);",rough:"roughnessFactor=mix(1.,.35,smoothstep(.22,.02,abs(vW.y-.05)));"}),p=new ht(We(g,y),m);p.receiveShadow=!0,e.add(p)}let i=s.solid(new Ae({color:"#D8D0BD",roughness:.95}),{key:"rock",env:.85,col:"{vec4 a=texture2D(tR,vW.xz*.45+vW.y*.37),b=texture2D(tR,vW.xy*1.4+vW.z*.8);diffuseColor.rgb*=(.42+.52*a.a)*(.70+.5*b.a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.36,.18)*(.5+b.a),smoothstep(.55,.8,a.b)*.35);float w=smoothstep(.30,.05,vW.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.095,.055)*(.5+b.a),w*.80);}",nor:"{vec2 r=texture2D(tR,vW.xy*.9+vW.z*.6).xy*2.-1.;vec2 r2=texture2D(tR,vW.xz*2.6+vW.y*1.9).xy*2.-1.;normal=normalize(normal+vec3(r*.62+r2*.34,0.));}",rough:"roughnessFactor=mix(.95,.30,smoothstep(.30,.05,vW.y));"}),r=(f,u=3)=>{let g=new Hi(1,u),y=g.attributes.position;for(let m=0;m<y.count;m++){let p=T(y.getX(m),y.getY(m),y.getZ(m)),v=1+.17*Math.sin(p.x*3.1+f)*Math.cos(p.y*2.7+f*2)+.12*Math.sin(p.z*5.3+f*3+p.x*2)+.05*Math.sin(p.y*11+p.x*9+f),x=Math.round(v*7)/7*.55+v*.45;y.setXYZ(m,p.x*x,p.y*x,p.z*x)}return Qa(Ul((g.deleteAttribute("uv"),g.deleteAttribute("normal"),g),.001).toNonIndexed(),.42)},o=new Gt,a=new se;for(let f=0;f<4;f++){let u=t.low?26:44,g=new He(r(f*1.7+.4,2),i,u);for(let y=0;y<u;y++){let m=n()*2-1,p=Math.sign(m)*(3+Math.pow(Math.abs(m),.8)*27),v=n(),x=D(9,20,Math.abs(p)),_=B(.18,.62,v*v)*(1+x*1.9),b=xs(p)+(n()*3.6-1.9)*(1+x*.6)-x*.6;a.set(n()-.5,n()*2-1,n()-.5,1).normalize();let w=Math.abs(Math.abs(p)-8.6)<2.3?.45:1;o.compose(T(p,Sn(p,b)+_*.18,b),a,T(_*(1+n()*.5)*w,_*(.62+n()*.4)*w,_*(1+n()*.4)*w)),g.setMatrixAt(y,o)}g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,e.add(g)}let c=[-1,1].map(f=>{let u=f*8.6,g=xs(u)+.35,y=Sn(u,g),m=new Xt,p=new ht(r(f+3.2,4),i);p.scale.set(.6,.92,.58),p.position.y=.5,p.rotation.y=f;let v=new ht(r(f+5,3),i);v.scale.set(1.35,.42,1.15),v.position.set(f*.2,-.02,.25),m.add(p,v),m.position.set(u,y,g),m.traverse(E=>{E.castShadow=E.receiveShadow=!0}),e.add(m);let x=Array(32).fill(.3),_=p.geometry.attributes.position;m.updateMatrixWorld(!0);let b=T(0,0,0);for(let E=0;E<_.count;E++)if(b.fromBufferAttribute(_,E).applyMatrix4(p.matrixWorld),Math.abs(b.y-y-.62)<.2){let A=Math.floor((Math.atan2(b.z-g,b.x-u)/6.2832+1)%1*32),C=Math.hypot(b.x-u,b.z-g);x[A]=Math.max(x[A],C)}let w=T(u,y+.62,g);return w.R=E=>{let A=(E/6.2832%1+1)%1*32,C=Math.floor(A),M=A-C;return B(Math.max(x[C%32],(x[(C+31)%32]+x[(C+1)%32])/2),Math.max(x[(C+1)%32],(x[C%32]+x[(C+2)%32])/2),M)+.02},w}),l=new no(n),h=(f,u)=>u>xs(f)+13,d=(f,u,g)=>{let y=Sn(f,u)-.2,m=(n()-.5)*.5,p=["#5E7C38","#68863E","#4F6E33"][Math.floor(n()*3)],v=h(f,u);l.trunk(f+m*.5,y,u,.06*g,.15*g,3.6*g,-m*.28,"#8A6A4E");for(let x=0;x<9;x++){let _=x*2.4+n(),b=x>6,w=x?(b?.95:1.12)*g*(.6+n()*.5):0;l.blob(f+m*(b?.7:1)+Math.cos(_)*w,y+(b?2.55+n()*.4:3.4+x%3*.42+n()*.3)*g,u+Math.sin(_)*w,(b?.58:.92-.05*x)*g,b?"#4F6A33":p,{kind:2,flat:.55,n:t.low||v?b?9:12:b?15:22,size:v?.98:.74})}};for(let f=0;f<(t.low?22:88);f++){let u=n()*2-1,g=u*56,y=xs(g)+5+n()*34+Math.abs(u)*3;d(g,y,1+n()*.7)}d(-13.5,xs(-13.5)+4.2,1.15),d(12.8,xs(12.8)+4.4,1.3),d(4.6,xs(4.6)+9,1.2);for(let f=0;f<(t.low?80:420);f++){let u=(n()*2-1)*54,g=xs(u)+3.4+Math.pow(n(),1.2)*40,y=.35+n()*.75;l.blob(u,Sn(u,g)+y*.12,g,y,["#667A3C","#7A8A48","#587238","#87884C","#657F3E"][f%5],{flat:.66,n:h(u,g)?9:20,size:h(u,g)?.9:.66})}e.add(l.mesh(Ku(s)));{let f=new Ie,u=-17,g=xs(-17)+17,y=Sn(u,g)-.6;f.box(4.2,3.4,5.6,"#FBF8F1",u,y,g),f.add(new oe(1.35,1.35,.9,20),"#FBF8F1",u,y+3.8,g),f.add(new ce(1.42,24,12,0,6.2832,0,1.5708),"#2F6FB0",u,y+4.2,g),f.box(.08,.8,.08,"#fff",u,y+5.6,g),f.box(.42,.08,.08,"#fff",u,y+6.05,g),f.box(.9,1.8,.1,"#2C6E9B",u,y,g-2.84),e.add(f.mesh(s.solid(new Ae({vertexColors:!0,roughness:.9}),{key:"plain"})))}return s.scene.add(e),e.userData.ties=c,e}function Xl(s){let t=new Xt,e=s.solid(At("#C9CED0",{roughness:.5}),{key:"boat"}),n=s.solid(At("#4A5357",{roughness:.8}),{key:"boat"}),i=s.solid(At("#23282B",{roughness:.35}),{key:"boat"}),r=s.solid(At("#B98F5C",{roughness:.7}),{key:"boat"}),o=g=>[T(g*.66,.3,1.42),T(g*.67,.3,.9),T(g*.67,.31,0),T(g*.62,.34,-.75),T(g*.36,.42,-1.33),T(0,.47,-1.55)];for(let g of[-1,1]){t.add(fi(o(g),.215,e,30,14));let y=new ht(new ce(.215,14,10),e);y.scale.z=1.5,y.position.set(g*.66,.3,1.42),t.add(y),t.add(fi(o(g).map(m=>m.clone().add(T(g*.17,.1,0))),.02,n,26,6))}let a=rn(.52,-1.15,1.25,.1,.16,.35,n);t.add(a);let c=new ht(new re(1,.42,.06),r);c.position.set(0,.36,1.27),t.add(c);let l=new ht(new re(1.12,.05,.26),r);l.position.set(0,.46,.3),t.add(l);let h=new Xt,d=new ht(new Bs(.13,.14,6,14),i);d.scale.set(.95,1,1.35),d.position.set(0,.8,.1);let f=new ht(new re(.1,.72,.16),i);f.position.set(0,.34,.1);let u=new ht(new oe(.09,.09,.05,12),i);return u.rotation.x=Math.PI/2,u.position.set(0,-.08,.18),h.add(d,f,u,Ht(T(0,.72,0),T(0,.74,-.48),.022,i,8)),h.position.set(0,0,1.33),t.add(h),t.traverse(g=>{g.castShadow=g.receiveShadow=!0}),s.scene.add(Mn(t,s)),t}var ed=-57,ql=-47,Yl=-17.6,Vn=1.6,un=8.2,vs=12.6,lc=14.4,Hn=12.4,In=16.2,ni=17.9,Le=25.4,ei=28.4,Zi=30.4,_s=30.8,bs=34.8,Pi=38.4,ys=41.8,Ii=43.4,Me=44.6,Ms=55.6,lo=60.8,Np=3.7,Fp=(s,t,e,n,i)=>{let r=i*i,o=r*i;return(2*o-3*r+1)*s+(o-2*r+i)*e+(3*r-2*o)*t+(o-r)*n},Up=s=>s<=Hn?ed:s<In?Fp(ed,ql,0,Np*(In-Hn),(s-Hn)/(In-Hn)):s<Le?Fp(ql,Yl,Np*(Le-In),0,(s-In)/(Le-In)):Yl,ii=class extends ds{bedAt(t,e){return Sn(t,e)}build(t){let e=this.S;this.G=Dp(e,t),this.ties=this.G.userData.ties,this.ours([],0),this.people(),this.ground(),this.dg=Xl(e),this.y1=new Ue(e,.022,"#EDB92A",90),this.y2=new Ue(e,.022,"#EDB92A",90),this.wy=[0,1].map(()=>new Ci(e,this.y1.e.material,.016)),this.kn=[0,1].map(()=>{let n=new Xt,i=new ht(new Pe(.075,.022,8,22),this.y1.e.material);i.scale.set(1,1.35,1),i.castShadow=!0,n.add(i);let r=new ht(new Pe(.034,.026,8,14),this.y1.e.material);return r.position.y=-.12,r.rotation.y=Math.PI/2,r.castShadow=!0,n.add(r),e.scene.add(n),n}),this.pile=new Xt;for(let n=0;n<9;n++){let i=new ht(new Pe(.25+n%3*.035,.022,7,28),this.y1.e.material);i.rotation.set(Math.PI/2+(n%2-.5)*.08,(n%3-1)*.05,0),i.position.set((n%3-1)*.02,.19+n*.034,-.55),i.castShadow=!0,this.pile.add(i)}this.dg.add(this.pile);for(let n of[this.r1,this.r2])n.e.visible=!1;for(let n of this.co)n.visible=!1}set(t,e){super.set(t,e);for(let n of[this.y1,this.y2])n&&(n.r=t==="up"?.021:.014)}alive(){let t=this.S,e=[new Sr(t,26,[5.2,-2.4,-13],[3,.6,4]),new Sr(t,22,[-6,-1.6,-6],[2.4,.4,2.4],9)],n=new ia(t,4,[0,15,-16],13);this.pod=new Vl(t),this.live=i=>{e.forEach((r,o)=>r.set(i+o*7)),n.set(i)}}dolphins(t,e){let n=this.pod;if(!n)return;let i=this.w;if(t<Ms)return n.off();t<lo?this.tE=null:this.tE??(this.tE=e);let r=t-Ms+(this.tE!=null?e-this.tE:0),o=Math.floor(r/13),a=r%13,c=o%2,l=i>0?Math.PI+.55:-.55,h=-i*.85,d=.52,f=c?12:-3;n.set(a,T(-i*10.5+h*f,0,-27.5+d*f),c?l+Math.PI:l)}floorAt(t,e){return Math.max(0,Sn(t,e))}lines(t){let e=t>0?"ימין":"שמאל";return[[0,"הסירה מחכה בחוץ. הסקיפר: ״הדינגי יוצא ראשון!״"],[Vn+.7,`כל החבל הצהוב בדינגי. נוסעים אל הסלע מ${e}, בצד הרוח.`],[un-.1,"בקצה החבל יש לולאה. הופכים אותה סביב הסלע, נמוך."],[un+2.5,"החבל עובר דרך הלולאה. מושכים, והיא נסגרת."],[vs+.1,"הדינגי זז הצידה ומחכה עם שאר החבל."],[Hn+2.2,"עכשיו נכנסת הסירה, עם הירכתיים אל החוף."],[In-.1,"״עוגן למטה, 30 מטר!״ תוך כדי נסיעה, על חול בהיר."],[ni+.9,"העומק 6 מטר ונשארים ללילה, לכן פי 5: 30 מטר שרשרת."],[Le-2.4,"השרשרת יוצאת, והסירה מגיעה ישר אל החבל."],[Le-.2,"״ניוטרל!״ והדינגי מגיש את הקצה מהצד."],[ei-.1,"מותחים וקושרים לברווז, בתוך הסירה. צד הרוח מחזיק!"],[_s-.1,"החבל השני, באותה דרך."],[bs+.2,"שוב לולאה סביב הסלע, ומושכים."],[ys-.1,"מותחים גם אותו, עד שהסירה עומדת ישר."],...this.endLines(Me,[[Ms,"המנועים כבויים, והסקיפר אומר: ״אפשר לקפוץ!״","ok"]])]}says(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין";return[[.1,2,3,"סקיפר",`״דינגי, לסלע מ${e}!״`],[un+.8,un+2.3,0,"דינגי","״נמוך, סביב הבסיס!״"],[un+3.3,vs+.6,0,"דינגי","״הלולאה סגורה!״"],[lc,lc+1.7,0,"דינגי","״מחכים לכם!״"],[In-.7,ni-.2,3,"סקיפר","״עוגן למטה, 30 מטר!״"],[ni,ni+1.4,2,"עוגן","״בקרקעית!״"],...this.metres(i=>8.4+Up(i)-ql,ni+1.4,Le,[10,15,20,25,30],2,"עוגן"),[Le,Le+1.6,3,"סקיפר","״ניוטרל!״"],[ei-.4,ei+1,4,"ירכתיים","״תפסתי!״"],[Zi-.1,Zi+1.7,4,"ירכתיים",`״${e} קשור!״`],[_s,_s+1.8,3,"סקיפר",`״ועכשיו ${n}!״`],[Pi-.7,Pi+1,0,"דינגי","״הלולאה סגורה!״"],[Ii-.1,Ii+1.7,4,"ירכתיים",`״${n} קשור!״`],...this.endSays(Me),[Ms+.4,Ms+3,3,"סקיפר","״אפשר לקפוץ!״"]]}noose(t,e,n,i,r,{turn:o=1,shut:a=1,ten:c=1,easy:l=1,low:h=1,hand:d=null},f){let u=Math.atan2(-1,-i*.55),g=.3*(1-a),y=b=>{let w=u+i*b*6.2832,E=n.R(w)*(1-.07*a)+.02+g*(.45+.55*Math.sin(b*3.14));return T(n.x+Math.cos(w)*E,n.y-.05*Math.sin(b*6.28)+g*.35*Math.sin(b*3.14),n.z+Math.sin(w)*E)},m=y(o),p=m.distanceTo(r),v=y(0),x=r.clone().sub(v).normalize(),_=d||v;e.position.copy(d||v.clone().addScaledVector(x,.05+.05*a)),e.rotation.set(0,Math.atan2(x.x,x.z),0),t.set(b=>{if(b<.24){let P=y(b/.24*o);return b<.02?P.lerp(_,1-b/.02):P}let E=(b-.24)/(1-.24),A=m.clone().lerp(r,E),C=B(Math.min(2.6,p*.16)*l,(.05+p*.008)*h,c),M=A.y-C*4*E*(1-E),S=Math.max(.02+Math.sin(A.x*2+f)*.01,Sn(A.x,A.z)+.03);return A.x+=Math.sin(E*9+i)*.35*(1-c)*Math.sin(E*3.14)*Math.min(1,p*.1),A.y=Math.max(S,M),A})}at(t,e=t){let n=this.S,i=this.w,r=this.P,o=this.kind==="crew";n.time.value=e,this.poses(e),this.dolphins(t,e);let a=D(ei,Zi,t),c=D(ys,Ii,t),l=D(Le-2.4,ei-.6,t)*(1-a)*.7,h=this.finish(t,Me),d=Up(t)+.25*c-.42*h.pull+.1*h.k,f=-i*1.5*l+i*.25*a*(1-c),u=this.place(f,Math.sin(e*1.05)*.03,d,i*(.085*l-.02*a*(1-c)),Math.sin(e*1.05+.6)*.005,Math.sin(e*.8)*.009),g=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),this.anchorAt(t,In,ni,Le,a,ql,u),this.deckChain(h,u,e),n.U.wash.value.set(f,d,D(Hn,Hn+.9,t)*(1-D(Le-.4,Le+.8,t)),0);let y=this.pose,[m,p,v,x,_]=r,b=(_t,wt,xt,Et,Vt)=>this.stand(_t,u,wt,xt,Et,Vt,g),w=_t=>this.ties[_t>0?1:0];v.pose(t<In-1.6?y.idle:t<ni+.5?{l:[.35,.1,.4],r:[1.05,.05,.1],lean:.32,nod:.3}:t<Le?{l:[.1,.12,.3],r:[1.5+Math.sin(e*2)*.05,.5,.1],lean:.1,nod:.15,twist:-.25}:y.idle),t>Me?this.bowEnd(v,h,t,y,b):b(v,.72,1.93,-4.08,0);let E=D(Hn-1,Hn,t)*(1-D(Ii,Ii+1,t));this.helm(u,g,E);let A=w(i),C=w(-i),M=T(i*4.75,0,ed+1.6),S=T(i*3.6,0,Yl+8.2),P=T(-i*3.3,0,Yl+8.2),U=T(A.x-i*2.5,0,A.z-4.6),I=T(A.x-i*1.7,0,A.z-1.9),z=T(C.x+i*1.7,0,C.z-1.9),L=_t=>[_t.x,0,_t.z],k=(_t,wt,xt,Et,Vt=0)=>[B(_t.x,wt.x,xt)+Et,0,B(_t.z,wt.z,xt)+Vt],G=[[0,L(M)],[Vn,L(M)],[Vn+2.6,k(M,I,.36,i*1.6)],[un-1.5,k(M,I,.86,i*.8)],[un,L(I)],[vs,L(I)],[lc,L(U)],[Le+.5,L(U)],[ei-.4,L(S)],[_s,L(S)],[_s+1.6,k(S,z,.45,-i*.2,1.4)],[bs,L(z)],[Pi,L(z)],[Pi+1.6,k(z,P,.5,-i*.3)],[ys-.4,L(P)],[lo,L(P)]].map(_t=>[_t[0],_t[1],_t[1]]),V=_t=>{if(_t<=Vn){let xt=M;return T(xt.x,0,xt.z)}let wt=Hs(G,_t);return T(wt(1,0),0,wt(1,2))},$=V(t),tt=V(t+.12).sub(V(t-.12)),ut=tt.length()/.24,J=(_t=>{let wt=V(_t+.3).sub(V(_t-.3));return wt.length()>.05?Math.atan2(-wt.x,-wt.z):null});if(!this.hds||this.hds.w!==i){let _t=this.hds=[0];_t.w=i;let wt=0;for(let xt=Vn+.4;xt<lo+1;xt+=.2){let Et=J(xt);if(Et!=null){let Vt=(Et-wt)%6.2832;Vt>Math.PI&&(Vt-=6.2832),Vt<-Math.PI&&(Vt+=6.2832),wt+=Vt*.32}_t.push(wt)}}let X=Ft((t-Vn-.2)/.2,0,this.hds.length-1.001),j=Math.floor(X),ot=B(this.hds[j],this.hds[j+1]??this.hds[j],X-j)+g*(X<1?1-X:0),pt=Math.sin(e*1.9)*.022,W=this.dg;W.position.set($.x,pt-.05,$.z),W.rotation.set(Math.min(.09,ut*.022)+Math.sin(e*1.7)*.012,ot,Math.sin(e*1.4)*.02,"YXZ"),W.updateMatrixWorld(!0);let at=(_t,wt,xt)=>T(_t,wt,xt).applyMatrix4(W.matrixWorld),Pt=(_t,wt,xt,Et,Vt)=>{let Mt=at(wt,xt,Et);_t.at(Mt.x,Mt.y,Mt.z,ot+Vt)};p.pose({l:[.62,.02,.62],r:[.3,.1,.5],sit:.285,look:.45+Math.sin(e*.5)*.2}),Pt(p,-.5,.23,.86,-.6),p.reach(1,at(0,.75,.9));let Rt=D(un,un+1,t)*(1-D(vs-.9,vs,t)),O=D(bs,bs+1,t)*(1-D(Pi-.9,Pi,t)),ft=Math.max(Rt,O),it=Rt>=O?i:-i,mt=w(it),lt=Sn(mt.x-it*.35,mt.z-1.08),It=T(mt.x-it*.35,lt,mt.z-1.08),Lt=Math.atan2(-(mt.x-It.x),-(mt.z-It.z)),dt=t>Vn&&t<ys?{l:[.85,.02,.55],r:[.75,.06,.7],sit:.255,wide:.1}:{l:[.4,.1,.7],r:[.4,.1,.7],sit:.255,wide:.1};m.pose(ft>.5?{l:[1.12+.2*Math.sin(e*4),.03,.42],r:[1.12-.2*Math.sin(e*4),.03,.42],lean:.24,nod:.2,wide:.12}:dt);{let _t=at(.1,.23,.3);if(ft>.01){let wt=ft;m.at(B(_t.x,It.x,wt),B(_t.y,It.y,wt)+Math.sin(wt*3.14)*.25,B(_t.z,It.z,wt),Lt)}else Pt(m,.1,.23,.3,0)}let Nt=bn(Zi+.2,_s+3,t),N=B(i*2.66,-i*2.66,Nt),R=this.around(N),K=Nt>0&&Nt<1,st=(_t,wt,xt)=>_t<wt-.9?y.idle:_t<wt?{l:[.95,.1,.2],r:[1.1,.1,.15],lean:.45,crouch:.2}:_t<xt-.7?y.haul(_t):_t<xt+.4?y.tie:y.idle;_.pose(K?{go:1}:t<Zi+.2?st(t,ei,Zi):t>Me+2.4&&t<Me+4.3?y.haul(t*1.2):t<Me+4.7&&t>=Me+4.3?y.tie:st(t,ys,Ii)),b(_,N,1.77,R,K?i*Math.PI/2:Math.PI);let vt=(_t,wt,xt,Et,Vt,Mt,de,qt,kt,Ut)=>{let zt=t>Mt+.5;if(_t.e.visible=zt,wt.visible=zt,xt.at(Ut.clone().add(T(0,-.05,0)),g,t>kt),!zt)return;let te=D(qt+.3,kt,t),$t=D(qt-.7,qt,t),le=t<qt-.7?m.hand(1):m.hand(1).lerp(_.hand(0),$t),Y=te>.9?le.clone().lerp(Ut,D(kt-.35,kt,t)):le;this.noose(_t,wt,Et,Vt,Y,{turn:D(Mt+.7,Mt+2.5,t),shut:D(Mt+2.7,Mt+3.6,t),ten:te,easy:1-.75*D(Mt+2.6,Mt+3.4,t)*(1-D(Mt+3.8,Mt+4.6,t)),low:1-.7*h.ropes,hand:t<Mt+1?m.hand(0):null},e)};vt(this.y1,this.kn[0],this.wy[0],A,i,un,vs,ei,Zi,u(i*3.09,1.86,5.35)),vt(this.y2,this.kn[1],this.wy[1],C,-i,bs,Pi,ys,Ii,u(-i*3.09,1.86,5.35));let gt=t<vs?1-.12*D(un,vs,t):t<ei?B(.88,.5,D(Le,ei,t)):t<Pi?.5:.5*(1-D(Pi,ys,t));if(this.pile.children.forEach((_t,wt)=>_t.visible=wt<gt*9),this.kind==="skip")return this.behind(3,[[0,u(i*4.4,.9,3)],[Vn+2.4,A.clone().add(T(0,.6,0)),1.4],[Hn,u(-2.25,6,4.7),1],[Hn+1.6,T(0,1.6,2),1],[In-.6,u(0,1,-16),1.2],[ni+.6,T(A.x*.5,1,0),1.6],[Le,u(i*3.4,1,8),1.2],[_s+.6,C.clone().add(T(0,.6,0)),1.4],[ys-.4,u(-i*3,1.4,7),1],[Ii+.4,u(0,.8,-14),2],[Me+2.6,u(-i*3,1.4,7),1.2],[Me+4.8,u(0,.6,-12),1.2],[Ms,u(0,.8,-14),2]],t),this.shoot();if(o&&this.role==="anchor")return this.behind(2,[[0,u(i*4.4,.9,2)],[Vn+2,A.clone().add(T(0,.5,0)),1.4],[Hn,u(0,.9,-11),1.6],[In-.6,u(0,.3,-6.7),.7],[ni+1,u(0,-.4,-9.5),1.2],[Le+.4,u(i*4.5,1.2,6),1.6],[ei+1.6,u(0,.2,-10),1.6],[Me+4.4,u(.05,1.95,-4),.8],[Ms,u(0,1.4,-14),1.6]],t),this.shoot();if(o&&this.role==="deck"){let _t=this.head(_);return this.eyes(_,_t,this.gaze([[0,u(i*4.4,.8,3)],[Vn+1.6,A.clone().add(T(0,.4,0)),1.2],[Hn+.6,T(A.x*.6,1.2,2),1.2],[Le-1,U.clone().add(T(0,.5,0)),1.2],[Le+1.2,u(i*3.4,.6,8.4),1.1],[Zi+.6,C.clone().add(T(0,.5,0)),1.6],[ys-1.4,u(-i*3.3,.6,8.4),1.2],[Ms,T(0,2.6,6),1.4]],t,_t),13,B(i,-i,Nt)*1.12,2.95,.05),this.shoot()}if(o){let _t=this.head(m),wt=u(i*1.5,2.2,4),xt=u(-i*2,2.2,4);return this.eyes(m,_t,this.gaze([[0,T(A.x*.2,3,8)],[Vn+.4,A.clone().add(T(0,.3,0)),1],[un+.3,A.clone().add(T(0,-.05,-.3)),.7],[vs+.2,u(0,2.2,0),1.5],[Le-3,wt,1.6],[ei+.8,u(i*2.4,2.3,5.4),.8],[_s+.4,C.clone().add(T(0,.4,0)),1.3],[bs+.3,C.clone().add(T(0,-.05,-.3)),.7],[Pi+.1,xt,1.3],[Ii,u(0,2.4,0),1.2]],t,_t),13,-i*.9,2.5,.65),this.shoot()}this.path([[0,[i*12.5,5.4,-69],[i*1.5,1.6,-53]],[Vn+1.2,[i*11,4,-61],[i*4.6,1,-49]],[Vn+3.8,[i*13.6,3.6,-31],[i*6.4,.8,-22]],[un,[i*12.6,2.5,-6.6],[i*8,.9,-.6]],[un+2,[i*10.2,1.7,-2.5],[i*8.6,.66,.5]],[vs-1,[i*9.9,1.7,-2.7],[i*8.5,.66,.5]],[lc-.9,[i*7.6,2.5,.6],[i*4.4,1.5,-12]],[In-.4,[i*8.4,3,-57],[0,1,-46.6]],[ni+.4,[i*10.4,3.6,-52],[0,1.3,-39.5]],[ni+3,[i*12.4,4,-38],[0,1.7,-27]],[Le-.6,[i*13.6,3.7,-13],[i*2.6,1.3,-14.5]],[ei-.3,[i*11.4,3.4,-4.2],[i*3.4,1.2,-11]],[Zi,[i*8.8,3.6,-4.8],[i*2.4,1.5,-11.6]],[_s+1.8,[-i*3.2,4.2,-3.4],[-i*4.4,.8,-7.4]],[bs+.4,[-i*12.2,2.5,-5.6],[-i*8,.9,-.3]],[bs+2.6,[-i*10.4,1.8,-3.2],[-i*8.5,.7,.5]],[Pi-.2,[-i*11.4,2.2,-4.2],[-i*8.2,.9,.4]],[ys,[-i*10.4,3.9,-5.4],[-i*3,1.5,-10.8]],[Ii,[-i*11.6,5.6,-8.5],[-i*.8,1.4,-12]],[Me+1.2,[-i*7.4,3.6,-29.5],[0,1.2,-21.5]],[Me+2.1,[-i*7,3.4,-28.5],[0,1.3,-20.5]],[Me+3.8,[-i*8.6,3.8,-6],[-i*2.2,1.5,-11.6]],[Me+5.3,[-1.7,3.7,-23.6],[.14,2,-21.2]],[Me+7.2,[-1.5,3.6,-23.5],[.12,2,-21.3]],[Me+9.6,[-1.8,3.8,-23.8],[.14,2,-21.3]],[lo,[-i*17,10.5,-37],[0,2.2,-9]]],t,B(13,21,D(Ms,lo,t))),this.shoot()}};ii.prototype.plain=!1;ii.prototype.deep=-6.4;ii.prototype.low=.02;Object.assign(ii,{TIE:null,KIND:ln,ROLE:["anchor","din","deck"],views:1,ENTER:{anchor:Hn,din:Vn-.5,deck:Le-2.4},END:lo,STOPS:[.8,un-1.6,un+1.6,un+3.5,lc+.4,In+.6,ni+3,Le+.6,Zi+.2,bs+1.6,Pi+.4,Ii+.2,Me+1,Me+3.4,Me+6,Me+7.3,Me+9.4,Ms+1.5],AT:{hit:ni,in:In+.5,go:0,pull:ei,lay:[ni+.4,Le-1],more:[[Vn,"wash"],[un+2.8,"rope"],[Hn+.3,"wash"],[Zi,"cleat"],[_s+.4,"wash"],[bs+2.8,"rope"],[Ii,"cleat"],[Me+.4,"chain"],[Me+4.2,"cleat"],[Me+6.8,"cleat"],[Me+7.8,"chain"]]},first:"up",title:"עוגנים במפרץ",wait:"נכנסים למפרץ",warm:[2,un+2,In,Le,Me+6,lo+1]});ii.prototype.SUN=[.52,.7,-.42];ii.prototype.EVE=[.6,.2,-.78];var nd=-17.6,zp=-52.5,je=2.6,Li=6.8,be=9,Js=13.2,si=13.6,Qt=19.4,Ln=32,Rr=33.4,he=39,ua=46,hc=25.1,uc=26.8,Ks=35.55,dc=class extends ii{build(t){super.build(t);let e=this.S;this.pile.visible=!1,this.r1.e.visible=!0,this.hose=new Ue(e,.013,"#4E8F6B",26);let n=Jn(71);this.ring=[0,1].map(()=>{let i=new He(new Pe(.24,.016,6,24),this.y1.e.material,9),r=new se().setFromEuler(new Ve(Math.PI/2,0,0));for(let o=0;o<9;o++)i.setMatrixAt(o,new Gt().compose(T((o%3-1)*.03,.02+o*.03,o%2*.03),r,T(1+o%3*.1,1+o%2*.12,1)));return i.castShadow=!0,i.frustumCulled=!1,e.scene.add(i),i}),this.dr=new He(new ce(1,6,5),e.solid(At("#EAF7FA",{roughness:.12}),{key:"boat"}),this.nd=60),this.dr.frustumCulled=!1,e.scene.add(this.dr),this.dq=[...Array(this.nd)].map(()=>[n(),n()*2-1,n()*2-1,.007+n()*.011])}lines(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין";return[[0,"הסקיפר: ״יוצאים. קודם החבלים לחוף, ואחריהם העוגן.״"],[.9,`הדינגי כבר ליד הסלע מ${n} ומוריד את הלולאה.`],[je+.4,`״חופשי!״ אוספים מהר את חבל ${n}, כדי שלא יגיע למדחף.`],[Li-.4,`עכשיו הסלע מ${e}. צד הרוח משתחרר אחרון.`],[be+.4,"גם הלולאה הזאת ירדה. אוספים את החבל."],[Js-.1,"״שני החבלים בסירה!״ עכשיו לחרטום."],[si+.6,"הכננת אוספת קצת שרשרת, והחבל הדק מתרופף."],[si+2.3,"פותחים את החבל הדק ומוציאים אותו מהטבעת. רק אז מרימים עוגן."],[Qt+1.4,"לאט קדימה. מי שבחרטום מצביע לאן השרשרת יורדת."],[hc,"״20 מטר!״ סופרים בקול כמה שרשרת עוד בחוץ."],[uc,"״15 מטר!״"],[Ln-2.8,"״10 מטר!״ השרשרת ישרה, והעוגן מתחתינו."],[Rr+.3,"״השתחרר!״ מרימים את העוגן, והסירה כבר חופשייה."],[Ks-.1,"״5 מטר!״ שוטפים את הבוץ מהשרשרת."],[he,"״עוגן למעלה!״ ויוצאים מהמפרץ.","ok"]]}says(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין";return[[0,1.5,3,"סקיפר","״יוצאים!״"],[je-.3,je+1.1,0,"דינגי",`״${n} חופשי!״`],[Li-.2,Li+1,4,"ירכתיים",`״${n} בסירה!״`],[be-1.6,be-.4,3,"סקיפר",`״עכשיו ${e}!״`],[be-.3,be+1.1,0,"דינגי",`״${e} חופשי!״`],[Js-.2,Js+1.4,4,"ירכתיים",`״${e} בסירה!״`],[si+.4,si+1.7,2,"עוגן","״הכננת אוספת!״"],[si+3.9,si+5.4,2,"עוגן","״השרשרת חופשית!״"],[Qt+.2,Qt+1.8,3,"סקיפר","״קדימה, לאט!״"],[Qt+2.1,Qt+3.9,2,"עוגן","״השרשרת לפנים!״"],[hc,uc-.05,2,"עוגן","״20 מטר!״"],[uc,Ln-2.9,2,"עוגן","״15 מטר!״"],[Ln-2.8,Ln-.4,2,"עוגן","״10 מטר!״"],[Rr+.1,Rr+1.7,2,"עוגן","״השתחרר!״"],[Ks,Ks+1.6,2,"עוגן","״5 מטר!״"],[he,he+2.4,2,"עוגן","״עוגן למעלה!״"],[he+2.6,he+4.6,3,"סקיפר","״יוצאים מהמפרץ!״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P;n.time.value=e,this.poses(e),this.seaLife(t,e);let o=Ft((t-Qt)/(Ln-Qt)),a=.62*o+.38*D(0,1,o)-.05*Math.sin(o*6.2832),c=t>he?Math.pow(t-he,1.7)*.62:0,l=D(he,ua,t)*.3*i,h=D(je+1,Li,t)*(1-D(Qt,Qt+4,t)),d=B(nd,zp+5.12+.55,a)-c,f=-i*.9*h-i*0-Math.sin(l)*c*.55,u=this.place(f,Math.sin(e*1.05)*.03,d,i*.05*h+l,Math.sin(e*1.05+.6)*.005,Math.sin(e*.8)*.009),g=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),n.U.wash.value.set(f,d,-(.45*D(Qt,Qt+1.2,t)*(1-D(Ln-1.5,Ln,t))+.8*D(he,he+1.5,t)),g);let y=this.pose,[m,p,v,x,_]=r,b=(dt,Nt,N,R,K)=>this.stand(dt,u,Nt,N,R,K,g),w=dt=>this.ties[dt>0?1:0];this.anchorUp(t,e,u);let E=this.unload(t,si);this.deckChain(E,u,e);let A=t>Qt+.6&&t<he,C=D(Ln-3,Ln,t);v.pose(t>he&&t<he+2.4?{l:[.1,.12,.25],r:[2.75,.22,.12]}:A?{l:[.35,.12,.5],r:[B(1.42,.62,C)+Math.sin(e*2.2)*.05,-.1,.04],lean:.16+.14*C,nod:.1+.2*C,crouch:.05}:y.idle),t>si-.8&&t<Qt?this.bowOff(v,E,t,b):b(v,.62,1.93,-4.08,0);let M=D(Ks-1.4,Ks-.5,t)*(1-D(he-.2,he+.7,t)),S=Ft((t-Qt-1)/6.5),P=[[2.55*i,1.77,5.05],[2.93*i,1.8,3],[2.93*i,1.92,-2.4],[-.72,1.95,-3],[-.72,1.93,-4.06]],U=Math.min(3,Math.floor(S*4)),I=P[U],z=P[U+1],L=S*4-U;this.spray(t,e,M,u,_),this.helm(u,g,1-D(Js,Qt+.6,t));let k=dt=>u(dt*3.09,1.86,5.35),G=bn(Li+.2,be-.1,t),V=G>0&&G<1;if(t>Qt+1){_.pose(M>.02?{l:[.75*M,.05,.5],r:[.95*M,-.05,.35],lean:.3*M,nod:.2*M}:S<1?{go:1}:y.idle);let dt=z[0]-I[0],Nt=z[2]-I[2];b(_,B(I[0],z[0],L),B(I[1],z[1],L),B(I[2],z[2],L),S<1?Math.atan2(-dt,-Nt):-.25*M)}else{let dt=t<Li+.4?je:be,Nt=t<Li+.4?Li:Js;_.pose(V?{go:1}:t<dt-.9?y.idle:t<dt+.3?y.tie:t<Nt?y.haul(t*2.1):t<Nt+1?y.tie:y.idle),b(_,B(-i*2.6,i*2.6,G),1.77,this.around(B(-i*2.6,i*2.6,G)),V?-i*Math.PI/2:Math.PI)}let $=(dt,Nt)=>Math.max(.02+Math.sin(dt*2+e)*.01,Sn(dt,Nt)+.03),tt=(dt,Nt,N,R,K,st)=>{let vt=w(N),gt=k(N),_t=this.kn[Nt],wt=t<R+.3?0:Ft((t-R-.3)/(K-R-.3));if(st.at(gt.clone().add(T(0,-.05,0)),g,t<R+.1),this.ring[Nt].position.copy(u(N*2.22,1.79,5.62)),this.ring[Nt].rotation.y=g,this.ring[Nt].count=Math.round(Math.min(1,wt*1.05)*9),this.ring[Nt].visible=wt>.05,_t.visible=dt.e.visible=wt<1,wt>=1)return;let xt=t>R+.1?gt.clone().lerp(_.hand(1),D(R+.1,R+.6,t)):gt,Et=D(R-1.9,R-.9,t);if(t<R){this.noose(dt,_t,vt,N,xt,{shut:1-D(R-1.3,R-.1,t),ten:1-.9*Et},e);return}let Vt=D(R,R+.7,t),Mt=T(vt.x-N*.35,vt.y,vt.z-.55),de=Mt.clone().lerp(T(gt.x+N*.5,.05,gt.z+.7),Math.pow(wt,1.15));wt>.86&&de.lerp(gt,(wt-.86)/.14);let qt=xt.distanceTo(de),kt=Je(xt,de,Math.min(2.4,qt*.17)*Vt+.1);_t.position.copy(de),_t.rotation.set(1.2,N*.6,0),dt.set(Ut=>{let zt=kt(Ut);return zt.y=Math.max(zt.y,$(zt.x,zt.z)),zt.x+=Math.sin(Ut*9+N)*.35*Math.sin(Ut*3.14)*Math.min(1,qt*.1),zt})};tt(this.y2,1,-i,je,Li,this.wy[1]),tt(this.y1,0,i,be,Js,this.wy[0]);let ut=w(i),J=w(-i),X=this.dg,j=T(J.x+i*2.7,0,J.z-1.5),ot=T(ut.x-i*2.7,0,ut.z-1.5),pt=u(-i*1.6,0,11.6),W=dt=>[dt.x,0,dt.z],at=[[0,W(j)],[je+1.1,W(j)],[je+2.7,[B(j.x,ot.x,.45),0,-7.2]],[be-2.3,W(ot)],[be+1.1,W(ot)],[be+2.6,[B(ot.x,-i*1.6,.6),0,-4.4]],[Qt,[-i*1.6,0,nd+11.6]]].map(dt=>[dt[0],dt[1],dt[1]]),Pt=dt=>{if(dt>Qt)return pt.clone().lerp(T(-i*1.6,0,nd+11.6),1-D(Qt,Qt+1.5,dt));let Nt=Hs(at,Math.max(0,dt));return T(Nt(1,0),0,Nt(1,2))},Rt=Pt(t),O=Pt(t+.15).sub(Pt(t-.15)),ft=t<=je+.4?0:1;if(!this.hdl||this.hdl.w!==i){let dt=this.hdl=[];dt.w=i;let Nt=Math.PI;for(let N=0;N<Qt;N+=.2){let R=Pt(N+.3).sub(Pt(N-.3));if(R.length()>.05){let K=(Math.atan2(-R.x,-R.z)-Nt)%6.2832;K>Math.PI&&(K-=6.2832),K<-Math.PI&&(K+=6.2832),Nt+=K*.32}dt.push(Nt)}}let it=Ft(t/.2,0,this.hdl.length-1.001),mt=Math.floor(it),lt=t<Qt?B(this.hdl[mt],this.hdl[mt+1],it-mt):B(this.hdl.at(-1),g+Math.round((this.hdl.at(-1)-g)/6.2832)*6.2832,D(Qt,Qt+2,t));X.position.set(Rt.x,Math.sin(e*1.9)*.022-.05,Rt.z),X.rotation.set(Math.sin(e*1.7)*.012,lt+Math.sin(e*.6)*.03,Math.sin(e*1.4)*.02,"YXZ"),X.updateMatrixWorld(!0),this.r1.e.visible=this.r2.e.visible=!1;let It=(dt,Nt,N)=>T(dt,Nt,N).applyMatrix4(X.matrixWorld),Lt=(dt,Nt,N,R,K=0)=>{let st=It(Nt,N,R);dt.at(st.x,st.y,st.z,lt+K)};p.pose({l:[.62,.02,.62],r:[.3,.1,.5],sit:.285,look:.45+Math.sin(e*.5)*.2}),Lt(p,-.5,.23,.86,-.6),p.reach(1,It(0,.75,.9));{let dt=1-D(je+.1,je+1.1,t),Nt=D(be-2.2,be-1.2,t)*(1-D(be+.1,be+1.1,t)),N=Math.max(dt,Nt),R=dt>=Nt?-i:i,K=w(R),st=T(K.x-R*.35,Sn(K.x-R*.35,K.z-1.08),K.z-1.08),vt=It(.1,.23,.3),gt=dt>=Nt?je:be,_t=D(gt-1.4,gt-.1,t);m.pose(N>.5?{l:[1.12+.4*_t,.03,.42],r:[1.12+.5*_t,.03,.42],lean:.24-.1*_t,nod:.2,wide:.12}:{l:[.4,.1,.7],r:[.4,.1,.7],sit:.255,wide:.1}),N>.01?m.at(B(vt.x,st.x,N),B(vt.y,st.y,N)+Math.sin(N*3.14)*.25,B(vt.z,st.z,N),N>.3?Math.atan2(-(K.x-st.x),-(K.z-st.z)):lt):Lt(m,.1,.23,.3)}if(this.kind==="skip")return this.behind(3,[[0,J.clone().add(T(0,.6,0))],[je+.3,u(-i*3,1.4,7),.9],[be-1.6,ut.clone().add(T(0,.6,0)),1],[be+.4,u(i*3,1.4,7),1],[Js,u(-2.25,6,4.7),1],[Qt,u(.3,1.6,-12),1.2],[he+.6,u(0,1.4,-20),1.4]],t),this.shoot();if(this.kind==="crew"&&this.role==="anchor")return this.behind(2,[[0,u(0,.9,-11)],[si-.6,u(.05,1.95,-4),.8],[Qt+1,u(0,.2,-10),1.2],[Ln-3,u(0,-.2,-8.6),1.6],[Ln,u(0,-.5,-6.7),1.2],[he-.2,u(0,1.4,-6.6),.9],[he+1.6,u(0,1.4,-20),1.6]],t,(dt=>({side:B(1,-1.25,dt),back:B(2.3,1.6,dt),lift:B(.5,.5,dt)}))(D(Qt+1,Qt+3,t)*(1-D(he,he+1.6,t)))),this.shoot();if(this.kind==="crew"&&this.role==="din"){let dt=this.head(m);return this.eyes(m,dt,this.gaze([[0,J.clone().add(T(0,-.05,-.3))],[je+.6,u(-i*2.6,2.2,5),1],[je+2.6,ut.clone().add(T(0,.3,0)),1.3],[be-1,ut.clone().add(T(0,-.05,-.3)),.7],[be+.6,u(i*2.4,2.2,5),1],[Qt,u(0,2.4,0),1.6]],t,dt),13,-i*.9,2.5,.65),this.shoot()}if(this.kind==="crew"){let dt=this.head(_);return this.eyes(_,dt,this.gaze([[0,J.clone().add(T(0,.5,0))],[je+.6,J.clone().add(T(i*2.2,-.2,-3)),1],[Li+.2,ut.clone().add(T(0,.5,0)),1.6],[be+1,ut.clone().add(T(-i*2.2,-.2,-3)),1],[Js+.2,T(0,2,-2),1.2],[Qt+1,u(i*3,2.2,-6),1],[Qt+6,u(0,1.2,-9),1.4]],t,dt),13,B(-i,i,G)*1.12*(1-D(Qt+.6,Qt+2,t))+i*1*D(Qt+.6,Qt+2,t),B(2.95,2.3,D(Qt+.6,Qt+2,t)),B(.05,.4,D(Qt+.6,Qt+2,t))),this.shoot()}this.path([[0,[-i*10.4,2,-3.2],[-i*8.4,.72,.4]],[je-.3,[-i*10.2,1.9,-3],[-i*8.4,.8,.3]],[je+1.5,[-i*9.6,3.3,-3.2],[-i*3.2,1.4,-9.5]],[Li-.5,[-i*8.2,3.2,-6],[-i*2.6,1.5,-12]],[(Li+be)/2-.9,[0,4.9,-1.6],[0,1.5,-12.6]],[be-.5,[i*9.9,2.2,-3.6],[i*8.2,.8,.2]],[be+.4,[i*9.9,2.2,-3.4],[i*8,.9,.1]],[be+1.6,[i*8.6,3.3,-3.2],[i*3,1.4,-10.5]],[Js-.4,[i*9,3.4,-8.5],[i*2.4,1.5,-13]],[si+.8,[-1.7,3.7,-23.6],[.14,2,-21.2]],[si+4.2,[-1.6,3.7,-23.5],[.14,2,-21.2]],[Qt+2.4,[i*11,3.4,-33],[0,1.6,-24]],[hc,[i*9.6,2.6,-47],[0,1.6,-36.5]],[Ln-1.6,[i*8.2,2.2,-58],[0,1.3,-49]],[Ln,[i*5.4,1.2,-58.5],[0,.6,-52]],[Rr-.4,[i*4.8,-4.2,-58.2],[0,-6.4,-52.8]],[Rr+.9,[i*4.8,-3.8,-58],[0,-5.2,-52.6]],[Ks-.3,[i*5,-1.6,-58.2],[0,-1.6,-52.4]],[Ks+.9,[i*4.6,2,-58],[0,1.5,-51.8]],[he,[i*5,2.5,-58.6],[0,1.7,-51.4]],[he+2.4,[i*9.5,3.4,-66],[i*-.4,2,-52]],[ua,[i*13,5.4,-78],[-i*1.6,2.4,-60]]],t,B(13,20,D(he,ua,t))),this.shoot()}seaLife(t,e){let n=this.pod;if(n){if(t<he-2)return n.off();n.set(t-he+2.6,T(this.w*7.5,0,-52),Math.PI/2+.12*this.w)}}anchorUp(t,e,n){this.weigh(t,e,n,{AZ:zp,BR:Rr,UP:he,OV:Ln})}spray(t,e,n,i,r){let o=n>.6&&t<he+.1;if(this.dr.visible=o,this.hose.e.visible=n>.02,n<=.02)return;let a=r.hand(1),c=i(0,1.75,-5.3);if(this.hose.set(d=>{let f=i(-1.25,1.96,-3),u=Je(f,a,0)(d);return u.y=B(1.95,a.y,Math.pow(d,2.4)),u.x+=Math.sin(d*7)*.16*(1-d),u}),!o)return;let l=new Gt,h=new se;this.dq.forEach(([d,f,u,g],y)=>{let m=(d+e*2.6)%1,p=Ft(m/.55),v=Ft((m-.55)/.45),x=a.clone().lerp(c,p);x.y+=.12*Math.sin(p*3.14),x.x+=f*(.02+.05*p+.32*v),x.z+=u*(.02+.05*p+.26*v),x.y-=v*v*1.1-.16*v;let _=g*(1-.3*v);l.compose(x,h,T(_,_*(1+v),_)),this.dr.setMatrixAt(y,l)}),this.dr.instanceMatrix.needsUpdate=!0}};Object.assign(dc,{TIE:null,KIND:ln,ROLE:["anchor","din","deck"],views:1,ENTER:{anchor:si,din:.4,deck:.4},END:ua,STOPS:[1.8,4.6,8.4,11.2,si+1.4,si+3.6,Qt+1.4,hc+.3,uc+.3,Ln+.3,Rr+1.2,Ks+.8,he+.8,ua-.5],AT:{hit:-1,in:-1,go:0,pull:je,lay:[Qt,he],more:[[je+.2,"drop"],[be+.4,"rope"],[be+.2,"drop"],[Qt,"wash"],[hc,"call"],[uc,"call"],[Ln-2.8,"call"],[Ks,"call"],[he,"ok"]]},first:"up",title:"יוצאים מהמפרץ",wait:"מתכוננים לצאת",warm:[2,8,Rr,he-1,ua+1]});var ty=-3.45,id=.8,Op=5.4,Wn=3.2,Pr=6.8,xi=8,ws=8.8,gi=13.4,dn=15.2,Xn=16.4,da=21.4,ey=.125,fa=class extends qi{build(t){super.build(t),this.dg=Xl(this.S),this.gulls&&(this.gulls.c=[0,30,8]),this.gw.visible=!1}yachts(t){super.yachts(t.map((e,n)=>n<2?[e[0]+Math.sign(e[0])*.45,9.4,3.3,...e.slice(3)]:e))}lines(t){return[[0,`רוח חזקה מ${t>0?"ימין":"שמאל"}. הירכתיים קשורות, והחרטום נסחף אל השכן.`],[Wn-.3,"הסקיפר: ״דינגי, לפינה של החרטום!״"],[Wn+2,"מתקרבים לאט, ורגע לפני שנוגעים: ניוטרל."],[xi-.4,"האף של הדינגי נוגע ישר בפינה. בלי חבל, והידיים בתוך הדינגי."],[ws,"״גז!״ מעט ובהדרגה, והחרטום חוזר למקום."],[gi-.4,"מהחרטום מותחים את השרשרת, ועכשיו היא מחזיקה."],[dn,"״תודה, דינגי!״ מורידים גז ומתרחקים אחורה."],[Xn+1,"הדינגי יוצא קדימה, אל המים הפתוחים, ולא בין הסירות.","ok"]]}says(){return[[id,id+1.8,2,"חרטום","״נסחפים לשכן!״"],[Wn-.2,Wn+1.7,3,"סקיפר","״דינגי, לחרטום!״"],[Pr-.6,xi-.3,1,"דינגי","״ניוטרל!״"],[xi+.1,ws-.1,2,"חרטום","״נוגע!״"],[ws,ws+1.6,3,"סקיפר","״גז, לאט!״"],[gi-.3,gi+1.3,2,"חרטום","״השרשרת מתוחה!״"],[dn,dn+1.8,3,"סקיפר","״תודה, דינגי!״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P;n.time.value=e,this.poses(e);let o=D(id-2,Op,t)*(1-D(ws+.3,gi,t)),a=i*(ey*o+.004*Math.sin(e*.9)),c=D(gi-.3,dn-.2,t),l=this.place(-5.3*Math.sin(a),Math.sin(e*1.25)*.035,ty-5.3*Math.cos(a),a,Math.sin(e*1.25+.6)*.006,Math.sin(e*.95)*.011),h=this.b.rotation.y;this.wind(e*1.25,(i>0?Math.PI:0)+Math.sin(e*.9)*.12+i*.1),this.fenders(t,-3,e),this.anchorAt(90,1,2,3,c,-37,l),n.U.wash.value.set(0,-60,0,0);let d=this.pose,[f,u,g,y,m]=r,p=(J,X,j,ot,pt)=>this.stand(J,l,X,j,ot,pt,h);this.sterns(90,e,l,h,{h1:1,c1:2,k1:3,h2:1,c2:2,k2:3,a0:1,b0:1,q0:1,end:.05}),this.gw.visible=!1,f.pose({...d.idle,look:-i*.4+Math.sin(e*.5)*.2}),p(f,i*2.95,1.77,4.7,i*.5),m.pose(d.idle),this.ashore(m,-i*4.6,1.5,.15*i);let v=J=>l(-i*2.97,.3,-5.2+J),x=-i*Math.PI/2+a,_=T(-Math.sin(x),0,-Math.cos(x)),b=t>Wn-.4&&t<xi;g.pose(b?{l:i>0?[1.25,.45,.1]:[.1,.12,.25],r:i>0?[.1,.12,.25]:[1.25,.45,.1],lean:.15,nod:.15}:t>gi-.6&&t<dn+.2?{l:[.5,.1,.5],r:[.75+Math.sin(e*5)*.1,.02,.35],lean:.38,nod:.2,crouch:.2}:t>dn&&t<dn+2.6?{l:[.1,.12,.25],r:[2.6,.3+Math.sin(e*6)*.25,.15]}:{...d.idle,look:i*.5}),p(g,t>gi-.8?.55:-i*1.5,1.93,-4.1,t>gi-.8?0:i*.5);let w=D(Wn,Wn+1,t);r[3].pose({l:[.92,.1,.45],r:[B(.35,i<0?1.5:.4,w*(1-D(xi,xi+1,t))),.2,.3],look:i*.3}),p(r[3],1.15,3.44,2.02,0);let E=v(0),A=E.clone().addScaledVector(_,-1.72),C=E.clone().addScaledVector(_,-3.5),M=T(-i*8.2,0,-17.6),S=J=>[J.x,0,J.z],P=[[0,[-i*9.6,0,-25]],[Wn,[-i*9.6,0,-24.4]],[Pr,S(C)],[xi,S(A)],[dn,S(A)],[Xn,S(M)],[Xn+2.2,[-i*7,0,-25.5]],[da+.6,[-i*3.6,0,-39]]].map(J=>[J[0],J[1],J[1]]),U=Hs(P,t),I=D(xi-.02,xi+.02,t)*(1-D(dn-.02,dn+.02,t)),z=B(U(1,0),A.x,I),L=B(U(1,2),A.z,I),k=i>0?-2.55:2.55,G=t<dn?B(k,x,D(Wn+.6,Pr,t)):B(x,-i*.17,D(dn+.9,Xn+2,t)),V=D(ws,ws+1,t)*(1-D(gi+.4,dn-.2,t)),$=D(Xn+.4,Xn+1.6,t),tt=this.dg;tt.position.set(z,Math.sin(e*2.1)*.03-.05,L),tt.rotation.set(-.04*V+.05*$+Math.sin(e*1.9)*.018,G,Math.sin(e*1.5)*.025,"YXZ"),tt.updateMatrixWorld(!0);let ut=(J,X,j)=>T(J,X,j).applyMatrix4(tt.matrixWorld);n.U.jet.value.set(z,L,G,.95*V+.8*$+.35*D(Wn+.4,Wn+1.4,t)*(1-D(Pr,xi-.3,t))),u.pose({l:[.62,.02,.62],r:[.3,.1,.5],sit:.285,look:.45+Math.sin(e*.5)*.2});{let J=ut(-.5,.23,.86);u.at(J.x,J.y,J.z,G-.6),u.reach(1,ut(0,.75,.9))}if(this.kind==="skip")return this.behind(3,[[0,l(-i*2.6,1.6,-8)],[Wn+.4,T(z,.6,L),1.2],[Pr,l(-i*3.4,1,-6.4),1],[gi,l(0,1.2,-12),1.4],[dn+.6,T(z,.8,L),1.2]],t),this.shoot();if(this.kind==="crew"&&this.role==="anchor")return this.behind(2,[[0,l(-i*4.4,.9,-6)],[Wn,T(z,.4,L),1],[Pr-.6,l(-i*3.3,.3,-5.6),1],[gi-.6,l(0,.4,-9),1],[dn+.3,T(z,.6,L),1.1]],t),this.shoot();if(this.kind==="crew"){let J=this.head(u);return this.eyes(u,J,this.gaze([[0,l(-i*2.6,1.4,-4.6)],[Pr-1,l(-i*3,1.1,-4.7),.8],[ws+.5,l(-i*2.6,1.4,-4.6),1],[dn+.4,l(-i*2.6,1.4,-5),.6],[Xn,T(-i*5,1,-90),1.6]],t,J),12,B(i*2.5,-i*.9,D(Xn,Xn+1.8,t)),B(1.5,2.4,D(Xn,Xn+1.8,t)),.95),this.shoot()}this.path([[0,[-i*4,17,-29],[-i*2.6,.8,-13.5]],[Op-.6,[-i*5.6,13,-29],[-i*4.6,.8,-16]],[Pr,[-i*7.6,5.4,-25.5],[-i*4.6,.8,-15.2]],[xi+.6,[-i*7.2,3.4,-22.6],[-i*4.8,.8,-14.4]],[ws+1.6,[-i*6.4,4.8,-23.4],[-i*4.2,.8,-14.2]],[gi,[-i*4.4,12,-28],[-i*2.8,.8,-13.4]],[dn+.4,[-i*6,9.4,-28],[-i*4,.8,-15]],[Xn+2,[-i*12.4,6.2,-32],[-i*5,.9,-22]],[da,[-i*13,8.4,-39],[-i*3.4,1,-24]]],t,B(13,18,D(Xn,da,t))),this.shoot()}};fa.prototype.far0=1;Object.assign(fa,{TIE:null,KIND:ln,ROLE:["din","anchor"],views:1,ENTER:{din:.4,anchor:.4},END:da,STOPS:[1.5,4,6.2,xi+.2,11,dn-.3,Xn,da-.8],AT:{hit:-1,in:-1,go:0,pull:-9,lay:[gi-.3,dn],more:[[Wn,"call"],[Wn+1,"wash"],[xi,"bump"],[ws+.2,"wash"],[Xn+.6,"wash"]]},first:"up",title:"הדינגי עוזר לחרטום",wait:"הדינגי בדרך",warm:[2,8,13,da+1]});var $i=-25,ny=.55,Di=10.6,js=12,Lr=13.2,fc=14.4,De=16,yi=18.2,Ir=19.2,fn=21.6,vi=24.4,Zl=27.6,pa=4.6,ma=6.8,Ye=8.3,ho=class extends ii{build(t){super.build(t);let e=this.S;for(let g of this.kn)g.visible=!1;this.pile.visible=!1,this.dg.visible=!1;for(let g of[this.y1,this.y2])g.e.visible=!1;this.r1.e.visible=!0;let n=this.by=new Xt,i=e.solid(At("#F08A1C",{roughness:.45}),{key:"boat"}),r=e.solid(At("#F4F1E8",{roughness:.5}),{key:"boat"}),o=e.solid(At("#B9BEC0",{roughness:.35,metalness:.9}),{key:"boat"}),a=new ht(new ce(.4,30,20),i);n.add(a);let c=new ht(new oe(.405,.405,.13,30),r);n.add(c);let l=new ht(new oe(.075,.1,.12,14),o);l.position.y=.42,n.add(l);let h=new ht(new oe(.03,.03,.5,8),o);h.position.y=-.55,n.add(h);let d=this.rg=new ht(new Pe(.095,.018,10,26),o);d.position.y=.57,n.add(d),n.traverse(g=>{g.castShadow=g.receiveShadow=!0}),Mn(n,e),e.scene.add(n),this.leg=new Ue(e,.028,"#8B8560",40);let f=new ht(new re(1.5,.9,1.5),e.solid(At("#8E8B7C",{roughness:1}),{key:"conc2",col:"{vec4 a=texture2D(tR,vW.xz*.7+vW.y*.6);diffuseColor.rgb*=.55+.6*a.a;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.15,.05),smoothstep(.40,.70,a.b)*.7);}"}));f.position.set(0,Sn(0,$i)+.25,$i),f.rotation.y=.4,f.castShadow=f.receiveShadow=!0,e.scene.add(f);let u=this.hk=new Xt;u.add(Ht(T(0,0,0),T(0,-2.55,0),.017,r,8),Ht(T(0,-.02,0),T(0,.2,0),.022,i,8),Ht(T(0,-2.5,0),T(0,-2.74,0),.013,i,8),Ht(T(0,-2.56,0),T(0,-2.6,.1),.012,i,8),Ht(T(0,-2.6,.1),T(0,-2.7,.1),.012,i,8)),u.traverse(g=>{g.castShadow=!0}),Mn(u,e),e.scene.add(u)}dolphins(){this.pod?.off()}lines(){return[[0,"הסקיפר: ״לוקחים מצוף. אחד לחרטום, עם הגאנץ!״"],[1.8,"מתקרבים לאט נגד הרוח. לפי הדגל היא באה מהחוף."],[pa,"״10 מטר!״ מההגה כבר לא רואים את המצוף, אז מצביעים."],[ma,"״5 מטר!״ היד מצביעה על המצוף כל הזמן."],[Ye,"״2 מטר! עצור!״"],[Di+.2,"הגאנץ תופס את הטבעת."],[Lr+.4,"מרימים קצת את הטבעת ומעבירים דרכה חבל."],[De-.2,"קצה אחד לברווז מימין וקצה אחד לברווז משמאל."],[Ir,"משחררים את הגאנץ, והסירה נסוגה עד שהחבל נמתח."],[fn,"הסקיפר בודק: קצת אחורה, בעדינות."],[vi,"״מחזיק!״ עכשיו אפשר לכבות מנועים.","ok"]]}says(){return[[0,1.8,3,"סקיפר","״לוקחים מצוף!״"],[2.4,4.2,2,"חרטום","״רואה אותו!״"],[pa,ma-.2,2,"חרטום","״10 מטר!״"],[ma,Ye-.1,2,"חרטום","״5 מטר!״"],[Ye,Ye+.9,2,"חרטום","״2 מטר!״"],[Ye+.95,Di-.2,2,"חרטום","״עצור!״"],[js,js+1.5,2,"חרטום","״תפסתי!״"],[yi,yi+1.5,2,"חרטום","״קשור!״"],[fn,fn+1.6,3,"סקיפר","״קצת אחורה!״"],[vi,vi+2.2,2,"חרטום","״מחזיק!״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P;n.time.value=e,this.poses(e);let o=Ft((t-0)/(Di-.2)),a=1-Math.pow(1-o,1.75),c=$i-6,l=1.9*D(Ir,fn-.3,t)+.42*D(fn+.3,fn+1.3,t)*(1-.6*D(vi-.4,vi+.8,t)),h=B(-62,c,a)-l,d=-ny*(1-D(Ir,fn,t))*(t<yi,1),f=this.place(d*-1*1,Math.sin(e*1.05)*.03,h,Math.PI+Math.sin(e*.33)*.012,Math.sin(e*1.05+.6)*.005,Math.sin(e*.8)*.009),u=this.b.rotation.y;this.wind(e,-Math.PI/2+Math.sin(e*.7)*.15+i*.12),this.a.position.copy(f(0,1.4,-5.52)),this.a.rotation.set(0,u,0,"YXZ"),this.a.updateMatrixWorld();{let W=this.a.userData.eye.clone().applyMatrix4(this.a.matrixWorld),at=f(0,1.95,-5.12),Pt=at.distanceTo(W);this.chain(Pt,Rt=>W.clone().lerp(at,Rt/Math.max(.01,Pt)))}n.U.wash.value.set(d*-1,h,.8*D(Ye,Ye+.5,t)*(1-D(Di,Di+.8,t))+.75*D(fn+.2,fn+.8,t)*(1-D(vi-1,vi-.2,t)),u);let g=this.pose,[y,m,p,v,x]=r,_=(W,at,Pt,Rt,O)=>this.stand(W,f,at,Pt,Rt,O,u),b=D(js+.2,Lr,t)*(1-D(De+.2,De+1.2,t)),w=D(fn-1,fn+1.2,t),E=B(.08+Math.sin(e*1.4+1)*.04,.62,b),A=this.by;A.position.set(0,E,$i-.35*w),A.rotation.set(-.38*w+Math.sin(e*1.1)*.05*(1-b),.3,Math.sin(e*1.3)*.05*(1-b)),A.updateMatrixWorld(!0);let C=T(0,.62,0).applyMatrix4(A.matrixWorld),M=T(0,-.8,0).applyMatrix4(A.matrixWorld),S=T(0,Sn(0,$i)+.72,$i),P=B(.9,.05,Math.max(w,b*.7));this.leg.set(W=>{let at=M.clone().lerp(S,W);return at.x+=Math.sin(W*5.5)*P*Math.sin(W*3.14)*.7,at.z+=Math.cos(W*4.5)*P*Math.sin(W*3.14)*.6,at});let U=bn(De,De+1.3,t),I=B(.95,2.58,U),z=B(-4.06,-4.5,U),L=W=>W>.03&&W<.97,k=t>Ye-.4&&t<De+.4,G=D(Ye-.4,Ye+.6,t);p.pose(L(U)?{l:[.6,.1,.6],r:[.6,.1,.6]}:t>De+1?t<yi?g.haul(e*1.2):t<Ir?g.tie:t>vi&&t<vi+2.4?{l:[.1,.12,.25],r:[2.7,.2,.15]}:g.idle:k?{l:[B(.4,.95,G),.02,.45],r:[B(1.2,.72,G),-.02,.62-.25*b],lean:.3*G,nod:.25*G,crouch:.12*G}:{l:[.5,.1,.9],r:[B(1.45,1,D(1,Ye,t))+Math.sin(e*2.3)*.04,-.12,.04],lean:.1,nod:.06}),_(p,I,1.93,z,U>.02&&U<.97?-Math.PI/2:U>=.97?.3:.05);{let W=this.hk,at=p.hand(1),Pt=t<De+.4,Rt;if(!Pt)W.position.copy(f(1.75,1.98,-1.9)),W.quaternion.setFromUnitVectors(T(0,-1,0),T(Math.sin(u)*-1,0,-Math.cos(u)).multiplyScalar(-1).normalize());else{let O=C.clone();O.y+=.02,Rt=t<Ye-.4?p.hand(0).add(T(0,-1,0)):O;let ft=t<Ye-.4?p.hand(0).add(T(0,.5,0)):at,it=(t<Ye-.4?T(.05,-1,.03):t<Di+.6?f(.7,-.2,-6.3).sub(at).lerp(O.clone().sub(at),D(Di-.4,js,t)):O.clone().sub(at)).normalize(),mt=t<Ye-.4?2.1:O.distanceTo(at);W.position.copy(t<Ye-.4?p.hand(0).add(T(0,.75,0)):t<js?at.clone().addScaledVector(it,-Math.max(.1,2.68-mt)*D(Di-.4,js,t)-.35*(1-D(Di-.4,js,t))):at.clone().addScaledVector(it,-Math.max(.05,2.68-mt))),W.quaternion.setFromUnitVectors(T(0,-1,0),it)}}let V=bn(De,De+1.4,t),$=D(Lr-.6,Lr,t)*(1-D(De-.4,De,t)),tt=B(-.45,-2.58,V),ut=B(-4.06,-4.5,V);y.pose(L(V)?{l:[.6,.1,.6],r:[.6,.1,.6]}:t>De+1?t<yi?g.haul(e*1.2+1):t<Ir?g.tie:g.idle:{l:[B(.62,.85,$),.05,B(1,.35,$)],r:[B(.55,.95+.12*Math.sin(e*3),$),-.05,B(1,.25,$)],lean:.62*$,crouch:.75*$,wide:.12}),_(y,tt,1.93,ut,V>.02&&V<.97?Math.PI/2:V>=.97?-.3:-.25*$),m.pose(g.idle),_(m,2.95,1.77,4.7,Math.PI*.7),x.pose({...g.idle,look:.5}),_(x,-2.95,1.77,4.6,2.3),this.helm(f,u,0);let J=f(2.67,2.05,-5.35),X=f(-2.67,2.05,-5.35),j=this.r1,ot=D(yi,yi+.6,t);this.wr[0].at(J.clone().add(T(0,-.09,0)),u,t>yi+.6),this.wr[1].at(X.clone().add(T(0,-.09,0)),u,t>yi+.6);let pt=this.co[0];if(pt.visible=t<De-.4,pt.visible&&(pt.position.copy(y.hand(0)),pt.rotation.y=u),t<fc){let W=D(Lr+.1,fc,t),at=y.hand(0),Pt=y.hand(1);this.r1.set(Je(at,Pt.lerp(C,W*.98),.18*(1-W*.6)))}else{let W=y.hand(1).lerp(X,ot),at=(t<De-.2,y.hand(0)),Pt=D(fc,De-.4,t),Rt=C.clone().lerp(t<De+.2?y.hand(1).lerp(p.hand(1),D(De-.3,De+.1,t)):p.hand(1),Pt).lerp(J,ot),O=t<De+.3?y.hand(0):W.clone(),ft=D(Ir,fn-.2,t),it=B(.32,.02,ft);j.set(mt=>mt<.46?Je(O,C,it)(mt/.46):mt<.54?T(C.x,C.y-.03*Math.sin((mt-.46)/.08*3.14),C.z):Je(C,Rt,it)((mt-.54)/.46))}if(this.r2.e.visible=!1,this.co[1].visible=!1,this.kind==="skip")return this.behind(3,[[0,f(.4,1.2,-16)],[1.8,f(-2.25,6,4.7),1],[pa-.4,f(.6,2.2,-9),1.2],[Di+.4,f(.4,1.8,-7),1],[fn,T(0,1.4,-8),1.6]],t),this.shoot();if(this.kind==="crew"&&this.role==="bow")return this.behind(2,[[0,T(0,.4,$i)],[ma,T(0,.3,$i),1],[De,f(2.6,1.7,-5.7),.9],[Ir+.3,T(0,.2,$i),1]],t,(W=>({side:B(1,-2,W),back:B(2.3,1.1,W),lift:B(.5,.5,W)}))(D(Ye-1,Ye+.6,t)*(1-D(De,De+1.4,t)))),this.shoot();if(this.kind==="crew"){let W=this.head(y);return this.eyes(y,W,this.gaze([[0,T(0,.6,$i)],[Lr-.6,C.clone(),.8],[De,f(-2.6,1.7,-5.7),.9],[Ir+.3,T(0,.2,$i),1]],t,W),12,-1,2.1,.5),this.shoot()}this.path([[0,[i*9.5,4.6,-15.5],[0,1.4,-34]],[pa,[i*8,3.4,-14.8],[0,1.2,-30]],[Ye-.4,[i*5.8,2.5,-18.4],[0,1.4,-28]],[Di+.8,[i*4.6,2.2,-20.2],[0,1.5,-26.8]],[Lr+.4,[i*3.6,2,-20.8],[0,1.6,-26.4]],[De,[i*2.2,2.7,-19.6],[0,1.8,-27]],[yi+.4,[i*1,3.6,-17.8],[0,1.6,-27.4]],[fn-.5,[i*7,2.6,-20.4],[0,1.2,-28.2]],[fn+.8,[i*6.4,-1.6,-20.4],[0,-2.6,-26]],[vi-.7,[i*6.8,-2,-20.2],[0,-2.8,-26.4]],[vi+.6,[i*8.6,3.2,-18.4],[0,1.4,-28.6]],[Zl,[i*13,6.6,-17],[0,1.4,-31]]],t,B(12,18,D(vi,Zl,t))),this.shoot()}};Object.assign(ho,{TIE:null,KIND:ln,ROLE:["bow","deck"],views:1,ENTER:{bow:.4,deck:Lr-1},END:Zl,STOPS:[1,3,pa+.6,ma+.6,Ye+.6,js+.5,fc+.5,yi+.3,fn-.2,fn+1.6,vi+1],AT:{hit:-1,in:-1,go:0,pull:yi,lay:[.4,Di],lay0:"wash",more:[[pa,"call"],[ma,"call"],[Ye,"call"],[js,"bump"],[fc,"rope"],[yi+.6,"cleat"],[fn+.4,"wash"]]},first:"up",title:"תופסים מצוף",wait:"מתקרבים למצוף",warm:[2,9,17,fn+1.5,Zl+1]});ho.prototype.SUN=[-.55,.62,.55];ho.prototype.EVE=[-.72,.2,.6];var _i=3,Ni=5,uo=7,sd=_i+uo*Ni,iy=-9,sy=[["שישה ברווזים","שישה ברווזים, שלושה בכל צד: בחרטום, באמצע ובירכתיים. אליהם קושרים את כל החבלים.",[[2.67,2.3,-5.35],[-2.67,2.3,-5.35],[3.09,2.3,-.2],[-3.09,2.3,-.2],[3.09,2.15,5.35],[-3.09,2.15,5.35]],[-7.4,8.2,-11.5],[0,1.6,-.4],[2.5,1.92,-3.9,0]],["כננת העוגן","כננת העוגן, והברווז הקטן שצמוד אליה. מרחיקים ידיים ורגליים מהשרשרת.",[[0,2.45,-3.55],[.46,2.3,-3.52]],[-2.3,4.1,-7.4],[.1,2,-3.6],[1.35,1.93,-3.2,1.1]],["בלוני הגז","בלוני הגז לבישול נמצאים כאן, בתא שבחרטום.",[[-1.25,2.45,-3.6]],[-4.6,4.3,-7.2],[-1,2,-3.5],[-.2,1.93,-2.9,.9]],["גלגלי הצלה","שני גלגלי הצלה על המעקה, אחד מכל צד. מישהו נפל למים? צועקים ״אדם בים!״ וזורקים לו גלגל.",[[3.38,3,3.6],[-3.38,3,3.6]],[7.6,5.6,9.6],[0,2.2,3.4],[2.95,1.77,4.2,-.9]],["עמדת ההגה","עמדת ההגה. כאן עומד הסקיפר, וכאן עוצרים את המנועים.",[[1.15,5,1.3]],[5.2,6.2,-3],[1,4.1,1.6],[2.95,1.77,4.6,2.6]],["רפסודת הצלה","רפסודת ההצלה מאחור, מתחת לדלת המוסך, ולידה מטף. רק הסקיפר מחליט אם לפתוח את הרפסודה.",[[0,2.15,5.62],[1,2,5.5]],[1.6,3,11.2],[.2,1.5,5.4],[2.2,1.77,5.4,Math.PI]],["סולם ומקלחת","סולם השחייה והמקלחת החיצונית מאחור. שוטפים רגליים לפני שעולים.",[[2.62,1.1,7],[3.22,2.3,5.7]],[6.6,3,11],[2.5,.9,6.2],[2.35,1.77,4.6,Math.PI]]],ry=[["אפודות הצלה","אפודות ההצלה מתחת לספה בסלון. אחת לכל אחד, ומודדים לפני שיוצאים.",[[1.05,2.5,2.35]],[-3,5.9,4.6],[1.3,2.1,2.2],[.2,1.9,3.1,-1.1]],["אותות מצוקה","גם אותות המצוקה מתחת לספה בסלון. רק הסקיפר משתמש בהם.",[[1.02,2.4,1.35]],[-2.8,5.6,3.2],[1.3,2,1.3],[.1,1.9,2,-1]],["מטף בסלון","המטף של הסלון מחובר לקיר. כל אחד צריך לדעת לשלוף אותו.",[[-1.95,2.95,3.72]],[1.8,5.6,.2],[-1.8,2.3,3.5],[-1.1,1.9,3.2,2.3]],["עזרה ראשונה","בארון התחתון, משמאל למקרר: ערכת עזרה ראשונה ושמיכת כיבוי.",[[-2.05,3,2.55]],[1.6,5.8,3.4],[-2,2.3,2.2],[-1.1,1.9,2.8,1.2]],["ברז הגז","ברז הגז הראשי נמצא במטבח. סוגרים אותו כשגומרים לבשל.",[[-.55,3.05,-.62]],[.9,5.6,3.4],[-.9,2.5,-.6],[-.5,1.9,.35,0]],["לוח החשמל ומכשיר הקשר","שולחן הקפטן: מכשיר הקשר ולוח החשמל. לא מכבים מפסק בלי לשאול.",[[2,3.1,-.75],[2.35,2.95,.35]],[-1.6,5.7,2.6],[1.9,2.3,-.4],[1.2,1.9,.5,-.7]],["ועוד מטפים","מטף בכל אחד מארבעת החדרים, ועוד אחד בתא האחורי. עם המטף שבסלון, שישה.",[[2.62,2.35,-3],[-2.62,2.35,-3],[2.62,2.25,3.2],[-2.62,2.25,3.2],[1,2,5.5]],[-6.4,10.2,8.6],[0,1.7,.4],[-.6,1.9,2.6,0]]],pc=class extends qi{get lift(){return 1}yachts(t){super.yachts(t.filter(e=>Math.abs(e[0])>10))}fit(t){let{white:e,steel:n,dark:i,teak:r,cush:o,glass:a}=t.userData.M,c=(m,p,v,x,_,b,w,E=0)=>{let A=new ht(new re(m,p,v),x);return A.position.set(_,b,w),A.rotation.y=E,A.castShadow=A.receiveShadow=!0,t.add(A),A},l=(m,p,v,x,_,b,w=m)=>{let E=new ht(new oe(w,m,p,16),v);return E.position.set(x,_,b),E.castShadow=E.receiveShadow=!0,t.add(E),E},h=At("#D3261C",{roughness:.35}),d=At("#F2701D",{roughness:.75}),f=At("#F3C52B",{roughness:.6}),u=At("#5E686C",{roughness:.35}),g=At("#B98A56",{roughness:.7}),y=(m,p,v)=>{l(.075,.36,h,m,p,v),l(.03,.09,i,m,p+.22,v),t.add(Ht(T(m,p+.24,v),T(m+.09,p+.1,v+.03),.012,i,6))};c(5.1,.03,5.1,r,0,1.885,1.38);for(let m of[-1,1])c(.12,.56,5.2,e,m*2.62,2.14,1.38);c(5.3,.56,.12,e,0,2.14,-1.24);for(let m of[-1,1])c(.75,.56,.1,e,m*2.25,2.14,3.98);c(3.2,.88,.62,e,-.75,2.33,-.86),c(3.24,.04,.66,u,-.75,2.79,-.86),c(.62,.88,1.7,e,-2.2,2.33,.3),c(.66,.04,1.74,u,-2.2,2.79,.3),c(.56,.02,.4,n,-1.5,2.812,-.88),t.add(Ht(T(-1.5,2.8,-1.08),T(-1.5,2.93,-1.08),.014,n,6),Ht(T(-1.5,2.93,-1.08),T(-1.5,3,-.9),.014,n,6)),c(.58,.025,.46,i,.25,2.815,-.86);for(let m of[.1,.4])for(let p of[-.98,-.74]){let v=new ht(new Pe(.075,.01,6,18),n);v.rotation.x=Math.PI/2,v.position.set(m,2.835,p),t.add(v)}l(.05,.1,f,-.55,2.45,-.53),c(.16,.03,.05,f,-.55,2.5,-.5),c(.66,1.72,.66,n,-2.18,2.75,1.52),c(.02,1.6,.02,i,-1.84,2.75,1.3),c(.6,.84,.86,e,-2.2,2.31,2.36),c(.64,.04,.9,u,-2.2,2.75,2.36),c(.02,.02,.3,i,-1.89,2.55,2.36),c(.2,.14,.05,At("#2E9E5B",{roughness:.6}),-1.9,2.3,2.2),c(.05,.1,.02,e,-1.85,2.3,2.228),c(.8,.4,2.6,e,2.08,2.09,2.45),c(.82,.12,2.62,o,2.06,2.35,2.45),c(.16,.46,2.62,o,2.46,2.58,2.45),c(2,.4,.62,e,1.2,2.09,3.56),c(2,.12,.64,o,1.2,2.35,3.54),c(1.9,.46,.14,o,1.2,2.58,3.84),c(.9,.05,1.1,g,.72,2.62,2.25),l(.05,.7,n,.72,2.26,2.25);for(let m=0;m<4;m++){let p=c(.3,.13,.36,d,1.42+m%2*.12,1.97+(m>1?.13:0),2.3+m%2*.42,.2*m);c(.31,.035,.06,i,p.position.x,p.position.y,p.position.z,.2*m)}c(.36,.17,.24,At("#E8541A",{roughness:.5}),1.4,1.985,1.42),c(.37,.03,.1,e,1.4,2.03,1.42),c(.86,.06,.62,g,2.05,2.62,-.82),c(.06,.7,.6,e,1.66,2.25,-.82),c(.62,.4,.05,i,2.05,2.9,-1.08),c(.54,.32,.01,At("#2F8FB0",{roughness:.2}),2.05,2.9,-1.05),c(.2,.09,.16,i,1.8,2.7,-.72),c(.44,.42,.44,o,2,2.1,-.12),c(.06,.62,.72,i,2.52,2.62,.38);for(let m=0;m<12;m++)c(.03,.05,.03,m%5?n:h,2.475,2.44+m%3*.17,.14+Math.floor(m/3)*.16);y(-1.95,2.36,3.86);for(let m of[-1,1]){let p=new ht(new Pe(.21,.062,10,26,4.9),f);p.position.set(m*3.36,2.42,3.6),p.rotation.set(0,Math.PI/2,-2.45+Math.PI),p.castShadow=!0,t.add(p)}{let m=At("#F4F3EE",{roughness:.45}),p=new ht(new oe(.3,.3,1.05,22),m);p.rotation.z=Math.PI/2,p.position.set(0,1.52,5.58),p.castShadow=!0,t.add(p);for(let v of[-.3,.3]){let x=new ht(new oe(.312,.312,.05,22),i);x.rotation.z=Math.PI/2,x.position.set(v,1.52,5.58),t.add(x)}c(1.2,.06,.62,n,0,1.18,5.52);for(let v of[-.5,.5])t.add(Ht(T(v,1.18,5.2),T(v,1.18,5.85),.02,n,6));y(1,1.42,5.42)}for(let m of[2.4,2.84])t.add(Ht(T(m,.55,6.95),T(m,-.75,7.05),.02,n,8));for(let m=0;m<4;m++)t.add(Ht(T(2.4,.3-m*.29,6.97),T(2.84,.3-m*.29,6.97),.018,r,6));t.add(Ht(T(3.22,1.75,5.7),T(3.22,2.05,5.7),.018,n,6));{let m=l(.05,.05,n,3.17,2.07,5.72);m.rotation.x=.9}for(let m of[-1.4,-1.12])l(.12,.16,At("#2E6FB5",{roughness:.4}),m,2.03,-3.6,.08),l(.035,.07,n,m,2.14,-3.6)}build(t){super.build(t);let e=this.S;this.gw.visible=!1;let n=e.solid(At("#FFC61A",{roughness:.35}),{key:"boat"});n.emissive?.set?.("#7A4E00"),this.pins=[...Array(6)].map(()=>{let i=new ht(new $r(.15,.34,20),n);return i.rotation.x=Math.PI,i.castShadow=!0,i.visible=!1,i.frustumCulled=!1,e.scene.add(i),i}),this.spot=[0,1].map(()=>({stand:T(0,0,0),hide(){}})),this.P.push(...this.spot)}rows(){return this.kind==="in"?ry:sy}lines(){return[[0,this.kind==="in"?"מרימים את הגג ומסתכלים פנימה. הרהיטים מצוירים בערך, אבל הדברים במקום הנכון.":"סיור קצר על הסיפון: מה נמצא איפה. אפשר לעצור בכל רגע ולסובב את הסירה."],...this.rows().map((t,e)=>[_i+e*Ni,t[1],e===uo-1?"ok":void 0])]}says(){return this.rows().map((t,e)=>[_i+e*Ni+.7,_i+(e+1)*Ni-.25,5,"כאן",`״${t[0]}״`])}at(t,e=t){let n=this.S,i=this.P,r=this.rows(),o=this.kind==="in";n.time.value=e,this.poses(e);let a=this.pose,c=this.place(0,Math.sin(e*1.05)*.02,iy,0,Math.sin(e*1.05+.6)*.003,Math.sin(e*.8)*.005),l=0;this.wind(e,Math.PI+Math.sin(e*.7)*.13+.2),this.fenders(90,0,e);let h=o?D(.5,2.4,t):0,d=this.b.userData.roof;d.position.y=h*9,d.visible=h<.97,this.fl.e.visible=h<.05;let f=Ft((t-_i)/Ni,0,uo-.001),u=t<_i?-1:Math.floor(f),g=r[Math.max(0,u)],y=t<_i?0:(f-u)*Ni;if(this.pins.forEach((L,k)=>{let G=u>=0&&g[2][k],V=G?D(.35+k*.12,.75+k*.12,y)*(1-D(Ni-.35,Ni-.05,y)*(u<uo-1?1:0)):0;if(L.visible=V>.02,L.visible){let $=c(G[0],G[1]+.22+.07*Math.sin(e*3.4+k)+(1-V)*.9,G[2]);L.position.copy($),L.scale.setScalar(.35+.65*V)}}),u>=0){let L=g[2][0],k=c(...L);this.spot[0].stand.set(k.x,k.y-1.32,k.z)}let m=(L,k,G,V,$)=>this.stand(L,c,k,G,V,$,l),[p,v,x,_,b]=i,w=g[5],E=u>0?r[u-1][5]:w,A=D(0,.9,y),C=u>0&&A<1&&Math.hypot(w[0]-E[0],w[2]-E[2])<3.2,M=!C&&u>0&&A<.5,S=M?E:w,P=C?B(E[0],w[0],A):S[0],U=C?B(E[2],w[2],A):S[2];{let L=g[2][0],k=Math.atan2(-(L[0]-P),-(L[2]-U)),G=Math.hypot(L[0]-P,L[2]-U);p.pose(C?{go:1}:y>.9||u<0?{l:[.06,.12,.25],r:[Ft(1.15+(L[1]-S[1]-1.3)*.5,.45,2.2)+.05*Math.sin(e*2.4),.06,.1],lean:L[1]-S[1]<.9?.18:.02,nod:L[1]-S[1]<.9?.25:0}:a.idle),this.stand(p,c,P,C?B(E[1],w[1],A):S[1],U,C?Math.atan2(-(w[0]-E[0]),-(w[2]-E[2])):k,l,o)}v.pose(a.idle),m(v,-1.4,1.77,4.55,2.2),o&&t>.4&&m(v,-2.9,1.77,4.75,1.2),x.pose({...a.idle,crouch:0}),m(x,o?0:-2.45,1.92,o?-4.2:-1.6,o?Math.PI:1.2),h<.05?this.helm(c,l,.25):_.at(0,-60,0,0),this.pole.visible=this.fq.e.visible=!o,b.pose(a.idle),this.ashore(b,4.2,1.6,.4),this.r1.set(()=>T(0,-9,0)),this.r2.set(()=>T(0,-9,0)),this.co.forEach(L=>{L.visible=!1}),this.wr.forEach(L=>{L.g.visible=!1}),this.a&&(this.a.visible=!1),n.U.wash.value.set(0,-60,0,0);let I=L=>{let k=c(...L);return[k.x,k.y,k.z]},z=[[0,...o?[I([-7.6,6.4,9.2]),I([0,2.4,1])]:[I([-8.6,6,-9.4]),I([0,1.8,0])]],[_i-.6,...o?[I([-4.6,8.4,6.4]),I([0,2,1.4])]:[I([-8.4,7,-10.6]),I([0,1.7,-.4])]]];r.forEach((L,k)=>{z.push([_i+k*Ni+1.3,I(L[3]),I(L[4])],[_i+(k+1)*Ni-.35,I([L[3][0]*.96,L[3][1]*.98,B(L[3][2],L[4][2],.05)]),I(L[4])])}),this.path(z,Math.min(t,sd),13),this.shoot()}};Object.assign(pc,{TIE:null,KIND:{out:{n:"בחוץ"},in:{n:"בפנים"}},ROLE:[],views:0,END:sd,STOPS:[1,...Array.from({length:uo},(s,t)=>_i+t*Ni+2.6)],AT:{hit:-1,in:-1,go:0,pull:-2,lay:[-1,-1],more:Array.from({length:uo},(s,t)=>[_i+t*Ni+.7,t===uo-1?"ok":"call"])},first:"out",title:"סיור בסירה",wait:"מכינים את הסירה",warm:[2,_i+2,20,sd+1]});var Kl=s=>class extends s{extras(t=2,e=1){let n=this.S;if(this.rings=[...Array(t)].map(()=>{let l=new He(new Pe(.24,.014,6,24),this.r1.e.material,8),h=new se().setFromEuler(new Ve(Math.PI/2,0,0));for(let d=0;d<8;d++)l.setMatrixAt(d,new Gt().compose(T((d%3-1)*.03,.02+d*.026,d%2*.03),h,T(1+d%3*.1,1+d%2*.12,1)));return l.castShadow=!0,l.frustumCulled=!1,l.visible=!1,n.scene.add(l),l}),!e)return;let i=n.solid(At("#F1EFE8",{roughness:.6}),{key:"boat"}),r=n.solid(At("#2F7FE0",{roughness:.5}),{key:"boat"}),o=new Xt,a=new ht(new oe(.13,.15,.95,14),i),c=new ht(new oe(.15,.13,.1,14),r);a.position.y=.475,c.position.y=1,o.add(a,c),Mn(o,n),o.position.set(-this.px,cn,1.05),n.scene.add(o),this.cable=new Ue(n,.02,"#3F8FE6",40)}power(t,e,n,i){let r=this.cable;if(t>=1)return void(r.e.visible=!1);let o=e(n*2.2,1.95,5),a=T(-this.px,cn+.72,.93),c=a.clone().lerp(o,Math.pow(t,1.1)),l=Je(i&&t>.02&&t<.97?i:o,c,.5+.5*Math.sin(t*3.14));r.set(h=>{let d=l(h);return d.z>-.05?d.y=Math.max(d.y,cn+.03):d.y=Math.max(d.y,.03),d})}off(t,e,n,i,r,o,a,c,l,h,d,f,u,g=0,y=null){let m=.012*Math.sin(h*1.6),p=l<a+.35?0:Ft((l-a-.35)/(c-a-.35)),v=D(a-.7,a+.3,l);this.wr[e]?.at(n.clone().add(T(0,-.02,0)),f,l<a);let x=this.rings[e];if(x&&u&&(x.position.copy(d(...u)),x.rotation.y=f,x.count=Math.max(1,Math.round(p*8)),x.visible=p>.12),t.e.visible=p<1,p>=1)return;y&&p>0&&(n=n.clone().lerp(y.hand(0),D(0,.08,p)*(1-D(.92,1,p))));let _=(w,E)=>E>.02?cn+.03:.02+Math.sin(w*2+h)*.012,b=i.clone();if(p===0)return this.loop(t,n,r,b,.165,o,.045+.1*v+g+m,.045+.55*v+g*1.2+m,-.12,1.25,_);this.slip(t,Math.pow(p,.9),n,r,b,.165,o,.16+.1*Math.sin(p*3.1)+g,.6+g,-.12,1.25,_)}stow(t,e,n){this.fd.forEach((i,r)=>{let{q:o,y:a}=i.userData,c=1-D(e+r%4*.28,e+.9+r%4*.28,t);i.visible=c>.02,i.position.y=B(a+1.35,a,c),i.rotation.z=o?-o*(1-c)*.9+Math.sin(n*1.7+r)*.02:0})}hauler(t,e,n,i,r){let o=this.pose;t.pose(i<e-1.1?o.idle:i<e+.35?o.tie:i<n?o.haul(i*2):i<n+.9?o.tie:o.idle)}walkers(t,e,n){t.pose({go:1})}},Nn=4.6,En=9.6,ga=11.5,qn=12.6,Qi=14.6,ba=13,Dn=16.4,Yn=28,fo=29.4,Se=33.8,mc=35.2,Sa=41,oy=-8.55,Jl=-42.5,Bp=s=>{let t=1.1*D(ba,ba+2.2,s),e=Ft((s-ba-1.6)/(Yn-ba-1.6)),n=.7*e+.3*D(0,1,e);return B(oy-t,Jl+5.12+.55,n)-(s>Se?Math.pow(s-Se,1.7)*.42:0)},ay=s=>{let t=Math.max(.3,Bp(s)-5.12-Jl-.4),e=1.95-pi(0,Jl)-.4;return Math.hypot(t,e)*1.03},xc=class extends Kl(qi){build(t){this.px=1.75,super.build(t),this.extras(2)}lines(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין";return[[0,"הסקיפר: ״יוצאים. כולם לעמדות!״ קודם מנתקים את החשמל."],[2.4,"״כבל בפנים!״ ואחריו הכבש. רק אז נוגעים בחבלים."],[Nn,"בחרטום: הכננת אוספת קצת שרשרת, והחבל הדק מתרופף."],[Nn+2.3,"פותחים את החבל הדק ומוציאים אותו מהטבעת. עכשיו השרשרת חופשית."],[En-1.1,`מאחור: חבל ${n} קודם. הרוח מ${e}, ולכן הוא רפוי.`],[En+.7,"משחררים קצה אחד ומושכים בשני. לא צריך לרדת לרציף."],[qn-.6,`עכשיו חבל ${e}, זה שהחזיק מול הרוח. הכננת כבר מושכת קדימה.`],[Qi+.1,"״חבלים בפנים!״ רק עכשיו מותר לתת גז."],[Dn+1,"לאט וישר קדימה, מעל השרשרת שלנו. הפנדרים נשארים בחוץ."],[21.5,"מי שבחרטום מצביע לאן השרשרת יורדת, ואומר בקול כמה עוד בחוץ."],[Yn-1.6,"השרשרת ישרה, והעוגן מתחתינו."],[fo+.2,"״השתחרר!״ בודקים שלא עלתה עם העוגן שרשרת של שכן."],[Se,"״עוגן למעלה!״ עכשיו הסירה באמת חופשייה."],[mc+.4,"רחוקים מכולם. אוספים את הפנדרים ואת החבלים.","ok"]]}says(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין",i=[20,15,10].map(r=>{let o=Dn;for(;o<Yn&&ay(o)>r;)o+=.05;return o<Yn?[o,r]:0}).filter(Boolean);return[[0,1.4,3,"סקיפר","״יוצאים! לעמדות!״"],[2.3,3.5,1,"ירכתיים","״כבל בפנים!״"],[3.7,4.7,1,"ירכתיים","״כבש בפנים!״"],[Nn+.5,Nn+1.8,2,"עוגן","״הכננת אוספת!״"],[Nn+3.9,Nn+5.2,2,"עוגן","״השרשרת חופשית!״"],[En-.9,En+.2,3,"סקיפר",`״לשחרר ${n}!״`],[ga-.2,ga+1,1,"ירכתיים",`״${n} בסירה!״`],[qn-.6,qn+.4,3,"סקיפר",`״לשחרר ${e}!״`],[Qi-.1,Qi+1.4,0,"ירכתיים","״חבלים בפנים!״"],[Dn-.1,Dn+1.4,3,"סקיפר","״קדימה, לאט!״"],...i.map(([r,o],a)=>[r,Math.min(i[a+1]?.[0]??Yn+.4,r+2)-.05,2,"עוגן",`״${o} מטר!״`]),[fo+.1,fo+1.6,2,"עוגן","״השתחרר!״"],[Se-.1,Se+1.9,2,"עוגן","״עוגן למעלה!״"],[mc+.2,mc+2,3,"סקיפר","״אוספים פנדרים!״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P,o=(n.time.value=e,this.poses(e),this.pose),a=Bp(t),c=D(En+.8,qn+1,t)*(1-D(qn+3.2,qn+7,t)),l=-i*.45*c,h=D(Se+.6,Sa,t)*.22*-i,d=this.place(l-Math.sin(h)*(t>Se?Math.pow(t-Se,1.7)*.2:0),Math.sin(e*1.05)*.025,a,i*.035*c+h,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.007),f=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),this.stow(t,mc,e),this.weigh(t,e,d,{AZ:Jl,BR:fo,UP:Se,OV:Yn});let u=this.unload(t,Nn);this.deckChain(u,d,e);let g=(M,S,P,U,I)=>this.stand(M,d,S,P,U,I,f),[y,m,p,,v]=r,x=M=>d(M*3.09,1.86,5.35),_=M=>M>0?this.post.s:this.post.p,b=t>Dn&&t<Se,w=D(Yn-3,Yn,t);t>Nn-.8&&t<ba?this.bowOff(p,u,t,g):(p.pose(t>Se&&t<Se+2.2?{l:[.1,.12,.25],r:[2.75,.22,.12]}:b?{l:[.35,.12,.5],r:[B(1.42,.62,w)+Math.sin(e*2.2)*.05,-.1,.04],lean:.16+.14*w,nod:.1+.2*w,crouch:.05}:o.idle),g(p,.62,1.93,-4.08,0)),this.helm(d,f,1-D(qn,Dn,t));let E=D(.7,2.3,t),A=1-D(2.6,4,t);if(t<En-1.6){let M=t>2.3&&t<4.5;m.pose(t<2.3?o.haul(t*2):M?{l:[.75,.1,.45],r:[.85+.4*(1-A),.1,.4],lean:.45*A+.05,crouch:.25*A}:o.idle),g(m,-i*B(2.2,2.66,D(4.5,5.1,t)),1.77,5.36,Math.PI)}else this.hauler(m,En,ga,t,e),g(m,-i*2.66,1.77,5.32,Math.PI);this.hauler(y,qn,Qi,t,e),g(y,i*2.66,1.77,5.32,Math.PI),this.power(E,d,-i,m.hand(1)),this.ramp(A,d,i);let C=(M,S,P,U,I)=>{let z=x(P);this.off(M,S,z,z.clone().add(T(-P*.1,-.01,-.16)),_(P),P>0?-1:1,U,I,t,e,d,f,[P*2.22,1.79,5.62],P===i?0:.12*D(En-2,En,t),P===i?y:m)};if(C(this.r2,1,-i,En,ga),C(this.r1,0,i,qn,Qi),this.co.forEach(M=>{M.visible=!1}),v.pose(t>Qi&&t<Qi+7?{l:[.1,.1,.3],r:[2.7,.35+Math.sin(e*5)*.25,.2]}:o.idle),this.ashore(v,i*2,1.5,0),n.U.wash.value.set(d(0,0,0).x,a,-(.5*D(Dn,Dn+1.2,t)*(1-D(Yn-1.5,Yn,t))+.8*D(Se+.3,Se+1.6,t)),f),this.kind==="skip")return this.behind(3,[[0,T(0,1.4,1)],[Nn,d(0,1.2,-13),1.4],[En-1.4,d(-i*3.2,1.4,8),1.4],[qn-.7,d(i*3.2,1.4,8),1.2],[Dn-.4,d(0,.8,-16),1.5],[20,d(-i*4.4,1.2,-8),1.3],[23,d(0,.8,-14),1.3],[Se+1.4,d(0,1.4,-22),1.4]],t),this.shoot();if(this.kind==="crew"&&this.role==="anchor")return this.behind(2,[[0,d(0,.9,-11)],[Nn-.6,d(.05,1.95,-4),.8],[En,d(-i*2,1.6,5),1.6],[Dn-.6,d(0,.2,-10),1.5],[Yn-3,d(0,-.2,-8.6),1.6],[Yn,d(0,-.5,-6.7),1.2],[Se-.2,d(0,1.4,-6.6),.9],[Se+1.8,d(0,1.4,-20),1.6]],t,(M=>({side:B(1,-1.25,M),back:B(2.3,1.6,M)}))(D(Dn,Dn+2,t)*(1-D(Se,Se+1.6,t)))),this.shoot();if(this.kind==="crew"){let M=this.head(y);return this.eyes(y,M,this.gaze([[0,T(-i*1.6,1.4,1.2)],[2.5,d(-i*2.6,1.2,7.6),.8],[4.8,d(i*2.4,1.9,3),1],[7,T(i*1.6,1.6,1.4),1],[En-1,d(-i*2.9,1.7,6),1],[qn-1,_(i).clone().add(T(0,.2,0)),1],[Qi+.5,T(0,1.8,3),1.2],[Dn+3,d(i*4.4,1,2),1.6],[21,d(0,1.4,12),1.6],[Se+1,T(0,1.8,0),1.4]],t,M),13,i*1.12,2.95,.05),this.shoot()}this.path([[0,[-i*8,4.2,5.4],[-i*1.6,1.6,-1.6]],[4,[-i*7.2,3.4,5],[-i*1.8,1.6,-1.8]],[Nn+.8,[-1.7,3.7,-14.9],[.14,2,-12.5]],[Nn+3.2,[-1.6,3.7,-14.8],[.14,2,-12.5]],[8.75,[-i*5.4,7.6,-6],[0,1.4,-8]],[En+.1,[-i*7.4,3,3.6],[-i*2.9,1.8,-1.2]],[ga-.2,[-i*6.9,3,3.8],[-i*2.6,1.8,-1.4]],[(ga+qn)/2,[0,5.6,7.2],[0,1.8,-3.6]],[qn+.3,[i*7.6,3,3.8],[i*2.9,1.8,-1.4]],[Qi+.3,[i*6.8,3.4,3.2],[i*2,1.7,-3.4]],[Dn+1.6,[i*4.6,5.6,2.6],[0,1.4,-10]],[21.5,[i*10.5,4.6,-27],[0,1.5,-17]],[Yn-2.4,[i*8.8,2.6,-46],[0,1.5,-33]],[Yn,[i*5.6,1.4,-48.6],[0,.7,-42]],[fo-.4,[i*4.6,-2.9,-48.2],[0,-4.6,-42.8]],[fo+1,[i*4.6,-2.4,-48],[0,-3.6,-42.6]],[Se-1.2,[i*4.8,1.9,-48.2],[0,1,-42.2]],[Se+.2,[i*5.2,2.6,-48.8],[0,1.7,-41.6]],[mc+1.6,[i*10,4.2,-56],[0,1.8,-41]],[Sa,[i*14,6.4,-64],[0,1.8,-46]]],t,B(13,18,D(Se,Sa,t))),this.shoot()}};Object.assign(xc,{TIE:null,KIND:ln,ROLE:["stern","anchor"],views:1,ENTER:{stern:.4,anchor:Nn-.4},END:Sa,STOPS:[1.4,3.4,Nn+1.4,Nn+3.6,En+1.1,qn+.9,Qi+.6,Dn+2.4,22,Yn+.3,fo+1.2,Se+.8,Sa-.5],AT:{hit:-1,in:-1,go:0,pull:En,lay:[ba+1,Se],more:[[En+.2,"rope"],[qn+.2,"rope"],[Qi,"call"],[Dn,"wash"],[Se,"ok"]]},first:"up",title:"יוצאים מהמרינה",wait:"מתכוננים לצאת",warm:[2,Nn+2,12,24,Se-1,Sa+1]});var ai=5.6,Dr=7.5,Mi=8.6,Ji=10.4,er=9.3,ge=15,oi=20.6,ns=21.4,Fr=26.2,gc=31,cy=-8.75,ly=s=>cy-3.5*D(er,er+4.4,s)-(s>ns?Math.pow(s-ns,1.75)*.62:0),vc=class extends Kl(ao){build(t){this.px=1.75,super.build(t),this.extras(2)}lines(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין";return[[0,"הסקיפר: ״יוצאים!״ המנוע דולק, בניוטרל. קודם מנתקים את החשמל."],[2.4,"״כבל בפנים!״ ואחריו הכבש."],[ai-1.1,`משחררים קודם מאחור: חבל ${n}. הרוח באה מהצד השני.`],[ai+.7,"משחררים קצה אחד, ומושכים בשני עד שכל החבל בסירה."],[Mi-.6,`ועכשיו חבל ${e}. צד הרוח משתחרר אחרון.`],[er+.9,"המורינגים היו מתוחים, והם מושכים אותנו קדימה. בלי גז."],[ge-1.6,"עכשיו המורינגים רפויים. בחרטום מתכוננים שניים."],[ge-.1,"מורידים למים את כל החבל, ישר למטה. לא זורקים אותו קדימה."],[ge+1.9,"החבל שוקע לאט אל גוש הבטון. בינתיים המדחפים לא מסתובבים."],[oi-.2,"״חופשי!״ כבר לא רואים את המורינג. רק עכשיו נותנים גז."],[ns+1,"ישר קדימה. גם לשכנים יש מורינג מתחת למים, משני הצדדים."],[Fr+.2,"רחוקים מכולם. אוספים את הפנדרים.","ok"]]}says(t){let e=t>0?"ימין":"שמאל",n=t>0?"שמאל":"ימין";return[[0,1.6,3,"סקיפר","״יוצאים! מנוע בניוטרל!״"],[2.3,3.5,1,"ירכתיים","״כבל בפנים!״"],[3.7,4.8,1,"ירכתיים","״כבש בפנים!״"],[ai-.9,ai+.2,3,"סקיפר",`״לשחרר ${n}!״`],[Dr-.2,Dr+.9,1,"ירכתיים",`״${n} בסירה!״`],[Mi-.6,Mi+.4,3,"סקיפר",`״לשחרר ${e}!״`],[Ji-.1,Ji+1.4,0,"ירכתיים","״ירכתיים חופשי!״"],[ge-1,ge+.2,3,"סקיפר","״להוריד מורינג!״"],[ge+1.1,ge+2.7,2,"חרטום","״שניהם במים!״"],[ge+3.2,ge+4.8,2,"חרטום","״עוד שוקע!״"],[oi-.2,oi+1.2,2,"חרטום","״חופשי!״"],[ns,ns+1.5,3,"סקיפר","״קדימה, לאט!״"],[Fr,Fr+1.8,3,"סקיפר","״אוספים פנדרים!״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P,o=(n.time.value=e,this.poses(e),this.pose),a=ly(t),c=D(ai+.8,Mi+.8,t)*(1-D(er+1,er+4,t)),l=-i*.38*c,h=this.place(l,Math.sin(e*1.05)*.025,a,i*.03*c,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.007),d=this.b.rotation.y;this.wind(e,(i>0?Math.PI:0)+Math.sin(e*.7)*.13+i*.22),this.stow(t,Fr,e);let f=(C,M,S,P,U)=>this.stand(C,h,M,S,P,U,d),[u,g,y,,m]=r,p=C=>h(C*3.09,1.86,5.35),v=C=>C>0?this.post.s:this.post.p;this.helm(h,d,1-D(Mi,ge-1,t));let x=D(.7,2.3,t),_=1-D(2.6,4,t),b=bn(Dr+1,ge-1.6,t),w=(C,M)=>{let S=t-ge,P=Ft(S/.9);C.pose(S<-1.2?o.idle:S<0?{l:[.75,.05,.5],r:[.8,.05,.5],lean:.55,crouch:.35}:S<1.3?{l:[B(.8,.55,P),.18,.12],r:[B(.85,.6,P),.18,.12],lean:.62,crouch:.4,nod:.3}:t<oi?{l:[.2,.1,.3],r:[.35,.1,.3],lean:.42,nod:.45,crouch:.1}:t<oi+1.6?{l:[.1,.12,.25],r:[2.7,.2,.15]}:o.idle),f(C,M*2.45,1.92,-4.72,-M*.42)};if(t<ai-1.6){let C=t>2.3&&t<4.5;g.pose(t<2.3?o.haul(t*2):C?{l:[.75,.1,.45],r:[.85+.4*(1-_),.1,.4],lean:.45*_+.05,crouch:.25*_}:o.idle),f(g,-i*B(2.2,2.66,D(4.5,5.1,t)),1.77,5.36,Math.PI)}else if(t<Dr+1)this.hauler(g,ai,Dr,t,e),f(g,-i*2.66,1.77,5.32,Math.PI);else if(b<1){let C=b;this.walkers(g,e,D(0,.05,C)*(1-D(.95,1,C))),f(g,-i*(C<.12?B(2.66,2.93,C/.12):C>.88?B(2.93,2.45,(C-.88)/.12):2.93),1.77+.15*C,B(5.32,-4.72,C),B(Math.PI,0,D(0,.06,C)))}else w(g,-i);t>ge?u.pose({l:[.2,.1,.3],r:[.3,.1,.3],lean:t<oi?.35:.05,nod:t<oi?.4:0}):this.hauler(u,Mi,Ji,t,e),f(u,i*2.66,1.77,5.32,Math.PI),w(y,i),this.power(x,h,-i,g.hand(1)),this.ramp(_,h,i);let E=(C,M,S,P,U)=>{let I=p(S);this.off(C,M,I,I.clone().add(T(-S*.1,-.01,-.16)),v(S),S>0?-1:1,P,U,t,e,h,d,[S*2.22,1.79,5.62],0,S===i?u:g)};if(E(this.r2,1,-i,ai,Dr),E(this.r1,0,i,Mi,Ji),this.co.forEach(C=>{C.visible=!1}),m.pose(t>Ji&&t<Ji+6?{l:[.1,.1,.3],r:[2.7,.35+Math.sin(e*5)*.25,.2]}:o.idle),this.ashore(m,i*2,1.5,0),this.sink(t,e,h,d,{[i]:y,[-i]:g}),n.U.wash.value.set(l,a,-.85*D(ns,ns+1.3,t),0),this.kind==="skip")return this.behind(3,[[0,T(0,1.4,1)],[ai-1.4,h(-i*3.2,1.4,8),1.2],[Mi-.7,h(i*3.2,1.4,8),1.2],[Ji+.6,h(0,1,-12),1.6],[ge-.6,h(i*2.4,1.2,-8),1],[ge+2.6,h(-i*2.4,1.2,-8),1.2],[oi,h(0,1,-14),1],[ns+2,h(0,1.2,-20),1.2]],t),this.shoot();if(this.kind==="crew"&&this.role==="bow")return this.behind(2,[[0,h(i*2.6,1.6,-7.5)],[ai,h(-i*1.5,1.8,4),1.6],[Ji+.3,h(i*2.8,.8,-9),1.6],[ge-.6,h(i*2.8,1.6,-5.9),1],[ge+.8,h(i*2.9,-.6,-7.2),1],[oi+.6,h(0,1.2,-14),1.4]],t,{side:-i*1.15,back:1.7,lift:.5}),this.shoot();if(this.kind==="crew"){let C=this.head(u);return this.eyes(u,C,this.gaze([[0,T(-i*1.6,1.4,1.2)],[2.5,h(-i*2.6,1.2,7.6),.8],[4.6,h(i*2.4,1.9,3),.8],[Mi-1,v(i).clone().add(T(0,.2,0)),1],[Ji+.4,T(0,1.8,3),1.2],[ge,h(i*2.4,.2,8.4),1.4],[oi+.4,T(0,1.8,3),1.4]],t,C),13,i*1.12,2.95,.05),this.shoot()}let A=this.block;this.path([[0,[-i*8,4.2,5.4],[-i*1.6,1.6,-1.6]],[4,[-i*7.2,3.4,5],[-i*1.8,1.6,-1.8]],[ai+.2,[-i*7.4,3,3.6],[-i*2.9,1.8,-1.2]],[Dr-.4,[-i*6.9,3,3.8],[-i*2.6,1.8,-1.4]],[(Dr+Mi)/2,[0,5.6,7.2],[0,1.8,-3.6]],[Mi+.2,[i*7.6,3,3.8],[i*2.9,1.8,-1.4]],[Ji,[i*7.2,3.6,3.2],[i*1.8,1.7,-3.4]],[er+4,[i*9.4,3.4,-22],[i*.8,1.5,-13]],[ge-.6,[i*6.8,2.6,-23.4],[i*1.8,1.5,-17]],[ge+1.3,[i*6.6,2,-23.6],[i*1.8,.9,-17.6]],[ge+2.3,[i*6.2,-1.2,-27.4],[i*1.2,-1.9,-20.5]],[ge+4.2,[i*5.6,-2.4,-31.5],[i*.6,-3.3,-24]],[oi-.4,[i*5.2,-2.9,-33.5],[i*.3,-3.9,-26]],[oi+.7,[i*7.4,3,-27],[0,1.6,-16.5]],[ns+2.6,[i*9.8,4,-31],[0,1.5,-17]],[Fr+1.4,[i*11,4.6,-48],[0,1.6,-31]],[gc,[i*14,7,-66],[0,1.4,-44]]],t,B(13,17,D(Fr,gc,t))),this.shoot()}sink(t,e,n,i,r){let o=this.w,a=new Gt,c=new se,l=0;[[o,0],[-o,.25]].forEach(([h,d],f)=>{let u=t-ge-d,g=T(h*1.35,cn+.15,.44),y=this.block.clone().add(T(h*.16,0,.06)),m=n(h*2.67,2.05,-5.35),p=r[h].hand(1),v=Ft((u-.9)/.7),x=u>1.6?1-Math.exp(-(u-1.6)/1.55):0,_=D(er,er+4.2,t);this.wb[f].at(m.clone().add(T(0,-.09,0)),i,u<-.55),(!this.e0?.[h]||u<=.95)&&((this.e0??(this.e0={}))[h]=null);let b=m.clone().lerp(p,D(-.7,-.2,u)),w=T(m.x+h*.25,.02,m.z-.35),E=B(w.z,y.z,.1),A=u<0?b:u<1.6?b.lerp(w,D(0,1.6,u)):T(w.x,B(w.y,pi(w.x,E)+.06,x),B(w.z,E,x)),C=u>0?D(0,5.4,u):0,M=S=>{let P=A.clone().lerp(y,S),U=pi(P.x,P.z)+.05,I=B(.3,2.6,_),z=P.y-I*4*S*(1-S)*.5+Math.sin(e*1.05-S*2)*.02*(1-C),L=S*10,k=U+(A.y-U)*Math.exp(-Math.pow(L/B(6,2.2,C),1.3)),G=_*Math.sin(S*15+f*2)*.34*Math.sin(S*3.14)*(.35+.65*C);return P.y=Math.max(U,B(z,Math.min(z,k),Ft(C*1.6))),S>.9&&(P.y=Math.max(P.y,B(P.y,y.y,(S-.9)/.1))),P.x+=G,P.z+=G*.3,P};this.thin[f].e.visible=!1,this.fat[f].set(M);{let S=M(.35);this.tail[f].set(P=>{let U=g.clone().lerp(S,P),I=pi(U.x,U.z)+.05;return U.y=Math.max(I,B(U.y,Math.max(I,-1.9-1.8*C),Math.pow(Math.sin(P*3.14),.45))),U.x+=Math.sin(P*9+f)*.25*Math.sin(P*3.14),U})}for(let S=0;S<110;S++){let P=M((S+.5)/110),U=S*2.4;P.x+=Math.cos(U)*.036,P.y+=Math.sin(U)*.036,c.set(Math.sin(U*3),Math.cos(U),Math.sin(U),1).normalize();let I=.55+.75*(Math.sin(S*7.7)*.5+.5);a.compose(P,c,T(I*.8,I*1.3,I*.8)),this.shell.setMatrixAt(l++,a)}}),this.shell.instanceMatrix.needsUpdate=!0}};Object.assign(vc,{KIND:ln,ROLE:["stern","bow"],views:1,ENTER:{stern:.4,bow:Ji+.4},END:gc,STOPS:[1.4,3.4,ai+1.1,Mi+.9,er+3.4,ge-.4,ge+1,ge+4,oi+.4,ns+2.4,gc-.5],AT:{hit:-1,in:-1,go:0,pull:ai,lay:[ns,Fr],lay0:"wash",more:[[ai+.2,"rope"],[Mi+.2,"rope"],[ge+1.2,"drop"],[oi,"call"],[Fr,"ok"]]},first:"up",title:"יוצאים מהמורינג",wait:"מתכוננים לצאת",warm:[2,9,ge+1,ge+4,gc+1]});var Ki=1.8,ts=6,xa=7.7,es=8.6,va=10.3,tr=11.2,Nr=12.9,me=14.2,ji=19.2,bi=20.4,ya=22,ke=22.8,wa=31.2,hy=.33,$l=[3.45,0,-4.75],yc=class extends Kl(Cr){build(t){super.build(t),this.extras(4,0);let e=this.S,n=this.hf=new Xt;n.add(ec(e,e.solid(At("#2A5C94",{roughness:.42}),{key:"boat"})),Ht(T(0,.44,0),T(0,.98,0),.012,e.solid(At("#EFEDE6",{roughness:.9}),{key:"cloth"}),5)),n.traverse(i=>{i.castShadow=!0}),e.scene.add(n)}lines(){return[[0,"הסקיפר: ״יוצאים. הרוח מצמידה אותנו לרציף, אז נעשה תרגיל קטן.״"],[Ki-.1,"קודם עוד שני פנדרים בחרטום: אחד בקצה, ואחד בפינה שעליה הסירה תסתובב."],[Ki+1.5,"ומישהו עומד עם עוד פנדר מוכן ביד."],[ts-.8,"משחררים את חבל החרטום."],[es-.8,"משחררים גם את חבל הירכתיים."],[tr-.8,"עכשיו משחררים את הספרינג האחורי."],[Nr+.2,"נשאר רק הספרינג הקדמי, מהחרטום אחורה. הוא לא נותן לסירה לנסוע קדימה."],[me,"קצת גז קדימה. הסירה נשענת על הפנדרים, והירכתיים יוצאות החוצה."],[ji-.6,"״ירכתיים בחוץ!״ עכשיו ניוטרל."],[bi-.5,"משחררים את הספרינג ואוספים אותו מהר, עד הסוף."],[ya+.1,"״חבלים בפנים!״ ורק אז אחורה."],[ke+1,"אחורה, באלכסון, הלאה מהרציף."],[ke+4.4,"הפנדרים נשארים בחוץ עד שרחוקים מכולם.","ok"]]}says(){return[[0,1.6,3,"סקיפר","״יוצאים! לעמדות!״"],[Ki+1.4,Ki+2.6,0,"חרטום","״שני פנדרים בחרטום!״"],[Ki+2.7,ts-.75,2,"פנדר","״פנדר ביד!״"],[ts-.7,ts+.4,3,"סקיפר","״לשחרר חרטום!״"],[xa-.2,xa+.8,0,"חרטום","״חרטום חופשי!״"],[es-.6,es+.4,3,"סקיפר","״לשחרר ירכתיים!״"],[va-.2,va+.7,1,"ירכתיים","״ירכתיים חופשי!״"],[tr-.6,tr+.4,3,"סקיפר","״ספרינג אחורי!״"],[Nr-.2,Nr+1,1,"ירכתיים","״חופשי!״"],[me-.6,me+1,3,"סקיפר","״קצת קדימה!״"],[ji-.6,ji+.8,1,"ירכתיים","״ירכתיים בחוץ!״"],[bi-.8,bi+.4,3,"סקיפר","״לשחרר ספרינג!״"],[ya-.1,ya+1.1,0,"חרטום","״חבלים בפנים!״"],[ke-.1,ke+1.5,3,"סקיפר","״אחורה!״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P,o=(n.time.value=e,this.poses(e),this.pose),a=hy*D(me,ji,t),c=t>ke?Math.pow(t-ke,1.75)*.72:0,l=-0,h=-3.76,d=.22*D(me-.2,me+1.2,t)*(1-D(bi,bi+1.5,t)),f=-Math.PI/2-a,u=T($l[0],0,$l[2]).applyAxisAngle(T(0,1,0),-Math.PI/2).add(T(l,0,h)),g=T($l[0],0,$l[2]).applyAxisAngle(T(0,1,0),f),y=T(0,0,1).applyAxisAngle(T(0,1,0),f).multiplyScalar(c),m=u.x-g.x+d+y.x,p=u.z-g.z+.1*D(me,me+1,t)*(1-D(ke,ke+1,t))+y.z,v=this.place(m,Math.sin(e*1.05)*.022,p,f,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.006),x=f;this.wind(e,Math.PI/2+i*.34+Math.sin(e*.7)*.13),this.fd.forEach((I,z)=>{let{q:L,y:k}=I.userData,G=z<2?D(Ki+z*.5,Ki+1+z*.5,t):1;I.visible=G>.01,I.position.y=B(k+1.35,k,G),I.rotation.z=-L*(1-G)*.9+Math.sin(e*1.7+z)*.02});let _=(I,z,L,k,G)=>this.stand(I,v,z,L,k,G,x),[b,w,E,,A]=r,C=-Math.PI/2;{let I=bn(me-3,me-.6,t),z=I>0&&I<1,L=D(me-.6,me+.6,t);E.pose({l:[.15,.12,.3],r:z?[.55,.1,.35]:[B(.75,.95,L),.18,.18],lean:.04+.26*L,nod:.25*L}),_(E,3,1.9,B(.6,-3,I),z?0:-Math.PI/2);let k=E.hand(1);if(this.hf.position.set(k.x,k.y-.98,k.z),this.hf.rotation.set(Math.sin(e*2)*.04,0,Math.sin(e*1.6)*.05),!z){let G=v(3.72,0,0),V=v(3,0,0),$=.55;this.hf.position.x+=(G.x-V.x)*$*.5,this.hf.position.z+=(G.z-V.z)*$*.5}}{let I=t<ke-.6?.5*D(me,me+1,t):1;this.helm(v,x,I)}t<Ki+2?b.pose({l:[.7,.1,.4],r:[.8,.1,.4],lean:.5,crouch:.3}):t<bi-1.4?this.hauler(b,ts,xa,t,e):this.hauler(b,bi,ya,t,e),t>me&&t<ji&&b.pose({l:[.3,.1,.4],r:[.5,.1,.4],lean:.45,nod:.4}),_(b,2.45,1.9,-4.35,Math.PI+.75+(C+.35-Math.PI-.75)*0),t<tr-1.2?this.hauler(w,es,va,t,e):this.hauler(w,tr,Nr,t,e),t>ji-.8&&t<ji+1&&w.pose({l:[.1,.12,.25],r:[2.7,.2,.15]}),_(w,2.95,1.77,4.68,-.8);let M=v(2.67,2.02,-5.35),S=v(3.09,1.86,5.35),P=(I,z,L,k,G,V,$)=>{let tt=L.clone().add(T(-.1,-.01,-.16));this.off(I,z,L,tt,this.po[k],-1,G,V,t,e,v,x,$,z===0?.1*(1-D(me-.4,me+1,t))-.03:0,z===0||z===2?b:w)};P(this.r3,2,M.clone().add(T(0,.02,0)),2,ts,xa,[2,1.93,-3.3]),P(this.r4,3,S.clone().add(T(0,.02,0)),3,es,va,[2.22,1.79,5.62]),P(this.r2,1,S,1,tr,Nr,[1,1.8,4.9]),P(this.r1,0,M,0,bi,ya,[1.5,1.93,-2.7]),this.co.forEach(I=>{I.visible=!1}),A.pose(t>ke&&t<ke+6?{l:[.1,.1,.3],r:[2.7,.35+Math.sin(e*5)*.25,.2]}:o.idle),this.ashore(A,2.6,1.7,0);let U=v(0,0,0);if(n.U.wash.value.set(U.x,U.z,-.55*D(me-.1,me+.7,t)*(1-D(ji-.6,ji,t))+.8*D(ke,ke+1.2,t),x),this.kind==="skip")return this.behind(3,[[0,v(4,1.3,-7)],[es-1,v(4,1.3,6.5),1.6],[me-1,v(4,1.3,-6),1.6],[me+2,v(3.6,1,9),1.8],[bi-.6,v(4,1.3,-6),1.4],[ke-.6,v(0,1.4,14),1.6]],t,{side:-1}),this.shoot();if(this.kind==="crew"){let I=this.role==="stern"?1:0,z=I?w:b,L=this.head(z),k=G=>G===3?T(B(L.x,this.po[3].x,.42),1.35,1.3):this.po[G].clone().add(T(0,.3,.1));return this.eyes(z,L,this.gaze(I?[[0,v(4.4,1,2)],[es-1.4,k(3),.9],[va+.2,k(1),.8],[Nr+.4,v(4,.3,3),1],[me+1.5,v(4.2,.3,6.5),1.4],[ke-.6,v(-1,1.2,14),1.5]]:[[0,v(4.2,.4,-6.5)],[ts-1.2,k(2),.9],[xa+.5,v(4.2,.8,2),1.4],[me-1,v(4,.2,-4.8),1.3],[bi-1,k(0),1],[ke,v(4.2,1,-5),1.4]],t,L),13,-1),this.shoot()}this.path([[0,[.6,7.4,9.6],[0,1.2,-2]],[Ki+.6,[10.6,3,4.6],[6,1.4,-1.4]],[Ki+2.6,[6.4,3.4,5.6],[1.2,1.8,-1.4]],[ts+.2,[12.6,3.1,4.8],[6.4,1.9,-1.2]],[xa-.2,[11.6,3.2,5],[5.8,1.9,-1.4]],[es+.2,[-12.8,3.1,4.8],[-6.4,1.9,-1.2]],[va,[-11.6,3.2,5],[-5.6,1.9,-1.4]],[tr+.4,[-9.6,3,5],[-3.8,1.9,-1.4]],[Nr,[-8.2,3.4,5.4],[-2.4,1.8,-1.6]],[me-.2,[9.4,4.4,6],[2.8,1.6,-2]],[me+2.6,[4.5,10.8,7.6],[.4,.8,-3.6]],[ji,[2,11.4,8],[-.4,.8,-4.4]],[bi+.2,[9.4,3.2,4.8],[3.6,1.8,-1.6]],[ya,[8.6,3.4,5],[2.8,1.7,-1.8]],[ke+1.6,[3.4,7.6,8.4],[-1.4,1,-4.4]],[ke+4.6,[-1.6,8.4,9.4],[-7.4,.8,-6.4]],[wa,[-6,9.6,9.8],[-19,.4,-11]]],t,B(13,18,D(ke,wa,t))),this.shoot()}};Object.assign(yc,{KIND:ln,ROLE:["bow","stern"],views:1,ENTER:{bow:1.2,stern:es-1.6},END:wa,STOPS:[.8,Ki+1.5,ts+1,es+1,tr+1,Nr+.6,me+2.6,ji+.2,bi+.9,ke+2,wa-.6],AT:{hit:me+1,in:-1,go:0,pull:ts,lay:[ke,wa-1],lay0:"wash",more:[[ts+.2,"rope"],[es+.2,"rope"],[tr+.2,"rope"],[me,"wash"],[bi+.2,"rope"],[ke+4.4,"ok"]]},first:"up",title:"יוצאים מהרציף בפיבוט",wait:"מתכוננים לצאת",warm:[2,8,me+2,ke+3,wa+1]});var Ss=3,_a=4.7,nr=5.4,Qs=7.1,we=9.6,ri=11.4,Qe=16.4,Ma=20.4,po=25,_c=class extends Kl(Cr){build(t){super.build(t),this.extras(4,0)}lines(){return[[0,"הסקיפר: ״יוצאים.״ הדגל מתנופף מהרציף אל הים: הרוח תרחיק אותנו בעצמה."],[Ss-.8,"קודם הספרינגים. הם רפויים, כי הרוח לא מותחת אותם."],[nr-.5,"ואחריו הספרינג האחורי."],[Qs+.2,"נשארו חבל חרטום וחבל ירכתיים. שניהם מתוחים ומחזיקים מול הרוח."],[we-.7,"משחררים את שני החבלים יחד. אם רק אחד משתחרר, הסירה מסתובבת."],[we+.9,"מושכים מהר, עד ששני החבלים בפנים."],[ri+.3,"הרוח דוחפת אותנו הצידה, במקביל לרציף. עוד בלי גז."],[Qe-.2,"רחוקים מהסירה שלפנינו. רק עכשיו לאט קדימה."],[Ma,"אוספים את הפנדרים, ויוצאים.","ok"]]}says(){return[[0,1.6,3,"סקיפר","״יוצאים! לעמדות!״"],[Ss-.7,Ss+.3,3,"סקיפר","״לשחרר ספרינגים!״"],[_a-.2,_a+.6,0,"חרטום","״קדמי חופשי!״"],[Qs-.2,Qs+.9,1,"ירכתיים","״אחורי חופשי!״"],[we-2,we-.9,0,"חרטום","״חרטום מוכן!״"],[we-1.5,we-.5,1,"ירכתיים","״ירכתיים מוכן!״"],[we-.4,we+.9,3,"סקיפר","״לשחרר יחד!״"],[ri-.1,ri+1.3,1,"ירכתיים","״חבלים בפנים!״"],[Qe-.1,Qe+1.5,3,"סקיפר","״קדימה, לאט!״"],[Ma,Ma+1.7,3,"סקיפר","״אוספים פנדרים!״"]]}at(t,e=t){let n=this.S,i=this.w,r=this.P,o=(n.time.value=e,this.poses(e),this.pose),a=Math.max(0,t-we-.4),c=a<1?.35*a*a:.35+.78*(a-1),l=t>Qe?Math.pow(t-Qe,1.6)*.62:0,h=.26*D(Qe,po,t)+.03*i*D(we+1,we+4,t),d=-Math.PI/2+h,f=-.12*D(0,2,t)*(1-D(we,we+.5,t)),u=T(0,0,-1).applyAxisAngle(T(0,1,0),d).multiplyScalar(l),g=this.place(u.x+.2*i*D(we,Qe,t),Math.sin(e*1.05)*.022,-3.76+f-c+u.z,d,Math.sin(e*1.05+.6)*.004,Math.sin(e*.8)*.006),y=d;this.wind(e,-Math.PI/2+i*.34+Math.sin(e*.7)*.13),this.stow(t,Ma,e);let m=(C,M,S,P,U)=>this.stand(C,g,M,S,P,U,y),[p,v,x,,_]=r;x.pose(o.idle),m(x,-.6,2.16,-2.5,-.5),this.helm(g,y,t<Qe-1?.5*(1-D(Qe-2,Qe-1,t)):0),t<we-2.4?this.hauler(p,Ss,_a,t,e):this.hauler(p,we,ri,t,e),t<we-2.4?this.hauler(v,nr,Qs,t,e):this.hauler(v,we,ri,t,e);for(let C of[p,v])t>we-2&&t<we-1.1&&C.pose({l:[.1,.12,.25],r:[2.7,.2,.15]});m(p,2.45,1.9,-4.35,Math.PI+.75),m(v,2.95,1.77,4.68,-.8);let b=g(2.67,2.02,-5.35),w=g(3.09,1.86,5.35),E=(C,M,S,P,U,I,z,L)=>this.off(C,M,S,S.clone().add(T(-.1,-.01,-.16)),this.po[P],-1,U,I,t,e,g,y,z,L,M%2?v:p);E(this.r1,0,b,0,Ss,_a,[2,1.93,-3.3],.16),E(this.r2,1,w,1,nr,Qs,[2.22,1.79,5.62],.16),E(this.r3,2,b.clone().add(T(0,.02,0)),2,we,ri,[1.5,1.93,-2.7],-.03),E(this.r4,3,w.clone().add(T(0,.02,0)),3,we,ri+.2,[1,1.8,4.9],-.03),this.co.forEach(C=>{C.visible=!1}),_.pose(t>ri&&t<ri+7?{l:[.1,.1,.3],r:[2.7,.35+Math.sin(e*5)*.25,.2]}:o.idle),this.ashore(_,1,1.7,0);let A=g(0,0,0);if(n.U.wash.value.set(A.x,A.z,-.8*D(Qe,Qe+1.2,t),y),this.kind==="skip")return this.behind(3,[[0,g(4,1.3,-7)],[nr-.6,g(4,1.3,6.5),1.6],[Qs+.4,g(4,1.3,-6),1.6],[ri,g(4.4,1.2,1),1.6],[Qe-1,g(1,1.2,-14),1.6]],t,{side:-1}),this.shoot();if(this.kind==="crew"){let C=this.role==="stern"?1:0,M=C?v:p,S=this.head(M),P=U=>U===3?T(B(S.x,this.po[3].x,.42),1.35,1.3):this.po[U].clone().add(T(0,.3,.1));return this.eyes(M,S,this.gaze(C?[[0,g(4.4,1,2)],[nr-1.2,P(1),.9],[Qs+.5,P(3),1],[ri+.4,T(-2,1.6,1),1.4],[Ma,g(4,.6,-2),1.4]]:[[0,g(4.2,.6,-6)],[Ss-1.2,P(0),.9],[_a+.6,P(2),1.2],[ri+.4,T(3,1.6,1),1.4],[Qe,g(1,1,-14),1.6]],t,S),13,-1),this.shoot()}this.path([[0,[.6,7.4,9.6],[0,1.2,-2]],[Ss+.2,[8.4,3.2,5],[2.8,1.8,-1.4]],[_a,[7.8,3.4,5.2],[2.4,1.8,-1.6]],[nr+.3,[-8.4,3.2,5],[-3,1.8,-1.4]],[Qs,[-8,3.6,5.4],[-2.6,1.8,-1.6]],[we-.6,[1.2,7.8,9.2],[.2,1.2,-2.4]],[ri+.4,[1,8,9],[.2,1,-3.4]],[Qe-.6,[.4,8.4,9.4],[.2,.8,-7]],[Qe+2.4,[-5.4,6.4,5],[2,1,-10]],[po,[-6,7.4,1],[11,1,-14]]],t,B(13,18,D(Qe,po,t))),this.shoot()}};Object.assign(_c,{KIND:ln,ROLE:["bow","stern"],views:1,ENTER:{bow:1.2,stern:nr-1.6},END:po,STOPS:[.8,Ss+1,nr+1,Qs+.8,we+1,ri+2,Qe+2,po-.6],AT:{hit:-1,in:-1,go:0,pull:Ss,lay:[Qe,po-1],lay0:"wash",more:[[Ss+.2,"rope"],[nr+.2,"rope"],[we,"call"],[we+.3,"rope"],[Ma,"ok"]]},first:"up",title:"יוצאים מהרציף, והרוח עוזרת",wait:"מתכוננים לצאת",warm:[2,we+1,Qe-1,po+1]});var uy={dive:wr,marina:qi,moor:ao,along:Cr,bay:ii,weigh:dc,nudge:fa,buoy:ho,depart:xc,out:vc,cast:yc,away:_c,tour:pc},dy=".v3q{position:absolute;top:max(68px,calc(env(safe-area-inset-top,0px) + 56px));left:0;right:0;z-index:1;display:grid;justify-items:center;gap:8px;padding:0 12px;pointer-events:none}.v3q>div{display:flex;gap:4px;background:#05364Fc4;border-radius:24px;padding:4px;pointer-events:auto}.v3q button{min-height:44px;padding:4px 16px;border-radius:20px;background:none;color:#fff;font-size:16px;font-weight:700}.v3q button[aria-pressed=true]{background:#fff;color:var(--ink)}.v3y{margin:0;max-width:340px;background:#05364Fe0;color:#fff;border-radius:16px;padding:8px 14px;font-size:16px;font-weight:600;line-height:1.35;text-align:center;text-wrap:balance}.v3y[hidden]{display:none}.v3b .v3q button,.v3b .v3y{font-size:18px}.v3b .v3q button{padding:4px 12px}@media(orientation:landscape) and (max-height:520px){.v3q{top:12px;left:auto;right:auto;inset-inline:70px}}",fy=".v3u{position:absolute;inset:0 0 auto;overflow:hidden;pointer-events:none;z-index:1}.v3u>div{position:absolute;left:0;top:0;max-width:210px;background:#fff;color:#0B3547;border:2.5px solid #0B3547;border-radius:18px;padding:3px 13px 6px;font-weight:800;font-size:19px;line-height:1.2;text-align:center;box-shadow:0 5px 16px #03283a55;transform-origin:50% 100%;will-change:transform;visibility:hidden}.v3u small{display:block;font-size:14px;font-weight:700;color:#2B6476;line-height:1.25}.v3u .n{font-size:27px;background:#FFD23C}.v3u .n small{color:#0B3547}.v3u s{position:absolute;left:50%;bottom:-9px;width:14px;height:14px;margin-left:-7px;background:inherit;border:solid #0B3547;border-width:0 2.5px 2.5px 0;transform:rotate(45deg);text-decoration:none}.v3u .far s{display:none}.v3b .v3u>div{font-size:22px}.v3b .v3u .n{font-size:30px}.v3b .v3u small{font-size:16px}.v3z{position:absolute;left:12px;z-index:2;display:grid;background:#05364Fc4;border-radius:25px;direction:ltr}.v3z button{width:48px;height:48px;border-radius:50%;background:none;color:#fff;display:grid;place-items:center;padding:0}.v3z button:disabled{opacity:.35}.v3z i{height:1px;background:#ffffff55;margin:0 10px}.v3z .v3sp{height:54px;border-radius:0 0 25px 25px;font:700 12px/1.1 inherit;font-family:inherit;gap:3px;align-content:center}.v3b .v3z .v3sp{font-size:14px}.v3sp s{display:flex;gap:2.5px;direction:rtl;text-decoration:none}.v3sp s u{width:6px;height:6px;border-radius:50%;background:#ffffff4d}.v3sp s u.f{background:#FFCF3F}",Mc=[[.42,"איטי"],[.68,"רגיל"],[1,"מהיר"]],py=()=>{if(document.getElementById("v3css"))return;let s=document.createElement("style");s.id="v3css",s.textContent=dy+fy,document.head.append(s)},ue=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!=null&&(n.innerHTML=e),n},mo=s=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${s}</svg>`,my=mo('<path d="M7 4.500V19.500L20 12Z" fill="currentColor"/>'),kp=mo('<path d="M7 5H10.500V19H7ZM13.500 5H17V19H13.500Z" fill="currentColor"/>'),gy=mo('<path d="M5 12a7 7 0 1 0 2.200-5.100M7.500 3V7.500H12" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'),Gp=0,bc=null,Fi=null,Vp=(s,t)=>{try{s.end()}catch{}t&&(t.width=t.height=1)},xy=typeof navigator<"u"&&navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<900,rd=()=>{Fi&&(clearTimeout(Fi.t),Vp(Fi.D,Fi.cv),Fi=null)};function Ea(){if(Ea.v!=null)return Ea.v;try{let s=document.createElement("canvas"),t=s.getContext("webgl2");Ea.v=!!t&&!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),t?.getExtension("WEBGL_lose_context")?.loseContext()}catch{Ea.v=!1}return Ea.v}function vy(s={}){if(bc)return bc;py(),Mp(s.mark);let t=uy[s.show]||wr,{KIND:e,END:n,STOPS:i,AT:r}=t,o=ue("div","v3"+(s.big?" v3b":""));o.setAttribute("role","dialog"),o.setAttribute("aria-label",t.title),o.dir="rtl";let a=Fi&&Fi.Show===t?Fi:null;a?(clearTimeout(a.t),Fi=null):rd();let c=a?a.cv:ue("canvas");c.setAttribute("aria-hidden","true"),c.style.opacity="";let l=ue("button","v3x","✕");l.setAttribute("aria-label","חזרה למשחק");let h=ue("div","v3t",mo('<path d="M9 11V5.500a1.500 1.500 0 0 1 3 0V11l5 1.200c1 .3 1.600 1.200 1.400 2.300l-.8 4A3 3 0 0 1 14.700 21H11.500a3 3 0 0 1-2.400-1.200L5.500 15c-1-1.400.8-2.800 2-1.700L9 14.500" fill="#fff" stroke="#0B3547" stroke-width="1.500" stroke-linejoin="round"/>')+"<span>מסובבים באצבע</span>"),d=ue("div","v3m");d.hidden=!s.meter;let f=ue("div","v3c"),u=ue("p","v3l"),g=ue("div","v3s"),y=ue("div","v3o"),m=ue("div","v3r");u.setAttribute("aria-live","polite");let p=ue("button","btn line",s.still?"הלאה":"עוד פעם"),v=ue("button","btn"+(s.next&&s.still?" sun":""),s.back||(s.next?s.still?s.next:"חזרה":"חזרה למשחק"));m.append(p,v);let x=ue("div","v3p"),_=ue("button","v3g",kp),b=ue("div","v3k","<i></i><b></b>"),w=b.children[0],E=b.children[1];_.setAttribute("aria-label","עוצרים"),x.dir="ltr",b.setAttribute("role","slider"),b.tabIndex=0,b.setAttribute("aria-label","איפה אנחנו בסרטון"),b.setAttribute("aria-valuemin",0),b.setAttribute("aria-valuemax",100),x.append(_,b),f.append(u,...s.still?[]:[x],g,m);let A=s.waitEl?.(t.wait)||ue("div","v3w","<i></i><i></i><i></i><b>"+t.wait+"</b>"),C=ue("div","v3u"),M=ue("div","v3z"),S=ue("button","",mo('<path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>')),P=ue("button","",mo('<path d="M5 12H19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'));S.setAttribute("aria-label","להתקרב"),P.setAttribute("aria-label","להתרחק"),M.setAttribute("role","group"),M.setAttribute("aria-label","קרוב או רחוק"),M.append(S,ue("i"),P);let U=s.speed in Mc?+s.speed:1,I=ue("button","v3sp"),z=()=>{I.innerHTML=`<s>${[0,1,2].map(q=>`<u${q<=U?' class="f"':""}></u>`).join("")}</s>${Mc[U][1]}`,I.setAttribute("aria-label","מהירות: "+Mc[U][1]+". להחליף")};z(),I.onclick=()=>{U=(U+1)%3,z(),s.onSpeed?.(U)},s.still||M.append(ue("i"),I),C.setAttribute("aria-hidden","true"),o.append(c,C,A,l,h,d,y,M,f),document.body.append(o);let L=s.kind in ju&&(t.ROLE||[]).includes(s.kind)?s.kind:0,k=L?"crew":s.kind in e?s.kind:t.first,G=L||s.role,V=L&&!s.still&&t.ENTER?.[L]||0,$=a?a.W:0,tt=0,ut=0,J=0,X=0,j=0,ot=t.TIE?s.tie in t.TIE?s.tie:Object.keys(t.TIE)[0]:"out",pt="",W=a?.D,at=1,Pt=0,Rt=0,O=V,ft=Gp,it=(navigator.hardwareConcurrency||4)<4,mt=Math.min(s.dpr||window.devicePixelRatio||1,2),lt=[[2,mt,1],[2,Math.min(mt,1.55),1],[2,Math.min(mt,1.55),2],[1,Math.min(mt,1.35),2],[1,Math.min(mt,1.1),2],[0,Math.min(mt,.9),2]];it&&ft<2&&(ft=2);let It={crew:'<path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-5 3.500-8 8-8s8 3 8 8Z" fill="currentColor"/>',up:'<path d="M12 3 21 8 12 13 3 8ZM3 12.500 12 17.500 21 12.500M3 16.800 12 21.800 21 16.800" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',skip:'<circle cx="12" cy="12" r="6.500" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2V22M2 12H22M5 5 19 19M19 5 5 19" stroke="currentColor" stroke-width="1.800"/>'};for(let q in e){let ct=ue("button","",(It[q]?mo(It[q]):"")+"<span>"+e[q].n+"</span>");ct.dataset.k=q,ct.onclick=()=>Mt(q),g.append(ct)}if(g.style.gridTemplateColumns=`repeat(${g.children.length},1fr)`,(t.ROLE||[]).length>1)for(let q of t.ROLE){let ct=ue("button","",ju[q]);ct.dataset.o=q,ct.onclick=()=>Mt("crew",q),y.append(ct)}let Lt=ue("div","v3q"),dt=ue("p","v3y"),Nt={},N=0;if(dt.hidden=!0,t.TIE){let q=ue("div","");q.setAttribute("role","group"),q.setAttribute("aria-label","איפה החבל קשור");for(let ct in t.TIE){let yt=Nt[ct]=ue("button","",t.TIE[ct][0]);yt.onclick=()=>K(ct),q.append(yt)}Lt.append(q,dt),o.append(Lt)}let R=()=>{for(let q in Nt)Nt[q].setAttribute("aria-pressed",q===ot)},K=q=>{if(!W)return;let ct=ot!==q;ot=W.tie=q,R(),h.classList.add("off"),dt.textContent=t.TIE[q][1],dt.hidden=!1,clearTimeout(N),s.still||(N=setTimeout(()=>{dt.hidden=!0},9e3)),ct&&(s.snd?.("rope"),W.S.rest(0),pt="",wt(),(s.still||!at)&&ze())},st=()=>{if(!W)return;let q=o.getBoundingClientRect(),ct=f.getBoundingClientRect();tt=Math.max(1,q.width),ut=Math.max(1,q.height-ct.height+26),c.style.height=C.style.height=ut+"px",M.style.top=Math.max(130,ut*.5-49)+"px",y.style.bottom=ct.height+10+"px",W.S.q=lt[ft][0],W.S.cam.fov=tt>ut?44:52;let yt=105e4,Bt=lt[ft][1];W.size(tt,ut,Math.min(Bt,Math.sqrt(yt/(tt*ut))))},vt=-1,gt=-1,_t=()=>{let q=Math.round(Math.min(1,V/n)*500)/5;q!==vt&&(vt=q,w.style.transform=`scaleX(${q/100})`,E.style.left=q+"%",q%2<.2&&b.setAttribute("aria-valuenow",Math.round(q)));let ct=at?V>=n?2:0:1;ct!==gt&&(gt=ct,_.innerHTML=[kp,my,gy][ct],_.setAttribute("aria-label",["עוצרים","ממשיכים","מההתחלה"][ct]))},wt=()=>{let q=W.say(V);q[1]!==pt&&(pt=q[1],u.textContent=pt,u.className="v3l"+(q[2]?" "+q[2]:""),!s.still&&!Pt&&(u.classList.remove("in"),u.offsetWidth,u.classList.add("in")));let ct=V>=n-1.2;p.hidden!==(!s.still&&!ct)&&(p.hidden=!s.still&&!ct,o.classList.toggle("end",ct),s.next&&(v.textContent=ct?s.next:"חזרה",v.classList.toggle("sun",ct))),_t()},xt=()=>{for(let q of g.children)q.setAttribute("aria-pressed",q.dataset.k===k);y.hidden=k!=="crew"||!y.children.length;for(let q of y.children)q.setAttribute("aria-pressed",q.dataset.o===(W?.role||G))},Et=()=>{for(let ct of[...b.querySelectorAll("u")])ct.remove();let q=W.lines?W.lines(1):W.marks?.()||[];for(let ct of q)if(ct[0]>.6&&ct[0]<n){let yt=ue("u");yt.style.left=ct[0]/n*100+"%",b.append(yt)}},Vt=()=>{W.yaw=W.pit=0,W.zoom=Tt},Mt=(q,ct)=>{!W||q===k&&(!ct||ct===W.role)||(k=q,t.views?(W.set(q,ct),Vt()):(W.set(q),Vt(),V=s.still?i[Rt=2]:r.go,O=V,Et()),h.classList.toggle("off",te>60),pt="",xt(),s.snd?.("call"),wt(),(s.still||!at)&&ze())},de=q=>{V=Math.max(0,Math.min(n,q)),O=V,wt(),ze()};p.onclick=()=>{W&&(s.still?(Rt=(Rt+1)%i.length,V=i[Rt]):(W.turn?.(),W.turn&&W.set(k,W.role),V=0,O=0,at=1),Vt(),wt(),s.still&&ze())},_.onclick=()=>{W&&(V>=n?(V=0,O=0,at=1,Vt()):at=at?0:1,_t())};{let q=1,ct=yt=>{let Bt=b.getBoundingClientRect();de((yt.clientX-Bt.left)/Math.max(1,Bt.width)*n)};b.onpointerdown=yt=>{if(W){try{b.setPointerCapture(yt.pointerId)}catch{}q=at||V>=n,Pt=1,at=0,b.classList.add("on"),ct(yt)}},b.onpointermove=yt=>{Pt&&ct(yt)},b.onpointerup=b.onpointercancel=()=>{Pt&&(Pt=0,at=q?1:0,b.classList.remove("on"),_t())},b.onkeydown=yt=>{let Bt={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[yt.key];Bt&&W&&(yt.preventDefault(),de(V+Bt))}}let qt=new Map,kt=0,Ut=0,zt=0,te=0;c.onpointerdown=q=>{try{c.setPointerCapture(q.pointerId)}catch{}qt.set(q.pointerId,[q.clientX,q.clientY]),kt=Ut=0,zt=0},c.onpointermove=q=>{let ct=qt.get(q.pointerId);if(!ct||!W)return;let yt=q.clientX-ct[0],Bt=q.clientY-ct[1];if(qt.set(q.pointerId,[q.clientX,q.clientY]),qt.size>1){let[Wt,St]=[...qt.values()],Zt=Math.hypot(Wt[0]-St[0],Wt[1]-St[1]);zt&&Ct(Tt*zt/Zt,0),zt=Zt}else kt=yt/tt*3.4,Ut=Bt/ut*2.2,W.yaw-=kt,W.pit=Math.max(-1,Math.min(1.2,W.pit+Ut)),te+=Math.abs(yt)+Math.abs(Bt),te>60&&h.classList.add("off");s.still&&ze()},c.onpointerup=c.onpointercancel=q=>{zt&&Ct(Tt),qt.delete(q.pointerId),zt=0},c.onwheel=q=>{q.preventDefault(),W&&Ct(Tt*(1+q.deltaY*.001))};let $t=.6,le=t===wr?1.7:2.3,Y=q=>Math.max($t,Math.min(le,q)),Tt=Y(s.zoom||1.25),nt=0,Ct=(q,ct=1)=>{if(Tt=Y(q),S.disabled=Tt<=$t+.01,P.disabled=Tt>=le-.01,ct&&s.onZoom?.(+Tt.toFixed(2)),!W)return;if(W.S.rest(0),s.still||!ct){W.zoom=Tt,s.still&&ze();return}let yt=W.zoom,Bt=Tt,Wt=performance.now(),St=++nt;(function Zt(){if(j||St!==nt||!W)return;let ae=Math.min(1,(performance.now()-Wt)/260);W.zoom=yt+(Bt-yt)*ae*(2-ae),W.S.rest(0),ae<1&&requestAnimationFrame(Zt)})()};S.onclick=()=>Ct(Tt/1.22),P.onclick=()=>Ct(Tt*1.22),S.disabled=Tt<=$t+.01,P.disabled=Tt>=le-.01,W&&(W.zoom=Tt);let Ot=[0,1].map(()=>{let q=ue("div","","<small></small><b></b><s></s>");return C.append(q),{e:q,k:"",w:0,h:0}}),ne=null,fe="",tn=()=>{if(!W.says)return;let q=W.w+"|"+W.tie;fe!==q&&(fe=q,ne=W.says(W.w));let ct=ne.filter(St=>V>=St[0]&&V<St[1]).slice(-2),yt=W.S.cam,Bt=yt.position.y<0,Wt=[];Ot.forEach((St,Zt)=>{let ae=ct[Zt];if(!ae||W.cut&&!1||Bt){St.k&&(St.k="",St.e.style.visibility="hidden");return}let Fn=W.P[ae[2]],Ne=Fn?.stand;if(!Ne)return;let wi=ae[0]+ae[4]+q;St.k!==wi&&(St.k=wi,St.e.children[0].textContent=ae[3],St.e.children[1].textContent=ae[4].replace(/״/g,""),St.num=/^״?\d/.test(ae[4]),St.w=0,St.t=V);let Ce=Ne.y+2.02-.62*Math.min(1.2,Ne.c||0),Kt=W.v0||(W.v0=yt.position.clone());Kt.set(Ne.x,Ce,Ne.z).project(yt);let As=Kt.clone(),ye=As.z>1||As.z<-1,li=(As.x*.5+.5)*tt,is=(-As.y*.5+.5)*ut,ss=0;ye&&(li=As.x>0?0:tt,is=ut*.45,ss=1),St.w||(St.e.className=St.num?"n":"",St.w=St.e.offsetWidth,St.h=St.e.offsetHeight);let or=St.w/2+8,en=Math.max(64,Lt.childElementCount?124:64)+St.h,Ts=ut-92,Ta=Math.max(or+(is>ut*.5-70&&is<ut*.5+150?56:0),Math.min(tt-or,li)),Ze=Math.max(en,Math.min(Ts,is-10)),Cs=Ta;if(!ye&&Ze>is+6&&Ze-St.h<is+70){let ar=li<tt/2?1:-1;Cs=Math.max(or,Math.min(tt-or,li+ar*(St.w/2+34)))}for(let ar of Wt)Math.abs(ar[0]-Cs)<(ar[2]+St.w)/2+4&&Math.abs(ar[1]-Ze)<St.h+10&&(Ze=ar[1]<ut*.4?ar[1]+St.h+14:Math.max(en,ar[1]-St.h-14));ss=ss||Math.abs(Cs-li)>St.w/2||Math.abs(Ze-(is-10))>30,Wt.push([Cs,Ze,St.w]),St.e.className=(St.num?"n":"")+(ss?" far":"");let Ca=s.still||!W.w0&&V-St.t>.22?1:Math.max(.01,Math.min(1,(V-St.t)/.22)),Ec=Ca>=1?1:.6+.4*Ca*(2.4-1.4*Ca);St.e.style.transform=`translate(${(Cs-St.w/2).toFixed(1)}px,${(Ze-St.h).toFixed(1)}px) scale(${Ec.toFixed(3)})`,St.e.style.visibility="visible"})},ze=()=>{if(!j){if((s.still||Pt)&&W.S.rest(0),W.S.ri>=24)return;W.at(V,s.still?3+V:$),tn()}},xe=()=>{let q=O,ct=V;if(O=V,ct<=q||!s.snd)return;let yt=(Bt,Wt)=>{Bt>q&&Bt<=ct&&s.snd(Wt)};r.in>=0&&yt(r.in,"drop"),r.hit>=0&&yt(r.hit,"bump"),ct>r.lay[0]+.3&&ct<r.lay[1]-.6&&s.snd(r.lay0||"chain");for(let[Bt,Wt]of r.more||[])yt(Bt,Wt);yt(r.pull+.4,"rope")},Te=16.7,ci=0,ir=0,Aa=0,sr=0,go=0,Es=0,xo=0,rr=[],wc=q=>{if(j)return;if(X=requestAnimationFrame(wc),document.hidden){J=0;return}let ct=J?q-J:Te;J=q,ir+=ct,ci++;let yt=Te>25?1:lt[ft][2]*Math.max(1,Math.round(16.7/Te));if(ci%yt)return;let Bt=Math.min(.1*yt,ir/1e3),Wt=ir;ir=0;let St=!at&&!Pt&&!qt.size&&!kt&&!Ut&&!W.cut;St?W.S.rest(1):($+=Bt*(at?Math.min(1,.45+.55*Mc[U][0]):1),W.S.rest(0)),at&&V<n&&!W.cut?.d&&(V=Math.min(n,V+Bt*Mc[U][0])),!qt.size&&(kt||Ut)&&(W.yaw-=kt,W.pit=Math.max(-1,Math.min(1.2,W.pit+Ut)),kt*=.93,Ut*=.93,Math.abs(kt)+Math.abs(Ut)<4e-4&&(kt=Ut=0)),V>=n&&!qt.size&&!te&&k==="up"?W.yaw=Math.sin(($-(W.w0??(W.w0=$)))*.16)*.42:W.w0=void 0,at&&xe(),ze(),wt(),Wt<400&&!St&&(sr++,xo++,Es=Math.max(Es,Wt),Wt>Te*yt*1.45&&Aa++,sr>=36&&(Aa>12&&ft<lt.length-1&&(ft+=Wt>Te*yt*2.6&&ft<4?2:1,Gp=ft=Math.min(ft,lt.length-1),st()),sr=Aa=0),s.meter&&q-go>1e3&&(d.textContent=Math.round(xo*1e3/(q-go))+" תמונות בשנייה · הארוכה "+Math.round(Es)+" · רמה "+(ft+1),go=q,xo=0,Es=0))},Ur=q=>{if(j)return;j=1,q=q===1,clearTimeout(N),cancelAnimationFrame(X),removeEventListener("resize",F),removeEventListener("keydown",Z),q?s.onNext?.():s.onLeave?.();let ct=()=>{W&&(W.lost||xy||q?Vp(W,c):(W.S.drop(),W.shot=0,W.cut=null,rd(),Fi={Show:t,D:W,cv:c,W:$,t:setTimeout(rd,45e3)})),o.remove(),bc=null,s.onClose?.({kind:k,seen:V>=n-1.2,next:q})};if(s.still||!o.animate)return ct();let yt=s.dive||q?o.animate([{opacity:1},{opacity:0}],{duration:300,easing:"ease-in"}):o.animate([{clipPath:`circle(150% at ${et})`,opacity:1},{clipPath:`circle(0% at ${et})`,opacity:.6}],{duration:330,easing:"cubic-bezier(.5,0,.8,.4)"});yt.onfinish=yt.oncancel=ct},Sc=0,F=()=>{clearTimeout(Sc),Sc=setTimeout(()=>{!W||j||(st(),s.still&&ze())},120)},Z=q=>{q.key==="Escape"&&Ur()},et=`${(s.from?.[0]??innerWidth/2).toFixed(0)}px ${(s.from?.[1]??innerHeight*.8).toFixed(0)}px`;l.onclick=()=>Ur(),v.onclick=()=>Ur(s.next&&v.classList.contains("sun")?1:0),c.addEventListener("webglcontextlost",q=>{q.preventDefault(),Fi?.cv===c&&(Fi=null),!j&&(W&&(W.lost=1),Ur())});let rt=()=>{if(j)return;try{W?(W.ev=s.ev||0,W.set(k,G),Vt()):W=new t(c,{kind:k,role:G,low:it,q:lt[ft][0],shmap:it?768:1536,ev:s.ev||0,context:s.context}),W.tie=ot}catch(Bt){return j=1,o.remove(),bc=null,s.onFail?.(Bt)}s.still&&(V=i[0]),xt(),R(),Et(),st();let q=()=>{j||(o.classList.add("on"),addEventListener("resize",F),s.still||(J=0,ir=0,X=requestAnimationFrame(wc)))};if(s.still)return wt(),ze(),q();let ct=()=>{let Bt=a?[]:[...t.warm||[r.go+1,8,n+1]];(function Wt(){if(j)return;let St=Bt.shift();if(St==null)return W.S.fresh=1,wt(),s.dive&&W.fromAbove&&(W.at(V,$),W.fromAbove(s.dive,ut,$),W.S.fresh=1),ze(),requestAnimationFrame(q);W.S.fresh=1,W.at(Math.min(St,n),$),requestAnimationFrame(Wt)})()},yt=W.S;if(a||s.now||!yt.r.compileAsync||!yt.r.extensions.has("KHR_parallel_shader_compile"))return ct();yt.skip=1,W.at(.1,$),yt.skip=0,yt.r.compileAsync(yt.scene,yt.cam).then(ct,ct)};if(addEventListener("keydown",Z),o.animate&&!s.still){let q=s.dive?o.animate([{opacity:0},{opacity:1}],{duration:300,delay:420,fill:"both",easing:"ease-out"}):o.animate([{clipPath:`circle(0% at ${et})`},{clipPath:`circle(150% at ${et})`}],{duration:460,easing:"cubic-bezier(.3,.05,.2,1)"});q.onfinish=()=>{j||s.onFull?.()}}else s.onFull?.();if(u.textContent=t.title,xt(),p.hidden=!s.still,!s.still&&!s.now){let q=0,ct=yt=>{j||W&&!a||rr.length>18||(q&&rr.push(yt-q),q=yt,requestAnimationFrame(ct))};requestAnimationFrame(ct)}let Q=()=>{if(rr.length>6){let q=[...rr].sort((ct,yt)=>ct-yt)[rr.length>>1];q>25&&q<40?Te=33.3:q<12&&(Te=Math.max(6,q))}rt()};return Te<12&&(Te=16.7),s.now?Q():setTimeout(()=>{if(a)return Q();let q=Hu(it);(function ct(){if(j)return;let yt=q.shift();if(!yt)return Q();yt(),setTimeout(ct,16)})()},s.still?30:a?200:470),v.focus?.({preventScroll:!0}),bc={close:Ur,root:o,seek:de,pick:Mt,get stage(){return W},get level(){return ft},pickTie:K,get tie(){return ot},get on(){return at},get T(){return V},set T(q){V=q,O=q}}}return Zp(yy);})();