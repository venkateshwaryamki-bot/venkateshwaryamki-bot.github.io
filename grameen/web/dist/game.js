(()=>{var Rg=Object.defineProperty;var Cg=(n,e)=>{for(var t in e)Rg(n,t,{get:e[t],enumerable:!0})};var $p=0,Ju=1,Xp=2;var yr=1,qp=2,ya=3,Bs=0,_n=1,jt=2,_r=0,_a=1,Ku=2,ju=3,Qu=4,Yp=5;var vr=100,Zp=101,Jp=102,Kp=103,jp=104,Qp=200,em=201,tm=202,nm=203,ed=204,td=205,im=206,sm=207,rm=208,am=209,om=210,lm=211,cm=212,hm=213,um=214,Yl=0,Zl=1,Jl=2,na=3,Kl=4,jl=5,Ql=6,ec=7,Dc=0,dm=1,fm=2,Hi=0,nd=1,id=2,sd=3,rd=4,ad=5,od=6,ld=7;var cd=300,br=301,va=302,Nc=303,Fc=304,ia=1e3,Oi=1001,tc=1002,dn=1003,pm=1004;var Eo=1005;var Fn=1006,Uc=1007;var ps=1008;var zn=1009,hd=1010,ud=1011,ba=1012,Oc=1013,Ti=1014,pi=1015,Ei=1016,Bc=1017,kc=1018,Mr=1020,dd=35902,fd=35899,pd=1021,md=1022,Ai=1023,hs=1026,ms=1027,Gc=1028,zc=1029,ks=1030,Hc=1031;var Vc=1033,Ao=33776,Ro=33777,Co=33778,Po=33779,Wc=35840,$c=35841,Xc=35842,qc=35843,Yc=36196,Zc=37492,Jc=37496,Kc=37488,jc=37489,Io=37490,Qc=37491,eh=37808,th=37809,nh=37810,ih=37811,sh=37812,rh=37813,ah=37814,oh=37815,lh=37816,ch=37817,hh=37818,uh=37819,dh=37820,fh=37821,ph=36492,mh=36494,gh=36495,xh=36283,yh=36284,Lo=36285,_h=36286;var $a=2300,nc=2301,Xl=2302,Bu=2303,ku=2400,Gu=2401,zu=2402;var mm=3200;var vh=0,gm=1,gs="",hn="srgb",Xa="srgb-linear",qa="linear",xt="srgb";var ql=7680;var xm=519,ym=512,_m=513,vm=514,gd=515,bm=516,Mm=517,xd=518,yd=519,_d=35044;var vd="300 es",di=2e3,sa=2001;function Pg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ig(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sm(){let n=Ya("canvas");return n.style.display="block",n}var np={},ra=null;function Za(...n){let e="THREE."+n.shift();ra?ra("log",e,...n):console.log(e,...n)}function wm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=wm(n);let e="THREE."+n.shift();if(ra)ra("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=wm(n);let e="THREE."+n.shift();if(ra)ra("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ha(...n){let e=n.join(" ");e in np||(np[e]=!0,Ue(...n))}function Tm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Em={[Yl]:Yl,[Jl]:Ql,[Kl]:Kl,[na]:jl,[Zl]:Zl,[Ql]:Jl,[ec]:ec,[jl]:na},Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uu=Math.PI/180,ic=180/Math.PI;function Gs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function Lg(n,e){return(n%e+e)%e}function du(n,e,t){return(1-t)*n+t*e}function Am(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rm(n,e){if(e.constructor===Float32Array)return n;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Cm(n,e){if(e.constructor===Float32Array)return n;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ed=class Ed{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ed.prototype.isVector2=!0;var me=Ed,Tn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+d*_;m<0&&(u=-u,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);p=Math.sin(p*y)/T,o=Math.sin(o*y)/T,c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+_*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+_*o;let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-o*f,e[t+2]=l*g+h*f+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ad=class Ad{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ip.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ip.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fu.copy(this).projectOnVector(e),this.sub(fu)}reflect(e){return this.sub(fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ad.prototype.isVector3=!0;var C=Ad,fu=new C,ip=new Tn,Rd=class Rd{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],y=s[1],T=s[4],M=s[7],R=s[2],E=s[5],x=s[8];return r[0]=a*_+o*y+c*R,r[3]=a*m+o*T+c*E,r[6]=a*p+o*M+c*x,r[1]=l*_+h*y+d*R,r[4]=l*m+h*T+d*E,r[7]=l*p+h*M+d*x,r[2]=u*_+f*y+g*R,r[5]=u*m+f*T+g*E,r[8]=u*p+f*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*l-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ha("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pu.makeScale(e,t)),this}rotate(e){return Ha("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pu.makeRotation(-e)),this}translate(e,t){return Ha("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rd.prototype.isMatrix3=!0;var We=Rd,pu=new We,sp=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rp=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dg(){let n={enabled:!0,workingColorSpace:Xa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=ea(s.r),s.g=ea(s.g),s.b=ea(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xa]:{primaries:e,whitePoint:i,transfer:qa,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:sp,fromXYZ:rp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var lt=Dg();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ur,sc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ur===void 0&&(Ur=Ya("canvas")),Ur.width=e.width,Ur.height=e.height;let s=Ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ur}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ya("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cs(t[i]/255)*255):t[i]=cs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ng=0,aa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mu(s[a].image)):r.push(mu(s[a]))}else r=mu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function mu(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?sc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Fg=0,gu=new C,Un=class n extends Bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Oi,s=Oi,r=Fn,a=ps,o=Ai,c=zn,l=n.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Gs(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gu).x}get height(){return this.source.getSize(gu).y}get depth(){return this.source.getSize(gu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ia:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ia:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=cd;Un.DEFAULT_ANISOTROPY=1;var Cd=class Cd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,M=(f+1)/2,R=(p+1)/2,E=(h+u)/4,x=(d+_)/4,w=(g+m)/4;return T>M&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=x/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=w/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=w/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cd.prototype.isVector4=!0;var Lt=Cd,rc=class extends Bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new aa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends rc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ja=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Lc=class Lc{constructor(e,t,i,s,r,a,o,c,l,h,d,u,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,d,u,f,g,_,m)}set(e,t,i,s,r,a,o,c,l,h,d,u,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Or.setFromMatrixColumn(e,0).length(),r=1/Or.setFromMatrixColumn(e,1).length(),a=1/Or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,_=l*d;t[0]=u+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,_=l*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ug,e,Og)}lookAt(e,t,i){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),As.crossVectors(i,Xn),As.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),As.crossVectors(i,Xn)),As.normalize(),gl.crossVectors(Xn,As),s[0]=As.x,s[4]=gl.x,s[8]=Xn.x,s[1]=As.y,s[5]=gl.y,s[9]=Xn.y,s[2]=As.z,s[6]=gl.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],y=i[3],T=i[7],M=i[11],R=i[15],E=s[0],x=s[4],w=s[8],N=s[12],I=s[1],F=s[5],O=s[9],$=s[13],L=s[2],W=s[6],Y=s[10],V=s[14],se=s[3],q=s[7],te=s[11],ne=s[15];return r[0]=a*E+o*I+c*L+l*se,r[4]=a*x+o*F+c*W+l*q,r[8]=a*w+o*O+c*Y+l*te,r[12]=a*N+o*$+c*V+l*ne,r[1]=h*E+d*I+u*L+f*se,r[5]=h*x+d*F+u*W+f*q,r[9]=h*w+d*O+u*Y+f*te,r[13]=h*N+d*$+u*V+f*ne,r[2]=g*E+_*I+m*L+p*se,r[6]=g*x+_*F+m*W+p*q,r[10]=g*w+_*O+m*Y+p*te,r[14]=g*N+_*$+m*V+p*ne,r[3]=y*E+T*I+M*L+R*se,r[7]=y*x+T*F+M*W+R*q,r[11]=y*w+T*O+M*Y+R*te,r[15]=y*N+T*$+M*V+R*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],y=c*f-l*u,T=o*f-l*d,M=o*u-c*d,R=a*f-l*h,E=a*u-c*h,x=a*d-o*h;return t*(_*y-m*T+p*M)-i*(g*y-m*R+p*E)+s*(g*T-_*R+p*x)-r*(g*M-_*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=t*o-i*a,T=t*c-s*a,M=t*l-r*a,R=i*c-s*o,E=i*l-r*o,x=s*l-r*c,w=h*_-d*g,N=h*m-u*g,I=h*p-f*g,F=d*m-u*_,O=d*p-f*_,$=u*p-f*m,L=y*$-T*O+M*F+R*I-E*N+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/L;return e[0]=(o*$-c*O+l*F)*W,e[1]=(s*O-i*$-r*F)*W,e[2]=(_*x-m*E+p*R)*W,e[3]=(u*E-d*x-f*R)*W,e[4]=(c*I-a*$-l*N)*W,e[5]=(t*$-s*I+r*N)*W,e[6]=(m*M-g*x-p*T)*W,e[7]=(h*x-u*M+f*T)*W,e[8]=(a*O-o*I+l*w)*W,e[9]=(i*I-t*O-r*w)*W,e[10]=(g*E-_*M+p*y)*W,e[11]=(d*M-h*E-f*y)*W,e[12]=(o*N-a*F-c*w)*W,e[13]=(t*F-i*N+s*w)*W,e[14]=(_*T-g*R-m*y)*W,e[15]=(h*R-d*T+u*y)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,_=a*h,m=a*d,p=o*d,y=c*l,T=c*h,M=c*d,R=i.x,E=i.y,x=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+M)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(u+p))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+T)*x,s[9]=(m-y)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Or.set(s[0],s[1],s[2]).length(),o=Or.set(s[4],s[5],s[6]).length(),c=Or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);let l=1/a,h=1/o,d=1/c;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,t.setFromRotationMatrix(vi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=di,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===di)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===sa)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=di,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===di)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===sa)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Lc.prototype.isMatrix4=!0;var it=Lc,Or=new C,vi=new it,Ug=new C(0,0,0),Og=new C(1,1,1),As=new C,gl=new C,Xn=new C,ap=new it,op=new Tn,Jn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ap,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return op.setFromEuler(this),this.setFromQuaternion(op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bg=0,lp=new C,Br=new Tn,is=new it,xl=new C,Ia=new C,kg=new C,Gg=new Tn,cp=new C(1,0,0),hp=new C(0,1,0),up=new C(0,0,1),dp={type:"added"},zg={type:"removed"},kr={type:"childadded",child:null},xu={type:"childremoved",child:null},Kt=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new Jn,i=new Tn,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new We}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.multiply(Br),this}rotateOnWorldAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.premultiply(Br),this}rotateX(e){return this.rotateOnAxis(cp,e)}rotateY(e){return this.rotateOnAxis(hp,e)}rotateZ(e){return this.rotateOnAxis(up,e)}translateOnAxis(e,t){return lp.copy(e).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cp,e)}translateY(e){return this.translateOnAxis(hp,e)}translateZ(e){return this.translateOnAxis(up,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xl.copy(e):xl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Ia,xl,this.up):is.lookAt(xl,Ia,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(is),this.quaternion.premultiply(Br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dp),kr.child=e,this.dispatchEvent(kr),kr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zg),xu.child=e,this.dispatchEvent(xu),xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dp),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,e,kg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,Gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new C(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},yl={h:0,s:0,l:0};function yu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=Lg(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=yu(a,r,e+1/3),this.g=yu(a,r,e),this.b=yu(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let i=Pm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return lt.workingToColorSpace(wn.copy(this),e),Math.round(st(wn.r*255,0,255))*65536+Math.round(st(wn.g*255,0,255))*256+Math.round(st(wn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(wn.copy(this),t);let i=wn.r,s=wn.g,r=wn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=hn){lt.workingToColorSpace(wn.copy(this),e);let t=wn.r,i=wn.g,s=wn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+t,Rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rs),e.getHSL(yl);let i=du(Rs.h,yl.h,t),s=du(Rs.s,yl.s,t),r=du(Rs.l,yl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Fe;Fe.NAMES=Pm;var Ka=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ja=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new C,ss=new C,_u=new C,rs=new C,Gr=new C,zr=new C,fp=new C,vu=new C,bu=new C,Mu=new C,Su=new Lt,wu=new Lt,Tu=new Lt,ls=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bi.subVectors(s,t),ss.subVectors(i,t),_u.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(ss),c=bi.dot(_u),l=ss.dot(ss),h=ss.dot(_u),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rs.x),c.addScaledVector(a,rs.y),c.addScaledVector(o,rs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Su.setScalar(0),wu.setScalar(0),Tu.setScalar(0),Su.fromBufferAttribute(e,t),wu.fromBufferAttribute(e,i),Tu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Su,r.x),a.addScaledVector(wu,r.y),a.addScaledVector(Tu,r.z),a}static isFrontFacing(e,t,i,s){return bi.subVectors(i,t),ss.subVectors(e,t),bi.cross(ss).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),bi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Gr.subVectors(s,i),zr.subVectors(r,i),vu.subVectors(e,i);let c=Gr.dot(vu),l=zr.dot(vu);if(c<=0&&l<=0)return t.copy(i);bu.subVectors(e,s);let h=Gr.dot(bu),d=zr.dot(bu);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(Gr,a);Mu.subVectors(e,r);let f=Gr.dot(Mu),g=zr.dot(Mu);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(zr,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return fp.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(fp,o);let p=1/(m+_+u);return a=_*p,o=u*p,t.copy(i).addScaledVector(Gr,a).addScaledVector(zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ki=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_l.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_l.copy(i.boundingBox)),_l.applyMatrix4(e.matrixWorld),this.union(_l)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(La),vl.subVectors(this.max,La),Hr.subVectors(e.a,La),Vr.subVectors(e.b,La),Wr.subVectors(e.c,La),Cs.subVectors(Vr,Hr),Ps.subVectors(Wr,Vr),lr.subVectors(Hr,Wr);let t=[0,-Cs.z,Cs.y,0,-Ps.z,Ps.y,0,-lr.z,lr.y,Cs.z,0,-Cs.x,Ps.z,0,-Ps.x,lr.z,0,-lr.x,-Cs.y,Cs.x,0,-Ps.y,Ps.x,0,-lr.y,lr.x,0];return!Eu(t,Hr,Vr,Wr,vl)||(t=[1,0,0,0,1,0,0,0,1],!Eu(t,Hr,Vr,Wr,vl))?!1:(bl.crossVectors(Cs,Ps),t=[bl.x,bl.y,bl.z],Eu(t,Hr,Vr,Wr,vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new C,new C,new C,new C,new C,new C,new C,new C],Mi=new C,_l=new ki,Hr=new C,Vr=new C,Wr=new C,Cs=new C,Ps=new C,lr=new C,La=new C,vl=new C,bl=new C,cr=new C;function Eu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){cr.fromArray(n,r);let o=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),c=e.dot(cr),l=t.dot(cr),h=i.dot(cr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Xt=new C,Ml=new me,Vg=0,un=class extends Bi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_d,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ml.fromBufferAttribute(this,t),Ml.applyMatrix3(e),this.setXY(t,Ml.x,Ml.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cm(e,this.array)}};var Qa=class extends un{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var eo=class extends un{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends un{constructor(e,t,i){super(new Float32Array(e),t,i)}},Wg=new ki,Da=new C,Au=new C,Gi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Wg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Da.subVectors(e,this.center);let t=Da.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Da,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Da.copy(e.center).add(Au)),this.expandByPoint(Da.copy(e.center).sub(Au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$g=0,ui=new it,Ru=new Kt,$r=new C,qn=new ki,Na=new ki,cn=new C,wt=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pg(e)?eo:Qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return Ru.lookAt(e),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Na.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(qn.min,Na.min),qn.expandByPoint(cn),cn.addVectors(qn.max,Na.max),qn.expandByPoint(cn)):(qn.expandByPoint(Na.min),qn.expandByPoint(Na.max))}qn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(cn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)cn.fromBufferAttribute(o,l),c&&($r.fromBufferAttribute(e,l),cn.add($r)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new C,c[N]=new C;let h=new C,d=new C,u=new C,f=new me,g=new me,_=new me,m=new C,p=new C;function y(N,I,F){l[N]=l[I]=l[F]=1,h.fromBufferAttribute(i,N),d.fromBufferAttribute(i,I),u.fromBufferAttribute(i,F),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,F),d.sub(h),u.sub(h),g.sub(f),_.sub(f);let O=1/(g.x*_.y-_.x*g.y);isFinite(O)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(O),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(O),o[N].add(m),o[I].add(m),o[F].add(m),c[N].add(p),c[I].add(p),c[F].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,I=T.length;N<I;++N){let F=T[N],O=F.start,$=F.count;for(let L=O,W=O+$;L<W;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let M=new C,R=new C,E=new C,x=new C;function w(N){E.fromBufferAttribute(s,N),x.copy(E);let I=o[N];M.copy(I),M.sub(E.multiplyScalar(E.dot(I))).normalize(),R.crossVectors(x,I);let O=R.dot(c[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,O)}for(let N=0,I=i.count;N<I;++N)l[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,d=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new un(u,h,d)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},to=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_d,this.updateRanges=[],this.version=0,this.uuid=Gs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function pp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Gs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Dn=new C,ca=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?bh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cm(e,this.data.array)}},Cu=new C,Xg=new C,qg=new We,Yn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Cu.subVectors(i,t).cross(Xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qg.getNormalMatrix(e),s=this.coplanarPoint(Cu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yg=0,Si=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=_a,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ed,this.blendDst=td,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ql,this.stencilZFail=ql,this.stencilZPass=ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Yn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dr=class extends Si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xr,Fa=new C,qr=new C,Yr=new C,Zr=new me,Ua=new me,Im=new it,Sl=new C,Oa=new C,wl=new C,mp=new me,Pu=new me,gp=new me,ha=class extends Kt{constructor(e=new dr){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new to(t,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new ca(i,3,0,!1)),Xr.setAttribute("uv",new ca(i,2,3,!1))}this.geometry=Xr,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),Im.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Yr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Tl(Sl.set(-.5,-.5,0),Yr,a,qr,s,r),Tl(Oa.set(.5,-.5,0),Yr,a,qr,s,r),Tl(wl.set(.5,.5,0),Yr,a,qr,s,r),mp.set(0,0),Pu.set(1,0),gp.set(1,1);let o=e.ray.intersectTriangle(Sl,Oa,wl,!1,Fa);if(o===null&&(Tl(Oa.set(-.5,.5,0),Yr,a,qr,s,r),Pu.set(0,1),o=e.ray.intersectTriangle(Sl,wl,Oa,!1,Fa),o===null))return;let c=e.ray.origin.distanceTo(Fa);c<e.near||c>e.far||t.push({distance:c,point:Fa.clone(),uv:ls.getInterpolation(Fa,Sl,Oa,wl,mp,Pu,gp,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Tl(n,e,t,i,s,r){Zr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ua.x=r*Zr.x-s*Zr.y,Ua.y=s*Zr.x+r*Zr.y):Ua.copy(Zr),n.copy(e),n.x+=Ua.x,n.y+=Ua.y,n.applyMatrix4(Im)}var os=new C,Iu=new C,El=new C,Al=new C,fr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Iu.copy(e).add(t).multiplyScalar(.5),El.copy(t).sub(e).normalize(),Al.copy(this.origin).sub(Iu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(El),o=Al.dot(this.direction),c=-Al.dot(El),l=Al.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Iu).addScaledVector(El,u),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,y=i.y-a.y,T=i.z-a.z,M=Math.abs(c),R=Math.abs(l),E=Math.abs(h),x,w,N,I,F,O,$,L,W,Y,V,se;if(M>=R&&M>=E?(N=c,O=d,W=g,se=p,c>=0?(x=l,w=h,I=u,F=f,$=_,L=m,Y=y,V=T):(x=h,w=l,I=f,F=u,$=m,L=_,Y=T,V=y)):R>=E?(N=l,O=u,W=_,se=y,l>=0?(x=h,w=c,I=f,F=d,$=m,L=g,Y=T,V=p):(x=c,w=h,I=d,F=f,$=g,L=m,Y=p,V=T)):(N=h,O=f,W=m,se=T,h>=0?(x=c,w=l,I=d,F=u,$=g,L=_,Y=p,V=y):(x=l,w=c,I=u,F=d,$=_,L=g,Y=y,V=p)),N===0)return null;let q=x/N,te=w/N,ne=1/N,Pe=I-q*O,Ye=F-te*O,K=$-q*W,be=L-te*W,Ee=Y-q*se,Be=V-te*se,Me=Ee*be-Be*K,Ke=Pe*Be-Ye*Ee,Wt=K*Ye-be*Pe;if(s){if(Me<0||Ke<0||Wt<0)return null}else if((Me<0||Ke<0||Wt<0)&&(Me>0||Ke>0||Wt>0))return null;let Ge=Me+Ke+Wt;if(Ge===0)return null;let _t=ne*(Me*O+Ke*W+Wt*se);return(Ge>0?_t<0:_t>0)?null:this.at(_t/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kn=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xp=new it,hr=new fr,Rl=new Gi,yp=new C,Cl=new C,Pl=new C,Il=new C,Lu=new C,Ll=new C,_p=new C,Dl=new C,Oe=class extends Kt{constructor(e=new wt,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ll.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Lu.fromBufferAttribute(d,e),a?Ll.addScaledVector(Lu,h):Ll.addScaledVector(Lu.sub(t),h))}t.add(Ll)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(r),hr.copy(e.ray).recast(e.near),!(Rl.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Rl,yp)===null||hr.origin.distanceToSquared(yp)>(e.far-e.near)**2))&&(xp.copy(r).invert(),hr.copy(e.ray).applyMatrix4(xp),!(i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,R=T;M<R;M+=3){let E=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);s=Nl(this,p,e,i,l,h,d,E,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=Nl(this,a,e,i,l,h,d,y,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,R=T;M<R;M+=3){let E=M,x=M+1,w=M+2;s=Nl(this,p,e,i,l,h,d,E,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=m,T=m+1,M=m+2;s=Nl(this,a,e,i,l,h,d,y,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Zg(n,e,t,i,s,r,a,o){let c;if(e.side===_n?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Bs,o),c===null)return null;Dl.copy(o),Dl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Dl);return l<t.near||l>t.far?null:{distance:l,point:Dl.clone(),object:n}}function Nl(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Cl),n.getVertexPosition(c,Pl),n.getVertexPosition(l,Il);let h=Zg(n,e,t,i,Cl,Pl,Il,_p);if(h){let d=new C;ls.getBarycoord(_p,Cl,Pl,Il,d),s&&(h.uv=ls.getInterpolatedAttribute(s,o,c,l,d,new me)),r&&(h.uv1=ls.getInterpolatedAttribute(r,o,c,l,d,new me)),a&&(h.normal=ls.getInterpolatedAttribute(a,o,c,l,d,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new C,materialIndex:0};ls.getNormal(Cl,Pl,Il,u.normal),h.face=u,h.barycoord=d}return h}var no=class extends Un{constructor(e=null,t=1,i=1,s,r,a,o,c,l=dn,h=dn,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ua=class extends un{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new it,vp=new it,Fl=[],bp=new ki,Jg=new it,Ba=new Oe,ka=new Gi,Gt=class extends Oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),bp.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(bp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),ka.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(i),e.ray.intersectsSphere(ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),vp.multiplyMatrices(i,Jr),Ba.matrixWorld=vp,Ba.raycast(e,Fl);for(let a=0,o=Fl.length;a<o;a++){let c=Fl[a];c.instanceId=r,c.object=this,t.push(c)}Fl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(s*this.count),s,this.count,Gc,pi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ur=new Gi,Kg=new me(.5,.5),Ul=new C,Ls=class{constructor(e=new Yn,t=new Yn,i=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],T=r[13],M=r[14],R=r[15];if(s[0].setComponents(l-a,f-h,p-g,R-y).normalize(),s[1].setComponents(l+a,f+h,p+g,R+y).normalize(),s[2].setComponents(l+o,f+d,p+_,R+T).normalize(),s[3].setComponents(l-o,f-d,p-_,R-T).normalize(),i)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,f-u,p-m,R-M).normalize();else if(s[4].setComponents(l-c,f-u,p-m,R-M).normalize(),t===di)s[5].setComponents(l+c,f+u,p+m,R+M).normalize();else if(t===sa)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=Kg.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ul.x=s.normal.x>0?e.max.x:e.min.x,Ul.y=s.normal.y>0?e.max.y:e.min.y,Ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mp=new it,oc=class n{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Mp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ls),i[s].setFromProjectionMatrix(Mp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ls),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var da=class extends Si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lc=new C,cc=new C,Sp=new it,Ga=new fr,Ol=new Gi,Du=new C,wp=new C,hc=class extends Kt{constructor(e=new wt,t=new da){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)lc.fromBufferAttribute(t,s-1),cc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=lc.distanceTo(cc);e.setAttribute("lineDistance",new nt(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,e.ray.intersectsSphere(Ol)===!1)return;Sp.copy(s).invert(),Ga.copy(e.ray).applyMatrix4(Sp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),y=h.getX(_+1),T=Bl(this,e,Ga,c,p,y,_);T&&t.push(T)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Bl(this,e,Ga,c,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=Bl(this,e,Ga,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Bl(this,e,Ga,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(lc.fromBufferAttribute(o,s),cc.fromBufferAttribute(o,r),t.distanceSqToSegment(lc,cc,Du,wp)>i)return;Du.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Du);if(!(l<e.near||l>e.far))return{distance:l,point:wp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Tp=new C,Ep=new C,io=class extends hc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Tp.fromBufferAttribute(t,s),Ep.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tp.distanceTo(Ep);e.setAttribute("lineDistance",new nt(i,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ds=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ap=new it,Hu=new fr,kl=new Gi,Gl=new C,pr=class extends Kt{constructor(e=new wt,t=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(s),kl.radius+=r,e.ray.intersectsSphere(kl)===!1)return;Ap.copy(s).invert(),Hu.copy(e.ray).applyMatrix4(Ap);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,_=f;g<_;g++){let m=l.getX(g);Gl.fromBufferAttribute(d,m),Rp(Gl,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)Gl.fromBufferAttribute(d,g),Rp(Gl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rp(n,e,t,i,s,r,a){let o=Hu.distanceSqToPoint(n);if(o<t){let c=new C;Hu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var so=class extends Un{constructor(e=[],t=br,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mr=class extends Un{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Un{constructor(e,t,i=Ti,s,r,a,o=dn,c=dn,l,h=hs,d=1){if(h!==hs&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ro=class extends us{constructor(e,t=Ti,i=br,s,r,a=dn,o=dn,c,l=hs){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ao=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jn=class n extends wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(d,2));function g(_,m,p,y,T,M,R,E,x,w,N){let I=M/x,F=R/w,O=M/2,$=R/2,L=E/2,W=x+1,Y=w+1,V=0,se=0,q=new C;for(let te=0;te<Y;te++){let ne=te*F-$;for(let Pe=0;Pe<W;Pe++){let Ye=Pe*I-O;q[_]=Ye*y,q[m]=ne*T,q[p]=L,l.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[p]=E>0?1:-1,h.push(q.x,q.y,q.z),d.push(Pe/x),d.push(1-te/w),V+=1}}for(let te=0;te<w;te++)for(let ne=0;ne<x;ne++){let Pe=u+ne+W*te,Ye=u+ne+W*(te+1),K=u+(ne+1)+W*(te+1),be=u+(ne+1)+W*te;c.push(Pe,Ye,be),c.push(Ye,K,be),se+=6}o.addGroup(f,se,N),f+=se,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ns=class n extends wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new C,h=new me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qt=class n extends wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],m=i/2,p=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(f,2));function y(){let M=new C,R=new C,E=0,x=(t-e)/i;for(let w=0;w<=r;w++){let N=[],I=w/r,F=I*(t-e)+e;for(let O=0;O<=s;O++){let $=O/s,L=$*c+o,W=Math.sin(L),Y=Math.cos(L);R.x=F*W,R.y=-I*i+m,R.z=F*Y,d.push(R.x,R.y,R.z),M.set(W,x,Y).normalize(),u.push(M.x,M.y,M.z),f.push($,1-I),N.push(g++)}_.push(N)}for(let w=0;w<s;w++)for(let N=0;N<r;N++){let I=_[N][w],F=_[N+1][w],O=_[N+1][w+1],$=_[N][w+1];(e>0||N!==0)&&(h.push(I,F,$),E+=3),(t>0||N!==r-1)&&(h.push(F,O,$),E+=3)}l.addGroup(p,E,0),p+=E}function T(M){let R=g,E=new me,x=new C,w=0,N=M===!0?e:t,I=M===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*I,0),u.push(0,I,0),f.push(.5,.5),g++;let F=g;for(let O=0;O<=s;O++){let L=O/s*c+o,W=Math.cos(L),Y=Math.sin(L);x.x=N*Y,x.y=m*I,x.z=N*W,d.push(x.x,x.y,x.z),u.push(0,I,0),E.x=W*.5+.5,E.y=Y*.5*I+.5,f.push(E.x,E.y),g++}for(let O=0;O<s;O++){let $=R+O,L=F+O;M===!0?h.push(L,L+1,$):h.push(L+1,L,$),w+=3}l.addGroup(p,w,M===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gr=class n extends qt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oo=class n extends wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new C,M=new C,R=new C;for(let E=0;E<t.length;E+=3)f(t[E+0],T),f(t[E+1],M),f(t[E+2],R),c(T,M,R,y)}function c(y,T,M,R){let E=R+1,x=[];for(let w=0;w<=E;w++){x[w]=[];let N=y.clone().lerp(M,w/E),I=T.clone().lerp(M,w/E),F=E-w;for(let O=0;O<=F;O++)O===0&&w===E?x[w][O]=N:x[w][O]=N.clone().lerp(I,O/F)}for(let w=0;w<E;w++)for(let N=0;N<2*(E-w)-1;N++){let I=Math.floor(N/2);N%2===0?(u(x[w][I+1]),u(x[w+1][I]),u(x[w][I])):(u(x[w][I+1]),u(x[w+1][I+1]),u(x[w+1][I]))}}function l(y){let T=new C;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(y),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){let y=new C;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let M=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;a.push(M,1-R)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let T=a[y+0],M=a[y+2],R=a[y+4],E=Math.max(T,M,R),x=Math.min(T,M,R);E>.9&&x<.1&&(T<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,T){let M=y*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function g(){let y=new C,T=new C,M=new C,R=new C,E=new me,x=new me,w=new me;for(let N=0,I=0;N<r.length;N+=9,I+=6){y.set(r[N+0],r[N+1],r[N+2]),T.set(r[N+3],r[N+4],r[N+5]),M.set(r[N+6],r[N+7],r[N+8]),E.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),w.set(a[I+4],a[I+5]),R.copy(y).add(T).add(M).divideScalar(3);let F=m(R);_(E,I+0,y,F),_(x,I+2,T,F),_(w,I+4,M,F)}}function _(y,T,M,R){R<0&&y.x===1&&(a[T]=y.x-1),M.x===0&&M.z===0&&(a[T]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},ds=class n extends oo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new me:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],r=[],a=[],o=new C,c=new it;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(st(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fa=class extends Qn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uc=class extends fa{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bd(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Cp=new C,Pp=new C,Nu=new bd,Fu=new bd,Uu=new bd,dc=class extends Qn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Pp.subVectors(s[0],s[1]).add(s[0]),l=Pp);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Cp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Nu.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,m),Fu.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,m),Uu.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Nu.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Fu.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Uu.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Nu.calc(c),Fu.calc(c),Uu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ip(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function jg(n,e){let t=1-n;return t*t*e}function Qg(n,e){return 2*(1-n)*n*e}function ex(n,e){return n*n*e}function Va(n,e,t,i){return jg(n,e)+Qg(n,t)+ex(n,i)}function tx(n,e){let t=1-n;return t*t*t*e}function nx(n,e){let t=1-n;return 3*t*t*n*e}function ix(n,e){return 3*(1-n)*n*n*e}function sx(n,e){return n*n*n*e}function Wa(n,e,t,i,s){return tx(n,e)+nx(n,t)+ix(n,i)+sx(n,s)}var lo=class extends Qn{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Wa(e,s.x,r.x,a.x,o.x),Wa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends Qn{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Wa(e,s.x,r.x,a.x,o.x),Wa(e,s.y,r.y,a.y,o.y),Wa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},co=class extends Qn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pc=class extends Qn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends Qn{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Va(e,s.x,r.x,a.x),Va(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends Qn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Va(e,s.x,r.x,a.x),Va(e,s.y,r.y,a.y),Va(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Ip(o,c.x,l.x,h.x,d.x),Ip(o,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},Lp=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:dc,CubicBezierCurve:lo,CubicBezierCurve3:fc,EllipseCurve:fa,LineCurve:co,LineCurve3:pc,QuadraticBezierCurve:ho,QuadraticBezierCurve3:mc,SplineCurve:uo}),gc=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lp[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Lp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fo=class extends gc{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new co(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ho(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new lo(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new uo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new fa(e,t,i,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pa=class extends fo{constructor(e){super(e),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new fo().fromJSON(s))}return this}};function rx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Lm(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=hx(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let h=o,d=c;for(let u=t;u<s;u+=t){let f=n[u],g=n[u+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return po(r,a,t,o,c,l,0),a}function Lm(n,e,t,i,s){let r;if(s===bx(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Dp(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Dp(a/i|0,n[a],n[a+1],r);return r&&ma(r,r.next)&&(go(r),r=r.next),r}function xr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ma(t,t.next)||Ot(t.prev,t,t.next)===0)){if(go(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function po(n,e,t,i,s,r,a){if(!n)return;!a&&r&&mx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?ox(n,i,s,r):ax(n)){e.push(c.i,n.i,l.i),go(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=lx(xr(n),e),po(n,e,t,i,s,r,2)):a===2&&cx(n,e,t,i,s,r):po(xr(n),e,t,i,s,r,1);break}}}function ax(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&za(s,o,r,c,a,l,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ox(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ot(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),g=Math.min(h,d,u),_=Math.max(o,c,l),m=Math.max(h,d,u),p=Vu(f,g,e,t,i),y=Vu(_,m,e,t,i),T=n.prevZ,M=n.nextZ;for(;T&&T.z>=p&&M&&M.z<=y;){if(T.x>=f&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&za(o,h,c,d,l,u,T.x,T.y)&&Ot(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&za(o,h,c,d,l,u,M.x,M.y)&&Ot(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&za(o,h,c,d,l,u,T.x,T.y)&&Ot(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&za(o,h,c,d,l,u,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function lx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ma(i,s)&&Nm(i,t,t.next,s)&&mo(i,s)&&mo(s,i)&&(e.push(i.i,t.i,s.i),go(t),go(t.next),t=n=s),t=t.next}while(t!==n);return xr(t)}function cx(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yx(a,o)){let c=Fm(a,o);a=xr(a,a.next),c=xr(c,c.next),po(a,e,t,i,s,r,0),po(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function hx(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Lm(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(xx(l))}s.sort(ux);for(let r=0;r<s.length;r++)t=dx(s[r],t);return t}function ux(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function dx(n,e){let t=fx(n,e);if(!t)return e;let i=Fm(t,n);return xr(i,i.next),xr(t,t.next)}function fx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ma(n,t))return t;do{if(ma(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Dm(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);mo(t,n)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&px(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function px(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function mx(n,e,t,i){let s=n;do s.z===0&&(s.z=Vu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,gx(s)}function gx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Vu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function xx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Dm(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function za(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Dm(n,e,t,i,s,r,a,o)}function yx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_x(n,e)&&(mo(n,e)&&mo(e,n)&&vx(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||ma(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ma(n,e){return n.x===e.x&&n.y===e.y}function Nm(n,e,t,i){let s=Hl(Ot(n,e,t)),r=Hl(Ot(n,e,i)),a=Hl(Ot(t,i,n)),o=Hl(Ot(t,i,e));return!!(s!==r&&a!==o||s===0&&zl(n,t,e)||r===0&&zl(n,i,e)||a===0&&zl(t,n,i)||o===0&&zl(t,e,i))}function zl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Hl(n){return n>0?1:n<0?-1:0}function _x(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Nm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function mo(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function vx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Fm(n,e){let t=Wu(n.i,n.x,n.y),i=Wu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Dp(n,e,t,i){let s=Wu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function go(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bx(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var $u=class{static triangulate(e,t,i=2){return rx(e,t,i)}},ta=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Np(e),Fp(i,e);let a=e.length;t.forEach(Np);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Fp(i,t[c]);let o=$u.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Np(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Fp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var zi=class n extends oo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var wi=class n extends wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*u-a;for(let T=0;T<l;T++){let M=T*d-r;g.push(M,-y,0),_.push(0,0,1),m.push(T/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let T=y+l*p,M=y+l*(p+1),R=y+1+l*(p+1),E=y+1+l*p;f.push(T,M,E),f.push(M,R,E)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ga=class n extends wt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/s,f=new C,g=new me;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let y=p+m,T=y,M=y+i+1,R=y+i+2,E=y+1;o.push(T,M,E),o.push(M,R,E)}}this.setIndex(o),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xo=class n extends wt{constructor(e=new pa([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(a,2));function l(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;ta.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];ta.isClockWise(y)===!0&&(g[m]=y.reverse())}let _=ta.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){let y=_[m],T=y[0]+d,M=y[1]+d,R=y[2]+d;i.push(T,M,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Mx(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Mx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ei=class n extends wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new C,u=new C,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let y=[],T=p/i,M=a+T*o,R=e*Math.cos(M),E=Math.sqrt(e*e-R*R),x=0;p===0&&a===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let N=w/t,I=s+N*r;d.x=-E*Math.cos(I),d.y=R,d.z=E*Math.sin(I),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(N+x,1-T),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let T=h[p][y+1],M=h[p][y],R=h[p+1][y],E=h[p+1][y+1];(p!==0||a>0)&&f.push(T,M,E),(p!==i-1||c<Math.PI)&&f.push(M,R,E)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fs=class n extends wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new C,f=new C,g=new C;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=s;p++){let y=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,M=(s+1)*_+m;c.push(p,y,M),c.push(y,T,M)}this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Sr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Up(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Up(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function En(n){let e={};for(let t=0;t<n.length;t++){let i=Sr(n[t]);for(let s in i)e[s]=i[s]}return e}function Up(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Md(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Um={clone:Sr,merge:En},wx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wx,this.fragmentShader=Tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=Sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new it().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xc=class extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bt=class extends Si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yc=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_c=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Vl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gu:r=e,o=2*t-i;break;case zu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Gu:a=e,c=2*i-t;break;case zu:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,y=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,T=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+y*a[l+R]+T*a[c+R]+M*a[d+R];return r}},bc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Mc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sc=class extends Fs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[l+g],m=a[c+g],p=f*u+g*2,y=d[p],T=d[p+1],M=e*u+g*2,R=h[M],E=h[M+1],x=Ax(i,t,y,R,s);r[g]=Om(x,_,T,E,m)}return r}};function Om(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ex(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Ax(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Om(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Ex(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kr(t,this.TimeBufferType),this.values=Kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Kr(e.times,Array),values:Kr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Vl(e.settings)&&(i.settings={inTangents:Kr(e.settings.inTangents,Array),outTangents:Kr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $a:t=this.InterpolantFactoryMethodDiscrete;break;case nc:t=this.InterpolantFactoryMethodLinear;break;case Xl:t=this.InterpolantFactoryMethodSmooth;break;case Bu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return Xl;case this.InterpolantFactoryMethodBezier:return Bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Vl(this.settings)&&(Op(this.settings.inTangents,e),Op(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Vl(this.settings)&&(Bp(this.settings.inTangents,e),Bp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ig(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Op(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Bp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=nc;var Us=class extends ti{constructor(e,t,i){super(e,t,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=$a;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};wc.prototype.ValueTypeName="color";var Tc=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};Tc.prototype.ValueTypeName="number";var Ec=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Tn.slerpFlat(r,0,a,l-o,a,l,c);return r}},yo=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends ti{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=$a;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends ti{constructor(e,t,i,s){super(e,t,i,s)}};Ac.prototype.ValueTypeName="vector";var Rc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bm=new Rc,Cc=class{constructor(e){this.manager=e!==void 0?e:Bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vo=class extends _o{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ou=new it,kp=new C,Gp=new C,Pc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(kp),Gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ou,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===sa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wl=new C,$l=new Tn,Ui=new C,bo=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wl,$l,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,$l,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Wl,$l,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,$l,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Is=new C,zp=new me,Hp=new me,Nn=class extends bo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ic*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(uu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,zp,Hp),t.subVectors(Hp,zp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Mo=class extends bo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xu=class extends Pc{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},So=class extends _o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var jr=-90,Qr=1,xa=class extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(jr,Qr,e,t);s.layers=this.layers,this.add(s);let r=new Nn(jr,Qr,e,t);r.layers=this.layers,this.add(r);let a=new Nn(jr,Qr,e,t);a.layers=this.layers,this.add(a);let o=new Nn(jr,Qr,e,t);o.layers=this.layers,this.add(o);let c=new Nn(jr,Qr,e,t);c.layers=this.layers,this.add(c);let l=new Nn(jr,Qr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ic=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Sd="\\[\\]\\.:\\/",Rx=new RegExp("["+Sd+"]","g"),wd="[^"+Sd+"]",Cx="[^"+Sd.replace("\\.","")+"]",Px=/((?:WC+[\/:])*)/.source.replace("WC",wd),Ix=/(WCOD+)?/.source.replace("WCOD",Cx),Lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),Dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),Nx=new RegExp("^"+Px+Ix+Lx+Dx+"$"),Fx=["material","materials","bones","map"],qu=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rx,"")}static parseTrackName(e){let t=Nx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Fx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=qu;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xS=new Float32Array(1);var Vp=new it,wo=class{constructor(e,t,i=0,s=1/0){this.ray=new fr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vp),this}intersectObject(e,t=!0,i=[]){return Yu(e,this,i,t),i.sort(Wp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Yu(e[s],this,i,t);return i.sort(Wp),i}};function Wp(n,e){return n.distance-e.distance}function Yu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Yu(r[a],e,t,!0)}}var To=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ue("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Pd=class Pd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Pd.prototype.isMatrix2=!0;var Zu=Pd;function Td(n,e,t,i){let s=Ux(i);switch(t){case pd:return n*e;case Gc:return n*e/s.components*s.byteLength;case zc:return n*e/s.components*s.byteLength;case ks:return n*e*2/s.components*s.byteLength;case Hc:return n*e*2/s.components*s.byteLength;case md:return n*e*3/s.components*s.byteLength;case Ai:return n*e*4/s.components*s.byteLength;case Vc:return n*e*4/s.components*s.byteLength;case Ao:case Ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Co:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $c:case qc:return Math.max(n,16)*Math.max(e,8)/4;case Wc:case Xc:return Math.max(n,8)*Math.max(e,8)/2;case Yc:case Zc:case Kc:case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jc:case Io:case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ih:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ph:case mh:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xh:case yh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lo:case _h:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ux(n){switch(n){case zn:case hd:return{byteLength:1,components:1};case ba:case ud:case Ei:return{byteLength:2,components:1};case Bc:case kc:return{byteLength:2,components:4};case Ti:case Oc:case pi:return{byteLength:4,components:1};case dd:case fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function a0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Hx(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wx=`#ifdef USE_ALPHAHASH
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
#endif`,$x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zx=`#ifdef USE_AOMAP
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
#endif`,Jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kx=`#ifdef USE_BATCHING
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
#endif`,jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ey=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ty=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ny=`#ifdef USE_IRIDESCENCE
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
#endif`,iy=`#ifdef USE_BUMPMAP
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
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dy=`#define PI 3.141592653589793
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
} // validated`,fy=`vec3 transformedNormal = objectNormal;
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
#endif`,py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,my=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",_y=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vy=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ty=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ry=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cy=`#ifdef USE_GRADIENTMAP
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
}`,Py=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dy=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Ny=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,By=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ky=`PhysicalMaterial material;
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
#endif`,Gy=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zy=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Vy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,$y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jy=`#if defined( USE_POINTS_UV )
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
#endif`,Qy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n_=`#if defined( USE_MORPHCOLORS )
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
#endif`,i_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`#ifdef USE_MORPHTARGETS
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
#endif`,r_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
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
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A_=`float getShadowMask() {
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
}`,R_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,P_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V_=`uniform sampler2D t2D;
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`#include <common>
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
}`,Z_=`#if DEPTH_PACKING == 3200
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
}`,J_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define LAMBERT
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
}`,av=`#define MATCAP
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
}`,ov=`#define MATCAP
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
}`,lv=`#define NORMAL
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
}`,cv=`#define NORMAL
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
}`,hv=`#define PHONG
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
}`,uv=`#define PHONG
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
}`,dv=`#define STANDARD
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
}`,pv=`#define TOON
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
}`,mv=`#define TOON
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
}`,gv=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,_v=`uniform vec3 color;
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
}`,vv=`uniform float rotation;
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
}`,bv=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Vx,alphahash_pars_fragment:Wx,alphamap_fragment:$x,alphamap_pars_fragment:Xx,alphatest_fragment:qx,alphatest_pars_fragment:Yx,aomap_fragment:Zx,aomap_pars_fragment:Jx,batching_pars_vertex:Kx,batching_vertex:jx,begin_vertex:Qx,beginnormal_vertex:ey,bsdfs:ty,iridescence_fragment:ny,bumpmap_pars_fragment:iy,clipping_planes_fragment:sy,clipping_planes_pars_fragment:ry,clipping_planes_pars_vertex:ay,clipping_planes_vertex:oy,color_fragment:ly,color_pars_fragment:cy,color_pars_vertex:hy,color_vertex:uy,common:dy,defaultnormal_vertex:fy,displacementmap_pars_vertex:py,displacementmap_vertex:my,emissivemap_fragment:gy,emissivemap_pars_fragment:xy,colorspace_fragment:yy,colorspace_pars_fragment:_y,envmap_fragment:vy,envmap_common_pars_fragment:by,envmap_pars_fragment:My,envmap_pars_vertex:Sy,envmap_physical_pars_fragment:Ny,envmap_vertex:wy,fog_vertex:Ty,fog_pars_vertex:Ey,fog_fragment:Ay,fog_pars_fragment:Ry,gradientmap_pars_fragment:Cy,lightmap_pars_fragment:Py,lights_lambert_fragment:Iy,lights_lambert_pars_fragment:Ly,lights_pars_begin:Dy,lights_toon_fragment:Fy,lights_toon_pars_fragment:Uy,lights_phong_fragment:Oy,lights_phong_pars_fragment:By,lights_physical_fragment:ky,lights_physical_pars_fragment:Gy,lights_fragment_begin:zy,lights_fragment_maps:Hy,lights_fragment_end:Vy,lightprobes_pars_fragment:Wy,logdepthbuf_fragment:$y,logdepthbuf_pars_fragment:Xy,logdepthbuf_pars_vertex:qy,logdepthbuf_vertex:Yy,map_fragment:Zy,map_pars_fragment:Jy,map_particle_fragment:Ky,map_particle_pars_fragment:jy,metalnessmap_fragment:Qy,metalnessmap_pars_fragment:e_,morphinstance_vertex:t_,morphcolor_vertex:n_,morphnormal_vertex:i_,morphtarget_pars_vertex:s_,morphtarget_vertex:r_,normal_fragment_begin:a_,normal_fragment_maps:o_,normal_pars_fragment:l_,normal_pars_vertex:c_,normal_vertex:h_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:f_,clearcoat_pars_fragment:p_,iridescence_pars_fragment:m_,opaque_fragment:g_,packing:x_,premultiplied_alpha_fragment:y_,project_vertex:__,dithering_fragment:v_,dithering_pars_fragment:b_,roughnessmap_fragment:M_,roughnessmap_pars_fragment:S_,shadowmap_pars_fragment:w_,shadowmap_pars_vertex:T_,shadowmap_vertex:E_,shadowmask_pars_fragment:A_,skinbase_vertex:R_,skinning_pars_vertex:C_,skinning_vertex:P_,skinnormal_vertex:I_,specularmap_fragment:L_,specularmap_pars_fragment:D_,tonemapping_fragment:N_,tonemapping_pars_fragment:F_,transmission_fragment:U_,transmission_pars_fragment:O_,uv_pars_fragment:B_,uv_pars_vertex:k_,uv_vertex:G_,worldpos_vertex:z_,background_vert:H_,background_frag:V_,backgroundCube_vert:W_,backgroundCube_frag:$_,cube_vert:X_,cube_frag:q_,depth_vert:Y_,depth_frag:Z_,distance_vert:J_,distance_frag:K_,equirect_vert:j_,equirect_frag:Q_,linedashed_vert:ev,linedashed_frag:tv,meshbasic_vert:nv,meshbasic_frag:iv,meshlambert_vert:sv,meshlambert_frag:rv,meshmatcap_vert:av,meshmatcap_frag:ov,meshnormal_vert:lv,meshnormal_frag:cv,meshphong_vert:hv,meshphong_frag:uv,meshphysical_vert:dv,meshphysical_frag:fv,meshtoon_vert:pv,meshtoon_frag:mv,points_vert:gv,points_frag:xv,shadow_vert:yv,shadow_frag:_v,sprite_vert:vv,sprite_frag:bv},ve={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Wi={basic:{uniforms:En([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:En([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:En([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:En([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:En([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Fe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:En([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:En([ve.points,ve.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:En([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:En([ve.common,ve.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:En([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:En([ve.sprite,ve.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:En([ve.common,ve.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:En([ve.lights,ve.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Wi.physical={uniforms:En([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Mh={r:0,b:0,g:0},Mv=new it,o0=new We;o0.set(-1,0,0,0,1,0,0,0,1);function Sv(n,e,t,i,s,r){let a=new Fe(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let M=y.backgroundBlurriness>0;T=e.get(T,M)}return T}function g(y){let T=!1,M=f(y);M===null?m(a,o):M&&M.isColor&&(m(M,1),T=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,T){let M=f(T);M&&M.isCubeTexture?(l===void 0&&(l=new Oe(new jn(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Sr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(o0),l.material.toneMapped=lt.getTransfer(M.colorSpace)!==xt,(h!==M||d!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Oe(new wi(2,2),new fi({name:"BackgroundMaterial",uniforms:Sr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=lt.getTransfer(M.colorSpace)!==xt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,T){y.getRGB(Mh,Md(n)),t.buffers.color.setClear(Mh.r,Mh.g,Mh.b,T,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,T=1){a.set(y),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:_,dispose:p}}function wv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(F,O,$,L,W){let Y=!1,V=d(F,L,$,O);r!==V&&(r=V,l(r.object)),Y=f(F,L,$,W),Y&&g(F,L,$,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(F,O,$,L),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function d(F,O,$,L){let W=L.wireframe===!0,Y=i[O.id];Y===void 0&&(Y={},i[O.id]=Y);let V=F.isInstancedMesh===!0?F.id:0,se=Y[V];se===void 0&&(se={},Y[V]=se);let q=se[$.id];q===void 0&&(q={},se[$.id]=q);let te=q[W];return te===void 0&&(te=u(c()),q[W]=te),te}function u(F){let O=[],$=[],L=[];for(let W=0;W<t;W++)O[W]=0,$[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:$,attributeDivisors:L,object:F,attributes:{},index:null}}function f(F,O,$,L){let W=r.attributes,Y=O.attributes,V=0,se=$.getAttributes();for(let q in se)if(se[q].location>=0){let ne=W[q],Pe=Y[q];if(Pe===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Pe=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Pe=F.instanceColor)),ne===void 0||ne.attribute!==Pe||Pe&&ne.data!==Pe.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function g(F,O,$,L){let W={},Y=O.attributes,V=0,se=$.getAttributes();for(let q in se)if(se[q].location>=0){let ne=Y[q];ne===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor));let Pe={};Pe.attribute=ne,ne&&ne.data&&(Pe.data=ne.data),W[q]=Pe,V++}r.attributes=W,r.attributesNum=V,r.index=L}function _(){let F=r.newAttributes;for(let O=0,$=F.length;O<$;O++)F[O]=0}function m(F){p(F,0)}function p(F,O){let $=r.newAttributes,L=r.enabledAttributes,W=r.attributeDivisors;$[F]=1,L[F]===0&&(n.enableVertexAttribArray(F),L[F]=1),W[F]!==O&&(n.vertexAttribDivisor(F,O),W[F]=O)}function y(){let F=r.newAttributes,O=r.enabledAttributes;for(let $=0,L=O.length;$<L;$++)O[$]!==F[$]&&(n.disableVertexAttribArray($),O[$]=0)}function T(F,O,$,L,W,Y,V){V===!0?n.vertexAttribIPointer(F,O,$,W,Y):n.vertexAttribPointer(F,O,$,L,W,Y)}function M(F,O,$,L){_();let W=L.attributes,Y=$.getAttributes(),V=O.defaultAttributeValues;for(let se in Y){let q=Y[se];if(q.location>=0){let te=W[se];if(te===void 0&&(se==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),se==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){let ne=te.normalized,Pe=te.itemSize,Ye=e.get(te);if(Ye===void 0)continue;let K=Ye.buffer,be=Ye.type,Ee=Ye.bytesPerElement,Be=be===n.INT||be===n.UNSIGNED_INT||te.gpuType===Oc;if(te.isInterleavedBufferAttribute){let Me=te.data,Ke=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Wt=te.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ge=0;Ge<q.locationSize;Ge++)p(q.location+Ge,Me.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ge=0;Ge<q.locationSize;Ge++)m(q.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ge=0;Ge<q.locationSize;Ge++)T(q.location+Ge,Pe/q.locationSize,be,ne,Ke*Ee,(Wt+Pe/q.locationSize*Ge)*Ee,Be)}else{if(te.isInstancedBufferAttribute){for(let Me=0;Me<q.locationSize;Me++)p(q.location+Me,te.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Me=0;Me<q.locationSize;Me++)m(q.location+Me);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Me=0;Me<q.locationSize;Me++)T(q.location+Me,Pe/q.locationSize,be,ne,Pe*Ee,Pe/q.locationSize*Me*Ee,Be)}}else if(V!==void 0){let ne=V[se];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(q.location,ne);break;case 3:n.vertexAttrib3fv(q.location,ne);break;case 4:n.vertexAttrib4fv(q.location,ne);break;default:n.vertexAttrib1fv(q.location,ne)}}}}y()}function R(){N();for(let F in i){let O=i[F];for(let $ in O){let L=O[$];for(let W in L){let Y=L[W];for(let V in Y)h(Y[V].object),delete Y[V];delete L[W]}}delete i[F]}}function E(F){if(i[F.id]===void 0)return;let O=i[F.id];for(let $ in O){let L=O[$];for(let W in L){let Y=L[W];for(let V in Y)h(Y[V].object),delete Y[V];delete L[W]}}delete i[F.id]}function x(F){for(let O in i){let $=i[O];for(let L in $){let W=$[L];if(W[F.id]===void 0)continue;let Y=W[F.id];for(let V in Y)h(Y[V].object),delete Y[V];delete W[F.id]}}}function w(F){for(let O in i){let $=i[O],L=F.isInstancedMesh===!0?F.id:0,W=$[L];if(W!==void 0){for(let Y in W){let V=W[Y];for(let se in V)h(V[se].object),delete V[se];delete W[Y]}delete $[L],Object.keys($).length===0&&delete i[O]}}}function N(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Tv(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ev(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ai&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==zn&&x!==pi&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ue("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:R,samples:E}}function Av(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Yn,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:i,T=y*4,M=p.clippingState||null;c.value=M,M=h(g,u,T,f);for(let R=0;R!==T;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,M=f;T!==_;++T,M+=4)a.copy(d[T]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Fo=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new so(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:_r});r.uniforms.tEquirect.value=t;let a=new Oe(s,r),o=t.minFilter;return t.minFilter===ps&&(t.minFilter=Fn),new xa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},km=256,Rv=3,Cv=20,l0=256,c0=16,Pv=3,Iv=new C,Lv=new Fe,wh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xa(1,10,null),this._boxMesh=new Oe(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Iv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Lv));let m=new xa(i,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(km,Am(e))}_fromTexture(e,t){e.mapping===br||e.mapping===va?this._setSize(e.image.length===0?km:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Gm(e,!1,!1),i=Math.log2(e)-Rv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===br||e.mapping===va?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dv(),this._integrationMaterial=Nv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/c0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Pv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(l0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Gm(n,e,t){return new Fo(n,{minFilter:ps,generateMipmaps:e,type:Ei,colorSpace:Xa,depthBuffer:t})}function Uo(n,e,t){return new fi({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:_n,blending:_r,depthTest:!1,depthWrite:!1})}function Dv(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l0}u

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
	`)}function Nv(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c0}},`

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
	`)}function Fv(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cv}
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
	`)}function zm(){return Uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hm(){return Uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Uv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Nc||f===Fc)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Fo(g.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Nc||f===Fc,_=f===br||f===va;if(g||_){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new wh(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&c(y)?(i===null&&(i=new wh(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Nc?u.mapping=br:f===Fc&&(u.mapping=va),u}function c(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Ov(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ha("WebGLRenderer: "+i+" extension not supported."),s}}}function Bv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,T=m.count>=65535?eo:Qa,M=new T(Math.ceil(y/3)*6,1),R=M.array;if(_!==null){let x=_.array;p=_.version;for(let w=0,N=0;w<y;w+=3){let I=x[w+0],F=x[w+1],O=x[w+2];R[N++]=I,R[N++]=F,R[N++]=F,R[N++]=O,R[N++]=O,R[N++]=I}}else{p=m.version;for(let x=0,w=0;x<y;x+=3){let N=x+0,I=x+1,F=x+2;R[w++]=N,R[w++]=I,R[w++]=I,R[w++]=F,R[w++]=F,R[w++]=N}}M.version=p;let E=r.get(g);E&&e.remove(E),r.set(g,M)}function u(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function kv(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Gv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function zv(n,e,t){let i=new WeakMap,s=new Lt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let N=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*R*4*d),x=new Ja(E,M,R,d);x.type=pi,x.needsUpdate=!0;let w=T*4;for(let I=0;I<d;I++){let F=m[I],O=p[I],$=y[I],L=M*R*4*I;for(let W=0;W<F.count;W++){let Y=W*w;f===!0&&(s.fromBufferAttribute(F,W),E[L+Y+0]=s.x,E[L+Y+1]=s.y,E[L+Y+2]=s.z,E[L+Y+3]=0),g===!0&&(s.fromBufferAttribute(O,W),E[L+Y+4]=s.x,E[L+Y+5]=s.y,E[L+Y+6]=s.z,E[L+Y+7]=0),_===!0&&(s.fromBufferAttribute($,W),E[L+Y+8]=s.x,E[L+Y+9]=s.y,E[L+Y+10]=s.z,E[L+Y+11]=$.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new me(M,R)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Hv(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Vv={[nd]:"LINEAR_TONE_MAPPING",[id]:"REINHARD_TONE_MAPPING",[sd]:"CINEON_TONE_MAPPING",[rd]:"ACES_FILMIC_TONE_MAPPING",[od]:"AGX_TONE_MAPPING",[ld]:"NEUTRAL_TONE_MAPPING",[ad]:"CUSTOM_TONE_MAPPING"};function Wv(n,e,t,i,s,r){let a=new Zn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new wt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let d=new xc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Oe(h,d),f=new Mo(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,y=null,T=[],M=!1;this.setSize=function(R,E){a.setSize(R,E),o!==null&&o.setSize(R,E),c!==null&&c.setSize(R,E);for(let x=0;x<T.length;x++){let w=T[x];w.setSize&&w.setSize(R,E)}},this.setEffects=function(R){T=R,M=T.length>0&&T[0].isRenderPass===!0;let E=a.width,x=a.height;T.length>0&&o===null&&(o=new Zn(E,x,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),c=new Zn(E,x,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&T.some(N=>N.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new us(E,x),r===!0&&(l.format=ms,l.type=Mr)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let N=0;N<T.length;N++){let I=T[N];I.setSize&&I.setSize(E,x),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(R,E){if(m||R.toneMapping===Hi&&T.length===0)return!1;if(y=E,E!==null){let x=E.width,w=E.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return M===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=Hi,!0},this.hasRenderPass=function(){return M},this.end=function(R,E){R.toneMapping=p,m=!0;let x=a,w=o;for(let N=0;N<T.length;N++){let I=T[N];I.enabled!==!1&&(I.render(R,w,x,E),I.needsSwap!==!1&&(x=w,w=w===o?c:o))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,d.defines={},lt.getTransfer(g)===xt&&(d.defines.SRGB_TRANSFER="");let N=Vv[_];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(y),R.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var h0=new Un,u0=new us(1,1),d0=new ro(1),f0=new Ja,p0=new ac,m0=new so,Vm=[],Wm=[],$m=new Float32Array(16),Xm=new Float32Array(9),qm=new Float32Array(4);function Sa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Vm[s];if(r===void 0&&(r=new Float32Array(s),Vm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Eh(n,e){let t=Wm[e];t===void 0&&(t=new Int32Array(e),Wm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function Yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function Zv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;qm.set(i),n.uniformMatrix2fv(this.addr,!1,qm),en(t,i)}}function Jv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Xm.set(i),n.uniformMatrix3fv(this.addr,!1,Xm),en(t,i)}}function Kv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;$m.set(i),n.uniformMatrix4fv(this.addr,!1,$m),en(t,i)}}function jv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function nb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Ah(n){return n.version===0&&(n.compareFunction=yd,n.needsUpdate=!0),n}function ab(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ah(u0):r=h0,t.setTexture2D(e||r,s)}function ob(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||p0,s)}function lb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ah(d0):r=m0,t.setTextureCube(e||r,s)}function cb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||f0,s)}function hb(n){switch(n){case 5126:return $v;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return Zv;case 35675:return Jv;case 35676:return Kv;case 5124:case 35670:return jv;case 35667:case 35671:return Qv;case 35668:case 35672:return eb;case 35669:case 35673:return tb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}function ub(n,e){n.uniform1fv(this.addr,e)}function db(n,e){let t=Sa(e,this.size,2);n.uniform2fv(this.addr,t)}function fb(n,e){let t=Sa(e,this.size,3);n.uniform3fv(this.addr,t)}function pb(n,e){let t=Sa(e,this.size,4);n.uniform4fv(this.addr,t)}function mb(n,e){let t=Sa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gb(n,e){let t=Sa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xb(n,e){let t=Sa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yb(n,e){n.uniform1iv(this.addr,e)}function _b(n,e){n.uniform2iv(this.addr,e)}function vb(n,e){n.uniform3iv(this.addr,e)}function bb(n,e){n.uniform4iv(this.addr,e)}function Mb(n,e){n.uniform1uiv(this.addr,e)}function Sb(n,e){n.uniform2uiv(this.addr,e)}function wb(n,e){n.uniform3uiv(this.addr,e)}function Tb(n,e){n.uniform4uiv(this.addr,e)}function Eb(n,e,t){let i=this.cache,s=e.length,r=Eh(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ah(u0):a=h0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ab(n,e,t){let i=this.cache,s=e.length,r=Eh(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||p0,r[a])}function Rb(n,e,t){let i=this.cache,s=e.length,r=Eh(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ah(d0):a=m0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Cb(n,e,t){let i=this.cache,s=e.length,r=Eh(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||f0,r[a])}function Pb(n){switch(n){case 5126:return ub;case 35664:return db;case 35665:return fb;case 35666:return pb;case 35674:return mb;case 35675:return gb;case 35676:return xb;case 5124:case 35670:return yb;case 35667:case 35671:return _b;case 35668:case 35672:return vb;case 35669:case 35673:return bb;case 5125:return Mb;case 36294:return Sb;case 36295:return wb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Cb}}var Dd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hb(t.type)}},Nd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pb(t.type)}},Fd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Id=/(\w+)(\])?(\[|\.)?/g;function Ym(n,e){n.seq.push(e),n.map[e.id]=e}function Ib(n,e,t){let i=n.name,s=i.length;for(Id.lastIndex=0;;){let r=Id.exec(i),a=Id.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ym(t,l===void 0?new Dd(o,n,e):new Nd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Fd(o),Ym(t,d)),t=d}}}var Ma=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ib(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Zm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Lb=37297,Db=0;function Nb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Jm=new We;function Fb(n){lt._getMatrix(Jm,lt.workingColorSpace,n);let e=`mat3( ${Jm.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case qa:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Km(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Nb(n.getShaderSource(e),o)}else return r}function Ub(n,e){let t=Fb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ob={[nd]:"Linear",[id]:"Reinhard",[sd]:"Cineon",[rd]:"ACESFilmic",[od]:"AgX",[ld]:"Neutral",[ad]:"Custom"};function Bb(n,e){let t=Ob[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sh=new C;function kb(){lt.getLuminanceCoefficients(Sh);let n=Sh.x.toFixed(4),e=Sh.y.toFixed(4),t=Sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function zb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Hb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function No(n){return n!==""}function jm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(n){return n.replace(Vb,Wb)}function Wb(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ud(t)}var $b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e0(n){return n.replace($b,Xb)}function Xb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var qb={[yr]:"SHADOWMAP_TYPE_PCF",[ya]:"SHADOWMAP_TYPE_VSM"};function Yb(n){return qb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zb={[va]:"ENVMAP_MODE_REFRACTION"};function Jb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Zb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kb={[Dc]:"ENVMAP_BLENDING_MULTIPLY",[dm]:"ENVMAP_BLENDING_MIX",[fm]:"ENVMAP_BLENDING_ADD"};function jb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Kb[n.combine]||"ENVMAP_BLENDING_NONE"}function Qb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Yb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jb(t),d=jb(t),u=Gb(t),f=zb(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(No).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(No).join(`
`),m.length>0&&(m+=`
`)):(_=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),m=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?tt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?Bb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Ub("linearToOutputTexel",t.outputColorSpace),kb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(No).join(`
`)),a=Ud(a),a=jm(a,t),a=Qm(a,t),o=Ud(o),o=jm(o,t),o=Qm(o,t),a=e0(a),o=e0(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+_+a,T=p+m+o,M=Zm(s,s.VERTEX_SHADER,y),R=Zm(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(I){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(M)||"",$=s.getShaderInfoLog(R)||"",L=F.trim(),W=O.trim(),Y=$.trim(),V=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,R);else{let q=Km(s,M,"vertex"),te=Km(s,R,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+q+`
`+te)}else L!==""?Ue("WebGLProgram: Program Info Log:",L):(W===""||Y==="")&&(se=!1);se&&(I.diagnostics={runnable:V,programLog:L,vertexShader:{log:W,prefix:_},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(M),s.deleteShader(R),x=new Ma(s,g),w=Hb(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,Lb)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Db++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=R,this}var eM=0,Od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bd(e),t.set(e,i)),i}},Bd=class{constructor(e){this.id=eM++,this.code=e,this.usedTimes=0}};function tM(n){return n===ks||n===Io||n===Lo}function nM(n,e,t,i,s,r){let a=new oa,o=new Od,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,w,N,I,F,O){let $=I.fog,L=F.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||W,Y),se=u[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Ue("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let te=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ne=te!==void 0?te.length:0,Pe=0;L.morphAttributes.position!==void 0&&(Pe=1),L.morphAttributes.normal!==void 0&&(Pe=2),L.morphAttributes.color!==void 0&&(Pe=3);let Ye,K,be,Ee;if(se){let _e=Wi[se];Ye=_e.vertexShader,K=_e.fragmentShader}else{Ye=x.vertexShader,K=x.fragmentShader;let _e=o.getVertexShaderStage(x),vt=o.getFragmentShaderStage(x);o.update(x,_e,vt),be=_e.id,Ee=vt.id}let Be=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Ke=F.isInstancedMesh===!0,Wt=F.isBatchedMesh===!0,Ge=!!x.map,_t=!!x.matcap,Mt=!!V,rt=Mt&&V.isPMREMTexture===!0,xn=!!x.aoMap,Zt=!!x.lightMap,Gn=!!x.bumpMap&&x.wireframe===!1,Ft=!!x.normalMap,Fi=!!x.displacementMap,an=!!x.emissiveMap,oi=!!x.metalnessMap,li=!!x.roughnessMap,ci=x.anisotropy>0,U=x.clearcoat>0,hi=x.diffuseRoughness>0,Pt=x.dispersion>0,It=x.retroreflectivity>0,xe=x.iridescence>0,Jt=x.sheen>0,ke=x.transmission>0,$e=ci&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,G=U&&!!x.clearcoatRoughnessMap,ie=hi&&!!x.diffuseRoughnessMap,ee=xe&&!!x.iridescenceMap,le=xe&&!!x.iridescenceThicknessMap,fe=Jt&&!!x.sheenColorMap,Z=Jt&&!!x.sheenRoughnessMap,J=!!x.specularMap,he=!!x.specularColorMap,P=!!x.specularIntensityMap,j=ke&&!!x.transmissionMap,X=ke&&!!x.thicknessMap,ue=!!x.gradientMap,oe=!!x.alphaMap,ce=x.alphaTest>0,Le=!!x.alphaHash,et=!!x.extensions,re=Hi;x.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(re=n.toneMapping);let Ne=rt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Qe={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:Ye,fragmentShader:K,defines:x.defines,customVertexShaderID:be,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Wt,batchingColor:Wt&&F._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&F.instanceColor!==null,instancingMorph:Ke&&F.morphTexture!==null,outputColorSpace:Be===null?n.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ge,matcap:_t,envMap:Mt,envMapMode:Mt&&V.mapping,envMapPMREM:rt,envMapMaxLod:rt?Ne.length-1:null,envMapSize:rt?Ne[0].width:null,aoMap:xn,lightMap:Zt,bumpMap:Gn,normalMap:Ft,displacementMap:Fi,emissiveMap:an,normalMapObjectSpace:Ft&&x.normalMapType===gm,normalMapTangentSpace:Ft&&x.normalMapType===vh,packedNormalMap:Ft&&x.normalMapType===vh&&tM(x.normalMap.format),metalnessMap:oi,roughnessMap:li,anisotropy:ci,anisotropyMap:$e,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:hi,diffuseRoughnessMap:ie,dispersion:Pt,retroreflection:It,iridescence:xe,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:Jt,sheenColorMap:fe,sheenRoughnessMap:Z,specularMap:J,specularColorMap:he,specularIntensityMap:P,transmission:ke,transmissionMap:j,thicknessMap:X,gradientMap:ue,opaque:x.transparent===!1&&x.blending===_a&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:ce,alphaHash:Le,combine:x.combine,mapUv:Ge&&f(x.map.channel),aoMapUv:xn&&f(x.aoMap.channel),lightMapUv:Zt&&f(x.lightMap.channel),bumpMapUv:Gn&&f(x.bumpMap.channel),normalMapUv:Ft&&f(x.normalMap.channel),displacementMapUv:Fi&&f(x.displacementMap.channel),emissiveMapUv:an&&f(x.emissiveMap.channel),metalnessMapUv:oi&&f(x.metalnessMap.channel),roughnessMapUv:li&&f(x.roughnessMap.channel),anisotropyMapUv:$e&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:he&&f(x.specularColorMap.channel),specularIntensityMapUv:P&&f(x.specularIntensityMap.channel),transmissionMapUv:j&&f(x.transmissionMap.channel),thicknessMapUv:X&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ft||ci),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(Ge||oe),fog:!!$,useFog:x.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Ft===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Pe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Ge&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===xt,decodeVideoTextureEmissive:an&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===xt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===jt,flipSided:x.side===_n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:et&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&x.extensions.multiDraw===!0||Wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)w.push(N),w.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(w,x),p(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=u[x.type],N;if(w){let I=Wi[w];N=Um.clone(I.uniforms)}else N=x.uniforms;return N}function T(x,w){let N=h.get(w);return N!==void 0?++N.usedTimes:(N=new Qb(n,w,x,s),l.push(N),h.set(w,N)),N}function M(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:R,programs:l,dispose:E}}function iM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function sM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function n0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function i0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,m,p){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},n[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=m,y.group=p),e++,y}function c(u,f,g,_,m,p,y){y.reversedDepth===!0&&(m=-m);let T=o(u,f,g,_,m,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function l(u,f,g,_,m,p){let y=o(u,f,g,_,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||sM),i.length>1&&i.sort(f||n0),s.length>1&&s.sort(f||n0)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function rM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new i0,n.set(i,[a])):s>=r.length?(a=new i0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function aM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Fe};break;case"SpotLight":t={position:new C,direction:new C,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function oM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var lM=0;function cM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hM(n){let e=new aM,t=oM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);let s=new C,r=new it,a=new it;function o(l){let h=0,d=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,T=0,M=0,R=0,E=0,x=0,w=0,N=0,I=0;l.sort(cM);for(let O=0,$=l.length;O<$;O++){let L=l[O],W=L.color,Y=L.intensity,V=L.distance,se=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ks?se=L.shadow.map.texture:se=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=W.r*Y,d+=W.g*Y,u+=W.b*Y;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],Y);I++}else if(L.isSunLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[g]=ne,i.sunShadowMap[g]=se;let Pe=te.getViewportCount();for(let Ye=0;Ye<Pe;Ye++)i.sunShadowMatrix[_+Ye]=te.getMatrix(Ye),i.sunShadowCascade[_+Ye]=te._cascadeData[Ye];_+=Pe,g++}i.sun[f]=q,f++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.directionalShadow[m]=ne,i.directionalShadowMap[m]=se,i.directionalShadowMatrix[m]=L.shadow.matrix,R++}i.directional[m]=q,m++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(W).multiplyScalar(Y),q.distance=V,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[y]=q;let te=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,te.updateMatrices(L),L.castShadow&&N++),i.spotLightMatrix[y]=te.matrix,L.castShadow){let ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.spotShadow[y]=ne,i.spotShadowMap[y]=se,x++}y++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy(W).multiplyScalar(Y),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=q,T++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let te=L.shadow,ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,ne.shadowCameraNear=te.camera.near,ne.shadowCameraFar=te.camera.far,i.pointShadow[p]=ne,i.pointShadowMap[p]=se,i.pointShadowMatrix[p]=L.shadow.matrix,E++}i.point[p]=q,p++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(Y),q.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[M]=q,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let F=i.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==y||F.rectAreaLength!==T||F.hemiLength!==M||F.numSunShadows!==g||F.numDirectionalShadows!==R||F.numPointShadows!==E||F.numSpotShadows!==x||F.numSpotMaps!==w||F.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=T,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-N,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=I,F.sunLength=f,F.directionalLength=m,F.pointLength=p,F.spotLength=y,F.rectAreaLength=T,F.hemiLength=M,F.numSunShadows=g,F.numDirectionalShadows=R,F.numPointShadows=E,F.numSpotShadows=x,F.numSpotMaps=w,F.numLightProbes=I,i.version=lM++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){let M=l[y];if(M.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),u++}else if(M.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function s0(n){let e=new hM(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function uM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new s0(n),e.set(s,[o])):r>=a.length?(o=new s0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var dM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,pM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],mM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],r0=new it,Do=new C,Ld=new C;function gM(n,e,t){let i=new Ls,s=new me,r=new me,a=new Lt,o=new yc,c=new _c,l={},h=t.maxTextureSize,d={[Bs]:_n,[_n]:Bs,[jt]:jt},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:dM,fragmentShader:fM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Oe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let p=this.type;this.render=function(E,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===qp&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let N=n.getRenderTarget(),I=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),O=n.state;O.setBlending(_r),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let $=p!==this.type;$&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(W=>W.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,W=E.length;L<W;L++){let Y=E[L],V=Y.shadow;if(V===void 0){Ue("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let se=V.getFrameExtents();s.multiply(se),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,V.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||$===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ya){if(Y.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Zn(s.x,s.y,{format:ks,type:Ei,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new us(s.x,s.y,pi),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=hs,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=dn,V.map.depthTexture.magFilter=dn}else Y.isPointLight?(V.map=new Fo(s.x),V.map.depthTexture=new ro(s.x,Ti)):(V.map=new Zn(s.x,s.y),V.map.depthTexture=new us(s.x,s.y,Ti)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=hs,this.type===yr?(V.map.depthTexture.compareFunction=q?xd:gd,V.map.depthTexture.minFilter=Fn,V.map.depthTexture.magFilter=Fn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=dn,V.map.depthTexture.magFilter=dn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let te=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,w);let ne=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let Pe=0;Pe<te;Pe++){let Ye=V.getCamera(Pe);if(Y.isPointLight){let K=V.camera,be=V.matrix,Ee=Y.distance||K.far;Ee!==K.far&&(K.far=Ee,K.updateProjectionMatrix()),Do.setFromMatrixPosition(Y.matrixWorld),K.position.copy(Do),Ld.copy(K.position),Ld.add(pM[Pe]),K.up.copy(mM[Pe]),K.lookAt(Ld),K.updateMatrixWorld(),be.makeTranslation(-Do.x,-Do.y,-Do.z),r0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(r0,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Pe),n.clear();else{Pe===0&&(n.setRenderTarget(V.map),n.clear());let K=V.getViewport(Pe);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(a)}i=V.getFrustum(Pe),M(x,w,Ye,Y,ne,this.type)}V.isPointLightShadow!==!0&&this.type===ya&&y(V,w),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(N,I,F)};function y(E,x){let w=e.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Zn(s.x,s.y,{format:ks,type:Ei}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,w,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,w,f,_,null)}function T(E,x,w,N){let I=null,F=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)I=F;else if(I=w.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=I.uuid,$=x.uuid,L=l[O];L===void 0&&(L={},l[O]=L);let W=L[$];W===void 0&&(W=I.clone(),L[$]=W,x.addEventListener("dispose",R)),I=W}if(I.visible=x.visible,I.wireframe=x.wireframe,N===ya?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:d[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let O=n.properties.get(I);O.light=w}return I}function M(E,x,w,N,I,F){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===ya)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let L=e.update(E),W=E.material;if(Array.isArray(W)){let Y=L.groups;for(let V=0,se=Y.length;V<se;V++){let q=Y[V],te=W[q.materialIndex];if(te&&te.visible){let ne=T(E,te,N,F);E.onBeforeShadow(n,E,x,w,L,ne,q),n.renderBufferDirect(w,null,L,ne,E,q),E.onAfterShadow(n,E,x,w,L,ne,q)}}}else if(W.visible){let Y=T(E,W,N,F);E.onBeforeShadow(n,E,x,w,L,Y,null),n.renderBufferDirect(w,null,L,Y,E,null),E.onAfterShadow(n,E,x,w,L,Y,null)}}let $=E.children;for(let L=0,W=$.length;L<W;L++)M($[L],x,w,N,I,F)}function R(E){E.target.removeEventListener("dispose",R);for(let w in l){let N=l[w],I=E.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function xM(n,e){function t(){let P=!1,j=new Lt,X=null,ue=new Lt(0,0,0,0);return{setMask:function(oe){X!==oe&&!P&&(n.colorMask(oe,oe,oe,oe),X=oe)},setLocked:function(oe){P=oe},setClear:function(oe,ce,Le,et,re){re===!0&&(oe*=et,ce*=et,Le*=et),j.set(oe,ce,Le,et),ue.equals(j)===!1&&(n.clearColor(oe,ce,Le,et),ue.copy(j))},reset:function(){P=!1,X=null,ue.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,X=null,ue=null,oe=null;return{setReversed:function(ce){if(j!==ce){let Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),j=ce;let et=oe;oe=null,this.setClear(et)}},getReversed:function(){return j},setTest:function(ce){ce?Me(n.DEPTH_TEST):Ke(n.DEPTH_TEST)},setMask:function(ce){X!==ce&&!P&&(n.depthMask(ce),X=ce)},setFunc:function(ce){if(j&&(ce=Em[ce]),ue!==ce){switch(ce){case Yl:n.depthFunc(n.NEVER);break;case Zl:n.depthFunc(n.ALWAYS);break;case Jl:n.depthFunc(n.LESS);break;case na:n.depthFunc(n.LEQUAL);break;case Kl:n.depthFunc(n.EQUAL);break;case jl:n.depthFunc(n.GEQUAL);break;case Ql:n.depthFunc(n.GREATER);break;case ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=ce}},setLocked:function(ce){P=ce},setClear:function(ce){oe!==ce&&(oe=ce,j&&(ce=1-ce),n.clearDepth(ce))},reset:function(){P=!1,X=null,ue=null,oe=null,j=!1}}}function s(){let P=!1,j=null,X=null,ue=null,oe=null,ce=null,Le=null,et=null,re=null;return{setTest:function(Ne){P||(Ne?Me(n.STENCIL_TEST):Ke(n.STENCIL_TEST))},setMask:function(Ne){j!==Ne&&!P&&(n.stencilMask(Ne),j=Ne)},setFunc:function(Ne,Qe,_e){(X!==Ne||ue!==Qe||oe!==_e)&&(n.stencilFunc(Ne,Qe,_e),X=Ne,ue=Qe,oe=_e)},setOp:function(Ne,Qe,_e){(ce!==Ne||Le!==Qe||et!==_e)&&(n.stencilOp(Ne,Qe,_e),ce=Ne,Le=Qe,et=_e)},setLocked:function(Ne){P=Ne},setClear:function(Ne){re!==Ne&&(n.clearStencil(Ne),re=Ne)},reset:function(){P=!1,j=null,X=null,ue=null,oe=null,ce=null,Le=null,et=null,re=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,m=!1,p=null,y=null,T=null,M=null,R=null,E=null,x=null,w=new Fe(0,0,0),N=0,I=!1,F=null,O=null,$=null,L=null,W=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,se=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=se>=1):q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=se>=2);let te=null,ne={},Pe=n.getParameter(n.SCISSOR_BOX),Ye=n.getParameter(n.VIEWPORT),K=new Lt().fromArray(Pe),be=new Lt().fromArray(Ye);function Ee(P,j,X,ue){let oe=new Uint8Array(4),ce=n.createTexture();n.bindTexture(P,ce),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<X;Le++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(j+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return ce}let Be={};Be[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Be[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Be[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(na),Gn(!1),Ft(Ju),Me(n.CULL_FACE),xn(_r);function Me(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Ke(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Wt(P,j){return u[P]!==j?(n.bindFramebuffer(P,j),u[P]=j,P===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=j),P===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=j),!0):!1}function Ge(P,j){let X=g,ue=!1;if(P){X=f.get(j),X===void 0&&(X=[],f.set(j,X));let oe=P.textures;if(X.length!==oe.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Le=oe.length;ce<Le;ce++)X[ce]=n.COLOR_ATTACHMENT0+ce;X.length=oe.length,ue=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ue=!0);ue&&n.drawBuffers(X)}function _t(P){return _!==P?(n.useProgram(P),_=P,!0):!1}let Mt={[vr]:n.FUNC_ADD,[Zp]:n.FUNC_SUBTRACT,[Jp]:n.FUNC_REVERSE_SUBTRACT};Mt[Kp]=n.MIN,Mt[jp]=n.MAX;let rt={[Qp]:n.ZERO,[em]:n.ONE,[tm]:n.SRC_COLOR,[ed]:n.SRC_ALPHA,[om]:n.SRC_ALPHA_SATURATE,[rm]:n.DST_COLOR,[im]:n.DST_ALPHA,[nm]:n.ONE_MINUS_SRC_COLOR,[td]:n.ONE_MINUS_SRC_ALPHA,[am]:n.ONE_MINUS_DST_COLOR,[sm]:n.ONE_MINUS_DST_ALPHA,[lm]:n.CONSTANT_COLOR,[cm]:n.ONE_MINUS_CONSTANT_COLOR,[hm]:n.CONSTANT_ALPHA,[um]:n.ONE_MINUS_CONSTANT_ALPHA};function xn(P,j,X,ue,oe,ce,Le,et,re,Ne){if(P===_r){m===!0&&(Ke(n.BLEND),m=!1);return}if(m===!1&&(Me(n.BLEND),m=!0),P!==Yp){if(P!==p||Ne!==I){if((y!==vr||R!==vr)&&(n.blendEquation(n.FUNC_ADD),y=vr,R=vr),Ne)switch(P){case _a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ku:n.blendFunc(n.ONE,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",P);break}else switch(P){case _a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ku:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ju:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qu:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P);break}T=null,M=null,E=null,x=null,w.set(0,0,0),N=0,p=P,I=Ne}return}oe=oe||j,ce=ce||X,Le=Le||ue,(j!==y||oe!==R)&&(n.blendEquationSeparate(Mt[j],Mt[oe]),y=j,R=oe),(X!==T||ue!==M||ce!==E||Le!==x)&&(n.blendFuncSeparate(rt[X],rt[ue],rt[ce],rt[Le]),T=X,M=ue,E=ce,x=Le),(et.equals(w)===!1||re!==N)&&(n.blendColor(et.r,et.g,et.b,re),w.copy(et),N=re),p=P,I=!1}function Zt(P,j){P.side===jt?Ke(n.CULL_FACE):Me(n.CULL_FACE);let X=P.side===_n;j&&(X=!X),Gn(X),P.blending===_a&&P.transparent===!1?xn(_r):xn(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ue=P.stencilWrite;o.setTest(ue),ue&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),an(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gn(P){F!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),F=P)}function Ft(P){P!==$p?(Me(n.CULL_FACE),P!==O&&(P===Ju?n.cullFace(n.BACK):P===Xp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ke(n.CULL_FACE),O=P}function Fi(P){P!==$&&(V&&n.lineWidth(P),$=P)}function an(P,j,X){P?(Me(n.POLYGON_OFFSET_FILL),(L!==j||W!==X)&&(L=j,W=X,a.getReversed()&&(j=-j,X=-X),n.polygonOffset(j,X))):Ke(n.POLYGON_OFFSET_FILL)}function oi(P){P?Me(n.SCISSOR_TEST):Ke(n.SCISSOR_TEST)}function li(P){P===void 0&&(P=n.TEXTURE0+Y-1),te!==P&&(n.activeTexture(P),te=P)}function ci(P,j,X){X===void 0&&(te===null?X=n.TEXTURE0+Y-1:X=te);let ue=ne[X];ue===void 0&&(ue={type:void 0,texture:void 0},ne[X]=ue),(ue.type!==P||ue.texture!==j)&&(te!==X&&(n.activeTexture(X),te=X),n.bindTexture(P,j||Be[P]),ue.type=P,ue.texture=j)}function U(){let P=ne[te];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function hi(){try{n.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Pt(){try{n.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function It(){try{n.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function xe(){try{n.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Jt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function $e(){try{n.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function A(){try{n.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function v(){try{n.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function G(){try{n.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function ie(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function ee(P,j){d[P]!==j&&(n.pixelStorei(P,j),d[P]=j)}function le(P){K.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function fe(P){be.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),be.copy(P))}function Z(P,j){let X=l.get(j);X===void 0&&(X=new WeakMap,l.set(j,X));let ue=X.get(P);ue===void 0&&(ue=n.getUniformBlockIndex(j,P.name),n.uniformBlockBinding(j,ue,ue),X.set(P,ue))}function J(P,j,X){let oe=l.get(j).get(P);c[oe]!==X&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,X),c[oe]=X)}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},te=null,ne={},u={},c={},f=new WeakMap,g=[],_=null,m=!1,p=null,y=null,T=null,M=null,R=null,E=null,x=null,w=new Fe(0,0,0),N=0,I=!1,F=null,O=null,$=null,L=null,W=null,K.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Ke,bindFramebuffer:Wt,drawBuffers:Ge,useProgram:_t,setBlending:xn,setMaterial:Zt,setFlipSided:Gn,setCullFace:Ft,setLineWidth:Fi,setPolygonOffset:an,setScissorTest:oi,activeTexture:li,bindTexture:ci,unbindTexture:U,compressedTexImage2D:hi,compressedTexImage3D:Pt,texImage2D:v,texImage3D:G,pixelStorei:ee,getParameter:ie,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:$e,texStorage3D:A,texSubImage2D:It,texSubImage3D:xe,compressedTexSubImage2D:Jt,compressedTexSubImage3D:ke,scissor:le,viewport:fe,reset:he}}function yM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,_=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,v){return m?new OffscreenCanvas(A,v):Ya("canvas")}function y(A,v,G){let ie=1,ee=$e(A);if((ee.width>G||ee.height>G)&&(ie=G/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let le=Math.floor(ie*ee.width),fe=Math.floor(ie*ee.height);u===void 0&&(u=p(le,fe));let Z=v?p(le,fe):u;return Z.width=le,Z.height=fe,Z.getContext("2d").drawImage(A,0,0,le,fe),Ue("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+fe+")."),Z}else return"data"in A&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function T(A){return A.generateMipmaps}function M(A){n.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,v,G,ie,ee,le=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8),G===n.UNSIGNED_SHORT&&fe&&(Z=fe.R16_EXT),G===n.SHORT&&fe&&(Z=fe.R16_SNORM_EXT)),v===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),v===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8),G===n.UNSIGNED_SHORT&&fe&&(Z=fe.RG16_EXT),G===n.SHORT&&fe&&(Z=fe.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&(G===n.UNSIGNED_SHORT&&fe&&(Z=fe.RGB16_EXT),G===n.SHORT&&fe&&(Z=fe.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),v===n.RGBA){let J=le?qa:lt.getTransfer(ee);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=J===xt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&fe&&(Z=fe.RGBA16_EXT),G===n.SHORT&&fe&&(Z=fe.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(A,v){let G;return A?v===null||v===Ti||v===Mr?G=n.DEPTH24_STENCIL8:v===pi?G=n.DEPTH32F_STENCIL8:v===ba&&(G=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ti||v===Mr?G=n.DEPTH_COMPONENT24:v===pi?G=n.DEPTH_COMPONENT32F:v===ba&&(G=n.DEPTH_COMPONENT16),G}function w(A,v){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==dn&&A.minFilter!==Fn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function N(A){let v=new WeakRef(A);i.get(A).__ref=v,g.add(v),_.register(A,v,v)}function I(A){let v=i.get(A).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function F(A){$(A.target)}function O(A){L(A.target)}function $(A){A.removeEventListener("dispose",F),I(A),Y(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function L(A){A.removeEventListener("dispose",O),I(A),se(A)}function W(){for(let A of g){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):$(v))}g.clear(),d.clear()}function Y(A){let v=i.get(A);if(v.__webglInit===void 0)return;let G=A.source,ie=f.get(G);if(ie){let ee=ie[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&V(A),Object.keys(ie).length===0&&f.delete(G)}i.remove(A)}function V(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let G=A.source,ie=f.get(G);delete ie[v.__cacheKey],a.memory.textures--}function se(A){let v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&$(G),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(v.__webglFramebuffer[ee]))for(let le=0;le<v.__webglFramebuffer[ee].length;le++)n.deleteFramebuffer(v.__webglFramebuffer[ee][le]);else n.deleteFramebuffer(v.__webglFramebuffer[ee]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ee])}else{if(Array.isArray(v.__webglFramebuffer))for(let ee=0;ee<v.__webglFramebuffer.length;ee++)n.deleteFramebuffer(v.__webglFramebuffer[ee]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ee=0;ee<v.__webglColorRenderbuffer.length;ee++)v.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ee]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ie=A.textures;for(let ee=0,le=ie.length;ee<le;ee++){let fe=i.get(ie[ee]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(A)}let q=0;function te(){q=0}function ne(){return q}function Pe(A){q=A}function Ye(){let A=q;return A>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function K(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function be(A,v){let G=i.get(A);if(A.isVideoTexture&&Jt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let ie=A.image;if(ie===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(G,A,v);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+v)}function Ee(A,v){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Zt(G,A,v);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+v)}function Be(A,v){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Zt(G,A,v);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+v)}function Me(A,v){let G=i.get(A);if(A.version>0&&G.__version!==A.version){Gn(G,A,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+v)}let Ke={[ia]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[tc]:n.MIRRORED_REPEAT},Wt={[dn]:n.NEAREST,[pm]:n.NEAREST_MIPMAP_NEAREST,[Eo]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Uc]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},Ge={[ym]:n.NEVER,[yd]:n.ALWAYS,[_m]:n.LESS,[gd]:n.LEQUAL,[vm]:n.EQUAL,[xd]:n.GEQUAL,[bm]:n.GREATER,[Mm]:n.NOTEQUAL};function _t(A,v){if(v.type===pi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Fn||v.magFilter===Uc||v.magFilter===Eo||v.magFilter===ps||v.minFilter===Fn||v.minFilter===Uc||v.minFilter===Eo||v.minFilter===ps)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Ke[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ke[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ke[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Wt[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Wt[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ge[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===dn||v.minFilter!==Eo&&v.minFilter!==ps||v.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Mt(A,v){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",F),N(v));let ie=v.source,ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));let le=K(v);if(le!==A.__cacheKey){ee[le]===void 0&&(ee[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[le].usedTimes++;let fe=ee[A.__cacheKey];fe!==void 0&&(ee[A.__cacheKey].usedTimes--,fe.usedTimes===0&&V(v)),A.__cacheKey=le,A.__webglTexture=ee[le].texture}return G}function rt(A,v,G){return Math.floor(Math.floor(A/G)/v)}function xn(A,v,G,ie){let le=A.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,G,ie,v.data);else{le.sort((P,j)=>P.start-j.start);let fe=0;for(let P=1;P<le.length;P++){let j=le[fe],X=le[P],ue=j.start+j.count,oe=rt(X.start,v.width,4),ce=rt(j.start,v.width,4);X.start<=ue+1&&oe===ce&&rt(X.start+X.count-1,v.width,4)===oe?j.count=Math.max(j.count,X.start+X.count-j.start):(++fe,le[fe]=X)}le.length=fe+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let P=0,j=le.length;P<j;P++){let X=le[P],ue=Math.floor(X.start/4),oe=Math.ceil(X.count/4),ce=ue%v.width,Le=Math.floor(ue/v.width),et=oe,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,ce,Le,et,re,G,ie,v.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function Zt(A,v,G){let ie=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ie=n.TEXTURE_3D);let ee=Mt(A,v),le=v.source;t.bindTexture(ie,A.__webglTexture,n.TEXTURE0+G);let fe=i.get(le);if(le.version!==fe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let re=lt.getPrimaries(lt.workingColorSpace),Ne=v.colorSpace===gs?null:lt.getPrimaries(v.colorSpace),Qe=v.colorSpace===gs||re===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let J=y(v.image,!1,s.maxTextureSize);J=ke(v,J);let he=r.convert(v.format,v.colorSpace),P=r.convert(v.type),j=E(v.internalFormat,he,P,v.normalized,v.colorSpace,v.isVideoTexture);_t(ie,v);let X,ue=v.mipmaps,oe=v.isVideoTexture!==!0,ce=fe.__version===void 0||ee===!0,Le=le.dataReady,et=w(v,J);if(v.isDepthTexture)j=x(v.format===ms,v.type),ce&&(oe?t.texStorage2D(n.TEXTURE_2D,1,j,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,j,J.width,J.height,0,he,P,null));else if(v.isDataTexture)if(ue.length>0){oe&&ce&&t.texStorage2D(n.TEXTURE_2D,et,j,ue[0].width,ue[0].height);for(let re=0,Ne=ue.length;re<Ne;re++)X=ue[re],oe?Le&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,X.width,X.height,he,P,X.data):t.texImage2D(n.TEXTURE_2D,re,j,X.width,X.height,0,he,P,X.data);v.generateMipmaps=!1}else oe?(ce&&t.texStorage2D(n.TEXTURE_2D,et,j,J.width,J.height),Le&&xn(v,J,he,P)):t.texImage2D(n.TEXTURE_2D,0,j,J.width,J.height,0,he,P,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){oe&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,j,ue[0].width,ue[0].height,J.depth);for(let re=0,Ne=ue.length;re<Ne;re++)if(X=ue[re],v.format!==Ai)if(he!==null)if(oe){if(Le)if(v.layerUpdates.size>0){let Qe=Td(X.width,X.height,v.format,v.type);for(let _e of v.layerUpdates){let vt=X.data.subarray(_e*Qe/X.data.BYTES_PER_ELEMENT,(_e+1)*Qe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,_e,X.width,X.height,1,he,vt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,J.depth,he,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,j,X.width,X.height,J.depth,0,X.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,X.width,X.height,J.depth,he,P,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,j,X.width,X.height,J.depth,0,he,P,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{oe&&ce&&t.texStorage2D(n.TEXTURE_2D,et,j,ue[0].width,ue[0].height);for(let re=0,Ne=ue.length;re<Ne;re++)X=ue[re],v.format!==Ai?he!==null?oe?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,X.width,X.height,he,X.data):t.compressedTexImage2D(n.TEXTURE_2D,re,j,X.width,X.height,0,X.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Le&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,X.width,X.height,he,P,X.data):t.texImage2D(n.TEXTURE_2D,re,j,X.width,X.height,0,he,P,X.data)}else if(v.isDataArrayTexture)if(oe){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,j,J.width,J.height,J.depth),Le)if(v.layerUpdates.size>0){let re=Td(J.width,J.height,v.format,v.type);for(let Ne of v.layerUpdates){let Qe=J.data.subarray(Ne*re/J.data.BYTES_PER_ELEMENT,(Ne+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,J.width,J.height,1,he,P,Qe)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,he,P,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,J.width,J.height,J.depth,0,he,P,J.data);else if(v.isData3DTexture)oe?(ce&&t.texStorage3D(n.TEXTURE_3D,et,j,J.width,J.height,J.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,he,P,J.data)):t.texImage3D(n.TEXTURE_3D,0,j,J.width,J.height,J.depth,0,he,P,J.data);else if(v.isFramebufferTexture){if(ce)if(oe)t.texStorage2D(n.TEXTURE_2D,et,j,J.width,J.height);else{let re=J.width,Ne=J.height;for(let Qe=0;Qe<et;Qe++)t.texImage2D(n.TEXTURE_2D,Qe,j,re,Ne,0,he,P,null),re>>=1,Ne>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let re=n.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),J.parentNode!==re){re.appendChild(J),d.add(v),re.onpaint=Ne=>{let Qe=Ne.changedElements;for(let _e of d)Qe.includes(_e.image)&&(_e.needsUpdate=!0)},re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let Qe=n.RGBA,_e=n.RGBA,vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Qe,_e,vt,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(oe&&ce){let re=$e(ue[0]);t.texStorage2D(n.TEXTURE_2D,et,j,re.width,re.height)}for(let re=0,Ne=ue.length;re<Ne;re++)X=ue[re],oe?Le&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,he,P,X):t.texImage2D(n.TEXTURE_2D,re,j,he,P,X);v.generateMipmaps=!1}else if(oe){if(ce){let re=$e(J);t.texStorage2D(n.TEXTURE_2D,et,j,re.width,re.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,P,J)}else t.texImage2D(n.TEXTURE_2D,0,j,he,P,J);T(v)&&v.mipmapsAutoUpdate===!0&&M(ie),fe.__version=le.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Gn(A,v,G){if(v.image.length!==6)return;let ie=Mt(A,v),ee=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+G);let le=i.get(ee);if(ee.version!==le.__version||ie===!0){t.activeTexture(n.TEXTURE0+G);let fe=lt.getPrimaries(lt.workingColorSpace),Z=v.colorSpace===gs?null:lt.getPrimaries(v.colorSpace),J=v.colorSpace===gs||fe===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let he=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,j=[];for(let _e=0;_e<6;_e++)!he&&!P?j[_e]=y(v.image[_e],!0,s.maxCubemapSize):j[_e]=P?v.image[_e].image:v.image[_e],j[_e]=ke(v,j[_e]);let X=j[0],ue=r.convert(v.format,v.colorSpace),oe=r.convert(v.type),ce=E(v.internalFormat,ue,oe,v.normalized,v.colorSpace),Le=v.isVideoTexture!==!0,et=le.__version===void 0||ie===!0,re=ee.dataReady,Ne=w(v,X);_t(n.TEXTURE_CUBE_MAP,v);let Qe;if(v.isDepthTexture){if(ce=x(v.format===ms,v.type),et)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,X.width,X.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,X.width,X.height,0,ue,oe,null)}else if(he){Le&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,ce,X.width,X.height);for(let _e=0;_e<6;_e++){Qe=j[_e].mipmaps;for(let vt=0;vt<Qe.length;vt++){let on=Qe[vt];v.format!==Ai?ue!==null?Le?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,vt,0,0,on.width,on.height,ue,on.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,vt,ce,on.width,on.height,0,on.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,vt,0,0,on.width,on.height,ue,oe,on.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,vt,ce,on.width,on.height,0,ue,oe,on.data)}}}else{if(Qe=v.mipmaps,Le&&et){Qe.length>0&&Ne++;let _e=$e(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(P){Le?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,j[_e].width,j[_e].height,ue,oe,j[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,j[_e].width,j[_e].height,0,ue,oe,j[_e].data);for(let vt=0;vt<Qe.length;vt++){let Ts=Qe[vt].image[_e].image;Le?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,vt+1,0,0,Ts.width,Ts.height,ue,oe,Ts.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,vt+1,ce,Ts.width,Ts.height,0,ue,oe,Ts.data)}}else{Le?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ue,oe,j[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,ue,oe,j[_e]);for(let vt=0;vt<Qe.length;vt++){let on=Qe[vt];Le?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,vt+1,0,0,ue,oe,on.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,vt+1,ce,ue,oe,on.image[_e])}}}T(v)&&v.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),le.__version=ee.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Ft(A,v,G,ie,ee,le){let fe=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),J=E(G.internalFormat,fe,Z,G.normalized,G.colorSpace),he=i.get(v),P=i.get(G);if(P.__renderTarget=v,!he.__hasExternalTextures){let j=Math.max(1,v.width>>le),X=Math.max(1,v.height>>le);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,J,j,X,v.depth,0,fe,Z,null):t.texImage2D(ee,le,J,j,X,0,fe,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),xe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,P.__webglTexture,0,It(v)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,P.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fi(A,v,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let ie=v.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,le=x(v.stencilBuffer,ee),fe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(v),le,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(v),le,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,le,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,A)}else{let ie=v.textures;for(let ee=0;ee<ie.length;ee++){let le=ie[ee],fe=r.convert(le.format,le.colorSpace),Z=r.convert(le.type),J=E(le.internalFormat,fe,Z,le.normalized,le.colorSpace);xe(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(v),J,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(v),J,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,J,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function an(A,v,G){let ie=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(v.depthTexture);ee.__renderTarget=v;let le=ie?v.depthTexture.image[0]:v.depthTexture.image;(!ee.__webglTexture||le.width!==v.width||le.height!==v.height)&&(le.width=v.width,le.height=v.height,v.depthTexture.needsUpdate=!0),ie?Me(v.depthTexture,0):be(v.depthTexture,0);let fe=ee.__webglTexture,Z=It(v),J=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,he=v.depthTexture.format===ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===hs)xe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,J,fe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,he,J,fe,0);else if(v.depthTexture.format===ms)xe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,J,fe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,he,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oi(A){let v=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let ie=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ie){let ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=ie}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let ie=0;ie<6;ie++)an(v.__webglFramebuffer[ie],A,ie);else A.texture.mipmaps.length>0?an(v.__webglFramebuffer[0],A,0):an(v.__webglFramebuffer,A,0);else if(G){v.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ie]),v.__webglDepthbuffer[ie]===void 0)v.__webglDepthbuffer[ie]=n.createRenderbuffer(),Fi(v.__webglDepthbuffer[ie],A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,le)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Fi(v.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function li(A,v,G){let ie=i.get(A);v!==void 0&&Ft(ie.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&oi(A)}function ci(A){let v=A.texture,G=i.get(A),ie=i.get(v);A.addEventListener("dispose",O),N(A);let ee=A.textures,le=A.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=v.version,a.memory.textures++),le){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)G.__webglFramebuffer[Z][J]=n.createFramebuffer()}else G.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)G.__webglFramebuffer[Z]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(fe)for(let Z=0,J=ee.length;Z<J;Z++){let he=i.get(ee[Z]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&xe(A)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){let J=ee[Z];G.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let he=r.convert(J.format,J.colorSpace),P=r.convert(J.type),j=E(J.internalFormat,he,P,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),X=It(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,j,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Fi(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),_t(n.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Ft(G.__webglFramebuffer[Z][J],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Ft(G.__webglFramebuffer[Z],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(v)?M(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Z=0,J=ee.length;Z<J;Z++){let he=ee[Z],P=i.get(he),j=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,P.__webglTexture),_t(j,he),Ft(G.__webglFramebuffer,A,he,n.COLOR_ATTACHMENT0+Z,j,0),T(he)&&M(j)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ie.__webglTexture),_t(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Ft(G.__webglFramebuffer[J],A,v,n.COLOR_ATTACHMENT0,Z,J);else Ft(G.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,Z,0);T(v)?M(Z):v.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&oi(A)}function U(A){let v=A.textures;for(let G=0,ie=v.length;G<ie;G++){let ee=v[G];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let le=R(A),fe=i.get(ee).__webglTexture;t.bindTexture(le,fe),M(le),t.unbindTexture()}}}let hi=[];function Pt(A){if(A.samples>0){if(xe(A)===!1){let v=A.textures,G=A.width,ie=A.height,ee=n.COLOR_BUFFER_BIT,le=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(A),Z=v.length>1;if(Z)for(let he=0;he<v.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let he=0;he<v.length;he++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let P=i.get(v[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,G,ie,0,0,G,ie,ee,n.NEAREST),c===!0&&(hi.length=0,hi.push(n.COLOR_ATTACHMENT0+he),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&hi.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,hi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let he=0;he<v.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let P=i.get(v[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function It(A){return Math.min(s.maxSamples,A.samples)}function xe(A){let v=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Jt(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function ke(A,v){let G=A.colorSpace,ie=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Xa&&G!==gs&&(lt.getTransfer(G)===xt?(ie!==Ai||ee!==zn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",G)),v}function $e(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Ye,this.resetTextureUnits=te,this.getTextureUnits=ne,this.setTextureUnits=Pe,this.setTexture2D=be,this.setTexture2DArray=Ee,this.setTexture3D=Be,this.setTextureCube=Me,this.rebindTextures=li,this.setupRenderTarget=ci,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=oi,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=xe,this.dispose=W}function _M(n,e){function t(i,s=gs){let r,a=lt.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===Bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hd)return n.BYTE;if(i===ud)return n.SHORT;if(i===ba)return n.UNSIGNED_SHORT;if(i===Oc)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Ei)return n.HALF_FLOAT;if(i===pd)return n.ALPHA;if(i===md)return n.RGB;if(i===Ai)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===Gc)return n.RED;if(i===zc)return n.RED_INTEGER;if(i===ks)return n.RG;if(i===Hc)return n.RG_INTEGER;if(i===Vc)return n.RGBA_INTEGER;if(i===Ao||i===Ro||i===Co||i===Po)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wc||i===$c||i===Xc||i===qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yc||i===Zc||i===Jc||i===Kc||i===jc||i===Io||i===Qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yc||i===Zc)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Kc)return r.COMPRESSED_R11_EAC;if(i===jc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Io)return r.COMPRESSED_RG11_EAC;if(i===Qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===dh||i===fh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===th)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ih)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ah)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ch)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ph||i===mh||i===gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ph)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xh||i===yh||i===Lo||i===_h)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bM=`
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

}`,kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new fi({vertexShader:vM,fragmentShader:bM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gd=class extends Bi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding!="undefined",m=new kd,p={},y=t.getContextAttributes(),T=null,M=null,R=[],E=[],x=new me,w=null,N=null,I=new Nn;I.viewport=new Lt;let F=new Nn;F.viewport=new Lt;let O=[I,F],$=new Ic,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let be=R[K];return be===void 0&&(be=new la,R[K]=be),be.getTargetRaySpace()},this.getControllerGrip=function(K){let be=R[K];return be===void 0&&(be=new la,R[K]=be),be.getGripSpace()},this.getHand=function(K){let be=R[K];return be===void 0&&(be=new la,R[K]=be),be.getHandSpace()};function Y(K){let be=E.indexOf(K.inputSource);if(be===-1)return;let Ee=R[be];Ee!==void 0&&(Ee.update(K.inputSource,K.frame,l||a),Ee.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",se);for(let K=0;K<R.length;K++){let be=E[K];be!==null&&(E[K]=null,R[K].disconnect(be))}L=null,W=null,m.reset();for(let K in p)delete p[K];if(e.setRenderTarget(T),f=null,u=null,d=null,s=null,M=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),N!==null){let K=N.camera;K.fov=N.fov,K.zoom=N.zoom,K.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Be=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=y.stencil?ms:hs,Be=y.stencil?Mr:Ti);let Ke={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Zn(u.textureWidth,u.textureHeight,{format:Ai,type:zn,depthTexture:new us(u.textureWidth,u.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Zn(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(K){for(let be=0;be<K.removed.length;be++){let Ee=K.removed[be],Be=E.indexOf(Ee);Be>=0&&(E[Be]=null,R[Be].disconnect(Ee))}for(let be=0;be<K.added.length;be++){let Ee=K.added[be],Be=E.indexOf(Ee);if(Be===-1){for(let Ke=0;Ke<R.length;Ke++)if(Ke>=E.length){E.push(Ee),Be=Ke;break}else if(E[Ke]===null){E[Ke]=Ee,Be=Ke;break}if(Be===-1)break}let Me=R[Be];Me&&Me.connect(Ee)}}function q(K,be){be===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(be.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let be=K.near,Ee=K.far;m.texture!==null&&(m.depthNear>0&&(be=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),$.near=F.near=I.near=be,$.far=F.far=I.far=Ee,(L!==$.near||W!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),L=$.near,W=$.far),$.layers.mask=K.layers.mask|6,I.layers.mask=$.layers.mask&-5,F.layers.mask=$.layers.mask&-3;let Be=K.parent,Me=$.cameras;q($,Be);for(let Ke=0;Ke<Me.length;Ke++)q(Me[Ke],Be);$.projectionMatrix.copy(I.projectionMatrix),$.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&K.isPerspectiveCamera&&(N={camera:K,fov:K.fov,zoom:K.zoom}),te(K,$,Be)};function te(K,be,Ee){Ee===null?K.matrix.copy(be.matrixWorld):(K.matrix.copy(Ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(be.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(be.projectionMatrix),K.projectionMatrixInverse.copy(be.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ic*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh($)},this.getCameraTexture=function(K){return p[K]};let ne=null;function Pe(K,be){if(h=be.getViewerPose(l||a),g=be,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Be=!1;Ee.length!==$.cameras.length&&($.cameras.length=0,Be=!0);for(let Ge=0;Ge<Ee.length;Ge++){let _t=Ee[Ge],Mt=null;if(f!==null)Mt=f.getViewport(_t);else{let xn=d.getViewSubImage(u,_t);Mt=xn.viewport,Ge===0&&(e.setRenderTargetTextures(M,xn.colorTexture,xn.depthStencilTexture),e.setRenderTarget(M))}let rt=O[Ge];rt===void 0&&(rt=new Nn,rt.layers.enable(Ge),rt.viewport=new Lt,O[Ge]=rt),rt.matrix.fromArray(_t.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(_t.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Ge===0&&($.matrix.copy(rt.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Be===!0&&$.cameras.push(rt)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Ge=d.getDepthInformation(Ee[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,s.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Ge=0;Ge<Ee.length;Ge++){let _t=Ee[Ge].camera;if(_t){let Mt=p[_t];Mt||(Mt=new ao,p[_t]=Mt);let rt=d.getCameraImage(_t);Mt.sourceTexture=rt}}}}for(let Ee=0;Ee<R.length;Ee++){let Be=E[Ee],Me=R[Ee];Be!==null&&Me!==void 0&&Me.update(Be,be,l||a)}ne&&ne(K,be),be.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:be}),g=null}let Ye=new a0;Ye.setAnimationLoop(Pe),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}},MM=new it,g0=new We;g0.set(-1,0,0,0,1,0,0,0,1);function SM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Md(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,T,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===_n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===_n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),T=y.envMap,M=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(MM.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(g0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wM(n,e,t,i){let s={},r={};function a(y,T){let M=T.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,T){let M=s[y.id];M===void 0&&(g(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let R=T.program;i.updateUBOMapping(y,R);let E=e.render.frame;r[y.id]!==E&&(l(y),r[y.id]=E)}function c(y){let T=n.createBuffer(),M=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(y){let T=s[y.id],M=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,x=M.length;E<x;E++){let w=M[E];if(Array.isArray(w))for(let N=0,I=w.length;N<I;N++)h(w[N],E,N,R);else h(w,E,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,T,M,R){if(u(y,T,M,R)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let N=0;N<x.length;N++){let I=x[N],F=_(I,!0);d(I,y.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function d(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function u(y,T,M,R){let E=y.value,x=T+"_"+M;if(Array.isArray(E)){R[x]===void 0&&(R[x]=[]);let w=R[x],N=!1;for(let I=0;I<E.length;I++)f(E[I],w,I)===!0&&(N=!0);return N}return f(E,R,x)}function f(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let R=T[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(y){let T=y.uniforms,M=0,R=16;for(let x=0,w=T.length;x<w;x++){let N=Array.isArray(T[x])?T[x]:[T[x]];for(let I=0,F=N.length;I<F;I++){let O=N[I],$=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(T[x])||Array.isArray(O.value),W=M;for(let V=0,se=$.length;V<se;V++){let q=$[V],te=_(q,L),ne=M%R,Pe=ne%te.boundary,Ye=ne+Pe;M+=Pe,Ye!==0&&R-Ye<te.storage&&(M+=R-Ye),V===0&&(W=M),M+=te.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((M-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let E=M%R;return E>0&&(M+=R-E),y.__size=M,y.__cache={},this}function _(y,T){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let T=y.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var TM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function EM(){return Vi===null&&(Vi=new no(TM,16,16,ks,Ei),Vi.name="DFG_LUT",Vi.minFilter=Fn,Vi.magFilter=Fn,Vi.wrapS=Oi,Vi.wrapT=Oi,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Th=class{constructor(e={}){let{canvas:t=Sm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=zn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([Vc,Hc,zc]),p=new Set([zn,Ti,ba,Mr,Bc,kc]),y=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,E=null,x=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,O=null,$=null,L=null,W=null;this._outputColorSpace=hn;let Y=0,V=0,se=null,q=-1,te=null,ne=new Lt,Pe=new Lt,Ye=null,K=new Fe(0),be=0,Ee=t.width,Be=t.height,Me=1,Ke=null,Wt=null,Ge=new Lt(0,0,Ee,Be),_t=new Lt(0,0,Ee,Be),Mt=!1,rt=new Ls,xn=new oc,Zt=!1,Gn=!1,Ft=new it,Fi=new C,an=new Lt,oi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},li=!1;function ci(){return se===null?Me:1}let U=i;function hi(S,D){return t.getContext(S,D)}let Pt,It,xe,Jt,ke,$e,A,v,G,ie,ee,le,fe,Z,J,he,P,j,X,ue,oe,ce,Le;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),U===null){let D="webgl2";if(U=hi(D,S),U===null)throw hi(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(S){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ze("WebGLRenderer: "+S.message),S}function et(){Pt=new Ov(U),Pt.init(),oe=new _M(U,Pt),It=new Ev(U,Pt,e,oe),xe=new xM(U,Pt),It.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),$=U.createFramebuffer(),L=U.createFramebuffer(),W=U.createFramebuffer(),Jt=new Gv(U),ke=new iM,$e=new yM(U,Pt,xe,ke,It,oe,Jt),A=new Uv(I),v=new Hx(U),ce=new wv(U,v),G=new Bv(U,v,Jt,ce),ie=new Hv(U,G,v,ce,Jt),j=new zv(U,It,$e),J=new Av(ke),ee=new nM(I,A,Pt,It,ce,J),le=new SM(I,ke),fe=new rM,Z=new uM(Pt),P=new Sv(I,A,xe,ie,g,c),he=new gM(I,ie,It),Le=new wM(U,Jt,It,xe),X=new Tv(U,Pt,Jt),ue=new kv(U,Pt,Jt),Jt.programs=ee.programs,I.capabilities=It,I.extensions=Pt,I.properties=ke,I.renderLists=fe,I.shadowMap=he,I.state=xe,I.info=Jt}_!==zn&&(N=new Wv(_,t.width,t.height,o,s,r));let re=new Gd(I,U);this.xr=re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Pt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Pt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(S){S!==void 0&&(Me=S,this.setSize(Ee,Be,!1))},this.getSize=function(S){return S.set(Ee,Be)},this.setSize=function(S,D,H=!0){if(re.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=S,Be=D,t.width=Math.floor(S*Me),t.height=Math.floor(D*Me),H===!0&&(t.style.width=S+"px",t.style.height=D+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Ee*Me,Be*Me).floor()},this.setDrawingBufferSize=function(S,D,H){Ee=S,Be=D,Me=H,t.width=Math.floor(S*H),t.height=Math.floor(D*H),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(_===zn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ne)},this.getViewport=function(S){return S.copy(Ge)},this.setViewport=function(S,D,H,k){S.isVector4?Ge.set(S.x,S.y,S.z,S.w):Ge.set(S,D,H,k),xe.viewport(ne.copy(Ge).multiplyScalar(ci()).round())},this.getScissor=function(S){return S.copy(_t)},this.setScissor=function(S,D,H,k){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,D,H,k),xe.scissor(Pe.copy(_t).multiplyScalar(ci()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(S){xe.setScissorTest(Mt=S)},this.setOpaqueSort=function(S){Ke=S},this.setTransparentSort=function(S){Wt=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,H=!0){let k=0;if(S){let z=!1;if(se!==null){let pe=se.texture.format;z=m.has(pe)}if(z){let pe=se.texture.type,Te=p.has(pe),de=P.getClearColor(),Se=P.getClearAlpha(),Ie=de.r,Ze=de.g,at=de.b;Te?(y[0]=Ie,y[1]=Ze,y[2]=at,y[3]=Se,U.clearBufferuiv(U.COLOR,0,y)):(T[0]=Ie,T[1]=Ze,T[2]=at,T[3]=Se,U.clearBufferiv(U.COLOR,0,T))}else k|=U.COLOR_BUFFER_BIT}D&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),P.dispose(),fe.dispose(),Z.dispose(),$e.dispose(),ke.dispose(),A.dispose(),ie.dispose(),G.dispose(),ce.dispose(),Le.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",Xf),re.removeEventListener("sessionend",qf),rr.stop()};function Ne(S){S.preventDefault(),Za("WebGLRenderer: Context Lost."),F=!0}function Qe(){Za("WebGLRenderer: Context Restored."),F=!1;let S=Jt.autoReset,D=he.enabled,H=he.autoUpdate,k=he.needsUpdate,z=he.type;et(),Jt.autoReset=S,he.enabled=D,he.autoUpdate=H,he.needsUpdate=k,he.type=z}function _e(S){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function vt(S){let D=S.target;D.removeEventListener("dispose",vt),on(D)}function on(S){Ts(S),ke.remove(S)}function Ts(S){let D=ke.get(S).programs;D!==void 0&&(D.forEach(function(H){ee.releaseProgram(H)}),S.isShaderMaterial&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,H,k,z,pe){D===null&&(D=oi);let Te=z.isMesh&&z.matrixWorld.determinantAffine()<0,de=Tg(S,D,H,k,z);xe.setMaterial(k,Te);let Se=H.index,Ie=1;if(k.wireframe===!0){if(Se=G.getWireframeAttribute(H),Se===void 0)return;Ie=2}let Ze=H.drawRange,at=H.attributes.position,Ae=Ze.start*Ie,ot=(Ze.start+Ze.count)*Ie;pe!==null&&(Ae=Math.max(Ae,pe.start*Ie),ot=Math.min(ot,(pe.start+pe.count)*Ie)),Se!==null?(Ae=Math.max(Ae,0),ot=Math.min(ot,Se.count)):at!=null&&(Ae=Math.max(Ae,0),ot=Math.min(ot,at.count));let $t=ot-Ae;if($t<0||$t===1/0)return;ce.setup(z,k,de,H,Se);let Tt,St=X;if(Se!==null&&(Tt=v.get(Se),St=ue,St.setIndex(Tt)),z.isMesh)k.wireframe===!0?(xe.setLineWidth(k.wireframeLinewidth*ci()),St.setMode(U.LINES)):St.setMode(U.TRIANGLES);else if(z.isLine){let bn=k.linewidth;bn===void 0&&(bn=1),xe.setLineWidth(bn*ci()),z.isLineSegments?St.setMode(U.LINES):z.isLineLoop?St.setMode(U.LINE_LOOP):St.setMode(U.LINE_STRIP)}else z.isPoints?St.setMode(U.POINTS):z.isSprite&&St.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))St.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let bn=z._multiDrawStarts,Re=z._multiDrawCounts,Ln=z._multiDrawCount,pt=Se?v.get(Se).bytesPerElement:1,ar=ke.get(k).currentProgram.getUniforms();for(let Mn=0;Mn<Ln;Mn++)ar.setValue(U,"_gl_DrawID",Mn),St.render(bn[Mn]/pt,Re[Mn])}else if(z.isInstancedMesh)St.renderInstances(Ae,$t,z.count);else if(H.isInstancedBufferGeometry){let bn=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Re=Math.min(H.instanceCount,bn);St.renderInstances(Ae,$t,Re)}else St.render(Ae,$t)};function $f(S,D,H,k){O!==null&&S.isNodeMaterial&&O.setObject(k,S),Zt===!0&&J.setState(S,H,!1),S.transparent===!0&&S.side===jt&&S.forceSinglePass===!1?(S.side=_n,S.needsUpdate=!0,Pa(S,D,k),S.side=Bs,S.needsUpdate=!0,Pa(S,D,k),S.side=jt):Pa(S,D,k)}this.compile=function(S,D,H=null){H===null&&(H=S),O!==null&&O.renderStart(S,D,H),E=Z.get(H),E.init(D),w.push(E),H.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),S!==H&&S.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),Gn=this.localClippingEnabled,Zt=J.init(this.clippingPlanes,Gn),Zt===!0&&J.setGlobalState(this.clippingPlanes,D),O!==null&&he.render(E.state.shadowsArray,H,D);let k=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let Te=0;Te<pe.length;Te++){let de=pe[Te];$f(de,H,D,z),k.add(de)}else $f(pe,H,D,z),k.add(pe)}),E=w.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(S,D,H=null){let k=this.compile(S,D,H);return new Promise(z=>{function pe(){if(k.forEach(function(Te){let Se=ke.get(Te).currentProgram;(Se===void 0||Se.isReady())&&k.delete(Te)}),k.size===0){z(S);return}setTimeout(pe,10)}Pt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let cu=null;function Sg(S){cu&&cu(S)}function Xf(){rr.stop()}function qf(){rr.start()}let rr=new a0;rr.setAnimationLoop(Sg),typeof self!="undefined"&&rr.setContext(self),this.setAnimationLoop=function(S){cu=S,re.setAnimationLoop(S),S===null?rr.stop():rr.start()},re.addEventListener("sessionstart",Xf),re.addEventListener("sessionend",qf),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(S,D);let H=re.enabled===!0&&re.isPresenting===!0,k=N!==null&&(se===null||H)&&N.begin(I,se);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(D),D=re.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,D,se),E=Z.get(S,w.length),E.init(D),E.state.textureUnits=$e.getTextureUnits(),w.push(E),Ft.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?xn.setFromArrayCamera(D):rt.setFromProjectionMatrix(Ft,di,D.reversedDepth),Gn=this.localClippingEnabled,Zt=J.init(this.clippingPlanes,Gn),R=fe.get(S,x.length),R.init(),x.push(R),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Te=I.xr.getDepthSensingMesh();Te!==null&&hu(Te,D,-1/0,I.sortObjects)}hu(S,D,0,I.sortObjects),R.finish(),O!==null&&O.updateLights(E.state.lightsArray),I.sortObjects===!0&&R.sort(Ke,Wt),li=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,li&&P.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&J.beginShadows();let z=E.state.shadowsArray;if(he.render(z,S,D),Zt===!0&&J.endShadows(),(k&&N.hasRenderPass())===!1){let Te=R.opaque,de=R.transmissive;if(E.setupLights(),D.isArrayCamera){let Se=D.cameras;if(de.length>0)for(let Ie=0,Ze=Se.length;Ie<Ze;Ie++){let at=Se[Ie];Zf(Te,de,S,at)}li&&P.render(S);for(let Ie=0,Ze=Se.length;Ie<Ze;Ie++){let at=Se[Ie];Yf(R,S,at,at.viewport)}}else de.length>0&&Zf(Te,de,S,D),li&&P.render(S),Yf(R,S,D)}se!==null&&V===0&&($e.updateMultisampleRenderTarget(se),$e.updateRenderTargetMipmap(se)),k&&N.end(I),S.isScene===!0&&S.onAfterRender(I,S,D),ce.resetDefaultState(),q=-1,te=null,w.pop(),w.length>0?(E=w[w.length-1],$e.setTextureUnits(E.state.textureUnits),Zt===!0&&J.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,O!==null&&O.renderEnd()};function hu(S,D,H,k){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Te=D.isArrayCamera?xn:rt;if(!S.frustumCulled||S.intersectsFrustum(Te)){k&&an.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ft);let de=ie.update(S),Se=S.material;Se.visible&&R.push(S,de,Se,H,an.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Te=D.isArrayCamera?xn:rt;if(!S.frustumCulled||S.intersectsFrustum(Te)){let de=ie.update(S),Se=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),an.copy(S.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),an.copy(de.boundingSphere.center)),an.applyMatrix4(S.matrixWorld).applyMatrix4(Ft)),Array.isArray(Se)){let Ie=de.groups;for(let Ze=0,at=Ie.length;Ze<at;Ze++){let Ae=Ie[Ze],ot=Se[Ae.materialIndex];ot&&ot.visible&&R.push(S,de,ot,H,an.z,Ae,D)}}else Se.visible&&R.push(S,de,Se,H,an.z,null,D)}}}let pe=S.children;for(let Te=0,de=pe.length;Te<de;Te++)hu(pe[Te],D,H,k)}function Yf(S,D,H,k){let{opaque:z,transmissive:pe,transparent:Te}=S;E.setupLightsView(H),Zt===!0&&J.setGlobalState(I.clippingPlanes,H),k&&xe.viewport(ne.copy(k)),z.length>0&&pl(z,D,H),pe.length>0&&pl(pe,D,H),Te.length>0&&pl(Te,D,H),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Zf(S,D,H,k){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let Ae=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new Zn(1,1,{generateMipmaps:!0,type:Ae?Ei:zn,minFilter:ps,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let pe=E.state.transmissionRenderTarget[k.id],Te=k.viewport||ne;pe.setSize(Te.z*I.transmissionResolutionScale,Te.w*I.transmissionResolutionScale);let de=I.getRenderTarget(),Se=I.getActiveCubeFace(),Ie=I.getActiveMipmapLevel();I.setRenderTarget(pe),I.getClearColor(K),be=I.getClearAlpha(),be<1&&I.setClearColor(16777215,.5),I.clear(),li&&P.render(H);let Ze=I.toneMapping;I.toneMapping=Hi;let at=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),Zt===!0&&J.setGlobalState(I.clippingPlanes,k),pl(S,H,k),$e.updateMultisampleRenderTarget(pe),$e.updateRenderTargetMipmap(pe),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let ot=0,$t=D.length;ot<$t;ot++){let Tt=D[ot],{object:St,geometry:bn,material:Re,group:Ln}=Tt;if(Re.side===jt&&St.layers.test(k.layers)){let pt=Re.side;Re.side=_n,Re.needsUpdate=!0,Jf(St,H,k,bn,Re,Ln),Re.side=pt,Re.needsUpdate=!0,Ae=!0}}Ae===!0&&($e.updateMultisampleRenderTarget(pe),$e.updateRenderTargetMipmap(pe))}I.setRenderTarget(de,Se,Ie),I.setClearColor(K,be),at!==void 0&&(k.viewport=at),I.toneMapping=Ze}function pl(S,D,H){let k=D.isScene===!0?D.overrideMaterial:null;for(let z=0,pe=S.length;z<pe;z++){let Te=S[z],{object:de,geometry:Se,group:Ie}=Te,Ze=Te.material;Ze.allowOverride===!0&&k!==null&&(Ze=k),de.layers.test(H.layers)&&Jf(de,D,H,Se,Ze,Ie)}}function Jf(S,D,H,k,z,pe){O!==null&&z.isNodeMaterial&&O.setObject(S,z),S.onBeforeRender(I,D,H,k,z,pe),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(I,D,H,k,S,pe),z.transparent===!0&&z.side===jt&&z.forceSinglePass===!1?(z.side=_n,z.needsUpdate=!0,I.renderBufferDirect(H,D,k,z,S,pe),z.side=Bs,z.needsUpdate=!0,I.renderBufferDirect(H,D,k,z,S,pe),z.side=jt):I.renderBufferDirect(H,D,k,z,S,pe),S.onAfterRender(I,D,H,k,z,pe)}function Kf(S){let D=0;for(let H of S)H.texture!==null&&D++;return D}function Pa(S,D,H){D.isScene!==!0&&(D=oi);let k=ke.get(S),z=E.state.lights,pe=E.state.shadowsArray,Te=z.state.version,de=ee.getParameters(S,z.state,pe,D,H,E.state.lightProbeGridArray),Se=ee.getProgramCacheKey(de),Ie=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let Ze=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=A.get(S.envMap||k.environment,Ze),k.envMapRotation=k.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Ie===void 0&&(S.addEventListener("dispose",vt),Ie=new Map,k.programs=Ie,k.programVariants=new Map);let at=Ie.get(Se);if(at!==void 0){if(k.currentProgram===at&&k.lightsStateVersion===Te)return Qf(S,de),at}else de.uniforms=ee.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,H,de),S.onBeforeCompile(de,I),at=ee.acquireProgram(de,Se),Ie.set(Se,at),k.uniforms=de.uniforms;let Ae=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ae.clippingPlanes=J.uniform),Qf(S,de),k.needsLights=Ag(S),k.lightsStateVersion=Te,k.needsLights&&(Ae.ambientLightColor.value=z.state.ambient,Ae.lightProbe.value=z.state.probe,Ae.sunLights.value=z.state.sun,Ae.sunLightShadows.value=z.state.sunShadow,Ae.directionalLights.value=z.state.directional,Ae.directionalLightShadows.value=z.state.directionalShadow,Ae.spotLights.value=z.state.spot,Ae.spotLightShadows.value=z.state.spotShadow,Ae.rectAreaLights.value=z.state.rectArea,Ae.ltc_1.value=z.state.rectAreaLTC1,Ae.ltc_2.value=z.state.rectAreaLTC2,Ae.pointLights.value=z.state.point,Ae.pointLightShadows.value=z.state.pointShadow,Ae.hemisphereLights.value=z.state.hemi,Ae.sunShadowMatrix.value=z.state.sunShadowMatrix,Ae.sunShadowCascade.value=z.state.sunShadowCascade,Ae.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ae.spotLightMatrix.value=z.state.spotLightMatrix,Ae.spotLightMap.value=z.state.spotLightMap,Ae.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=Kf(E.state.lightProbeGridArray),k.currentProgram=at,k.uniformsList=null,at}function wg(S,D,H,k,z){let pe=ke.get(S),Te=pe.currentProgram.id+","+k+","+z,de=pe.programVariants.get(Te);return de===void 0?(de=Pa(S,D,H),pe.programVariants.set(Te,de)):(pe.currentProgram=de,pe.uniformsList=null,pe.outputColorSpace=k,pe.toneMapping=z),de}function jf(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=Ma.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Qf(S,D){let H=ke.get(S);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Tg(S,D,H,k,z){D.isScene!==!0&&(D=oi),$e.resetTextureUnits();let pe=D.fog,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,de=se===null?I.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:lt.workingColorSpace,Se=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ie=A.get(k.envMap||Te,Se),Ze=k.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,at=!!H.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ae=!!H.morphAttributes.position,ot=!!H.morphAttributes.normal,$t=!!H.morphAttributes.color,Tt=Hi;k.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Tt=I.toneMapping);let St=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,bn=St!==void 0?St.length:0,Re=ke.get(k),Ln=E.state.lights;if(Zt===!0&&(Gn===!0||S!==te)){let Ut=S===te&&k.id===q;J.setState(k,S,Ut)}let pt=!1,ar=!1;k.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Ln.state.version||z.isBatchedMesh&&Re.batching===!1||!z.isBatchedMesh&&Re.batching===!0||z.isBatchedMesh&&Re.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Re.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Re.instancing===!1||!z.isInstancedMesh&&Re.instancing===!0||z.isSkinnedMesh&&Re.skinning===!1||!z.isSkinnedMesh&&Re.skinning===!0||z.isInstancedMesh&&Re.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Re.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Re.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Re.instancingMorph===!1&&z.morphTexture!==null||Re.envMap!==Ie||k.fog===!0&&Re.fog!==pe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==J.numPlanes||Re.numIntersection!==J.numIntersection)||Re.vertexAlphas!==Ze||Re.vertexTangents!==at||Re.morphTargets!==Ae||Re.morphNormals!==ot||Re.morphColors!==$t||Re.morphTargetsCount!==bn||Re.numLightProbeGrids!==Kf(E.state.lightProbeGridArray)?pt=!0:(Re.outputColorSpace!==de||Re.toneMapping!==Tt)&&(ar=!0):(pt=!0,Re.__version=k.version);let Mn=Re.currentProgram;(pt===!0||ar===!0)&&(Mn=ar===!0?wg(k,D,z,de,Tt):Pa(k,D,z),O&&k.isNodeMaterial&&O.onUpdateProgram(k,Mn,Re));let ml=!1,Es=!1,or=!1,ut=Mn.getUniforms(),yn=Re.uniforms;if(xe.useProgram(Mn.program)&&(ml=!0,Es=!0,or=!0),k.id!==q&&(q=k.id,Es=!0),ml||te!==S){xe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ut.setValue(U,"projectionMatrix",S.projectionMatrix),ut.setValue(U,"viewMatrix",S.matrixWorldInverse);let ln=ut.map.cameraPosition;ln!==void 0&&ln.setValue(U,Fi.setFromMatrixPosition(S.matrixWorld)),It.logarithmicDepthBuffer&&ut.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ut.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),te!==S&&(te=S,Es=!0,or=!0)}if(Re.needsLights&&(Ln.state.sunShadowMap.length>0&&ut.setValue(U,"sunShadowMap",Ln.state.sunShadowMap,$e),Ln.state.directionalShadowMap.length>0&&ut.setValue(U,"directionalShadowMap",Ln.state.directionalShadowMap,$e),Ln.state.spotShadowMap.length>0&&ut.setValue(U,"spotShadowMap",Ln.state.spotShadowMap,$e),Ln.state.pointShadowMap.length>0&&ut.setValue(U,"pointShadowMap",Ln.state.pointShadowMap,$e)),z.isSkinnedMesh){ut.setOptional(U,z,"bindMatrix"),ut.setOptional(U,z,"bindMatrixInverse");let Ut=z.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ut.setValue(U,"boneTexture",Ut.boneTexture,$e))}z.isBatchedMesh&&(ut.setOptional(U,z,"batchingTexture"),ut.setValue(U,"batchingTexture",z._matricesTexture,$e),ut.setOptional(U,z,"batchingIdTexture"),ut.setValue(U,"batchingIdTexture",z._indirectTexture,$e),ut.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&ut.setValue(U,"batchingColorTexture",z._colorsTexture,$e));let _i=H.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&j.update(z,H,Mn),(Es||Re.receiveShadow!==z.receiveShadow)&&(Re.receiveShadow=z.receiveShadow,ut.setValue(U,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(yn.envMapIntensity.value=D.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=EM()),Es){if(ut.setValue(U,"toneMappingExposure",I.toneMappingExposure),Re.needsLights&&Eg(yn,or),pe&&k.fog===!0&&le.refreshFogUniforms(yn,pe),le.refreshMaterialUniforms(yn,k,Me,Be,E.state.transmissionRenderTarget[S.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Ut=M,ln=0;for(let ns of E.state.lightProbeGridArray)ns.texture!==null&&(Ut.textures[ln]=ns.texture,Ut.min[ln]=ns.boundingBox.min,Ut.max[ln]=ns.boundingBox.max,Ut.resolution[ln]=ns.resolution,ln++);for(let ns in Ut)Ut[ns].length=ln;yn.probesSH.value=Ut.textures,yn.probesMin.value=Ut.min,yn.probesMax.value=Ut.max,yn.probesResolution.value=Ut.resolution}Ma.upload(U,jf(Re),yn,$e)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ma.upload(U,jf(Re),yn,$e),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ut.setValue(U,"center",z.center),ut.setValue(U,"modelViewMatrix",z.modelViewMatrix),ut.setValue(U,"normalMatrix",z.normalMatrix),ut.setValue(U,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let Ut=k.uniformsGroups;for(let ln=0,ns=Ut.length;ln<ns;ln++){let tp=Ut[ln];Le.update(tp,Mn),Le.bind(tp,Mn)}}return Mn}function Eg(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Ag(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(S,D,H){let k=ke.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),ke.get(S.texture).__webglTexture=D,ke.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:H,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let H=ke.get(S);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,H=0){se=S,Y=D,V=H;let k=null,z=!1,pe=!1;if(S){let de=ke.get(S);if(de.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(U.FRAMEBUFFER,de.__webglFramebuffer),ne.copy(S.viewport),Pe.copy(S.scissor),Ye=S.scissorTest,xe.viewport(ne),xe.scissor(Pe),xe.setScissorTest(Ye),q=-1;return}else if(de.__webglFramebuffer===void 0)$e.setupRenderTarget(S);else if(de.__hasExternalTextures)$e.rebindTextures(S,ke.get(S.texture).__webglTexture,ke.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ze=S.depthTexture;if(de.__boundDepthTexture!==Ze){if(Ze!==null&&ke.has(Ze)&&(S.width!==Ze.image.width||S.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(S)}}let Se=S.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let Ie=ke.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ie[D])?k=Ie[D][H]:k=Ie[D],z=!0):S.samples>0&&$e.useMultisampledRTT(S)===!1?k=ke.get(S).__webglMultisampledFramebuffer:Array.isArray(Ie)?k=Ie[H]:k=Ie,ne.copy(S.viewport),Pe.copy(S.scissor),Ye=S.scissorTest}else ne.copy(Ge).multiplyScalar(Me).floor(),Pe.copy(_t).multiplyScalar(Me).floor(),Ye=Mt;if(H!==0&&(k=$),xe.bindFramebuffer(U.FRAMEBUFFER,k)&&xe.drawBuffers(S,k),xe.viewport(ne),xe.scissor(Pe),xe.setScissorTest(Ye),z){let de=ke.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,de.__webglTexture,H)}else if(pe){let de=D;for(let Se=0;Se<S.textures.length;Se++){let Ie=ke.get(S.textures[Se]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Se,Ie.__webglTexture,H,de)}}else if(S!==null&&H!==0){let de=ke.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,H)}q=-1};function ep(S){let D=ke.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=It.textureFormatReadable(S.format),D.__typeReadable=It.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,H,k,z,pe,Te,de=0){if(!(S&&S.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te],Array.isArray(Se)&&(Se=Se[0])),Se){xe.bindFramebuffer(U.FRAMEBUFFER,Se);try{let Ie=S.textures[de],Ze=Ie.format,at=Ie.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Ae=ep(Ie);if(Ae.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-k&&H>=0&&H<=S.height-z&&U.readPixels(D,H,k,z,oe.convert(Ze),oe.convert(at),pe)}finally{let Ie=se!==null?ke.get(se).__webglFramebuffer:null;xe.bindFramebuffer(U.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(S,D,H,k,z,pe,Te,de=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te],Array.isArray(Se)&&(Se=Se[0])),Se)if(D>=0&&D<=S.width-k&&H>=0&&H<=S.height-z){xe.bindFramebuffer(U.FRAMEBUFFER,Se);let Ie=S.textures[de],Ze=Ie.format,at=Ie.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Ae=ep(Ie);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),U.readPixels(D,H,k,z,oe.convert(Ze),oe.convert(at),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let $t=se!==null?ke.get(se).__webglFramebuffer:null;xe.bindFramebuffer(U.FRAMEBUFFER,$t);let Tt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Tm(U,Tt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ot),U.deleteSync(Tt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,H=0){let k=Math.pow(2,-H),z=Math.floor(S.image.width*k),pe=Math.floor(S.image.height*k),Te=D!==null?D.x:0,de=D!==null?D.y:0;$e.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,H,0,0,Te,de,z,pe),xe.unbindTexture()},this.copyTextureToTexture=function(S,D,H=null,k=null,z=0,pe=0){let Te,de,Se,Ie,Ze,at,Ae,ot,$t,Tt=S.isCompressedTexture?S.mipmaps[pe]:S.image;if(H!==null)Te=H.max.x-H.min.x,de=H.max.y-H.min.y,Se=H.isBox3?H.max.z-H.min.z:1,Ie=H.min.x,Ze=H.min.y,at=H.isBox3?H.min.z:0;else{let ut=Math.pow(2,-z);Te=Math.floor(Tt.width*ut),de=Math.floor(Tt.height*ut),S.isDataArrayTexture?Se=Tt.depth:S.isData3DTexture?Se=Math.floor(Tt.depth*ut):Se=1,Ie=0,Ze=0,at=0}k!==null?(Ae=k.x,ot=k.y,$t=k.z):(Ae=0,ot=0,$t=0);let St=oe.convert(D.format),bn=oe.convert(D.type),Re;D.isData3DTexture?($e.setTexture3D(D,0),Re=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?($e.setTexture2DArray(D,0),Re=U.TEXTURE_2D_ARRAY):($e.setTexture2D(D,0),Re=U.TEXTURE_2D),xe.activeTexture(U.TEXTURE0),xe.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),xe.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),xe.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Ln=xe.getParameter(U.UNPACK_ROW_LENGTH),pt=xe.getParameter(U.UNPACK_IMAGE_HEIGHT),ar=xe.getParameter(U.UNPACK_SKIP_PIXELS),Mn=xe.getParameter(U.UNPACK_SKIP_ROWS),ml=xe.getParameter(U.UNPACK_SKIP_IMAGES);xe.pixelStorei(U.UNPACK_ROW_LENGTH,Tt.width),xe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tt.height),xe.pixelStorei(U.UNPACK_SKIP_PIXELS,Ie),xe.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),xe.pixelStorei(U.UNPACK_SKIP_IMAGES,at);let Es=S.isDataArrayTexture||S.isData3DTexture,or=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let ut=ke.get(S),yn=ke.get(D),_i=ke.get(ut.__renderTarget),Ut=ke.get(yn.__renderTarget);xe.bindFramebuffer(U.READ_FRAMEBUFFER,_i.__webglFramebuffer),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let ln=0;ln<Se;ln++)Es&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.get(S).__webglTexture,z,at+ln),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.get(D).__webglTexture,pe,$t+ln)),U.blitFramebuffer(Ie,Ze,Ie+Te,Ze+de,Ae,ot,Ae+Te,ot+de,U.DEPTH_BUFFER_BIT,U.NEAREST);xe.bindFramebuffer(U.READ_FRAMEBUFFER,null),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||ke.has(S)){let ut=ke.get(S),yn=ke.get(D);xe.bindFramebuffer(U.READ_FRAMEBUFFER,L),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let _i=0;_i<Se;_i++)Es?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.__webglTexture,z,at+_i):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ut.__webglTexture,z),or?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yn.__webglTexture,pe,$t+_i):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yn.__webglTexture,pe),z!==0?U.blitFramebuffer(Ie,Ze,Ie+Te,Ze+de,Ae,ot,Ae+Te,ot+de,U.COLOR_BUFFER_BIT,U.NEAREST):or?U.copyTexSubImage3D(Re,pe,Ae,ot,$t+_i,Ie,Ze,Te,de):U.copyTexSubImage2D(Re,pe,Ae,ot,Ie,Ze,Te,de);xe.bindFramebuffer(U.READ_FRAMEBUFFER,null),xe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else or?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Re,pe,Ae,ot,$t,Te,de,Se,St,bn,Tt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,pe,Ae,ot,$t,Te,de,Se,St,Tt.data):U.texSubImage3D(Re,pe,Ae,ot,$t,Te,de,Se,St,bn,Tt):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,Ae,ot,Te,de,St,bn,Tt.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,Ae,ot,Tt.width,Tt.height,St,Tt.data):U.texSubImage2D(U.TEXTURE_2D,pe,Ae,ot,Te,de,St,bn,Tt);xe.pixelStorei(U.UNPACK_ROW_LENGTH,Ln),xe.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pt),xe.pixelStorei(U.UNPACK_SKIP_PIXELS,ar),xe.pixelStorei(U.UNPACK_SKIP_ROWS,Mn),xe.pixelStorei(U.UNPACK_SKIP_IMAGES,ml),pe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Re),xe.unbindTexture()},this.initRenderTarget=function(S){ke.get(S).__webglFramebuffer===void 0&&$e.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?$e.setTextureCube(S,0):S.isData3DTexture?$e.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?$e.setTexture2DArray(S,0):$e.setTexture2D(S,0),xe.unbindTexture()},this.resetState=function(){Y=0,V=0,se=null,xe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var vf={};Cg(vf,{BOOM_CAP:()=>Yd,BOREWELLS:()=>Zh,CROPS:()=>Tr,DRILL_CAP:()=>qd,ECON:()=>tn,ITEMS:()=>An,JOBS:()=>Vs,MACHINES:()=>LM,MONTHS:()=>wr,MOS:()=>$i,MSTAGE:()=>Uh,NBR:()=>t1,PALM:()=>xs,PLOT_SIZE:()=>zt,PRODUCE:()=>Jh,R:()=>ye,S:()=>B,TMAX:()=>Xd,TOOLS:()=>DM,TRAILER_CAP:()=>Dh,advanceMinutes:()=>ii,baharWindow:()=>C0,bunchWeight:()=>sf,buy:()=>pf,canSowHere:()=>Xh,canalFlowing:()=>Zi,canalSeason:()=>Zo,cargoKg:()=>Ea,checkJobs:()=>Kh,clamp:()=>fn,clamp01:()=>Ws,cutFrac:()=>I0,dateOf:()=>Yi,day:()=>Xe,dayFromDate:()=>M0,et0Today:()=>Nh,etWeight:()=>Jd,fertTile:()=>hf,fmtDate:()=>ni,fmtMoney:()=>Hs,fmtTime:()=>Lh,forecast:()=>Qd,getDose:()=>Ho,harvestTile:()=>qo,hire:()=>mf,hourF:()=>Ri,inv:()=>dt,invAdd:()=>pn,invTake:()=>On,journal:()=>mt,ledger:()=>Xi,lerp:()=>Ih,loadCargo:()=>uf,machineReady:()=>Ar,maxFruits:()=>Oh,migrate:()=>yf,month:()=>nn,mosAddWater:()=>Gh,mosCanHarvest:()=>$s,mosCap:()=>tf,mosExpectedKg:()=>kh,mosHarvest:()=>zh,mosHasFruit:()=>qi,mosStageLabel:()=>Bh,newGame:()=>_f,nutrientFactor:()=>Kd,nutrientLabel:()=>Cr,palmAddWater:()=>Vh,palmBunchKg:()=>Hh,palmCap:()=>nf,palmHarvest:()=>Wh,plotAddWater:()=>L0,plotWS:()=>P0,priceOf:()=>Ta,pumpLpm:()=>Yo,pumpRunning:()=>Xs,rainThisHour:()=>Fh,repayLoan:()=>xf,rngSeed:()=>v0,seasonOf:()=>Er,seedPerTile:()=>$h,sell:()=>Ko,sellCargo:()=>ff,sellQuote:()=>Jo,setState:()=>Zd,sowTile:()=>qh,sownFrac:()=>Pr,spend:()=>Hn,sprayTile:()=>Yh,sunTimes:()=>$d,takeLoan:()=>gf,tempNow:()=>ef,tillTile:()=>Xo,tilledFrac:()=>ys,treeFertCarry:()=>rf,treeFertilize:()=>$M,treeSpray:()=>XM,treeSprayBoom:()=>of,treeSprayCarry:()=>af,ui:()=>Rr,unloadCargo:()=>df,weedTile:()=>cf});var fn=(n,e,t)=>n<e?e:n>t?t:n,Ws=n=>fn(n,0,1),Ih=(n,e,t)=>n+(e-n)*t,y0=(n,e,t)=>{let i=Ws((t-n)/(e-n));return i*i*(3-2*i)},_0=(n,e,t)=>Math.abs(e-n)<=t?e:n+Math.sign(e-n)*t;function v0(n){let t={s:(n^2654435769)>>>0||1};for(let i=0;i<4;i++)b0(t);return t.s}function b0(n){let e=n.s;return e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,n.s=e||1,n.s}var ye={v(){return(b0(B.rng)>>>8)/16777216},range(n,e){return n+(e-n)*ye.v()},int(n,e){return n+Math.floor(ye.v()*(e-n))},chance(n){return ye.v()<n},gauss(n,e){return n+(ye.v()+ye.v()+ye.v()+ye.v()-2)*e*1.732},exp(n){return-Math.log(1-ye.v()*.9999)*n}},wr=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Wd=[31,28,31,30,31,30,31,31,30,31,30,31],AM=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],Rh=n=>n%4===0&&n%100!==0||n%400===0;function Yi(n){let e=2025,t=n;for(;;){let r=Rh(e)?366:365;if(t<r)break;t-=r,e++}let i=t,s=0;for(;;){let r=Wd[s]+(s===1&&Rh(e)?1:0);if(t<r)break;t-=r,s++}return{y:e,m:s,d:t+1,doy:i,dow:(n+2)%7}}function M0(n,e,t){let i=0;for(let s=2025;s<n;s++)i+=Rh(s)?366:365;for(let s=0;s<e;s++)i+=Wd[s]+(s===1&&Rh(n)?1:0);return i+t-1}function Er(n){return n===11||n<=1?"Winter":n<=4?"Summer":n<=8?"Monsoon":"Post-monsoon"}function $d(n){let e=12.05+.85*Math.cos((n-172)/365*Math.PI*2);return{rise:12.3-e/2,set:12.3+e/2}}var Xe=()=>Math.floor(B.min/1440),Ri=()=>B.min%1440/60,nn=()=>Yi(Xe()).m;function ni(n){let e=Yi(n);return`${AM[e.dow]} ${e.d} ${wr[e.m]} ${e.y}`}function Lh(n){let e=Math.floor(n%1440),t=Math.floor(e/60),i=e%60;return`${t%12===0?12:t%12}:${String(i).padStart(2,"0")} ${t<12?"AM":"PM"}`}var Xd=[30.5,33.5,37,40,42,36.5,31.5,30.5,31,31,29.5,28.5],RM=[15.5,18,22,25.5,28,26,24,23.5,23,21,17.5,14.5],CM=[5,5,10,16,32,95,145,155,140,95,25,5],x0=[.6,.6,1.2,1.8,3.2,8,12,12.5,10,6,2,.6],PM=[55,45,38,35,40,63,76,79,76,68,62,58],IM=[4,5,6.3,7.4,8.4,6.5,4.6,4.3,4.4,4.2,3.8,3.6],$i={kc:.65,canopy:16,years:8,rootL:260,n:.2,k:.14,p:.07,mi:.06,drought:.45,wlog:.8},xs={kc:.95,canopy:50,years:8,rootL:1500,n:.16,k:.22,p:.05,mi:.04,drought:.3,wlog:.3},Dt=(n,e,t,i,s,r,a,o,c=.02)=>({id:n,name:e,cat:t,unit:i,buy:s,sell:r,pack:a,desc:o,vol:c}),An=Object.fromEntries([Dt("mosambi_a","Mosambi Grade A","Produce","kg",0,42,1,"Large blemish-free fruit",.035),Dt("mosambi_b","Mosambi Grade B","Produce","kg",0,30,1,"Medium fruit",.035),Dt("mosambi_c","Mosambi Grade C","Produce","kg",0,16,1,"Small / juice grade",.035),Dt("ffb","Oil Palm FFB","Produce","kg",0,19.5,1,"Fresh fruit bunches",.004),Dt("ffb_low","Oil Palm FFB (over-ripe)","Produce","kg",0,15.5,1,"Over-ripe bunches",.004),Dt("paddy","Paddy","Produce","kg",0,23.7,1,"MSP procurement",.01),Dt("maize","Maize","Produce","kg",0,24,1,"Grain",.02),Dt("groundnut","Groundnut pods","Produce","kg",0,72,1,"Dry pods",.02),Dt("cotton","Cotton (kapas)","Produce","kg",0,77,1,"Seed cotton",.015),Dt("tomato","Tomato","Produce","kg",0,12,1,"Volatile price",.08),Dt("milk","Buffalo milk","Produce","L",0,48,1,"Sold to the dairy collection centre",.01),Dt("urea","Urea (46% N)","Fertilizer","kg",266.5/45,0,45,"45 kg bag \u2013 nitrogen"),Dt("dap","DAP (18-46-0)","Fertilizer","kg",1350/50,0,50,"50 kg bag \u2013 phosphorus"),Dt("mop","Potash (MOP)","Fertilizer","kg",1700/50,0,50,"50 kg bag \u2013 potassium"),Dt("micro","Micronutrient mix","Fertilizer","kg",95,0,5,"5 kg pack \u2013 Zn, B, Mg"),Dt("insecticide","Insecticide","Pesticide","L",1100,0,1,"Psylla, leaf miner, beetles"),Dt("fungicide","Fungicide (COC)","Pesticide","kg",780,0,1,"Canker, gummosis, bud rot"),Dt("seed_paddy","Paddy seed","Seed","kg",55,0,25,""),Dt("seed_maize","Maize hybrid seed","Seed","kg",380,0,4,""),Dt("seed_groundnut","Groundnut seed","Seed","kg",110,0,30,""),Dt("seed_cotton","Bt cotton seed","Seed","pkt",901,0,1,""),Dt("seed_tomato","Tomato seedlings","Seed","tray",380,0,1,""),Dt("diesel","Diesel","Fuel","L",97,0,1,"Tractor fuel"),Dt("groceries","Groceries (meals)","Household","meal",120,0,1,"Rice, dal, vegetables")].map(n=>[n.id,n])),Tr={paddy:{name:"Paddy",seed:"seed_paddy",seedPerAcre:25,days:130,yieldKg:2500,nNeed:1.2,months:[5,6,10,11],color:9421642},maize:{name:"Maize",seed:"seed_maize",seedPerAcre:8,days:110,yieldKg:2600,nNeed:1.3,months:[5,6,9,10,11],color:6989882},groundnut:{name:"Groundnut",seed:"seed_groundnut",seedPerAcre:60,days:110,yieldKg:900,nNeed:.5,months:[5,6,10,11,0],color:8172354},cotton:{name:"Cotton",seed:"seed_cotton",seedPerAcre:2,days:165,yieldKg:850,nNeed:1,months:[5,6],color:10275941},tomato:{name:"Tomato",seed:"seed_tomato",seedPerAcre:60,days:100,yieldKg:1e4,nNeed:1.1,months:[0,1,5,6,7,8,9,10,11],color:5606191}},zo={palm:{name:"Oil palm borewell",cap:220,yieldLpm:[150,135,115,95,80,110,175,200,210,200,185,165]},mos:{name:"Mosambi borewell",cap:130,yieldLpm:[95,85,72,60,50,70,110,125,125,120,110,100]}},tn={loanRate:.07,leaseRentPerAcre:15e3,wage:550,transportPerKg:.8,commission:.06,farmGate:.15,tillService:1800,pumpRepair:6500},LM={trailer:{name:"Tipping trailer (3 t)",price:85e3,rent:0,speed:8,fuel:.07,desc:"Haul produce to the village \u2013 no transport charge."},cultivator:{name:"9-tyne cultivator",price:42e3,rent:700,speed:3.2,fuel:.14,desc:"Breaks and ploughs the soil. Fast primary tillage."},rotavator:{name:"Rotavator 6 ft",price:112e3,rent:1400,speed:2.5,fuel:.17,desc:"Fine tilth: +5% yield on rotavated ground, kills weeds."},seeddrill:{name:"Seed drill 9-row",price:68e3,rent:1e3,speed:3.2,fuel:.1,desc:"Sows in neat rows. Fill the hopper with seed at the store."},sprayer:{name:"Boom sprayer 400 L",price:48e3,rent:800,speed:4,fuel:.08,desc:"Sprays fields and orchard rows. Fill at the store."},harvester:{name:"Tractor-mounted harvester",price:265e3,rent:3200,speed:2.2,fuel:.2,desc:"Cuts and threshes ripe field crops."}},DM={hands:{name:"Hands",icon:"\u270B"},hoe:{name:"Hoe (paara)",icon:"\u26CF\uFE0F",desc:"Dig and plough patches, weed basins"},sickle:{name:"Sickle (kodavali)",icon:"\u{1F319}",desc:"Harvest field crops, cut weeds"},can:{name:"Water can 15 L",icon:"\u{1FAA3}",cap:15,desc:"Fill at a tap, cistern or canal"},pole:{name:"Palm harvesting pole",icon:"\u{1F531}",desc:"Cut ripe oil palm bunches"},bag:{name:"Fertilizer bag",icon:"\u{1F45C}",cap:25,desc:"Fill at the input store"},seedbag:{name:"Seed bag",icon:"\u{1F331}",cap:30,desc:"Fill at the input store, broadcast by hand"},sprayer:{name:"Knapsack sprayer 16 L",icon:"\u{1F4A8}",cap:16,price:3200,desc:"Fill with pesticide at the store"}},Dh=3e3,qd=120,Yd=400,Ar=n=>n==="trailer"||!!B.machines[n]||B.rentals[n]===Xe(),zt=63.6,B=null,Rr={notify:()=>{},money:()=>{}};function Zd(n){B=n}function mt(n,e=0){B.journal.unshift({d:Xe(),t:Lh(B.min),text:n,level:e}),B.journal.length>200&&(B.journal.length=200),Rr.notify(n,e)}function Xi(n,e,t){B.cash+=n,B.ledger.unshift({d:Xe(),a:Math.round(n),e,desc:t}),B.ledger.length>400&&(B.ledger.length=400);let i=Yi(Xe()),s=i.y*12+i.m,r=B.monthly[s]||(B.monthly[s]={rev:0,cost:0});n>=0?r.rev+=n:r.cost-=n;let a=B.byEnt[e]||(B.byEnt[e]={rev:0,cost:0});n>=0?a.rev+=n:a.cost-=n,Rr.money(n)}function Hn(n,e,t){return B.cash<n?!1:(Xi(-n,e,t),!0)}var dt=n=>B.inv[n]||0;function pn(n,e){B.inv[n]=Math.max(0,dt(n)+e),B.inv[n]<1e-4&&delete B.inv[n]}function On(n,e){return dt(n)+1e-6<e?!1:(pn(n,-e),!0)}var $o=n=>n/365,S0=(n,e)=>Math.max(2,n.canopy*y0(0,n.years,$o(e))),w0=(n,e,t)=>n.rootL*(.5+.5*y0(0,n.years,$o(e)))*(t==="black"?1.25:.8);function Jd(n){if(n<6||n>18)return .004;let e=(n+.5-12.5)/3.4;return Math.exp(-e*e)*.122}function T0(n,e,t,i,s,r,a,o){let c=s*i*t*Jd(r),l=n<.3?n/.3:1;return n-=c*l/e,a>0&&(n+=a*Math.max(9,t*1.6)/e),n>1&&(n-=(n-1)*(o==="red"?.45:o==="black"?.06:.15),n>1.35&&(n=1.35)),n<0?0:n}var Kd=(n,e,t,i)=>Ws((.35*n+.15*e+.3*t+.2*i)/55),Cr=n=>n>=70?"High":n>=45?"Adequate":n>=25?"Low":"Deficient";function Ho(n,e,t){let i=fn(.4+$o(t)*.15,.4,1.6);e&&(i*=2.6);let s={kg:0,n:0,p:0,k:0,mi:0};if(n==="urea")s.kg=.3*i,s.n=28;else if(n==="dap")s.kg=.25*i,s.p=28,s.n=7;else if(n==="mop")s.kg=.25*i*(e?1.4:1),s.k=30;else if(n==="micro")s.kg=.05*i,s.mi=35;else return null;return s.label=s.kg<1?`${Math.round(s.kg*1e3)} g`:`${s.kg.toFixed(1)} kg`,s}function Ch(n,e){let t=n.moisture>.25?1:.6;n.n=Math.min(100,n.n+e.n*t),n.p=Math.min(100,n.p+e.p*t),n.k=Math.min(100,n.k+e.k*t),n.mi=Math.min(100,n.mi+e.mi*t)}function jd(n){let{m:e,d:t}=Yi(n),i=B.drought>0,s=Wd[e],r=ye.chance(x0[e]/s*(i?.2:1)),a=r?fn(ye.exp(CM[e]/x0[e]),.5,160):0,o=r?ye.range(.6,1):fn(ye.range(0,.5)+(e>=5&&e<=8?.35:0),0,1),c=ye.gauss(0,1.4)+(i?1.5:0),l=Xd[e]+c-o*3-(r?2:0),h=RM[e]+c*.6,d=e>=3&&e<=8&&(a>45||r&&ye.chance(.12)),u=d?ye.range(40,75):ye.range(4,14),f=!1;(e===3||e===4)&&!r&&ye.chance(i?.35:.12)&&(f=!0,l=ye.range(44,46.5),o=.05);let g=d?"Thunderstorm":a>30?"Heavy rain":r?"Rain":f?"Heatwave":o>.65?"Overcast":o>.3?"Partly cloudy":"Clear";return{day:n,rain:a,cloud:o,tMax:l,tMin:h,wind:u,storm:d,heatwave:f,cond:g,hum:fn(PM[e]+(r?15:0),10,100)}}function Nh(){let n=B.weather,e=nn();return Math.max(.8,IM[e]*(1+(n.tMax-Xd[e])*.035)*(1-n.cloud*.35)*(1+(n.wind-8)*.01))}function Fh(n){let e=B.weather.rain;return e<=0?0:e>40?e/24:n>=14&&n<20?e/6:0}function Qd(n){let e=B.rng.s,t=[];for(let i=1;i<=n;i++)t.push(jd(Xe()+i));return B.rng.s=e,t}function ef(){let n=B.weather,e=Ri(),t=(Math.cos((e-15)/24*Math.PI*2)+1)/2;return Ih(n.tMin,n.tMax,t)}var Uh=["Resting","Flowering","Fruit set","Developing","Mature","Post-harvest"],[Bo,Oo,ko,wa,zs,Hd]=[0,1,2,3,4,5],E0=20,A0=30,Vo=220,R0=40,NM=200,Oh=n=>Math.floor(800*Ws(($o(n)-2.5)/3.5)),Wo=n=>240/(1+Math.exp(-(n-110)/30));function C0(n){return n<=59?"Ambe":n>=151&&n<=212?"Mrig":n>=257&&n<=304?"Hasta":null}var tf=n=>w0($i,n.age,"red"),FM=n=>n>1.02?.8:n>=.5?1:n/.5,qi=n=>n.fruits>0&&n.stage>=ko&&n.stage<=zs,$s=n=>n.fruits>0&&(n.stage===zs||n.stage===wa&&n.dsf>=NM);function Bh(n){switch(n.stage){case Bo:return n.rest>=21?"Rested \u2013 ready to flower":n.rest>0?`Resting (bahar stress ${n.rest} d)`:"Vegetative";case zs:return n.sd>R0?"Over-mature \u2013 harvest now!":"Mature \u2013 ready to harvest";default:return Uh[n.stage]}}function kh(n){if(qi(n)){let e=n.fw;return n.dsf<Vo&&(e+=(Wo(Vo)-Wo(n.dsf))*.8),n.fruits*e/1e3}return Oh(n.age)*.6*(n.health/100)*.21}function UM(n,e,t){for(let i of B.mos)i.moisture=T0(i.moisture,tf(i),S0($i,i.age),$i.kc,e,n,t,"red")}function Gh(n,e){n.moisture=Math.min(1.3,n.moisture+e/tf(n)),n.wToday+=e}function OM(){let n=B.weather,e=Xe(),{doy:t,y:i}=Yi(e),s=Er(nn()),r=C0(t),a=0;for(let l of B.mos)a+=l.psylla;a/=Math.max(1,B.mos.length);let o=0,c=0;for(let l of B.mos){l.age++,l.sd++,l.stage>=Oo&&l.stage<=zs&&l.dsf++;let h=FM(l.moisture),d=Kd(l.n,l.p,l.k,l.mi),u=qi(l)||l.stage===Oo;if(l.stage===Bo||l.stage===Hd){if(l.moisture<.3)l.rest++;else if(l.moisture>.55){let M=l.rest>=21&&r!=null;M&&(l.stage=Oo,l.sd=0,l.dsf=0,l.bahar=`${r} ${i}`,l.fi=fn((l.rest-5)/25,.35,1)*(.5+.5*l.health/100)*(.6+.4*d),l.q=1,o++),l.rest=M?0:Math.max(0,l.rest-5),l.stage===Hd&&l.rest===0&&(l.stage=Bo)}}switch(l.stage){case Oo:if(n.tMax>38&&(l.fi*=.985),l.fi*=.99+.01*h,l.sd>=E0){let M=.35+.4*l.health/100+.15*Ws(l.mi/60)-(1-h)*.25;l.fruits=Math.floor(Oh(l.age)*l.fi*fn(M,.1,.95)),l.fw=2,l.stage=ko,l.sd=0}break;case ko:case wa:{let M=h*Math.sqrt(d)*Math.pow(l.health/100,.3);l.fw+=(Wo(l.dsf)-Wo(l.dsf-1))*(.4+.6*M);let R=(l.stage===ko?.003:5e-4)+.015*(1-h)+l.gum*2e-4;n.storm&&(R+=.03);let E=l.fruits*R,x=Math.floor(E);ye.chance(E-x)&&x++,l.fruits=Math.max(0,l.fruits-x),l.stage===ko&&l.sd>=A0&&(l.stage=wa,l.sd=0),l.stage===wa&&l.dsf>=Vo&&(l.stage=zs,l.sd=0,c++),l.fruits===0&&(l.stage=Bo,l.sd=0);break}case zs:l.sd>R0&&(l.fruits=Math.max(0,l.fruits-Math.max(1,Math.floor(l.fruits*.025))),l.q=Math.max(.2,l.q-.012),l.fruits===0&&(l.stage=Bo,l.sd=0)),n.storm&&(l.fruits=Math.max(0,l.fruits-Math.floor(l.fruits*.05)));break}qi(l)&&(l.q-=l.psylla*4e-5+l.canker*8e-5,n.heatwave&&(l.q-=.006),l.q=fn(l.q,.15,1));let f=u?1.3:.8,g=1+l.weeds/150;l.n=Math.max(0,l.n-$i.n*f*g),l.p=Math.max(0,l.p-$i.p*f),l.k=Math.max(0,l.k-$i.k*f*(l.stage===wa?1.4:1)),l.mi=Math.max(0,l.mi-$i.mi);let _=s==="Monsoon"?1.1:s==="Post-monsoon"?.6:s==="Winter"?.25:.15;l.weeds=Math.min(100,l.weeds+_*(l.moisture>.4?1.2:.6));let m=e<l.prot;if(l.psylla>0)l.psylla=Math.min(100,l.psylla+(m?-3:l.psylla*.05+.4));else if(!m){let M=.0015+(l.stage===Oo?.012:0)+(s==="Monsoon"?.004:0)+a/4e3;ye.chance(M)&&(l.psylla=ye.range(3,10))}l.psylla<0&&(l.psylla=0),l.moisture>1.02?l.wet++:l.wet=0,l.wet>2?l.gum=Math.min(100,l.gum+1.5*$i.wlog):l.gum>8&&!m&&(l.gum=Math.min(100,l.gum+.25)),n.rain>2&&!m&&ye.chance(s==="Monsoon"?.006:.002)&&(l.canker=Math.max(l.canker,ye.range(4,12))),l.canker>0&&(l.canker=Math.min(100,l.canker+(m?-2:n.rain>0?.6:.12))),l.canker<0&&(l.canker=0),m&&l.gum>0&&(l.gum=Math.max(0,l.gum-1.5));let p=!u,T=100*(.55+.45*(p?Math.max(h,.75):h))*(.6+.4*d)*(1-l.psylla/250)*(1-(l.gum+l.canker)/200)*(1-l.weeds/600);if(l.health=_0(l.health,T,T>l.health?1.2:2),l.moisture<.12){l.dry++;let M=(p?.25:1.5)*(1-$i.drought)*(l.dry>30?3:1);n.heatwave&&(M*=2),l.health-=M}else l.dry=0;l.health=fn(l.health,5,100),l.wToday=0}o&&mt(`${o} mosambi trees burst into flower (bahar induced). Spray against psylla during the new flush.`,1),c&&mt(`${c} mosambi trees have mature fruit. Harvest within 40 days.`,1)}function zh(n){if(!$s(n))return null;let e=n.fw*(n.stage===zs?1:.93),t=n.fruits*e/1e3,i=Ws((e-160)/80)*Ws((n.q-.55)/.4),s=fn((175-e)/70+(1-n.q)*.35,0,1-i),r=1-i-s;pn("mosambi_a",t*i),pn("mosambi_b",t*r),pn("mosambi_c",t*s),n.yearKg+=t,B.stats.mosKg+=t;let a={fruits:n.fruits,kg:t,a:t*i,b:t*r,c:t*s};return n.fruits=0,n.fw=0,n.stage=Hd,n.sd=0,n.rest=0,n.dsf=0,a}var BM=150,kM=7,GM=20,zM=14,nf=n=>w0(xs,n.age,"black"),sf=n=>fn(3+($o(n)-2.5)*3.8,2.5,24),HM=n=>n>1.1?.9:n>=.55?1:n/.55,Hh=n=>n.nbw*(.6+.4*n.health/100);function VM(n,e,t){for(let i of B.palms)i.moisture=T0(i.moisture,nf(i),S0(xs,i.age),xs.kc,e,n,t,"black")}function Vh(n,e){n.moisture=Math.min(1.3,n.moisture+e/nf(n)),n.wToday+=e}function WM(){let n=B.weather,e=Xe(),t=Er(nn()),i=Yi(e).doy===0,s=0,r=0;for(let a of B.palms){a.age++;let o=HM(a.moisture),c=Kd(a.n,a.p,a.k,a.mi);if(a.s90+=(1-o-a.s90)/90,--a.toInf<=0){a.toInf=zM+ye.int(-2,3);let u=.5*(1-.5*a.s90)*(.7+.3*a.health/100);ye.chance(u)&&a.bunches.push(0)}for(let u=a.bunches.length-1;u>=0;u--){if(a.bunches[u]++,a.bunches[u]<60&&o<.4&&ye.chance(.012)){a.bunches.splice(u,1),a.lost++;continue}a.bunches[u]>=BM&&(a.bunches.splice(u,1),a.ripe.push(0),r++)}for(let u=a.ripe.length-1;u>=0;u--)a.ripe[u]++,a.ripe[u]>GM&&(a.ripe.splice(u,1),a.lost++,s++);a.nbw=Ih(a.nbw,sf(a.age)*(.75+.25*c),.02),a.n=Math.max(0,a.n-xs.n*(1+a.weeds/150)),a.p=Math.max(0,a.p-xs.p),a.k=Math.max(0,a.k-xs.k),a.mi=Math.max(0,a.mi-xs.mi);let l=t==="Monsoon"?1.2:t==="Post-monsoon"?.7:.3;a.weeds=Math.min(100,a.weeds+l*(a.moisture>.4?1.2:.6));let h=e<a.prot;a.beetle>0?a.beetle=Math.min(100,a.beetle+(h?-3:.5)):!h&&ye.chance(t==="Monsoon"?.002:8e-4)&&(a.beetle=ye.range(4,12)),a.beetle<0&&(a.beetle=0),n.rain>5&&!h&&ye.chance(.0012)&&(a.budRot=Math.max(a.budRot,ye.range(5,12))),a.budRot>0&&(a.budRot=Math.max(0,Math.min(100,a.budRot+(h?-2.5:n.rain>0?.7:.15)))),n.storm&&ye.chance(.12)&&(a.health-=ye.range(2,6));let d=100*(.5+.5*o)*(.6+.4*c)*(1-a.beetle/220)*(1-a.budRot/140)*(1-a.weeds/500);a.health=_0(a.health,d,d>a.health?1:1.8),a.moisture<.15?(a.dry++,a.health-=.8*(1-xs.drought)*(a.dry>20?2.5:1)*(n.heatwave?2:1)):a.dry=0,a.health=fn(a.health,5,100),a.wToday=0,i&&(a.yearKg=0)}s?mt(`${s} oil palm bunches rotted on the palm. Harvest every 10 days to avoid losses.`,3):r>25&&mt(`${r} oil palm bunches ripened today. Time for a harvest round.`,1)}function Wh(n){if(!n.ripe.length)return null;let e=Hh(n),t=0,i=0;for(let r of n.ripe)r<=kM?t+=e:i+=e*.9;let s=n.ripe.length;return n.ripe=[],pn("ffb",t),pn("ffb_low",i),n.yearKg+=t+i,B.stats.ffbKg+=t+i,{bunches:s,kg:t+i}}function $M(n,e,t){let i=Ho(t,e,n.age);return i?On(t,i.kg)?(Ch(n,i),`Applied ${i.label} ${An[t].name}.`):`Not enough ${An[t].name} in store (need ${i.label}). Buy at the fertilizer shop.`:"Not a fertilizer."}function rf(n,e){let t=B.carry.fert;if(!t.id||t.kg<=0)return"The fertilizer bag is empty \u2013 fill it at the input store.";let i=Ho(t.id,e,n.age);return t.kg+1e-6<i.kg?`Not enough ${An[t.id].name} in the bag (need ${i.label}).`:(t.kg-=i.kg,Ch(n,i),`Applied ${i.label} ${An[t.id].name} around the basin. Bag: ${t.kg.toFixed(1)} kg left.`)}function af(n,e){let t=B.carry.spray;return!t.chem||t.L<2?"The knapsack sprayer is empty \u2013 fill it at the input store.":(t.L-=2,e?t.chem==="insecticide"?n.beetle*=.1:n.budRot*=.3:t.chem==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Xe()+25),`Sprayed ${An[t.chem].name}. Protected for 25 days. Tank ${t.L.toFixed(0)} L left.`)}function of(n,e,t){e?t==="insecticide"?n.beetle*=.1:n.budRot*=.3:t==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Xe()+25)}function XM(n,e,t){return On(t,e?t==="insecticide"?.02:.04:t==="insecticide"?.015:.03)?(e?t==="insecticide"?n.beetle*=.1:n.budRot*=.3:t==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Xe()+25),`Sprayed ${An[t].name}. Protected for 25 days.`):`No ${An[t].name} in store.`}var Vd=120;function qM(n){return n.stage!=="Growing"&&n.stage!=="Ready"?.25:Ih(.45,1.15,Math.min(1,n.growth*1.8))*(n.growth>.85?.8:1)}function P0(n){let e=n.crop==="paddy"?.85:.5;return n.moisture>1.05&&n.crop!=="paddy"?.75:n.moisture>=e?1:n.moisture/e}var Ph=n=>n.reduce((e,t)=>e+(t?1:0),0),ys=n=>Ph(n.soil.map(e=>e>0))/64,Pr=n=>Ph(n.sown)/64,I0=n=>{let e=Ph(n.sown);return e?Ph(n.sown.map((t,i)=>t&&n.cut[i]))/e:1},$h=n=>n.seedPerAcre*1/64;function YM(n,e,t){for(let i of B.plots){let s=e*qM(i)*Jd(n),r=i.moisture<.3?i.moisture/.3:1;i.moisture-=s*r/Vd,i.moisture+=t/Vd,i.moisture>1&&(i.moisture-=(i.moisture-1)*.12),i.moisture=fn(i.moisture,0,1.3)}}function L0(n,e){n.moisture=Math.min(1.3,n.moisture+e/(zt*zt)/Vd)}function lf(n){n.soil.fill(0),n.sown.fill(!1),n.cut.fill(!1)}function ZM(){let n=Er(nn()),e=B.weather;for(let t of B.plots){let i=n==="Monsoon"?1.4:n==="Summer"?.2:.7;if(t.weeds=Math.min(100,t.weeds+i*(t.moisture>.35?1.2:.5)),t.stage==="Fallow"||t.stage==="Harvested")continue;if(t.stage==="Tilled"){t.weeds>60&&(t.stage="Fallow",lf(t),t.owner!=="nbr"&&mt(`${t.name}: weeds took over the ploughed ground. Till again before sowing.`,2));continue}let s=Tr[t.crop];if(!s)continue;let r=P0(t),a=Ws(t.n/(45*s.nNeed));if(t.n=Math.max(0,t.n-.35*s.nNeed*(t.stage==="Growing"?1:.2)),t.owner==="nbr"){t.stage==="Growing"&&(t.growth=Math.min(1,t.growth+1/s.days),t.growth>=1&&(t.stage="Ready",t.ready=0));continue}if(t.pest>0?t.pest=Math.min(100,t.pest+.8):ye.chance(n==="Monsoon"?.02:.008)&&(t.pest=ye.range(4,10)),t.stage==="Growing"){t.growth=Math.min(1,t.growth+1/s.days);let o=((1-r)*.9+(1-a)*.55+t.weeds/100*.45+t.pest/100*.6)/s.days;e.storm&&t.growth>.6&&(o+=.02),t.yp=Math.max(.05,t.yp-o),t.health=fn(100*r*(.5+.5*a)*(1-t.weeds/250)*(1-t.pest/200),0,100),t.growth>=1&&(t.stage="Ready",t.ready=0,mt(`${t.name}: ${s.name} is ready for harvest.`,1))}else t.stage==="Ready"&&(t.ready++,t.ready>20&&(t.yp=Math.max(.05,t.yp-.012)))}}function Xo(n,e,t){return n.stage==="Growing"||n.stage==="Ready"?"crop":n.soil[e]>=t?"done":(n.soil[e]=t,n.weeds=Math.max(0,n.weeds*.955-.2),(n.stage==="Fallow"||n.stage==="Harvested")&&(n.stage="Tilled",n.crop="",n.sown.fill(!1),n.cut.fill(!1)),null)}function Xh(n,e,t){let i=Tr[t];return i?n.soil[e]<1?"Plough this patch first.":n.sown[e]?"Already sown.":n.stage==="Growing"&&(n.crop!==t||n.growth>.12)?`This plot already has ${Tr[n.crop].name}.`:n.stage==="Ready"?"Crop is ready \u2013 harvest first.":i.months.includes(nn())?null:`${i.name} can't be sown in ${wr[nn()]} (sow in ${i.months.map(s=>wr[s]).join(", ")}).`:"Choose a crop."}function qh(n,e,t){n.stage!=="Growing"&&Object.assign(n,{stage:"Growing",crop:t,sown_d:Xe(),growth:0,yp:1,health:100,pest:0,ready:0,weeds:Math.min(n.weeds,15)}),n.sown[e]=!0,n.cut[e]=!1}function qo(n,e){if(n.stage!=="Ready"||!n.sown[e]||n.cut[e])return-1;let t=Tr[n.crop];n.cut[e]=!0;let i=t.yieldKg*n.acres*n.yp*(n.soil[e]>=2?1.05:1)/64;return n.owner!=="nbr"&&(pn(n.crop,i),B.stats.cropKg+=i),I0(n)>=1&&(n.owner!=="nbr"&&mt(`${n.name}: harvest complete.`,1),n.stage="Harvested",lf(n),n.growth=0),n.owner==="nbr"?0:i}function cf(n){n.weeds=Math.max(0,n.weeds*.955-.15)}function hf(n,e){n.n=Math.min(100,n.n+e/45*40)}function Yh(n){n.pest=Math.max(0,n.pest*.965-.05)}function Xs(n){let e=B.pumps[n],t=Math.floor(Ri());return e.broken||!B.power&&!(B.upgrades.solar&&t>=9&&t<16)?!1:e.on?!0:e.auto&&(e.t0<=e.t1?t>=e.t0&&t<e.t1:t>=e.t0||t<e.t1)}var Yo=n=>Math.min(zo[n].cap,zo[n].yieldLpm[nn()]),Zh=zo;function JM(){for(let n of["palm","mos"]){let e=B.pumps[n];if(!Xs(n)){e.dead=0;continue}let t=Yo(n)*60*.9;if(e.today+=t,e.hours+=1,n==="palm"){let i=B.palms.filter(r=>e.valves[r.zone]);if(!i.length){e.dead++,e.dead===1&&mt(`${zo.palm.name} is running with every valve closed \u2013 the motor is overheating!`,3),e.dead>=3&&(e.broken=!0,e.on=!1,mt("The oil palm pump motor burnt out. Repair it at the pump house (\u20B96,500).",3));continue}let s=t/i.length;for(let r of i)Vh(r,s)}else{if(!e.valves[0]){e.dead++,e.dead===1&&mt(`${zo.mos.name} is running with the valve closed \u2013 the motor is overheating!`,3),e.dead>=3&&(e.broken=!0,e.on=!1,mt("The mosambi pump motor burnt out. Repair it at the pump house (\u20B96,500).",3));continue}let i=t/B.mos.length;for(let s of B.mos)Gh(s,i)}e.dead=0}if(Zi()){let n=B.plots.filter(e=>e.gate);if(n.length){let e=36e3/n.length;for(let t of n)L0(t,e)}}}function Zi(){let n=nn();return n>=6&&n<=10||n<=2?Xe()%2===0:!1}function Zo(){let n=nn();return n>=6&&n<=10||n<=2}function Ta(n){return B.prices[n]||An[n].sell}function KM(n,e){return n.startsWith("mosambi")?[1.05,1.1,1.2,1.3,1.35,1.15,.95,.85,.8,.85,.9,1][e]:n==="tomato"?[.7,.6,.8,1.2,1.6,1.5,1.4,1.1,.9,.8,.7,.7][e]:1}function D0(){let n=nn();for(let e in An){let t=An[e];t.sell&&(B.pmul[e]=fn((B.pmul[e]||1)*(1+ye.gauss(0,t.vol))*.97+.03,.6,1.6),B.prices[e]=+(t.sell*KM(e,n)*B.pmul[e]).toFixed(2))}}var Ea=()=>Object.values(B.cargo).reduce((n,e)=>n+e,0),Jh=()=>Object.keys(An).filter(n=>An[n].sell);function uf(){let n=Dh-Ea(),e=0;for(let t of Jh()){let i=Math.min(n,dt(t));i<=0||(pn(t,-i),B.cargo[t]=(B.cargo[t]||0)+i,n-=i,e+=i)}return e}function df(){let n=0;for(let[e,t]of Object.entries(B.cargo))pn(e,t),n+=t;return B.cargo={},n}function ff(n){let e=B.cargo[n]||0;return e<=0?null:(pn(n,e),delete B.cargo[n],Ko(n,e,!0))}function Jo(n,e,t){let i=Ta(n)*e,s=n.startsWith("mosambi"),r=s&&t?i*tn.commission:0,a=t?0:e*tn.transportPerKg,o=t?0:i*tn.farmGate;return{gross:i,comm:r,transport:a,gate:o,net:i-r-a-o}}function Ko(n,e,t){if(e=Math.min(e,dt(n)),e<=0)return null;let i=Jo(n,e,t);pn(n,-e);let s=n.startsWith("mosambi")?"Mosambi":n.startsWith("ffb")?"Oil palm":n==="milk"?"Dairy":"Leased land";return Xi(i.net,s,`Sold ${e.toFixed(0)} kg ${An[n].name}${t?"":" (farm-gate trader)"}`),B.stats.revenue+=i.net,i}function pf(n,e){let t=An[n],i=t.buy*t.pack*e,s=t.cat==="Household"?"Household":(t.cat==="Fuel","General");return Hn(i,s,`Bought ${e} \xD7 ${t.pack} ${t.unit} ${t.name}`)?(pn(n,t.pack*e),`Bought ${e*t.pack} ${t.unit} ${t.name}.`):`Not enough cash (need \u20B9${Hs(i)}).`}function Hs(n){let e=n<0;n=Math.round(Math.abs(n));let t=String(n);if(t.length<=3)return(e?"-":"")+t;let i=t.slice(-3),s=t.slice(0,-3);return s=s.replace(/\B(?=(\d{2})+(?!\d))/g,","),(e?"-":"")+s+","+i}var Vs={ffb:{name:"Harvest oil palm FFB",perWorker:70},mos_harvest:{name:"Harvest mosambi",perWorker:8},weed_mos:{name:"Weed mosambi basins",perWorker:35},weed_palm:{name:"Weed oil palm circles",perWorker:30},fert_mos:{name:"Fertilize mosambi (urea+MOP)",perWorker:60},fert_palm:{name:"Fertilize oil palm (urea+MOP)",perWorker:50},spray_mos:{name:"Spray mosambi (insecticide)",perWorker:60}};function mf(n,e,t){B.contracts.push({job:n,workers:e,days:t,done:0}),mt(`Hired ${e} workers for ${t} day(s): ${Vs[n].name}. They come at 8 AM.`,0)}function jM(){if(!B.contracts.length)return;let n=[];for(let e of B.contracts){let t=e.workers*tn.wage;Xi(-t,e.job.includes("mos")?"Mosambi":"Oil palm",`Wages: ${e.workers} \xD7 ${Vs[e.job].name}`);let i=e.workers*Vs[e.job].perWorker,s=0,r=0,a="";if(e.job==="ffb"){for(let o of B.palms){if(i<=0)break;if(o.ripe.length){let c=Wh(o);r+=c.kg,s++,i--}}a=`${s} palms harvested, ${r.toFixed(0)} kg FFB to the store`}else if(e.job==="mos_harvest"){for(let o of B.mos){if(i<=0)break;if($s(o)){let c=zh(o);r+=c.kg,s++,i--}}a=`${s} trees picked, ${r.toFixed(0)} kg fruit graded`}else if(e.job==="weed_mos"||e.job==="weed_palm"){let o=(e.job==="weed_mos"?B.mos:B.palms).slice().sort((c,l)=>l.weeds-c.weeds);for(let c of o){if(i<=0||c.weeds<5)break;c.weeds=0,s++,i--}a=`${s} basins weeded`}else if(e.job==="fert_mos"||e.job==="fert_palm"){let o=e.job==="fert_palm",c=(o?B.palms:B.mos).slice().sort((l,h)=>l.n+l.k-h.n-h.k);for(let l of c){if(i<=0)break;let h=Ho("urea",o,l.age),d=Ho("mop",o,l.age);if(dt("urea")<h.kg||dt("mop")<d.kg){a="ran out of urea/MOP \u2013 ";break}On("urea",h.kg),On("mop",d.kg),Ch(l,h),Ch(l,d),s++,i--}a+=`${s} trees fertilized`}else if(e.job==="spray_mos"){let o=B.mos.slice().sort((c,l)=>l.psylla-c.psylla);for(let c of o){if(i<=0)break;if(!On("insecticide",.015)){a="ran out of insecticide \u2013 ";break}c.psylla*=.1,c.prot=Xe()+25,s++,i--}a+=`${s} trees sprayed`}mt(`Workers (${Vs[e.job].name}): ${a}. Wages \u20B9${Hs(t)}.`,0),e.days--,e.done++,e.days>0&&n.push(e)}B.contracts=n}function QM(){let n=nn();if(B.drought>0&&B.drought--,(n===2||n===3)&&ye.chance(.004)&&(B.drought=30,mt("Weather office: a dry spell is expected for the next month. Borewell yields will fall.",2)),ye.chance(.02)&&(B.powerCut=ye.int(3,9),mt(`Transformer trip \u2013 no power for about ${B.powerCut} hours. Pumps cannot run.`,2)),!B.pumps.palm.broken&&ye.chance(.002)&&(B.pumps.palm.broken=!0,mt("The oil palm borewell pump has failed. Repair it at the pump house (\u20B96,500).",3)),ye.chance(.003)){let t=ye.chance(.5)?"mosambi_a":"tomato";B.pmul[t]=(B.pmul[t]||1)*1.3,mt(`Market news: ${An[t].name} prices jump after short arrivals.`,1)}let e=Yi(Xe());if(e.d===15&&(e.m===5||e.m===11)&&(Xi(78e3,"General",`Rythu Bharosa ${e.m===5?"Vanakalam":"Yasangi"} support (13 acres)`),mt(`Rythu Bharosa: \u20B9${Hs(78e3)} investment support credited by the Telangana government.`,1)),e1(),n1(),e.d===1){let t=B.loan*tn.loanRate/12;if(B.loan>0&&(B.loan+=t,mt(`Bank: \u20B9${Hs(t)} interest added to your KCC loan.`,0)),e.m===0||e.m===6){let i=tn.leaseRentPerAcre*6/2;Xi(-i,"Leased land","Half-yearly lease rent (6 acres)"),mt(`Paid \u20B9${Hs(i)} half-yearly rent for the leased land.`,1)}}}function e1(){let n={milk:.5,mosambi_a:.992,mosambi_b:.992,mosambi_c:.99,tomato:.96,ffb_low:.97},e=0;for(let t of[B.inv,B.cargo]){for(let[i,s]of Object.entries(n))t[i]&&(t[i]*=s);if(t.ffb>1){let i=t.ffb*.35;t.ffb-=i,t.ffb_low=(t.ffb_low||0)+i,e+=i}}e>20&&mt(`${e.toFixed(0)} kg of stored FFB went over-ripe overnight. Oil palm bunches must reach the collection centre within a day.`,2)}var t1=["N1","N2"];function n1(){if(B.jobs=B.jobs.filter(n=>Xe()>n.due?(mt(`Job expired: ${n.title}. ${n.taken?"The farmer is disappointed.":""}`,n.taken?2:0),!1):!0),B.jobs.length<2&&ye.chance(.25)){let n=B.plots.filter(r=>r.owner==="nbr"&&!B.jobs.some(a=>a.plot===r.id));if(!n.length)return;let e=n[ye.int(0,n.length)],t=ye.chance(.45),i=["Ramulu","Yadaiah","Lakshmi","Venkatesh","Saroja","Mallesh"][ye.int(0,6)];lf(e),t?(Object.assign(e,{stage:"Ready",crop:"paddy",growth:1,yp:1,ready:0,weeds:15}),e.soil.fill(1),e.sown.fill(!0)):Object.assign(e,{stage:"Fallow",crop:"",growth:0,weeds:55});let s=Math.round((t?3800:2600)*ye.range(.9,1.25)/50)*50;B.jobs.push({id:`J${B.stats.days}`,plot:e.id,type:t?"harvest":"plough",who:i,reward:s,due:Xe()+ye.int(3,7),taken:!1,title:`${t?"Harvest paddy":"Plough"} ${i}'s field ${e.id}`}),mt(`Panchayat board: new job \u2013 ${B.jobs[B.jobs.length-1].title} for \u20B9${Hs(s)}.`,0)}}function Kh(){for(let n of B.jobs.slice()){if(!n.taken)continue;let e=B.plots.find(i=>i.id===n.plot);if(n.type==="plough"?ys(e)>=.9:e.stage==="Harvested")return Xi(n.reward,"General",`Contract job: ${n.title}`),mt(`${n.who} paid you \u20B9${Hs(n.reward)} for "${n.title}". Thank you!`,1),B.jobs=B.jobs.filter(i=>i!==n),B.stats.jobs=(B.stats.jobs||0)+1,n.type==="plough"&&(Object.assign(e,{stage:"Growing",crop:"maize",growth:.02,yp:1}),e.sown.fill(!0)),n}return null}function gf(n){B.loan+=n,Xi(n,"General","KCC loan drawn")}function xf(n){return n=Math.min(n,B.loan,B.cash),n<=0?0:(B.loan-=n,B.cash-=n,B.ledger.unshift({d:Xe(),a:-Math.round(n),e:"General",desc:"Loan repayment"}),Rr.money(-n),n)}function ii(n){for(;n>0;){let e=60-B.min%60,t=Math.min(n,e);B.min+=t,n-=t,B.min%60===0&&i1()}}function i1(){let n=Math.floor(B.min%1440/60);n===0&&s1(),B.powerCut>0?(B.powerCut--,B.power=B.powerCut===0,B.power&&mt("Power is back.",0)):B.power=!0;let e=Nh(),t=Fh(n);JM(),UM(n,e,t),VM(n,e,t),YM(n,e,t),n===17&&jM(),B.player.food=Math.max(0,B.player.food-2.2),B.player.food<1&&(B.player.energy=Math.max(0,B.player.energy-3))}function s1(){for(let n of["palm","mos"])B.pumps[n].today=0;B.weather=jd(Xe()),B.weather.storm?mt("Thunderstorm with strong winds today. Expect fruit drop and frond damage.",2):B.weather.heatwave?mt(`Heatwave: ${B.weather.tMax.toFixed(0)}\xB0C. Irrigate trees well.`,2):B.weather.rain>30&&mt(`Heavy rain expected (${B.weather.rain.toFixed(0)} mm). Close valves to avoid waterlogging.`,1),OM(),WM(),ZM(),D0(),QM(),B.stats.days++}function Go(n,e,t,i,s){return{id:n,name:e,owner:s,x:t,z:i,acres:1,stage:"Fallow",soil:new Array(64).fill(0),sown:new Array(64).fill(!1),cut:new Array(64).fill(!1),crop:"",sown_d:-1,growth:0,health:100,moisture:.35,n:45,weeds:40,pest:0,yp:1,ready:0,gate:!1}}function yf(n){if(n.v>=2)return n;for(let e of n.plots){let t=e.sown;e.soil||(e.soil=(e.tilled||new Array(64).fill(!1)).map(i=>i?2:0),e.sown=new Array(64).fill(e.stage==="Growing"||e.stage==="Ready"),e.cut=new Array(64).fill(!1),e.sown[0]&&e.soil.fill(Math.max(1,e.soil[0])),delete e.tilled),e.owner=e.owner||"me",e.sown_d=typeof t=="number"?t:e.sown_d}return n.plots.some(e=>e.id==="N1")||n.plots.push(Go("N1","Neighbour field N1",-215,-48,"nbr"),Go("N2","Neighbour field N2",-149.4,-48,"nbr")),Object.assign(n,{cargo:n.cargo||{},jobs:n.jobs||[],rentals:n.rentals||{},upgrades:n.upgrades||{}}),n.tools=n.tools||{hands:1,hoe:1,sickle:1,can:1,pole:1,bag:1,seedbag:1},n.carry=n.carry||{water:0,fert:{id:null,kg:0},seed:{crop:null,kg:0},spray:{chem:null,L:0}},n.custom=n.custom||{shirt:n.player.outfit||0,lower:0,towel:1,tractor:0,walls:0,sign:n.name},n.tractor.hopper=n.tractor.hopper||{crop:null,kg:0},n.tractor.boom=n.tractor.boom||{chem:null,L:0},n.v=2,n}function _f(n,e=Date.now()&2147483647){B={v:2,name:n,min:M0(2026,0,5)*1440+360,rng:{s:v0(e)},cash:25e4,loan:3e5,inv:{urea:90,dap:50,mop:50,micro:5,insecticide:2,fungicide:1,diesel:40,groceries:14},prices:{},pmul:{},journal:[],ledger:[],monthly:{},byEnt:{},contracts:[],machines:{},drought:0,power:!0,powerCut:0,pumps:{palm:{on:!1,auto:!0,t0:6,t1:12,valves:[!0,!0],today:0,hours:0,dead:0,broken:!1},mos:{on:!1,auto:!0,t0:6,t1:8,valves:[!0],today:0,hours:0,dead:0,broken:!1}},player:{x:6,z:4,ry:Math.PI,energy:100,food:80,outfit:0},cargo:{},jobs:[],rentals:{},upgrades:{},tools:{hands:1,hoe:1,sickle:1,can:1,pole:1,bag:1,seedbag:1},carry:{water:0,fert:{id:null,kg:0},seed:{crop:null,kg:0},spray:{chem:null,L:0}},custom:{shirt:0,lower:0,towel:1,tractor:0,walls:0,sign:n},tractor:{x:21,z:-5,ry:0,fuel:30,hitch:null,lowered:!1,hopper:{crop:null,kg:0},boom:{chem:null,L:0}},stats:{mosKg:0,ffbKg:0,cropKg:0,revenue:0,days:0},mos:[],palms:[],plots:[]},B.weather=jd(Xe());let t=4*365;for(let i=0;i<15;i++)for(let s=0;s<20;s++){let r=t+ye.int(-40,40),a=fn(ye.gauss(82,7),55,98),o={id:`MOS-${String.fromCharCode(65+i)}${String(s+1).padStart(2,"0")}`,x:48+s*6+ye.range(-.25,.25),z:-42+i*6+ye.range(-.25,.25),age:r,health:a,moisture:ye.range(.45,.7),n:ye.range(40,60),p:ye.range(40,60),k:ye.range(40,60),mi:ye.range(35,55),weeds:ye.range(10,35),stage:wa,sd:0,dsf:ye.int(185,222),rest:0,fi:ye.range(.6,.95),q:ye.range(.75,.95),fruits:0,fw:0,bahar:"Mrig 2025",psylla:ye.chance(.08)?ye.range(3,12):0,canker:0,gum:0,wet:0,dry:0,prot:0,wToday:0,yearKg:0};o.fruits=Math.floor(Oh(r)*o.fi*ye.range(.55,.8)*a/100),o.fw=Wo(o.dsf)*ye.range(.85,1),o.dsf>=Vo?(o.stage=zs,o.sd=o.dsf-Vo):o.sd=o.dsf-E0-A0,B.mos.push(o)}for(let i=0;i<23;i++)for(let s=0;s<25;s++){if(i===0&&s>=20)continue;let r={id:`OP-${String(i+1).padStart(2,"0")}-${String(s+1).padStart(2,"0")}`,x:-10+s*9+(i%2?4.5:0),z:60+i*7.8,zone:s<12?0:1,age:3*365+ye.int(-30,30),health:fn(ye.gauss(84,6),60,98),moisture:ye.range(.5,.8),n:ye.range(40,60),p:ye.range(40,60),k:ye.range(40,60),mi:ye.range(35,55),weeds:ye.range(10,40),bunches:[],ripe:[],toInf:ye.int(1,14),s90:0,nbw:0,beetle:0,budRot:0,dry:0,prot:0,lost:0,wToday:0,yearKg:0};r.nbw=sf(r.age);let a=ye.int(3,7);for(let o=0;o<a;o++)r.bunches.push(ye.int(5,148));ye.chance(.25)&&r.ripe.push(ye.int(0,5)),B.palms.push(r)}for(let i=0;i<6;i++){let s=i%3,r=Math.floor(i/3);B.plots.push(Go(`L${i+1}`,`Leased plot L${i+1}`,-215+s*(zt+2),-200+r*(zt+2),"me"))}return B.plots.push(Go("N1","Neighbour field N1",-215,-48,"nbr"),Go("N2","Neighbour field N2",-149.4,-48,"nbr")),B.plots[6].stage="Growing",B.plots[6].crop="maize",B.plots[6].growth=.3,B.plots[6].soil.fill(1),B.plots[6].sown.fill(!0),D0(),mt(`Welcome to ${n}! 10 acres oil palm, 3 acres mosambi and 6 acres leased canal land. KCC loan \u20B93,00,000.`,1),mt("Tip: the mosambi trees carry Mrig-bahar fruit that will mature this month. Harvest it and sell at the village fruit centre.",0),B}function Ir(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new wt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=N0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let g=N0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function N0(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new un(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let _=h.getComponent(u,g);o.setComponent(u+d,g,_)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var F0={},Aa=n=>F0[n]||(F0[n]=new Bt({color:n}));function Ys(n,e,t,i,s,r,a,o){let c=new Oe(new jn(n,e,t),typeof i=="number"?Aa(i):i);return c.position.set(s,r,a),c.castShadow=!0,o.add(c),c}function qs(n,e,t,i,s,r=8){let a=new Oe(new qt(n,e,t,r),Aa(i));return a.castShadow=!0,s.add(a),a}var Qo=[16119285,2001125,4431943,16635957,9315498,15022389,16748288,35195],Ra=[["Dhoti",16447210],["Lungi (check)",3043248],["Trousers",4078134],["Lungi (green)",3836490]],jo=[["None",0],["White towel",16777215],["Red towel",12986408],["Green turban",3046706],["Saffron turban",16748288]],r1=[10251077,9067066,11566422,7227952];function Lr(n={}){var M,R,E;let e=new bt,t=new bt;e.add(t);let i=Aa((M=n.skin)!=null?M:r1[0]),s=new Bt({color:(R=n.shirt)!=null?R:Qo[0]}),r=new Bt({color:(E=n.lower)!=null?E:Ra[0][1]}),a=Ys(.5,.62,.3,s,0,1.25,0,t),o=new Oe(new ei(.16,12,10),i);o.position.y=1.73,o.castShadow=!0,t.add(o);let c=new Oe(new ei(.165,12,8,0,Math.PI*2,0,Math.PI/2),Aa(1118481));c.position.y=1.75,t.add(c);let l=Ys(.12,.025,.02,1710618,0,1.68,.155,t);l.visible=!n.sari;let h=new Bt({color:n.towel||16777215}),d=new Oe(new fs(.15,.06,6,14),h);d.rotation.x=Math.PI/2,d.position.y=1.82,t.add(d);let u=Ys(.16,.05,.34,h,-.18,1.57,0,t),f=(x,w,N,I,F)=>{let O=new bt;return Ys(x,w,x,N,0,-w/2,0,O),O.position.set(I,F,0),t.add(O),O},g=[f(.17,.88,r,-.12,.92),f(.17,.88,r,.12,.92)],_=Ys(.52,.75,.34,r,0,.6,0,t),m=f(.12,.6,i,-.33,1.53),p=f(.12,.6,i,.33,1.53);if(n.sari){a.material=r,u.visible=!0,u.material=r;let x=new Oe(new ei(.08,8,6),Aa(1118481));x.position.set(0,1.72,-.16),t.add(x)}let y=new bt;y.position.set(0,-.58,.05),p.add(y);let T=new bt;return T.position.set(0,1.25,-.2),t.add(T),e.userData={body:t,legs:g,arms:[m,p],hand:y,back:T,shirtM:s,lowerM:r,towelM:h,turban:d,shoulder:u,skirt:_,tool:null,phase:Math.random()*6},jh(e,n),e}function jh(n,e){let t=n.userData;e.shirt!=null&&t.shirtM.color.set(e.shirt),e.lower!=null&&t.lowerM.color.set(e.lower);let i=e.towelIdx;i!=null?(t.turban.visible=i>=3,t.shoulder.visible=i===1||i===2,jo[i][1]&&t.towelM.color.set(jo[i][1])):e.towel!=null&&(t.turban.visible=!!e.towel&&!e.sari,e.towel&&t.towelM.color.set(e.towel),t.shoulder.visible=!!e.sari),e.lowerIdx!=null&&(t.skirt.visible=e.lowerIdx!==2,t.skirt.scale.y=e.lowerIdx===0?1:.85,t.skirt.position.y=e.lowerIdx===0?.6:.68)}function a1(n){let e=new bt;if(n==="hoe"){let t=qs(.025,.025,1.2,9268811,e);t.position.y=-.1,Ys(.24,.03,.2,5593952,0,-.68,.08,e)}else if(n==="sickle"){qs(.025,.025,.22,7162931,e).position.y=-.05;let t=new Oe(new fs(.13,.015,4,12,Math.PI*1.2),Aa(11581632));t.position.set(0,-.25,.1),t.rotation.y=Math.PI/2,e.add(t)}else if(n==="can"){qs(.13,.15,.3,3046810,e,10).position.set(0,-.15,.05);let i=qs(.015,.02,.35,3046810,e,6);i.position.set(0,-.08,.28),i.rotation.x=Math.PI/3}else if(n==="pole"){let t=qs(.025,.03,4.2,13218698,e,6);t.position.y=1.6;let i=Ys(.03,.28,.14,11581632,0,3.72,.06,e);i.rotation.x=.6}else if(n==="bag"||n==="seedbag"){let t=Ys(.3,.38,.18,n==="bag"?15790312:13214570,0,-.2,.1,e)}else if(n==="sprayer"){let t=qs(.012,.012,.8,3355443,e,5);t.rotation.x=Math.PI/2.4,t.position.set(0,-.1,.35)}else n==="basket"&&qs(.22,.15,.2,11569232,e,10).position.set(0,-.2,.15);return e}function Ci(n,e){let t=n.userData;if(t.toolId!==e&&(t.toolId=e,t.hand.clear(),t.back.clear(),!(!e||e==="hands")&&(t.hand.add(a1(e)),e==="sprayer"))){let i=qs(.17,.17,.5,13840175,t.back,10);i.position.y=.05}}function _s(n,e,t,i=1){let s=n.userData,[r,a]=s.legs,[o,c]=s.arms;if(s.body.rotation.set(0,0,0),s.body.position.y=0,e==="walk"||e==="run"){let d=(e==="run"?11:7)*i,u=Math.sin(t*d+s.phase)*(e==="run"?.8:.55);r.rotation.x=u,a.rotation.x=-u,o.rotation.x=-u*.8,c.rotation.x=s.toolId&&s.toolId!=="hands"?-.3:u*.8,s.body.position.y=Math.abs(Math.sin(t*d+s.phase))*.05;return}for(let d of[r,a,o,c])d.rotation.x*=.8,d.rotation.z*=.8;if(e==="idle"){c.rotation.x=s.toolId&&s.toolId!=="hands"?-.3:0;return}let l=Math.sin(t*6+s.phase),h=Math.cos(t*6+s.phase);switch(e){case"hoe":s.body.rotation.x=.35+l*.12,c.rotation.x=o.rotation.x=-1.6+l*1.2,r.rotation.x=.3,a.rotation.x=-.2;break;case"sickle":s.body.rotation.x=.85,r.rotation.x=.9,a.rotation.x=.9,s.body.position.y=-.3,c.rotation.x=-1.2,c.rotation.z=l*.8,o.rotation.x=-1.1;break;case"can":c.rotation.x=-.9,c.rotation.z=-.3+l*.1,s.body.rotation.x=.2;break;case"pole":c.rotation.x=-2.8+l*.15,o.rotation.x=-2.6+l*.15,s.body.rotation.x=-.15+h*.05;break;case"bag":case"seedbag":c.rotation.x=-.6+l*.6,c.rotation.z=-.4+h*.5,o.rotation.x=-.4;break;case"sprayer":c.rotation.x=-.9,c.rotation.z=l*.6,o.rotation.x=-.5+l*.3;break;case"pick":c.rotation.x=-2.2+l*.4,o.rotation.x=-2+h*.4;break;default:c.rotation.x=-1.2+l*.4,o.rotation.x=-1.2-l*.4,s.body.rotation.x=.4;break}}var b={anchors:{},roofs:[]},U0={},Ce=(n,e)=>e?new Bt({color:n,...e}):U0[n]||(U0[n]=new Bt({color:n})),mi=1;function yt(n,e=b.scene,t=!0,i=!0){return mi&&t&&(n.castShadow=!0),mi&&i&&(n.receiveShadow=!0),e.add(n),n}var Q=(n,e,t,i,s,r,a,o)=>{let c=new Oe(new jn(n,e,t),typeof i=="number"?Ce(i):i);return c.position.set(s,r,a),yt(c,o)};function Ht(n,e,t,i,s,r,a,o=10,c){let l=new Oe(new qt(n,e,t,o),typeof i=="number"?Ce(i):i);return l.position.set(s,r,a),yt(l,c)}function Vn(n,e,t,i,s,r=.02,a){let o=new Oe(new wi(n,e),typeof t=="number"?Ce(t):t);return o.rotation.x=-Math.PI/2,o.position.set(i,r,s),yt(o,a,!1,!0)}function nl(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ct=nl(1234);function vn(n,e,t,i=1,s=!1){let r=document.createElement("canvas");r.width=n,r.height=e;let a=r.getContext("2d");t(a,n,e);let o=new mr(r);return o.colorSpace=hn,o.wrapS=o.wrapT=ia,o.repeat.set(i,i),o.anisotropy=4,s&&(o.premultiplyAlpha=!1),o}function Zs(n,e,t,i,s,r,a){n.fillStyle=i,n.fillRect(0,0,e,t);for(let o=0;o<r;o++){n.fillStyle=s[Math.floor(Math.random()*s.length)];let c=Math.random()*a+.5;n.globalAlpha=.25+Math.random()*.5,n.beginPath(),n.ellipse(Math.random()*e,Math.random()*t,c,c*(.4+Math.random()),Math.random()*3,0,7),n.fill()}n.globalAlpha=1}var He={};function o1(){He.ground=vn(512,512,(t,i,s)=>{Zs(t,i,s,"#9b8a56",["#8a7a45","#a89660","#7d7a40","#b3a070","#6f7a3a","#8b6d45"],9e3,6)},140),He.black=vn(256,256,(t,i,s)=>Zs(t,i,s,"#4a4036",["#3a322a","#55493c","#5d5a3a","#433a30"],5e3,4),40),He.red=vn(256,256,(t,i,s)=>Zs(t,i,s,"#9a4f30",["#8a4026","#a85b38","#b06a45","#7a3c22","#8a7a45"],5e3,4),30),He.road=vn(256,256,(t,i,s)=>Zs(t,i,s,"#58534d",["#4a4642","#64605a","#3e3a36"],4e3,2),1),He.murram=vn(128,128,(t,i,s)=>Zs(t,i,s,"#a8764a",["#b8875a","#94643c","#c49a6c"],1500,3),1),He.furrow=vn(128,128,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=8)t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(0,r,i,3),t.fillStyle="rgba(255,255,255,0.15)",t.fillRect(0,r+4,i,2);for(let r=0;r<700;r++)t.fillStyle=`rgba(0,0,0,${Math.random()*.2})`,t.fillRect(Math.random()*i,Math.random()*s,2,2)},1),He.grassTile=vn(128,128,(t,i,s)=>{Zs(t,i,s,"#ffffff",["#c8d8a0","#e8e0b0","#b0c890","#f0ecd0"],900,3)},1),He.plaster=vn(128,128,(t,i,s)=>Zs(t,i,s,"#ffffff",["#f0ece4","#e4ddd2","#faf8f2"],600,5),1),He.tiles=vn(128,128,(t,i,s)=>{t.fillStyle="#b5482c",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=16){t.fillStyle="#8a3220",t.fillRect(0,r+13,i,3);for(let a=r/16%2?0:8;a<i;a+=16)t.fillStyle="rgba(0,0,0,.25)",t.fillRect(a,r,2,13),t.fillStyle="rgba(255,190,150,.15)",t.fillRect(a+3,r+2,9,4)}},1),He.water=vn(128,128,(t,i,s)=>{t.fillStyle="#3c7aa0",t.fillRect(0,0,i,s);for(let r=0;r<160;r++){t.strokeStyle=`rgba(200,230,255,${.1+Math.random()*.2})`,t.beginPath();let a=Math.random()*i,o=Math.random()*s;t.moveTo(a,o),t.quadraticCurveTo(a+6,o-2,a+12,o),t.stroke()}},1),He.leaf=vn(128,128,(t,i,s)=>Zs(t,i,s,"#ffffff",["#c6dcb0","#8fb070","#a8c890","#dfe8c8","#7a9a60"],2500,4),2),He.trunk=vn(64,128,(t,i,s)=>{t.fillStyle="#6b5a45",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=14)for(let a=r/14%2?0:8;a<i;a+=16)t.fillStyle="#4a3c2e",t.beginPath(),t.moveTo(a,r),t.lineTo(a+8,r+12),t.lineTo(a+16,r),t.fill(),t.fillStyle="#857058",t.fillRect(a+4,r+2,8,3)},1),He.frond=vn(128,512,(t,i,s)=>{t.clearRect(0,0,i,s),t.strokeStyle="#d8e4b0",t.lineWidth=3,t.beginPath(),t.moveTo(i/2,0),t.lineTo(i/2,s),t.stroke();for(let r=10;r<s-6;r+=7)for(let a of[-1,1]){let o=(i/2-4)*(.55+.45*Math.sin(r/s*Math.PI));t.strokeStyle=`hsl(${88+Math.random()*16},${40+Math.random()*15}%,${62+Math.random()*14}%)`,t.lineWidth=3+Math.random()*1.5,t.beginPath(),t.moveTo(i/2,r),t.quadraticCurveTo(i/2+a*o*.5,r+4,i/2+a*o,r+14+Math.random()*6),t.stroke()}},1,!0),He.grassBlade=vn(64,64,(t,i,s)=>{t.clearRect(0,0,i,s);for(let r=0;r<16;r++){let a=8+Math.random()*48;t.strokeStyle=`hsl(${55+Math.random()*35},${30+Math.random()*20}%,${55+Math.random()*25}%)`,t.lineWidth=2,t.beginPath(),t.moveTo(a,s),t.quadraticCurveTo(a+(Math.random()-.5)*10,s*.5,a+(Math.random()-.5)*22,4+Math.random()*20),t.stroke()}},1,!0),He.rangoli=vn(256,256,(t,i,s)=>{t.clearRect(0,0,i,s),t.strokeStyle="#fff",t.fillStyle="#fff",t.lineWidth=4;let r=7,a=i/(r+1);for(let o=1;o<=r;o++)for(let c=1;c<=r;c++)t.beginPath(),t.arc(o*a,c*a,3,0,7),t.fill();for(let o=1;o<r;o++)for(let c=1;c<r;c++)(o+c)%2&&(t.beginPath(),t.ellipse((o+.5)*a,(c+.5)*a,a*.55,a*.3,Math.PI/4*(o%2*2+1),0,7),t.stroke());t.strokeStyle="#e53935",t.beginPath(),t.arc(i/2,s/2,i*.18,0,7),t.stroke(),t.strokeStyle="#fdd835",t.beginPath(),t.arc(i/2,s/2,i*.12,0,7),t.stroke(),t.strokeStyle="#43a047",t.beginPath(),t.arc(i/2,s/2,i*.42,0,7),t.stroke()},1,!0),He.cloud=vn(128,64,(t,i,s)=>{for(let r=0;r<18;r++){let a=20+Math.random()*88,o=22+Math.random()*22,c=10+Math.random()*16,l=t.createRadialGradient(a,o,0,a,o,c);l.addColorStop(0,"rgba(255,255,255,0.9)"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.fillRect(0,0,i,s)}},1,!0);let n=t=>vn(64,128,(i,s,r)=>{i.clearRect(0,0,s,r),t(i,s,r)},1,!0),e=(t,i,s,r,a,o=2)=>{for(let c=0;c<r;c++){let l=6+Math.random()*52;t.strokeStyle=a(),t.lineWidth=o,t.beginPath(),t.moveTo(l,s),t.quadraticCurveTo(l,s*.4,l+(Math.random()-.5)*30,Math.random()*30),t.stroke()}};He.paddy=n((t,i,s)=>{e(t,i,s,26,()=>`hsl(${85+Math.random()*20},55%,${55+Math.random()*20}%)`);for(let r=0;r<6;r++){t.fillStyle="#efe2a0";let a=10+Math.random()*44;t.beginPath(),t.ellipse(a,16+Math.random()*14,3,9,.4,0,7),t.fill()}}),He.maize=n((t,i,s)=>{for(let r=0;r<3;r++){let a=14+r*18;t.strokeStyle="#b8d890",t.lineWidth=4,t.beginPath(),t.moveTo(a,s),t.lineTo(a,8),t.stroke();for(let o=30;o<s-10;o+=18)for(let c of[-1,1])t.strokeStyle="#c8e0a0",t.lineWidth=3,t.beginPath(),t.moveTo(a,o),t.quadraticCurveTo(a+c*14,o-8,a+c*22,o+10),t.stroke();t.fillStyle="#f0e6a0",t.fillRect(a-2,2,4,10)}}),He.groundnut=n((t,i,s)=>{for(let r=0;r<90;r++){t.fillStyle=`hsl(${95+Math.random()*20},45%,${55+Math.random()*20}%)`;let a=4+Math.random()*56,o=60+Math.random()*66;t.beginPath(),t.ellipse(a,o,4,3,Math.random()*3,0,7),t.fill()}for(let r=0;r<6;r++)t.fillStyle="#ffd54f",t.beginPath(),t.arc(8+Math.random()*48,64+Math.random()*40,2.5,0,7),t.fill()}),He.cotton=n((t,i,s)=>{t.strokeStyle="#8a7050",t.lineWidth=3,t.beginPath(),t.moveTo(32,s),t.lineTo(32,20),t.stroke();for(let r=0;r<70;r++)t.fillStyle=`hsl(${100+Math.random()*20},40%,${50+Math.random()*18}%)`,t.beginPath(),t.ellipse(8+Math.random()*48,12+Math.random()*100,5,4,Math.random()*3,0,7),t.fill();for(let r=0;r<14;r++)t.fillStyle="#fafafa",t.beginPath(),t.arc(8+Math.random()*48,14+Math.random()*90,4,0,7),t.fill()}),He.tomato=n((t,i,s)=>{for(let r=0;r<80;r++)t.fillStyle=`hsl(${100+Math.random()*25},45%,${42+Math.random()*18}%)`,t.beginPath(),t.ellipse(6+Math.random()*52,40+Math.random()*86,5,3,Math.random()*3,0,7),t.fill();for(let r=0;r<10;r++)t.fillStyle="#e53935",t.beginPath(),t.arc(8+Math.random()*48,60+Math.random()*56,4,0,7),t.fill()})}function Ki(n,e,t,i,s={}){let r=document.createElement("canvas"),a=r.getContext("2d"),o=44,c=s.te;a.font=`bold ${o}px sans-serif`;let l=a.measureText(n).width;c&&(a.font=`bold ${o*.8}px "Noto Sans Telugu", sans-serif`,l=Math.max(l,a.measureText(c).width)),r.width=Math.ceil(l)+40,r.height=c?o*2+34:o+26,a.fillStyle=s.bg||"rgba(30,22,10,0.8)",a.beginPath(),a.roundRect(0,0,r.width,r.height,14),a.fill(),a.textBaseline="middle",a.textAlign="center",a.fillStyle=s.fg||"#ffe9a8",a.font=`bold ${o}px sans-serif`,a.fillText(n,r.width/2,o/2+14),c&&(a.font=`bold ${o*.8}px "Noto Sans Telugu", sans-serif`,a.fillStyle="#ffffff",a.fillText(c,r.width/2,o*1.5+18));let h=new mr(r);h.colorSpace=hn;let d=new ha(new dr({map:h,depthWrite:!1,fog:!0})),u=s.scale||1;return d.scale.set(r.width/r.height*(c?2.6:1.6)*u,(c?2.6:1.6)*u,1),d.position.set(e,t,i),b.scene.add(d),d}function tu(n,e,t,i,s=0,r=4,a="#1565c0"){let o=document.createElement("canvas");o.width=512,o.height=200;let c=o.getContext("2d");c.fillStyle=a,c.fillRect(0,0,512,200),c.strokeStyle="#fff",c.lineWidth=8,c.strokeRect(8,8,496,184),c.fillStyle="#fff",c.textAlign="center",c.textBaseline="middle",c.font="bold 58px sans-serif",c.fillText(n,256,e?70:100,480),e&&(c.font='bold 50px "Noto Sans Telugu", sans-serif',c.fillStyle="#ffeb3b",c.fillText(e,256,145,480));let l=new mr(o);l.colorSpace=hn;let h=new bt,d=new Oe(new jn(r,r*.39,.08),[Ce(7829367),Ce(7829367),Ce(7829367),Ce(7829367),new Bt({map:l}),Ce(5592405)]);d.position.y=2.2,yt(d,h);for(let u of[-r/2+.2,r/2-.2])Ht(.06,.06,2.2,5592405,u,1.1,-.05,6,h);return h.position.set(t,0,i),h.rotation.y=s,b.scene.add(h),{grp:h,canvas:o,tex:l,board:d}}function B0(n,e){mi=e;let t=new Th({canvas:n,antialias:e>0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio,e>1?2:e>0?1.5:1)),t.setSize(window.innerWidth,window.innerHeight,!1),t.outputColorSpace=hn,mi&&(t.shadowMap.enabled=!0,t.shadowMap.type=yr),b.renderer=t;let i=b.scene=new ja;if(i.fog=new Ka(13228256,90,e>0?560:340),b.camera=new Nn(55,window.innerWidth/window.innerHeight,.25,1500),b.hemi=new vo(14675967,9071168,1.1),i.add(b.hemi),b.sun=new So(16773590,1.8),i.add(b.sun),i.add(b.sun.target),mi){b.sun.castShadow=!0;let r=b.sun.shadow;r.mapSize.set(e>1?2048:1024,e>1?2048:1024);let a=e>1?55:40;Object.assign(r.camera,{left:-a,right:a,top:a,bottom:-a,near:10,far:400}),r.bias=-8e-4,r.normalBias=.04}o1(),l1(),Vn(2400,2e3,Ce(16777215,{map:He.ground}),85,-20,0),Vn(245,190,Ce(16777215,{map:He.black}),97,145,.03),Vn(132,100,Ce(16777215,{map:He.red}),105,-.5,.03);let s=Ce(16777215,{map:He.murram});return s.map=He.murram.clone(),s.map.repeat.set(8,2),s.map.needsUpdate=!0,Vn(64,15,s,2,-18.5,.04),c1(),h1(),d1(),f1(),p1(),m1(),g1(),x1(e),v1(),S1(),w1(),T1(),A1(),R1(),y1(e),Ki("Oil Palm \u2013 10 acres",95,6,50,{te:"\u0C06\u0C2F\u0C3F\u0C32\u0C4D \u0C2A\u0C3E\u0C2E\u0C4D \u0C24\u0C4B\u0C1F",scale:.9}),Ki("Mosambi \u2013 3 acres",105,6,-50,{te:"\u0C2C\u0C24\u0C4D\u0C24\u0C3E\u0C2F\u0C3F \u0C24\u0C4B\u0C1F",scale:.9}),Ki("Leased land \u2013 6 acres",-118,6,-61,{te:"\u0C15\u0C4C\u0C32\u0C41 \u0C2D\u0C42\u0C2E\u0C3F",scale:.9}),b}function l1(){let n=new ei(1300,24,12);b.skyMat=new fi({side:_n,depthWrite:!1,fog:!1,uniforms:{top:{value:new Fe(5214160)},hor:{value:new Fe(13624046)},sunDir:{value:new C(0,1,0)},sunCol:{value:new Fe(16773840)},glow:{value:1}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float glow; varying vec3 vP;
      void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55)); if (vP.y < 0.0) c = hor * 0.92;
        float d = max(dot(normalize(vP), normalize(sunDir)), 0.0); c += sunCol * (pow(d, 900.0) * 2.0 + pow(d, 12.0) * 0.35 * glow);
        gl_FragColor = vec4(c, 1.0); }`}),b.sky=new Oe(n,b.skyMat),b.sky.renderOrder=-1,b.scene.add(b.sky);let e=700,t=new wt,i=new Float32Array(e*3);for(let a=0;a<e;a++){let o=Math.random()*Math.PI*2,c=Math.random()*1.3;i[a*3]=Math.cos(o)*Math.sin(c)*1200,i[a*3+1]=Math.cos(c)*1200,i[a*3+2]=Math.sin(o)*Math.sin(c)*1200}t.setAttribute("position",new un(i,3)),b.stars=new pr(t,new Ds({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),b.scene.add(b.stars),b.clouds=[];let s=new dr({map:He.cloud,transparent:!0,depthWrite:!1,fog:!1,opacity:.85});for(let a=0;a<26;a++){let o=new ha(s.clone()),c=120+ct()*160;o.scale.set(c,c*.45,1),o.position.set(-600+ct()*1300,180+ct()*120,-600+ct()*1200),b.scene.add(o),b.clouds.push(o)}b.birds=new bt;let r=new Kn({color:2236962,side:jt});for(let a=0;a<9;a++){let o=new Oe(new wt().setFromPoints([new C(-.6,.15,0),new C(0,0,.2),new C(.6,.15,0),new C(0,0,-.1)]).setIndex([0,1,3,1,2,3]),r);o.position.set(a%3*2.2-(a>5?1:0),Math.floor(a/3)*.6,-Math.floor(a/3)*1.6),b.birds.add(o)}b.scene.add(b.birds)}function c1(){let n=Ce(16777215,{map:He.road.clone()});n.map.repeat.set(120,1),n.map.needsUpdate=!0,Vn(930,7,n,135,-64,.06);for(let i=-320;i<600;i+=12)Vn(4,.25,15261896,i,-64,.07);Vn(930,1.2,8219216,135,-68.1,.055),Vn(930,1.2,8219216,135,-59.9,.055);let e=(i,s,r,a)=>{let o=Ce(16777215,{map:He.murram.clone()});o.map.repeat.set(Math.max(1,i/6),Math.max(1,s/6)),o.map.needsUpdate=!0,Vn(i,s,o,r,a,.065)};e(5,310,-32,90),e(3,60,-14,-40),e(60,3,18,-14),e(3,52,45,-38),e(130,3,110,-48),e(3,46,172,-26),e(220,3,90,54),e(3,46,0,31),e(4,80,-118,-100),e(200,3,-118,-66);for(let i=0;i<26;i++)Q(.25,9,.25,10395294,-320+i*36,4.5,-69),Q(1.6,.15,.15,7829367,-320+i*36,8.6,-69);let t=[];for(let i=0;i<25;i++)for(let s of[-.7,.7])t.push(new C(-320+i*36+s,8.7,-69),new C(-320+(i+1)*36+s,8.7,-69));b.scene.add(new io(new wt().setFromPoints(t),new da({color:2236962})))}function h1(){b.canalTex=He.water.clone(),b.canalTex.repeat.set(40,1),b.canalTex.needsUpdate=!0,b.canalWater=Vn(240,5,Ce(16777215,{map:b.canalTex,transparent:!0,opacity:.9}),-118,-207,.1);let n=Ce(11905686);for(let t of[-1,1]){let i=Q(240,.15,2.2,n,-118,.25,-207+t*3.2);i.rotation.x=t*.35}Q(240,.6,1.4,10127984,-118,.3,-202.2),Q(240,.6,1.4,10127984,-118,.3,-211.8),Ki("Canal (warabandi)",-40,3.5,-207,{te:"\u0C15\u0C3E\u0C32\u0C41\u0C35",scale:.7});let e=[];for(let t=-236;t<0;t+=14+ct()*10)e.push([t,-214-ct()*4]);for(let t=-60;t<30;t+=18)e.push([-236+ct()*3,t]);for(let t=0;t<12;t++)e.push([-300+ct()*60,-200+ct()*180]);u1(e)}function u1(n){let e=new qt(.22,.32,1,7);e.translate(0,.5,0);let t=[];for(let c=0;c<16;c++){let l=new Ns(1.3,9,0,Math.PI*.9);l.rotateX(-.9+c%3*.4),l.translate(0,0,.9),l.rotateY(c/16*Math.PI*2),t.push(l)}let i=Ir(t),s=new Gt(e,Ce(5128502),n.length),r=new Gt(i,Ce(5929530,{side:jt}),n.length),a=new it,o=new Tn;n.forEach(([c,l],h)=>{let d=11+ct()*6;a.compose(new C(c,0,l),o,new C(1,d,1)),s.setMatrixAt(h,a),a.compose(new C(c,d,l),o.setFromEuler(new Jn(0,ct()*6,0)),new C(1.2,1.2,1.2)),r.setMatrixAt(h,a)}),yt(s),yt(r,b.scene,!0,!1),s.computeBoundingSphere(),r.computeBoundingSphere()}var eu=[15985366,16774084,14281970,16177360,14938326];function nu(n,e,t,i,s,r,a={},o){b.roofs.push({x0:n,z0:e,x1:t,z1:i,y:s});let c=.3,l=(h,d,u,f,g=[])=>{let _=[h];for(let m of g.slice().sort((p,y)=>p-y))_.push(m-1.2,m+1.2);_.push(d);for(let m=0;m<_.length;m+=2){let p=_[m],y=_[m+1],T=y-p;if(T<=.05)continue;let M=(p+y)/2;f?Q(T,s,c,r,M,s/2,u):Q(c,s,T,r,u,s/2,M),o&&(f?Q(T+.02,.6,c+.04,o,M,.3,u):Q(c+.04,.6,T+.02,o,u,.3,M))}for(let m of g)f?Q(2.4,.6,c,r,m,s-.3,u):Q(c,.6,2.4,r,u,s-.3,m),f&&(Q(.15,s-.6,c+.08,3046706,m-1.2,(s-.6)/2,u),Q(.15,s-.6,c+.08,3046706,m+1.2,(s-.6)/2,u))};l(n,t,e,!0,a.s),l(n,t,i,!0,a.n),l(e,i,n,!1,a.w),l(e,i,t,!1,a.e)}function el(n,e,t,i,s,r,a=0){let o=new bt,c=new Bt({map:He.tiles.clone()});c.map.repeat.set(n/2,e/2),c.map.needsUpdate=!0;let l=Math.hypot(e/2,t);for(let d of[-1,1]){let u=new Oe(new jn(n,.12,l+.3),c);u.position.set(0,t/2,d*e/4),u.rotation.x=d*Math.atan2(t,e/2),yt(u,o)}let h=new pa([new me(-e/2,0),new me(e/2,0),new me(0,t)]);for(let d of[-1,1]){let u=new Oe(new xo(h),Ce(14273456,{side:jt}));u.rotation.y=Math.PI/2,u.position.x=d*n/2,o.add(u)}return o.position.set(i,s,r),o.rotation.y=a,b.scene.add(o),o}function d1(){var o;b.wallMat=new Bt({color:eu[0],map:He.plaster});let n=Ce(10504746),e=Ce(13219738);Vn(24,16,e,0,0,.31),Q(24.8,.3,16.8,12101776,0,.15,0),nu(-12,-8,12,8,3.2,b.wallMat,{s:[0,-6],n:[0],w:[],e:[2]},n),Q(.25,3.2,8,b.wallMat,-3,1.6,4),Q(.25,3.2,6,b.wallMat,5,1.6,-5);for(let c of[-9,6,9]){Q(1.4,1.1,.34,1784362,c,1.8,-8);for(let l=-2;l<=2;l++)Q(.04,1.1,.36,3046706,c+l*.28,1.8,-8)}b.roof=new bt,b.scene.add(b.roof),Q(25,.35,17,14274749,0,3.35,0,b.roof),Q(25.4,.9,.2,14274749,0,3.9,8.6,b.roof),Q(25.4,.9,.2,14274749,0,3.9,-8.6,b.roof),Q(.2,.9,17,14274749,12.6,3.9,0,b.roof),Q(.2,.9,17,14274749,-12.6,3.9,0,b.roof),Ht(.8,.8,1.4,2236962,8,4.3,5,12,b.roof),el(26,4,1.1,0,2.9,-10,0);for(let c of[-12,-6,0,6,12])Ht(.13,.15,2.9,7162931,c,1.45,-11.8,8),Q(.4,.2,.4,7162931,c,2.85,-11.8);Q(26,.3,4,11050120,0,.15,-10);let t=new bt;Q(1.9,.08,.9,14270602,0,.5,0,t);for(let[c,l]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])Q(.08,.5,.08,7162931,c,.25,l,t);t.position.set(-8,.3,-10.5),b.scene.add(t);for(let[c,l]of[[9,.45],[9.8,.35],[10.5,.4]]){let h=new Oe(new ei(l,12,8),Ce(10506797));h.scale.y=.85,h.position.set(c,.3+l*.8,-11),yt(h)}let i=Vn(5,5,new Kn({map:He.rangoli,transparent:!0,depthWrite:!1}),0,-15.8,.07);i.receiveShadow=!1;let s=new bt;Q(2.2,.5,3,8079914,0,.55,0,s),Q(2.1,.2,2.9,15196914,0,.9,0,s),Q(2.1,.25,.6,16777215,0,1.05,1.1,s),Q(2.15,.06,1.8,12720219,0,1.02,-.5,s),s.position.set(-9.5,.3,5.5),b.scene.add(s);let r=new bt;Q(3,.9,.8,9211020,0,.45,0,r),Q(.6,.12,.5,2236962,-.6,.96,0,r),Q(.6,.12,.5,2236962,.6,.96,0,r),Ht(.25,.25,.9,12986408,1.8,.45,0,10,r),r.position.set(9.5,.3,7.2),b.scene.add(r);for(let c=0;c<4;c++)Ht(.18,.15,.35,[11581632,10506797,11581632,16766287][c],7.8+c*.5,1.6,7.6,10);Q(3,.06,.4,7162931,9,1.4,7.6),Q(1.4,2.2,.6,7028514,-9.5,1.4,1.2),Q(1.6,.8,.8,8016690,9.5,.7,-2),Q(.9,.6,.06,1119256,9.5,1.45,-2.2),Q(3,.5,1,9121583,0,.55,-2),Q(1.6,.9,.06,1118481,0,1.6,2.6),Q(2,.05,1.4,9247549,0,.33,0),Q(.6,.9,.06,16757504,-2.8,2,7.8),Object.assign(b.anchors,{bed:{x:-9.5,z:5.5,name:"Bed",te:"\u0C2E\u0C02\u0C1A\u0C02"},stove:{x:9.5,z:6.5,name:"Kitchen",te:"\u0C35\u0C02\u0C1F\u0C17\u0C26\u0C3F"},wardrobe:{x:-9.5,z:1.9,name:"Wardrobe \u2013 clothes",te:"\u0C2C\u0C40\u0C30\u0C41\u0C35\u0C3E"},computer:{x:9.5,z:-2.8,name:"Farm office computer"},tap_house:{x:-10.5,z:-13,name:"Water tap (house)"}}),Q(.3,1,.3,10395294,-10.5,.5,-13.5),Q(.6,.1,.6,7829367,-10.5,.05,-13),Q(1.2,1,1.2,14262374,0,.5,-19);let a=new Oe(new zi(.6),Ce(3112242));a.position.set(0,1.4,-19),yt(a),b.farmSign=tu(((o=B.custom)==null?void 0:o.sign)||B.name,"\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C15\u0C4D\u0C37\u0C47\u0C24\u0C4D\u0C30\u0C02",-26,-58,0,5,"#2e7d32")}function k0(n){let{canvas:e,tex:t}=b.farmSign,i=e.getContext("2d");i.fillStyle="#2e7d32",i.fillRect(0,0,512,200),i.strokeStyle="#fff",i.lineWidth=8,i.strokeRect(8,8,496,184),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",i.font="bold 58px sans-serif",i.fillText(n,256,70,480),i.font='bold 50px "Noto Sans Telugu", sans-serif',i.fillStyle="#ffeb3b",i.fillText("\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C15\u0C4D\u0C37\u0C47\u0C24\u0C4D\u0C30\u0C02",256,145,480),t.needsUpdate=!0}function G0(n){b.wallMat.color.set(eu[n%eu.length])}var z0=eu;function f1(){for(let s of[16,28])for(let r of[-12,2])Q(.3,4.2,.3,7829367,s,2.1,r);let n=Ce(9279907);Q(13,.15,15,n,22,4.3,-5),b.roofs.push({x0:15.5,z0:-12.5,x1:28.5,z1:2.5,y:4.2}),Q(12,.08,14,7827558,22,.08,-5),Q(4,1.6,.4,6111287,26.5,.8,1.2),b.anchors.rack={x:26.5,z:-.6,name:"Implement rack",te:"\u0C2A\u0C28\u0C3F\u0C2E\u0C41\u0C1F\u0C4D\u0C32\u0C41"},Ht(.4,.4,1,1402304,17.2,.5,1,14),Ht(.4,.4,1,1402304,18.1,.5,1.1,14),b.anchors.diesel={x:17.6,z:-.2,name:"Diesel drums"},Ki("Garage",22,5.6,-12,{scale:.6});let e=new Bt({color:15260864,map:He.plaster});nu(-27,-6,-17,6,3,e,{e:[-3,3]},Ce(10504746)),el(12.5,11,1.6,-22,3,0,Math.PI/2),Ki("Input store \xB7 Produce store",-22,6,0,{te:"\u0C17\u0C4B\u0C26\u0C3E\u0C2E\u0C41",scale:.6}),b.anchors.store={x:-15.6,z:0,name:"Stores (fill bags, load trailer)",te:"\u0C17\u0C4B\u0C26\u0C3E\u0C2E\u0C41"};for(let s=0;s<6;s++)Q(.9,.35,.6,15790312,-25.5+s%3*1,.18+Math.floor(s/3)*.36,-4.5);b.ffbHeap=new Oe(new ds(1.6,1),Ce(11878430)),b.ffbHeap.scale.y=.6,b.ffbHeap.position.set(-22,.5,3),yt(b.ffbHeap),b.fruitCrates=new bt;for(let s=0;s<8;s++){let r=Q(.8,.45,.55,3046706,s%4*.85,.23+Math.floor(s/4)*.46,0,b.fruitCrates),a=Q(.7,.1,.45,14205754,0,.25,0);r.add(a)}b.fruitCrates.position.set(-25,0,-1.8),b.scene.add(b.fruitCrates),b.grainBags=new bt;for(let s=0;s<10;s++)Q(.8,.35,.5,14142664,s%5*.85,.18+Math.floor(s/5)*.36,0,b.grainBags);b.grainBags.position.set(-25.5,0,1),b.scene.add(b.grainBags),Ht(1.6,1.6,2.4,2236962,-6,7,-12,16);for(let[s,r]of[[-7,-13],[-5,-13],[-7,-11],[-5,-11]])Q(.25,5.8,.25,10066329,s,2.9,r);el(10,6,1.2,-24,3,-20,0);for(let s of[-29,-19])for(let r of[-23,-17])Ht(.12,.12,3,7162931,s,1.5,r,6);b.cattle=[];for(let[s,r]of[[-26.5,15921128],[-24,2829099],[-21.5,13218970]]){let a=new bt;Q(1.8,.95,.7,r,0,1.1,0,a),Q(.45,.45,.42,r,1.1,1.45,0,a);for(let o of[-1,1]){let c=Ht(.03,.05,.35,14142664,1.15,1.8,o*.18,5,a);c.rotation.z=o*.4}for(let o of[-.7,.7])for(let c of[-.25,.25])Q(.14,.65,.14,r,o,.32,c,a);a.position.set(s,0,-20),a.rotation.y=Math.PI/2,b.scene.add(a),b.cattle.push(a)}b.anchors.cattle={x:-24,z:-16.6,name:"Cattle shed",te:"\u0C2A\u0C36\u0C41\u0C35\u0C41\u0C32 \u0C2A\u0C3E\u0C15"};let t=new Oe(new gr(2.6,4,12),Ce(14267754));t.position.set(-32,2,-21),yt(t);let i=new bt;Q(1.4,.15,3,9268811,0,1,0,i);for(let s of[-1,1]){let r=new Oe(new fs(.7,.07,6,16),Ce(6111287));r.position.set(s*.8,.75,.2),r.rotation.y=Math.PI/2,yt(r,i),Q(.08,.08,2.4,7162931,s*.6,.95,-2.3,i)}i.position.set(-31,0,-14),i.rotation.y=.5,b.scene.add(i);for(let s=0;s<6;s++){let r=new Oe(new ds(1,1),Ce(10393228)),a=1+ct()*2.4;r.scale.set(a,a*.7,a*1.1),r.position.set(-40+ct()*10,a*.35,-30+ct()*20),r.rotation.y=ct()*3,yt(r)}}function p1(){b.pumpLamps={},b.cisterns={},b.streams={};let n=(e,t,i,s)=>{let r=new Bt({color:13139802,map:He.plaster});nu(t-2.5,i-2,t+2.5,i+2,2.8,r,{s:[t]}),Q(5.6,.2,4.6,8227474,t,2.9,i),Q(1,1.2,.25,3622735,t-1.4,1.3,i-2.25),Q(.3,.1,.1,15658734,t-1.4,1.1,i-2.42);let a=new Oe(new ei(.1,10,8),new Kn({color:3355443}));a.position.set(t-1.6,1.7,i-2.42),b.scene.add(a),b.pumpLamps[e]=a,Q(.5,.4,.35,4545124,t+1.2,1.5,i-2.25),Ht(.15,.15,1.2,6253426,t+3,.6,i-1.2,10),Q(1.6,.12,.12,6253426,t+3.6,1.2,i-1.2);let o=new Oe(new qt(1.4,1.4,1,16,1,!0),Ce(10395294,{side:jt}));o.position.set(t+4.5,.5,i),yt(o);let c=new Oe(new Ns(1.35,16),Ce(5214144));c.rotation.x=-Math.PI/2,c.position.set(t+4.5,.1,i),b.scene.add(c),b.cisterns[e]=c;let l=new Oe(new qt(.1,.16,1.1,8,1,!0),new Kn({color:12575999,transparent:!0,opacity:.7}));l.position.set(t+4.4,.65,i-1.1),l.visible=!1,b.scene.add(l),b.streams[e]=l,Q(.6,1.1,.6,1402304,t+6.5,.55,i),Ki(s,t,4.6,i,{te:"\u0C2E\u0C4B\u0C1F\u0C3E\u0C30\u0C4D \u0C30\u0C42\u0C2E\u0C4D",scale:.6}),b.anchors[`pump_${e}`]={x:t-1.4,z:i-3.2,name:s+" \u2013 starter"},b.anchors[`cistern_${e}`]={x:t+4.5,z:i-2.2,name:"Cistern (fill water can)"}};n("palm",190,60,"Oil palm pump house"),n("mos",172,-6,"Mosambi pump house"),Q(1.2,1.6,1,6323595,160,3.2,-60),Q(.3,4,.3,9276813,159.4,2,-60),Q(.3,4,.3,9276813,160.6,2,-60)}function m1(){let n=[];for(let i=0;i<15;i++)n.push([105,-42+i*6+.6,118]);for(let i=0;i<23;i++)n.push([i===0?75:100,60+i*7.8+.9,i===0?180:226]);let e=new Gt(new qt(.03,.03,1,4).rotateZ(Math.PI/2),Ce(1710618),n.length);n.forEach(([i,s,r],a)=>e.setMatrixAt(a,new it().compose(new C(i,.06,s),new Tn,new C(r,1,1)))),b.scene.add(e),e.computeBoundingSphere(),Q(.12,.12,92,3622735,45,.08,3),Q(.12,.12,180,3622735,-13,.08,148),Q(.12,.12,180,3622735,97,.08,148),Q(130,.12,.12,3622735,110,.08,-48),Q(.12,.12,108,3622735,172,.08,-2),Q(.12,.12,4,3622735,190,.08,56),Q(204,.12,.12,3622735,88,.08,56);let t=(i,s,r,a)=>{Ht(.08,.08,.6,3622735,s,.3,r,8);let o=new Oe(new fs(.22,.04,6,14),new Bt({color:13840175}));o.position.set(s,.65,r),o.rotation.x=Math.PI/2,yt(o),b.valveWheels=b.valveWheels||{},b.valveWheels[i]=o,b.anchors[i]={x:s,z:r-.9,name:a}};t("valve_palm0",-13,56,"Valve \u2013 oil palm west zone"),t("valve_palm1",97,56,"Valve \u2013 oil palm east zone"),t("valve_mos",45,-46,"Valve \u2013 mosambi drip main")}function Ji(n,e,t,i,s,r,a,o,c,l="flat"){let h=new Bt({color:a,map:He.plaster});nu(t-s/2,i-r/2,t+s/2,i+r/2,4,h,c>0?{s:[t]}:{n:[t]},Ce(9255460)),l==="tile"?el(s+.8,r+.8,1.8,t,4,i,0):(Q(s+.6,.3,r+.6,12432548,t,4.1,i),Q(s+.6,.6,.15,12432548,t,4.5,i+(c>0?-r/2-.25:r/2+.25)));let d=Q(s*.7,.08,1.6,c>0?2001125:15022389,t,3.2,i+(c>0?-r/2-.8:r/2+.8));d.rotation.x=c>0?.2:-.2,tu(n,e,t,i+(c>0?-r/2-2.4:r/2+2.4),c>0?0:Math.PI,Math.min(s,6.5),["#1565c0","#2e7d32","#6a1b9a","#c62828","#ef6c00"][Math.floor(Math.abs(t))%5]),b.anchors[o]={x:t,z:i+(c>0?-r/2-1.3:r/2+1.3),name:n,te:e}}function g1(){Ji("Fruit Centre","\u0C2A\u0C02\u0C21\u0C4D\u0C32 \u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C46\u0C1F\u0C4D",345,-50,12,10,16045453,"fruit",1),Ji("Oil Palm Centre","\u0C06\u0C2F\u0C3F\u0C32\u0C4D \u0C2A\u0C3E\u0C2E\u0C4D \u0C15\u0C47\u0C02\u0C26\u0C4D\u0C30\u0C02",368,-50,12,10,13166281,"opc",1),Ji("Market Yard","\u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C46\u0C1F\u0C4D \u0C2F\u0C3E\u0C30\u0C4D\u0C21\u0C4D",392,-50,14,10,16769202,"yard",1,"tile"),Ji("Fertilizer & Seeds","\u0C0E\u0C30\u0C41\u0C35\u0C41\u0C32 \u0C26\u0C41\u0C15\u0C3E\u0C23\u0C02",414,-50,10,9,11789820,"fert",1),Ji("Rythu Vedika","\u0C30\u0C48\u0C24\u0C41 \u0C35\u0C47\u0C26\u0C3F\u0C15",436,-50,12,9,16774557,"vedika",1,"tile"),Ji("Tractor Showroom","\u0C1F\u0C4D\u0C30\u0C3E\u0C15\u0C4D\u0C1F\u0C30\u0C4D \u0C37\u0C4B\u0C30\u0C42\u0C2E\u0C4D",345,-79,14,10,16764370,"dealer",-1),Ji("Grameen Bank","\u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C40\u0C23 \u0C2C\u0C4D\u0C2F\u0C3E\u0C02\u0C15\u0C41",368,-79,11,9,13747433,"bank",-1),Ji("Labour Adda","\u0C15\u0C42\u0C32\u0C40 \u0C05\u0C21\u0C4D\u0C21\u0C3E",390,-79,10,8,14142664,"labour",-1,"tile"),Ji("Petrol Bunk","\u0C2A\u0C46\u0C1F\u0C4D\u0C30\u0C4B\u0C32\u0C4D \u0C2C\u0C02\u0C15\u0C4D",412,-79,10,8,16774557,"fuel",-1),Ji("Kirana Store","\u0C15\u0C3F\u0C30\u0C3E\u0C23\u0C3E",432,-79,9,8,12968357,"kirana",-1,"tile");let n=Ce(12168600),e=Ce(9405553);for(let o of[-1,1])Q(1.3,8,1.3,n,324,4,-64+o*5.2),Q(1.7,.5,1.7,e,324,.25,-64+o*5.2),Q(1.6,.4,1.6,e,324,7.2,-64+o*5.2);Q(1.4,.8,12.6,n,324,8.4,-64),Q(1.6,.35,13.2,e,324,8.95,-64);for(let o of[-1,1]){let c=new Oe(new ei(.5,8,6),n);c.scale.set(1,.7,1.4),c.position.set(324,9.6,-64+o*4),yt(c);let l=Ht(.12,.15,.8,n,324,10.1,-64+o*4.6,6);l.rotation.x=o*.4}let t=new Oe(new gr(.8,1.6,4),n);t.position.set(324,10,-64),yt(t),Ki("Welcome \u2013 Ramapuram",324,12,-64,{te:"\u0C30\u0C3E\u0C2E\u0C3E\u0C2A\u0C41\u0C30\u0C02 \u2013 \u0C38\u0C4D\u0C35\u0C3E\u0C17\u0C24\u0C02",scale:.8}),Q(7,3.4,7,16117730,462,1.7,-46),Q(7.4,.4,7.4,14172949,462,3.6,-46);for(let o=0;o<5;o++)Q(5-o*.9,.9,5-o*.9,o%2?15771200:16171626,462,4.2+o*.9,-46);let i=new Oe(new ei(.4,10,8),Ce(16761095));i.position.set(462,8.9,-46),yt(i),Ht(.06,.06,9,12434877,457.5,4.5,-50.5,6);let s=new Oe(new wi(1.6,1),Ce(16740096,{side:jt}));s.position.set(458.3,8.4,-50.5),b.scene.add(s),b.flag=s;for(let[o,c]of[[458,-52],[466,-52]]){let l=new bt;[15277667,16771899,10233776,16750592,5025616].forEach((h,d)=>{let u=new Oe(new qt(.6-d*.11,.7-d*.11,.25,14),Ce(h));u.position.y=.15+d*.25,yt(u,l)}),l.position.set(o,0,c),b.scene.add(l)}Ki("Temple",462,11,-46,{te:"\u0C26\u0C47\u0C35\u0C3E\u0C32\u0C2F\u0C02",scale:.6}),Q(4,2.6,3,16764092,450,1.3,-78),Q(4.6,.15,4,15022389,450,2.8,-77.6);for(let o of[-1,1])Q(2,.45,.5,7162931,450+o*1.4,.25,-75.5);tu("Chai","\u0C1F\u0C40 \u0C15\u0C4A\u0C1F\u0C4D\u0C1F\u0C41",450,-76,Math.PI,2.4,"#e65100"),b.anchors.chai={x:450,z:-75,name:"Tea stall",te:"\u0C1F\u0C40 \u0C15\u0C4A\u0C1F\u0C4D\u0C1F\u0C41"};let r=new Oe(new zi(7,1),Ce(4090668,{map:He.leaf}));r.scale.y=.6,r.position.set(478,8,-54),yt(r),Ht(.8,1.2,6,6111287,478,3,-54,10),Ht(4,4,.6,12432548,478,.3,-54,16),Ht(5,5,4,14737632,500,18,-95,16),Q(10.2,.6,10.2,2001125,500,16,-95);for(let[o,c]of[[-3,-3],[3,-3],[-3,3],[3,3]])Q(.5,16,.5,12434877,500+o,8,-95+c);Ki("Mission Bhagiratha",500,22,-95,{te:"\u0C2E\u0C3F\u0C37\u0C28\u0C4D \u0C2D\u0C17\u0C40\u0C30\u0C25",scale:.7});let a=[16301008,11722715,16775620,14794471,16764092,14478792];for(let o=0;o<18;o++){let c=444+o%6*12,l=o<6?-28:o<12?-100:-118,h=new Bt({color:a[o%6],map:He.plaster});Q(8,3.2,7,h,c,1.6,l),Q(8.1,.6,7.1,9255460,c,.3,l),Q(1.2,2.2,.2,3046706,c,1.1,l+(o<6?-3.55:3.55)),o%2?el(8.6,7.6,1.6,c,3.2,l,0):Q(8.4,.3,7.4,10395294,c,3.3,l);let d=Vn(3,3,new Kn({map:He.rangoli,transparent:!0,depthWrite:!1}),c,l+(o<6?-5.5:5.5),.07);d.receiveShadow=!1}}function x1(n){let e=new zi(1,1),t=new qt(.3,.45,1,6),i=[];for(let d=0;d<(n>0?220:110);d++){let u=-330+ct()*900,f=-330+ct()*620;u>-40&&u<225&&f>-60&&f<250||u>-240&&u<5&&f<-50&&f>-215||u>-220&&u<-80&&f>-52&&f<20||u>315&&u<520&&f>-130&&f<-20||u>-40&&u<35&&f>-35&&f<15||Math.abs(f+64)<9||Math.abs(f+207)<7||i.push([u,f,3+ct()*4])}let s=Ce(16777215,{map:He.leaf}),r=new Gt(e,s,i.length*2),a=new Gt(t,Ce(6112562),i.length),o=new it,c=new Fe,l=new Tn;i.forEach(([d,u,f],g)=>{o.compose(new C(d,f*1.3,u),l,new C(f,f*.75,f)),r.setMatrixAt(g*2,o),o.compose(new C(d+f*.5,f*1.55,u-f*.3),l,new C(f*.7,f*.55,f*.7)),r.setMatrixAt(g*2+1,o),c.setHSL(.25+ct()*.07,.42,.3+ct()*.08),r.setColorAt(g*2,c),r.setColorAt(g*2+1,c),o.compose(new C(d,f*.5,u),l,new C(f*.45,f,f*.45)),a.setMatrixAt(g,o)}),yt(r),yt(a),r.computeBoundingSphere(),a.computeBoundingSphere();let h=new ds(1,1);for(let d=0;d<22;d++){let u=new Oe(h,Ce(10393228)),f=2+ct()*6;u.scale.set(f,f*.7,f),u.position.set(-300+ct()*250,f*.4,260+ct()*80),u.rotation.y=ct()*3,yt(u)}for(let d=0;d<12;d++){let u=new Oe(new gr(60+ct()*60,30+ct()*40,7),Ce(8027482));u.position.set(-500+d*130,10,480+ct()*80),b.scene.add(u)}}function y1(n){if(n===0)return;let e=n>1?9e3:5e3,t=new wi(.9,.6);t.translate(0,.3,0);let i=t.clone().rotateY(Math.PI/2),s=Ir([t,i]),r=new Gt(s,new Bt({map:He.grassBlade,alphaTest:.45,side:jt}),e),a=new it,o=new Fe,c=new Tn,l=0,h=(d,u)=>d>-14&&d<14&&u>-12&&u<10||Math.abs(u+64)<5||Math.abs(d+32)<3&&u>-64||d>-30&&d<34&&u>-26&&u<-11||d>-216&&d<-20&&u>-201&&u<-70||d>-216&&d<-84&&u>-49&&u<16;for(let d=0;d<e*3&&l<e;d++){let u=-260+ct()*520,f=-230+ct()*470;if(h(u,f))continue;let g=.6+ct()*1.1;a.compose(new C(u,0,f),c.setFromEuler(new Jn(0,ct()*3,0)),new C(g,g*(.7+ct()*.7),g)),r.setMatrixAt(l,a),o.setHSL(.14+ct()*.1,.35+ct()*.2,.45+ct()*.15),r.setColorAt(l++,o)}r.count=l,b.scene.add(r),r.computeBoundingSphere()}var Nt=new it,si=new Tn,ri=new C,Pi=new C,Rn=new Fe,tl=new Jn,H0=14;function _1(){let n=[],e=nl(5);for(let[i,s,r,a]of[[0,0,0,1],[.55,-.15,.3,.72],[-.5,-.1,-.35,.75],[.1,.45,-.2,.68],[-.3,-.2,.55,.62]]){let o=new zi(a,1),c=o.attributes.position;for(let l=0;l<c.count;l++){let h=.85+e()*.3;c.setXYZ(l,c.getX(l)*h,c.getY(l)*h,c.getZ(l)*h)}o.translate(i,s,r),n.push(o)}let t=Ir(n);return t.computeVertexNormals(),t}function v1(){let n=B.mos.length;b.mosCanopy=new Gt(_1(),Ce(16777215,{map:He.leaf}),n);let e=Ir([new qt(.08,.13,1,6).translate(0,.5,0),new qt(.04,.07,.8,5).rotateZ(.6).translate(.22,1.1,0),new qt(.04,.07,.8,5).rotateZ(-.6).translate(-.22,1.1,0)]);b.mosTrunk=new Gt(e,Ce(7162931),n),b.mosBasin=new Gt(new Ns(1,14),Ce(16777215),n),b.mosFruit=new Gt(new zi(.11,1),Ce(16777215),n*H0),b.mosFlower=new Gt(new zi(.07,0),new Kn({color:16777215}),n*10),yt(b.mosCanopy,b.scene,mi>0),yt(b.mosTrunk,b.scene,mi>1),b.scene.add(b.mosBasin,b.mosFruit,b.mosFlower),b.mosBasin.receiveShadow=!!mi,js(!0)}function js(n){let e=nl(11),t=0,i=0;B.mos.forEach((s,r)=>{let a=.8+Math.min(1.6,s.age/365/4)*.75,o=1;n&&(Nt.compose(ri.set(s.x,0,s.z),si.setFromEuler(tl.set(0,r*1.7,0)),Pi.set(1,o,1)),b.mosTrunk.setMatrixAt(r,Nt),Nt.compose(ri.set(s.x,o+a*.75,s.z),si.setFromEuler(tl.set(0,r*2.3,0)),Pi.set(a,a*.9,a)),b.mosCanopy.setMatrixAt(r,Nt),si.setFromAxisAngle(ri.set(1,0,0),-Math.PI/2),Nt.compose(ri.set(s.x,.05,s.z),si,Pi.set(1.4,1.4,1)),b.mosBasin.setMatrixAt(r,Nt));let c=s.health/100,l=s.moisture<.25;if(Rn.setRGB(.2+(1-c)*.5+(l?.1:0),.42+c*.18-(l?.06:0),.14+(1-c)*.05),b.mosCanopy.setColorAt(r,Rn),Rn.setRGB(s.moisture>.55?.33:.55,s.moisture>.55?.22:.33,s.moisture>.55?.14:.2).lerp(new Fe(.35,.5,.2),Math.min(1,s.weeds/80)),b.mosBasin.setColorAt(r,Rn),qi(s)){let h=Math.min(H0,Math.ceil(s.fruits/45)),d=$s(s);for(let u=0;u<h;u++){let f=e()*Math.PI*2,g=e()*1.1-.45,_=.6+Math.min(1,s.fw/220)*1;Nt.compose(ri.set(s.x+Math.cos(f)*a*Math.cos(g)*1.05,o+a*.75+Math.sin(g)*a*.85,s.z+Math.sin(f)*a*Math.cos(g)*1.05),si.identity(),Pi.set(_,_,_)),b.mosFruit.setMatrixAt(t,Nt),b.mosFruit.setColorAt(t,Rn.set(d?14271798:7774254)),t++}}else if(s.stage===1)for(let h=0;h<10;h++){let d=e()*6.28,u=e();Nt.compose(ri.set(s.x+Math.cos(d)*a*1.02,o+a*.6+u*a*.7,s.z+Math.sin(d)*a*1.02),si.identity(),Pi.set(1,1,1)),b.mosFlower.setMatrixAt(i++,Nt)}}),b.mosFruit.count=t,b.mosFlower.count=i;for(let s of[b.mosCanopy,b.mosBasin,b.mosFruit])s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0);if(b.mosTrunk.instanceMatrix.needsUpdate=!0,b.mosFlower.instanceMatrix.needsUpdate=!0,n)for(let s of[b.mosCanopy,b.mosTrunk,b.mosBasin])s.computeBoundingSphere();b.mosFruit.computeBoundingSphere(),b.mosFlower.computeBoundingSphere()}function O0(n,e,t,i){let r=[],a=[],o=[],c=0,l=0;for(let d=0;d<=10;d++){let u=d/10,f=e-t*u*u,g=i*(.25+.75*Math.sin(Math.min(1,u*1.15)*Math.PI*.95));d&&(c+=Math.cos(f)*n/10,l+=Math.sin(f)*n/10);let _=g*.28;if(r.push(-g/2,l+_,c,0,l,c,g/2,l+_,c),a.push(0,u,.5,u,1,u),d){let m=(d-1)*3,p=d*3;o.push(m,p,m+1,p,p+1,m+1,m+1,p+1,m+2,p+1,p+2,m+2)}}let h=new wt;return h.setAttribute("position",new nt(r,3)),h.setAttribute("uv",new nt(a,2)),h.setIndex(o),h.computeVertexNormals(),h}function b1(){let n=[],e=nl(9),t=22;for(let i=0;i<t;i++){let s=i/t,r=1.25-s*1.35,a=3.4+(1-Math.abs(s-.45))*1.6,o=O0(a,r,.9+s*.6,1.5);o.rotateY(i*2.39996+e()*.2),o.translate(0,.1+(1-s)*.5,0),n.push(o)}for(let i=0;i<3;i++){let s=O0(1.6,1.45,.1,.4);s.rotateY(i*2.1),s.translate(0,.5,0),n.push(s)}return Ir(n)}b.focus={value:new C};function M1(n){return n.onBeforeCompile=e=>{e.uniforms.uFocus=b.focus,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
      #ifdef USE_INSTANCING
      vWP = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
      #else
      vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;
      #endif`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
uniform vec3 uFocus;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      {
        vec3 a = cameraPosition, b = uFocus + vec3(0.0, 1.0, 0.0), ab = b - a;
        float t = clamp(dot(vWP - a, ab) / max(dot(ab, ab), 1e-3), 0.0, 1.0);
        float d = distance(vWP, a + ab * t);
        float lim = t < 0.97 ? 2.2 : 0.0;
        float n = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453);
        if (d < lim && n > (d - 1.0) / 1.2) discard;
        if (distance(vWP, a) < 2.5) discard;
      }`)},n}function S1(){let n=B.palms.length,e=new qt(.42,.55,1,9);e.translate(0,.5,0);let t=Ce(16777215,{map:He.trunk.clone()});t.map.repeat.set(2,1),t.map.needsUpdate=!0,b.palmTrunk=new Gt(e,t,n),b.palmCrown=new Gt(b1(),M1(new Bt({map:He.frond,alphaTest:.35,side:jt})),n);let i=new ds(.38,1),s=i.attributes.position;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)*1.25);b.palmBunch=new Gt(i,Ce(16777215),n*4),b.palmBasin=new Gt(new Ns(2,14),Ce(16777215),n),b.palmStack=new Gt(new jn(6,.25,1.2),Ce(8022586),n),yt(b.palmTrunk,b.scene,mi>0),yt(b.palmCrown,b.scene,mi>1,!1),yt(b.palmBunch,b.scene,!1),b.scene.add(b.palmBasin,b.palmStack),b.palmBasin.receiveShadow=!!mi,Qs(!0)}function Qs(n){let e=0;B.palms.forEach((t,i)=>{let s=t.age/365,r=.5+Math.max(0,s-2)*.45,a=.75+Math.min(1.3,s/5.5),o=i*2654435761%360*Math.PI/180;n&&(Nt.compose(ri.set(t.x,0,t.z),si.setFromEuler(tl.set(0,o,0)),Pi.set(1,r,1)),b.palmTrunk.setMatrixAt(i,Nt),Nt.compose(ri.set(t.x,r,t.z),si.setFromEuler(tl.set((i%7-3)*.015,o,(i%5-2)*.015)),Pi.set(a,a,a)),b.palmCrown.setMatrixAt(i,Nt),si.setFromAxisAngle(ri.set(1,0,0),-Math.PI/2),Nt.compose(ri.set(t.x,.05,t.z),si,Pi.set(1,1,1)),b.palmBasin.setMatrixAt(i,Nt),Nt.compose(ri.set(t.x+4.5,.12,t.z+3.9),si.identity(),Pi.set(.8,1,1)),b.palmStack.setMatrixAt(i,Nt));let c=t.health/100;Rn.setRGB(.32+(1-c)*.5,.52+c*.2,.24),b.palmCrown.setColorAt(i,Rn),Rn.setRGB(t.moisture>.55?.22:.38,t.moisture>.55?.18:.31,.14).lerp(new Fe(.35,.5,.2),Math.min(1,t.weeds/80)),b.palmBasin.setColorAt(i,Rn),[...t.ripe.map(h=>h>7?2:1),...t.bunches.filter(h=>h>70).map(()=>0)].slice(0,4).forEach((h,d)=>{let u=o+d*1.6;Nt.compose(ri.set(t.x+Math.cos(u)*.6,r+.15,t.z+Math.sin(u)*.6),si.identity(),Pi.set(1,1,1)),b.palmBunch.setMatrixAt(e,Nt),b.palmBunch.setColorAt(e,Rn.set(h===1?14698778:h===2?9054736:2825506)),e++})}),b.palmBunch.count=e;for(let t of[b.palmCrown,b.palmBasin,b.palmBunch])t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0);if(b.palmTrunk.instanceMatrix.needsUpdate=!0,b.palmStack.instanceMatrix.needsUpdate=!0,n)for(let t of[b.palmCrown,b.palmTrunk,b.palmBasin,b.palmStack])t.computeBoundingSphere();b.palmBunch.computeBoundingSphere()}var V0=9;function w1(){b.plotTiles=[],b.plotCrops=[],b.plotFlood=[],b.plotCropKey=[];let n=zt/8,e=(()=>{let t=new wi(1.6,1);t.translate(0,.5,0);let i=t.clone().rotateY(Math.PI/2),s=t.clone().rotateY(Math.PI/4);return Ir([t,i,s])})();B.plots.forEach((t,i)=>{let s=new Gt(new wi(n*.99,n*.99).rotateX(-Math.PI/2),Ce(16777215,{map:He.furrow}),64);s.receiveShadow=!!mi;for(let o=0;o<64;o++){let c=o%8,l=Math.floor(o/8);Nt.makeTranslation(t.x+(c+.5)*n,.05,t.z+(l+.5)*n),s.setMatrixAt(o,Nt)}let r=new Gt(e,new Bt({map:He.paddy,alphaTest:.4,side:jt}),64*V0);b.scene.add(s,r),s.computeBoundingSphere(),b.plotTiles.push(s),b.plotCrops.push(r),b.plotCropKey.push("");let a=Vn(zt,zt,Ce(6000565,{transparent:!0,opacity:.45}),t.x+zt/2,t.z+zt/2,.14);if(a.visible=!1,a.receiveShadow=!1,b.plotFlood.push(a),Q(zt+2,.4,1,9271893,t.x+zt/2,.2,t.z-1),Q(1,.4,zt+2,9271893,t.x-1,.2,t.z+zt/2),tu(t.id,t.owner==="nbr"?"\u0C2A\u0C4A\u0C30\u0C41\u0C17\u0C41 \u0C2A\u0C4A\u0C32\u0C02":"\u0C15\u0C4C\u0C32\u0C41 \u0C2A\u0C4A\u0C32\u0C02",t.x+4,t.z-2.5,0,2.6,t.owner==="nbr"?"#6d4c41":"#2e7d32"),t.owner!=="nbr"){let o=t.x+zt/2,c=t.z+1.5;Q(1.4,1,.3,5533306,o,.5,c-2.8),b.anchors[`gate_${i}`]={x:o,z:c,name:`Canal gate ${t.id}`}}}),b.tileHL=new Oe(new ga(n*.62,n*.7,4,1).rotateX(-Math.PI/2).rotateY(Math.PI/4),new Kn({color:16769126,transparent:!0,opacity:.8,depthWrite:!1})),b.tileHL.visible=!1,b.scene.add(b.tileHL),Ii()}function Ii(){let n=zt/8,e=nl(3);B.plots.forEach((t,i)=>{let s=b.plotTiles[i],r=b.plotCrops[i],a=0,o=Math.min(1,t.moisture),c=Tr[t.crop],l=t.crop||"";b.plotCropKey[i]!==l&&c&&(r.material.map=He[t.crop]||He.paddy,r.material.needsUpdate=!0,b.plotCropKey[i]=l);for(let h=0;h<64;h++){let d=t.soil[h],u=t.sown[h],f=t.cut[h];if(f?Rn.setRGB(.72,.62,.38):d>=2?Rn.setRGB(.42-o*.16,.3-o*.11,.2-o*.06):d===1?Rn.setRGB(.5-o*.16,.38-o*.11,.26-o*.06):Rn.setRGB(.62-o*.1,.58-o*.08,.36).lerp(new Fe(.42,.55,.25),Math.min(1,t.weeds/90)),u&&!f&&Rn.multiplyScalar(.85),s.setColorAt(h,Rn),u&&!f&&c&&(t.stage==="Growing"||t.stage==="Ready")){let g=h%8,_=Math.floor(h/8),m=t.crop==="maize"?2.4:t.crop==="cotton"?1.4:t.crop==="paddy"?1:.6,p=.08+t.growth*m,y=new Fe(1,1,1);t.stage==="Ready"&&(t.crop==="paddy"||t.crop==="maize")?y.setRGB(1.25,1.05,.55):t.growth>.8&&t.crop==="paddy"&&y.setRGB(1.15,1.08,.7),y.lerp(new Fe(.9,.8,.5),(1-t.health/100)*.6);for(let T=0;T<V0;T++){let M=(T%3+.5)/3,R=(Math.floor(T/3)+.5)/3,E=(e()-.5)*.25;Nt.compose(ri.set(t.x+(g+M+E*.3)*n,.05,t.z+(_+R)*n),si.setFromEuler(tl.set(0,e()*3,0)),Pi.set(n/3*1.05,p,n/3*1.05)),r.setMatrixAt(a,Nt),r.setColorAt(a++,y)}}}r.count=a,s.instanceColor.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),b.plotFlood[i].visible=t.moisture>1||t.gate&&Zi()&&t.owner!=="nbr"})}function iu(n,e){if(!n){b.tileHL.visible=!1;return}let t=zt/8;b.tileHL.visible=!0,b.tileHL.position.set(n.x+(e%8+.5)*t,.2,n.z+(Math.floor(e/8)+.5)*t)}var il=[12986408,1402304,3046706,15690752,4342338];function Qh(n){let e=new bt,t=Ce(4545124),i=Ce(15690752),s=Ce(1402304);if(n==="cultivator"){Q(2.2,.15,.4,t,0,.6,0,e);for(let r=0;r<9;r++){let a=Q(.06,.6,.12,2503224,-1+r*.25,.3,r%2?.2:-.1,e);a.rotation.x=-.4}}else if(n==="rotavator")Q(2.2,.6,.8,i,0,.5,0,e),Q(.4,.5,.4,t,0,.95,.2,e);else if(n==="seeddrill"){Q(2.4,.7,.7,s,0,1,0,e);for(let r=0;r<9;r++)Q(.05,.7,.05,2503224,-1.1+r*.27,.35,.1,e);Ht(.3,.3,2.4,3622735,0,.3,-.35,10,e).rotation.z=Math.PI/2}else if(n==="sprayer"){Ht(.6,.6,1.2,16635957,0,1.1,0,14,e),Q(6,.08,.08,t,0,1,-.6,e);for(let r=0;r<12;r++)Q(.04,.2,.04,2503224,-2.8+r*.5,.88,-.6,e)}else if(n==="harvester"){Q(2.8,.8,1.2,3046706,0,.6,0,e);let r=Ht(.35,.35,2.6,16635957,0,1,-.4,8,e);r.rotation.z=Math.PI/2,e.userData.reel=r,Q(.4,1.6,.4,3046706,.9,1.6,.4,e)}else if(n==="trailer"){Q(2,.8,3.2,s,0,1,0,e),Q(.1,.1,1.5,2236962,0,.65,2.1,e);let r=Ht(.45,.45,2.3,2236962,0,.45,.2,12,e);r.rotation.z=Math.PI/2;let a=new Oe(new ds(.9,0),Ce(11878430));a.scale.set(1,.5,1.4),a.position.y=1.45,a.visible=!1,e.add(a),e.userData.cargo=a}return e}function T1(){let n=new bt;b.tractorMat=new Bt({color:il[0]});let e=b.tractorMat,t=Ce(2236962);Q(1.3,.95,2.4,e,0,1.15,.5,n),Q(1.36,.25,.3,10395294,0,1,1.72,n),Q(1.5,.25,1.2,e,0,1.6,-.9,n);for(let h of[-1,1]){let d=Q(.55,.1,1.4,e,h*.95,1.65,-.95,n);d.rotation.z=h*.2}Q(.9,.9,.12,Ce(10076896,{transparent:!0,opacity:.45}),0,2.25,-.3,n),Q(1.6,.1,1.6,e,0,2.8,-.9,n);for(let h of[-.7,.7])for(let d of[-.2,-1.6])Q(.07,1.2,.07,t,h,2.2,d,n);Q(.6,.55,.6,Ce(4073251),0,1.95,-1.15,n),Ht(.04,.05,1.3,3355443,.45,2.1,1.2,6,n);let i=(h,d,u,f)=>{let g=new Oe(new qt(h,h,d,16),t);g.rotation.z=Math.PI/2,g.position.set(u,h,f),yt(g,n);let _=new Oe(new qt(h*.5,h*.5,d+.02,10),Ce(16635957));return _.rotation.z=Math.PI/2,_.position.copy(g.position),yt(_,n),g};n.userData.wheels=[i(.85,.5,-.95,-1),i(.85,.5,.95,-1),i(.45,.3,-.72,1.4),i(.45,.3,.72,1.4)];let s=Lr({shirt:16119285});s.position.set(0,1.1,-1.1),s.userData.legs.forEach(h=>h.rotation.x=-1.4),s.visible=!1,n.add(s),n.userData.driver=s,n.userData.impl={};for(let h of["cultivator","rotavator","seeddrill","sprayer","trailer"]){let d=Qh(h);d.position.set(0,0,h==="trailer"?-4.2:-2.5),d.visible=!1,n.add(d),n.userData.impl[h]=d}let r=Qh("harvester");r.position.set(0,0,2.6),r.visible=!1,n.add(r),n.userData.impl.harvester=r,b.tractor=n,b.scene.add(n),b.parked={};let a=30;for(let h of["cultivator","rotavator","seeddrill","sprayer","harvester"]){let d=Qh(h);d.position.set(a,0,-1),d.rotation.y=Math.PI/2,d.visible=!1,b.scene.add(d),b.parked[h]=d,a+=3.2}let o=Qh("trailer");o.position.set(24,0,6),o.rotation.y=Math.PI/2,b.scene.add(o),b.parked.trailer=o;let c=60,l=new wt;l.setAttribute("position",new un(new Float32Array(c*3),3)),b.dust=new pr(l,new Ds({color:10914404,size:.5,transparent:!0,opacity:.55,depthWrite:!1})),b.dust.userData={life:new Float32Array(c),i:0},b.scene.add(b.dust)}function W0(n,e){let t=b.dust,i=t.geometry.attributes.position.array,s=t.userData,r=s.i++%s.life.length;i[r*3]=n+(Math.random()-.5)*2,i[r*3+1]=.3,i[r*3+2]=e+(Math.random()-.5)*2,s.life[r]=1}function E1(n){let e=b.dust,t=e.geometry.attributes.position.array,i=e.userData;for(let s=0;s<i.life.length;s++){if(i.life[s]<=0){t[s*3+1]=-50;continue}i.life[s]-=n*.7,t[s*3+1]+=n*1.2}e.geometry.attributes.position.needsUpdate=!0}function A1(){b.player=Lr({}),b.scene.add(b.player),b.ring=new Oe(new ga(1.1,1.35,24).rotateX(-Math.PI/2),new Kn({color:16769126,transparent:!0,opacity:.85})),b.ring.visible=!1,b.scene.add(b.ring)}function R1(){let e=new wt,t=new Float32Array(2500*3);for(let i=0;i<2500;i++)t[i*3]=(Math.random()-.5)*80,t[i*3+1]=Math.random()*40,t[i*3+2]=(Math.random()-.5)*80;e.setAttribute("position",new un(t,3)),b.rain=new pr(e,new Ds({color:11191517,size:.12,transparent:!0,opacity:.7})),b.rain.visible=!1,b.scene.add(b.rain)}var Js=n=>new Fe(n),Ks={dayTop:Js(4162508),dayHor:Js(13623530),duskTop:Js(3689082),duskHor:Js(15900774),nightTop:Js(396056),nightHor:Js(1713728),rainTop:Js(6122102),rainHor:Js(10134700)};function bf(n,e,t,i){let{doy:s}=Yi(Xe()),r=$d(s),a=Ri(),o=Math.min(1,Math.max(0,(a-r.rise+.5)/1.2))*Math.min(1,Math.max(0,(r.set+.5-a)/1.2)),c=(a-r.rise)/(r.set-r.rise)*Math.PI,l=Math.cos(c),h=Math.sin(c);b.sun.position.set(e.x+l*120,Math.max(10,h*160),e.z-50),b.sun.target.position.set(e.x,0,e.z);let d=B.weather.cloud,u=Math.max(0,1-Math.abs(a-r.set)/1,1-Math.abs(a-r.rise)/1);b.sun.intensity=(.3+1.9*o)*(1-d*.5),b.sun.color.setRGB(1,.92-u*.25,.82-u*.4),b.hemi.intensity=.5+.8*o;let f=Ks.nightTop.clone().lerp(Ks.dayTop,o).lerp(Ks.duskTop,u*.6*o).lerp(Ks.rainTop,d*.7*o),g=Ks.nightHor.clone().lerp(Ks.dayHor,o).lerp(Ks.duskHor,u*.8*Math.max(o,.3)).lerp(Ks.rainHor,d*.6*o);b.skyMat.uniforms.top.value.copy(f),b.skyMat.uniforms.hor.value.copy(g),b.skyMat.uniforms.sunDir.value.set(l,h,-.3),b.skyMat.uniforms.glow.value=1-d*.7,b.scene.fog.color.copy(g);let _=i||e;b.sky.position.set(_.x,0,_.z),b.stars.position.copy(b.sky.position),b.stars.material.opacity=Math.max(0,1-o*3)*(1-d);let m=performance.now()/1e3;for(let p of b.clouds)p.position.x+=n*(3+B.weather.wind*.3),p.position.x>750&&(p.position.x=-650),p.material.opacity=(.35+d*.6)*(.25+o*.75),p.material.color.setScalar(.5+o*.5-d*.2);if(b.birds.visible=o>.5&&!t,b.birds.visible&&(b.birds.position.set(e.x+Math.cos(m*.05)*120,35+Math.sin(m*.3)*4,e.z+Math.sin(m*.05)*120),b.birds.rotation.y=-m*.05,b.birds.children.forEach((p,y)=>p.scale.y=.6+Math.sin(m*8+y)*.5)),b.rain.visible=t,t){b.rain.position.set(e.x,0,e.z);let p=b.rain.geometry.attributes.position.array;for(let y=1;y<p.length;y+=3)p[y]-=n*28,p[y]<0&&(p[y]+=40);b.rain.geometry.attributes.position.needsUpdate=!0}for(let p of["palm","mos"]){let y=Xs(p),T=B.pumps[p];b.pumpLamps[p].material.color.set(T.broken?16724016:y?3211104:5583667);let M=b.cisterns[p];M.position.y=y?.75+Math.sin(m*3)*.03:Math.max(.1,M.position.y-n*.05),b.streams[p].visible=y,y&&(b.streams[p].scale.x=1+Math.sin(m*20)*.1)}return b.valveWheels&&(b.valveWheels.valve_palm0.material.color.set(B.pumps.palm.valves[0]?3046706:13840175),b.valveWheels.valve_palm1.material.color.set(B.pumps.palm.valves[1]?3046706:13840175),b.valveWheels.valve_mos.material.color.set(B.pumps.mos.valves[0]?3046706:13840175)),b.canalWater.material.opacity=Zi()?.92:.3,Zi()&&(b.canalTex.offset.x-=n*.15),b.flag&&(b.flag.rotation.y=Math.sin(m*2)*.3),E1(n),b.tractor.userData.impl.harvester.visible&&(b.tractor.userData.impl.harvester.userData.reel.rotation.x+=n*4),b.sun.castShadow&&b.sun.shadow.camera.updateProjectionMatrix(),o}var ae=null,Mf,bs,Ms,Dr,gt={musicVol:.55,sfxVol:.8,on:!0,mood:"day",files:{},fileEl:null,started:!1},ru=gt;function Y0(n){var o,c,l;if(Object.assign(gt,{musicVol:(o=n.musicVol)!=null?o:.55,sfxVol:(c=n.sfxVol)!=null?c:.8,on:(l=n.music)!=null?l:!0}),ae)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;ae=new e,Mf=ae.createGain(),Mf.connect(ae.destination);let t=ae.createDynamicsCompressor();t.connect(Mf),bs=ae.createGain(),bs.connect(t),Ms=ae.createGain(),Ms.connect(t);let i=ae.createConvolver(),s=ae.sampleRate*1.6,r=ae.createBuffer(2,s,ae.sampleRate);for(let h=0;h<2;h++){let d=r.getChannelData(h);for(let u=0;u<s;u++)d[u]=(Math.random()*2-1)*Math.pow(1-u/s,3)}i.buffer=r,gt.rev=ae.createGain(),gt.rev.gain.value=.28,gt.rev.connect(i),i.connect(bs),Dr=ae.createBuffer(1,ae.sampleRate*2,ae.sampleRate);let a=Dr.getChannelData(0);for(let h=0;h<a.length;h++)a[h]=Math.random()*2-1;au(),C1(),setInterval(D1,90),B1()}function Z0(){ae&&ae.state!=="running"&&ae.resume()}function au(){ae&&(bs.gain.setTargetAtTime(gt.on?gt.musicVol*.9:0,ae.currentTime,.3),Ms.gain.setTargetAtTime(gt.sfxVol,ae.currentTime,.1),gt.fileEl&&(gt.fileEl.volume=gt.on?gt.musicVol:0))}function C1(){for(let n of["day","evening","night"]){let e=new Audio;e.preload="auto",e.loop=!0,e.src=`music/${n}.mp3`,e.addEventListener("canplaythrough",()=>{gt.files[n]=e},{once:!0}),e.addEventListener("error",()=>{},{once:!0})}}function J0(n){if(n===gt.mood&&gt.started)return;gt.mood=n,gt.started=!0,gt.fileEl&&(gt.fileEl.pause(),gt.fileEl=null);let e=gt.files[n];e&&(gt.fileEl=e,e.currentTime=0,e.volume=gt.on?gt.musicVol:0,e.play().catch(()=>{}))}var su=146.83,P1=[0,2,4,7,9],I1=n=>su*Math.pow(2,n/12),sl=0,Sf=0,er=[],wf=0,rl=7,al=null,L1={day:100,evening:84,night:64,festival:118};function D1(){if(!ae||ae.state!=="running"||!gt.on||gt.fileEl)return;let n=60/L1[gt.mood]/2;for(sl<ae.currentTime&&(sl=ae.currentTime+.05),al||N1();sl<ae.currentTime+.3;)F1(Sf,sl,n),sl+=n,Sf=(Sf+1)%16}function N1(){al=[];for(let[n,e]of[[su/2,.05],[su*.75,.03],[su,.035]]){let t=ae.createOscillator(),i=ae.createBiquadFilter(),s=ae.createGain(),r=ae.createOscillator(),a=ae.createGain();t.type="sawtooth",t.frequency.value=n,i.type="lowpass",i.frequency.value=700,i.Q.value=3,r.frequency.value=.07+Math.random()*.05,a.gain.value=300,r.connect(a),a.connect(i.frequency),s.gain.value=e,t.connect(i),i.connect(s),s.connect(bs),s.connect(gt.rev),t.start(),r.start(),al.push(s)}}function F1(n,e,t){let i=gt.mood,s=i==="night";if(al&&n===0&&al.forEach((a,o)=>a.gain.setTargetAtTime((s?.6:1)*[.05,.03,.035][o],e,1)),s)n===0&&$0(e,.35);else{let a=[0,3,6,8,11,14],o=[2,5,7,10,13,15];a.includes(n)&&$0(e,n===0||n===8?1:.7),o.includes(n)&&(i!=="evening"||n%4===2)&&X0(e,.35+Math.random()*.2),i==="festival"&&n%2===1&&X0(e,.2)}wf>=er.length&&U1();let r=er[wf++];r&&r.on&&O1(e,I1(r.s+12),t*r.len*.95,s?.09:.13,r.glide)}function U1(){er=[];let n=16,e=0,t=Math.random()<(gt.mood==="night"?.45:.2);for(;e<n;){let i=[1,1,2,2,3,4][Math.floor(Math.random()*6)];if(t&&e>8){er.push({on:!1}),e++;continue}let s=[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)];rl=Math.max(-5,Math.min(14,rl+s));let r=Math.floor(rl/5),a=P1[(rl%5+5)%5]+r*12;er.push({on:!0,s:a,len:i,glide:Math.random()<.25});for(let o=1;o<i;o++)er.push(null);e+=i}er=er.slice(0,n),wf=0,Math.random()<.3&&(rl=7)}function O1(n,e,t,i,s){let r=ae.createOscillator(),a=ae.createOscillator(),o=ae.createGain(),c=ae.createOscillator(),l=ae.createGain();r.type="sine",a.type="triangle",r.frequency.value=e,a.frequency.value=e*2,s&&(r.frequency.setValueAtTime(e*.94,n),r.frequency.exponentialRampToValueAtTime(e,n+.12)),c.frequency.value=5.2,l.gain.value=e*.012,c.connect(l),l.connect(r.frequency);let h=ae.createGain();h.gain.value=.12,a.connect(h),h.connect(o);let d=ae.createBufferSource(),u=ae.createBiquadFilter(),f=ae.createGain();d.buffer=Dr,u.type="bandpass",u.frequency.value=e*2,u.Q.value=2,f.gain.value=.05,d.connect(u),u.connect(f),f.connect(o),o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(i,n+.06),o.gain.setTargetAtTime(i*.8,n+.1,.2),o.gain.setTargetAtTime(0,n+t,.08),r.connect(o),o.connect(bs),o.connect(gt.rev);for(let g of[r,a,c,d])g.start(n),g.stop(n+t+.5)}function $0(n,e){let t=ae.createOscillator(),i=ae.createGain();t.frequency.setValueAtTime(140,n),t.frequency.exponentialRampToValueAtTime(52,n+.18),i.gain.setValueAtTime(.5*e,n),i.gain.exponentialRampToValueAtTime(.001,n+.35),t.connect(i),i.connect(bs),t.start(n),t.stop(n+.4);let s=ae.createBufferSource(),r=ae.createBiquadFilter(),a=ae.createGain();s.buffer=Dr,r.type="lowpass",r.frequency.value=900,a.gain.setValueAtTime(.18*e,n),a.gain.exponentialRampToValueAtTime(.001,n+.08),s.connect(r),r.connect(a),a.connect(bs),s.start(n,Math.random()),s.stop(n+.1)}function X0(n,e){let t=ae.createBufferSource(),i=ae.createBiquadFilter(),s=ae.createGain();t.buffer=Dr,i.type="bandpass",i.frequency.value=2200+Math.random()*600,i.Q.value=1.4,s.gain.setValueAtTime(.35*e,n),s.gain.exponentialRampToValueAtTime(.001,n+.07),t.connect(i),i.connect(s),s.connect(bs),t.start(n,Math.random()),t.stop(n+.09)}function Li(n,e,t,i,s="bandpass",r=ae.currentTime){let a=ae.createBufferSource(),o=ae.createBiquadFilter(),c=ae.createGain();a.buffer=Dr,o.type=s,o.frequency.value=n,o.Q.value=e,c.gain.setValueAtTime(i,r),c.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o),o.connect(c),c.connect(Ms),a.start(r,Math.random()),a.stop(r+t+.05)}function gi(n,e,t,i,s="sine",r=ae.currentTime){let a=ae.createOscillator(),o=ae.createGain();a.type=s,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+t),o.gain.setValueAtTime(i,r),o.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o),o.connect(Ms),a.start(r),a.stop(r+t+.05)}var Cn={step(n){ae&&Li(n?500:900,.8,.07,.07)},hoe(){ae&&(gi(180,60,.15,.25,"triangle"),Li(700,.7,.18,.25))},cut(){ae&&(Li(3500,1.5,.14,.18,"highpass"),Li(1500,1,.1,.1))},chop(){ae&&(gi(220,90,.1,.3,"square"),Li(1200,1,.2,.2))},thud(){ae&&(gi(120,40,.3,.4),Li(300,.7,.3,.2,"lowpass"))},pour(){if(ae)for(let n=0;n<6;n++)Li(800+Math.random()*1500,3,.25,.08,"bandpass",ae.currentTime+n*.12)},spray(){ae&&Li(5e3,.5,.6,.12,"highpass")},pick(){ae&&(gi(500,300,.06,.12,"triangle"),Li(1500,2,.05,.08))},coin(){ae&&(gi(1320,1320,.12,.15,"square"),gi(1980,1980,.25,.12,"square",ae.currentTime+.08))},click(){ae&&gi(900,700,.04,.08,"triangle")},sow(){if(ae)for(let n=0;n<5;n++)Li(4e3,2,.05,.06,"bandpass",ae.currentTime+n*.06)},switch(){ae&&(gi(300,280,.05,.3,"square"),Li(2e3,1,.05,.2))},bad(){ae&&gi(300,180,.25,.15,"sawtooth")},moo(){if(!ae)return;let n=ae.currentTime,e=ae.createOscillator(),t=ae.createBiquadFilter(),i=ae.createGain();e.type="sawtooth",e.frequency.setValueAtTime(120,n),e.frequency.linearRampToValueAtTime(150,n+.4),e.frequency.linearRampToValueAtTime(100,n+1.2),t.type="lowpass",t.frequency.value=600,i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.12,n+.2),i.gain.linearRampToValueAtTime(0,n+1.3),e.connect(t),t.connect(i),i.connect(Ms),e.start(n),e.stop(n+1.4)}},vs={};function q0(n,e,t){let i=ae.createBufferSource();i.buffer=Dr,i.loop=!0;let s=ae.createBiquadFilter();s.type=e,s.frequency.value=n,s.Q.value=t||.7;let r=ae.createGain();return r.gain.value=0,i.connect(s),s.connect(r),r.connect(Ms),i.start(),{g:r,f:s}}function B1(){let n=ae.createOscillator(),e=ae.createOscillator(),t=ae.createBiquadFilter(),i=ae.createGain(),s=ae.createOscillator(),r=ae.createGain();n.type="sawtooth",e.type="square",t.type="lowpass",t.frequency.value=380,i.gain.value=0,s.frequency.value=14,r.gain.value=.4,s.connect(r);let a=ae.createGain();a.gain.value=.6,r.connect(a.gain),n.connect(t),e.connect(t),t.connect(a),a.connect(i),i.connect(Ms),n.start(),e.start(),s.start(),vs.engine={o1:n,o2:e,g:i,am:s};let o=ae.createOscillator(),c=ae.createGain();o.type="sawtooth",o.frequency.value=100;let l=ae.createBiquadFilter();l.type="lowpass",l.frequency.value=300,c.gain.value=0,o.connect(l),l.connect(c),c.connect(Ms),o.start(),vs.pump={g:c},vs.rain=q0(1200,"lowpass"),vs.wind=q0(400,"lowpass")}function K0(n){if(!ae||!vs.engine)return;let e=ae.currentTime,t=vs.engine,i=n.engine?.35+Math.min(1,Math.abs(n.speed)/8)*.65+(n.load?.15:0):0;if(t.o1.frequency.setTargetAtTime(38+i*55,e,.2),t.o2.frequency.setTargetAtTime(38.6+i*55,e,.2),t.am.frequency.setTargetAtTime(9+i*16,e,.2),t.g.gain.setTargetAtTime(n.engine?.09+i*.08:0,e,.25),vs.pump.g.gain.setTargetAtTime(n.pump*.05,e,.4),vs.rain.g.gain.setTargetAtTime(n.rain?.22:0,e,1),vs.wind.g.gain.setTargetAtTime(.015+n.wind*.06,e,1),n.outdoors&&Math.random()<(n.day?.04:.08))if(n.day){let s=2200+Math.random()*1800,r=2+Math.floor(Math.random()*4);for(let a=0;a<r;a++)gi(s,s*(.7+Math.random()*.6),.08+Math.random()*.06,.03,"sine",e+a*.11)}else{for(let s=0;s<6;s++)gi(4300,4200,.025,.012,"sine",e+s*.045);Math.random()<.15&&gi(300,200,.12,.03,"sine",e+.4)}n.nearCattle&&Math.random()<.002&&Cn.moo()}var{ITEMS:Je,CROPS:kt,TOOLS:es,MACHINES:gn,fmtMoney:je,clamp:Bn}=vf,Ve=n=>document.querySelector(n),we=()=>B,cl=n=>`grameen_slot${n}`,ft=Object.assign({quality:1,speed:1,ui:1,musicVol:.55,sfxVol:.8,music:!0,sens:1},JSON.parse(localStorage.getItem("grameen_settings")||"{}")),Ca=()=>localStorage.setItem("grameen_settings",JSON.stringify(ft)),kn="menu",Rt=null,ts=null,ht=!1,Ct=0,qe={yaw:0,pitch:.35,dist:8,mapX:60,mapZ:0,mapH:260},ou=0,Tf=0,Lf=-1,At=null,kf=null,sr="hands",In=null,j0=0,Q0=0,rn={id:null,x:0,y:0,ox:0,oy:0},Vt={id:null,x:0,y:0},Nr={d:0},Wn={},ws={villagers:[],workers:[],family:null};document.documentElement.style.setProperty("--ui",ft.ui);Object.assign(ru,{musicVol:ft.musicVol,sfxVol:ft.sfxVol,on:ft.music});Rr.notify=(n,e)=>{kn==="play"&&ge(n,e)};Rr.money=n=>{if(kn!=="play")return;let e=document.createElement("div");e.className="money "+(n>=0?"up":"down"),e.textContent=(n>=0?"+\u20B9":"\u2212\u20B9")+je(Math.abs(n)),Ve("#hud").appendChild(e),setTimeout(()=>e.remove(),1800),n>0&&Cn.coin()};var rg=()=>{Y0(ft),Z0()};window.addEventListener("pointerdown",rg,{capture:!0});window.addEventListener("keydown",rg,{capture:!0});Df();function Ef(n,e,t=0){if(n)_f(e||"Grameen Farm");else{let i=localStorage.getItem(cl(t));if(!i)return ge("No saved game in that slot.",2);Zd(yf(JSON.parse(i)))}Ve("#menu").classList.add("hidden"),tr=null,b.renderer?(js(!0),Qs(!0),Ii()):(B0(Ve("#c"),ft.quality),aS(),window.addEventListener("resize",k1),requestAnimationFrame(ag)),kn="play",Rt=null,ts=null,ht=!1,Ct=0,qe.yaw=0,In=null,sr="hands",Ve("#panel").classList.add("hidden"),Ve("#dialog").classList.add("hidden"),Ve("#work").classList.add("hidden"),b.player.position.set(we().player.x,.3,we().player.z),b.player.rotation.y=we().player.ry,Ci(b.player,null),ol(),Di(),Lf=Xe(),js(!1),Qs(!1),Ii(),nr(),Gf(),Ve("#hud").classList.remove("hidden"),Ve("#controls").classList.remove("hidden"),$n(),n&&sn("Welcome to GRAMEEN",`<p>You wake at 6:00 AM in your farmhouse near Mahabubnagar, Telangana. Everything here is done <b>with your own hands</b> or with your machines.</p>
    <ul><li><b>Move:</b> left thumb. <b>Look:</b> drag the right side. <b>Pinch</b> to zoom.</li>
    <li><b>Tools</b> (bottom bar): hoe, sickle, water can, palm pole, fertilizer bag, seed bag. Pick one, walk up to a tree or a field patch and press the green button \u2013 you will see yourself working.</li>
    <li>Fill the fertilizer and seed bags at the <b>store</b> (west of the house) and the water can at any tap, cistern or the canal.</li>
    <li>The <b>tractor</b> is at the garage. Hitch the trailer or an implement at the rack, lower it with the button and drive over a field.</li>
    <li><b>FARM</b> = your phone/office. <b>MAP</b> = quick travel.</li></ul>
    <p>First jobs: pick the <b>ripe mosambi</b> (east of the house), cut <b>orange palm bunches</b> with the pole (north), load them into the trailer and sell in the village. FFB spoils within a day!</p>`)}function ol(){let n=we().custom,e={shirt:Qo[n.shirt%Qo.length],lower:Ra[n.lower%Ra.length][1],lowerIdx:n.lower%Ra.length,towelIdx:n.towel%jo.length};jh(b.player,e),jh(b.tractor.userData.driver,e),b.tractorMat.color.set(il[n.tractor%il.length]),G0(n.walls),k0(n.sign||we().name)}function k1(){b.camera.aspect=innerWidth/innerHeight,b.camera.updateProjectionMatrix(),b.renderer.setSize(innerWidth,innerHeight,!1)}function Df(){kn="menu",Ve("#hud").classList.add("hidden"),Ve("#controls").classList.add("hidden"),Ve("#toolbar").classList.add("hidden"),Ve("#work").classList.add("hidden");let n=[0,1,2,3].map(e=>{let t=localStorage.getItem(cl(e));if(!t)return null;try{let i=JSON.parse(t);return{i:e,name:i.name,date:ni(Math.floor(i.min/1440)),cash:i.cash}}catch{return null}}).filter(Boolean);Ve("#menu").classList.remove("hidden"),Ve("#menu").innerHTML=`<div class="title"><h1>GRAMEEN</h1><h2>The Farm Life Simulator</h2><p class="te">\u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C40\u0C23\u0C4D \u2013 \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C1C\u0C40\u0C35\u0C3F\u0C24\u0C02</p><p class="tag">Build Your Land. Grow Your Legacy.</p></div>
  <div class="menucard">
    ${n.length?`<h3>Continue</h3>${n.map(e=>`<button class="big" data-act="load:${e.i}">${e.i===0?"Autosave":"Slot "+e.i}: ${xi(e.name)}<small>${e.date} \xB7 \u20B9${je(e.cash)}</small></button>`).join("")}`:""}
    <h3>New farm</h3>
    <input id="farmname" maxlength="24" value="Grameen Farm" />
    <button class="big primary" data-act="new">Start new farm</button>
    <h3>Graphics</h3>
    <div class="row">${["Low","Medium","High"].map((e,t)=>`<button class="${ft.quality===t?"on":""}" data-act="quality:${t}">${e}</button>`).join("")}</div>
    <p class="small">Low = fastest, no shadows. High = shadows from every tree. Music: Telangana folk-style flute and dappu, played live.</p>
  </div>`}var G1=new To;function ag(){requestAnimationFrame(ag);let n=Math.min(.05,G1.getDelta()),e=performance.now()/1e3;if(kn==="play"){let t=Rt||ts;if(!t){if(ou+=n*ft.speed,ou>=1){let a=Math.floor(ou);ou-=a,ii(a),lg(a)}Ct===2?Y1():ht?W1(n):V1(n,e),In&&iS(n,e),nS()}oS(n,e),Tf+=n,Xe()!==Lf&&(Lf=Xe(),js(!1),Qs(!1),hl()),Tf>1.5&&(Tf=0,Ii(),js(!1),Qs(!1),nr(),Gf(),Ss(),fl(),!t&&!In&&Ni()),Ct!==2&&q1(n);let i=Ct===2?{x:qe.mapX,z:qe.mapZ}:ht?b.tractor.position:b.player.position;b.focus&&(Ct===0?b.focus.value.set(i.x,ht?1.2:.4,i.z):b.focus.value.copy(b.camera.position));let s=Fh(Math.floor(Ri()))>0,r=bf(n,i,s,b.camera.position);b.roof.visible=!(Fr(b.player.position)&&Ct!==2&&!ht),z1(r,s)}else if(b.renderer){let t=e/25;b.camera.position.set(60+Math.cos(t)*150,55,40+Math.sin(t)*150),b.camera.lookAt(60,0,40),bf(n,{x:60,z:40},!1,b.camera.position)}b.renderer&&b.renderer.render(b.scene,b.camera)}var Fr=n=>n.x>-12&&n.x<12&&n.z>-8&&n.z<8;function z1(n,e){let t=Ri(),i=nn();J0(t>=5&&t<17?i===9?"festival":"day":t>=17&&t<20.5?"evening":"night");let s=ht?b.tractor.position:b.player.position,r=0;for(let a of["palm","mos"])if(Xs(a)){let o=b.anchors[`pump_${a}`],c=Math.hypot(o.x-s.x,o.z-s.z);r=Math.max(r,Bn(1-c/40,0,1))}K0({engine:ht,speed:Math.abs(ai),load:we().tractor.lowered,pump:r,rain:e,wind:Bn(we().weather.wind/60,0,1),day:n>.5,outdoors:!Fr(s),nearCattle:Math.hypot(s.x+24,s.z+20)<15})}function Gf(){if(b.valveWheels)for(let[n,e]of Object.entries(b.valveWheels))e.material.color.set(lu(n)?3054906:13840175)}var H1=[[-12.2,7.8,-1.2,8.2],[1.2,7.8,12.2,8.2],[-12.2,-8.2,-7.2,-7.8],[-4.8,-8.2,-1.2,-7.8],[1.2,-8.2,12.2,-7.8],[-12.2,-8.2,-11.8,8.2],[11.8,-8.2,12.2,.8],[11.8,3.2,12.2,8.2],[-27.2,-6.2,-16.8,-5.8],[-27.2,5.8,-16.8,6.2],[-27.2,-6.2,-26.8,6.2]];function Nf(n,e){for(let t of H1)if(n>t[0]-.3&&n<t[2]+.3&&e>t[1]-.3&&e<t[3]+.3)return!0;return!1}function og(){let n=rn.x,e=rn.y;return(Wn.KeyW||Wn.ArrowUp)&&(e=1),(Wn.KeyS||Wn.ArrowDown)&&(e=-1),(Wn.KeyA||Wn.ArrowLeft)&&(n=-1),(Wn.KeyD||Wn.ArrowRight)&&(n=1),[n,e]}function V1(n,e){let[t,i]=og(),s=Math.min(1,Math.hypot(t,i)),r=b.player;if(In&&s>.3&&(In=null,Ve("#work").classList.add("hidden"),Ci(r,sr),ge("Stopped working.",0),Ni()),!In){if(s>.08){let a=s>.85||Wn.ShiftLeft,o=we().player.energy<8,c=(a?6.5:3.2)*(o?.5:1)*s,l=Math.sin(qe.yaw),h=Math.cos(qe.yaw),d=-l*i+h*t,u=-h*i-l*t,f=Math.hypot(d,u)||1,g=r.position.x+d/f*c*n,_=r.position.z+u/f*c*n;Nf(g,r.position.z)||(r.position.x=Bn(g,-340,620)),Nf(r.position.x,_)||(r.position.z=Bn(_,-330,330));let p=Math.atan2(d,u)-r.rotation.y;p=Math.atan2(Math.sin(p),Math.cos(p)),r.rotation.y+=p*Math.min(1,n*12),j0+=n*(a?1.6:1),_s(r,a?"run":"walk",j0),e-Q0>(a?.28:.42)&&(Q0=e,Cn.step(Fr(r.position)))}else _s(r,"idle",e);r.position.y=Fr(r.position)?.3:0,we().player.x=r.position.x,we().player.z=r.position.z,we().player.ry=r.rotation.y}}var ai=0;function W1(n){let e=we().tractor,[t,i]=og(),s=e.lowered&&e.hitch?gn[e.hitch].speed:e.hitch==="trailer"?7:8.5;e.fuel<=0&&(i=0),ai+=(i*s-ai)*Math.min(1,n*(Math.abs(i)>.05?1.2:2.5)),Wn.Space&&(ai*=.85),e.ry-=t*n*.9*Bn(ai/3,-1,1);let r=e.x+Math.sin(e.ry)*ai*n,a=e.z+Math.cos(e.ry)*ai*n;Nf(r,a)?ai=0:(e.x=Bn(r,-340,620),e.z=Bn(a,-330,330)),Di();for(let c of b.tractor.userData.wheels)c.rotation.x+=ai*n/.8;let o=b.tractor.userData.driver;_s(o,"idle",0),o.userData.legs.forEach(c=>c.rotation.x=-1.4),o.userData.arms.forEach(c=>c.rotation.x=-1.1),b.player.position.set(e.x,-50,e.z),we().player.x=e.x-Math.cos(e.ry)*2,we().player.z=e.z+Math.sin(e.ry)*2,e.lowered&&e.hitch&&Math.abs(ai)>.4&&X1()}function lg(n){if(!ht)return;let e=we().tractor,t=(Math.abs(ai)>.3?e.lowered&&e.hitch?gn[e.hitch].fuel:.06:.015)*n,i=e.fuel;e.fuel=Math.max(0,e.fuel-t),e.fuel===0&&i>0&&ge("Tractor is out of diesel! Refuel at the farm drums or the petrol bunk.",3)}function Di(){let n=we().tractor;b.tractor.position.set(n.x,0,n.z),b.tractor.rotation.y=n.ry;for(let[e,t]of Object.entries(b.tractor.userData.impl))t.visible=n.hitch===e,e!=="trailer"&&e!=="harvester"&&(t.position.y=n.lowered?-.2:.3);b.tractor.userData.driver.visible=ht;for(let[e,t]of Object.entries(b.parked))t.visible=n.hitch!==e&&Ar(e)}function $1(){let n=we().tractor,e=n.hitch==="harvester"?-2.8:2.6;return{x:n.x-Math.sin(n.ry)*e,z:n.z-Math.cos(n.ry)*e}}function cg(n,e){for(let t of we().plots){if(n<t.x||n>t.x+zt||e<t.z||e>t.z+zt)continue;let i=zt/8,s=Math.floor((n-t.x)/i),r=Math.floor((e-t.z)/i);return s<0||s>7||r<0||r>7?null:{p:t,k:r*8+s}}return null}var eg=0;function X1(){let n=we().tractor,e=n.hitch,t=$1(),i=performance.now(),s=(o,c=2)=>{i-eg>4e3&&(eg=i,ge(o,c))};if(!Ar(e))return n.lowered=!1,Di(),s(`The ${gn[e].name} rental is over. Rent again at the showroom or buy it.`);let r=cg(t.x,t.z),a=!1;if(Math.random()<.5&&e!=="sprayer"&&W0(t.x,t.z),r){let{p:o,k:c}=r;if(e==="cultivator"||e==="rotavator"){let l=Xo(o,c,e==="rotavator"?2:1);l==="crop"?s(`${o.name} has a standing crop \u2013 raise the implement!`):l||(a=!0,ys(o)>=.8&&!o._told&&(o._told=!0,ge(`${o.name}: ploughed \u2013 ready to sow.`,1)))}else if(e==="seeddrill"){let l=n.hopper;if(!l.crop||l.kg<=0)s("The seed drill hopper is empty \u2013 fill it at the store.");else{let h=Xh(o,c,l.crop),d=$h(kt[l.crop]);!h&&l.kg+1e-6>=d?(l.kg-=d,qh(o,c,l.crop),a=!0):h&&h!=="Already sown."&&s(h)}}else if(e==="sprayer"){let l=n.boom;!l.chem||l.L<6?s("The boom sprayer tank is empty \u2013 fill it at the store."):(o.stage==="Growing"||o.stage==="Ready")&&o.sown[c]&&(o._spr=o._spr||[],o._spr[c]!==Xe()&&(o._spr[c]=Xe(),l.L-=6,Yh(o)))}else e==="harvester"&&(qo(o,c)>=0?a=!0:o.stage==="Growing"&&s(`${o.name} is not ready yet (${Yt(o.growth)} grown).`));if(a){Ii();let l=Kh();l&&ge(`Job done! ${l.who} paid \u20B9${je(l.reward)}.`,1)}}if(e==="sprayer"&&n.boom.chem&&n.boom.L>=3){for(let o of mg(t.x,t.z,4.5))if(o.obj._boom!==Xe()&&(o.obj._boom=Xe(),n.boom.L-=3,of(o.obj,o.kind==="palm",n.boom.chem),n.boom.L<3))break}}function q1(n){Wn.KeyQ&&(qe.yaw+=n*1.8),Wn.KeyZ&&(qe.yaw-=n*1.8);let e=ht?b.tractor.position:b.player.position;if(Ct===1){let l=ht?2.6:Fr(e)?2:1.7;b.camera.position.set(e.x,l,e.z),b.camera.lookAt(e.x-Math.sin(qe.yaw)*Math.cos(qe.pitch-.3),l-Math.sin(qe.pitch-.3),e.z-Math.cos(qe.yaw)*Math.cos(qe.pitch-.3)),b.player.visible=!1;return}if(b.player.visible=!ht,ht&&Vt.id===null){let l=we().tractor.ry+Math.PI-qe.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),qe.yaw+=l*Math.min(1,n*1.5)}let t=(ht?1.7:1)*qe.dist*(Fr(e)?.75:1),i=(l,h)=>b.roofs.find(d=>l>d.x0-.4&&l<d.x1+.4&&h>d.z0-.4&&h<d.z1+.4),s=i(e.x,e.z),r=l=>[e.x+Math.sin(qe.yaw)*Math.cos(qe.pitch)*l,1.6+Math.sin(qe.pitch)*l,e.z+Math.cos(qe.yaw)*Math.cos(qe.pitch)*l],[a,o,c]=r(t);for(let l=0;l<12;l++){let h=i(a,c);if(!h||h===s||o>h.y+6)break;t*=.8,[a,o,c]=r(t)}s&&(o=Math.min(o,s.y-.5)),b.camera.position.lerp(new C(a,o,c),Math.min(1,n*8)),b.camera.lookAt(e.x,1.4,e.z)}function Y1(){b.camera.position.set(qe.mapX,qe.mapH,qe.mapZ+qe.mapH*.25),b.camera.lookAt(qe.mapX,0,qe.mapZ),b.player.visible=!ht}window.addEventListener("keydown",n=>{if(Wn[n.code]=!0,kn==="play"&&(n.code==="Escape"&&dg(),!(Rt||ts))){if(n.code==="KeyE"&&At&&!In){let e=yg(At),t=e.find(i=>i.cls.includes("primary"))||e[0];t&&_g(t.id)}if(n.code==="KeyF"&&Ff(),n.code==="KeyR"&&ht&&vg(),n.code==="KeyC"&&fg(),n.code==="KeyM"&&dl(),n.code==="Tab"&&(n.preventDefault(),Of("overview")),/^Digit[1-9]$/.test(n.code)){let e=xg(),t=+n.code.slice(5)-1;e[t]&&ll(e[t])}}});window.addEventListener("keyup",n=>{Wn[n.code]=!1});window.addEventListener("wheel",n=>{kn!=="play"||Rt||ts||(Ct===2?qe.mapH=Bn(qe.mapH*(1+n.deltaY*.001),40,600):qe.dist=Bn(qe.dist*(1+n.deltaY*.001),2.5,40))},{passive:!0});var ul=()=>Ve("#touch");function Z1(n){if(kn!=="play"||Rt||ts)return;let e=n.clientX,t=n.clientY;Ct!==2&&e<innerWidth*.4&&rn.id===null?(rn.id=n.pointerId,rn.ox=e,rn.oy=t,rn.x=rn.y=0,ug(e,t,0,0)):Vt.id===null?(Vt.id=n.pointerId,Vt.x=e,Vt.y=t,Vt.sx=e,Vt.sy=t,Vt.t=performance.now()):(Nr.d=Math.hypot(e-Vt.x,t-Vt.y),Nr.id=n.pointerId);try{ul().setPointerCapture(n.pointerId)}catch{}}function J1(n){if(n.pointerId===rn.id){let e=60*ft.ui,t=(n.clientX-rn.ox)/e,i=(n.clientY-rn.oy)/e,s=Math.hypot(t,i);s>1&&(t/=s,i/=s),rn.x=t,rn.y=-i,ug(rn.ox,rn.oy,t*e,i*e)}else if(n.pointerId===Vt.id){let e=n.clientX-Vt.x,t=n.clientY-Vt.y;if(Vt.x=n.clientX,Vt.y=n.clientY,Ct===2){let i=qe.mapH/innerHeight*1.2;qe.mapX-=e*i,qe.mapZ-=t*i}else qe.yaw-=e*.006*ft.sens,qe.pitch=Bn(qe.pitch+t*.004*ft.sens,-.2,1.35)}else if(n.pointerId===Nr.id){let e=Math.hypot(n.clientX-Vt.x,n.clientY-Vt.y),t=Nr.d/Math.max(20,e);Nr.d=e,Ct===2?qe.mapH=Bn(qe.mapH*t,40,600):qe.dist=Bn(qe.dist*t,2.5,40)}}function hg(n){n.pointerId===rn.id&&(rn.id=null,rn.x=rn.y=0,Ve("#joy").style.display="none"),n.pointerId===Vt.id&&(Vt.id=null,Ct===2&&Math.hypot(n.clientX-Vt.sx,n.clientY-Vt.sy)<8&&performance.now()-Vt.t<400&&j1(n.clientX,n.clientY)),n.pointerId===Nr.id&&(Nr.id=null)}function ug(n,e,t,i){let s=Ve("#joy");s.style.display="block",s.style.left=n+"px",s.style.top=e+"px",Ve("#knob").style.transform=`translate(${t}px,${i}px)`}ul().addEventListener("pointerdown",Z1);ul().addEventListener("pointermove",J1);ul().addEventListener("pointerup",hg);ul().addEventListener("pointercancel",hg);document.addEventListener("click",n=>{let e=n.target.closest("[data-act]");!e||e.disabled||(n.preventDefault(),Cn.click(),_g(e.dataset.act,e))});document.addEventListener("input",n=>{let e=n.target.dataset.set;e&&(ft[e]=+n.target.value,Object.assign(ru,{musicVol:ft.musicVol,sfxVol:ft.sfxVol}),au(),Ca())});window.grameenBack=dg;function dg(){return kn!=="play"?!1:ts?(Wf(),!0):Rt?(Bf(),!0):In?(In=null,Ve("#work").classList.add("hidden"),Ci(b.player,sr),Ni(),!0):Ct===2?(dl(),!0):!1}function dl(){if(Ct===2)Ct=0,kf=null,b.ring.visible=!1;else{Ct=2;let n=ht?b.tractor.position:b.player.position;qe.mapX=n.x,qe.mapZ=n.z,qe.mapH=230}$n()}function fg(){if(Ct===2)return dl();Ct=Ct===0?1:0,Ss()}var tg=new wo,K1=new Yn(new C(0,1,0),0);function j1(n,e){tg.setFromCamera(new me(n/innerWidth*2-1,-(e/innerHeight)*2+1),b.camera);let t=new C;if(!tg.ray.intersectPlane(K1,t))return;let i=gg(t.x,t.z,4.5);kf=i,i?(b.ring.visible=!0,b.ring.position.set(i.obj.x,.15,i.obj.z)):b.ring.visible=!1,Ni()}var pg=[["Farmhouse",2,-13],["Garage / tractor",23.5,-7.5],["Stores",-13,-3],["Cattle shed",-24,-19],["Mosambi orchard",50,-10],["Mosambi pump",172,-10],["Oil palm",0,52],["Oil palm pump",190,50],["Leased land",-30,-100],["Neighbour fields",-100,-56],["Village",345,-58,Math.PI/2],["Rythu Vedika",436,-58,Math.PI/2]];function Q1(n){let[e,t,i,s=0]=pg[n],r=ht?b.tractor.position:b.player.position,a=Math.hypot(t-r.x,i-r.z),o=Math.round(a/(ht?6:1.3)/60)+1;if(ii(o),ht){let c=we().tractor;c.x=t,c.z=i-4,s&&(c.ry=-Math.PI/2),Di(),lg(o)}else b.player.position.set(t,0,i);we().player.x=t,we().player.z=i,qe.yaw=ht?we().tractor.ry+Math.PI:s,dl(),ge(`Travelled to ${e} (${o} min).`,0)}var tr=null;function eS(n){if(!tr){tr={};for(let e of we().palms){let t=Math.round((e.z-60)/7.8);(tr[t]=tr[t]||[]).push(e)}}return[...tr[n-1]||[],...tr[n]||[],...tr[n+1]||[]]}function mg(n,e,t){let i=[];for(let s of we().mos)(s.x-n)**2+(s.z-e)**2<t*t&&i.push({kind:"mos",obj:s});for(let s of eS(Math.round((e-60)/7.8)))(s.x-n)**2+(s.z-e)**2<t*t&&i.push({kind:"palm",obj:s});return i}function gg(n,e,t){let i=null,s=t*t;for(let r of mg(n,e,t)){let a=(r.obj.x-n)**2+(r.obj.z-e)**2;a<s&&(s=a,i=r)}return i}var tS=["fruit","opc","yard","fuel","rack","diesel","store","dealer","kirana"];function nS(){if(Ct===2){At=kf,iu(null);return}let n=ht?b.tractor.position:b.player.position,e=null,t=1e9,i=a=>{var o;return a?a.kind+(a.obj&&(a.obj.id||""))+((o=a.k)!=null?o:"")+(a.id||""):""};if(ht){for(let[c,l]of Object.entries(b.anchors)){let h=Math.hypot(l.x-n.x,l.z-n.z);h<11&&h<t&&tS.includes(c)&&(t=h,e={kind:"anchor",id:c,obj:l})}let a=e||{kind:"tractor"},o=i(a)!==i(At);At=a,b.ring.visible=!1,iu(null),o&&Ni();return}for(let[a,o]of Object.entries(b.anchors)){let c=Math.hypot(o.x-n.x,o.z-n.z);c<2.6&&c<t&&(t=c,e={kind:"anchor",id:a,obj:o})}if(ws.family){let a=ws.family.position,o=Math.hypot(a.x-n.x,a.z-n.z);o<2.4&&o<t&&(t=o,e={kind:"family",obj:ws.family})}let s=Math.hypot(b.tractor.position.x-n.x,b.tractor.position.z-n.z);if(s<3.5&&s<t&&(t=s,e={kind:"tractor",obj:b.tractor}),e||(e=gg(n.x,n.z,3.2)),!e){let a=cg(n.x,n.z);a&&(e={kind:"tile",obj:a.p,k:a.k})}let r=i(e)!==i(At);In&&r||(At=e,At&&(At.kind==="mos"||At.kind==="palm")?(b.ring.visible=!0,b.ring.position.set(At.obj.x,.12,At.obj.z)):b.ring.visible=!1,iu(At&&At.kind==="tile"?At.obj:null,At&&At.k),r&&!In&&Ni())}var xg=()=>Object.keys(es).filter(n=>we().tools[n]);function ll(n){sr=n,Ci(b.player,n==="hands"?null:n),fl(),Ni()}function ir(n){let e=we().carry;return n==="can"?`${e.water.toFixed(0)} L`:n==="bag"?e.fert.id?`${e.fert.kg.toFixed(1)}kg ${Je[e.fert.id].name.split(" ")[0]}`:"empty":n==="seedbag"?e.seed.crop?`${e.seed.kg.toFixed(1)} ${kt[e.seed.crop].name}`:"empty":n==="sprayer"?e.spray.chem?`${e.spray.L.toFixed(0)} L`:"empty":""}function fl(){kn==="play"&&(Ve("#toolbar").classList.toggle("hidden",ht||Ct===2),Ve("#toolbar").innerHTML=xg().map(n=>`<button class="tool ${sr===n?"on":""}" data-act="tool:${n}" title="${es[n].name}"><span>${es[n].icon}</span><small>${ir(n)||es[n].name.split(" ")[0]}</small></button>`).join(""))}function mn(n,e,t,i,s,r,a){if(we().player.energy<s){ge("!You are too tired. Eat a meal, have chai or sleep.",2);return}t&&es[t]&&t!=="hands"?Ci(b.player,t):Ci(b.player,null),In={label:n,secs:e,t:0,anim:t,mins:i,energy:s,fn:r,sound:a,tick:0},Ve("#work").classList.remove("hidden"),Ve("#actions").innerHTML=""}function iS(n,e){let t=In;if(t.t+=n,At&&(At.kind==="mos"||At.kind==="palm")){let i=At.obj.x-b.player.position.x,s=At.obj.z-b.player.position.z;b.player.rotation.y=Math.atan2(i,s)}if(_s(b.player,t.anim||"hands",e),t.sound&&e-t.tick>.55&&(t.tick=e,Cn[t.sound]&&Cn[t.sound]()),Ve("#work").innerHTML=`<b>${t.label}</b><span class="bar wide"><i style="width:${Math.min(100,t.t/t.secs*100)}%"></i></span><small>move to stop</small>`,t.t>=t.secs){In=null,Ve("#work").classList.add("hidden"),we().player.energy=Math.max(0,we().player.energy-t.energy),ii(t.mins);let i=t.fn();i&&ge(i,0);let s=Kh();s&&ge(`Job done! ${s.who} paid \u20B9${je(s.reward)}.`,1),Ci(b.player,sr==="hands"?null:sr),js(!1),Qs(!1),Ii(),nr(),Gf(),$n()}}var De=(n,e,t="")=>({id:n,label:e,cls:t});function yg(n){if(!n)return[];let e=we(),t=e.carry,i=c=>!!e.tools[c],s=(c,l,h,d)=>De(c,`${es[l]?es[l].icon+" ":""}${h}`,(sr===l||d?"primary":"")+(i(l)||l==="hands"?"":" dim"));if(n.kind==="mos"||n.kind==="palm"){if(Ct===2)return[De("inspect","Details")];let c=n.obj,l=[];return n.kind==="mos"&&$s(c)&&l.push(De("mharvest",`\u270B Pick fruit (${c.fruits})`,"primary")),n.kind==="palm"&&c.ripe.length&&l.push(s("pharvest","pole",`Cut ${c.ripe.length} ripe bunch${c.ripe.length>1?"es":""}`,!0)),l.push(s("pour","can",`Pour water (${t.water.toFixed(0)} L)`),s("weed","hoe","Weed the basin")),l.push(s("fert","bag",t.fert.id?`Apply ${Je[t.fert.id].name.split(" ")[0]}`:"Fertilize (bag empty)")),i("sprayer")&&l.push(s("tspray","sprayer",t.spray.chem?`Spray ${Je[t.spray.chem].name.split(" ")[0]}`:"Spray (tank empty)")),l.push(De("inspect","Details")),ng(l)}if(n.kind==="tile"){let c=n.obj,l=n.k,h=[],d=c.stage==="Growing"||c.stage==="Ready",u=c.owner!=="nbr";return!d&&c.soil[l]<1&&h.push(s("dig","hoe","Dig this patch")),c.soil[l]>=1&&!c.sown[l]&&c.stage!=="Ready"&&h.push(s("sowtile","seedbag",t.seed.crop?`Sow ${kt[t.seed.crop].name}`:"Sow (seed bag empty)")),c.stage==="Ready"&&c.sown[l]&&!c.cut[l]&&h.push(s("reap","sickle","Harvest this patch",!0)),c.stage==="Growing"&&(h.push(s("hoeweed","hoe","Hoe out weeds")),t.fert.id==="urea"&&h.push(s("topdress","bag","Top-dress urea")),i("sprayer")&&h.push(s("pspray","sprayer","Spray patch"))),h.push(s("fillcanal","can","Fill can from the channel")),u&&(!d&&ys(c)<.8&&h.push(De("hiretill",`Hire tilling \u20B9${je(tn.tillService*c.acres)}`)),c.stage==="Ready"&&h.push(De("hireharvest",`Hire 6 for harvest \u20B9${je(6*tn.wage)}`))),h.push(De("plotinfo",u?"Field details":"Whose field?")),ng(h)}if(n.kind==="family")return[De("talk","\u{1F4AC} Talk to Sujatha","primary"),De("askmeal","\u{1F35B} Ask for a meal")];if(n.kind==="tractor"){if(ht){let c=[De("exit","Get out")];return e.tractor.hitch&&e.tractor.hitch!=="trailer"&&c.unshift(De("lower",e.tractor.lowered?`Raise ${gn[e.tractor.hitch].name.split(" ")[0]}`:`Lower ${gn[e.tractor.hitch].name.split(" ")[0]} \u2013 start work`,"primary")),c}return[De("drive","\u{1F69C} Drive tractor","primary"),De("tinfo","Tractor info")]}let r=n.id,a=(c,l,h=14)=>Math.hypot(b.tractor.position.x-c,b.tractor.position.z-l)<h,o=c=>ht?[...c,De("exit","Get out"),...e.tractor.hitch&&e.tractor.hitch!=="trailer"?[De("lower",e.tractor.lowered?"Raise implement":"Lower implement")]:[]]:c;if(r==="bed")return[De("sleep","Sleep till 6 AM (save)","primary"),De("nap","Nap 2 hours")];if(r==="stove")return[De("cook","Cook a meal (1 groceries)","primary")];if(r==="wardrobe")return[De("dlg:wardrobe","Change clothes","primary")];if(r==="computer")return[De("panel:overview","Open farm office","primary")];if(r==="tap_house"||r.startsWith("cistern_"))return[De("fillcan",`\u{1FAA3} Fill water can (${t.water.toFixed(0)}/15 L)`,"primary")];if(r==="cattle")return[De("milk",e.milked===Xe()?"Already milked today":"\u{1F95B} Milk the buffalo","primary"),De("feed","\u{1F33E} Feed fodder")];if(r==="store"){let c=[],l=e.tractor;return a(-15.6,0)&&l.hitch==="trailer"&&c.push(De("loadtrailer",`Load produce into trailer (${Ea().toFixed(0)}/${Dh} kg)`,"primary"),De("unloadtrailer","Unload trailer to store")),a(-15.6,0)&&l.hitch==="seeddrill"&&c.push(De("dlg:filldrill",`Fill seed drill (${l.hopper.kg.toFixed(0)} ${l.hopper.crop?kt[l.hopper.crop].name:""})`,"primary")),a(-15.6,0)&&l.hitch==="sprayer"&&c.push(De("dlg:fillboom",`Fill boom sprayer (${l.boom.L.toFixed(0)} L)`,"primary")),ht||(c.push(De("dlg:fillbag","\u{1F45C} Fill fertilizer bag",c.length?"":"primary"),De("dlg:fillseed","\u{1F331} Fill seed bag")),e.tools.sprayer&&c.push(De("dlg:fillspray","\u{1F4A8} Fill knapsack sprayer")),c.push(De("panel:store","Check stores"))),o(c)}if(r==="diesel")return o([De("refuel","Fill tractor from the drums","primary")]);if(r==="rack"){if(!a(26.5,-.6,13))return[De("noop","Bring the tractor here to hitch")];let c=[],l=e.tractor;l.hitch&&c.push(De("unhitch",`Unhitch ${gn[l.hitch].name}`));for(let h of Object.keys(gn))h!==l.hitch&&Ar(h)&&c.push(De(`hitch:${h}`,`Hitch ${gn[h].name}`,"primary"));return c.length||c.push(De("noop","No implements \u2013 buy or rent at the showroom")),o(c)}if(r.startsWith("pump_")){let c=r.slice(5),l=e.pumps[c],h=[];return l.broken?h.push(De(`repair:${c}`,`Call mechanic \u20B9${je(tn.pumpRepair)}`,"primary")):h.push(De(`pump:${c}`,l.on?"\u23F9 Press STOP":"\u25B6 Press START","primary")),h.push(De(`pumppanel:${c}`,"Timer settings\u2026")),h}if(r.startsWith("valve_"))return[De(`valve:${r}`,lu(r)?"Close the valve":"Open the valve","primary")];if(r.startsWith("gate_")){let c=e.plots[+r.slice(5)];return[De(`gate:${r.slice(5)}`,c.gate?"Close canal gate":"Open canal gate","primary"),De("fillcanal","\u{1FAA3} Fill water can from canal")]}return r==="fruit"?o([De("sellat:fruit","Sell mosambi\u2026","primary")]):r==="opc"?o([De("sellat:opc","Sell oil palm FFB\u2026","primary")]):r==="yard"?o([De("sellat:yard","Sell grain & crops\u2026","primary")]):r==="fert"?[De("shop:fert","Buy fertilizer, seed, pesticide, tools\u2026","primary")]:r==="kirana"?o([De("shop:kirana","Buy groceries\u2026","primary"),De("sellat:dairy","Sell milk (dairy point)")]):r==="fuel"?o([De("fuelup","Fill tractor tank","primary"),De("shop:fuel","Buy diesel for the farm drums\u2026")]):r==="dealer"?o([De("dealer","Machinery \u2013 buy or rent\u2026","primary"),De("dlg:paint","Paint the tractor\u2026")]):r==="bank"?[De("panel:finance","Bank: loans & accounts","primary")]:r==="labour"?[De("panel:labour","Hire workers\u2026","primary")]:r==="vedika"?[De("dlg:jobs","Job board (neighbour fields)","primary"),De("advice","Ask the agriculture officer")]:r==="chai"?[De("chai","\u2615 Have a chai \u20B915","primary")]:[]}function ng(n){return n.sort((e,t)=>(t.cls.includes("primary")?1:0)-(e.cls.includes("primary")?1:0))}function lu(n){let e=we();return n==="valve_mos"?e.pumps.mos.valves[0]:e.pumps.palm.valves[+n.slice(-1)]}var ji=n=>we().tools[n]?!0:(ge(`!You don't have a ${es[n].name}. Buy one at the fertilizer shop.`,2),!1);function _g(n){let[e,t]=n.split(/:(.*)/s),i=we(),s=At;switch(e){case"new":{let r=(Ve("#farmname").value||"Grameen Farm").trim();Ef(!0,r);return}case"load":Ef(!1,"",+t);return;case"quality":ft.quality=+t,Ca(),b.renderer&&ge("Graphics quality applies after restarting the app.",0),kn==="menu"?Df():Pn();return;case"noop":return;case"tool":ll(t);return;case"farm":Of("overview");return;case"map":dl();return;case"cam":fg();return;case"speed":ft.speed=+t,Ca(),Ss();return;case"panel":Of(t);return;case"tab":Rt=t,Pn();return;case"close":Bf();return;case"closedlg":Wf();return;case"travel":Q1(+t);return;case"drive":case"exit":Ff();return;case"lower":vg();return;case"tinfo":sn("Tractor \u2013 45 HP",dS());return;case"inspect":sn(s.kind==="mos"?`Mosambi ${s.obj.id}`:`Oil palm ${s.obj.id}`,uS(s));return;case"mharvest":mn(`Picking mosambi from ${s.obj.id}`,4,"pick",45,10,()=>{let r=zh(s.obj);return r?`Picked ${r.fruits} fruit = ${r.kg.toFixed(1)} kg (A ${r.a.toFixed(0)} \xB7 B ${r.b.toFixed(0)} \xB7 C ${r.c.toFixed(0)} kg) \u2192 crates at the store.`:"Nothing to pick."},"pick");return;case"pharvest":if(!ji("pole"))return;mn(`Cutting bunches on ${s.obj.id}`,4.5,"pole",15,7,()=>{let r=Wh(s.obj);return Cn.thud(),r?`Cut ${r.bunches} bunch(es) = ${r.kg.toFixed(1)} kg FFB \u2192 produce store. Sell within a day!`:"No ripe bunches."},"chop");return;case"pour":if(!ji("can"))return;if(i.carry.water<15)return ge("!The can is empty. Fill it at a tap, cistern or the canal.",2);mn("Watering the basin",2.2,"can",8,2,()=>(i.carry.water-=15,s.kind==="mos"?Gh(s.obj,15):Vh(s.obj,15),`Poured 15 L. Soil water now ${Yt(s.obj.moisture)}.`),"pour");return;case"weed":if(!ji("hoe"))return;mn("Weeding the basin",3.2,"hoe",20,5,()=>{let r=s.obj.weeds;return s.obj.weeds=0,`Basin weeded (weeds ${r.toFixed(0)}% \u2192 0%).`},"hoe");return;case"fert":if(!ji("bag"))return;if(!i.carry.fert.id||i.carry.fert.kg<=0)return ge("!The fertilizer bag is empty \u2013 fill it at the store.",2);mn("Applying fertilizer in a ring",2.2,"bag",5,2,()=>rf(s.obj,s.kind==="palm"),"sow");return;case"tspray":if(!ji("sprayer"))return;if(!i.carry.spray.chem)return ge("!The knapsack sprayer is empty \u2013 fill it at the store.",2);mn("Spraying the tree",2.8,"sprayer",8,3,()=>af(s.obj,s.kind==="palm"),"spray");return;case"dig":if(!ji("hoe"))return;mn("Digging the patch with the hoe",3.5,"hoe",45,6,()=>(Xo(s.obj,s.k,1),`Patch dug (${Yt(ys(s.obj))} of ${s.obj.id} ploughed). A tractor does this 30\xD7 faster.`),"hoe");return;case"hoeweed":if(!ji("hoe"))return;mn("Hoeing out weeds",3,"hoe",30,5,()=>(cf(s.obj),`Weeds in ${s.obj.id}: ${s.obj.weeds.toFixed(0)}%.`),"hoe");return;case"sowtile":{if(!ji("seedbag"))return;let r=i.carry.seed;if(!r.crop)return ge("!The seed bag is empty \u2013 fill it at the input store.",2);let a=Xh(s.obj,s.k,r.crop);if(a)return ge("!"+a,2);let o=$h(kt[r.crop]);if(r.kg+1e-6<o)return ge(`!Not enough seed in the bag (need ${o.toFixed(2)}).`,2);mn(`Sowing ${kt[r.crop].name} by hand`,2.6,"seedbag",20,3,()=>(r.kg-=o,qh(s.obj,s.k,r.crop),r.kg<.001&&(r.crop=null),`Sown. ${Yt(Pr(s.obj))} of ${s.obj.id} sown.`),"sow");return}case"reap":if(!ji("sickle"))return;mn("Cutting the crop with the sickle",3.8,"sickle",50,7,()=>{var o;let r=((o=kt[s.obj.crop])==null?void 0:o.name)||"",a=qo(s.obj,s.k);return a>0?`Harvested ${a.toFixed(0)} kg ${r} \u2192 store.`:a===0?"Cut and stacked for the neighbour.":"Nothing to cut."},"cut");return;case"topdress":mn("Broadcasting urea",2,"bag",10,2,()=>i.carry.fert.kg<.703125?"!Bag is empty.":(i.carry.fert.kg-=.703125,hf(s.obj,.703125),`Top-dressed ${.703125.toFixed(1)} kg urea. Field N ${s.obj.n.toFixed(0)}.`),"sow");return;case"pspray":mn("Spraying the crop",2.5,"sprayer",15,3,()=>{let r=i.carry.spray;return!r.chem||r.L<4?"!Sprayer tank empty.":(r.L-=4,Yh(s.obj),r.L<1&&(r.chem=null),`Sprayed. Pest pressure ${s.obj.pest.toFixed(0)}%.`)},"spray");return;case"plotinfo":sn(s.obj.name,hS(s.obj));return;case"hiretill":{let r=s.obj;if(!Hn(tn.tillService*r.acres,"Leased land",`Tilling service ${r.id}`))return ge("!Not enough cash.",2);ii(120);for(let a=0;a<64;a++)Xo(r,a,1);r._told=!0,Ii(),ge(`A hired tractor ploughed ${r.name}. Ready to sow.`,1),Ni();return}case"hireharvest":{let r=s.obj,a=6*tn.wage;if(!Hn(a,"Leased land",`Harvest labour ${r.id}`))return ge("!Not enough cash for harvest wages.",2);ii(240);let o=0;for(let c=0;c<64;c++){let l=qo(r,c);l>0&&(o+=l)}Ii(),ge(`The crew harvested ${o.toFixed(0)} kg \u2192 store.`,1),$n();return}case"sleep":{let r=Ri(),a=Math.round((r>=6?30-r:6-r)*60);ii(a),i.player.energy=Math.min(100,40+a/60*9),js(!1),Qs(!1),Ii(),hl(),ge(`Slept ${Math.round(a/60)} hours. Game saved. ${ni(Xe())}.`,1),$n();return}case"nap":ii(120),i.player.energy=Math.min(100,i.player.energy+20),$n(),ge("Napped for 2 hours.",0);return;case"cook":if(dt("groceries")<1)return ge("!No groceries. Buy some at the kirana store in the village.",2);mn("Cooking rice, dal and curry",3,"hands",40,0,()=>(On("groceries",1),i.player.food=Math.min(100,i.player.food+55),i.player.energy=Math.min(100,i.player.energy+10),"Ate a hot meal. Food +55."));return;case"askmeal":if(!On("groceries",1))return ge('Sujatha: "There is nothing in the kitchen \u2013 please bring groceries from the kirana."',2);ii(30),i.player.food=Math.min(100,i.player.food+60),i.player.energy=Math.min(100,i.player.energy+12),ge("Sujatha served jonna rotte, pappu and pachi pulusu. Food +60.",1),Ss();return;case"talk":sn("Sujatha",`<p>${lS()}</p>`);return;case"fillcan":case"fillcanal":if(!ji("can"))return;if(e==="fillcanal"&&s.kind==="tile"&&!(s.obj.gate&&Zi()))return ge("!No water in the field channel \u2013 open the canal gate on a flowing day, or use a tap or cistern.",2);mn("Filling the water can",1.5,"can",3,0,()=>(i.carry.water=15,"Can full: 15 L."),"pour");return;case"milk":if(i.milked===Xe())return ge("The buffalo was already milked today.",0);mn("Milking the buffalo",3.5,"hands",25,3,()=>{i.milked=Xe();let r=5+(i.fedDay>=Xe()-1?3:0);return pn("milk",r),Cn.moo(),`Milked ${r} L. Sell it at the dairy point (kirana) \u2013 it sours in a day.`});return;case"feed":mn("Feeding fodder",2,"hands",10,2,()=>(i.fedDay=Xe(),"The cattle are fed. Well-fed buffalo give more milk."));return;case"refuel":{let r=60-i.tractor.fuel,a=Math.min(r,dt("diesel"));if(Math.hypot(b.tractor.position.x-17.6,b.tractor.position.z)>12)return ge("!Park the tractor next to the drums first.",2);if(a<=0)return ge(r<=0?"Tank is full.":"!No diesel in the drums.",2);On("diesel",a),i.tractor.fuel+=a,ge(`Filled ${a.toFixed(1)} L. Tank ${i.tractor.fuel.toFixed(0)} L.`,1),Ss();return}case"fuelup":{let r=60-i.tractor.fuel;if(Math.hypot(b.tractor.position.x-b.anchors.fuel.x,b.tractor.position.z-b.anchors.fuel.z)>14)return ge("!Bring the tractor to the pump.",2);if(r<=0)return ge("Tank is full.",0);if(!Hn(r*Je.diesel.buy,"General",`Diesel ${r.toFixed(0)} L (tractor)`))return ge("!Not enough cash.",2);i.tractor.fuel=60,ge(`Filled ${r.toFixed(1)} L diesel.`,1),Ss();return}case"hitch":i.tractor.hitch=t,i.tractor.lowered=!1,Di(),Cn.thud(),ge(`Hitched the ${gn[t].name}. ${t==="trailer"?"Load produce at the store.":"Lower it with the green button when you are on the field."}`,1),$n();return;case"unhitch":i.tractor.hitch=null,i.tractor.lowered=!1,Di(),Cn.thud(),$n();return;case"loadtrailer":{let r=uf();ge(r>0?`Loaded ${r.toFixed(0)} kg into the trailer. Drive to the village to sell.`:"Nothing to load (or the trailer is full).",r>0?1:0),ii(Math.ceil(r/100)*2),nr(),$n();return}case"unloadtrailer":{let r=df();ge(`Unloaded ${r.toFixed(0)} kg into the store.`,0),nr(),$n();return}case"pump":{let r=i.pumps[t];r.on=!r.on,Cn.switch(),r.on&&!i.power?ge("Power cut \u2013 the motor will start when power returns.",2):ge(r.on?"Motor started.":r.auto?`Motor stopped (the timer still runs ${r.t0}:00\u2013${r.t1}:00).`:"Motor stopped.",0),Ni();return}case"repair":if(!Hn(tn.pumpRepair,t==="mos"?"Mosambi":"Oil palm","Pump motor rewinding"))return ge("!Not enough cash.",2);ii(180),i.pumps[t].broken=!1,ge("The mechanic rewound the motor. Pump works again.",1),Ni();return;case"pumppanel":sn(t==="mos"?"Mosambi pump \u2013 starter panel":"Oil palm pump \u2013 starter panel",Uf(t));return;case"pset":{let[r,a,o]=t.split("|"),c=i.pumps[r];a==="auto"?c.auto=!c.auto:c[a]=(c[a]+ +o+24)%24,Qi(Uf(r));return}case"valve":mn("Turning the valve wheel",1.6,"hands",3,1,()=>{if(t==="valve_mos")i.pumps.mos.valves[0]=!i.pumps.mos.valves[0];else{let r=+t.slice(-1);i.pumps.palm.valves[r]=!i.pumps.palm.valves[r]}return lu(t)?"Valve opened \u2013 water flows to this block when the pump runs.":"Valve closed."});return;case"gate":mn("Lifting the canal gate",2,"hands",5,2,()=>{let r=i.plots[+t];return r.gate=!r.gate,Ii(),r.gate?Zo()?`${r.id} gate open. Water flows on your warabandi days.`:"Gate open, but the canal is closed this month.":`${r.id} gate closed.`});return;case"sellat":sn({fruit:"Fruit Centre",opc:"Oil Palm Collection Centre",yard:"Market Yard",dairy:"Dairy collection point"}[t],Cf(t));return;case"sellc":{let[r,a]=t.split("|"),o=ff(r);o&&ge(`Sold from the trailer for \u20B9${je(o.net)} (no transport charge).`,1),Qi(Cf(a)),nr();return}case"sells":{let[r,a]=t.split("|"),o=dt(r),c=Ko(r,o,!0);if(c){let l=o*tn.transportPerKg;Xi(-l,Je[r].ent||"General","Auto-rickshaw transport"),ge(`Sold ${o.toFixed(0)} ${Je[r].unit} for \u20B9${je(c.net-l)} after \u20B9${je(l)} auto transport.`,1)}Qi(Cf(a)),nr();return}case"sellgate":{let r=dt(t),a=Ko(t,r,!1);a&&ge(`Trader paid \u20B9${je(a.net)} at the farm gate.`,1),Pn(),nr();return}case"shop":sn({kirana:"Kirana Store",fuel:"Petrol Bunk",fert:"Fertilizer, Seeds & Tools"}[t],Pf(t));return;case"buy":{let[r,a,o]=t.split("|");ge(pf(r,+a),0),Qi(Pf(o));return}case"buytool":{let r=es[t];if(i.tools[t])return;if(!Hn(r.price,"General",`Bought ${r.name}`))return ge("!Not enough cash.",2);i.tools[t]=1,ge(`Bought a ${r.name}. It is on your tool bar.`,1),Qi(Pf("fert")),fl();return}case"dealer":sn("Tractor Showroom & Custom Hiring Centre",If());return;case"buymach":{let r=gn[t];if(i.machines[t])return;if(!Hn(r.price,"General",`Bought ${r.name}`))return ge(`!Need \u20B9${je(r.price)}. Take a loan at the bank.`,2);i.machines[t]=!0,Di(),ge(`${r.name} delivered to your implement rack at the garage.`,1),Qi(If());return}case"rentmach":{let r=gn[t];if(Ar(t))return;if(!Hn(r.rent,"General",`Rented ${r.name} for the day`))return ge("!Not enough cash.",2);i.rentals[t]=Xe(),Di(),ge(`${r.name} rented until midnight \u2013 it is waiting at your implement rack.`,1),Qi(If());return}case"loan":gf(+t),Pn();return;case"repay":xf(+t),Pn();return;case"hire":{let r=Ve("#hjob").value,a=+Ve("#hn").value,o=+Ve("#hd").value;mf(r,a,o),Pn();return}case"takejob":{let r=i.jobs.find(a=>a.id===t);r&&(r.taken=!0,ge(`Accepted: ${r.title}. Due ${ni(r.due)}.`,1)),ts&&Qi(Vf()),Rt&&Pn();return}case"advice":sn("Agriculture Extension Officer (AEO)",fS());return;case"chai":if(!Hn(15,"Household","Chai"))return;ii(15),i.player.energy=Math.min(100,i.player.energy+8),ge(cS(),0),Ss();return;case"dlg":sS(t);return;case"fill":rS(t);return;case"wear":{let[r,a]=t.split("|");i.custom[r]=+a,ol(),ts&&Qi(Hf()),Rt&&Pn();return}case"paint":{let r=+t;if(i.custom.tractor===r)return;if(!Hn(6e3,"General","Tractor repainting"))return ge("!Painting costs \u20B96,000.",2);i.custom.tractor=r,ol(),ge("The workshop repainted your tractor.",1),Qi(Mg());return}case"housepaint":{if(i.custom.walls===+t)return;if(!Hn(9e3,"Household","House painting"))return ge("!Painting the house costs \u20B99,000.",2);i.custom.walls=+t,ol(),ge("The painters finished \u2013 the house looks new!",1),Pn();return}case"signname":{let r=(Ve("#signin").value||i.name).trim().slice(0,24);i.custom.sign=r,ol(),ge("New farm name board painted.",1),Pn();return}case"solar":if(i.upgrades.solar)return;if(!Hn(185e3,"General","Solar pump panels (after PM-KUSUM subsidy)"))return ge("!Need \u20B91,85,000 (after subsidy).",2);i.upgrades.solar=!0,ge("Solar panels installed: your pumps run 9 AM\u20134 PM even in power cuts.",1),Pn();return;case"audio":ft.music=!ft.music,ru.on=ft.music,au(),Ca(),Pn();return;case"sens":ft.sens=Bn(+(ft.sens+ +t).toFixed(1),.4,2.5),Ca(),Pn();return;case"save":bg(+t),Pn();return;case"loadslot":Ef(!1,"",+t);return;case"quit":hl(),Bf(),ht&&Ff(),Df();return;case"uisize":ft.ui=Bn(+(ft.ui+ +t).toFixed(2),.7,1.5),Ca(),document.documentElement.style.setProperty("--ui",ft.ui),Pn();return;case"help":sn("How to play",pS());return}}function Ff(){let n=we().tractor;if(ht)ht=!1,ai=0,n.lowered=!1,Di(),b.player.position.set(n.x-Math.cos(n.ry)*2,0,n.z+Math.sin(n.ry)*2);else{if(Math.hypot(b.tractor.position.x-b.player.position.x,b.tractor.position.z-b.player.position.z)>4)return ge("Walk up to the tractor first.",0);ht=!0,In=null,Ve("#work").classList.add("hidden"),qe.yaw=n.ry+Math.PI,Di(),Cn.switch()}At=null,$n()}function vg(){let n=we().tractor;if(!n.hitch||n.hitch==="trailer")return ge("No working implement hitched.",0);if(!n.lowered&&!Ar(n.hitch))return ge("!The rental period is over. Rent it again at the showroom.",2);n.lowered=!n.lowered,Di(),Cn.thud(),ge(n.lowered?`${gn[n.hitch].name} working \u2013 drive slowly over the field (max ${Math.round(gn[n.hitch].speed*3.6)} km/h).`:"Implement raised.",0),$n()}function sS(n){let e=we(),t=e.carry;n==="fillbag"?sn("Fill fertilizer bag (25 kg)",`<p>Bag now: ${t.fert.id?`${t.fert.kg.toFixed(1)} kg ${Je[t.fert.id].name}`:"empty"}. Choosing another fertilizer returns the rest to the store.</p>`+["urea","dap","mop","micro"].filter(i=>Je[i]).map(i=>`<button class="wide" data-act="fill:bag|${i}">${Je[i].name}<small>In store ${dt(i).toFixed(1)} kg \xB7 ${Je[i].desc||""}</small></button>`).join("")):n==="fillseed"?sn("Fill seed bag",`<p>Bag now: ${t.seed.crop?`${t.seed.kg.toFixed(1)} ${Je[kt[t.seed.crop].seed].unit} ${kt[t.seed.crop].name}`:"empty"}.</p>`+Object.entries(kt).map(([i,s])=>`<button class="wide ${s.months.includes(nn())?"":"dim"}" data-act="fill:seed|${i}">${s.name} \u2013 ${s.seedPerAcre} ${Je[s.seed].unit}/acre<small>In store ${dt(s.seed).toFixed(1)} \xB7 sow in ${s.months.map(r=>wr[r]).join(", ")} \xB7 ${s.days} days</small></button>`).join("")+'<p class="small">Buy seed at the Fertilizer & Seeds shop in the village.</p>'):n==="fillspray"?sn("Fill knapsack sprayer (16 L)",["insecticide","fungicide"].map(i=>`<button class="wide" data-act="fill:spray|${i}">${Je[i].name}<small>${Je[i].desc||""} \xB7 uses 0.25 ${Je[i].unit} per tank \xB7 in store ${dt(i).toFixed(2)}</small></button>`).join("")):n==="filldrill"?sn("Fill seed drill hopper",Object.entries(kt).map(([i,s])=>`<button class="wide ${s.months.includes(nn())?"":"dim"}" data-act="fill:drill|${i}">${s.name}<small>In store ${dt(s.seed).toFixed(1)} ${Je[s.seed].unit} \xB7 ${s.seedPerAcre}/acre</small></button>`).join("")):n==="fillboom"?sn("Fill boom sprayer (400 L)",["insecticide","fungicide"].map(i=>`<button class="wide" data-act="fill:boom|${i}">${Je[i].name}<small>Uses 2 ${Je[i].unit} per 400 L tank \xB7 in store ${dt(i).toFixed(2)}</small></button>`).join("")):n==="wardrobe"?sn("Wardrobe",Hf()):n==="paint"?sn("Workshop \u2013 tractor paint",Mg()):n==="jobs"&&sn("Rythu Vedika \u2013 job board",Vf())}function rS(n){let[e,t]=n.split("|"),i=we(),s=i.carry;if(e==="bag"){s.fert.id&&s.fert.id!==t&&(pn(s.fert.id,s.fert.kg),s.fert={id:null,kg:0});let r=s.fert.id===t?s.fert.kg:0,a=Math.min(25-r,dt(t));if(a<=0)return ge(r?"The bag is already full.":`!No ${Je[t].name} in store \u2013 buy it in the village.`,2);On(t,a),s.fert={id:t,kg:r+a},ge(`Bag filled: ${s.fert.kg.toFixed(1)} kg ${Je[t].name}.`,1),i.tools.bag&&ll("bag")}else if(e==="seed"){let r=kt[t].seed;s.seed.crop&&s.seed.crop!==t&&(pn(kt[s.seed.crop].seed,s.seed.kg),s.seed={crop:null,kg:0});let a=s.seed.crop===t?s.seed.kg:0,o=Math.min(30-a,dt(r));if(o<=0)return ge(a?"The seed bag is already full.":`!No ${Je[r].name} in store \u2013 buy it in the village.`,2);On(r,o),s.seed={crop:t,kg:a+o},ge(`Seed bag: ${s.seed.kg.toFixed(1)} ${Je[r].unit} ${kt[t].name}.`,1),i.tools.seedbag&&ll("seedbag")}else if(e==="spray"){if(!On(t,.25))return ge(`!Need 0.25 ${Je[t].unit} of ${Je[t].name} in store.`,2);s.spray={chem:t,L:16},ge(`Sprayer filled with ${Je[t].name} mix (16 L).`,1),ll("sprayer")}else if(e==="drill"){let r=i.tractor,a=kt[t].seed;r.hopper.crop&&r.hopper.crop!==t&&(pn(kt[r.hopper.crop].seed,r.hopper.kg),r.hopper={crop:null,kg:0});let o=r.hopper.crop===t?r.hopper.kg:0,c=Math.min(qd-o,dt(a));if(c<=0)return ge(`!No ${Je[a].name} in store.`,2);On(a,c),r.hopper={crop:t,kg:o+c},ge(`Seed drill hopper: ${r.hopper.kg.toFixed(0)} ${Je[a].unit} ${kt[t].name}.`,1)}else if(e==="boom"){if(!On(t,2))return ge(`!Need 2 ${Je[t].unit} of ${Je[t].name} in store.`,2);i.tractor.boom={chem:t,L:Yd},ge(`Boom sprayer filled (400 L ${Je[t].name} mix).`,1)}Cn.pour(),Wf(),fl()}function aS(){let n=Lr({shirt:12720219,lower:12720219,sari:!0,skin:9067066});n.position.set(8.5,.3,6.2),b.scene.add(n),ws.family=n;let e=[16119285,2001125,16635957,9315498,4431943,16740419,7162945,2533018],t=[[350,-58],[372,-58],[392,-58],[414,-58],[436,-58],[345,-70],[368,-70],[450,-72],[462,-54],[478,-58],[390,-70]];for(let i=0;i<10;i++){let s=i%3===0,r=Lr({shirt:e[i%8],lower:s?e[(i+3)%8]:i%2?3043248:16447210,sari:s,towel:!s&&i%4===1?16777215:0,skin:[10251077,9067066,11566422][i%3]}),a=t[i%t.length];r.position.set(a[0],0,a[1]),Object.assign(r.userData,{goal:null,wait:Math.random()*4,spots:t}),b.scene.add(r),ws.villagers.push(r)}for(let i=0;i<6;i++){let s=Lr({shirt:e[(i+2)%8],lower:i%2?3043248:16447210,sari:i%3===2,towel:i%3===2?0:16777215});s.visible=!1,b.scene.add(s),ws.workers.push(s)}}function Af(n,e,t,i,s,r){let a=e-n.position.x,o=t-n.position.z,c=Math.hypot(a,o);if(c<.4)return!0;let l=Math.min(c,s*i);return n.position.x+=a/c*l,n.position.z+=o/c*l,n.rotation.y=Math.atan2(a,o),_s(n,"walk",r,s/1.3),!1}var Rf=n=>n==="ffb"?"pole":n.startsWith("weed")?"hoe":n.startsWith("spray")?"sprayer":n.startsWith("fert")?"bag":"pick";function oS(n,e){if(kn!=="play")return;let t=Ri(),i=ht?b.tractor.position:b.player.position,s=ws.family;if(s){let a=t>=6&&t<9||t>=18&&t<21,o=a?[8.5,5]:t>=21||t<6?[-7.5,4]:t<13?[-3,-15]:[-8,-11],c=Af(s,o[0],o[1],n,1.1,e);s.position.y=Fr(s.position)?.3:0;let l=!a&&t>=9&&t<13;c?(Ci(s,l?"hoe":null),_s(s,a?"hands":l?"hoe":"idle",e)):s.userData.toolId&&Ci(s,null)}if(Math.hypot(i.x-400,i.z+64)<260)for(let a of ws.villagers){let o=a.userData;if(o.wait>0){o.wait-=n,_s(a,"idle",e);continue}if(!o.goal){let c=o.spots[Math.floor(Math.random()*o.spots.length)];o.goal=[c[0]+(Math.random()-.5)*6,c[1]+(Math.random()-.5)*4]}Af(a,o.goal[0],o.goal[1],n,1.2,e)&&(o.goal=null,o.wait=2+Math.random()*8)}let r=[];if(t>=8&&t<17)for(let a of we().contracts)for(let o=0;o<a.workers&&r.length<6;o++)r.push(a.job);ws.workers.forEach((a,o)=>{let c=r[o];a.visible=!!c;let l=a.userData;if(!c){l.tree=null,l.placed=!1;return}let h=c.includes("palm")||c==="ffb"?we().palms:we().mos;if((!l.tree||l.jobId!==c)&&(l.jobId=c,l.tree=h[Math.floor(Math.random()*h.length)],l.placed||(a.position.set(l.tree.x+3,0,l.tree.z-2),l.placed=!0),l.work=0,Ci(a,Rf(c)==="pick"?null:Rf(c))),Af(a,l.tree.x+1.2,l.tree.z+1.2,n,1.4,e)&&(l.work+=n,a.rotation.y=Math.atan2(l.tree.x-a.position.x,l.tree.z-a.position.z),_s(a,Rf(c),e),l.work>8)){let d=h.filter(u=>Math.abs(u.x-l.tree.x)<14&&Math.abs(u.z-l.tree.z)<14);l.tree=d[Math.floor(Math.random()*d.length)],l.work=0}})}function lS(){let n=we(),e=[],t=n.mos.filter(r=>r.moisture<.3).length,i=n.palms.filter(r=>r.moisture<.3).length,s=n.palms.reduce((r,a)=>r+a.ripe.length,0);return n.player.food<35&&e.push("You have not eaten properly today. Sit, I will serve you something hot."),i>50&&e.push(`Ramulu said ${i} palms in the plantation look thirsty. Did the motor run today?`),t>40&&e.push(`The mosambi basins near the road are dry \u2013 ${t} trees. Check the valve.`),s>40&&e.push(`There are many orange bunches on the palms (${s}). The collection centre weighs FFB until 6 PM.`),dt("groceries")<3&&e.push("Rice and dal are almost finished. Please bring groceries from the kirana."),n.loan>35e4&&e.push("The bank loan keeps growing. Let us sell the fruit before prices fall."),nn()===9&&e.push("Bathukamma is coming! The girls are collecting tangedu and gunugu flowers."),n.milked!==Xe()&&e.push("The buffalo is waiting to be milked. The dairy point pays well for fresh milk."),e.push("Our elders always said: the land gives back what you give it.","Ask the officer at the Rythu Vedika before buying expensive pesticides.","The children want to ride in the tractor-trailer to the santha this week."),e[Math.floor(Math.random()*Math.min(e.length,3))]}function cS(){let n=["mosambi_a","ffb","maize","groundnut","cotton","tomato"].filter(s=>Je[s]),e=n[Math.floor(Math.random()*n.length)],t=B.pmul&&B.pmul[e]||1,i=t>1.08?"going up nicely":t<.93?"very low \u2013 better wait":"steady";return`Chai-wallah: "${Je[e].name} prices are ${i} this week \u2013 \u20B9${Ta(e).toFixed(1)} at the centre."`}function bg(n){try{localStorage.setItem(cl(n),JSON.stringify(we())),ge(n===0?"Autosaved.":`Saved to slot ${n}.`,n===0?-1:1)}catch(e){ge("Save failed: "+e.message,3)}}function hl(){kn==="play"&&bg(0)}window.grameenSave=hl;document.addEventListener("visibilitychange",()=>{document.hidden&&hl()});function xi(n){return String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}var Yt=n=>`${Math.round(n*100)}%`;function yi(n,e=100,t=""){return`<span class="bar ${t}"><i style="width:${Bn(n/e*100,0,100)}%"></i></span>`}function ge(n,e=0){if(e<0)return;n=String(n),n.startsWith("!")&&(n=n.slice(1),e=Math.max(e,2),Cn.bad());let t=document.createElement("div");for(t.className="toast l"+e,t.textContent=n,Ve("#toasts").prepend(t);Ve("#toasts").children.length>4;)Ve("#toasts").lastChild.remove();setTimeout(()=>t.classList.add("fade"),4200),setTimeout(()=>t.remove(),5e3)}function $n(){Ss(),Ni(),fl()}function Ss(){if(kn!=="play")return;let n=we(),e=n.weather,t=`<div class="clock">${Lh(n.min)}</div><div class="date">${ni(Xe())} \xB7 ${Er(nn())}</div>
   <div class="wx">${e.cond} \xB7 ${ef().toFixed(0)}\xB0C ${n.power?"":'\xB7 <b class="warn">Power cut</b>'}</div>`;if(ht){let i=n.tractor;t+=`<div class="wx">\u{1F69C} ${Math.abs(ai*3.6).toFixed(0)} km/h \xB7 Diesel ${i.fuel.toFixed(1)} L${i.hitch?` \xB7 ${gn[i.hitch].name.split(" ")[0]} ${i.hitch==="trailer"?"":i.lowered?'<b class="ok">WORKING</b>':"raised"}`:""}${i.hitch==="trailer"?` \xB7 load ${Ea().toFixed(0)} kg`:""}${i.hitch==="seeddrill"?` \xB7 seed ${i.hopper.kg.toFixed(0)}`:""}${i.hitch==="sprayer"?` \xB7 tank ${i.boom.L.toFixed(0)} L`:""}</div>`}Ve("#hud-left").innerHTML=t,Ve("#hud-mid").innerHTML=`<div class="cash">\u20B9${je(n.cash)}</div><div class="stats">Energy ${yi(n.player.energy,100,n.player.energy<25?"low":"")} Food ${yi(n.player.food,100,n.player.food<25?"low":"")}</div>`,Ve("#hud-right").innerHTML=`<div class="speed">${[1,5,20].map(i=>`<button class="${ft.speed===i?"on":""}" data-act="speed:${i}">${i}\xD7</button>`).join("")}</div>
   <button data-act="cam">${Ct===1?"1st":"3rd"}</button><button data-act="map" class="${Ct===2?"on":""}">MAP</button><button class="farm" data-act="farm">FARM</button>`}function Ni(){if(kn!=="play")return;let n=At,e="";Ct===2?(e=`<div class="card"><b>Map</b><br><small>Drag to pan, pinch to zoom, tap a tree to inspect.</small><div class="places">${pg.map((t,i)=>`<button data-act="travel:${i}">${t[0]}</button>`).join("")}</div></div>`,n&&(e+=ig(n))):n&&(e=ig(n)),Ve("#card").innerHTML=e,Ve("#actions").innerHTML=In?"":yg(n).map(t=>`<button class="act ${t.cls}" data-act="${t.id}">${t.label}</button>`).join("")}function ig(n){var e;if(n.kind==="mos"){let t=n.obj;return`<div class="card"><b>Mosambi ${t.id}</b> \xB7 ${(t.age/365).toFixed(1)} yrs<br>${Bh(t)}${qi(t)?` \xB7 ${t.fruits} fruit @ ${t.fw.toFixed(0)} g`:""}<br>Health ${yi(t.health)} Water ${yi(t.moisture,1,t.moisture<.3?"low":"blue")}<br>Weeds ${yi(t.weeds,100,"low")}${t.psylla>10?' <b class="warn">Psylla</b>':""}${t.canker>10?' <b class="warn">Canker</b>':""}</div>`}if(n.kind==="palm"){let t=n.obj;return`<div class="card"><b>Oil palm ${t.id}</b> \xB7 ${(t.age/365).toFixed(1)} yrs<br>Ripe bunches: <b>${t.ripe.length}</b>${t.ripe.some(i=>i>7)?' <b class="warn">over-ripe</b>':""} \xB7 developing ${t.bunches.length}<br>Health ${yi(t.health)} Water ${yi(t.moisture,1,t.moisture<.3?"low":"blue")}<br>Weeds ${yi(t.weeds,100,"low")}${t.beetle>10?' <b class="warn">Beetle</b>':""}</div>`}if(n.kind==="tile"){let t=n.obj,i=n.k,s=t.cut[i]?"Stubble (harvested)":t.sown[i]?t.stage==="Ready"?"Ripe \u2013 harvest":`${((e=kt[t.crop])==null?void 0:e.name)||"Crop"} ${Yt(t.growth)}`:["Unploughed","Ploughed","Fine tilth (rotavated)"][t.soil[i]],r=we().jobs.find(a=>a.plot===t.id);return`<div class="card"><b>${t.name}</b> \xB7 patch ${String.fromCharCode(65+i%8)}${Math.floor(i/8)+1}<br>This patch: <b>${s}</b><br>Ploughed ${Yt(ys(t))} \xB7 sown ${Yt(Pr(t))} \xB7 weeds ${t.weeds.toFixed(0)}%${r?`<br><b class="ok">Job: ${xi(r.title)} \u2013 \u20B9${je(r.reward)}${r.taken?"":" (accept at Rythu Vedika)"}</b>`:""}</div>`}if(n.kind==="tractor"){let t=we().tractor;return`<div class="card"><b>Tractor</b> \xB7 Diesel ${t.fuel.toFixed(1)} L \xB7 ${t.hitch?gn[t.hitch].name:"no implement"}</div>`}if(n.kind==="family"){let t=Ri();return`<div class="card"><b>Sujatha</b> (your wife)<br><small>${t>=6&&t<9||t>=18&&t<21?"Cooking in the kitchen":"Working around the house"}</small></div>`}if(n.kind==="anchor"){let t=n.id,i=n.obj.te?`<br><span class="te">${n.obj.te}</span>`:"";if(t.startsWith("pump_")){let s=t.slice(5),r=we().pumps[s];return`<div class="card"><b>${n.obj.name}</b><br>${r.broken?'<b class="warn">Motor burnt out</b>':Xs(s)?'<b class="ok">RUNNING</b>':"Stopped"} \xB7 borewell ${Yo(s).toFixed(0)} L/min<br>Timer ${r.auto?`${r.t0}:00\u2013${r.t1}:00`:"off"} \xB7 today ${(r.today/1e3).toFixed(1)} kL</div>`}if(t.startsWith("valve_"))return`<div class="card"><b>${n.obj.name}</b><br>${lu(t)?'<b class="ok">OPEN</b>':'<b class="warn">CLOSED</b>'}</div>`;if(t.startsWith("gate_")){let s=we().plots[+t.slice(5)];return`<div class="card"><b>${n.obj.name}</b><br>Gate ${s.gate?"OPEN":"closed"} \xB7 Canal ${Zo()?Zi()?"flowing today":"not your turn today":"closed this month"}</div>`}return t==="store"?`<div class="card"><b>${n.obj.name}</b>${i}<br><small>Bag: ${ir("bag")} \xB7 Seed: ${ir("seedbag")}${we().tools.sprayer?" \xB7 Sprayer: "+ir("sprayer"):""}</small></div>`:t==="cattle"?`<div class="card"><b>${n.obj.name}</b>${i}<br><small>Milk in store: ${dt("milk").toFixed(0)} L \xB7 ${we().milked===Xe()?"milked today":"not milked yet today"}</small></div>`:`<div class="card"><b>${n.obj.name}</b>${i}</div>`}return""}function hS(n){let e=kt[n.crop],t=we().jobs.find(i=>i.plot===n.id);return n.owner==="nbr"?`<p>${xi(n.name)} belongs to a neighbour.</p>${t?`<p class="ok">Open job: <b>${xi(t.title)}</b> \u2013 \u20B9${je(t.reward)}, due ${ni(t.due)}. ${t.taken?"You accepted it.":"Accept it at the Rythu Vedika job board."}</p>`:"<p>No work offered here now. Check the Rythu Vedika job board.</p>"}`:`<table><tr><td>Stage</td><td>${n.stage}${e?` \u2013 ${e.name} ${Yt(n.growth)}`:""}</td></tr><tr><td>Ploughed / sown</td><td>${Yt(ys(n))} / ${Yt(Pr(n))}</td></tr><tr><td>Soil water</td><td>${yi(n.moisture,1,"blue")} ${Yt(n.moisture)}</td></tr><tr><td>Weeds / pests</td><td>${n.weeds.toFixed(0)}% / ${n.pest.toFixed(0)}%</td></tr><tr><td>Nitrogen</td><td>${n.n.toFixed(0)} (${Cr(n.n)})</td></tr><tr><td>Canal gate</td><td>${n.gate?"open":"closed"}</td></tr>${e?`<tr><td>Health / yield outlook</td><td>${n.health.toFixed(0)}% / ${Yt(n.yp)}</td></tr><tr><td>Expected</td><td>${je(e.yieldKg*n.yp*Pr(n))} kg</td></tr>`:""}</table>
  <p class="small">Each field is 64 patches of 8\xD78 m. Plough every patch (hoe, cultivator or rotavator \u2013 rotavated patches yield 5% more), sow it (seed bag or seed drill), open the canal gate on the south bund, top-dress urea, hoe or spray, and cut it when ripe (sickle or harvester).</p>`}function sg(n){return`<table class="small"><tr><td>N</td><td>${n.n.toFixed(0)} ${Cr(n.n)}</td><td>P</td><td>${n.p.toFixed(0)} ${Cr(n.p)}</td></tr><tr><td>K</td><td>${n.k.toFixed(0)} ${Cr(n.k)}</td><td>Micro</td><td>${n.mi.toFixed(0)} ${Cr(n.mi)}</td></tr></table>`}function uS(n){let e=n.obj;return n.kind==="mos"?`<p><b>${Bh(e)}</b>${e.bahar?` \xB7 bahar ${e.bahar}`:""}<br>Age ${(e.age/365).toFixed(1)} years \xB7 health ${e.health.toFixed(0)}%</p>
    <table><tr><td>Soil water</td><td>${Yt(e.moisture)} ${yi(e.moisture,1,"blue")}</td></tr><tr><td>Fruit</td><td>${e.fruits} @ ${e.fw.toFixed(0)} g \xB7 quality ${Yt(e.q)}</td></tr><tr><td>Expected yield</td><td>${kh(e).toFixed(0)} kg</td></tr>
    <tr><td>Psylla / canker / gummosis</td><td>${e.psylla.toFixed(0)} / ${e.canker.toFixed(0)} / ${e.gum.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${e.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${e.yearKg.toFixed(0)} kg</td></tr></table>${sg(e)}
    <p class="small"><b>Bahar:</b> close the mosambi valve until soil water stays under 30% for 21 days ("Rested"), then irrigate heavily in a window \u2013 Ambe (Jan\u2013Feb), Mrig (Jun\u2013Jul) or Hasta (Sep\u2013Oct). Fruit matures ~220 days after flowering.</p>`:`<p>Age ${(e.age/365).toFixed(1)} years \xB7 health ${e.health.toFixed(0)}%</p><table><tr><td>Soil water</td><td>${Yt(e.moisture)} ${yi(e.moisture,1,"blue")}</td></tr><tr><td>Ripe bunches</td><td>${e.ripe.length} (${Hh(e).toFixed(1)} kg each)${e.ripe.some(t=>t>7)?' \u2013 <b class="warn">over-ripe</b>':""}</td></tr><tr><td>Developing bunches</td><td>${e.bunches.length}</td></tr><tr><td>Bunches lost</td><td>${e.lost}</td></tr><tr><td>Beetle / bud rot</td><td>${e.beetle.toFixed(0)} / ${e.budRot.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${e.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${e.yearKg.toFixed(0)} kg</td></tr></table>${sg(e)}<p class="small">A bunch ripens ~150 days after flowering (loose orange fruitlets) and rots 20 days later. Cut every 7\u201310 days with the pole and get FFB to the collection centre the same day.</p>`}function dS(){let n=we().tractor;return`<p>Diesel <b>${n.fuel.toFixed(1)} L</b> / 60 L \xB7 Implement: <b>${n.hitch?gn[n.hitch].name:"none"}</b></p><table>${Object.entries(gn).map(([e,t])=>`<tr><td>${t.name}</td><td>${we().machines[e]||e==="trailer"?"owned":we().rentals[e]===Xe()?"rented today":"\u2014"}</td><td class="small">${t.desc}</td></tr>`).join("")}</table>
  ${n.hitch==="trailer"?`<p>Trailer load: ${Object.entries(we().cargo).filter(([,e])=>e>0).map(([e,t])=>`${Je[e].name} ${t.toFixed(0)} kg`).join(", ")||"empty"}</p>`:""}${n.hitch==="seeddrill"?`<p>Seed hopper: ${n.hopper.kg.toFixed(1)} ${n.hopper.crop?kt[n.hopper.crop].name:""}</p>`:""}${n.hitch==="sprayer"?`<p>Boom tank: ${n.boom.L.toFixed(0)} L ${n.boom.chem?Je[n.boom.chem].name:""}</p>`:""}
  <p class="small">Hitch at the rack beside the garage. On a field press <b>Lower</b> and drive slowly: every 8\xD78 m patch you pass gets ploughed / sown / sprayed / harvested. The boom sprayer also treats orchard trees you drive past.</p>`}function Uf(n){let e=we().pumps[n];return`<p>${Zh[n].name}: yield this month <b>${Yo(n).toFixed(0)} L/min</b>. ${e.broken?'<b class="warn">Motor burnt out.</b>':Xs(n)?'<b class="ok">Running</b>':"Stopped"}${we().power?"":' \xB7 <b class="warn">Power cut</b>'}</p>
   <table><tr><td>Daily timer</td><td><button data-act="pset:${n}|auto">${e.auto?"Enabled":"Disabled"}</button></td></tr>
   <tr><td>Start</td><td><button data-act="pset:${n}|t0|-1">\u2212</button> ${e.t0}:00 <button data-act="pset:${n}|t0|1">+</button></td></tr>
   <tr><td>Stop</td><td><button data-act="pset:${n}|t1|-1">\u2212</button> ${e.t1}:00 <button data-act="pset:${n}|t1|1">+</button></td></tr>
   <tr><td>Valves</td><td>${n==="palm"?`West ${e.valves[0]?"open":"closed"}, East ${e.valves[1]?"open":"closed"}`:e.valves[0]?"open":"closed"} <small>(turn them by hand at the red/green wheels in the field)</small></td></tr>
   <tr><td>Pumped today</td><td>${(e.today/1e3).toFixed(1)} kL</td></tr></table>
   <p class="small">Never run the pump with every valve closed \u2013 the motor overheats and burns out.</p>`}function Cf(n){let e=(n==="fruit"?["mosambi_a","mosambi_b","mosambi_c"]:n==="opc"?["ffb","ffb_low"]:n==="dairy"?["milk"]:["paddy","maize","groundnut","cotton","tomato"]).filter(r=>Je[r]),t=we().tractor,i=t.hitch==="trailer"&&(ht||Math.hypot(t.x-b.player.position.x,t.z-b.player.position.z)<30),s=e.map(r=>{let a=we().cargo[r]||0,o=dt(r),c=Jo(r,1,!0),l=n==="dairy"?0:tn.transportPerKg;return`<tr><td>${Je[r].name}</td><td>\u20B9${Ta(r).toFixed(1)}</td>
    <td>${a>=1?`${a.toFixed(0)} ${Je[r].unit} ${i?`<button class="primary" data-act="sellc:${r}|${n}">Sell \u20B9${je(c.net*a)}</button>`:"<small>trailer not here</small>"}`:"\u2013"}</td>
    <td>${o>=1?`${o.toFixed(0)} ${Je[r].unit} <button data-act="sells:${r}|${n}">${n==="dairy"?"Sell":"Send by auto"} \u20B9${je(c.net*o-o*l)}</button>`:"\u2013"}</td></tr>`}).join("");return`<p class="small">Bring produce in your <b>tractor-trailer</b> (load it at the store) for full price. Produce still at the farm can be sent by auto-rickshaw for \u20B9${tn.transportPerKg}/kg.</p>
   <table class="sell"><tr><th>Produce</th><th>Price</th><th>In trailer</th><th>At farm store</th></tr>${s}</table>`}function Pf(n){let e=n==="kirana"?["groceries"]:n==="fuel"?["diesel"]:Object.keys(Je).filter(i=>["Fertilizer","Pesticide","Seed"].includes(Je[i].cat)),t=n==="fert"?Object.entries(es).filter(([,i])=>i.price).map(([i,s])=>`<tr><td>${s.icon} ${s.name}<br><small>${s.desc||""}</small></td><td>tool</td><td>\u20B9${je(s.price)}</td><td>${we().tools[i]?"owned":""}</td><td>${we().tools[i]?"":`<button data-act="buytool:${i}">Buy</button>`}</td></tr>`).join(""):"";return`<p>Cash: <b>\u20B9${je(we().cash)}</b></p><table class="sell"><tr><th>Item</th><th>Pack</th><th>Price</th><th>Have</th><th></th></tr>${t}${e.map(i=>{let s=Je[i],r=s.pack*s.buy,a=i==="groceries"?7:i==="diesel"?10:5;return`<tr><td>${s.name}<br><small>${s.desc||""}</small></td><td>${s.pack} ${s.unit}</td><td>\u20B9${je(r)}</td><td>${dt(i).toFixed(i==="insecticide"||i==="fungicide"?2:0)}</td><td><button data-act="buy:${i}|1|${n}">Buy 1</button><button data-act="buy:${i}|${a}|${n}">\xD7${a}</button></td></tr>`}).join("")}</table>`}function If(){let n=we();return`<p>Cash: <b>\u20B9${je(n.cash)}</b>. Buy machines, or rent them for a day from the Custom Hiring Centre (delivered to your rack until midnight).</p><table class="sell"><tr><th>Machine</th><th>Buy</th><th>Rent / day</th></tr>${Object.entries(gn).filter(([e])=>e!=="trailer").map(([e,t])=>`<tr><td><b>${t.name}</b><br><small>${t.desc}</small></td><td>${n.machines[e]?"Owned":`<button data-act="buymach:${e}">\u20B9${je(t.price)}</button>`}</td><td>${n.machines[e]?"":n.rentals[e]===Xe()?"Rented today":`<button data-act="rentmach:${e}">\u20B9${je(t.rent)}</button>`}</td></tr>`).join("")}</table><p class="small">The Grameen Bank next door gives KCC loans at 7%.</p>`}var zf=n=>"#"+n.toString(16).padStart(6,"0");function Hf(){let n=we().custom;return`<p>Shirt</p><div class="row">${Qo.map((e,t)=>`<button class="swatch ${n.shirt===t?"on":""}" style="background:${zf(e)}" data-act="wear:shirt|${t}"></button>`).join("")}</div>
   <p>Lower</p><div class="row">${Ra.map((e,t)=>`<button class="${n.lower===t?"on":""}" data-act="wear:lower|${t}">${e[0]}</button>`).join("")}</div>
   <p>Head / towel</p><div class="row">${jo.map((e,t)=>`<button class="${n.towel===t?"on":""}" data-act="wear:towel|${t}">${e[0]}</button>`).join("")}</div>`}function Mg(){let n=we().custom;return`<p>Repainting costs \u20B96,000.</p><div class="row">${il.map((e,t)=>`<button class="swatch big ${n.tractor===t?"on":""}" style="background:${zf(e)}" data-act="paint:${t}"></button>`).join("")}</div>`}function Vf(){let n=we();return`<p>Neighbours post field work here. Do it with your own machines or by hand; you get paid when it is done.</p>${n.jobs.length?n.jobs.map(e=>`<div class="card"><b>${xi(e.title)}</b> \u2013 \u20B9${je(e.reward)}<br><small>${e.type==="plough"?"Plough at least 90% of the field":"Cut all the ripe paddy"} \xB7 due ${ni(e.due)}</small> ${e.taken?'<b class="ok">Accepted</b>':`<button class="primary" data-act="takejob:${e.id}">Accept</button>`}</div>`).join(""):"<p>No jobs posted today. Check again tomorrow.</p>"}<p class="small">Fields N1 and N2 are west of the farm, north of the leased land. Jobs completed: ${n.stats.jobs||0}.</p>`}function fS(){let n=nn(),e=[];e.push(`<b>Season:</b> ${Er(n)} (${["Yasangi (Rabi)","Yasangi (Rabi)","Yasangi harvest","Summer \u2013 irrigate trees","Summer \u2013 irrigate trees","Vanakalam (Kharif) sowing","Vanakalam sowing","Vanakalam","Vanakalam","Kharif harvest / Yasangi prep","Yasangi sowing","Yasangi"][n]}).`);let t=Object.entries(kt).filter(([,i])=>i.months.includes(n)).map(([,i])=>i.name);return e.push(`<b>Can be sown now:</b> ${t.join(", ")||"nothing \u2013 prepare land"}.`),e.push("<b>Mosambi:</b> 500 g N, 300 g P, 600 g K per tree per year in 2\u20133 splits. Spray imidacloprid at new flush against psylla."),e.push("<b>Oil palm:</b> harvest every 7\u201310 days; deliver FFB within 24 hours. Needs 150\u2013250 L water per palm per day in summer."),e.push("<b>Schemes:</b> Rythu Bharosa pays \u20B96,000/acre each season on 15 Jun and 15 Dec. Solar pumps under PM-KUSUM are subsidised (FARM \u25B8 Customize)."),e.map(i=>`<p>${i}</p>`).join("")}function pS(){return"<ul><li><b>Tools:</b> choose a tool on the bottom bar; actions that use it turn green. Fill bags at the store, the can at taps, cisterns or the canal.</li><li><b>Trees:</b> pick mosambi by hand, cut palm bunches with the pole, weed basins with the hoe, pour water, apply fertilizer, spray.</li><li><b>Irrigation:</b> start the motor at the pump house; open or close valves by hand at the wheels in the field (green = open); set daily timers on the starter panel.</li><li><b>Fields:</b> 64 patches each. Dig (hoe) or plough (cultivator/rotavator), sow (seed bag/drill), open the canal gate, top-dress, cut with the sickle or harvester.</li><li><b>Selling:</b> load the trailer at the store, drive to the village. FFB and milk spoil fast.</li><li><b>Jobs:</b> the Rythu Vedika board pays for ploughing or harvesting neighbours' fields.</li><li><b>You:</b> eat (stove, or ask Sujatha), sleep, have chai. Tired farmers move slowly.</li><li>1\xD7/5\xD7/20\xD7 speed up time. Keyboard: WASD, E act, F drive, R lower, M map, 1\u20139 tools.</li></ul>"}function sn(n,e){ts={title:n},Ve("#dialog").innerHTML=`<div class="dlg"><div class="dh"><b>${xi(n)}</b><button data-act="closedlg">\u2715</button></div><div class="db">${e}</div></div>`,Ve("#dialog").classList.remove("hidden")}function Qi(n){let e=Ve("#dialog .db");e&&(e.innerHTML=n),Ss()}function Wf(){ts=null,Ve("#dialog").classList.add("hidden"),$n()}function Of(n){Rt=n,Pn(),Ve("#panel").classList.remove("hidden")}function Bf(){Rt=null,Ve("#panel").classList.add("hidden"),$n()}var mS=[["overview","Overview"],["trees","Trees"],["fields","Fields"],["water","Water"],["store","Store"],["market","Market"],["labour","Labour"],["jobs","Jobs"],["finance","Finance"],["diary","Diary"],["custom","Customize"],["system","Settings"]];function Pn(){if(!Rt)return;let n=we(),e="";if(Rt==="overview"){let t=Qd(5),i=n.palms.reduce((o,c)=>o+c.ripe.length,0),s=n.mos.filter($s).length,r=n.mos.filter(o=>o.moisture<.3).length,a=n.palms.filter(o=>o.moisture<.3).length;e=`<h3>${xi(n.name)} \xB7 ${ni(Xe())}</h3>
    <div class="grid"><div><b>Today</b><br>${n.weather.cond}, ${n.weather.tMin.toFixed(0)}\u2013${n.weather.tMax.toFixed(0)}\xB0C, rain ${n.weather.rain.toFixed(0)} mm, ET\u2080 ${Nh().toFixed(1)} mm</div>
    <div><b>Forecast</b><br>${t.map(o=>`${ni(o.day).slice(0,3)}: ${o.cond} ${o.tMax.toFixed(0)}\xB0`).join("<br>")}</div>
    <div><b>To do</b><br>${s?`${s} mosambi trees ready to pick<br>`:""}${i?`${i} ripe palm bunches<br>`:""}${r?`<span class="warn">${r} mosambi trees dry</span><br>`:""}${a?`<span class="warn">${a} palms dry</span><br>`:""}${n.plots.filter(o=>o.stage==="Ready"&&o.owner!=="nbr").length?"Field crop ready to harvest<br>":""}${dt("ffb")>1?`<span class="warn">${dt("ffb").toFixed(0)} kg FFB waiting \u2013 sell today</span><br>`:""}${n.milked!==Xe()?"Milk the buffalo<br>":""}${n.jobs.filter(o=>o.taken).map(o=>`Job: ${xi(o.title)}<br>`).join("")}${n.player.food<30?"You are hungry \u2013 eat<br>":""}</div>
    <div><b>Money</b><br>Cash \u20B9${je(n.cash)}<br>KCC loan \u20B9${je(n.loan)}<br>Net \u20B9${je(n.cash-n.loan)}</div></div>
    <p class="small">Produced so far: mosambi ${je(n.stats.mosKg)} kg \xB7 FFB ${je(n.stats.ffbKg)} kg \xB7 field crops ${je(n.stats.cropKg)} kg \xB7 sales \u20B9${je(n.stats.revenue)} \xB7 jobs ${n.stats.jobs||0}</p>
    <button data-act="help">How to play</button>`}else if(Rt==="trees"){let t=(s,r)=>s.reduce((a,o)=>a+r(o),0)/s.length,i=Uh.map((s,r)=>`${s}: ${n.mos.filter(a=>a.stage===r).length}`).join(" \xB7 ");e=`<h3>Mosambi \u2013 300 trees</h3><p>Health ${t(n.mos,s=>s.health).toFixed(0)}% \xB7 soil water ${Yt(t(n.mos,s=>s.moisture))} \xB7 ${i}<br>Fruit on trees: ${je(n.mos.reduce((s,r)=>s+(qi(r)?r.fruits:0),0))} \xB7 expected ${je(n.mos.reduce((s,r)=>s+(qi(r)?kh(r):0),0))} kg<br>Psylla in ${n.mos.filter(s=>s.psylla>5).length} trees \xB7 canker ${n.mos.filter(s=>s.canker>5).length} \xB7 weedy basins ${n.mos.filter(s=>s.weeds>50).length}</p>
    <h3>Oil palm \u2013 ${n.palms.length} palms</h3><p>Health ${t(n.palms,s=>s.health).toFixed(0)}% \xB7 soil water ${Yt(t(n.palms,s=>s.moisture))}<br>Ripe bunches ${n.palms.reduce((s,r)=>s+r.ripe.length,0)} \xB7 developing ${n.palms.reduce((s,r)=>s+r.bunches.length,0)} \xB7 lost ${n.palms.reduce((s,r)=>s+r.lost,0)}<br>Beetle in ${n.palms.filter(s=>s.beetle>5).length} palms \xB7 weedy circles ${n.palms.filter(s=>s.weeds>50).length}</p>`}else if(Rt==="fields")e=`<p>Canal: ${Zo()?Zi()?'<b class="ok">flowing today</b> (your warabandi turn)':"flowing on alternate days \u2013 not today":"closed this month"} \xB7 Lease rent \u20B9${je(tn.leaseRentPerAcre*6)}/year, paid Jan & Jul.</p>${n.plots.filter(t=>t.owner!=="nbr").map(t=>`<div class="card"><b>${t.name}</b> \xB7 ${t.stage}${kt[t.crop]?` \u2013 ${kt[t.crop].name} ${Yt(t.growth)}`:""}<br>Ploughed ${Yt(ys(t))} \xB7 sown ${Yt(Pr(t))} \xB7 water ${yi(t.moisture,1,"blue")} weeds ${t.weeds.toFixed(0)}%</div>`).join("")}`;else if(Rt==="water")e=["palm","mos"].map(t=>`<h3>${Zh[t].name}</h3>${Uf(t)}`).join("")+`<p class="small">${n.upgrades.solar?"Solar panels: pumps also run 9 AM\u20134 PM during power cuts.":"Tip: solar panels (Customize) keep pumps running during power cuts."} Pumps are switched on and off at the pump houses themselves.</p>`;else if(Rt==="store"){let t={};for(let[i,s]of Object.entries(n.inv)){let r=Je[i];!r||s<.005||(t[r.cat]=t[r.cat]||[]).push(`${r.name}: <b>${s.toFixed(s<10?2:0)} ${r.unit}</b>`)}e=Object.entries(t).map(([i,s])=>`<h3>${i}</h3><p>${s.join("<br>")}</p>`).join("")+`<h3>Carried</h3><p>Water can ${ir("can")} \xB7 Fertilizer bag ${ir("bag")} \xB7 Seed bag ${ir("seedbag")}${n.tools.sprayer?" \xB7 Sprayer "+ir("sprayer"):""}</p><h3>Trailer</h3><p>${Object.entries(n.cargo).filter(([,i])=>i>0).map(([i,s])=>`${Je[i].name} ${s.toFixed(0)} kg`).join("<br>")||"empty"}</p>`}else if(Rt==="market")e=`<p>Today's prices at the village centres. Call a trader to collect from the farm gate (lower price plus transport) \u2013 or haul it yourself for full price.</p><table class="sell"><tr><th>Produce</th><th>Price</th><th>At farm</th><th></th></tr>${Jh().map(t=>{let i=dt(t);return`<tr><td>${Je[t].name}</td><td>\u20B9${Ta(t).toFixed(1)}</td><td>${i.toFixed(0)}</td><td>${i>=1?`<button data-act="sellgate:${t}">Trader \u20B9${je(Jo(t,i,!1).net)}</button>`:""}</td></tr>`}).join("")}</table>`;else if(Rt==="labour")e=`<p>Daily wage \u20B9${tn.wage}. Workers come at 8 AM and you can watch them in the orchard; wages are paid at 5 PM and results go to the diary.</p>
    <div class="row"><select id="hjob">${Object.entries(Vs).map(([t,i])=>`<option value="${t}">${i.name} (${i.perWorker}/worker/day)</option>`).join("")}</select>
    <select id="hn">${[2,4,6,8,10].map(t=>`<option>${t}</option>`).join("")}</select> workers <select id="hd">${[1,2,3,5,7].map(t=>`<option>${t}</option>`).join("")}</select> days <button class="primary" data-act="hire">Hire</button></div>
    <h3>Active contracts</h3>${n.contracts.length?n.contracts.map(t=>`<p>${Vs[t.job].name}: ${t.workers} workers, ${t.days} day(s) left</p>`).join(""):"<p>None.</p>"}`;else if(Rt==="jobs")e=Vf();else if(Rt==="finance"){let t=Object.entries(n.monthly).sort((s,r)=>s[0]-r[0]).slice(-12),i=Math.max(1,...t.map(([,s])=>Math.max(s.rev,s.cost)));e=`<div class="grid"><div><b>Cash</b><br>\u20B9${je(n.cash)}</div><div><b>KCC loan (7%)</b><br>\u20B9${je(n.loan)}</div>
     <div><b>Bank</b><br><button data-act="loan:50000">Borrow \u20B950,000</button><button data-act="loan:200000">Borrow \u20B92,00,000</button><br><button data-act="repay:50000">Repay \u20B950,000</button><button data-act="repay:${Math.ceil(n.loan)}">Repay all</button></div></div>
     <h3>Profit by enterprise</h3><table><tr><th></th><th>Revenue</th><th>Costs</th><th>Profit</th></tr>${Object.entries(n.byEnt).map(([s,r])=>`<tr><td>${s}</td><td>\u20B9${je(r.rev)}</td><td>\u20B9${je(r.cost)}</td><td>\u20B9${je(r.rev-r.cost)}</td></tr>`).join("")}</table>
     <h3>Cash flow by month</h3><div class="chart">${t.map(([s,r])=>`<div class="col"><i class="rev" style="height:${r.rev/i*100}%"></i><i class="cost" style="height:${r.cost/i*100}%"></i><span>${wr[s%12]}</span></div>`).join("")}</div>
     <h3>Ledger</h3><table class="small">${n.ledger.slice(0,40).map(s=>`<tr><td>${ni(s.d).slice(4)}</td><td>${xi(s.desc)}</td><td class="${s.a<0?"neg":"pos"}">\u20B9${je(s.a)}</td></tr>`).join("")}</table>`}else if(Rt==="diary")e=n.journal.slice(0,80).map(t=>`<p class="j l${t.level}"><small>${ni(t.d).slice(4)} ${t.t}</small><br>${xi(t.text)}</p>`).join("");else if(Rt==="custom")e=`<h3>You</h3><p>You can also change at the wardrobe in the bedroom.</p>${Hf()}
    <h3>Farmhouse colour (\u20B99,000)</h3><div class="row">${z0.map((t,i)=>`<button class="swatch big ${n.custom.walls===i?"on":""}" style="background:${zf(t)}" data-act="housepaint:${i}"></button>`).join("")}</div>
    <h3>Farm name board</h3><div class="row"><input id="signin" maxlength="24" value="${xi(n.custom.sign||n.name)}"><button data-act="signname">Paint board</button></div>
    <h3>Tractor colour</h3><p>Visit the workshop at the Tractor Showroom in the village (\u20B96,000).</p>
    <h3>Upgrades</h3><button class="wide" data-act="solar" ${n.upgrades.solar?"disabled":""}>\u2600\uFE0F Solar panels for both pumps \u2013 \u20B91,85,000 after PM-KUSUM subsidy<small>${n.upgrades.solar?"Installed":"Pumps keep running 9 AM\u20134 PM during power cuts"}</small></button>`;else if(Rt==="system"){let t=i=>{let s=localStorage.getItem(cl(i));if(!s)return"empty";try{let r=JSON.parse(s);return`${xi(r.name)} \u2013 ${ni(Math.floor(r.min/1440))}`}catch{return"?"}};e=`<h3>Save / Load</h3>${[1,2,3].map(i=>`<div class="row">Slot ${i}: ${t(i)} <button data-act="save:${i}">Save</button>${localStorage.getItem(cl(i))?`<button data-act="loadslot:${i}">Load</button>`:""}</div>`).join("")}<div class="row">Autosave: ${t(0)} <button data-act="loadslot:0">Load</button></div>
    <h3>Sound</h3><div class="row"><button class="${ft.music?"on":""}" data-act="audio">Music ${ft.music?"ON":"OFF"}</button> Music <input type="range" min="0" max="1" step="0.05" value="${ft.musicVol}" data-set="musicVol"> Effects <input type="range" min="0" max="1" step="0.05" value="${ft.sfxVol}" data-set="sfxVol"></div>
    <p class="small">Your own songs: put day.mp3, evening.mp3 and night.mp3 in a "music" folder next to the game's index.html and they replace the generated folk tune.</p>
    <h3>Controls & display</h3><div class="row">Look sensitivity <button data-act="sens:-0.2">\u2212</button> ${ft.sens.toFixed(1)} <button data-act="sens:0.2">+</button></div>
    <div class="row">Interface size <button data-act="uisize:-0.1">\u2212</button> ${Math.round(ft.ui*100)}% <button data-act="uisize:0.1">+</button></div>
    <div class="row">Graphics ${["Low","Medium","High"].map((i,s)=>`<button class="${ft.quality===s?"on":""}" data-act="quality:${s}">${i}</button>`).join("")}</div>
    <div class="row"><button data-act="quit">Save & quit to menu</button></div>`}Ve("#panel").innerHTML=`<div class="ph"><div class="tabs">${mS.map(([t,i])=>`<button class="${Rt===t?"on":""}" data-act="tab:${t}">${i}</button>`).join("")}</div><button data-act="close">\u2715</button></div><div class="pb">${e}</div>`}function nr(){if(!b.ffbHeap)return;let n=dt("ffb")+dt("ffb_low");b.ffbHeap.visible=n>1,b.ffbHeap.scale.set(Math.min(2.5,.5+n/800),Math.min(1.5,.3+n/1500),Math.min(2.5,.5+n/800));let e=dt("mosambi_a")+dt("mosambi_b")+dt("mosambi_c");b.fruitCrates.children.forEach((r,a)=>r.visible=e>a*60);let t=["paddy","maize","groundnut","cotton","tomato"].reduce((r,a)=>r+dt(a),0);b.grainBags.children.forEach((r,a)=>r.visible=t>a*100);let i=b.tractor.userData.impl.trailer.userData.cargo,s=Ea();i.visible=s>1,i.scale.set(1,.3+Math.min(1.2,s/2e3),1.4)}})();
