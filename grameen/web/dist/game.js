(()=>{var Qg=Object.defineProperty;var Ap=(n,e)=>{for(var t in e)Qg(n,t,{get:e[t],enumerable:!0})};var xm=0,yd=1,ym=2;var Tr=1,_m=2,Ea=3,qs=0,Cn=1,Ot=2,Er=0,Aa=1,_d=2,vd=3,bd=4,vm=5;var Ar=100,bm=101,Mm=102,Sm=103,wm=104,Tm=200,Em=201,Am=202,Rm=203,Md=204,Sd=205,Cm=206,Pm=207,Im=208,Lm=209,Dm=210,Nm=211,Fm=212,Um=213,Om=214,hc=0,uc=1,dc=2,ca=3,fc=4,pc=5,mc=6,gc=7,Yc=0,Bm=1,km=2,ns=0,wd=1,Td=2,Ed=3,Ad=4,Rd=5,Cd=6,Pd=7;var Id=300,Rr=301,Ra=302,jc=303,Zc=304,ha=1e3,Ki=1001,xc=1002,Tn=1003,Gm=1004;var Uo=1005;var $n=1006,Jc=1007;var Ts=1008;var ii=1009,Ld=1010,Dd=1011,Ca=1012,Kc=1013,Vi=1014,Pi=1015,Wi=1016,Qc=1017,eh=1018,Cr=1020,Nd=35902,Fd=35899,Ud=1021,Od=1022,$i=1023,Ms=1026,Es=1027,th=1028,nh=1029,Ys=1030,ih=1031;var sh=1033,Oo=33776,Bo=33777,ko=33778,Go=33779,rh=35840,ah=35841,oh=35842,lh=35843,ch=36196,hh=37492,uh=37496,dh=37488,fh=37489,Ho=37490,ph=37491,mh=37808,gh=37809,xh=37810,yh=37811,_h=37812,vh=37813,bh=37814,Mh=37815,Sh=37816,wh=37817,Th=37818,Eh=37819,Ah=37820,Rh=37821,Ch=36492,Ph=36494,Ih=36495,Lh=36283,Dh=36284,zo=36285,Nh=36286;var eo=2300,yc=2301,lc=2302,rd=2303,ad=2400,od=2401,ld=2402;var Hm=3200;var Fh=0,zm=1,As="",Sn="srgb",to="srgb-linear",no="linear",St="srgb";var cc=7680;var Vm=519,Wm=512,$m=513,Xm=514,Bd=515,qm=516,Ym=517,kd=518,Gd=519,Hd=35044;var zd="300 es",Ai=2e3,ua=2001;function ex(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function tx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jm(){let n=io("canvas");return n.style.display="block",n}var Rp={},da=null;function so(...n){let e="THREE."+n.shift();da?da("log",e,...n):console.log(e,...n)}function Zm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=Zm(n);let e="THREE."+n.shift();if(da)da("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=Zm(n);let e="THREE."+n.shift();if(da)da("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ja(...n){let e=n.join(" ");e in Rp||(Rp[e]=!0,He(...n))}function Jm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Km={[hc]:hc,[dc]:mc,[fc]:fc,[ca]:pc,[uc]:uc,[mc]:dc,[gc]:gc,[pc]:ca},Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lu=Math.PI/180,_c=180/Math.PI;function js(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function nx(n,e){return(n%e+e)%e}function Du(n,e,t){return(1-t)*n+t*e}function Qm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Uh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function e0(n,e){if(e.constructor===Float32Array)return n;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function t0(n,e){if(e.constructor===Float32Array)return n;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Yd=class Yd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yd.prototype.isVector2=!0;var ye=Yd,Bn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||c!==d||l!==f||h!==p){let m=c*d+l*f+h*p+u*b;m<0&&(d=-d,f=-f,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);g=Math.sin(g*x)/S,o=Math.sin(o*x)/S,c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+b*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+b*o;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-o*f,e[t+2]=l*p+h*f+o*d-c*u,e[t+3]=h*p-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jd=class jd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nu.copy(this).projectOnVector(e),this.sub(Nu)}reflect(e){return this.sub(Nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jd.prototype.isVector3=!0;var C=jd,Nu=new C,Cp=new Bn,Zd=class Zd{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],b=s[0],m=s[3],g=s[6],x=s[1],S=s[4],v=s[7],A=s[2],E=s[5],y=s[8];return r[0]=a*b+o*x+c*A,r[3]=a*m+o*S+c*E,r[6]=a*g+o*v+c*y,r[1]=l*b+h*x+u*A,r[4]=l*m+h*S+u*E,r[7]=l*g+h*v+u*y,r[2]=d*b+f*x+p*A,r[5]=d*m+f*S+p*E,r[8]=d*g+f*v+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(s*l-h*i)*b,e[2]=(o*i-s*a)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ja("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fu.makeScale(e,t)),this}rotate(e){return Ja("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fu.makeRotation(-e)),this}translate(e,t){return Ja("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zd.prototype.isMatrix3=!0;var Ye=Zd,Fu=new Ye,Pp=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ip=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ix(){let n={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=oa(s.r),s.g=oa(s.g),s.b=oa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[to]:{primaries:e,whitePoint:i,transfer:no,toXYZ:Pp,fromXYZ:Ip,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Pp,fromXYZ:Ip,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var dt=ix();function bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vr,vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vr===void 0&&(Vr=io("canvas")),Vr.width=e.width,Vr.height=e.height;let s=Vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Vr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bs(t[i]/255)*255):t[i]=bs(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sx=0,fa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uu(s[a].image)):r.push(Uu(s[a]))}else r=Uu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Uu(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?vc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var rx=0,Ou=new C,Xn=class n extends Qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ki,s=Ki,r=$n,a=Ts,o=$i,c=ii,l=n.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=js(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ou).x}get height(){return this.source.getSize(Ou).y}get depth(){return this.source.getSize(Ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ha:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ha:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Id;Xn.DEFAULT_ANISOTROPY=1;var Jd=class Jd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],b=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,v=(f+1)/2,A=(g+1)/2,E=(h+d)/4,y=(u+b)/4,T=(p+m)/4;return S>v&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=E/i,r=y/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=y/r,s=T/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-b)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jd.prototype.isVector4=!0;var Ht=Jd,bc=class extends Qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends bc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ro=class extends Xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends Xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qc=class qc{constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,p,b,m)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),a=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,b=l*u;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ax,e,ox)}lookAt(e,t,i){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Us.crossVectors(i,oi),Us.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Us.crossVectors(i,oi)),Us.normalize(),Ll.crossVectors(oi,Us),s[0]=Us.x,s[4]=Ll.x,s[8]=oi.x,s[1]=Us.y,s[5]=Ll.y,s[9]=oi.y,s[2]=Us.z,s[6]=Ll.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],b=i[6],m=i[10],g=i[14],x=i[3],S=i[7],v=i[11],A=i[15],E=s[0],y=s[4],T=s[8],N=s[12],I=s[1],F=s[5],B=s[9],X=s[13],L=s[2],z=s[6],V=s[10],W=s[14],ie=s[3],Y=s[7],te=s[11],ne=s[15];return r[0]=a*E+o*I+c*L+l*ie,r[4]=a*y+o*F+c*z+l*Y,r[8]=a*T+o*B+c*V+l*te,r[12]=a*N+o*X+c*W+l*ne,r[1]=h*E+u*I+d*L+f*ie,r[5]=h*y+u*F+d*z+f*Y,r[9]=h*T+u*B+d*V+f*te,r[13]=h*N+u*X+d*W+f*ne,r[2]=p*E+b*I+m*L+g*ie,r[6]=p*y+b*F+m*z+g*Y,r[10]=p*T+b*B+m*V+g*te,r[14]=p*N+b*X+m*W+g*ne,r[3]=x*E+S*I+v*L+A*ie,r[7]=x*y+S*F+v*z+A*Y,r[11]=x*T+S*B+v*V+A*te,r[15]=x*N+S*X+v*W+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],b=e[7],m=e[11],g=e[15],x=c*f-l*d,S=o*f-l*u,v=o*d-c*u,A=a*f-l*h,E=a*d-c*h,y=a*u-o*h;return t*(b*x-m*S+g*v)-i*(p*x-m*A+g*E)+s*(p*S-b*A+g*y)-r*(p*v-b*E+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],b=e[13],m=e[14],g=e[15],x=t*o-i*a,S=t*c-s*a,v=t*l-r*a,A=i*c-s*o,E=i*l-r*o,y=s*l-r*c,T=h*b-u*p,N=h*m-d*p,I=h*g-f*p,F=u*m-d*b,B=u*g-f*b,X=d*g-f*m,L=x*X-S*B+v*F+A*I-E*N+y*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return e[0]=(o*X-c*B+l*F)*z,e[1]=(s*B-i*X-r*F)*z,e[2]=(b*y-m*E+g*A)*z,e[3]=(d*E-u*y-f*A)*z,e[4]=(c*I-a*X-l*N)*z,e[5]=(t*X-s*I+r*N)*z,e[6]=(m*v-p*y-g*S)*z,e[7]=(h*y-d*v+f*S)*z,e[8]=(a*B-o*I+l*T)*z,e[9]=(i*I-t*B-r*T)*z,e[10]=(p*E-b*v+g*x)*z,e[11]=(u*v-h*E-f*x)*z,e[12]=(o*N-a*F-c*T)*z,e[13]=(t*F-i*N+s*T)*z,e[14]=(b*S-p*A-m*x)*z,e[15]=(h*A-u*S+d*x)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,b=a*h,m=a*u,g=o*u,x=c*l,S=c*h,v=c*u,A=i.x,E=i.y,y=i.z;return s[0]=(1-(b+g))*A,s[1]=(f+v)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+g))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(p+S)*y,s[9]=(m-x)*y,s[10]=(1-(d+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Wr.set(s[0],s[1],s[2]).length(),o=Wr.set(s[4],s[5],s[6]).length(),c=Wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bi.copy(this);let l=1/a,h=1/o,u=1/c;return Bi.elements[0]*=l,Bi.elements[1]*=l,Bi.elements[2]*=l,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,t.setFromRotationMatrix(Bi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Ai,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,b;if(c)p=r/(a-r),b=a*r/(a-r);else if(o===Ai)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ua)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ai,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,b;if(c)p=1/(a-r),b=a/(a-r);else if(o===Ai)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===ua)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qc.prototype.isMatrix4=!0;var rt=qc,Wr=new C,Bi=new rt,ax=new C(0,0,0),ox=new C(1,1,1),Us=new C,Ll=new C,oi=new C,Lp=new rt,Dp=new Bn,ui=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dp.setFromEuler(this),this.setFromQuaternion(Dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lx=0,Np=new C,$r=new Bn,ms=new rt,Dl=new C,Ga=new C,cx=new C,hx=new Bn,Fp=new C(1,0,0),Up=new C(0,1,0),Op=new C(0,0,1),Bp={type:"added"},ux={type:"removed"},Xr={type:"childadded",child:null},Bu={type:"childremoved",child:null},fn=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new ui,i=new Bn,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ye}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(Fp,e)}rotateY(e){return this.rotateOnAxis(Up,e)}rotateZ(e){return this.rotateOnAxis(Op,e)}translateOnAxis(e,t){return Np.copy(e).applyQuaternion(this.quaternion),this.position.add(Np.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fp,e)}translateY(e){return this.translateOnAxis(Up,e)}translateZ(e){return this.translateOnAxis(Op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dl.copy(e):Dl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(Ga,Dl,this.up):ms.lookAt(Dl,Ga,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),$r.setFromRotationMatrix(ms),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bp),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ux),Bu.child=e,this.dispatchEvent(Bu),Bu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bp),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,e,cx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,hx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fn.DEFAULT_UP=new C(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xe=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dx={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),g=this._getHandJoint(l,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},n0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function ku(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=nx(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ku(a,r,e+1/3),this.g=ku(a,r,e),this.b=ku(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let i=n0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return dt.workingToColorSpace(Un.copy(this),e),Math.round(ot(Un.r*255,0,255))*65536+Math.round(ot(Un.g*255,0,255))*256+Math.round(ot(Un.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Un.copy(this),t);let i=Un.r,s=Un.g,r=Un.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Sn){dt.workingToColorSpace(Un.copy(this),e);let t=Un.r,i=Un.g,s=Un.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Os),this.setHSL(Os.h+e,Os.s+t,Os.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Os),e.getHSL(Nl);let i=Du(Os.h,Nl.h,t),s=Du(Os.s,Nl.s,t),r=Du(Os.l,Nl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Ge;Ge.NAMES=n0;var ao=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oo=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ki=new C,gs=new C,Gu=new C,xs=new C,qr=new C,Yr=new C,kp=new C,Hu=new C,zu=new C,Vu=new C,Wu=new Ht,$u=new Ht,Xu=new Ht,vs=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ki.subVectors(e,t),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ki.subVectors(s,t),gs.subVectors(i,t),Gu.subVectors(e,t);let a=ki.dot(ki),o=ki.dot(gs),c=ki.dot(Gu),l=gs.dot(gs),h=gs.dot(Gu),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,xs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xs.x),c.addScaledVector(a,xs.y),c.addScaledVector(o,xs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Wu.setScalar(0),$u.setScalar(0),Xu.setScalar(0),Wu.fromBufferAttribute(e,t),$u.fromBufferAttribute(e,i),Xu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wu,r.x),a.addScaledVector($u,r.y),a.addScaledVector(Xu,r.z),a}static isFrontFacing(e,t,i,s){return ki.subVectors(i,t),gs.subVectors(e,t),ki.cross(gs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),ki.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;qr.subVectors(s,i),Yr.subVectors(r,i),Hu.subVectors(e,i);let c=qr.dot(Hu),l=Yr.dot(Hu);if(c<=0&&l<=0)return t.copy(i);zu.subVectors(e,s);let h=qr.dot(zu),u=Yr.dot(zu);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(qr,a);Vu.subVectors(e,r);let f=qr.dot(Vu),p=Yr.dot(Vu);if(p>=0&&f<=p)return t.copy(r);let b=f*l-c*p;if(b<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Yr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return kp.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(kp,o);let g=1/(m+b+d);return a=b*g,o=d*g,t.copy(i).addScaledVector(qr,a).addScaledVector(Yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},es=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gi):Gi.fromBufferAttribute(r,a),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ha),Ul.subVectors(this.max,Ha),jr.subVectors(e.a,Ha),Zr.subVectors(e.b,Ha),Jr.subVectors(e.c,Ha),Bs.subVectors(Zr,jr),ks.subVectors(Jr,Zr),gr.subVectors(jr,Jr);let t=[0,-Bs.z,Bs.y,0,-ks.z,ks.y,0,-gr.z,gr.y,Bs.z,0,-Bs.x,ks.z,0,-ks.x,gr.z,0,-gr.x,-Bs.y,Bs.x,0,-ks.y,ks.x,0,-gr.y,gr.x,0];return!qu(t,jr,Zr,Jr,Ul)||(t=[1,0,0,0,1,0,0,0,1],!qu(t,jr,Zr,Jr,Ul))?!1:(Ol.crossVectors(Bs,ks),t=[Ol.x,Ol.y,Ol.z],qu(t,jr,Zr,Jr,Ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ys),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ys=[new C,new C,new C,new C,new C,new C,new C,new C],Gi=new C,Fl=new es,jr=new C,Zr=new C,Jr=new C,Bs=new C,ks=new C,gr=new C,Ha=new C,Ul=new C,Ol=new C,xr=new C;function qu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xr.fromArray(n,r);let o=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),c=e.dot(xr),l=t.dot(xr),h=i.dot(xr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var rn=new C,Bl=new ye,fx=0,wn=class extends Qi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hd,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=e!==void 0?Uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bl.fromBufferAttribute(this,t),Bl.applyMatrix3(e),this.setXY(t,Bl.x,Bl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):e0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):t0(e,this.array)}};var lo=class extends wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var co=class extends wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends wn{constructor(e,t,i){super(new Float32Array(e),t,i)}},px=new es,za=new C,Yu=new C,ts=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):px.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(Yu)),this.expandByPoint(za.copy(e.center).sub(Yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mx=0,Ei=new rt,ju=new fn,Kr=new C,li=new es,Va=new es,Mn=new C,Ct=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ex(e)?co:lo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return ju.lookAt(e),ju.updateMatrix(),this.applyMatrix4(ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(li.min,Va.min),li.expandByPoint(Mn),Mn.addVectors(li.max,Va.max),li.expandByPoint(Mn)):(li.expandByPoint(Va.min),li.expandByPoint(Va.max))}li.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Mn.fromBufferAttribute(o,l),c&&(Kr.fromBufferAttribute(e,l),Mn.add(Kr)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new wn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new C,c[N]=new C;let h=new C,u=new C,d=new C,f=new ye,p=new ye,b=new ye,m=new C,g=new C;function x(N,I,F){l[N]=l[I]=l[F]=1,h.fromBufferAttribute(i,N),u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,F),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,I),b.fromBufferAttribute(r,F),u.sub(h),d.sub(h),p.sub(f),b.sub(f);let B=1/(p.x*b.y-b.x*p.y);isFinite(B)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(B),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(B),o[N].add(m),o[I].add(m),o[F].add(m),c[N].add(g),c[I].add(g),c[F].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,I=S.length;N<I;++N){let F=S[N],B=F.start,X=F.count;for(let L=B,z=B+X;L<z;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new C,A=new C,E=new C,y=new C;function T(N){E.fromBufferAttribute(s,N),y.copy(E);let I=o[N];v.copy(I),v.sub(E.multiplyScalar(E.dot(I))).normalize(),A.crossVectors(y,I);let B=A.dot(c[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,B)}for(let N=0,I=i.count;N<I;++N)l[N]&&T(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new wn(d,h,u)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hd,this.updateRanges=[],this.version=0,this.uuid=js()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Gp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=js()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Wn=new C,ga=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Uh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){so("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){so("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):e0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):t0(e,this.data.array)}},Zu=new C,gx=new C,xx=new Ye,ci=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Zu.subVectors(i,t).cross(gx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Zu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xx.getNormalMatrix(e),s=this.coplanarPoint(Zu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yx=0,Hi=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Aa,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Md,this.blendDst=Sd,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cc,this.stencilZFail=cc,this.stencilZPass=cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vr=class extends Hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr,Wa=new C,ea=new C,ta=new C,na=new ye,$a=new ye,i0=new rt,kl=new C,Xa=new C,Gl=new C,Hp=new ye,Ju=new ye,zp=new ye,xa=class extends fn{constructor(e=new vr){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ho(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new ga(i,3,0,!1)),Qr.setAttribute("uv",new ga(i,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ea.setFromMatrixScale(this.matrixWorld),i0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ea.multiplyScalar(-ta.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Hl(kl.set(-.5,-.5,0),ta,a,ea,s,r),Hl(Xa.set(.5,-.5,0),ta,a,ea,s,r),Hl(Gl.set(.5,.5,0),ta,a,ea,s,r),Hp.set(0,0),Ju.set(1,0),zp.set(1,1);let o=e.ray.intersectTriangle(kl,Xa,Gl,!1,Wa);if(o===null&&(Hl(Xa.set(-.5,.5,0),ta,a,ea,s,r),Ju.set(0,1),o=e.ray.intersectTriangle(kl,Gl,Xa,!1,Wa),o===null))return;let c=e.ray.origin.distanceTo(Wa);c<e.near||c>e.far||t.push({distance:c,point:Wa.clone(),uv:vs.getInterpolation(Wa,kl,Xa,Gl,Hp,Ju,zp,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Hl(n,e,t,i,s,r){na.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?($a.x=r*na.x-s*na.y,$a.y=s*na.x+r*na.y):$a.copy(na),n.copy(e),n.x+=$a.x,n.y+=$a.y,n.applyMatrix4(i0)}var _s=new C,Ku=new C,zl=new C,Vl=new C,br=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ku.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),Vl.copy(this.origin).sub(Ku);let r=e.distanceTo(t)*.5,a=-this.direction.dot(zl),o=Vl.dot(this.direction),c=-Vl.dot(zl),l=Vl.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ku).addScaledVector(zl,d),f}intersectSphere(e,t){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let i=_s.dot(this.direction),s=_s.dot(_s)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=i.x-a.x,x=i.y-a.y,S=i.z-a.z,v=Math.abs(c),A=Math.abs(l),E=Math.abs(h),y,T,N,I,F,B,X,L,z,V,W,ie;if(v>=A&&v>=E?(N=c,B=u,z=p,ie=g,c>=0?(y=l,T=h,I=d,F=f,X=b,L=m,V=x,W=S):(y=h,T=l,I=f,F=d,X=m,L=b,V=S,W=x)):A>=E?(N=l,B=d,z=b,ie=x,l>=0?(y=h,T=c,I=f,F=u,X=m,L=p,V=S,W=g):(y=c,T=h,I=u,F=f,X=p,L=m,V=g,W=S)):(N=h,B=f,z=m,ie=S,h>=0?(y=c,T=l,I=u,F=d,X=p,L=b,V=g,W=x):(y=l,T=c,I=d,F=u,X=b,L=p,V=x,W=g)),N===0)return null;let Y=y/N,te=T/N,ne=1/N,De=I-Y*B,Je=F-te*B,K=X-Y*z,we=L-te*z,Ce=V-Y*ie,ze=W-te*ie,Te=Ce*we-ze*K,Qe=De*ze-Je*Ce,nn=K*Je-we*De;if(s){if(Te<0||Qe<0||nn<0)return null}else if((Te<0||Qe<0||nn<0)&&(Te>0||Qe>0||nn>0))return null;let We=Te+Qe+nn;if(We===0)return null;let Tt=ne*(Te*B+Qe*z+nn*ie);return(We>0?Tt<0:Tt>0)?null:this.at(Tt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vp=new rt,yr=new br,Wl=new ts,Wp=new C,$l=new C,Xl=new C,ql=new C,Qu=new C,Yl=new C,$p=new C,jl=new C,pe=class extends fn{constructor(e=new Ct,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Yl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Qu.fromBufferAttribute(u,e),a?Yl.addScaledVector(Qu,h):Yl.addScaledVector(Qu.sub(t),h))}t.add(Yl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(r),yr.copy(e.ray).recast(e.near),!(Wl.containsPoint(yr.origin)===!1&&(yr.intersectSphere(Wl,Wp)===null||yr.origin.distanceToSquared(Wp)>(e.far-e.near)**2))&&(Vp.copy(r).invert(),yr.copy(e.ray).applyMatrix4(Vp),!(i.boundingBox!==null&&yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,yr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,A=S;v<A;v+=3){let E=o.getX(v),y=o.getX(v+1),T=o.getX(v+2);s=Zl(this,g,e,i,l,h,u,E,y,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let x=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=Zl(this,a,e,i,l,h,u,x,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,A=S;v<A;v+=3){let E=v,y=v+1,T=v+2;s=Zl(this,g,e,i,l,h,u,E,y,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let x=m,S=m+1,v=m+2;s=Zl(this,a,e,i,l,h,u,x,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function _x(n,e,t,i,s,r,a,o){let c;if(e.side===Cn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===qs,o),c===null)return null;jl.copy(o),jl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(jl);return l<t.near||l>t.far?null:{distance:l,point:jl.clone(),object:n}}function Zl(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,$l),n.getVertexPosition(c,Xl),n.getVertexPosition(l,ql);let h=_x(n,e,t,i,$l,Xl,ql,$p);if(h){let u=new C;vs.getBarycoord($p,$l,Xl,ql,u),s&&(h.uv=vs.getInterpolatedAttribute(s,o,c,l,u,new ye)),r&&(h.uv1=vs.getInterpolatedAttribute(r,o,c,l,u,new ye)),a&&(h.normal=vs.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new C,materialIndex:0};vs.getNormal($l,Xl,ql,d.normal),h.face=d,h.barycoord=u}return h}var uo=class extends Xn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Tn,h=Tn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ya=class extends wn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ia=new rt,Xp=new rt,Jl=[],qp=new es,vx=new rt,qa=new pe,Ya=new ts,Kt=class extends pe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ia),qp.copy(e.boundingBox).applyMatrix4(ia),this.boundingBox.union(qp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ia),Ya.copy(e.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(Ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(i),e.ray.intersectsSphere(Ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ia),Xp.multiplyMatrices(i,ia),qa.matrixWorld=Xp,qa.raycast(e,Jl);for(let a=0,o=Jl.length;a<o;a++){let c=Jl[a];c.instanceId=r,c.object=this,t.push(c)}Jl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,th,Pi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_r=new ts,bx=new ye(.5,.5),Kl=new C,Hs=class{constructor(e=new ci,t=new ci,i=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],b=r[9],m=r[10],g=r[11],x=r[12],S=r[13],v=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,g-p,A-x).normalize(),s[1].setComponents(l+a,f+h,g+p,A+x).normalize(),s[2].setComponents(l+o,f+u,g+b,A+S).normalize(),s[3].setComponents(l-o,f-u,g-b,A-S).normalize(),i)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(l-c,f-d,g-m,A-v).normalize();else if(s[4].setComponents(l-c,f-d,g-m,A-v).normalize(),t===Ai)s[5].setComponents(l+c,f+d,g+m,A+v).normalize();else if(t===ua)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(e){_r.center.set(0,0,0);let t=bx.distanceTo(e.center);return _r.radius=.7071067811865476+t,_r.applyMatrix4(e.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Kl.x=s.normal.x>0?e.max.x:e.min.x,Kl.y=s.normal.y>0?e.max.y:e.min.y,Kl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yp=new rt,Sc=class n{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Hs),i[s].setFromProjectionMatrix(Yp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var _a=class extends Hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wc=new C,Tc=new C,jp=new rt,ja=new br,Ql=new ts,ed=new C,Zp=new C,Ec=class extends fn{constructor(e=new Ct,t=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)wc.fromBufferAttribute(t,s-1),Tc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=wc.distanceTo(Tc);e.setAttribute("lineDistance",new st(i,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,e.ray.intersectsSphere(Ql)===!1)return;jp.copy(s).invert(),ja.copy(e.ray).applyMatrix4(jp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=l){let g=h.getX(b),x=h.getX(b+1),S=ec(this,e,ja,c,g,x,b);S&&t.push(S)}if(this.isLineLoop){let b=h.getX(p-1),m=h.getX(f),g=ec(this,e,ja,c,b,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=l){let g=ec(this,e,ja,c,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=ec(this,e,ja,c,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ec(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(wc.fromBufferAttribute(o,s),Tc.fromBufferAttribute(o,r),t.distanceSqToSegment(wc,Tc,ed,Zp)>i)return;ed.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ed);if(!(l<e.near||l>e.far))return{distance:l,point:Zp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Jp=new C,Kp=new C,fo=class extends Ec{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Jp.fromBufferAttribute(t,s),Kp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Jp.distanceTo(Kp);e.setAttribute("lineDistance",new st(i,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zs=class extends Hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qp=new rt,cd=new br,tc=new ts,nc=new C,Mr=class extends fn{constructor(e=new Ct,t=new zs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,e.ray.intersectsSphere(tc)===!1)return;Qp.copy(s).invert(),cd.copy(e.ray).applyMatrix4(Qp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let m=l.getX(p);nc.fromBufferAttribute(u,m),em(nc,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,b=f;p<b;p++)nc.fromBufferAttribute(u,p),em(nc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function em(n,e,t,i,s,r,a){let o=cd.distanceSqToPoint(n);if(o<t){let c=new C;cd.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var po=class extends Xn{constructor(e=[],t=Rr,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sr=class extends Xn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ss=class extends Xn{constructor(e,t,i=Vi,s,r,a,o=Tn,c=Tn,l,h=Ms,u=1){if(h!==Ms&&h!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mo=class extends Ss{constructor(e,t=Vi,i=Rr,s,r,a=Tn,o=Tn,c,l=Ms){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},go=class extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wt=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function p(b,m,g,x,S,v,A,E,y,T,N){let I=v/y,F=A/T,B=v/2,X=A/2,L=E/2,z=y+1,V=T+1,W=0,ie=0,Y=new C;for(let te=0;te<V;te++){let ne=te*F-X;for(let De=0;De<z;De++){let Je=De*I-B;Y[b]=Je*x,Y[m]=ne*S,Y[g]=L,l.push(Y.x,Y.y,Y.z),Y[b]=0,Y[m]=0,Y[g]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(De/y),u.push(1-te/T),W+=1}}for(let te=0;te<T;te++)for(let ne=0;ne<y;ne++){let De=d+ne+z*te,Je=d+ne+z*(te+1),K=d+(ne+1)+z*(te+1),we=d+(ne+1)+z*te;c.push(De,Je,we),c.push(Je,K,we),ie+=6}o.addGroup(f,ie,N),f+=ie,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vs=class n extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new C,h=new ye;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ft=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,b=[],m=i/2,g=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function x(){let v=new C,A=new C,E=0,y=(t-e)/i;for(let T=0;T<=r;T++){let N=[],I=T/r,F=I*(t-e)+e;for(let B=0;B<=s;B++){let X=B/s,L=X*c+o,z=Math.sin(L),V=Math.cos(L);A.x=F*z,A.y=-I*i+m,A.z=F*V,u.push(A.x,A.y,A.z),v.set(z,y,V).normalize(),d.push(v.x,v.y,v.z),f.push(X,1-I),N.push(p++)}b.push(N)}for(let T=0;T<s;T++)for(let N=0;N<r;N++){let I=b[N][T],F=b[N+1][T],B=b[N+1][T+1],X=b[N][T+1];(e>0||N!==0)&&(h.push(I,F,X),E+=3),(t>0||N!==r-1)&&(h.push(F,B,X),E+=3)}l.addGroup(g,E,0),g+=E}function S(v){let A=p,E=new ye,y=new C,T=0,N=v===!0?e:t,I=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*I,0),d.push(0,I,0),f.push(.5,.5),p++;let F=p;for(let B=0;B<=s;B++){let L=B/s*c+o,z=Math.cos(L),V=Math.sin(L);y.x=N*V,y.y=m*I,y.z=N*z,u.push(y.x,y.y,y.z),d.push(0,I,0),E.x=z*.5+.5,E.y=V*.5*I+.5,f.push(E.x,E.y),p++}for(let B=0;B<s;B++){let X=A+B,L=F+B;v===!0?h.push(L,L+1,X):h.push(L+1,L,X),T+=3}l.addGroup(g,T,v===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ti=class n extends ft{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xo=class n extends Ct{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new C,v=new C,A=new C;for(let E=0;E<t.length;E+=3)f(t[E+0],S),f(t[E+1],v),f(t[E+2],A),c(S,v,A,x)}function c(x,S,v,A){let E=A+1,y=[];for(let T=0;T<=E;T++){y[T]=[];let N=x.clone().lerp(v,T/E),I=S.clone().lerp(v,T/E),F=E-T;for(let B=0;B<=F;B++)B===0&&T===E?y[T][B]=N:y[T][B]=N.clone().lerp(I,B/F)}for(let T=0;T<E;T++)for(let N=0;N<2*(E-T)-1;N++){let I=Math.floor(N/2);N%2===0?(d(y[T][I+1]),d(y[T+1][I]),d(y[T][I])):(d(y[T][I+1]),d(y[T+1][I+1]),d(y[T+1][I]))}}function l(x){let S=new C;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(x),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let x=new C;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let v=m(x)/2/Math.PI+.5,A=g(x)/Math.PI+.5;a.push(v,1-A)}p(),u()}function u(){for(let x=0;x<a.length;x+=6){let S=a[x+0],v=a[x+2],A=a[x+4],E=Math.max(S,v,A),y=Math.min(S,v,A);E>.9&&y<.1&&(S<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,S){let v=x*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function p(){let x=new C,S=new C,v=new C,A=new C,E=new ye,y=new ye,T=new ye;for(let N=0,I=0;N<r.length;N+=9,I+=6){x.set(r[N+0],r[N+1],r[N+2]),S.set(r[N+3],r[N+4],r[N+5]),v.set(r[N+6],r[N+7],r[N+8]),E.set(a[I+0],a[I+1]),y.set(a[I+2],a[I+3]),T.set(a[I+4],a[I+5]),A.copy(x).add(S).add(v).divideScalar(3);let F=m(A);b(E,I+0,x,F),b(y,I+2,S,F),b(T,I+4,v,F)}}function b(x,S,v,A){A<0&&x.x===1&&(a[S]=x.x-1),v.x===0&&v.z===0&&(a[S]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},ws=class n extends xo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ye:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],r=[],a=[],o=new C,c=new rt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ot(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ot(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},va=class extends di{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ye){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ac=class extends va{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vd(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var tm=new C,nm=new C,td=new Vd,nd=new Vd,id=new Vd,Rc=class extends di{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(nm.subVectors(s[0],s[1]).add(s[0]),l=nm);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(tm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=tm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),td.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,b,m),nd.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,b,m),id.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(td.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),nd.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),id.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(td.calc(c),nd.calc(c),id.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function im(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Mx(n,e){let t=1-n;return t*t*e}function Sx(n,e){return 2*(1-n)*n*e}function wx(n,e){return n*n*e}function Ka(n,e,t,i){return Mx(n,e)+Sx(n,t)+wx(n,i)}function Tx(n,e){let t=1-n;return t*t*t*e}function Ex(n,e){let t=1-n;return 3*t*t*n*e}function Ax(n,e){return 3*(1-n)*n*n*e}function Rx(n,e){return n*n*n*e}function Qa(n,e,t,i,s){return Tx(n,e)+Ex(n,t)+Ax(n,i)+Rx(n,s)}var yo=class extends di{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qa(e,s.x,r.x,a.x,o.x),Qa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends di{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qa(e,s.x,r.x,a.x,o.x),Qa(e,s.y,r.y,a.y,o.y),Qa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends di{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends di{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends di{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ka(e,s.x,r.x,a.x),Ka(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ic=class extends di{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ka(e,s.x,r.x,a.x),Ka(e,s.y,r.y,a.y),Ka(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(im(o,c.x,l.x,h.x,u.x),im(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},sm=Object.freeze({__proto__:null,ArcCurve:Ac,CatmullRomCurve3:Rc,CubicBezierCurve:yo,CubicBezierCurve3:Cc,EllipseCurve:va,LineCurve:_o,LineCurve3:Pc,QuadraticBezierCurve:vo,QuadraticBezierCurve3:Ic,SplineCurve:bo}),Lc=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sm[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new sm[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Mo=class extends Lc{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new _o(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new vo(this.currentPoint.clone(),new ye(e,t),new ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new yo(this.currentPoint.clone(),new ye(e,t),new ye(i,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new bo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new va(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ba=class extends Mo{constructor(e){super(e),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Mo().fromJSON(s))}return this}};function Cx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=s0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Nx(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return So(r,a,t,o,c,l,0),a}function s0(n,e,t,i,s){let r;if(s===$x(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=rm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=rm(a/i|0,n[a],n[a+1],r);return r&&Ma(r,r.next)&&(To(r),r=r.next),r}function wr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ma(t,t.next)||Yt(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function So(n,e,t,i,s,r,a){if(!n)return;!a&&r&&kx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Ix(n,i,s,r):Px(n)){e.push(c.i,n.i,l.i),To(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Lx(wr(n),e),So(n,e,t,i,s,r,2)):a===2&&Dx(n,e,t,i,s,r):So(wr(n),e,t,i,s,r,1);break}}}function Px(n){let e=n.prev,t=n,i=n.next;if(Yt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Za(s,o,r,c,a,l,p.x,p.y)&&Yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ix(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Yt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),b=Math.max(o,c,l),m=Math.max(h,u,d),g=hd(f,p,e,t,i),x=hd(b,m,e,t,i),S=n.prevZ,v=n.nextZ;for(;S&&S.z>=g&&v&&v.z<=x;){if(S.x>=f&&S.x<=b&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Za(o,h,c,u,l,d,S.x,S.y)&&Yt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Za(o,h,c,u,l,d,v.x,v.y)&&Yt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=b&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Za(o,h,c,u,l,d,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&Za(o,h,c,u,l,d,v.x,v.y)&&Yt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Lx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ma(i,s)&&a0(i,t,t.next,s)&&wo(i,s)&&wo(s,i)&&(e.push(i.i,t.i,s.i),To(t),To(t.next),t=n=s),t=t.next}while(t!==n);return wr(t)}function Dx(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zx(a,o)){let c=o0(a,o);a=wr(a,a.next),c=wr(c,c.next),So(a,e,t,i,s,r,0),So(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Nx(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=s0(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Hx(l))}s.sort(Fx);for(let r=0;r<s.length;r++)t=Ux(s[r],t);return t}function Fx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ux(n,e){let t=Ox(n,e);if(!t)return e;let i=o0(t,n);return wr(i,i.next),wr(t,t.next)}function Ox(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ma(n,t))return t;do{if(Ma(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&r0(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);wo(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Bx(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Bx(n,e){return Yt(n.prev,n,e.prev)<0&&Yt(e.next,n,n.next)<0}function kx(n,e,t,i){let s=n;do s.z===0&&(s.z=hd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Gx(s)}function Gx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function hd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Hx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function r0(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Za(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&r0(n,e,t,i,s,r,a,o)}function zx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Vx(n,e)&&(wo(n,e)&&wo(e,n)&&Wx(n,e)&&(Yt(n.prev,n,e.prev)||Yt(n,e.prev,e))||Ma(n,e)&&Yt(n.prev,n,n.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ma(n,e){return n.x===e.x&&n.y===e.y}function a0(n,e,t,i){let s=sc(Yt(n,e,t)),r=sc(Yt(n,e,i)),a=sc(Yt(t,i,n)),o=sc(Yt(t,i,e));return!!(s!==r&&a!==o||s===0&&ic(n,t,e)||r===0&&ic(n,i,e)||a===0&&ic(t,n,i)||o===0&&ic(t,e,i))}function ic(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function sc(n){return n>0?1:n<0?-1:0}function Vx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&a0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function wo(n,e){return Yt(n.prev,n,n.next)<0?Yt(n,e,n.next)>=0&&Yt(n,n.prev,e)>=0:Yt(n,e,n.prev)<0||Yt(n,n.next,e)<0}function Wx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function o0(n,e){let t=ud(n.i,n.x,n.y),i=ud(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function rm(n,e,t,i){let s=ud(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function To(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ud(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $x(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var dd=class{static triangulate(e,t,i=2){return Cx(e,t,i)}},la=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];am(e),om(i,e);let a=e.length;t.forEach(am);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,om(i,t[c]);let o=dd.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function am(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function om(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var zi=class n extends xo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ri=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let x=g*d-a;for(let S=0;S<l;S++){let v=S*u-r;p.push(v,-x,0),b.push(0,0,1),m.push(S/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let S=x+l*g,v=x+l*(g+1),A=x+1+l*(g+1),E=x+1+l*g;f.push(S,v,E),f.push(v,A,E)}this.setIndex(f),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(b,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Sa=class n extends Ct{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new C,p=new ye;for(let b=0;b<=s;b++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let b=0;b<s;b++){let m=b*(i+1);for(let g=0;g<i;g++){let x=g+m,S=x,v=x+i+1,A=x+i+2,E=x+1;o.push(S,v,E),o.push(v,A,E)}}this.setIndex(o),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Eo=class n extends Ct{constructor(e=new ba([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(a,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;la.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];la.isClockWise(x)===!0&&(p[m]=x.reverse())}let b=la.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){let x=f[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=b.length;m<g;m++){let x=b[m],S=x[0]+u,v=x[1]+u,A=x[2]+u;i.push(S,v,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Xx(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Xx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var yt=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,d=new C,f=[],p=[],b=[],m=[];for(let g=0;g<=i;g++){let x=[],S=g/i,v=a+S*o,A=e*Math.cos(v),E=Math.sqrt(e*e-A*A),y=0;g===0&&a===0?y=.5/t:g===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let N=T/t,I=s+N*r;u.x=-E*Math.cos(I),u.y=A,u.z=E*Math.sin(I),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(N+y,1-S),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let S=h[g][x+1],v=h[g][x],A=h[g+1][x],E=h[g+1][x+1];(g!==0||a>0)&&f.push(S,v,E),(g!==i-1||c<Math.PI)&&f.push(v,A,E)}this.setIndex(f),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(b,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ni=class n extends Ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new C,f=new C,p=new C;for(let b=0;b<=i;b++){let m=a+b/i*o;for(let g=0;g<=s;g++){let x=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(b/i)}}for(let b=1;b<=i;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,x=(s+1)*(b-1)+m-1,S=(s+1)*(b-1)+m,v=(s+1)*b+m;c.push(g,x,v),c.push(x,S,v)}this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(lm(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(lm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function kn(n){let e={};for(let t=0;t<n.length;t++){let i=Pr(n[t]);for(let s in i)e[s]=i[s]}return e}function lm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var l0={clone:Pr,merge:kn},Yx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yx,this.fragmentShader=jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=qx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dc=class extends Ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Lt=class extends Hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nc=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fc=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function rc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ws=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends Ws{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ad,endingEnd:ad}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case od:r=e,o=2*t-i;break;case ld:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case od:a=e,c=2*i-t;break;case ld:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),b=p*p,m=b*p,g=-d*m+2*d*b-d*p,x=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*b+.5*p,v=f*m-f*b;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+x*a[l+A]+S*a[c+A]+v*a[u+A];return r}},Oc=class extends Ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Bc=class extends Ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kc=class extends Ws{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*b+a[c+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[l+p],m=a[c+p],g=f*d+p*2,x=u[g],S=u[g+1],v=e*d+p*2,A=h[v],E=h[v+1],y=Jx(i,t,x,A,s);r[p]=c0(y,b,S,E,m)}return r}};function c0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Zx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Jx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=c0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Zx(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var fi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),rc(e.settings)&&(i.settings={inTangents:sa(e.settings.inTangents,Array),outTangents:sa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new kc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case yc:t=this.InterpolantFactoryMethodLinear;break;case lc:t=this.InterpolantFactoryMethodSmooth;break;case rd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return lc;case this.InterpolantFactoryMethodBezier:return rd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;rc(this.settings)&&(cm(this.settings.inTangents,e),cm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;rc(this.settings)&&(hm(this.settings.inTangents,e),hm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){$e("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&tx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){$e("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let b=t[u+p];if(b!==t[d+p]||b!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,rc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function hm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=yc;var $s=class extends fi{constructor(e,t,i){super(e,t,i)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=eo;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};Gc.prototype.ValueTypeName="color";var Hc=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};Hc.prototype.ValueTypeName="number";var zc=class extends Ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Bn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ao=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends fi{constructor(e,t,i){super(e,t,i)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=eo;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends fi{constructor(e,t,i,s){super(e,t,i,s)}};Vc.prototype.ValueTypeName="vector";var Wc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},h0=new Wc,$c=class{constructor(e){this.manager=e!==void 0?e:h0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ro=class extends wa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sd=new rt,um=new C,dm=new C,Co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;um.setFromMatrixPosition(e.matrixWorld),t.position.copy(um),dm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(sd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ua||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(sd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ac=new C,oc=new Bn,Ji=new C,Po=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ac,oc,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,oc,Ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ac,oc,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,oc,Ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gs=new C,fm=new ye,pm=new ye,On=class extends Po{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_c*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _c*2*Math.atan(Math.tan(Lu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z)}getViewSize(e,t){return this.getViewBounds(e,fm,pm),t.subVectors(pm,fm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fd=class extends Co{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},Io=class extends wa{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Lo=class extends Po{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pd=class extends Co{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new pd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ra=-90,aa=1,Ta=class extends fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(ra,aa,e,t);s.layers=this.layers,this.add(s);let r=new On(ra,aa,e,t);r.layers=this.layers,this.add(r);let a=new On(ra,aa,e,t);a.layers=this.layers,this.add(a);let o=new On(ra,aa,e,t);o.layers=this.layers,this.add(o);let c=new On(ra,aa,e,t);c.layers=this.layers,this.add(c);let l=new On(ra,aa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Xc=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $d="\\[\\]\\.:\\/",Kx=new RegExp("["+$d+"]","g"),Xd="[^"+$d+"]",Qx="[^"+$d.replace("\\.","")+"]",ey=/((?:WC+[\/:])*)/.source.replace("WC",Xd),ty=/(WCOD+)?/.source.replace("WCOD",Qx),ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xd),iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xd),sy=new RegExp("^"+ey+ty+ny+iy+"$"),ry=["material","materials","bones","map"],md=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kx,"")}static parseTrackName(e){let t=sy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ry.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=md;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QS=new Float32Array(1);var mm=new rt,No=class{constructor(e,t,i=0,s=1/0){this.ray=new br(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mm),this}intersectObject(e,t=!0,i=[]){return gd(e,this,i,t),i.sort(gm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)gd(e[s],this,i,t);return i.sort(gm),i}};function gm(n,e){return n.distance-e.distance}function gd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)gd(r[a],e,t,!0)}}var Fo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,He("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Kd=class Kd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Kd.prototype.isMatrix2=!0;var xd=Kd;function qd(n,e,t,i){let s=ay(i);switch(t){case Ud:return n*e;case th:return n*e/s.components*s.byteLength;case nh:return n*e/s.components*s.byteLength;case Ys:return n*e*2/s.components*s.byteLength;case ih:return n*e*2/s.components*s.byteLength;case Od:return n*e*3/s.components*s.byteLength;case $i:return n*e*4/s.components*s.byteLength;case sh:return n*e*4/s.components*s.byteLength;case Oo:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ko:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:case lh:return Math.max(n,16)*Math.max(e,8)/4;case rh:case oh:return Math.max(n,8)*Math.max(e,8)/2;case ch:case hh:case dh:case fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uh:case Ho:case ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _h:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case bh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case wh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Th:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ch:case Ph:case Ih:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lh:case Dh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zo:case Nh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ay(n){switch(n){case ii:case Ld:return{byteLength:1,components:1};case Ca:case Dd:case Wi:return{byteLength:2,components:1};case Qc:case eh:return{byteLength:2,components:4};case Vi:case Kc:case Pi:return{byteLength:4,components:1};case Nd:case Fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function L0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function dy(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],b=u[f];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let b=u[f];n.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var fy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,py=`#ifdef USE_ALPHAHASH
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
#endif`,my=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_y=`#ifdef USE_AOMAP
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
#endif`,vy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,by=`#ifdef USE_BATCHING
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
#endif`,My=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ty=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ey=`#ifdef USE_IRIDESCENCE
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
#endif`,Ay=`#ifdef USE_BUMPMAP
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
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Uy=`#define PI 3.141592653589793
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
} // validated`,Oy=`vec3 transformedNormal = objectNormal;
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
#endif`,By=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ky=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wy=`#ifdef USE_ENVMAP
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
#endif`,$y=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xy=`#ifdef USE_ENVMAP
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
#endif`,qy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yy=`#ifdef USE_ENVMAP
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
#endif`,jy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ky=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qy=`#ifdef USE_GRADIENTMAP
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
}`,e_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c_=`PhysicalMaterial material;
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
#endif`,h_=`uniform sampler2D dfgLUT;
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
}`,u_=`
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E_=`#if defined( USE_MORPHCOLORS )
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
#endif`,A_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`#ifdef USE_MORPHTARGETS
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
#endif`,C_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F_=`#ifdef USE_NORMALMAP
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
#endif`,U_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform float backgroundBlurriness;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`#include <common>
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
}`,_v=`#if DEPTH_PACKING == 3200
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
}`,vv=`#define DISTANCE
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
}`,bv=`#define DISTANCE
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define LAMBERT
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
}`,Pv=`#define MATCAP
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
}`,Iv=`#define MATCAP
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Nv=`#define PHONG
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
}`,Fv=`#define PHONG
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
}`,Uv=`#define STANDARD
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
}`,Ov=`#define STANDARD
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
}`,Bv=`#define TOON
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
}`,kv=`#define TOON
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
}`,Gv=`uniform float size;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Wv=`uniform float rotation;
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
}`,$v=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:fy,alphahash_pars_fragment:py,alphamap_fragment:my,alphamap_pars_fragment:gy,alphatest_fragment:xy,alphatest_pars_fragment:yy,aomap_fragment:_y,aomap_pars_fragment:vy,batching_pars_vertex:by,batching_vertex:My,begin_vertex:Sy,beginnormal_vertex:wy,bsdfs:Ty,iridescence_fragment:Ey,bumpmap_pars_fragment:Ay,clipping_planes_fragment:Ry,clipping_planes_pars_fragment:Cy,clipping_planes_pars_vertex:Py,clipping_planes_vertex:Iy,color_fragment:Ly,color_pars_fragment:Dy,color_pars_vertex:Ny,color_vertex:Fy,common:Uy,defaultnormal_vertex:Oy,displacementmap_pars_vertex:By,displacementmap_vertex:ky,emissivemap_fragment:Gy,emissivemap_pars_fragment:Hy,colorspace_fragment:zy,colorspace_pars_fragment:Vy,envmap_fragment:Wy,envmap_common_pars_fragment:$y,envmap_pars_fragment:Xy,envmap_pars_vertex:qy,envmap_physical_pars_fragment:s_,envmap_vertex:Yy,fog_vertex:jy,fog_pars_vertex:Zy,fog_fragment:Jy,fog_pars_fragment:Ky,gradientmap_pars_fragment:Qy,lightmap_pars_fragment:e_,lights_lambert_fragment:t_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:r_,lights_toon_pars_fragment:a_,lights_phong_fragment:o_,lights_phong_pars_fragment:l_,lights_physical_fragment:c_,lights_physical_pars_fragment:h_,lights_fragment_begin:u_,lights_fragment_maps:d_,lights_fragment_end:f_,lightprobes_pars_fragment:p_,logdepthbuf_fragment:m_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:y_,map_fragment:__,map_pars_fragment:v_,map_particle_fragment:b_,map_particle_pars_fragment:M_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:w_,morphinstance_vertex:T_,morphcolor_vertex:E_,morphnormal_vertex:A_,morphtarget_pars_vertex:R_,morphtarget_vertex:C_,normal_fragment_begin:P_,normal_fragment_maps:I_,normal_pars_fragment:L_,normal_pars_vertex:D_,normal_vertex:N_,normalmap_pars_fragment:F_,clearcoat_normal_fragment_begin:U_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:k_,opaque_fragment:G_,packing:H_,premultiplied_alpha_fragment:z_,project_vertex:V_,dithering_fragment:W_,dithering_pars_fragment:$_,roughnessmap_fragment:X_,roughnessmap_pars_fragment:q_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:j_,shadowmap_vertex:Z_,shadowmask_pars_fragment:J_,skinbase_vertex:K_,skinning_pars_vertex:Q_,skinning_vertex:ev,skinnormal_vertex:tv,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:av,transmission_pars_fragment:ov,uv_pars_fragment:lv,uv_pars_vertex:cv,uv_vertex:hv,worldpos_vertex:uv,background_vert:dv,background_frag:fv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:xv,depth_vert:yv,depth_frag:_v,distance_vert:vv,distance_frag:bv,equirect_vert:Mv,equirect_frag:Sv,linedashed_vert:wv,linedashed_frag:Tv,meshbasic_vert:Ev,meshbasic_frag:Av,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Pv,meshmatcap_frag:Iv,meshnormal_vert:Lv,meshnormal_frag:Dv,meshphong_vert:Nv,meshphong_frag:Fv,meshphysical_vert:Uv,meshphysical_frag:Ov,meshtoon_vert:Bv,meshtoon_frag:kv,points_vert:Gv,points_frag:Hv,shadow_vert:zv,shadow_frag:Vv,sprite_vert:Wv,sprite_frag:$v},Se={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ss={basic:{uniforms:kn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:kn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:kn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:kn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:kn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ge(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:kn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:kn([Se.points,Se.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:kn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:kn([Se.common,Se.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:kn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:kn([Se.sprite,Se.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:kn([Se.common,Se.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:kn([Se.lights,Se.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ss.physical={uniforms:kn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Oh={r:0,b:0,g:0},Xv=new rt,D0=new Ye;D0.set(-1,0,0,0,1,0,0,0,1);function qv(n,e,t,i,s,r){let a=new Ge(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let v=x.backgroundBlurriness>0;S=e.get(S,v)}return S}function p(x){let S=!1,v=f(x);v===null?m(a,o):v&&v.isColor&&(m(v,1),S=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(x,S){let v=f(S);v&&v.isCubeTexture?(l===void 0&&(l=new pe(new wt(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:Pr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(D0),l.material.toneMapped=dt.getTransfer(v.colorSpace)!==St,(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new pe(new Ri(2,2),new Ci({name:"BackgroundMaterial",uniforms:Pr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=dt.getTransfer(v.colorSpace)!==St,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,S){x.getRGB(Oh,Wd(n)),t.buffers.color.setClear(Oh.r,Oh.g,Oh.b,S,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:b,dispose:g}}function Yv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(F,B,X,L,z){let V=!1,W=u(F,L,X,B);r!==W&&(r=W,l(r.object)),V=f(F,L,X,z),V&&p(F,L,X,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(F,B,X,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function u(F,B,X,L){let z=L.wireframe===!0,V=i[B.id];V===void 0&&(V={},i[B.id]=V);let W=F.isInstancedMesh===!0?F.id:0,ie=V[W];ie===void 0&&(ie={},V[W]=ie);let Y=ie[X.id];Y===void 0&&(Y={},ie[X.id]=Y);let te=Y[z];return te===void 0&&(te=d(c()),Y[z]=te),te}function d(F){let B=[],X=[],L=[];for(let z=0;z<t;z++)B[z]=0,X[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:L,object:F,attributes:{},index:null}}function f(F,B,X,L){let z=r.attributes,V=B.attributes,W=0,ie=X.getAttributes();for(let Y in ie)if(ie[Y].location>=0){let ne=z[Y],De=V[Y];if(De===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(De=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(De=F.instanceColor)),ne===void 0||ne.attribute!==De||De&&ne.data!==De.data)return!0;W++}return r.attributesNum!==W||r.index!==L}function p(F,B,X,L){let z={},V=B.attributes,W=0,ie=X.getAttributes();for(let Y in ie)if(ie[Y].location>=0){let ne=V[Y];ne===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor));let De={};De.attribute=ne,ne&&ne.data&&(De.data=ne.data),z[Y]=De,W++}r.attributes=z,r.attributesNum=W,r.index=L}function b(){let F=r.newAttributes;for(let B=0,X=F.length;B<X;B++)F[B]=0}function m(F){g(F,0)}function g(F,B){let X=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;X[F]=1,L[F]===0&&(n.enableVertexAttribArray(F),L[F]=1),z[F]!==B&&(n.vertexAttribDivisor(F,B),z[F]=B)}function x(){let F=r.newAttributes,B=r.enabledAttributes;for(let X=0,L=B.length;X<L;X++)B[X]!==F[X]&&(n.disableVertexAttribArray(X),B[X]=0)}function S(F,B,X,L,z,V,W){W===!0?n.vertexAttribIPointer(F,B,X,z,V):n.vertexAttribPointer(F,B,X,L,z,V)}function v(F,B,X,L){b();let z=L.attributes,V=X.getAttributes(),W=B.defaultAttributeValues;for(let ie in V){let Y=V[ie];if(Y.location>=0){let te=z[ie];if(te===void 0&&(ie==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),ie==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){let ne=te.normalized,De=te.itemSize,Je=e.get(te);if(Je===void 0)continue;let K=Je.buffer,we=Je.type,Ce=Je.bytesPerElement,ze=we===n.INT||we===n.UNSIGNED_INT||te.gpuType===Kc;if(te.isInterleavedBufferAttribute){let Te=te.data,Qe=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,nn=te.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let We=0;We<Y.locationSize;We++)g(Y.location+We,Te.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let We=0;We<Y.locationSize;We++)m(Y.location+We);n.bindBuffer(n.ARRAY_BUFFER,K);for(let We=0;We<Y.locationSize;We++)S(Y.location+We,De/Y.locationSize,we,ne,Qe*Ce,(nn+De/Y.locationSize*We)*Ce,ze)}else{if(te.isInstancedBufferAttribute){for(let Te=0;Te<Y.locationSize;Te++)g(Y.location+Te,te.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Te=0;Te<Y.locationSize;Te++)m(Y.location+Te);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Te=0;Te<Y.locationSize;Te++)S(Y.location+Te,De/Y.locationSize,we,ne,De*Ce,De/Y.locationSize*Te*Ce,ze)}}else if(W!==void 0){let ne=W[ie];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(Y.location,ne);break;case 3:n.vertexAttrib3fv(Y.location,ne);break;case 4:n.vertexAttrib4fv(Y.location,ne);break;default:n.vertexAttrib1fv(Y.location,ne)}}}}x()}function A(){N();for(let F in i){let B=i[F];for(let X in B){let L=B[X];for(let z in L){let V=L[z];for(let W in V)h(V[W].object),delete V[W];delete L[z]}}delete i[F]}}function E(F){if(i[F.id]===void 0)return;let B=i[F.id];for(let X in B){let L=B[X];for(let z in L){let V=L[z];for(let W in V)h(V[W].object),delete V[W];delete L[z]}}delete i[F.id]}function y(F){for(let B in i){let X=i[B];for(let L in X){let z=X[L];if(z[F.id]===void 0)continue;let V=z[F.id];for(let W in V)h(V[W].object),delete V[W];delete z[F.id]}}}function T(F){for(let B in i){let X=i[B],L=F.isInstancedMesh===!0?F.id:0,z=X[L];if(z!==void 0){for(let V in z){let W=z[V];for(let ie in W)h(W[ie].object),delete W[ie];delete z[V]}delete X[L],Object.keys(X).length===0&&delete i[B]}}}function N(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function jv(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==$i&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ii&&y!==Pi&&!T&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(He("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:v,maxSamples:A,samples:E}}function Jv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ci,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let x=r?0:i,S=x*4,v=g.clippingState||null;c.value=v,v=h(p,d,S,f);for(let A=0;A!==S;++A)v[A]=t[A];g.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,p!==!0||m===null){let g=f+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,v=f;S!==b;++S,v+=4)a.copy(u[S]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var $o=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wt(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Er});r.uniforms.tEquirect.value=t;let a=new pe(s,r),o=t.minFilter;return t.minFilter===Ts&&(t.minFilter=$n),new Ta(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},u0=256,Kv=3,Qv=20,N0=256,F0=16,eb=3,tb=new C,nb=new Ge,kh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ta(1,10,null),this._boxMesh=new pe(new wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=tb}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(nb));let m=new Ta(i,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(u0,Qm(e))}_fromTexture(e,t){e.mapping===Rr||e.mapping===Ra?this._setSize(e.image.length===0?u0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=d0(e,!1,!1),i=Math.log2(e)-Kv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=d0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rr||e.mapping===Ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=p0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ib(),this._integrationMaterial=sb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/F0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-eb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(N0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function d0(n,e,t){return new $o(n,{minFilter:Ts,generateMipmaps:e,type:Wi,colorSpace:to,depthBuffer:t})}function Xo(n,e,t){return new Ci({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Cn,blending:Er,depthTest:!1,depthWrite:!1})}function ib(){return Xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${N0}u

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
	`)}function sb(){return Xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:F0}},`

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
	`)}function rb(){return Xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qv}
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
	`)}function f0(){return Xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function p0(){return Xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ab(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===jc||f===Zc)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new $o(p.height);return b.fromEquirectangularTexture(n,d),e.set(d,b),d.addEventListener("dispose",l),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===jc||f===Zc,b=f===Rr||f===Ra;if(p||b){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new kh(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return p&&x&&x.height>0||b&&x&&c(x)?(i===null&&(i=new kh(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===jc?d.mapping=Rr:f===Zc&&(d.mapping=Ra),d}function c(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function ob(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ja("WebGLRenderer: "+i+" extension not supported."),s}}}function lb(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)e.update(b[m],n.ARRAY_BUFFER)}function u(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=b!==null?b.array.length:m.array.length/3-1,S=m.count>=65535?co:lo,v=new S(Math.ceil(x/3)*6,1),A=v.array;if(b!==null){let y=b.array;g=b.version;for(let T=0,N=0;T<x;T+=3){let I=y[T+0],F=y[T+1],B=y[T+2];A[N++]=I,A[N++]=F,A[N++]=F,A[N++]=B,A[N++]=B,A[N++]=I}}else{g=m.version;for(let y=0,T=0;y<x;y+=3){let N=y+0,I=y+1,F=y+2;A[T++]=N,A[T++]=I,A[T++]=I,A[T++]=F,A[T++]=F,A[T++]=N}}v.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,v)}function d(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function cb(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function hb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ub(n,e,t){let i=new WeakMap,s=new Ht;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let N=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),b===!0&&(S=3);let v=o.attributes.position.count*S,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*A*4*u),y=new ro(E,v,A,u);y.type=Pi,y.needsUpdate=!0;let T=S*4;for(let I=0;I<u;I++){let F=m[I],B=g[I],X=x[I],L=v*A*4*I;for(let z=0;z<F.count;z++){let V=z*T;f===!0&&(s.fromBufferAttribute(F,z),E[L+V+0]=s.x,E[L+V+1]=s.y,E[L+V+2]=s.z,E[L+V+3]=0),p===!0&&(s.fromBufferAttribute(B,z),E[L+V+4]=s.x,E[L+V+5]=s.y,E[L+V+6]=s.z,E[L+V+7]=0),b===!0&&(s.fromBufferAttribute(X,z),E[L+V+8]=s.x,E[L+V+9]=s.y,E[L+V+10]=s.z,E[L+V+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new ye(v,A)},i.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function db(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var fb={[wd]:"LINEAR_TONE_MAPPING",[Td]:"REINHARD_TONE_MAPPING",[Ed]:"CINEON_TONE_MAPPING",[Ad]:"ACES_FILMIC_TONE_MAPPING",[Cd]:"AGX_TONE_MAPPING",[Pd]:"NEUTRAL_TONE_MAPPING",[Rd]:"CUSTOM_TONE_MAPPING"};function pb(n,e,t,i,s,r){let a=new hi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ct;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let u=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new pe(h,u),f=new Lo(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,x=null,S=[],v=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),c!==null&&c.setSize(A,E);for(let y=0;y<S.length;y++){let T=S[y];T.setSize&&T.setSize(A,E)}},this.setEffects=function(A){S=A,v=S.length>0&&S[0].isRenderPass===!0;let E=a.width,y=a.height;S.length>0&&o===null&&(o=new hi(E,y,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),c=new hi(E,y,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(N=>N.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new Ss(E,y),r===!0&&(l.format=Es,l.type=Cr)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let N=0;N<S.length;N++){let I=S[N];I.setSize&&I.setSize(E,y),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(A,E){if(m||A.toneMapping===ns&&S.length===0)return!1;if(x=E,E!==null){let y=E.width,T=E.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return v===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=ns,!0},this.hasRenderPass=function(){return v},this.end=function(A,E){A.toneMapping=g,m=!0;let y=a,T=o;for(let N=0;N<S.length;N++){let I=S[N];I.enabled!==!1&&(I.render(A,T,y,E),I.needsSwap!==!1&&(y=T,T=T===o?c:o))}if(p!==A.outputColorSpace||b!==A.toneMapping){p=A.outputColorSpace,b=A.toneMapping,u.defines={},dt.getTransfer(p)===St&&(u.defines.SRGB_TRANSFER="");let N=fb[b];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,A.setRenderTarget(x),A.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var U0=new Xn,O0=new Ss(1,1),B0=new mo(1),k0=new ro,G0=new Mc,H0=new po,m0=[],g0=[],x0=new Float32Array(16),y0=new Float32Array(9),_0=new Float32Array(4);function Ia(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=m0[s];if(r===void 0&&(r=new Float32Array(s),m0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hh(n,e){let t=g0[e];t===void 0&&(t=new Int32Array(e),g0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function _b(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;_0.set(i),n.uniformMatrix2fv(this.addr,!1,_0),mn(t,i)}}function vb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;y0.set(i),n.uniformMatrix3fv(this.addr,!1,y0),mn(t,i)}}function bb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;x0.set(i),n.uniformMatrix4fv(this.addr,!1,x0),mn(t,i)}}function Mb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function Tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function Eb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function Rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function Cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function zh(n){return n.version===0&&(n.compareFunction=Gd,n.needsUpdate=!0),n}function Pb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=zh(O0):r=U0,t.setTexture2D(e||r,s)}function Ib(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||G0,s)}function Lb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=zh(B0):r=H0,t.setTextureCube(e||r,s)}function Db(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||k0,s)}function Nb(n){switch(n){case 5126:return mb;case 35664:return gb;case 35665:return xb;case 35666:return yb;case 35674:return _b;case 35675:return vb;case 35676:return bb;case 5124:case 35670:return Mb;case 35667:case 35671:return Sb;case 35668:case 35672:return wb;case 35669:case 35673:return Tb;case 5125:return Eb;case 36294:return Ab;case 36295:return Rb;case 36296:return Cb;case 35678:case 36198:case 36298:case 36306:case 35682:return Pb;case 35679:case 36299:case 36307:return Ib;case 35680:case 36300:case 36308:case 36293:return Lb;case 36289:case 36303:case 36311:case 36292:return Db}}function Fb(n,e){n.uniform1fv(this.addr,e)}function Ub(n,e){let t=Ia(e,this.size,2);n.uniform2fv(this.addr,t)}function Ob(n,e){let t=Ia(e,this.size,3);n.uniform3fv(this.addr,t)}function Bb(n,e){let t=Ia(e,this.size,4);n.uniform4fv(this.addr,t)}function kb(n,e){let t=Ia(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Gb(n,e){let t=Ia(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Hb(n,e){let t=Ia(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function zb(n,e){n.uniform1iv(this.addr,e)}function Vb(n,e){n.uniform2iv(this.addr,e)}function Wb(n,e){n.uniform3iv(this.addr,e)}function $b(n,e){n.uniform4iv(this.addr,e)}function Xb(n,e){n.uniform1uiv(this.addr,e)}function qb(n,e){n.uniform2uiv(this.addr,e)}function Yb(n,e){n.uniform3uiv(this.addr,e)}function jb(n,e){n.uniform4uiv(this.addr,e)}function Zb(n,e,t){let i=this.cache,s=e.length,r=Hh(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=zh(O0):a=U0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Jb(n,e,t){let i=this.cache,s=e.length,r=Hh(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||G0,r[a])}function Kb(n,e,t){let i=this.cache,s=e.length,r=Hh(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=zh(B0):a=H0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Qb(n,e,t){let i=this.cache,s=e.length,r=Hh(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||k0,r[a])}function e1(n){switch(n){case 5126:return Fb;case 35664:return Ub;case 35665:return Ob;case 35666:return Bb;case 35674:return kb;case 35675:return Gb;case 35676:return Hb;case 5124:case 35670:return zb;case 35667:case 35671:return Vb;case 35668:case 35672:return Wb;case 35669:case 35673:return $b;case 5125:return Xb;case 36294:return qb;case 36295:return Yb;case 36296:return jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return Jb;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return Qb}}var tf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Nb(t.type)}},nf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e1(t.type)}},sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Qd=/(\w+)(\])?(\[|\.)?/g;function v0(n,e){n.seq.push(e),n.map[e.id]=e}function t1(n,e,t){let i=n.name,s=i.length;for(Qd.lastIndex=0;;){let r=Qd.exec(i),a=Qd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){v0(t,l===void 0?new tf(o,n,e):new nf(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new sf(o),v0(t,u)),t=u}}}var Pa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);t1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function b0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var n1=37297,i1=0;function s1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var M0=new Ye;function r1(n){dt._getMatrix(M0,dt.workingColorSpace,n);let e=`mat3( ${M0.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case no:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function S0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+s1(n.getShaderSource(e),o)}else return r}function a1(n,e){let t=r1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o1={[wd]:"Linear",[Td]:"Reinhard",[Ed]:"Cineon",[Ad]:"ACESFilmic",[Cd]:"AgX",[Pd]:"Neutral",[Rd]:"Custom"};function l1(n,e){let t=o1[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bh=new C;function c1(){dt.getLuminanceCoefficients(Bh);let n=Bh.x.toFixed(4),e=Bh.y.toFixed(4),t=Bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function u1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function d1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Wo(n){return n!==""}function w0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function T0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f1=/^[ \t]*#include +<([\w\d./]+)>/gm;function rf(n){return n.replace(f1,p1)}function p1(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rf(t)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E0(n){return n.replace(m1,g1)}function g1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function A0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var x1={[Tr]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};function y1(n){return x1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _1={[Ra]:"ENVMAP_MODE_REFRACTION"};function v1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":_1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b1={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[Bm]:"ENVMAP_BLENDING_MIX",[km]:"ENVMAP_BLENDING_ADD"};function M1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":b1[n.combine]||"ENVMAP_BLENDING_NONE"}function S1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=y1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v1(t),u=M1(t),d=h1(t),f=u1(r),p=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wo).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wo).join(`
`),m.length>0&&(m+=`
`)):(b=[A0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),m=[A0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?it.tonemapping_pars_fragment:"",t.toneMapping!==ns?l1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,a1("linearToOutputTexel",t.outputColorSpace),c1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),a=rf(a),a=w0(a,t),a=T0(a,t),o=rf(o),o=w0(o,t),o=T0(o,t),a=E0(a),o=E0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+b+a,S=g+m+o,v=b0(s,s.VERTEX_SHADER,x),A=b0(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(I){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(v)||"",X=s.getShaderInfoLog(A)||"",L=F.trim(),z=B.trim(),V=X.trim(),W=!0,ie=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,A);else{let Y=S0(s,v,"vertex"),te=S0(s,A,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+Y+`
`+te)}else L!==""?He("WebGLProgram: Program Info Log:",L):(z===""||V==="")&&(ie=!1);ie&&(I.diagnostics={runnable:W,programLog:L,vertexShader:{log:z,prefix:b},fragmentShader:{log:V,prefix:m}})}s.deleteShader(v),s.deleteShader(A),y=new Pa(s,p),T=d1(s,p)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,n1)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=A,this}var w1=0,af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new of(e),t.set(e,i)),i}},of=class{constructor(e){this.id=w1++,this.code=e,this.usedTimes=0}};function T1(n){return n===Ys||n===Ho||n===zo}function E1(n,e,t,i,s,r){let a=new pa,o=new af,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,T,N,I,F,B){let X=I.fog,L=F.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=e.get(y.envMap||z,V),ie=d[y.type],Y=i.precision;y.precision!==null&&(Y=i.getMaxPrecision(y.precision),Y!==y.precision&&He("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));let te=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ne=te!==void 0?te.length:0,De=0;L.morphAttributes.position!==void 0&&(De=1),L.morphAttributes.normal!==void 0&&(De=2),L.morphAttributes.color!==void 0&&(De=3);let Je,K,we,Ce;if(ie){let Me=ss[ie];Je=Me.vertexShader,K=Me.fragmentShader}else{Je=y.vertexShader,K=y.fragmentShader;let Me=o.getVertexShaderStage(y),Et=o.getFragmentShaderStage(y);o.update(y,Me,Et),we=Me.id,Ce=Et.id}let ze=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),Qe=F.isInstancedMesh===!0,nn=F.isBatchedMesh===!0,We=!!y.map,Tt=!!y.matcap,At=!!W,ct=At&&W.isPMREMTexture===!0,An=!!y.aoMap,un=!!y.lightMap,Qn=!!y.bumpMap&&y.wireframe===!1,Xt=!!y.normalMap,Zi=!!y.displacementMap,_n=!!y.emissiveMap,Mi=!!y.metalnessMap,Si=!!y.roughnessMap,wi=y.anisotropy>0,U=y.clearcoat>0,Ti=y.diffuseRoughness>0,kt=y.dispersion>0,Gt=y.retroreflectivity>0,ve=y.iridescence>0,dn=y.sheen>0,Ve=y.transmission>0,je=wi&&!!y.anisotropyMap,R=U&&!!y.clearcoatMap,M=U&&!!y.clearcoatNormalMap,G=U&&!!y.clearcoatRoughnessMap,se=Ti&&!!y.diffuseRoughnessMap,ee=ve&&!!y.iridescenceMap,he=ve&&!!y.iridescenceThicknessMap,ge=dn&&!!y.sheenColorMap,Z=dn&&!!y.sheenRoughnessMap,J=!!y.specularMap,de=!!y.specularColorMap,P=!!y.specularIntensityMap,Q=Ve&&!!y.transmissionMap,j=Ve&&!!y.thicknessMap,fe=!!y.gradientMap,le=!!y.alphaMap,ue=y.alphaTest>0,Be=!!y.alphaHash,nt=!!y.extensions,ae=ns;y.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ae=n.toneMapping);let ke=ct?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,tt={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:Je,fragmentShader:K,defines:y.defines,customVertexShaderID:we,customFragmentShaderID:Ce,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:nn,batchingColor:nn&&F._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&F.instanceColor!==null,instancingMorph:Qe&&F.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:We,matcap:Tt,envMap:At,envMapMode:At&&W.mapping,envMapPMREM:ct,envMapMaxLod:ct?ke.length-1:null,envMapSize:ct?ke[0].width:null,aoMap:An,lightMap:un,bumpMap:Qn,normalMap:Xt,displacementMap:Zi,emissiveMap:_n,normalMapObjectSpace:Xt&&y.normalMapType===zm,normalMapTangentSpace:Xt&&y.normalMapType===Fh,packedNormalMap:Xt&&y.normalMapType===Fh&&T1(y.normalMap.format),metalnessMap:Mi,roughnessMap:Si,anisotropy:wi,anisotropyMap:je,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:Ti,diffuseRoughnessMap:se,dispersion:kt,retroreflection:Gt,iridescence:ve,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:dn,sheenColorMap:ge,sheenRoughnessMap:Z,specularMap:J,specularColorMap:de,specularIntensityMap:P,transmission:Ve,transmissionMap:Q,thicknessMap:j,gradientMap:fe,opaque:y.transparent===!1&&y.blending===Aa&&y.alphaToCoverage===!1,alphaMap:le,alphaTest:ue,alphaHash:Be,combine:y.combine,mapUv:We&&f(y.map.channel),aoMapUv:An&&f(y.aoMap.channel),lightMapUv:un&&f(y.lightMap.channel),bumpMapUv:Qn&&f(y.bumpMap.channel),normalMapUv:Xt&&f(y.normalMap.channel),displacementMapUv:Zi&&f(y.displacementMap.channel),emissiveMapUv:_n&&f(y.emissiveMap.channel),metalnessMapUv:Mi&&f(y.metalnessMap.channel),roughnessMapUv:Si&&f(y.roughnessMap.channel),anisotropyMapUv:je&&f(y.anisotropyMap.channel),clearcoatMapUv:R&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(y.sheenRoughnessMap.channel),specularMapUv:J&&f(y.specularMap.channel),specularColorMapUv:de&&f(y.specularColorMap.channel),specularIntensityMapUv:P&&f(y.specularIntensityMap.channel),transmissionMapUv:Q&&f(y.transmissionMap.channel),thicknessMapUv:j&&f(y.thicknessMap.channel),alphaMapUv:le&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Xt||wi),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(We||le),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Xt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:De,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:B.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:We&&y.map.isVideoTexture===!0&&dt.getTransfer(y.map.colorSpace)===St,decodeVideoTextureEmissive:_n&&y.emissiveMap.isVideoTexture===!0&&dt.getTransfer(y.emissiveMap.colorSpace)===St,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ot,flipSided:y.side===Cn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:nt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&y.extensions.multiDraw===!0||nn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function b(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)T.push(N),T.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(m(T,y),g(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function m(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function g(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let T=d[y.type],N;if(T){let I=ss[T];N=l0.clone(I.uniforms)}else N=y.uniforms;return N}function S(y,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new S1(n,T,y,s),l.push(N),h.set(T,N)),N}function v(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:x,acquireProgram:S,releaseProgram:v,releaseShaderCache:A,programs:l,dispose:E}}function A1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function R1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function R0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function C0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,m,g){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:g},n[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=m,x.group=g),e++,x}function c(d,f,p,b,m,g,x){x.reversedDepth===!0&&(m=-m);let S=o(d,f,p,b,m,g);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):t.push(S)}function l(d,f,p,b,m,g){let x=o(d,f,p,b,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||R1),i.length>1&&i.sort(f||R0),s.length>1&&s.sort(f||R0)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function C1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new C0,n.set(i,[a])):s>=r.length?(a=new C0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function P1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ge};break;case"SpotLight":t={position:new C,direction:new C,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function I1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var L1=0;function D1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function N1(n){let e=new P1,t=I1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);let s=new C,r=new rt,a=new rt;function o(l){let h=0,u=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,p=0,b=0,m=0,g=0,x=0,S=0,v=0,A=0,E=0,y=0,T=0,N=0,I=0;l.sort(D1);for(let B=0,X=l.length;B<X;B++){let L=l[B],z=L.color,V=L.intensity,W=L.distance,ie=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ys?ie=L.shadow.map.texture:ie=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*V,u+=z.g*V,d+=z.b*V;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],V);I++}else if(L.isSunLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[p]=ne,i.sunShadowMap[p]=ie;let De=te.getViewportCount();for(let Je=0;Je<De;Je++)i.sunShadowMatrix[b+Je]=te.getMatrix(Je),i.sunShadowCascade[b+Je]=te._cascadeData[Je];b+=De,p++}i.sun[f]=Y,f++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.directionalShadow[m]=ne,i.directionalShadowMap[m]=ie,i.directionalShadowMatrix[m]=L.shadow.matrix,A++}i.directional[m]=Y,m++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(z).multiplyScalar(V),Y.distance=W,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[x]=Y;let te=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,te.updateMatrices(L),L.castShadow&&N++),i.spotLightMatrix[x]=te.matrix,L.castShadow){let ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.spotShadow[x]=ne,i.spotShadowMap[x]=ie,y++}x++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(z).multiplyScalar(V),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=Y,S++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let te=L.shadow,ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,ne.shadowCameraNear=te.camera.near,ne.shadowCameraFar=te.camera.far,i.pointShadow[g]=ne,i.pointShadowMap[g]=ie,i.pointShadowMatrix[g]=L.shadow.matrix,E++}i.point[g]=Y,g++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(V),Y.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[v]=Y,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let F=i.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==S||F.hemiLength!==v||F.numSunShadows!==p||F.numDirectionalShadows!==A||F.numPointShadows!==E||F.numSpotShadows!==y||F.numSpotMaps!==T||F.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=S,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-N,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=I,F.sunLength=f,F.directionalLength=m,F.pointLength=g,F.spotLength=x,F.rectAreaLength=S,F.hemiLength=v,F.numSunShadows=p,F.numDirectionalShadows=A,F.numPointShadows=E,F.numSpotShadows=y,F.numSpotMaps=T,F.numLightProbes=I,i.version=L1++)}function c(l,h){let u=0,d=0,f=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let v=l[x];if(v.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(v.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let A=i.rectArea[b];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function P0(n){let e=new N1(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function F1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new P0(n),e.set(s,[o])):r>=a.length?(o=new P0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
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
}`,B1=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],k1=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],I0=new rt,Vo=new C,ef=new C;function G1(n,e,t){let i=new Hs,s=new ye,r=new ye,a=new Ht,o=new Nc,c=new Fc,l={},h=t.maxTextureSize,u={[qs]:Cn,[Cn]:qs,[Ot]:Ot},d=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:U1,fragmentShader:O1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ct;p.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new pe(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let g=this.type;this.render=function(E,y,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===_m&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let N=n.getRenderTarget(),I=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Er),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let X=g!==this.type;X&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=E.length;L<z;L++){let V=E[L],W=V.shadow;if(W===void 0){He("WebGLShadowMap:",V,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ie=W.getFrameExtents();s.multiply(ie),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,W.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||X===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ea){if(V.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new hi(s.x,s.y,{format:Ys,type:Wi,minFilter:$n,magFilter:$n,generateMipmaps:!1}),W.map.texture.name=V.name+".shadowMap",W.map.depthTexture=new Ss(s.x,s.y,Pi),W.map.depthTexture.name=V.name+".shadowMapDepth",W.map.depthTexture.format=Ms,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Tn,W.map.depthTexture.magFilter=Tn}else V.isPointLight?(W.map=new $o(s.x),W.map.depthTexture=new mo(s.x,Vi)):(W.map=new hi(s.x,s.y),W.map.depthTexture=new Ss(s.x,s.y,Vi)),W.map.depthTexture.name=V.name+".shadowMap",W.map.depthTexture.format=Ms,this.type===Tr?(W.map.depthTexture.compareFunction=Y?kd:Bd,W.map.depthTexture.minFilter=$n,W.map.depthTexture.magFilter=$n):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Tn,W.map.depthTexture.magFilter=Tn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let te=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();V.isPointLight!==!0&&W.updateMatrices(V,T);let ne=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let De=0;De<te;De++){let Je=W.getCamera(De);if(V.isPointLight){let K=W.camera,we=W.matrix,Ce=V.distance||K.far;Ce!==K.far&&(K.far=Ce,K.updateProjectionMatrix()),Vo.setFromMatrixPosition(V.matrixWorld),K.position.copy(Vo),ef.copy(K.position),ef.add(B1[De]),K.up.copy(k1[De]),K.lookAt(ef),K.updateMatrixWorld(),we.makeTranslation(-Vo.x,-Vo.y,-Vo.z),I0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W._frustum.setFromProjectionMatrix(I0,K.coordinateSystem,K.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,De),n.clear();else{De===0&&(n.setRenderTarget(W.map),n.clear());let K=W.getViewport(De);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(a)}i=W.getFrustum(De),v(y,T,Je,V,ne,this.type)}W.isPointLightShadow!==!0&&this.type===Ea&&x(W,T),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(N,I,F)};function x(E,y){let T=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new hi(s.x,s.y,{format:Ys,type:Wi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,T,d,b,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,T,f,b,null)}function S(E,y,T,N){let I=null,F=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)I=F;else if(I=T.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=I.uuid,X=y.uuid,L=l[B];L===void 0&&(L={},l[B]=L);let z=L[X];z===void 0&&(z=I.clone(),L[X]=z,y.addEventListener("dispose",A)),I=z}if(I.visible=y.visible,I.wireframe=y.wireframe,N===Ea?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:u[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=n.properties.get(I);B.light=T}return I}function v(E,y,T,N,I,F){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Ea)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let L=e.update(E),z=E.material;if(Array.isArray(z)){let V=L.groups;for(let W=0,ie=V.length;W<ie;W++){let Y=V[W],te=z[Y.materialIndex];if(te&&te.visible){let ne=S(E,te,N,F);E.onBeforeShadow(n,E,y,T,L,ne,Y),n.renderBufferDirect(T,null,L,ne,E,Y),E.onAfterShadow(n,E,y,T,L,ne,Y)}}}else if(z.visible){let V=S(E,z,N,F);E.onBeforeShadow(n,E,y,T,L,V,null),n.renderBufferDirect(T,null,L,V,E,null),E.onAfterShadow(n,E,y,T,L,V,null)}}let X=E.children;for(let L=0,z=X.length;L<z;L++)v(X[L],y,T,N,I,F)}function A(E){E.target.removeEventListener("dispose",A);for(let T in l){let N=l[T],I=E.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function H1(n,e){function t(){let P=!1,Q=new Ht,j=null,fe=new Ht(0,0,0,0);return{setMask:function(le){j!==le&&!P&&(n.colorMask(le,le,le,le),j=le)},setLocked:function(le){P=le},setClear:function(le,ue,Be,nt,ae){ae===!0&&(le*=nt,ue*=nt,Be*=nt),Q.set(le,ue,Be,nt),fe.equals(Q)===!1&&(n.clearColor(le,ue,Be,nt),fe.copy(Q))},reset:function(){P=!1,j=null,fe.set(-1,0,0,0)}}}function i(){let P=!1,Q=!1,j=null,fe=null,le=null;return{setReversed:function(ue){if(Q!==ue){let Be=e.get("EXT_clip_control");ue?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Q=ue;let nt=le;le=null,this.setClear(nt)}},getReversed:function(){return Q},setTest:function(ue){ue?Te(n.DEPTH_TEST):Qe(n.DEPTH_TEST)},setMask:function(ue){j!==ue&&!P&&(n.depthMask(ue),j=ue)},setFunc:function(ue){if(Q&&(ue=Km[ue]),fe!==ue){switch(ue){case hc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case ca:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=ue}},setLocked:function(ue){P=ue},setClear:function(ue){le!==ue&&(le=ue,Q&&(ue=1-ue),n.clearDepth(ue))},reset:function(){P=!1,j=null,fe=null,le=null,Q=!1}}}function s(){let P=!1,Q=null,j=null,fe=null,le=null,ue=null,Be=null,nt=null,ae=null;return{setTest:function(ke){P||(ke?Te(n.STENCIL_TEST):Qe(n.STENCIL_TEST))},setMask:function(ke){Q!==ke&&!P&&(n.stencilMask(ke),Q=ke)},setFunc:function(ke,tt,Me){(j!==ke||fe!==tt||le!==Me)&&(n.stencilFunc(ke,tt,Me),j=ke,fe=tt,le=Me)},setOp:function(ke,tt,Me){(ue!==ke||Be!==tt||nt!==Me)&&(n.stencilOp(ke,tt,Me),ue=ke,Be=tt,nt=Me)},setLocked:function(ke){P=ke},setClear:function(ke){ae!==ke&&(n.clearStencil(ke),ae=ke)},reset:function(){P=!1,Q=null,j=null,fe=null,le=null,ue=null,Be=null,nt=null,ae=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],b=null,m=!1,g=null,x=null,S=null,v=null,A=null,E=null,y=null,T=new Ge(0,0,0),N=0,I=!1,F=null,B=null,X=null,L=null,z=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ie=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=ie>=1):Y.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=ie>=2);let te=null,ne={},De=n.getParameter(n.SCISSOR_BOX),Je=n.getParameter(n.VIEWPORT),K=new Ht().fromArray(De),we=new Ht().fromArray(Je);function Ce(P,Q,j,fe){let le=new Uint8Array(4),ue=n.createTexture();n.bindTexture(P,ue),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<j;Be++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(Q+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ue}let ze={};ze[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(n.DEPTH_TEST),a.setFunc(ca),Qn(!1),Xt(yd),Te(n.CULL_FACE),An(Er);function Te(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Qe(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function nn(P,Q){return d[P]!==Q?(n.bindFramebuffer(P,Q),d[P]=Q,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Q),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function We(P,Q){let j=p,fe=!1;if(P){j=f.get(Q),j===void 0&&(j=[],f.set(Q,j));let le=P.textures;if(j.length!==le.length||j[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Be=le.length;ue<Be;ue++)j[ue]=n.COLOR_ATTACHMENT0+ue;j.length=le.length,fe=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,fe=!0);fe&&n.drawBuffers(j)}function Tt(P){return b!==P?(n.useProgram(P),b=P,!0):!1}let At={[Ar]:n.FUNC_ADD,[bm]:n.FUNC_SUBTRACT,[Mm]:n.FUNC_REVERSE_SUBTRACT};At[Sm]=n.MIN,At[wm]=n.MAX;let ct={[Tm]:n.ZERO,[Em]:n.ONE,[Am]:n.SRC_COLOR,[Md]:n.SRC_ALPHA,[Dm]:n.SRC_ALPHA_SATURATE,[Im]:n.DST_COLOR,[Cm]:n.DST_ALPHA,[Rm]:n.ONE_MINUS_SRC_COLOR,[Sd]:n.ONE_MINUS_SRC_ALPHA,[Lm]:n.ONE_MINUS_DST_COLOR,[Pm]:n.ONE_MINUS_DST_ALPHA,[Nm]:n.CONSTANT_COLOR,[Fm]:n.ONE_MINUS_CONSTANT_COLOR,[Um]:n.CONSTANT_ALPHA,[Om]:n.ONE_MINUS_CONSTANT_ALPHA};function An(P,Q,j,fe,le,ue,Be,nt,ae,ke){if(P===Er){m===!0&&(Qe(n.BLEND),m=!1);return}if(m===!1&&(Te(n.BLEND),m=!0),P!==vm){if(P!==g||ke!==I){if((x!==Ar||A!==Ar)&&(n.blendEquation(n.FUNC_ADD),x=Ar,A=Ar),ke)switch(P){case Aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _d:n.blendFunc(n.ONE,n.ONE);break;case vd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",P);break}else switch(P){case Aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _d:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vd:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bd:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",P);break}S=null,v=null,E=null,y=null,T.set(0,0,0),N=0,g=P,I=ke}return}le=le||Q,ue=ue||j,Be=Be||fe,(Q!==x||le!==A)&&(n.blendEquationSeparate(At[Q],At[le]),x=Q,A=le),(j!==S||fe!==v||ue!==E||Be!==y)&&(n.blendFuncSeparate(ct[j],ct[fe],ct[ue],ct[Be]),S=j,v=fe,E=ue,y=Be),(nt.equals(T)===!1||ae!==N)&&(n.blendColor(nt.r,nt.g,nt.b,ae),T.copy(nt),N=ae),g=P,I=!1}function un(P,Q){P.side===Ot?Qe(n.CULL_FACE):Te(n.CULL_FACE);let j=P.side===Cn;Q&&(j=!j),Qn(j),P.blending===Aa&&P.transparent===!1?An(Er):An(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let fe=P.stencilWrite;o.setTest(fe),fe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_n(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):Qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qn(P){F!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),F=P)}function Xt(P){P!==xm?(Te(n.CULL_FACE),P!==B&&(P===yd?n.cullFace(n.BACK):P===ym?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Qe(n.CULL_FACE),B=P}function Zi(P){P!==X&&(W&&n.lineWidth(P),X=P)}function _n(P,Q,j){P?(Te(n.POLYGON_OFFSET_FILL),(L!==Q||z!==j)&&(L=Q,z=j,a.getReversed()&&(Q=-Q,j=-j),n.polygonOffset(Q,j))):Qe(n.POLYGON_OFFSET_FILL)}function Mi(P){P?Te(n.SCISSOR_TEST):Qe(n.SCISSOR_TEST)}function Si(P){P===void 0&&(P=n.TEXTURE0+V-1),te!==P&&(n.activeTexture(P),te=P)}function wi(P,Q,j){j===void 0&&(te===null?j=n.TEXTURE0+V-1:j=te);let fe=ne[j];fe===void 0&&(fe={type:void 0,texture:void 0},ne[j]=fe),(fe.type!==P||fe.texture!==Q)&&(te!==j&&(n.activeTexture(j),te=j),n.bindTexture(P,Q||ze[P]),fe.type=P,fe.texture=Q)}function U(){let P=ne[te];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ti(){try{n.compressedTexImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function kt(){try{n.compressedTexImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function Gt(){try{n.texSubImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function ve(){try{n.texSubImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function dn(){try{n.compressedTexSubImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function je(){try{n.texStorage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function R(){try{n.texStorage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function M(){try{n.texImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function G(){try{n.texImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function se(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function ee(P,Q){u[P]!==Q&&(n.pixelStorei(P,Q),u[P]=Q)}function he(P){K.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function ge(P){we.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),we.copy(P))}function Z(P,Q){let j=l.get(Q);j===void 0&&(j=new WeakMap,l.set(Q,j));let fe=j.get(P);fe===void 0&&(fe=n.getUniformBlockIndex(Q,P.name),n.uniformBlockBinding(Q,fe,fe),j.set(P,fe))}function J(P,Q,j){let le=l.get(Q).get(P);c[le]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,j),c[le]=j)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,ne={},d={},c={},f=new WeakMap,p=[],b=null,m=!1,g=null,x=null,S=null,v=null,A=null,E=null,y=null,T=new Ge(0,0,0),N=0,I=!1,F=null,B=null,X=null,L=null,z=null,K.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:Qe,bindFramebuffer:nn,drawBuffers:We,useProgram:Tt,setBlending:An,setMaterial:un,setFlipSided:Qn,setCullFace:Xt,setLineWidth:Zi,setPolygonOffset:_n,setScissorTest:Mi,activeTexture:Si,bindTexture:wi,unbindTexture:U,compressedTexImage2D:Ti,compressedTexImage3D:kt,texImage2D:M,texImage3D:G,pixelStorei:ee,getParameter:se,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:je,texStorage3D:R,texSubImage2D:Gt,texSubImage3D:ve,compressedTexSubImage2D:dn,compressedTexSubImage3D:Ve,scissor:he,viewport:ge,reset:de}}function z1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):io("canvas")}function x(R,M,G){let se=1,ee=je(R);if((ee.width>G||ee.height>G)&&(se=G/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let he=Math.floor(se*ee.width),ge=Math.floor(se*ee.height);d===void 0&&(d=g(he,ge));let Z=M?g(he,ge):d;return Z.width=he,Z.height=ge,Z.getContext("2d").drawImage(R,0,0,he,ge),He("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+ge+")."),Z}else return"data"in R&&He("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function S(R){return R.generateMipmaps}function v(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,M,G,se,ee,he=!1){if(R!==null){if(n[R]!==void 0)return n[R];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;se&&(ge=e.get("EXT_texture_norm16"),ge||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8),G===n.UNSIGNED_SHORT&&ge&&(Z=ge.R16_EXT),G===n.SHORT&&ge&&(Z=ge.R16_SNORM_EXT)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),M===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8),G===n.UNSIGNED_SHORT&&ge&&(Z=ge.RG16_EXT),G===n.SHORT&&ge&&(Z=ge.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_SHORT&&ge&&(Z=ge.RGB16_EXT),G===n.SHORT&&ge&&(Z=ge.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),M===n.RGBA){let J=he?no:dt.getTransfer(ee);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=J===St?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ge&&(Z=ge.RGBA16_EXT),G===n.SHORT&&ge&&(Z=ge.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(R,M){let G;return R?M===null||M===Vi||M===Cr?G=n.DEPTH24_STENCIL8:M===Pi?G=n.DEPTH32F_STENCIL8:M===Ca&&(G=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Vi||M===Cr?G=n.DEPTH_COMPONENT24:M===Pi?G=n.DEPTH_COMPONENT32F:M===Ca&&(G=n.DEPTH_COMPONENT16),G}function T(R,M){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tn&&R.minFilter!==$n?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function N(R){let M=new WeakRef(R);i.get(R).__ref=M,p.add(M),b.register(R,M,M)}function I(R){let M=i.get(R).__ref;M!==void 0&&(p.delete(M),b.unregister(M))}function F(R){X(R.target)}function B(R){L(R.target)}function X(R){R.removeEventListener("dispose",F),I(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function L(R){R.removeEventListener("dispose",B),I(R),ie(R)}function z(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):X(M))}p.clear(),u.clear()}function V(R){let M=i.get(R);if(M.__webglInit===void 0)return;let G=R.source,se=f.get(G);if(se){let ee=se[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&W(R),Object.keys(se).length===0&&f.delete(G)}i.remove(R)}function W(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let G=R.source,se=f.get(G);delete se[M.__cacheKey],a.memory.textures--}function ie(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&X(G),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let he=0;he<M.__webglFramebuffer[ee].length;he++)n.deleteFramebuffer(M.__webglFramebuffer[ee][he]);else n.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[ee]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let se=R.textures;for(let ee=0,he=se.length;ee<he;ee++){let ge=i.get(se[ee]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(se[ee])}i.remove(R)}let Y=0;function te(){Y=0}function ne(){return Y}function De(R){Y=R}function Je(){let R=Y;return R>=s.maxTextures&&He("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function K(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function we(R,M){let G=i.get(R);if(R.isVideoTexture&&dn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let se=R.image;if(se===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{un(G,R,M);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function Ce(R,M){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){un(G,R,M);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function ze(R,M){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){un(G,R,M);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function Te(R,M){let G=i.get(R);if(R.version>0&&G.__version!==R.version){Qn(G,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let Qe={[ha]:n.REPEAT,[Ki]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},nn={[Tn]:n.NEAREST,[Gm]:n.NEAREST_MIPMAP_NEAREST,[Uo]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[Jc]:n.LINEAR_MIPMAP_NEAREST,[Ts]:n.LINEAR_MIPMAP_LINEAR},We={[Wm]:n.NEVER,[Gd]:n.ALWAYS,[$m]:n.LESS,[Bd]:n.LEQUAL,[Xm]:n.EQUAL,[kd]:n.GEQUAL,[qm]:n.GREATER,[Ym]:n.NOTEQUAL};function Tt(R,M){if(M.type===Pi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===$n||M.magFilter===Jc||M.magFilter===Uo||M.magFilter===Ts||M.minFilter===$n||M.minFilter===Jc||M.minFilter===Uo||M.minFilter===Ts)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Qe[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Qe[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Qe[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,nn[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,nn[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,We[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Tn||M.minFilter!==Uo&&M.minFilter!==Ts||M.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function At(R,M){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",F),N(M));let se=M.source,ee=f.get(se);ee===void 0&&(ee={},f.set(se,ee));let he=K(M);if(he!==R.__cacheKey){ee[he]===void 0&&(ee[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[he].usedTimes++;let ge=ee[R.__cacheKey];ge!==void 0&&(ee[R.__cacheKey].usedTimes--,ge.usedTimes===0&&W(M)),R.__cacheKey=he,R.__webglTexture=ee[he].texture}return G}function ct(R,M,G){return Math.floor(Math.floor(R/G)/M)}function An(R,M,G,se){let he=R.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,se,M.data);else{he.sort((P,Q)=>P.start-Q.start);let ge=0;for(let P=1;P<he.length;P++){let Q=he[ge],j=he[P],fe=Q.start+Q.count,le=ct(j.start,M.width,4),ue=ct(Q.start,M.width,4);j.start<=fe+1&&le===ue&&ct(j.start+j.count-1,M.width,4)===le?Q.count=Math.max(Q.count,j.start+j.count-Q.start):(++ge,he[ge]=j)}he.length=ge+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let P=0,Q=he.length;P<Q;P++){let j=he[P],fe=Math.floor(j.start/4),le=Math.ceil(j.count/4),ue=fe%M.width,Be=Math.floor(fe/M.width),nt=le,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(n.TEXTURE_2D,0,ue,Be,nt,ae,G,se,M.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function un(R,M,G){let se=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=n.TEXTURE_3D);let ee=At(R,M),he=M.source;t.bindTexture(se,R.__webglTexture,n.TEXTURE0+G);let ge=i.get(he);if(he.version!==ge.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&M.image instanceof ImageBitmap)===!1){let ae=dt.getPrimaries(dt.workingColorSpace),ke=M.colorSpace===As?null:dt.getPrimaries(M.colorSpace),tt=M.colorSpace===As||ae===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let J=x(M.image,!1,s.maxTextureSize);J=Ve(M,J);let de=r.convert(M.format,M.colorSpace),P=r.convert(M.type),Q=E(M.internalFormat,de,P,M.normalized,M.colorSpace,M.isVideoTexture);Tt(se,M);let j,fe=M.mipmaps,le=M.isVideoTexture!==!0,ue=ge.__version===void 0||ee===!0,Be=he.dataReady,nt=T(M,J);if(M.isDepthTexture)Q=y(M.format===Es,M.type),ue&&(le?t.texStorage2D(n.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,de,P,null));else if(M.isDataTexture)if(fe.length>0){le&&ue&&t.texStorage2D(n.TEXTURE_2D,nt,Q,fe[0].width,fe[0].height);for(let ae=0,ke=fe.length;ae<ke;ae++)j=fe[ae],le?Be&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,j.width,j.height,de,P,j.data):t.texImage2D(n.TEXTURE_2D,ae,Q,j.width,j.height,0,de,P,j.data);M.generateMipmaps=!1}else le?(ue&&t.texStorage2D(n.TEXTURE_2D,nt,Q,J.width,J.height),Be&&An(M,J,de,P)):t.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,de,P,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){le&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,Q,fe[0].width,fe[0].height,J.depth);for(let ae=0,ke=fe.length;ae<ke;ae++)if(j=fe[ae],M.format!==$i)if(de!==null)if(le){if(Be)if(M.layerUpdates.size>0){let tt=qd(j.width,j.height,M.format,M.type);for(let Me of M.layerUpdates){let Et=j.data.subarray(Me*tt/j.data.BYTES_PER_ELEMENT,(Me+1)*tt/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Me,j.width,j.height,1,de,Et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,J.depth,de,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Q,j.width,j.height,J.depth,0,j.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,J.depth,de,P,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Q,j.width,j.height,J.depth,0,de,P,j.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{le&&ue&&t.texStorage2D(n.TEXTURE_2D,nt,Q,fe[0].width,fe[0].height);for(let ae=0,ke=fe.length;ae<ke;ae++)j=fe[ae],M.format!==$i?de!==null?le?Be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,j.width,j.height,de,j.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Q,j.width,j.height,0,j.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Be&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,j.width,j.height,de,P,j.data):t.texImage2D(n.TEXTURE_2D,ae,Q,j.width,j.height,0,de,P,j.data)}else if(M.isDataArrayTexture)if(le){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,Q,J.width,J.height,J.depth),Be)if(M.layerUpdates.size>0){let ae=qd(J.width,J.height,M.format,M.type);for(let ke of M.layerUpdates){let tt=J.data.subarray(ke*ae/J.data.BYTES_PER_ELEMENT,(ke+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ke,J.width,J.height,1,de,P,tt)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,de,P,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,de,P,J.data);else if(M.isData3DTexture)le?(ue&&t.texStorage3D(n.TEXTURE_3D,nt,Q,J.width,J.height,J.depth),Be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,de,P,J.data)):t.texImage3D(n.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,de,P,J.data);else if(M.isFramebufferTexture){if(ue)if(le)t.texStorage2D(n.TEXTURE_2D,nt,Q,J.width,J.height);else{let ae=J.width,ke=J.height;for(let tt=0;tt<nt;tt++)t.texImage2D(n.TEXTURE_2D,tt,Q,ae,ke,0,de,P,null),ae>>=1,ke>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),u.add(M),ae.onpaint=ke=>{let tt=ke.changedElements;for(let Me of u)tt.includes(Me.image)&&(Me.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let tt=n.RGBA,Me=n.RGBA,Et=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,tt,Me,Et,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(le&&ue){let ae=je(fe[0]);t.texStorage2D(n.TEXTURE_2D,nt,Q,ae.width,ae.height)}for(let ae=0,ke=fe.length;ae<ke;ae++)j=fe[ae],le?Be&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,de,P,j):t.texImage2D(n.TEXTURE_2D,ae,Q,de,P,j);M.generateMipmaps=!1}else if(le){if(ue){let ae=je(J);t.texStorage2D(n.TEXTURE_2D,nt,Q,ae.width,ae.height)}Be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,P,J)}else t.texImage2D(n.TEXTURE_2D,0,Q,de,P,J);S(M)&&M.mipmapsAutoUpdate===!0&&v(se),ge.__version=he.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Qn(R,M,G){if(M.image.length!==6)return;let se=At(R,M),ee=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let he=i.get(ee);if(ee.version!==he.__version||se===!0){t.activeTexture(n.TEXTURE0+G);let ge=dt.getPrimaries(dt.workingColorSpace),Z=M.colorSpace===As?null:dt.getPrimaries(M.colorSpace),J=M.colorSpace===As||ge===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let de=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let Me=0;Me<6;Me++)!de&&!P?Q[Me]=x(M.image[Me],!0,s.maxCubemapSize):Q[Me]=P?M.image[Me].image:M.image[Me],Q[Me]=Ve(M,Q[Me]);let j=Q[0],fe=r.convert(M.format,M.colorSpace),le=r.convert(M.type),ue=E(M.internalFormat,fe,le,M.normalized,M.colorSpace),Be=M.isVideoTexture!==!0,nt=he.__version===void 0||se===!0,ae=ee.dataReady,ke=T(M,j);Tt(n.TEXTURE_CUBE_MAP,M);let tt;if(M.isDepthTexture){if(ue=y(M.format===Es,M.type),nt)if(Be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,j.width,j.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ue,j.width,j.height,0,fe,le,null)}else if(de){Be&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,ue,j.width,j.height);for(let Me=0;Me<6;Me++){tt=Q[Me].mipmaps;for(let Et=0;Et<tt.length;Et++){let vn=tt[Et];M.format!==$i?fe!==null?Be?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et,0,0,vn.width,vn.height,fe,vn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et,ue,vn.width,vn.height,0,vn.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et,0,0,vn.width,vn.height,fe,le,vn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et,ue,vn.width,vn.height,0,fe,le,vn.data)}}}else{if(tt=M.mipmaps,Be&&nt){tt.length>0&&ke++;let Me=je(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,ue,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(P){Be?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Q[Me].width,Q[Me].height,fe,le,Q[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ue,Q[Me].width,Q[Me].height,0,fe,le,Q[Me].data);for(let Et=0;Et<tt.length;Et++){let Ns=tt[Et].image[Me].image;Be?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et+1,0,0,Ns.width,Ns.height,fe,le,Ns.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et+1,ue,Ns.width,Ns.height,0,fe,le,Ns.data)}}else{Be?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,fe,le,Q[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ue,fe,le,Q[Me]);for(let Et=0;Et<tt.length;Et++){let vn=tt[Et];Be?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et+1,0,0,fe,le,vn.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Et+1,ue,fe,le,vn.image[Me])}}}S(M)&&M.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),he.__version=ee.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Xt(R,M,G,se,ee,he){let ge=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),J=E(G.internalFormat,ge,Z,G.normalized,G.colorSpace),de=i.get(M),P=i.get(G);if(P.__renderTarget=M,!de.__hasExternalTextures){let Q=Math.max(1,M.width>>he),j=Math.max(1,M.height>>he);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,J,Q,j,M.depth,0,ge,Z,null):t.texImage2D(ee,he,J,Q,j,0,ge,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ve(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,P.__webglTexture,0,Gt(M)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,P.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Zi(R,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let se=M.depthTexture,ee=se&&se.isDepthTexture?se.type:null,he=y(M.stencilBuffer,ee),ge=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(M),he,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(M),he,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,he,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,R)}else{let se=M.textures;for(let ee=0;ee<se.length;ee++){let he=se[ee],ge=r.convert(he.format,he.colorSpace),Z=r.convert(he.type),J=E(he.internalFormat,ge,Z,he.normalized,he.colorSpace);ve(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(M),J,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(M),J,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,J,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _n(R,M,G){let se=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(M.depthTexture);ee.__renderTarget=M;let he=se?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),se?Te(M.depthTexture,0):we(M.depthTexture,0);let ge=ee.__webglTexture,Z=Gt(M),J=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,de=M.depthTexture.format===Es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ms)ve(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,J,ge,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,de,J,ge,0);else if(M.depthTexture.format===Es)ve(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,J,ge,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,de,J,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mi(R){let M=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=se}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let se=0;se<6;se++)_n(M.__webglFramebuffer[se],R,se);else R.texture.mipmaps.length>0?_n(M.__webglFramebuffer[0],R,0):_n(M.__webglFramebuffer,R,0);else if(G){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=n.createRenderbuffer(),Zi(M.__webglDepthbuffer[se],R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Zi(M.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Si(R,M,G){let se=i.get(R);M!==void 0&&Xt(se.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Mi(R)}function wi(R){let M=R.texture,G=i.get(R),se=i.get(M);R.addEventListener("dispose",B),N(R);let ee=R.textures,he=R.isWebGLCubeRenderTarget===!0,ge=ee.length>1;if(ge||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=M.version,a.memory.textures++),he){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let J=0;J<M.mipmaps.length;J++)G.__webglFramebuffer[Z][J]=n.createFramebuffer()}else G.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)G.__webglFramebuffer[Z]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ge)for(let Z=0,J=ee.length;Z<J;Z++){let de=i.get(ee[Z]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ve(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){let J=ee[Z];G.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let de=r.convert(J.format,J.colorSpace),P=r.convert(J.type),Q=E(J.internalFormat,de,P,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),j=Gt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,Q,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Zi(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),Tt(n.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Xt(G.__webglFramebuffer[Z][J],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Xt(G.__webglFramebuffer[Z],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(M)?v(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let Z=0,J=ee.length;Z<J;Z++){let de=ee[Z],P=i.get(de),Q=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,P.__webglTexture),Tt(Q,de),Xt(G.__webglFramebuffer,R,de,n.COLOR_ATTACHMENT0+Z,Q,0),S(de)&&v(Q)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),Tt(Z,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)Xt(G.__webglFramebuffer[J],R,M,n.COLOR_ATTACHMENT0,Z,J);else Xt(G.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,Z,0);S(M)?v(Z):M.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Mi(R)}function U(R){let M=R.textures;for(let G=0,se=M.length;G<se;G++){let ee=M[G];if(S(ee)&&ee.mipmapsAutoUpdate===!0){let he=A(R),ge=i.get(ee).__webglTexture;t.bindTexture(he,ge),v(he),t.unbindTexture()}}}let Ti=[];function kt(R){if(R.samples>0){if(ve(R)===!1){let M=R.textures,G=R.width,se=R.height,ee=n.COLOR_BUFFER_BIT,he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(R),Z=M.length>1;if(Z)for(let de=0;de<M.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let de=0;de<M.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let P=i.get(M[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,G,se,0,0,G,se,ee,n.NEAREST),c===!0&&(Ti.length=0,Ti.push(n.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ti.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ti))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let de=0;de<M.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,ge.__webglColorRenderbuffer[de]);let P=i.get(M[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Gt(R){return Math.min(s.maxSamples,R.samples)}function ve(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function dn(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ve(R,M){let G=R.colorSpace,se=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==to&&G!==As&&(dt.getTransfer(G)===St?(se!==$i||ee!==ii)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",G)),M}function je(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Je,this.resetTextureUnits=te,this.getTextureUnits=ne,this.setTextureUnits=De,this.setTexture2D=we,this.setTexture2DArray=Ce,this.setTexture3D=ze,this.setTextureCube=Te,this.rebindTextures=Si,this.setupRenderTarget=wi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Mi,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=ve,this.dispose=z}function V1(n,e){function t(i,s=As){let r,a=dt.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===Qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ld)return n.BYTE;if(i===Dd)return n.SHORT;if(i===Ca)return n.UNSIGNED_SHORT;if(i===Kc)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===Wi)return n.HALF_FLOAT;if(i===Ud)return n.ALPHA;if(i===Od)return n.RGB;if(i===$i)return n.RGBA;if(i===Ms)return n.DEPTH_COMPONENT;if(i===Es)return n.DEPTH_STENCIL;if(i===th)return n.RED;if(i===nh)return n.RED_INTEGER;if(i===Ys)return n.RG;if(i===ih)return n.RG_INTEGER;if(i===sh)return n.RGBA_INTEGER;if(i===Oo||i===Bo||i===ko||i===Go)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rh||i===ah||i===oh||i===lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===hh||i===uh||i===dh||i===fh||i===Ho||i===ph)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ch||i===hh)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uh)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===dh)return r.COMPRESSED_R11_EAC;if(i===fh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ho)return r.COMPRESSED_RG11_EAC;if(i===ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mh||i===gh||i===xh||i===yh||i===_h||i===vh||i===bh||i===Mh||i===Sh||i===wh||i===Th||i===Eh||i===Ah||i===Rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mh)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gh)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xh)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yh)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_h)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bh)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mh)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sh)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wh)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Th)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eh)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ah)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rh)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ch||i===Ph||i===Ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ch)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lh||i===Dh||i===zo||i===Nh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var W1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`,lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ci({vertexShader:W1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pe(new Ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cf=class extends Qi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,b=typeof XRWebGLBinding!="undefined",m=new lf,g={},x=t.getContextAttributes(),S=null,v=null,A=[],E=[],y=new ye,T=null,N=null,I=new On;I.viewport=new Ht;let F=new On;F.viewport=new Ht;let B=[I,F],X=new Xc,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let we=A[K];return we===void 0&&(we=new ma,A[K]=we),we.getTargetRaySpace()},this.getControllerGrip=function(K){let we=A[K];return we===void 0&&(we=new ma,A[K]=we),we.getGripSpace()},this.getHand=function(K){let we=A[K];return we===void 0&&(we=new ma,A[K]=we),we.getHandSpace()};function V(K){let we=E.indexOf(K.inputSource);if(we===-1)return;let Ce=A[we];Ce!==void 0&&(Ce.update(K.inputSource,K.frame,l||a),Ce.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ie);for(let K=0;K<A.length;K++){let we=E[K];we!==null&&(E[K]=null,A[K].disconnect(we))}L=null,z=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(S),f=null,d=null,u=null,s=null,v=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),N!==null){let K=N.camera;K.fov=N.fov,K.zoom=N.zoom,K.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ie),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,ze=null,Te=null;x.depth&&(Te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=x.stencil?Es:Ms,ze=x.stencil?Cr:Vi);let Qe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new hi(d.textureWidth,d.textureHeight,{format:$i,type:ii,depthTexture:new Ss(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new hi(f.framebufferWidth,f.framebufferHeight,{format:$i,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(K){for(let we=0;we<K.removed.length;we++){let Ce=K.removed[we],ze=E.indexOf(Ce);ze>=0&&(E[ze]=null,A[ze].disconnect(Ce))}for(let we=0;we<K.added.length;we++){let Ce=K.added[we],ze=E.indexOf(Ce);if(ze===-1){for(let Qe=0;Qe<A.length;Qe++)if(Qe>=E.length){E.push(Ce),ze=Qe;break}else if(E[Qe]===null){E[Qe]=Ce,ze=Qe;break}if(ze===-1)break}let Te=A[ze];Te&&Te.connect(Ce)}}function Y(K,we){we===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(we.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let we=K.near,Ce=K.far;m.texture!==null&&(m.depthNear>0&&(we=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),X.near=F.near=I.near=we,X.far=F.far=I.far=Ce,(L!==X.near||z!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),L=X.near,z=X.far),X.layers.mask=K.layers.mask|6,I.layers.mask=X.layers.mask&-5,F.layers.mask=X.layers.mask&-3;let ze=K.parent,Te=X.cameras;Y(X,ze);for(let Qe=0;Qe<Te.length;Qe++)Y(Te[Qe],ze);X.projectionMatrix.copy(I.projectionMatrix),X.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&K.isPerspectiveCamera&&(N={camera:K,fov:K.fov,zoom:K.zoom}),te(K,X,ze)};function te(K,we,Ce){Ce===null?K.matrix.copy(we.matrixWorld):(K.matrix.copy(Ce.matrixWorld),K.matrix.invert(),K.matrix.multiply(we.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(we.projectionMatrix),K.projectionMatrixInverse.copy(we.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=_c*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(K){return g[K]};let ne=null;function De(K,we){if(h=we.getViewerPose(l||a),p=we,h!==null){let Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ze=!1;Ce.length!==X.cameras.length&&(X.cameras.length=0,ze=!0);for(let We=0;We<Ce.length;We++){let Tt=Ce[We],At=null;if(f!==null)At=f.getViewport(Tt);else{let An=u.getViewSubImage(d,Tt);At=An.viewport,We===0&&(e.setRenderTargetTextures(v,An.colorTexture,An.depthStencilTexture),e.setRenderTarget(v))}let ct=B[We];ct===void 0&&(ct=new On,ct.layers.enable(We),ct.viewport=new Ht,B[We]=ct),ct.matrix.fromArray(Tt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Tt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(At.x,At.y,At.width,At.height),We===0&&(X.matrix.copy(ct.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ze===!0&&X.cameras.push(ct)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let We=u.getDepthInformation(Ce[0]);We&&We.isValid&&We.texture&&m.init(We,s.renderState)}if(Te&&Te.includes("camera-access")&&b){e.state.unbindTexture(),u=i.getBinding();for(let We=0;We<Ce.length;We++){let Tt=Ce[We].camera;if(Tt){let At=g[Tt];At||(At=new go,g[Tt]=At);let ct=u.getCameraImage(Tt);At.sourceTexture=ct}}}}for(let Ce=0;Ce<A.length;Ce++){let ze=E[Ce],Te=A[Ce];ze!==null&&Te!==void 0&&Te.update(ze,we,l||a)}ne&&ne(K,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),p=null}let Je=new L0;Je.setAnimationLoop(De),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}},X1=new rt,z0=new Ye;z0.set(-1,0,0,0,1,0,0,0,1);function q1(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Wd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,x,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),S=x.envMap,v=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(X1.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(z0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Y1(n,e,t,i){let s={},r={};function a(x,S){let v=S.program;i.uniformBlockBinding(x,v,s[x.id])}function o(x,S){let v=s[x.id];v===void 0&&(p(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",m));let A=S.program;i.updateUBOMapping(x,A);let E=e.render.frame;r[x.id]!==E&&(l(x),r[x.id]=E)}function c(x){let S=n.createBuffer(),v=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],v=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let E=0,y=v.length;E<y;E++){let T=v[E];if(Array.isArray(T))for(let N=0,I=T.length;N<I;N++)h(T[N],E,N,A);else h(T,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,S,v,A){if(d(x,S,v,A)===!0){let E=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let N=0;N<y.length;N++){let I=y[N],F=b(I,!0);u(I,x.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,x.__data)}}function u(x,S,v){typeof x=="number"||typeof x=="boolean"?S[v]=x:x.isMatrix3?(S[v]=x.elements[0],S[v+1]=x.elements[1],S[v+2]=x.elements[2],S[v+3]=0,S[v+4]=x.elements[3],S[v+5]=x.elements[4],S[v+6]=x.elements[5],S[v+7]=0,S[v+8]=x.elements[6],S[v+9]=x.elements[7],S[v+10]=x.elements[8],S[v+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-v),v):x.toArray(S,v)}function d(x,S,v,A){let E=x.value,y=S+"_"+v;if(Array.isArray(E)){A[y]===void 0&&(A[y]=[]);let T=A[y],N=!1;for(let I=0;I<E.length;I++)f(E[I],T,I)===!0&&(N=!0);return N}return f(E,A,y)}function f(x,S,v){if(S[v]===void 0)return typeof x=="number"||typeof x=="boolean"?S[v]=x:ArrayBuffer.isView(x)?S[v]=x.slice():S[v]=x.clone(),!0;{let A=S[v];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return S[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function p(x){let S=x.uniforms,v=0,A=16;for(let y=0,T=S.length;y<T;y++){let N=Array.isArray(S[y])?S[y]:[S[y]];for(let I=0,F=N.length;I<F;I++){let B=N[I],X=Array.isArray(B.value)?B.value:[B.value],L=Array.isArray(S[y])||Array.isArray(B.value),z=v;for(let W=0,ie=X.length;W<ie;W++){let Y=X[W],te=b(Y,L),ne=v%A,De=ne%te.boundary,Je=ne+De;v+=De,Je!==0&&A-Je<te.storage&&(v+=A-Je),W===0&&(z=v),v+=te.storage}let V=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new V((v-z)/Float32Array.BYTES_PER_ELEMENT),B.__offset=z}}let E=v%A;return E>0&&(v+=A-E),x.__size=v,x.__cache={},this}function b(x,S){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):He("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){let S=x.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var j1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function Z1(){return is===null&&(is=new uo(j1,16,16,Ys,Wi),is.name="DFG_LUT",is.minFilter=$n,is.magFilter=$n,is.wrapS=Ki,is.wrapT=Ki,is.generateMipmaps=!1,is.needsUpdate=!0),is}var Gh=class{constructor(e={}){let{canvas:t=jm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ii}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let b=f,m=new Set([sh,ih,nh]),g=new Set([ii,Vi,Ca,Cr,Qc,eh]),x=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},A=null,E=null,y=[],T=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,B=null,X=null,L=null,z=null;this._outputColorSpace=Sn;let V=0,W=0,ie=null,Y=-1,te=null,ne=new Ht,De=new Ht,Je=null,K=new Ge(0),we=0,Ce=t.width,ze=t.height,Te=1,Qe=null,nn=null,We=new Ht(0,0,Ce,ze),Tt=new Ht(0,0,Ce,ze),At=!1,ct=new Hs,An=new Sc,un=!1,Qn=!1,Xt=new rt,Zi=new C,_n=new Ht,Mi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Si=!1;function wi(){return ie===null?Te:1}let U=i;function Ti(w,D){return t.getContext(w,D)}let kt,Gt,ve,dn,Ve,je,R,M,G,se,ee,he,ge,Z,J,de,P,Q,j,fe,le,ue,Be;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Me,!1),U===null){let D="webgl2";if(U=Ti(D,w),U===null)throw Ti(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(w){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),$e("WebGLRenderer: "+w.message),w}function nt(){kt=new ob(U),kt.init(),le=new V1(U,kt),Gt=new Zv(U,kt,e,le),ve=new H1(U,kt),Gt.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),X=U.createFramebuffer(),L=U.createFramebuffer(),z=U.createFramebuffer(),dn=new hb(U),Ve=new A1,je=new z1(U,kt,ve,Ve,Gt,le,dn),R=new ab(I),M=new dy(U),ue=new Yv(U,M),G=new lb(U,M,dn,ue),se=new db(U,G,M,ue,dn),Q=new ub(U,Gt,je),J=new Jv(Ve),ee=new E1(I,R,kt,Gt,ue,J),he=new q1(I,Ve),ge=new C1,Z=new F1(kt),P=new qv(I,R,ve,se,p,c),de=new G1(I,se,Gt),Be=new Y1(U,dn,Gt,ve),j=new jv(U,kt,dn),fe=new cb(U,kt,dn),dn.programs=ee.programs,I.capabilities=Gt,I.extensions=kt,I.properties=Ve,I.renderLists=ge,I.shadowMap=de,I.state=ve,I.info=dn}b!==ii&&(N=new pb(b,t.width,t.height,o,s,r));let ae=new cf(I,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(w){w!==void 0&&(Te=w,this.setSize(Ce,ze,!1))},this.getSize=function(w){return w.set(Ce,ze)},this.setSize=function(w,D,$=!0){if(ae.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=w,ze=D,t.width=Math.floor(w*Te),t.height=Math.floor(D*Te),$===!0&&(t.style.width=w+"px",t.style.height=D+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(Ce*Te,ze*Te).floor()},this.setDrawingBufferSize=function(w,D,$){Ce=w,ze=D,Te=$,t.width=Math.floor(w*$),t.height=Math.floor(D*$),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(b===ii){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ne)},this.getViewport=function(w){return w.copy(We)},this.setViewport=function(w,D,$,k){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,D,$,k),ve.viewport(ne.copy(We).multiplyScalar(wi()).round())},this.getScissor=function(w){return w.copy(Tt)},this.setScissor=function(w,D,$,k){w.isVector4?Tt.set(w.x,w.y,w.z,w.w):Tt.set(w,D,$,k),ve.scissor(De.copy(Tt).multiplyScalar(wi()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(w){ve.setScissorTest(At=w)},this.setOpaqueSort=function(w){Qe=w},this.setTransparentSort=function(w){nn=w},this.getClearColor=function(w){return w.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,$=!0){let k=0;if(w){let H=!1;if(ie!==null){let xe=ie.texture.format;H=m.has(xe)}if(H){let xe=ie.texture.type,Ae=g.has(xe),me=P.getClearColor(),Ee=P.getClearAlpha(),Ne=me.r,Ke=me.g,ht=me.b;Ae?(x[0]=Ne,x[1]=Ke,x[2]=ht,x[3]=Ee,U.clearBufferuiv(U.COLOR,0,x)):(S[0]=Ne,S[1]=Ke,S[2]=ht,S[3]=Ee,U.clearBufferiv(U.COLOR,0,S))}else k|=U.COLOR_BUFFER_BIT}D&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),P.dispose(),ge.dispose(),Z.dispose(),je.dispose(),Ve.dispose(),R.dispose(),se.dispose(),G.dispose(),ue.dispose(),Be.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",xp),ae.removeEventListener("sessionend",yp),fr.stop()};function ke(w){w.preventDefault(),so("WebGLRenderer: Context Lost."),F=!0}function tt(){so("WebGLRenderer: Context Restored."),F=!1;let w=dn.autoReset,D=de.enabled,$=de.autoUpdate,k=de.needsUpdate,H=de.type;nt(),dn.autoReset=w,de.enabled=D,de.autoUpdate=$,de.needsUpdate=k,de.type=H}function Me(w){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Et(w){let D=w.target;D.removeEventListener("dispose",Et),vn(D)}function vn(w){Ns(w),Ve.remove(w)}function Ns(w){let D=Ve.get(w).programs;D!==void 0&&(D.forEach(function($){ee.releaseProgram($)}),w.isShaderMaterial&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,$,k,H,xe){D===null&&(D=Mi);let Ae=H.isMesh&&H.matrixWorld.determinantAffine()<0,me=Zg(w,D,$,k,H);ve.setMaterial(k,Ae);let Ee=$.index,Ne=1;if(k.wireframe===!0){if(Ee=G.getWireframeAttribute($),Ee===void 0)return;Ne=2}let Ke=$.drawRange,ht=$.attributes.position,Pe=Ke.start*Ne,ut=(Ke.start+Ke.count)*Ne;xe!==null&&(Pe=Math.max(Pe,xe.start*Ne),ut=Math.min(ut,(xe.start+xe.count)*Ne)),Ee!==null?(Pe=Math.max(Pe,0),ut=Math.min(ut,Ee.count)):ht!=null&&(Pe=Math.max(Pe,0),ut=Math.min(ut,ht.count));let sn=ut-Pe;if(sn<0||sn===1/0)return;ue.setup(H,k,me,$,Ee);let It,Rt=j;if(Ee!==null&&(It=M.get(Ee),Rt=fe,Rt.setIndex(It)),H.isMesh)k.wireframe===!0?(ve.setLineWidth(k.wireframeLinewidth*wi()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(H.isLine){let Dn=k.linewidth;Dn===void 0&&(Dn=1),ve.setLineWidth(Dn*wi()),H.isLineSegments?Rt.setMode(U.LINES):H.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else H.isPoints?Rt.setMode(U.POINTS):H.isSprite&&Rt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Dn=H._multiDrawStarts,Ie=H._multiDrawCounts,Vn=H._multiDrawCount,vt=Ee?M.get(Ee).bytesPerElement:1,pr=Ve.get(k).currentProgram.getUniforms();for(let Nn=0;Nn<Vn;Nn++)pr.setValue(U,"_gl_DrawID",Nn),Rt.render(Dn[Nn]/vt,Ie[Nn])}else if(H.isInstancedMesh)Rt.renderInstances(Pe,sn,H.count);else if($.isInstancedBufferGeometry){let Dn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ie=Math.min($.instanceCount,Dn);Rt.renderInstances(Pe,sn,Ie)}else Rt.render(Pe,sn)};function gp(w,D,$,k){B!==null&&w.isNodeMaterial&&B.setObject(k,w),un===!0&&J.setState(w,$,!1),w.transparent===!0&&w.side===Ot&&w.forceSinglePass===!1?(w.side=Cn,w.needsUpdate=!0,ka(w,D,k),w.side=qs,w.needsUpdate=!0,ka(w,D,k),w.side=Ot):ka(w,D,k)}this.compile=function(w,D,$=null){$===null&&($=w),B!==null&&B.renderStart(w,D,$),E=Z.get($),E.init(D),T.push(E),$.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),w!==$&&w.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),Qn=this.localClippingEnabled,un=J.init(this.clippingPlanes,Qn),un===!0&&J.setGlobalState(this.clippingPlanes,D),B!==null&&de.render(E.state.shadowsArray,$,D);let k=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let xe=H.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){let me=xe[Ae];gp(me,$,D,H),k.add(me)}else gp(xe,$,D,H),k.add(xe)}),E=T.pop(),B!==null&&B.renderEnd(),k},this.compileAsync=function(w,D,$=null){let k=this.compile(w,D,$);return new Promise(H=>{function xe(){if(k.forEach(function(Ae){let Ee=Ve.get(Ae).currentProgram;(Ee===void 0||Ee.isReady())&&k.delete(Ae)}),k.size===0){H(w);return}setTimeout(xe,10)}kt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Pu=null;function Yg(w){Pu&&Pu(w)}function xp(){fr.stop()}function yp(){fr.start()}let fr=new L0;fr.setAnimationLoop(Yg),typeof self!="undefined"&&fr.setContext(self),this.setAnimationLoop=function(w){Pu=w,ae.setAnimationLoop(w),w===null?fr.stop():fr.start()},ae.addEventListener("sessionstart",xp),ae.addEventListener("sessionend",yp),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(w,D);let $=ae.enabled===!0&&ae.isPresenting===!0,k=N!==null&&(ie===null||$)&&N.begin(I,ie);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,D,ie),E=Z.get(w,T.length),E.init(D),E.state.textureUnits=je.getTextureUnits(),T.push(E),Xt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?An.setFromArrayCamera(D):ct.setFromProjectionMatrix(Xt,Ai,D.reversedDepth),Qn=this.localClippingEnabled,un=J.init(this.clippingPlanes,Qn),A=ge.get(w,y.length),A.init(),y.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ae=I.xr.getDepthSensingMesh();Ae!==null&&Iu(Ae,D,-1/0,I.sortObjects)}Iu(w,D,0,I.sortObjects),A.finish(),B!==null&&B.updateLights(E.state.lightsArray),I.sortObjects===!0&&A.sort(Qe,nn),Si=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Si&&P.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),un===!0&&J.beginShadows();let H=E.state.shadowsArray;if(de.render(H,w,D),un===!0&&J.endShadows(),(k&&N.hasRenderPass())===!1){let Ae=A.opaque,me=A.transmissive;if(E.setupLights(),D.isArrayCamera){let Ee=D.cameras;if(me.length>0)for(let Ne=0,Ke=Ee.length;Ne<Ke;Ne++){let ht=Ee[Ne];vp(Ae,me,w,ht)}Si&&P.render(w);for(let Ne=0,Ke=Ee.length;Ne<Ke;Ne++){let ht=Ee[Ne];_p(A,w,ht,ht.viewport)}}else me.length>0&&vp(Ae,me,w,D),Si&&P.render(w),_p(A,w,D)}ie!==null&&W===0&&(je.updateMultisampleRenderTarget(ie),je.updateRenderTargetMipmap(ie)),k&&N.end(I),w.isScene===!0&&w.onAfterRender(I,w,D),ue.resetDefaultState(),Y=-1,te=null,T.pop(),T.length>0?(E=T[T.length-1],je.setTextureUnits(E.state.textureUnits),un===!0&&J.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,B!==null&&B.renderEnd()};function Iu(w,D,$,k){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ae=D.isArrayCamera?An:ct;if(!w.frustumCulled||w.intersectsFrustum(Ae)){k&&_n.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Xt);let me=se.update(w),Ee=w.material;Ee.visible&&A.push(w,me,Ee,$,_n.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let Ae=D.isArrayCamera?An:ct;if(!w.frustumCulled||w.intersectsFrustum(Ae)){let me=se.update(w),Ee=w.material;if(k&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),_n.copy(w.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),_n.copy(me.boundingSphere.center)),_n.applyMatrix4(w.matrixWorld).applyMatrix4(Xt)),Array.isArray(Ee)){let Ne=me.groups;for(let Ke=0,ht=Ne.length;Ke<ht;Ke++){let Pe=Ne[Ke],ut=Ee[Pe.materialIndex];ut&&ut.visible&&A.push(w,me,ut,$,_n.z,Pe,D)}}else Ee.visible&&A.push(w,me,Ee,$,_n.z,null,D)}}}let xe=w.children;for(let Ae=0,me=xe.length;Ae<me;Ae++)Iu(xe[Ae],D,$,k)}function _p(w,D,$,k){let{opaque:H,transmissive:xe,transparent:Ae}=w;E.setupLightsView($),un===!0&&J.setGlobalState(I.clippingPlanes,$),k&&ve.viewport(ne.copy(k)),H.length>0&&Pl(H,D,$),xe.length>0&&Pl(xe,D,$),Ae.length>0&&Pl(Ae,D,$),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function vp(w,D,$,k){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let Pe=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new hi(1,1,{generateMipmaps:!0,type:Pe?Wi:ii,minFilter:Ts,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let xe=E.state.transmissionRenderTarget[k.id],Ae=k.viewport||ne;xe.setSize(Ae.z*I.transmissionResolutionScale,Ae.w*I.transmissionResolutionScale);let me=I.getRenderTarget(),Ee=I.getActiveCubeFace(),Ne=I.getActiveMipmapLevel();I.setRenderTarget(xe),I.getClearColor(K),we=I.getClearAlpha(),we<1&&I.setClearColor(16777215,.5),I.clear(),Si&&P.render($);let Ke=I.toneMapping;I.toneMapping=ns;let ht=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),un===!0&&J.setGlobalState(I.clippingPlanes,k),Pl(w,$,k),je.updateMultisampleRenderTarget(xe),je.updateRenderTargetMipmap(xe),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ut=0,sn=D.length;ut<sn;ut++){let It=D[ut],{object:Rt,geometry:Dn,material:Ie,group:Vn}=It;if(Ie.side===Ot&&Rt.layers.test(k.layers)){let vt=Ie.side;Ie.side=Cn,Ie.needsUpdate=!0,bp(Rt,$,k,Dn,Ie,Vn),Ie.side=vt,Ie.needsUpdate=!0,Pe=!0}}Pe===!0&&(je.updateMultisampleRenderTarget(xe),je.updateRenderTargetMipmap(xe))}I.setRenderTarget(me,Ee,Ne),I.setClearColor(K,we),ht!==void 0&&(k.viewport=ht),I.toneMapping=Ke}function Pl(w,D,$){let k=D.isScene===!0?D.overrideMaterial:null;for(let H=0,xe=w.length;H<xe;H++){let Ae=w[H],{object:me,geometry:Ee,group:Ne}=Ae,Ke=Ae.material;Ke.allowOverride===!0&&k!==null&&(Ke=k),me.layers.test($.layers)&&bp(me,D,$,Ee,Ke,Ne)}}function bp(w,D,$,k,H,xe){B!==null&&H.isNodeMaterial&&B.setObject(w,H),w.onBeforeRender(I,D,$,k,H,xe),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(I,D,$,k,w,xe),H.transparent===!0&&H.side===Ot&&H.forceSinglePass===!1?(H.side=Cn,H.needsUpdate=!0,I.renderBufferDirect($,D,k,H,w,xe),H.side=qs,H.needsUpdate=!0,I.renderBufferDirect($,D,k,H,w,xe),H.side=Ot):I.renderBufferDirect($,D,k,H,w,xe),w.onAfterRender(I,D,$,k,H,xe)}function Mp(w){let D=0;for(let $ of w)$.texture!==null&&D++;return D}function ka(w,D,$){D.isScene!==!0&&(D=Mi);let k=Ve.get(w),H=E.state.lights,xe=E.state.shadowsArray,Ae=H.state.version,me=ee.getParameters(w,H.state,xe,D,$,E.state.lightProbeGridArray),Ee=ee.getProgramCacheKey(me),Ne=k.programs;k.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let Ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;k.envMap=R.get(w.envMap||k.environment,Ke),k.envMapRotation=k.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",Et),Ne=new Map,k.programs=Ne,k.programVariants=new Map);let ht=Ne.get(Ee);if(ht!==void 0){if(k.currentProgram===ht&&k.lightsStateVersion===Ae)return wp(w,me),ht}else me.uniforms=ee.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,$,me),w.onBeforeCompile(me,I),ht=ee.acquireProgram(me,Ee),Ne.set(Ee,ht),k.uniforms=me.uniforms;let Pe=k.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=J.uniform),wp(w,me),k.needsLights=Kg(w),k.lightsStateVersion=Ae,k.needsLights&&(Pe.ambientLightColor.value=H.state.ambient,Pe.lightProbe.value=H.state.probe,Pe.sunLights.value=H.state.sun,Pe.sunLightShadows.value=H.state.sunShadow,Pe.directionalLights.value=H.state.directional,Pe.directionalLightShadows.value=H.state.directionalShadow,Pe.spotLights.value=H.state.spot,Pe.spotLightShadows.value=H.state.spotShadow,Pe.rectAreaLights.value=H.state.rectArea,Pe.ltc_1.value=H.state.rectAreaLTC1,Pe.ltc_2.value=H.state.rectAreaLTC2,Pe.pointLights.value=H.state.point,Pe.pointLightShadows.value=H.state.pointShadow,Pe.hemisphereLights.value=H.state.hemi,Pe.sunShadowMatrix.value=H.state.sunShadowMatrix,Pe.sunShadowCascade.value=H.state.sunShadowCascade,Pe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pe.spotLightMatrix.value=H.state.spotLightMatrix,Pe.spotLightMap.value=H.state.spotLightMap,Pe.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=Mp(E.state.lightProbeGridArray),k.currentProgram=ht,k.uniformsList=null,ht}function jg(w,D,$,k,H){let xe=Ve.get(w),Ae=xe.currentProgram.id+","+k+","+H,me=xe.programVariants.get(Ae);return me===void 0?(me=ka(w,D,$),xe.programVariants.set(Ae,me)):(xe.currentProgram=me,xe.uniformsList=null,xe.outputColorSpace=k,xe.toneMapping=H),me}function Sp(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=Pa.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function wp(w,D){let $=Ve.get(w);$.outputColorSpace=D.outputColorSpace,$.batching=D.batching,$.batchingColor=D.batchingColor,$.instancing=D.instancing,$.instancingColor=D.instancingColor,$.instancingMorph=D.instancingMorph,$.skinning=D.skinning,$.morphTargets=D.morphTargets,$.morphNormals=D.morphNormals,$.morphColors=D.morphColors,$.morphTargetsCount=D.morphTargetsCount,$.numClippingPlanes=D.numClippingPlanes,$.numIntersection=D.numClipIntersection,$.vertexAlphas=D.vertexAlphas,$.vertexTangents=D.vertexTangents,$.toneMapping=D.toneMapping}function Zg(w,D,$,k,H){D.isScene!==!0&&(D=Mi),je.resetTextureUnits();let xe=D.fog,Ae=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,me=ie===null?I.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:dt.workingColorSpace,Ee=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ne=R.get(k.envMap||Ae,Ee),Ke=k.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ht=!!$.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Pe=!!$.morphAttributes.position,ut=!!$.morphAttributes.normal,sn=!!$.morphAttributes.color,It=ns;k.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(It=I.toneMapping);let Rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Dn=Rt!==void 0?Rt.length:0,Ie=Ve.get(k),Vn=E.state.lights;if(un===!0&&(Qn===!0||w!==te)){let qt=w===te&&k.id===Y;J.setState(k,w,qt)}let vt=!1,pr=!1;k.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Vn.state.version||H.isBatchedMesh&&Ie.batching===!1||!H.isBatchedMesh&&Ie.batching===!0||H.isBatchedMesh&&Ie.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ie.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ie.instancing===!1||!H.isInstancedMesh&&Ie.instancing===!0||H.isSkinnedMesh&&Ie.skinning===!1||!H.isSkinnedMesh&&Ie.skinning===!0||H.isInstancedMesh&&Ie.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ie.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ie.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ie.instancingMorph===!1&&H.morphTexture!==null||Ie.envMap!==Ne||k.fog===!0&&Ie.fog!==xe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==J.numPlanes||Ie.numIntersection!==J.numIntersection)||Ie.vertexAlphas!==Ke||Ie.vertexTangents!==ht||Ie.morphTargets!==Pe||Ie.morphNormals!==ut||Ie.morphColors!==sn||Ie.morphTargetsCount!==Dn||Ie.numLightProbeGrids!==Mp(E.state.lightProbeGridArray)?vt=!0:(Ie.outputColorSpace!==me||Ie.toneMapping!==It)&&(pr=!0):(vt=!0,Ie.__version=k.version);let Nn=Ie.currentProgram;(vt===!0||pr===!0)&&(Nn=pr===!0?jg(k,D,H,me,It):ka(k,D,H),B&&k.isNodeMaterial&&B.onUpdateProgram(k,Nn,Ie));let Il=!1,Fs=!1,mr=!1,xt=Nn.getUniforms(),Rn=Ie.uniforms;if(ve.useProgram(Nn.program)&&(Il=!0,Fs=!0,mr=!0),k.id!==Y&&(Y=k.id,Fs=!0),Il||te!==w){ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xt.setValue(U,"projectionMatrix",w.projectionMatrix),xt.setValue(U,"viewMatrix",w.matrixWorldInverse);let bn=xt.map.cameraPosition;bn!==void 0&&bn.setValue(U,Zi.setFromMatrixPosition(w.matrixWorld)),Gt.logarithmicDepthBuffer&&xt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&xt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),te!==w&&(te=w,Fs=!0,mr=!0)}if(Ie.needsLights&&(Vn.state.sunShadowMap.length>0&&xt.setValue(U,"sunShadowMap",Vn.state.sunShadowMap,je),Vn.state.directionalShadowMap.length>0&&xt.setValue(U,"directionalShadowMap",Vn.state.directionalShadowMap,je),Vn.state.spotShadowMap.length>0&&xt.setValue(U,"spotShadowMap",Vn.state.spotShadowMap,je),Vn.state.pointShadowMap.length>0&&xt.setValue(U,"pointShadowMap",Vn.state.pointShadowMap,je)),H.isSkinnedMesh){xt.setOptional(U,H,"bindMatrix"),xt.setOptional(U,H,"bindMatrixInverse");let qt=H.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),xt.setValue(U,"boneTexture",qt.boneTexture,je))}H.isBatchedMesh&&(xt.setOptional(U,H,"batchingTexture"),xt.setValue(U,"batchingTexture",H._matricesTexture,je),xt.setOptional(U,H,"batchingIdTexture"),xt.setValue(U,"batchingIdTexture",H._indirectTexture,je),xt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&xt.setValue(U,"batchingColorTexture",H._colorsTexture,je));let Oi=$.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&Q.update(H,$,Nn),(Fs||Ie.receiveShadow!==H.receiveShadow)&&(Ie.receiveShadow=H.receiveShadow,xt.setValue(U,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(Rn.envMapIntensity.value=D.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=Z1()),Fs){if(xt.setValue(U,"toneMappingExposure",I.toneMappingExposure),Ie.needsLights&&Jg(Rn,mr),xe&&k.fog===!0&&he.refreshFogUniforms(Rn,xe),he.refreshMaterialUniforms(Rn,k,Te,ze,E.state.transmissionRenderTarget[w.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let qt=v,bn=0;for(let ps of E.state.lightProbeGridArray)ps.texture!==null&&(qt.textures[bn]=ps.texture,qt.min[bn]=ps.boundingBox.min,qt.max[bn]=ps.boundingBox.max,qt.resolution[bn]=ps.resolution,bn++);for(let ps in qt)qt[ps].length=bn;Rn.probesSH.value=qt.textures,Rn.probesMin.value=qt.min,Rn.probesMax.value=qt.max,Rn.probesResolution.value=qt.resolution}Pa.upload(U,Sp(Ie),Rn,je)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Pa.upload(U,Sp(Ie),Rn,je),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&xt.setValue(U,"center",H.center),xt.setValue(U,"modelViewMatrix",H.modelViewMatrix),xt.setValue(U,"normalMatrix",H.normalMatrix),xt.setValue(U,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let qt=k.uniformsGroups;for(let bn=0,ps=qt.length;bn<ps;bn++){let Ep=qt[bn];Be.update(Ep,Nn),Be.bind(Ep,Nn)}}return Nn}function Jg(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Kg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(w,D,$){let k=Ve.get(w);k.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ve.get(w.texture).__webglTexture=D,Ve.get(w.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:$,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let $=Ve.get(w);$.__webglFramebuffer=D,$.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,$=0){ie=w,V=D,W=$;let k=null,H=!1,xe=!1;if(w){let me=Ve.get(w);if(me.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(U.FRAMEBUFFER,me.__webglFramebuffer),ne.copy(w.viewport),De.copy(w.scissor),Je=w.scissorTest,ve.viewport(ne),ve.scissor(De),ve.setScissorTest(Je),Y=-1;return}else if(me.__webglFramebuffer===void 0)je.setupRenderTarget(w);else if(me.__hasExternalTextures)je.rebindTextures(w,Ve.get(w.texture).__webglTexture,Ve.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ke=w.depthTexture;if(me.__boundDepthTexture!==Ke){if(Ke!==null&&Ve.has(Ke)&&(w.width!==Ke.image.width||w.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(w)}}let Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(xe=!0);let Ne=Ve.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[D])?k=Ne[D][$]:k=Ne[D],H=!0):w.samples>0&&je.useMultisampledRTT(w)===!1?k=Ve.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?k=Ne[$]:k=Ne,ne.copy(w.viewport),De.copy(w.scissor),Je=w.scissorTest}else ne.copy(We).multiplyScalar(Te).floor(),De.copy(Tt).multiplyScalar(Te).floor(),Je=At;if($!==0&&(k=X),ve.bindFramebuffer(U.FRAMEBUFFER,k)&&ve.drawBuffers(w,k),ve.viewport(ne),ve.scissor(De),ve.setScissorTest(Je),H){let me=Ve.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,me.__webglTexture,$)}else if(xe){let me=D;for(let Ee=0;Ee<w.textures.length;Ee++){let Ne=Ve.get(w.textures[Ee]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ee,Ne.__webglTexture,$,me)}}else if(w!==null&&$!==0){let me=Ve.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,$)}Y=-1};function Tp(w){let D=Ve.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=Gt.textureFormatReadable(w.format),D.__typeReadable=Gt.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,$,k,H,xe,Ae,me=0){if(!(w&&w.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ee=Ee[Ae],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ve.bindFramebuffer(U.FRAMEBUFFER,Ee);try{let Ne=w.textures[me],Ke=Ne.format,ht=Ne.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);let Pe=Tp(Ne);if(Pe.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-k&&$>=0&&$<=w.height-H&&U.readPixels(D,$,k,H,le.convert(Ke),le.convert(ht),xe)}finally{let Ne=ie!==null?Ve.get(ie).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,D,$,k,H,xe,Ae,me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ee=Ee[Ae],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(D>=0&&D<=w.width-k&&$>=0&&$<=w.height-H){ve.bindFramebuffer(U.FRAMEBUFFER,Ee);let Ne=w.textures[me],Ke=Ne.format,ht=Ne.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);let Pe=Tp(Ne);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.bufferData(U.PIXEL_PACK_BUFFER,xe.byteLength,U.STREAM_READ),U.readPixels(D,$,k,H,le.convert(Ke),le.convert(ht),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let sn=ie!==null?Ve.get(ie).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,sn);let It=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Jm(U,It,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ut),U.deleteSync(It),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,$=0){let k=Math.pow(2,-$),H=Math.floor(w.image.width*k),xe=Math.floor(w.image.height*k),Ae=D!==null?D.x:0,me=D!==null?D.y:0;je.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Ae,me,H,xe),ve.unbindTexture()},this.copyTextureToTexture=function(w,D,$=null,k=null,H=0,xe=0){let Ae,me,Ee,Ne,Ke,ht,Pe,ut,sn,It=w.isCompressedTexture?w.mipmaps[xe]:w.image;if($!==null)Ae=$.max.x-$.min.x,me=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,Ne=$.min.x,Ke=$.min.y,ht=$.isBox3?$.min.z:0;else{let xt=Math.pow(2,-H);Ae=Math.floor(It.width*xt),me=Math.floor(It.height*xt),w.isDataArrayTexture?Ee=It.depth:w.isData3DTexture?Ee=Math.floor(It.depth*xt):Ee=1,Ne=0,Ke=0,ht=0}k!==null?(Pe=k.x,ut=k.y,sn=k.z):(Pe=0,ut=0,sn=0);let Rt=le.convert(D.format),Dn=le.convert(D.type),Ie;D.isData3DTexture?(je.setTexture3D(D,0),Ie=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(je.setTexture2DArray(D,0),Ie=U.TEXTURE_2D_ARRAY):(je.setTexture2D(D,0),Ie=U.TEXTURE_2D),ve.activeTexture(U.TEXTURE0),ve.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ve.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ve.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Vn=ve.getParameter(U.UNPACK_ROW_LENGTH),vt=ve.getParameter(U.UNPACK_IMAGE_HEIGHT),pr=ve.getParameter(U.UNPACK_SKIP_PIXELS),Nn=ve.getParameter(U.UNPACK_SKIP_ROWS),Il=ve.getParameter(U.UNPACK_SKIP_IMAGES);ve.pixelStorei(U.UNPACK_ROW_LENGTH,It.width),ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,It.height),ve.pixelStorei(U.UNPACK_SKIP_PIXELS,Ne),ve.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),ve.pixelStorei(U.UNPACK_SKIP_IMAGES,ht);let Fs=w.isDataArrayTexture||w.isData3DTexture,mr=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let xt=Ve.get(w),Rn=Ve.get(D),Oi=Ve.get(xt.__renderTarget),qt=Ve.get(Rn.__renderTarget);ve.bindFramebuffer(U.READ_FRAMEBUFFER,Oi.__webglFramebuffer),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let bn=0;bn<Ee;bn++)Fs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ve.get(w).__webglTexture,H,ht+bn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ve.get(D).__webglTexture,xe,sn+bn)),U.blitFramebuffer(Ne,Ke,Ne+Ae,Ke+me,Pe,ut,Pe+Ae,ut+me,U.DEPTH_BUFFER_BIT,U.NEAREST);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Ve.has(w)){let xt=Ve.get(w),Rn=Ve.get(D);ve.bindFramebuffer(U.READ_FRAMEBUFFER,L),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let Oi=0;Oi<Ee;Oi++)Fs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xt.__webglTexture,H,ht+Oi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xt.__webglTexture,H),mr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rn.__webglTexture,xe,sn+Oi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rn.__webglTexture,xe),H!==0?U.blitFramebuffer(Ne,Ke,Ne+Ae,Ke+me,Pe,ut,Pe+Ae,ut+me,U.COLOR_BUFFER_BIT,U.NEAREST):mr?U.copyTexSubImage3D(Ie,xe,Pe,ut,sn+Oi,Ne,Ke,Ae,me):U.copyTexSubImage2D(Ie,xe,Pe,ut,Ne,Ke,Ae,me);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else mr?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ie,xe,Pe,ut,sn,Ae,me,Ee,Rt,Dn,It.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ie,xe,Pe,ut,sn,Ae,me,Ee,Rt,It.data):U.texSubImage3D(Ie,xe,Pe,ut,sn,Ae,me,Ee,Rt,Dn,It):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xe,Pe,ut,Ae,me,Rt,Dn,It.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xe,Pe,ut,It.width,It.height,Rt,It.data):U.texSubImage2D(U.TEXTURE_2D,xe,Pe,ut,Ae,me,Rt,Dn,It);ve.pixelStorei(U.UNPACK_ROW_LENGTH,Vn),ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt),ve.pixelStorei(U.UNPACK_SKIP_PIXELS,pr),ve.pixelStorei(U.UNPACK_SKIP_ROWS,Nn),ve.pixelStorei(U.UNPACK_SKIP_IMAGES,Il),xe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ie),ve.unbindTexture()},this.initRenderTarget=function(w){Ve.get(w).__webglFramebuffer===void 0&&je.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?je.setTextureCube(w,0):w.isData3DTexture?je.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?je.setTexture2DArray(w,0):je.setTexture2D(w,0),ve.unbindTexture()},this.resetState=function(){V=0,W=0,ie=null,ve.reset(),ue.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var ll={};Ap(ll,{BOOM_CAP:()=>xf,BOREWELLS:()=>uu,CROPS:()=>Lr,DRILL_CAP:()=>gf,ECON:()=>an,ITEMS:()=>Hn,JOBS:()=>Li,MACHINES:()=>nM,MONTHS:()=>Ir,MOS:()=>rs,MSTAGE:()=>Kh,NBR:()=>TM,PALM:()=>Rs,PLOT_SIZE:()=>Vt,PRODUCE:()=>du,R:()=>be,S:()=>O,TMAX:()=>mf,TOOLS:()=>iM,TRAILER_CAP:()=>Yh,advanceMinutes:()=>Yn,baharWindow:()=>tg,bunchWeight:()=>Tf,buy:()=>Ff,canSowHere:()=>lu,canalFlowing:()=>ls,canalSeason:()=>rl,cargoKg:()=>Da,checkJobs:()=>pu,clamp:()=>En,clamp01:()=>Js,cutFrac:()=>ig,dateOf:()=>os,day:()=>Fe,dayFromDate:()=>Y0,et0Today:()=>jh,etWeight:()=>_f,fertTile:()=>If,fmtDate:()=>si,fmtMoney:()=>Ii,fmtTime:()=>qh,forecast:()=>Jh,getDose:()=>Ko,harvestTile:()=>il,hire:()=>fu,hourF:()=>qn,inv:()=>mt,invAdd:()=>en,invTake:()=>Gn,journal:()=>bt,ledger:()=>pi,lerp:()=>Xh,loadCargo:()=>Lf,machineReady:()=>Nr,maxFruits:()=>Qh,migrate:()=>Bf,month:()=>gn,mosAddWater:()=>nu,mosCanHarvest:()=>Ks,mosCap:()=>Sf,mosExpectedKg:()=>tu,mosHarvest:()=>iu,mosHasFruit:()=>as,mosStageLabel:()=>eu,newGame:()=>kf,nutrientFactor:()=>vf,nutrientLabel:()=>Ur,palmAddWater:()=>ru,palmBunchKg:()=>su,palmCap:()=>wf,palmHarvest:()=>au,plotAddWater:()=>sg,plotWS:()=>ng,priceOf:()=>Br,pumpLpm:()=>sl,pumpRunning:()=>Qs,rainThisHour:()=>Zh,repayLoan:()=>Of,rngSeed:()=>X0,seasonOf:()=>Dr,seedPerTile:()=>ou,sell:()=>ol,sellCargo:()=>Nf,sellQuote:()=>al,setState:()=>yf,sowTile:()=>cu,sownFrac:()=>Or,spend:()=>ri,sprayTile:()=>hu,sunTimes:()=>pf,takeLoan:()=>Uf,tempNow:()=>Mf,tillTile:()=>nl,tilledFrac:()=>Cs,treeFertCarry:()=>Ef,treeFertilize:()=>mM,treeSpray:()=>gM,treeSprayBoom:()=>Rf,treeSprayCarry:()=>Af,ui:()=>Fr,unloadCargo:()=>Df,weedTile:()=>Pf});var En=(n,e,t)=>n<e?e:n>t?t:n,Js=n=>En(n,0,1),Xh=(n,e,t)=>n+(e-n)*t,W0=(n,e,t)=>{let i=Js((t-n)/(e-n));return i*i*(3-2*i)},$0=(n,e,t)=>Math.abs(e-n)<=t?e:n+Math.sign(e-n)*t;function X0(n){let t={s:(n^2654435769)>>>0||1};for(let i=0;i<4;i++)q0(t);return t.s}function q0(n){let e=n.s;return e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,n.s=e||1,n.s}var be={v(){return(q0(O.rng)>>>8)/16777216},range(n,e){return n+(e-n)*be.v()},int(n,e){return n+Math.floor(be.v()*(e-n))},chance(n){return be.v()<n},gauss(n,e){return n+(be.v()+be.v()+be.v()+be.v()-2)*e*1.732},exp(n){return-Math.log(1-be.v()*.9999)*n}},Ir=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ff=[31,28,31,30,31,30,31,31,30,31,30,31],J1=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],Vh=n=>n%4===0&&n%100!==0||n%400===0;function os(n){let e=2025,t=n;for(;;){let r=Vh(e)?366:365;if(t<r)break;t-=r,e++}let i=t,s=0;for(;;){let r=ff[s]+(s===1&&Vh(e)?1:0);if(t<r)break;t-=r,s++}return{y:e,m:s,d:t+1,doy:i,dow:(n+2)%7}}function Y0(n,e,t){let i=0;for(let s=2025;s<n;s++)i+=Vh(s)?366:365;for(let s=0;s<e;s++)i+=ff[s]+(s===1&&Vh(n)?1:0);return i+t-1}function Dr(n){return n===11||n<=1?"Winter":n<=4?"Summer":n<=8?"Monsoon":"Post-monsoon"}function pf(n){let e=12.05+.85*Math.cos((n-172)/365*Math.PI*2);return{rise:12.3-e/2,set:12.3+e/2}}var Fe=()=>Math.floor(O.min/1440),qn=()=>O.min%1440/60,gn=()=>os(Fe()).m;function si(n){let e=os(n);return`${J1[e.dow]} ${e.d} ${Ir[e.m]} ${e.y}`}function qh(n){let e=Math.floor(n%1440),t=Math.floor(e/60),i=e%60;return`${t%12===0?12:t%12}:${String(i).padStart(2,"0")} ${t<12?"AM":"PM"}`}var mf=[30.5,33.5,37,40,42,36.5,31.5,30.5,31,31,29.5,28.5],K1=[15.5,18,22,25.5,28,26,24,23.5,23,21,17.5,14.5],Q1=[5,5,10,16,32,95,145,155,140,95,25,5],V0=[.6,.6,1.2,1.8,3.2,8,12,12.5,10,6,2,.6],eM=[55,45,38,35,40,63,76,79,76,68,62,58],tM=[4,5,6.3,7.4,8.4,6.5,4.6,4.3,4.4,4.2,3.8,3.6],rs={kc:.65,canopy:16,years:8,rootL:260,n:.2,k:.14,p:.07,mi:.06,drought:.45,wlog:.8},Rs={kc:.95,canopy:50,years:8,rootL:1500,n:.16,k:.22,p:.05,mi:.04,drought:.3,wlog:.3},zt=(n,e,t,i,s,r,a,o,c=.02)=>({id:n,name:e,cat:t,unit:i,buy:s,sell:r,pack:a,desc:o,vol:c}),Hn=Object.fromEntries([zt("mosambi_a","Mosambi Grade A","Produce","kg",0,42,1,"Large blemish-free fruit",.035),zt("mosambi_b","Mosambi Grade B","Produce","kg",0,30,1,"Medium fruit",.035),zt("mosambi_c","Mosambi Grade C","Produce","kg",0,16,1,"Small / juice grade",.035),zt("ffb","Oil Palm FFB","Produce","kg",0,19.5,1,"Fresh fruit bunches",.004),zt("ffb_low","Oil Palm FFB (over-ripe)","Produce","kg",0,15.5,1,"Over-ripe bunches",.004),zt("paddy","Paddy","Produce","kg",0,23.7,1,"MSP procurement",.01),zt("maize","Maize","Produce","kg",0,24,1,"Grain",.02),zt("groundnut","Groundnut pods","Produce","kg",0,72,1,"Dry pods",.02),zt("cotton","Cotton (kapas)","Produce","kg",0,77,1,"Seed cotton",.015),zt("tomato","Tomato","Produce","kg",0,12,1,"Volatile price",.08),zt("milk","Buffalo milk","Produce","L",0,48,1,"Sold to the dairy collection centre",.01),zt("urea","Urea (46% N)","Fertilizer","kg",266.5/45,0,45,"45 kg bag \u2013 nitrogen"),zt("dap","DAP (18-46-0)","Fertilizer","kg",1350/50,0,50,"50 kg bag \u2013 phosphorus"),zt("mop","Potash (MOP)","Fertilizer","kg",1700/50,0,50,"50 kg bag \u2013 potassium"),zt("micro","Micronutrient mix","Fertilizer","kg",95,0,5,"5 kg pack \u2013 Zn, B, Mg"),zt("insecticide","Insecticide","Pesticide","L",1100,0,1,"Psylla, leaf miner, beetles"),zt("fungicide","Fungicide (COC)","Pesticide","kg",780,0,1,"Canker, gummosis, bud rot"),zt("seed_paddy","Paddy seed","Seed","kg",55,0,25,""),zt("seed_maize","Maize hybrid seed","Seed","kg",380,0,4,""),zt("seed_groundnut","Groundnut seed","Seed","kg",110,0,30,""),zt("seed_cotton","Bt cotton seed","Seed","pkt",901,0,1,""),zt("seed_tomato","Tomato seedlings","Seed","tray",380,0,1,""),zt("diesel","Diesel","Fuel","L",97,0,1,"Tractor fuel"),zt("groceries","Groceries (meals)","Household","meal",120,0,1,"Rice, dal, vegetables")].map(n=>[n.id,n])),Lr={paddy:{name:"Paddy",seed:"seed_paddy",seedPerAcre:25,days:130,yieldKg:2500,nNeed:1.2,months:[5,6,10,11],color:9421642},maize:{name:"Maize",seed:"seed_maize",seedPerAcre:8,days:110,yieldKg:2600,nNeed:1.3,months:[5,6,9,10,11],color:6989882},groundnut:{name:"Groundnut",seed:"seed_groundnut",seedPerAcre:60,days:110,yieldKg:900,nNeed:.5,months:[5,6,10,11,0],color:8172354},cotton:{name:"Cotton",seed:"seed_cotton",seedPerAcre:2,days:165,yieldKg:850,nNeed:1,months:[5,6],color:10275941},tomato:{name:"Tomato",seed:"seed_tomato",seedPerAcre:60,days:100,yieldKg:1e4,nNeed:1.1,months:[0,1,5,6,7,8,9,10,11],color:5606191}},Jo={palm:{name:"Oil palm borewell",cap:220,yieldLpm:[150,135,115,95,80,110,175,200,210,200,185,165]},mos:{name:"Mosambi borewell",cap:130,yieldLpm:[95,85,72,60,50,70,110,125,125,120,110,100]}},an={loanRate:.07,leaseRentPerAcre:15e3,wage:550,transportPerKg:.8,commission:.06,farmGate:.15,tillService:1800,pumpRepair:6500},nM={trailer:{name:"Tipping trailer (3 t)",price:85e3,rent:0,speed:8,fuel:.07,desc:"Haul produce to the village \u2013 no transport charge."},cultivator:{name:"9-tyne cultivator",price:42e3,rent:700,speed:3.2,fuel:.14,desc:"Breaks and ploughs the soil. Fast primary tillage."},rotavator:{name:"Rotavator 6 ft",price:112e3,rent:1400,speed:2.5,fuel:.17,desc:"Fine tilth: +5% yield on rotavated ground, kills weeds."},seeddrill:{name:"Seed drill 9-row",price:68e3,rent:1e3,speed:3.2,fuel:.1,desc:"Sows in neat rows. Fill the hopper with seed at the store."},sprayer:{name:"Boom sprayer 400 L",price:48e3,rent:800,speed:4,fuel:.08,desc:"Sprays fields and orchard rows. Fill at the store."},harvester:{name:"Tractor-mounted harvester",price:265e3,rent:3200,speed:2.2,fuel:.2,desc:"Cuts and threshes ripe field crops."}},iM={hands:{name:"Hands",icon:"\u270B"},hoe:{name:"Hoe (paara)",icon:"\u26CF\uFE0F",desc:"Dig and plough patches, weed basins"},sickle:{name:"Sickle (kodavali)",icon:"\u{1F319}",desc:"Harvest field crops, cut weeds"},can:{name:"Water can 15 L",icon:"\u{1FAA3}",cap:15,desc:"Fill at a tap, cistern or canal"},pole:{name:"Palm harvesting pole",icon:"\u{1F531}",desc:"Cut ripe oil palm bunches"},bag:{name:"Fertilizer bag",icon:"\u{1F45C}",cap:25,desc:"Fill at the input store"},seedbag:{name:"Seed bag",icon:"\u{1F331}",cap:30,desc:"Fill at the input store, broadcast by hand"},sprayer:{name:"Knapsack sprayer 16 L",icon:"\u{1F4A8}",cap:16,price:3200,desc:"Fill with pesticide at the store"}},Yh=3e3,gf=120,xf=400,Nr=n=>n==="trailer"||!!O.machines[n]||O.rentals[n]===Fe(),Vt=63.6,O=null,Fr={notify:()=>{},money:()=>{}};function yf(n){O=n}function bt(n,e=0){O.journal.unshift({d:Fe(),t:qh(O.min),text:n,level:e}),O.journal.length>200&&(O.journal.length=200),Fr.notify(n,e)}function pi(n,e,t){O.cash+=n,O.ledger.unshift({d:Fe(),a:Math.round(n),e,desc:t}),O.ledger.length>400&&(O.ledger.length=400);let i=os(Fe()),s=i.y*12+i.m,r=O.monthly[s]||(O.monthly[s]={rev:0,cost:0});n>=0?r.rev+=n:r.cost-=n;let a=O.byEnt[e]||(O.byEnt[e]={rev:0,cost:0});n>=0?a.rev+=n:a.cost-=n,Fr.money(n)}function ri(n,e,t){return O.cash<n?!1:(pi(-n,e,t),!0)}var mt=n=>O.inv[n]||0;function en(n,e){O.inv[n]=Math.max(0,mt(n)+e),O.inv[n]<1e-4&&delete O.inv[n]}function Gn(n,e){return mt(n)+1e-6<e?!1:(en(n,-e),!0)}var tl=n=>n/365,j0=(n,e)=>Math.max(2,n.canopy*W0(0,n.years,tl(e))),Z0=(n,e,t)=>n.rootL*(.5+.5*W0(0,n.years,tl(e)))*(t==="black"?1.25:.8);function _f(n){if(n<6||n>18)return .004;let e=(n+.5-12.5)/3.4;return Math.exp(-e*e)*.122}function J0(n,e,t,i,s,r,a,o){let c=s*i*t*_f(r),l=n<.3?n/.3:1;return n-=c*l/e,a>0&&(n+=a*Math.max(9,t*1.6)/e),n>1&&(n-=(n-1)*(o==="red"?.45:o==="black"?.06:.15),n>1.35&&(n=1.35)),n<0?0:n}var vf=(n,e,t,i)=>Js((.35*n+.15*e+.3*t+.2*i)/55),Ur=n=>n>=70?"High":n>=45?"Adequate":n>=25?"Low":"Deficient";function Ko(n,e,t){let i=En(.4+tl(t)*.15,.4,1.6);e&&(i*=2.6);let s={kg:0,n:0,p:0,k:0,mi:0};if(n==="urea")s.kg=.3*i,s.n=28;else if(n==="dap")s.kg=.25*i,s.p=28,s.n=7;else if(n==="mop")s.kg=.25*i*(e?1.4:1),s.k=30;else if(n==="micro")s.kg=.05*i,s.mi=35;else return null;return s.label=s.kg<1?`${Math.round(s.kg*1e3)} g`:`${s.kg.toFixed(1)} kg`,s}function Wh(n,e){let t=n.moisture>.25?1:.6;n.n=Math.min(100,n.n+e.n*t),n.p=Math.min(100,n.p+e.p*t),n.k=Math.min(100,n.k+e.k*t),n.mi=Math.min(100,n.mi+e.mi*t)}function bf(n){let{m:e,d:t}=os(n),i=O.drought>0,s=ff[e],r=be.chance(V0[e]/s*(i?.2:1)),a=r?En(be.exp(Q1[e]/V0[e]),.5,160):0,o=r?be.range(.6,1):En(be.range(0,.5)+(e>=5&&e<=8?.35:0),0,1),c=be.gauss(0,1.4)+(i?1.5:0),l=mf[e]+c-o*3-(r?2:0),h=K1[e]+c*.6,u=e>=3&&e<=8&&(a>45||r&&be.chance(.12)),d=u?be.range(40,75):be.range(4,14),f=!1;(e===3||e===4)&&!r&&be.chance(i?.35:.12)&&(f=!0,l=be.range(44,46.5),o=.05);let p=u?"Thunderstorm":a>30?"Heavy rain":r?"Rain":f?"Heatwave":o>.65?"Overcast":o>.3?"Partly cloudy":"Clear";return{day:n,rain:a,cloud:o,tMax:l,tMin:h,wind:d,storm:u,heatwave:f,cond:p,hum:En(eM[e]+(r?15:0),10,100)}}function jh(){let n=O.weather,e=gn();return Math.max(.8,tM[e]*(1+(n.tMax-mf[e])*.035)*(1-n.cloud*.35)*(1+(n.wind-8)*.01))}function Zh(n){let e=O.weather.rain;return e<=0?0:e>40?e/24:n>=14&&n<20?e/6:0}function Jh(n){let e=O.rng.s,t=[];for(let i=1;i<=n;i++)t.push(bf(Fe()+i));return O.rng.s=e,t}function Mf(){let n=O.weather,e=qn(),t=(Math.cos((e-15)/24*Math.PI*2)+1)/2;return Xh(n.tMin,n.tMax,t)}var Kh=["Resting","Flowering","Fruit set","Developing","Mature","Post-harvest"],[Yo,qo,jo,La,Zs,uf]=[0,1,2,3,4,5],K0=20,Q0=30,Qo=220,eg=40,sM=200,Qh=n=>Math.floor(800*Js((tl(n)-2.5)/3.5)),el=n=>240/(1+Math.exp(-(n-110)/30));function tg(n){return n<=59?"Ambe":n>=151&&n<=212?"Mrig":n>=257&&n<=304?"Hasta":null}var Sf=n=>Z0(rs,n.age,"red"),rM=n=>n>1.02?.8:n>=.5?1:n/.5,as=n=>n.fruits>0&&n.stage>=jo&&n.stage<=Zs,Ks=n=>n.fruits>0&&(n.stage===Zs||n.stage===La&&n.dsf>=sM);function eu(n){switch(n.stage){case Yo:return n.rest>=21?"Rested \u2013 ready to flower":n.rest>0?`Resting (bahar stress ${n.rest} d)`:"Vegetative";case Zs:return n.sd>eg?"Over-mature \u2013 harvest now!":"Mature \u2013 ready to harvest";default:return Kh[n.stage]}}function tu(n){if(as(n)){let e=n.fw;return n.dsf<Qo&&(e+=(el(Qo)-el(n.dsf))*.8),n.fruits*e/1e3}return Qh(n.age)*.6*(n.health/100)*.21}function aM(n,e,t){for(let i of O.mos)i.moisture=J0(i.moisture,Sf(i),j0(rs,i.age),rs.kc,e,n,t,"red")}function nu(n,e){n.moisture=Math.min(1.3,n.moisture+e/Sf(n)),n.wToday+=e}function oM(){let n=O.weather,e=Fe(),{doy:t,y:i}=os(e),s=Dr(gn()),r=tg(t),a=0;for(let l of O.mos)a+=l.psylla;a/=Math.max(1,O.mos.length);let o=0,c=0;for(let l of O.mos){l.age++,l.sd++,l.stage>=qo&&l.stage<=Zs&&l.dsf++;let h=rM(l.moisture),u=vf(l.n,l.p,l.k,l.mi),d=as(l)||l.stage===qo;if(l.stage===Yo||l.stage===uf){if(l.moisture<.3)l.rest++;else if(l.moisture>.55){let v=l.rest>=21&&r!=null;v&&(l.stage=qo,l.sd=0,l.dsf=0,l.bahar=`${r} ${i}`,l.fi=En((l.rest-5)/25,.35,1)*(.5+.5*l.health/100)*(.6+.4*u),l.q=1,o++),l.rest=v?0:Math.max(0,l.rest-5),l.stage===uf&&l.rest===0&&(l.stage=Yo)}}switch(l.stage){case qo:if(n.tMax>38&&(l.fi*=.985),l.fi*=.99+.01*h,l.sd>=K0){let v=.35+.4*l.health/100+.15*Js(l.mi/60)-(1-h)*.25;l.fruits=Math.floor(Qh(l.age)*l.fi*En(v,.1,.95)),l.fw=2,l.stage=jo,l.sd=0}break;case jo:case La:{let v=h*Math.sqrt(u)*Math.pow(l.health/100,.3);l.fw+=(el(l.dsf)-el(l.dsf-1))*(.4+.6*v);let A=(l.stage===jo?.003:5e-4)+.015*(1-h)+l.gum*2e-4;n.storm&&(A+=.03);let E=l.fruits*A,y=Math.floor(E);be.chance(E-y)&&y++,l.fruits=Math.max(0,l.fruits-y),l.stage===jo&&l.sd>=Q0&&(l.stage=La,l.sd=0),l.stage===La&&l.dsf>=Qo&&(l.stage=Zs,l.sd=0,c++),l.fruits===0&&(l.stage=Yo,l.sd=0);break}case Zs:l.sd>eg&&(l.fruits=Math.max(0,l.fruits-Math.max(1,Math.floor(l.fruits*.025))),l.q=Math.max(.2,l.q-.012),l.fruits===0&&(l.stage=Yo,l.sd=0)),n.storm&&(l.fruits=Math.max(0,l.fruits-Math.floor(l.fruits*.05)));break}as(l)&&(l.q-=l.psylla*4e-5+l.canker*8e-5,n.heatwave&&(l.q-=.006),l.q=En(l.q,.15,1));let f=d?1.3:.8,p=1+l.weeds/150;l.n=Math.max(0,l.n-rs.n*f*p),l.p=Math.max(0,l.p-rs.p*f),l.k=Math.max(0,l.k-rs.k*f*(l.stage===La?1.4:1)),l.mi=Math.max(0,l.mi-rs.mi);let b=s==="Monsoon"?1.1:s==="Post-monsoon"?.6:s==="Winter"?.25:.15;l.weeds=Math.min(100,l.weeds+b*(l.moisture>.4?1.2:.6));let m=e<l.prot;if(l.psylla>0)l.psylla=Math.min(100,l.psylla+(m?-3:l.psylla*.05+.4));else if(!m){let v=.0015+(l.stage===qo?.012:0)+(s==="Monsoon"?.004:0)+a/4e3;be.chance(v)&&(l.psylla=be.range(3,10))}l.psylla<0&&(l.psylla=0),l.moisture>1.02?l.wet++:l.wet=0,l.wet>2?l.gum=Math.min(100,l.gum+1.5*rs.wlog):l.gum>8&&!m&&(l.gum=Math.min(100,l.gum+.25)),n.rain>2&&!m&&be.chance(s==="Monsoon"?.006:.002)&&(l.canker=Math.max(l.canker,be.range(4,12))),l.canker>0&&(l.canker=Math.min(100,l.canker+(m?-2:n.rain>0?.6:.12))),l.canker<0&&(l.canker=0),m&&l.gum>0&&(l.gum=Math.max(0,l.gum-1.5));let g=!d,S=100*(.55+.45*(g?Math.max(h,.75):h))*(.6+.4*u)*(1-l.psylla/250)*(1-(l.gum+l.canker)/200)*(1-l.weeds/600);if(l.health=$0(l.health,S,S>l.health?1.2:2),l.moisture<.12){l.dry++;let v=(g?.25:1.5)*(1-rs.drought)*(l.dry>30?3:1);n.heatwave&&(v*=2),l.health-=v}else l.dry=0;l.health=En(l.health,5,100),l.wToday=0}o&&bt(`${o} mosambi trees burst into flower (bahar induced). Spray against psylla during the new flush.`,1),c&&bt(`${c} mosambi trees have mature fruit. Harvest within 40 days.`,1)}function iu(n){if(!Ks(n))return null;let e=n.fw*(n.stage===Zs?1:.93),t=n.fruits*e/1e3,i=Js((e-160)/80)*Js((n.q-.55)/.4),s=En((175-e)/70+(1-n.q)*.35,0,1-i),r=1-i-s;en("mosambi_a",t*i),en("mosambi_b",t*r),en("mosambi_c",t*s),n.yearKg+=t,O.stats.mosKg+=t;let a={fruits:n.fruits,kg:t,a:t*i,b:t*r,c:t*s};return n.fruits=0,n.fw=0,n.stage=uf,n.sd=0,n.rest=0,n.dsf=0,a}var lM=150,cM=7,hM=20,uM=14,wf=n=>Z0(Rs,n.age,"black"),Tf=n=>En(3+(tl(n)-2.5)*3.8,2.5,24),dM=n=>n>1.1?.9:n>=.55?1:n/.55,su=n=>n.nbw*(.6+.4*n.health/100);function fM(n,e,t){for(let i of O.palms)i.moisture=J0(i.moisture,wf(i),j0(Rs,i.age),Rs.kc,e,n,t,"black")}function ru(n,e){n.moisture=Math.min(1.3,n.moisture+e/wf(n)),n.wToday+=e}function pM(){let n=O.weather,e=Fe(),t=Dr(gn()),i=os(e).doy===0,s=0,r=0;for(let a of O.palms){a.age++;let o=dM(a.moisture),c=vf(a.n,a.p,a.k,a.mi);if(a.s90+=(1-o-a.s90)/90,--a.toInf<=0){a.toInf=uM+be.int(-2,3);let d=.5*(1-.5*a.s90)*(.7+.3*a.health/100);be.chance(d)&&a.bunches.push(0)}for(let d=a.bunches.length-1;d>=0;d--){if(a.bunches[d]++,a.bunches[d]<60&&o<.4&&be.chance(.012)){a.bunches.splice(d,1),a.lost++;continue}a.bunches[d]>=lM&&(a.bunches.splice(d,1),a.ripe.push(0),r++)}for(let d=a.ripe.length-1;d>=0;d--)a.ripe[d]++,a.ripe[d]>hM&&(a.ripe.splice(d,1),a.lost++,s++);a.nbw=Xh(a.nbw,Tf(a.age)*(.75+.25*c),.02),a.n=Math.max(0,a.n-Rs.n*(1+a.weeds/150)),a.p=Math.max(0,a.p-Rs.p),a.k=Math.max(0,a.k-Rs.k),a.mi=Math.max(0,a.mi-Rs.mi);let l=t==="Monsoon"?1.2:t==="Post-monsoon"?.7:.3;a.weeds=Math.min(100,a.weeds+l*(a.moisture>.4?1.2:.6));let h=e<a.prot;a.beetle>0?a.beetle=Math.min(100,a.beetle+(h?-3:.5)):!h&&be.chance(t==="Monsoon"?.002:8e-4)&&(a.beetle=be.range(4,12)),a.beetle<0&&(a.beetle=0),n.rain>5&&!h&&be.chance(.0012)&&(a.budRot=Math.max(a.budRot,be.range(5,12))),a.budRot>0&&(a.budRot=Math.max(0,Math.min(100,a.budRot+(h?-2.5:n.rain>0?.7:.15)))),n.storm&&be.chance(.12)&&(a.health-=be.range(2,6));let u=100*(.5+.5*o)*(.6+.4*c)*(1-a.beetle/220)*(1-a.budRot/140)*(1-a.weeds/500);a.health=$0(a.health,u,u>a.health?1:1.8),a.moisture<.15?(a.dry++,a.health-=.8*(1-Rs.drought)*(a.dry>20?2.5:1)*(n.heatwave?2:1)):a.dry=0,a.health=En(a.health,5,100),a.wToday=0,i&&(a.yearKg=0)}s?bt(`${s} oil palm bunches rotted on the palm. Harvest every 10 days to avoid losses.`,3):r>25&&bt(`${r} oil palm bunches ripened today. Time for a harvest round.`,1)}function au(n){if(!n.ripe.length)return null;let e=su(n),t=0,i=0;for(let r of n.ripe)r<=cM?t+=e:i+=e*.9;let s=n.ripe.length;return n.ripe=[],en("ffb",t),en("ffb_low",i),n.yearKg+=t+i,O.stats.ffbKg+=t+i,{bunches:s,kg:t+i}}function mM(n,e,t){let i=Ko(t,e,n.age);return i?Gn(t,i.kg)?(Wh(n,i),`Applied ${i.label} ${Hn[t].name}.`):`Not enough ${Hn[t].name} in store (need ${i.label}). Buy at the fertilizer shop.`:"Not a fertilizer."}function Ef(n,e){let t=O.carry.fert;if(!t.id||t.kg<=0)return"The fertilizer bag is empty \u2013 fill it at the input store.";let i=Ko(t.id,e,n.age);return t.kg+1e-6<i.kg?`Not enough ${Hn[t.id].name} in the bag (need ${i.label}).`:(t.kg-=i.kg,Wh(n,i),`Applied ${i.label} ${Hn[t.id].name} around the basin. Bag: ${t.kg.toFixed(1)} kg left.`)}function Af(n,e){let t=O.carry.spray;return!t.chem||t.L<2?"The knapsack sprayer is empty \u2013 fill it at the input store.":(t.L-=2,e?t.chem==="insecticide"?n.beetle*=.1:n.budRot*=.3:t.chem==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Fe()+25),`Sprayed ${Hn[t.chem].name}. Protected for 25 days. Tank ${t.L.toFixed(0)} L left.`)}function Rf(n,e,t){e?t==="insecticide"?n.beetle*=.1:n.budRot*=.3:t==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Fe()+25)}function gM(n,e,t){return Gn(t,e?t==="insecticide"?.02:.04:t==="insecticide"?.015:.03)?(e?t==="insecticide"?n.beetle*=.1:n.budRot*=.3:t==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Fe()+25),`Sprayed ${Hn[t].name}. Protected for 25 days.`):`No ${Hn[t].name} in store.`}var df=120;function xM(n){return n.stage!=="Growing"&&n.stage!=="Ready"?.25:Xh(.45,1.15,Math.min(1,n.growth*1.8))*(n.growth>.85?.8:1)}function ng(n){let e=n.crop==="paddy"?.85:.5;return n.moisture>1.05&&n.crop!=="paddy"?.75:n.moisture>=e?1:n.moisture/e}var $h=n=>n.reduce((e,t)=>e+(t?1:0),0),Cs=n=>$h(n.soil.map(e=>e>0))/64,Or=n=>$h(n.sown)/64,ig=n=>{let e=$h(n.sown);return e?$h(n.sown.map((t,i)=>t&&n.cut[i]))/e:1},ou=n=>n.seedPerAcre*1/64;function yM(n,e,t){for(let i of O.plots){let s=e*xM(i)*_f(n),r=i.moisture<.3?i.moisture/.3:1;i.moisture-=s*r/df,i.moisture+=t/df,i.moisture>1&&(i.moisture-=(i.moisture-1)*.12),i.moisture=En(i.moisture,0,1.3)}}function sg(n,e){n.moisture=Math.min(1.3,n.moisture+e/(Vt*Vt)/df)}function Cf(n){n.soil.fill(0),n.sown.fill(!1),n.cut.fill(!1)}function _M(){let n=Dr(gn()),e=O.weather;for(let t of O.plots){let i=n==="Monsoon"?1.4:n==="Summer"?.2:.7;if(t.weeds=Math.min(100,t.weeds+i*(t.moisture>.35?1.2:.5)),t.stage==="Fallow"||t.stage==="Harvested")continue;if(t.stage==="Tilled"){t.weeds>60&&(t.stage="Fallow",Cf(t),t.owner!=="nbr"&&bt(`${t.name}: weeds took over the ploughed ground. Till again before sowing.`,2));continue}let s=Lr[t.crop];if(!s)continue;let r=ng(t),a=Js(t.n/(45*s.nNeed));if(t.n=Math.max(0,t.n-.35*s.nNeed*(t.stage==="Growing"?1:.2)),t.owner==="nbr"){t.stage==="Growing"&&(t.growth=Math.min(1,t.growth+1/s.days),t.growth>=1&&(t.stage="Ready",t.ready=0));continue}if(t.pest>0?t.pest=Math.min(100,t.pest+.8):be.chance(n==="Monsoon"?.02:.008)&&(t.pest=be.range(4,10)),t.stage==="Growing"){t.growth=Math.min(1,t.growth+1/s.days);let o=((1-r)*.9+(1-a)*.55+t.weeds/100*.45+t.pest/100*.6)/s.days;e.storm&&t.growth>.6&&(o+=.02),t.yp=Math.max(.05,t.yp-o),t.health=En(100*r*(.5+.5*a)*(1-t.weeds/250)*(1-t.pest/200),0,100),t.growth>=1&&(t.stage="Ready",t.ready=0,bt(`${t.name}: ${s.name} is ready for harvest.`,1))}else t.stage==="Ready"&&(t.ready++,t.ready>20&&(t.yp=Math.max(.05,t.yp-.012)))}}function nl(n,e,t){return n.stage==="Growing"||n.stage==="Ready"?"crop":n.soil[e]>=t?"done":(n.soil[e]=t,n.weeds=Math.max(0,n.weeds*.955-.2),(n.stage==="Fallow"||n.stage==="Harvested")&&(n.stage="Tilled",n.crop="",n.sown.fill(!1),n.cut.fill(!1)),null)}function lu(n,e,t){let i=Lr[t];return i?n.soil[e]<1?"Plough this patch first.":n.sown[e]?"Already sown.":n.stage==="Growing"&&(n.crop!==t||n.growth>.12)?`This plot already has ${Lr[n.crop].name}.`:n.stage==="Ready"?"Crop is ready \u2013 harvest first.":i.months.includes(gn())?null:`${i.name} can't be sown in ${Ir[gn()]} (sow in ${i.months.map(s=>Ir[s]).join(", ")}).`:"Choose a crop."}function cu(n,e,t){n.stage!=="Growing"&&Object.assign(n,{stage:"Growing",crop:t,sown_d:Fe(),growth:0,yp:1,health:100,pest:0,ready:0,weeds:Math.min(n.weeds,15)}),n.sown[e]=!0,n.cut[e]=!1}function il(n,e){if(n.stage!=="Ready"||!n.sown[e]||n.cut[e])return-1;let t=Lr[n.crop];n.cut[e]=!0;let i=t.yieldKg*n.acres*n.yp*(n.soil[e]>=2?1.05:1)/64;return n.owner!=="nbr"&&(en(n.crop,i),O.stats.cropKg+=i),ig(n)>=1&&(n.owner!=="nbr"&&bt(`${n.name}: harvest complete.`,1),n.stage="Harvested",Cf(n),n.growth=0),n.owner==="nbr"?0:i}function Pf(n){n.weeds=Math.max(0,n.weeds*.955-.15)}function If(n,e){n.n=Math.min(100,n.n+e/45*40)}function hu(n){n.pest=Math.max(0,n.pest*.965-.05)}function Qs(n){let e=O.pumps[n],t=Math.floor(qn());return e.broken||!O.power&&!(O.upgrades.solar&&t>=9&&t<16)?!1:e.on?!0:e.auto&&(e.t0<=e.t1?t>=e.t0&&t<e.t1:t>=e.t0||t<e.t1)}var sl=n=>Math.min(Jo[n].cap,Jo[n].yieldLpm[gn()]),uu=Jo;function vM(){for(let n of["palm","mos"]){let e=O.pumps[n];if(!Qs(n)){e.dead=0;continue}let t=sl(n)*60*.9;if(e.today+=t,e.hours+=1,n==="palm"){let i=O.palms.filter(r=>e.valves[r.zone]);if(!i.length){e.dead++,e.dead===1&&bt(`${Jo.palm.name} is running with every valve closed \u2013 the motor is overheating!`,3),e.dead>=3&&(e.broken=!0,e.on=!1,bt("The oil palm pump motor burnt out. Repair it at the pump house (\u20B96,500).",3));continue}let s=t/i.length;for(let r of i)ru(r,s)}else{if(!e.valves[0]){e.dead++,e.dead===1&&bt(`${Jo.mos.name} is running with the valve closed \u2013 the motor is overheating!`,3),e.dead>=3&&(e.broken=!0,e.on=!1,bt("The mosambi pump motor burnt out. Repair it at the pump house (\u20B96,500).",3));continue}let i=t/O.mos.length;for(let s of O.mos)nu(s,i)}e.dead=0}if(ls()){let n=O.plots.filter(e=>e.gate);if(n.length){let e=36e3/n.length;for(let t of n)sg(t,e)}}}function ls(){let n=gn();return n>=6&&n<=10||n<=2?Fe()%2===0:!1}function rl(){let n=gn();return n>=6&&n<=10||n<=2}function Br(n){return O.prices[n]||Hn[n].sell}function bM(n,e){return n.startsWith("mosambi")?[1.05,1.1,1.2,1.3,1.35,1.15,.95,.85,.8,.85,.9,1][e]:n==="tomato"?[.7,.6,.8,1.2,1.6,1.5,1.4,1.1,.9,.8,.7,.7][e]:1}function rg(){let n=gn();for(let e in Hn){let t=Hn[e];t.sell&&(O.pmul[e]=En((O.pmul[e]||1)*(1+be.gauss(0,t.vol))*.97+.03,.6,1.6),O.prices[e]=+(t.sell*bM(e,n)*O.pmul[e]).toFixed(2))}}var Da=()=>Object.values(O.cargo).reduce((n,e)=>n+e,0),du=()=>Object.keys(Hn).filter(n=>Hn[n].sell);function Lf(){let n=Yh-Da(),e=0;for(let t of du()){let i=Math.min(n,mt(t));i<=0||(en(t,-i),O.cargo[t]=(O.cargo[t]||0)+i,n-=i,e+=i)}return e}function Df(){let n=0;for(let[e,t]of Object.entries(O.cargo))en(e,t),n+=t;return O.cargo={},n}function Nf(n){let e=O.cargo[n]||0;return e<=0?null:(en(n,e),delete O.cargo[n],ol(n,e,!0))}function al(n,e,t){let i=Br(n)*e,s=n.startsWith("mosambi"),r=s&&t?i*an.commission:0,a=t?0:e*an.transportPerKg,o=t?0:i*an.farmGate;return{gross:i,comm:r,transport:a,gate:o,net:i-r-a-o}}function ol(n,e,t){if(e=Math.min(e,mt(n)),e<=0)return null;let i=al(n,e,t);en(n,-e);let s=n.startsWith("mosambi")?"Mosambi":n.startsWith("ffb")?"Oil palm":n==="milk"?"Dairy":"Leased land";return pi(i.net,s,`Sold ${e.toFixed(0)} kg ${Hn[n].name}${t?"":" (farm-gate trader)"}`),O.stats.revenue+=i.net,i}function Ff(n,e){let t=Hn[n],i=t.buy*t.pack*e,s=t.cat==="Household"?"Household":(t.cat==="Fuel","General");return ri(i,s,`Bought ${e} \xD7 ${t.pack} ${t.unit} ${t.name}`)?(en(n,t.pack*e),`Bought ${e*t.pack} ${t.unit} ${t.name}.`):`Not enough cash (need \u20B9${Ii(i)}).`}function Ii(n){let e=n<0;n=Math.round(Math.abs(n));let t=String(n);if(t.length<=3)return(e?"-":"")+t;let i=t.slice(-3),s=t.slice(0,-3);return s=s.replace(/\B(?=(\d{2})+(?!\d))/g,","),(e?"-":"")+s+","+i}var Li={ffb:{name:"Harvest oil palm FFB",perWorker:70},mos_harvest:{name:"Harvest mosambi",perWorker:8},weed_mos:{name:"Weed mosambi basins",perWorker:35},weed_palm:{name:"Weed oil palm circles",perWorker:30},fert_mos:{name:"Fertilize mosambi (urea+MOP)",perWorker:60},fert_palm:{name:"Fertilize oil palm (urea+MOP)",perWorker:50},spray_mos:{name:"Spray mosambi (insecticide)",perWorker:60}};function fu(n,e,t){O.contracts.push({job:n,workers:e,days:t,done:0}),bt(`Hired ${e} workers for ${t} day(s): ${Li[n].name}. They come at 8 AM.`,0)}function MM(){if(!O.contracts.length)return;let n=[];for(let e of O.contracts){let t=e.workers*an.wage;pi(-t,e.job.includes("mos")?"Mosambi":"Oil palm",`Wages: ${e.workers} \xD7 ${Li[e.job].name}`);let i=e.workers*Li[e.job].perWorker,s=0,r=0,a="";if(e.job==="ffb"){for(let o of O.palms){if(i<=0)break;if(o.ripe.length){let c=au(o);r+=c.kg,s++,i--}}a=`${s} palms harvested, ${r.toFixed(0)} kg FFB to the store`}else if(e.job==="mos_harvest"){for(let o of O.mos){if(i<=0)break;if(Ks(o)){let c=iu(o);r+=c.kg,s++,i--}}a=`${s} trees picked, ${r.toFixed(0)} kg fruit graded`}else if(e.job==="weed_mos"||e.job==="weed_palm"){let o=(e.job==="weed_mos"?O.mos:O.palms).slice().sort((c,l)=>l.weeds-c.weeds);for(let c of o){if(i<=0||c.weeds<5)break;c.weeds=0,s++,i--}a=`${s} basins weeded`}else if(e.job==="fert_mos"||e.job==="fert_palm"){let o=e.job==="fert_palm",c=(o?O.palms:O.mos).slice().sort((l,h)=>l.n+l.k-h.n-h.k);for(let l of c){if(i<=0)break;let h=Ko("urea",o,l.age),u=Ko("mop",o,l.age);if(mt("urea")<h.kg||mt("mop")<u.kg){a="ran out of urea/MOP \u2013 ";break}Gn("urea",h.kg),Gn("mop",u.kg),Wh(l,h),Wh(l,u),s++,i--}a+=`${s} trees fertilized`}else if(e.job==="spray_mos"){let o=O.mos.slice().sort((c,l)=>l.psylla-c.psylla);for(let c of o){if(i<=0)break;if(!Gn("insecticide",.015)){a="ran out of insecticide \u2013 ";break}c.psylla*=.1,c.prot=Fe()+25,s++,i--}a+=`${s} trees sprayed`}bt(`Workers (${Li[e.job].name}): ${a}. Wages \u20B9${Ii(t)}.`,0),e.days--,e.done++,e.days>0&&n.push(e)}O.contracts=n}function SM(){let n=gn();if(O.drought>0&&O.drought--,(n===2||n===3)&&be.chance(.004)&&(O.drought=30,bt("Weather office: a dry spell is expected for the next month. Borewell yields will fall.",2)),be.chance(.02)&&(O.powerCut=be.int(3,9),bt(`Transformer trip \u2013 no power for about ${O.powerCut} hours. Pumps cannot run.`,2)),!O.pumps.palm.broken&&be.chance(.002)&&(O.pumps.palm.broken=!0,bt("The oil palm borewell pump has failed. Repair it at the pump house (\u20B96,500).",3)),be.chance(.003)){let t=be.chance(.5)?"mosambi_a":"tomato";O.pmul[t]=(O.pmul[t]||1)*1.3,bt(`Market news: ${Hn[t].name} prices jump after short arrivals.`,1)}let e=os(Fe());if(e.d===15&&(e.m===5||e.m===11)&&(pi(78e3,"General",`Rythu Bharosa ${e.m===5?"Vanakalam":"Yasangi"} support (13 acres)`),bt(`Rythu Bharosa: \u20B9${Ii(78e3)} investment support credited by the Telangana government.`,1)),wM(),EM(),e.d===1){let t=O.loan*an.loanRate/12;if(O.loan>0&&(O.loan+=t,bt(`Bank: \u20B9${Ii(t)} interest added to your KCC loan.`,0)),e.m===0||e.m===6){let i=an.leaseRentPerAcre*6/2;pi(-i,"Leased land","Half-yearly lease rent (6 acres)"),bt(`Paid \u20B9${Ii(i)} half-yearly rent for the leased land.`,1)}}}function wM(){let n={milk:.5,mosambi_a:.992,mosambi_b:.992,mosambi_c:.99,tomato:.96,ffb_low:.97},e=0;for(let t of[O.inv,O.cargo]){for(let[i,s]of Object.entries(n))t[i]&&(t[i]*=s);if(t.ffb>1){let i=t.ffb*.35;t.ffb-=i,t.ffb_low=(t.ffb_low||0)+i,e+=i}}e>20&&bt(`${e.toFixed(0)} kg of stored FFB went over-ripe overnight. Oil palm bunches must reach the collection centre within a day.`,2)}var TM=["N1","N2"];function EM(){if(O.jobs=O.jobs.filter(n=>Fe()>n.due?(bt(`Job expired: ${n.title}. ${n.taken?"The farmer is disappointed.":""}`,n.taken?2:0),!1):!0),O.jobs.length<2&&be.chance(.25)){let n=O.plots.filter(r=>r.owner==="nbr"&&!O.jobs.some(a=>a.plot===r.id));if(!n.length)return;let e=n[be.int(0,n.length)],t=be.chance(.45),i=["Ramulu","Yadaiah","Lakshmi","Venkatesh","Saroja","Mallesh"][be.int(0,6)];Cf(e),t?(Object.assign(e,{stage:"Ready",crop:"paddy",growth:1,yp:1,ready:0,weeds:15}),e.soil.fill(1),e.sown.fill(!0)):Object.assign(e,{stage:"Fallow",crop:"",growth:0,weeds:55});let s=Math.round((t?3800:2600)*be.range(.9,1.25)/50)*50;O.jobs.push({id:`J${O.stats.days}`,plot:e.id,type:t?"harvest":"plough",who:i,reward:s,due:Fe()+be.int(3,7),taken:!1,title:`${t?"Harvest paddy":"Plough"} ${i}'s field ${e.id}`}),bt(`Panchayat board: new job \u2013 ${O.jobs[O.jobs.length-1].title} for \u20B9${Ii(s)}.`,0)}}function pu(){for(let n of O.jobs.slice()){if(!n.taken)continue;let e=O.plots.find(i=>i.id===n.plot);if(n.type==="plough"?Cs(e)>=.9:e.stage==="Harvested")return pi(n.reward,"General",`Contract job: ${n.title}`),bt(`${n.who} paid you \u20B9${Ii(n.reward)} for "${n.title}". Thank you!`,1),O.jobs=O.jobs.filter(i=>i!==n),O.stats.jobs=(O.stats.jobs||0)+1,n.type==="plough"&&(Object.assign(e,{stage:"Growing",crop:"maize",growth:.02,yp:1}),e.sown.fill(!0)),n}return null}function Uf(n){O.loan+=n,pi(n,"General","KCC loan drawn")}function Of(n){return n=Math.min(n,O.loan,O.cash),n<=0?0:(O.loan-=n,O.cash-=n,O.ledger.unshift({d:Fe(),a:-Math.round(n),e:"General",desc:"Loan repayment"}),Fr.money(-n),n)}function Yn(n){for(;n>0;){let e=60-O.min%60,t=Math.min(n,e);O.min+=t,n-=t,O.min%60===0&&AM()}}function AM(){let n=Math.floor(O.min%1440/60);n===0&&RM(),O.powerCut>0?(O.powerCut--,O.power=O.powerCut===0,O.power&&bt("Power is back.",0)):O.power=!0;let e=jh(),t=Zh(n);vM(),aM(n,e,t),fM(n,e,t),yM(n,e,t),n===17&&MM(),O.player.food=Math.max(0,O.player.food-2.2),O.player.food<1&&(O.player.energy=Math.max(0,O.player.energy-3))}function RM(){for(let n of["palm","mos"])O.pumps[n].today=0;O.weather=bf(Fe()),O.weather.storm?bt("Thunderstorm with strong winds today. Expect fruit drop and frond damage.",2):O.weather.heatwave?bt(`Heatwave: ${O.weather.tMax.toFixed(0)}\xB0C. Irrigate trees well.`,2):O.weather.rain>30&&bt(`Heavy rain expected (${O.weather.rain.toFixed(0)} mm). Close valves to avoid waterlogging.`,1),oM(),pM(),_M(),rg(),SM(),O.stats.days++}function Zo(n,e,t,i,s){return{id:n,name:e,owner:s,x:t,z:i,acres:1,stage:"Fallow",soil:new Array(64).fill(0),sown:new Array(64).fill(!1),cut:new Array(64).fill(!1),crop:"",sown_d:-1,growth:0,health:100,moisture:.35,n:45,weeds:40,pest:0,yp:1,ready:0,gate:!1}}function Bf(n){if(n.v>=2)return n;for(let e of n.plots){let t=e.sown;e.soil||(e.soil=(e.tilled||new Array(64).fill(!1)).map(i=>i?2:0),e.sown=new Array(64).fill(e.stage==="Growing"||e.stage==="Ready"),e.cut=new Array(64).fill(!1),e.sown[0]&&e.soil.fill(Math.max(1,e.soil[0])),delete e.tilled),e.owner=e.owner||"me",e.sown_d=typeof t=="number"?t:e.sown_d}return n.plots.some(e=>e.id==="N1")||n.plots.push(Zo("N1","Neighbour field N1",-215,-48,"nbr"),Zo("N2","Neighbour field N2",-149.4,-48,"nbr")),Object.assign(n,{cargo:n.cargo||{},jobs:n.jobs||[],rentals:n.rentals||{},upgrades:n.upgrades||{}}),n.tools=n.tools||{hands:1,hoe:1,sickle:1,can:1,pole:1,bag:1,seedbag:1},n.carry=n.carry||{water:0,fert:{id:null,kg:0},seed:{crop:null,kg:0},spray:{chem:null,L:0}},n.custom=n.custom||{shirt:n.player.outfit||0,lower:0,towel:1,tractor:0,walls:0,sign:n.name},n.tractor.hopper=n.tractor.hopper||{crop:null,kg:0},n.tractor.boom=n.tractor.boom||{chem:null,L:0},n.v=2,n}function kf(n,e=Date.now()&2147483647){O={v:2,name:n,min:Y0(2026,0,5)*1440+360,rng:{s:X0(e)},cash:25e4,loan:3e5,inv:{urea:90,dap:50,mop:50,micro:5,insecticide:2,fungicide:1,diesel:40,groceries:14},prices:{},pmul:{},journal:[],ledger:[],monthly:{},byEnt:{},contracts:[],machines:{},drought:0,power:!0,powerCut:0,pumps:{palm:{on:!1,auto:!0,t0:6,t1:12,valves:[!0,!0],today:0,hours:0,dead:0,broken:!1},mos:{on:!1,auto:!0,t0:6,t1:8,valves:[!0],today:0,hours:0,dead:0,broken:!1}},player:{x:6,z:4,ry:Math.PI,energy:100,food:80,outfit:0},cargo:{},jobs:[],rentals:{},upgrades:{},tools:{hands:1,hoe:1,sickle:1,can:1,pole:1,bag:1,seedbag:1},carry:{water:0,fert:{id:null,kg:0},seed:{crop:null,kg:0},spray:{chem:null,L:0}},custom:{shirt:0,lower:0,towel:1,tractor:0,walls:0,sign:n},tractor:{x:21,z:-5,ry:0,fuel:30,hitch:null,lowered:!1,hopper:{crop:null,kg:0},boom:{chem:null,L:0}},stats:{mosKg:0,ffbKg:0,cropKg:0,revenue:0,days:0},mos:[],palms:[],plots:[]},O.weather=bf(Fe());let t=4*365;for(let i=0;i<15;i++)for(let s=0;s<20;s++){let r=t+be.int(-40,40),a=En(be.gauss(82,7),55,98),o={id:`MOS-${String.fromCharCode(65+i)}${String(s+1).padStart(2,"0")}`,x:48+s*6+be.range(-.25,.25),z:-42+i*6+be.range(-.25,.25),age:r,health:a,moisture:be.range(.45,.7),n:be.range(40,60),p:be.range(40,60),k:be.range(40,60),mi:be.range(35,55),weeds:be.range(10,35),stage:La,sd:0,dsf:be.int(185,222),rest:0,fi:be.range(.6,.95),q:be.range(.75,.95),fruits:0,fw:0,bahar:"Mrig 2025",psylla:be.chance(.08)?be.range(3,12):0,canker:0,gum:0,wet:0,dry:0,prot:0,wToday:0,yearKg:0};o.fruits=Math.floor(Qh(r)*o.fi*be.range(.55,.8)*a/100),o.fw=el(o.dsf)*be.range(.85,1),o.dsf>=Qo?(o.stage=Zs,o.sd=o.dsf-Qo):o.sd=o.dsf-K0-Q0,O.mos.push(o)}for(let i=0;i<23;i++)for(let s=0;s<25;s++){if(i===0&&s>=20)continue;let r={id:`OP-${String(i+1).padStart(2,"0")}-${String(s+1).padStart(2,"0")}`,x:-10+s*9+(i%2?4.5:0),z:60+i*7.8,zone:s<12?0:1,age:3*365+be.int(-30,30),health:En(be.gauss(84,6),60,98),moisture:be.range(.5,.8),n:be.range(40,60),p:be.range(40,60),k:be.range(40,60),mi:be.range(35,55),weeds:be.range(10,40),bunches:[],ripe:[],toInf:be.int(1,14),s90:0,nbw:0,beetle:0,budRot:0,dry:0,prot:0,lost:0,wToday:0,yearKg:0};r.nbw=Tf(r.age);let a=be.int(3,7);for(let o=0;o<a;o++)r.bunches.push(be.int(5,148));be.chance(.25)&&r.ripe.push(be.int(0,5)),O.palms.push(r)}for(let i=0;i<6;i++){let s=i%3,r=Math.floor(i/3);O.plots.push(Zo(`L${i+1}`,`Leased plot L${i+1}`,-215+s*(Vt+2),-200+r*(Vt+2),"me"))}return O.plots.push(Zo("N1","Neighbour field N1",-215,-48,"nbr"),Zo("N2","Neighbour field N2",-149.4,-48,"nbr")),O.plots[6].stage="Growing",O.plots[6].crop="maize",O.plots[6].growth=.3,O.plots[6].soil.fill(1),O.plots[6].sown.fill(!0),rg(),bt(`Welcome to ${n}! 10 acres oil palm, 3 acres mosambi and 6 acres leased canal land. KCC loan \u20B93,00,000.`,1),bt("Tip: the mosambi trees carry Mrig-bahar fruit that will mature this month. Harvest it and sell at the village fruit centre.",0),O}function er(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Ct;c.morphTargetsRelative=o;let l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=ag(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let p=ag(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function ag(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new wn(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let b=h.getComponent(d,p);o.setComponent(d+u,p,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var og={},jn=n=>og[n]||(og[n]=new Lt({color:n}));function Gf(n,e,t,i,s,r,a,o){let c=new pe(new wt(n,e,t),typeof i=="number"?jn(i):i);return c.position.set(s,r,a),c.castShadow=!0,o.add(c),c}function tr(n,e,t,i,s,r=8){let a=new pe(new ft(n,e,t,r),jn(i));return a.castShadow=!0,s.add(a),a}var hl=[16119285,2001125,4431943,16635957,9315498,15022389,16748288,35195],Na=[["Dhoti",16447210],["Lungi (check)",3043248],["Trousers",4078134],["Lungi (green)",3836490]],cl=[["None",0],["White towel",16777215],["Red towel",12986408],["Green turban",3046706],["Saffron turban",16748288]],CM=[10251077,9067066,11566422,7227952];function nr(n={}){var I,F,B,X,L;let e=new Xe,t=new Xe;e.add(t);let i=jn((I=n.skin)!=null?I:CM[0]),s=jn(n.age==="old"?11578534:1315088),r=jn(1709072),a=new Lt({color:(F=n.shirt)!=null?F:hl[0]}),o=new Lt({color:(B=n.lower)!=null?B:Na[0][1]}),c=new Lt({color:n.towel||16777215}),l=!!n.sari,h=(X=n.build)!=null?X:1,u=(z,V,W,ie,Y,te=t)=>{let ne=new pe(z,V);return ne.position.set(W,ie,Y),ne.castShadow=!0,te.add(ne),ne},d=u(new ft(.25*h,.21*h,.56,10),a,0,1.27,0);if(d.scale.z=.62,u(new yt(.25*h,10,6,0,Math.PI*2,0,Math.PI/2),a,0,1.53,0).scale.set(1,.32,.62),!l){u(new ni(.085,.025,4,10,Math.PI*1.4),a,0,1.58,.03).rotation.set(Math.PI/2,0,Math.PI*.8);for(let V=0;V<4;V++)u(new yt(.012,4,3),jn(15658734),0,1.48-V*.12,.165*h);u(new wt(.11,.1,.012),a,-.11,1.42,.158*h)}let f=u(new ft(.06,.07,.1,8),i,0,1.6,0),p=new Xe;p.position.set(0,1.76,0),t.add(p),u(new yt(.135,14,12),i,0,0,0,p).scale.set(.92,1.1,1),u(new yt(.095,10,8),i,0,-.07,.03,p).scale.set(1,.9,1);for(let z of[-1,1])u(new yt(.03,6,5),i,z*.125,-.005,0,p).scale.set(.5,1,.8);u(new ti(.022,.06,5),i,0,-.02,.135,p).rotation.x=Math.PI/2.2;for(let z of[-1,1]){u(new yt(.02,6,5),jn(16052714),z*.045,.025,.118,p).scale.set(1.2,.8,.6),u(new yt(.011,5,4),r,z*.045,.025,.128,p);let V=u(new wt(.05,.011,.012),s,z*.047,.058,.122,p);V.rotation.z=-z*.15}u(new wt(.055,.01,.01),jn(7158570),0,-.07,.122,p),u(new yt(.142,14,10,0,Math.PI*2,0,Math.PI*(l?.62:.5)),s,0,.012,-.008,p).scale.set(.95,1.1,1.04);let g=null;if(l){let z=u(new ft(.03,.015,.55,6),s,0,-.3,-.13,p);z.rotation.x=.12;for(let V=0;V<5;V++)u(new yt(.03,6,4),jn(V%2?16777215:16757504),Math.sin(V)*.05,.03-V*.012,-.135,p);u(new yt(.011,6,4),jn(12986408),0,.068,.128,p)}else g=u(new wt(.08,.022,.02),s,0,-.045,.128,p),n.age==="old"&&u(new yt(.06,8,6),s,0,-.1,.07,p).scale.set(1.3,.8,.7);let x=u(new ni(.13,.055,6,16),c,0,.08,0,p);x.rotation.x=Math.PI/2,x.scale.set(1,1.1,1);let S=new Xe;t.add(S),u(new wt(.15,.04,.36),c,-.15,1.565,0,S),u(new wt(.13,.32,.03),c,-.16,1.39,.16,S),u(new wt(.13,.36,.03),c,-.16,1.37,-.16,S);let v=(z,V)=>{let W=new Xe;return W.position.set(z,V,0),t.add(W),W},A=[-1,1].map(z=>{let V=v(z*.1,.97);return u(new ft(.085,.065,.48,8),o,0,-.24,0,V),u(new ft(.06,.045,.44,8),n.lowerIdx===2?o:i,0,-.68,0,V).userData.shin=!0,u(new wt(.1,.035,.24),jn(5125166),0,-.92,.05,V),u(new wt(.08,.04,.18),i,0,-.885,.05,V),V}),E=[-1,1].map(z=>{let V=v(z*.3*h,1.5);if(u(new ft(.068,.062,.26,8),l?i:a,0,-.12,0,V),u(new ft(.048,.04,.3,8),i,0,-.4,0,V),u(new yt(.048,8,6),i,0,-.58,.01,V).scale.set(.8,1.1,.6),l)for(let W=0;W<3;W++)u(new ni(.045,.008,4,10),jn([12986408,3046706,16761095][W]),0,-.5+W*.02,0,V).rotation.x=Math.PI/2;return V}),y=u(new ft(.22,l?.3:.26,.78,12,1,!0),o,0,.6,0);if(y.material.side=Ot,l){d.material=o;let z=u(new ft(.235,.215,.2,10),jn((L=n.blouse)!=null?L:16761095),0,1.45,0);z.scale.z=.64;let V=u(new wt(.2,.75,.03),o,.02,1.25,.16);V.rotation.z=.55;let W=u(new wt(.22,.9,.03),o,-.12,1.15,-.16);W.rotation.z=-.2,u(new ni(.235,.02,4,20),jn(13934615),0,.22,0).rotation.x=Math.PI/2}let T=new Xe;T.position.set(0,-.58,.05),E[1].add(T);let N=new Xe;return N.position.set(0,1.25,-.2),t.add(N),e.userData={skinM:i,body:t,head:p,legs:A,arms:E,hand:T,back:N,shirtM:a,lowerM:o,towelM:c,turban:x,shoulder:S,skirt:y,sari:l,mous:g,tool:null,phase:Math.random()*6},ul(e,n),e}function ul(n,e){let t=n.userData;e.shirt!=null&&t.shirtM.color.set(e.shirt),e.lower!=null&&t.lowerM.color.set(e.lower);let i=e.towelIdx;if(i!=null?(t.turban.visible=i>=3,t.shoulder.visible=i===1||i===2,cl[i][1]&&t.towelM.color.set(cl[i][1])):e.towel!=null&&(t.turban.visible=!!e.towel&&!e.sari,e.towel&&t.towelM.color.set(e.towel),t.shoulder.visible=!!e.towel&&!e.sari&&!t.turban.visible),e.lowerIdx!=null){t.skirt.visible=e.lowerIdx!==2,t.skirt.scale.y=e.lowerIdx===0?1:.85,t.skirt.position.y=e.lowerIdx===0?.6:.66;for(let s of t.legs)s.traverse(r=>{r.userData.shin&&(r.material=e.lowerIdx===2?t.lowerM:t.skinM)})}}function PM(n){let e=new Xe;if(n==="hoe"){let t=tr(.025,.025,1.2,9268811,e);t.position.y=-.1,Gf(.24,.03,.2,5593952,0,-.68,.08,e)}else if(n==="sickle"){tr(.025,.025,.22,7162931,e).position.y=-.05;let t=new pe(new ni(.13,.015,4,12,Math.PI*1.2),jn(11581632));t.position.set(0,-.25,.1),t.rotation.y=Math.PI/2,e.add(t)}else if(n==="can"){tr(.13,.15,.3,3046810,e,10).position.set(0,-.15,.05);let i=tr(.015,.02,.35,3046810,e,6);i.position.set(0,-.08,.28),i.rotation.x=Math.PI/3}else if(n==="pole"){let t=tr(.025,.03,4.2,13218698,e,6);t.position.y=1.6;let i=Gf(.03,.28,.14,11581632,0,3.72,.06,e);i.rotation.x=.6}else if(n==="bag"||n==="seedbag"){let t=Gf(.3,.38,.18,n==="bag"?15790312:13214570,0,-.2,.1,e)}else if(n==="sprayer"){let t=tr(.012,.012,.8,3355443,e,5);t.rotation.x=Math.PI/2.4,t.position.set(0,-.1,.35)}else n==="basket"&&tr(.22,.15,.2,11569232,e,10).position.set(0,-.2,.15);return e}function mi(n,e){let t=n.userData;if(t.toolId!==e&&(t.toolId=e,t.hand.clear(),t.back.clear(),!(!e||e==="hands")&&(t.hand.add(PM(e)),e==="sprayer"))){let i=tr(.17,.17,.5,13840175,t.back,10);i.position.y=.05}}function Di(n,e,t,i=1){let s=n.userData,[r,a]=s.legs,[o,c]=s.arms;if(s.body.rotation.set(0,0,0),s.body.position.y=0,s.head&&(s.head.rotation.y=e==="idle"?Math.sin(t*.4+s.phase)*.35:0),e==="walk"||e==="run"){let u=(e==="run"?11:7)*i,d=Math.sin(t*u+s.phase)*(e==="run"?.8:.55);r.rotation.x=d,a.rotation.x=-d,o.rotation.x=-d*.8,c.rotation.x=s.toolId&&s.toolId!=="hands"?-.3:d*.8,s.body.position.y=Math.abs(Math.sin(t*u+s.phase))*.05;return}for(let u of[r,a,o,c])u.rotation.x*=.8,u.rotation.z*=.8;if(e==="idle"){c.rotation.x=s.toolId&&s.toolId!=="hands"?-.3:0;return}let l=Math.sin(t*6+s.phase),h=Math.cos(t*6+s.phase);switch(e){case"hoe":s.body.rotation.x=.35+l*.12,c.rotation.x=o.rotation.x=-1.6+l*1.2,r.rotation.x=.3,a.rotation.x=-.2;break;case"sickle":s.body.rotation.x=.85,r.rotation.x=.9,a.rotation.x=.9,s.body.position.y=-.3,c.rotation.x=-1.2,c.rotation.z=l*.8,o.rotation.x=-1.1;break;case"can":c.rotation.x=-.9,c.rotation.z=-.3+l*.1,s.body.rotation.x=.2;break;case"pole":c.rotation.x=-2.8+l*.15,o.rotation.x=-2.6+l*.15,s.body.rotation.x=-.15+h*.05;break;case"bag":case"seedbag":c.rotation.x=-.6+l*.6,c.rotation.z=-.4+h*.5,o.rotation.x=-.4;break;case"sprayer":c.rotation.x=-.9,c.rotation.z=l*.6,o.rotation.x=-.5+l*.3;break;case"pick":c.rotation.x=-2.2+l*.4,o.rotation.x=-2+h*.4;break;default:c.rotation.x=-1.2+l*.4,o.rotation.x=-1.2-l*.4,s.body.rotation.x=.4;break}}var _={anchors:{},roofs:[]},lg={},re=(n,e)=>e?new Lt({color:n,...e}):lg[n]||(lg[n]=new Lt({color:n})),Ni=1;function gt(n,e=_.scene,t=!0,i=!0){return Ni&&t&&(n.castShadow=!0),Ni&&i&&(n.receiveShadow=!0),e.add(n),n}var q=(n,e,t,i,s,r,a,o)=>{let c=new pe(new wt(n,e,t),typeof i=="number"?re(i):i);return c.position.set(s,r,a),gt(c,o)};function Dt(n,e,t,i,s,r,a,o=10,c){let l=new pe(new ft(n,e,t,o),typeof i=="number"?re(i):i);return l.position.set(s,r,a),gt(l,c)}function Zn(n,e,t,i,s,r=.02,a){let o=new pe(new Ri(n,e),typeof t=="number"?re(t):t);return o.rotation.x=-Math.PI/2,o.position.set(i,r,s),gt(o,a,!1,!0)}function pl(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var at=pl(1234);function on(n,e,t,i=1,s=!1){let r=document.createElement("canvas");r.width=n,r.height=e;let a=r.getContext("2d");t(a,n,e);let o=new Sr(r);return o.colorSpace=Sn,o.wrapS=o.wrapT=ha,o.repeat.set(i,i),o.anisotropy=4,s&&(o.premultiplyAlpha=!1),o}function Ps(n,e,t,i,s,r,a){n.fillStyle=i,n.fillRect(0,0,e,t);for(let o=0;o<r;o++){n.fillStyle=s[Math.floor(Math.random()*s.length)];let c=Math.random()*a+.5;n.globalAlpha=.25+Math.random()*.5,n.beginPath(),n.ellipse(Math.random()*e,Math.random()*t,c,c*(.4+Math.random()),Math.random()*3,0,7),n.fill()}n.globalAlpha=1}var Oe={};function IM(){Oe.ground=on(512,512,(t,i,s)=>{Ps(t,i,s,"#9b8a56",["#8a7a45","#a89660","#7d7a40","#b3a070","#6f7a3a","#8b6d45"],9e3,6)},140),Oe.black=on(256,256,(t,i,s)=>Ps(t,i,s,"#4a4036",["#3a322a","#55493c","#5d5a3a","#433a30"],5e3,4),40),Oe.red=on(256,256,(t,i,s)=>Ps(t,i,s,"#9a4f30",["#8a4026","#a85b38","#b06a45","#7a3c22","#8a7a45"],5e3,4),30),Oe.road=on(256,256,(t,i,s)=>Ps(t,i,s,"#58534d",["#4a4642","#64605a","#3e3a36"],4e3,2),1),Oe.murram=on(128,128,(t,i,s)=>Ps(t,i,s,"#a8764a",["#b8875a","#94643c","#c49a6c"],1500,3),1),Oe.furrow=on(128,128,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=8)t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(0,r,i,3),t.fillStyle="rgba(255,255,255,0.15)",t.fillRect(0,r+4,i,2);for(let r=0;r<700;r++)t.fillStyle=`rgba(0,0,0,${Math.random()*.2})`,t.fillRect(Math.random()*i,Math.random()*s,2,2)},1),Oe.grassTile=on(128,128,(t,i,s)=>{Ps(t,i,s,"#ffffff",["#c8d8a0","#e8e0b0","#b0c890","#f0ecd0"],900,3)},1),Oe.tyre=on(64,128,(t,i,s)=>{t.fillStyle="#1e1e1e",t.fillRect(0,0,i,s),t.fillStyle="#3a3a3a";for(let r=0;r<16;r++)t.save(),t.translate(i/2,r*8+4),t.rotate(r%2?.5:-.5),t.fillRect(-26,-2,26,4),t.restore()}),Oe.calendar=on(128,180,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s),t.fillStyle="#c62828",t.fillRect(0,0,i,56),t.fillStyle="#ffeb3b",t.beginPath(),t.arc(i/2,28,18,0,7),t.fill(),t.fillStyle="#333";for(let r=0;r<5;r++)for(let a=0;a<7;a++)t.fillRect(8+a*16.5,70+r*21,11,11);t.fillStyle="#c62828",t.fillRect(8,70,11,95)}),Oe.floor=on(256,256,(t,i,s)=>{let a=i/4;for(let o=0;o<4;o++)for(let c=0;c<4;c++){let l=(o+c)%2;Ps(t,0,0,l?"#b5563a":"#d9c7a4",[],0,0),t.fillStyle=l?"#b5563a":"#dccbaa",t.fillRect(o*a,c*a,a,a);for(let h=0;h<120;h++)t.fillStyle=l?"rgba(90,30,20,.18)":"rgba(120,100,70,.15)",t.fillRect(o*a+Math.random()*a,c*a+Math.random()*a,2,2)}t.strokeStyle="#7d6a55",t.lineWidth=2;for(let o=0;o<=4;o++)t.beginPath(),t.moveTo(o*a,0),t.lineTo(o*a,s),t.moveTo(0,o*a),t.lineTo(i,o*a),t.stroke()},6),Oe.plaster=on(128,128,(t,i,s)=>Ps(t,i,s,"#ffffff",["#f0ece4","#e4ddd2","#faf8f2"],600,5),1),Oe.tiles=on(128,128,(t,i,s)=>{t.fillStyle="#b5482c",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=16){t.fillStyle="#8a3220",t.fillRect(0,r+13,i,3);for(let a=r/16%2?0:8;a<i;a+=16)t.fillStyle="rgba(0,0,0,.25)",t.fillRect(a,r,2,13),t.fillStyle="rgba(255,190,150,.15)",t.fillRect(a+3,r+2,9,4)}},1),Oe.water=on(128,128,(t,i,s)=>{t.fillStyle="#3c7aa0",t.fillRect(0,0,i,s);for(let r=0;r<160;r++){t.strokeStyle=`rgba(200,230,255,${.1+Math.random()*.2})`,t.beginPath();let a=Math.random()*i,o=Math.random()*s;t.moveTo(a,o),t.quadraticCurveTo(a+6,o-2,a+12,o),t.stroke()}},1),Oe.leaf=on(128,128,(t,i,s)=>Ps(t,i,s,"#ffffff",["#c6dcb0","#8fb070","#a8c890","#dfe8c8","#7a9a60"],2500,4),2),Oe.trunk=on(64,128,(t,i,s)=>{t.fillStyle="#6b5a45",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=14)for(let a=r/14%2?0:8;a<i;a+=16)t.fillStyle="#4a3c2e",t.beginPath(),t.moveTo(a,r),t.lineTo(a+8,r+12),t.lineTo(a+16,r),t.fill(),t.fillStyle="#857058",t.fillRect(a+4,r+2,8,3)},1),Oe.frond=on(128,512,(t,i,s)=>{t.clearRect(0,0,i,s),t.strokeStyle="#d8e4b0",t.lineWidth=3,t.beginPath(),t.moveTo(i/2,0),t.lineTo(i/2,s),t.stroke();for(let r=10;r<s-6;r+=7)for(let a of[-1,1]){let o=(i/2-4)*(.55+.45*Math.sin(r/s*Math.PI));t.strokeStyle=`hsl(${88+Math.random()*16},${40+Math.random()*15}%,${62+Math.random()*14}%)`,t.lineWidth=3+Math.random()*1.5,t.beginPath(),t.moveTo(i/2,r),t.quadraticCurveTo(i/2+a*o*.5,r+4,i/2+a*o,r+14+Math.random()*6),t.stroke()}},1,!0),Oe.grassBlade=on(64,64,(t,i,s)=>{t.clearRect(0,0,i,s);for(let r=0;r<16;r++){let a=8+Math.random()*48;t.strokeStyle=`hsl(${55+Math.random()*35},${30+Math.random()*20}%,${55+Math.random()*25}%)`,t.lineWidth=2,t.beginPath(),t.moveTo(a,s),t.quadraticCurveTo(a+(Math.random()-.5)*10,s*.5,a+(Math.random()-.5)*22,4+Math.random()*20),t.stroke()}},1,!0),Oe.rangoli=on(256,256,(t,i,s)=>{t.clearRect(0,0,i,s),t.strokeStyle="#fff",t.fillStyle="#fff",t.lineWidth=4;let r=7,a=i/(r+1);for(let o=1;o<=r;o++)for(let c=1;c<=r;c++)t.beginPath(),t.arc(o*a,c*a,3,0,7),t.fill();for(let o=1;o<r;o++)for(let c=1;c<r;c++)(o+c)%2&&(t.beginPath(),t.ellipse((o+.5)*a,(c+.5)*a,a*.55,a*.3,Math.PI/4*(o%2*2+1),0,7),t.stroke());t.strokeStyle="#e53935",t.beginPath(),t.arc(i/2,s/2,i*.18,0,7),t.stroke(),t.strokeStyle="#fdd835",t.beginPath(),t.arc(i/2,s/2,i*.12,0,7),t.stroke(),t.strokeStyle="#43a047",t.beginPath(),t.arc(i/2,s/2,i*.42,0,7),t.stroke()},1,!0),Oe.cloud=on(128,64,(t,i,s)=>{for(let r=0;r<18;r++){let a=20+Math.random()*88,o=22+Math.random()*22,c=10+Math.random()*16,l=t.createRadialGradient(a,o,0,a,o,c);l.addColorStop(0,"rgba(255,255,255,0.9)"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.fillRect(0,0,i,s)}},1,!0);let n=t=>on(64,128,(i,s,r)=>{i.clearRect(0,0,s,r),t(i,s,r)},1,!0),e=(t,i,s,r,a,o=2)=>{for(let c=0;c<r;c++){let l=6+Math.random()*52;t.strokeStyle=a(),t.lineWidth=o,t.beginPath(),t.moveTo(l,s),t.quadraticCurveTo(l,s*.4,l+(Math.random()-.5)*30,Math.random()*30),t.stroke()}};Oe.paddy=n((t,i,s)=>{e(t,i,s,26,()=>`hsl(${85+Math.random()*20},55%,${55+Math.random()*20}%)`);for(let r=0;r<6;r++){t.fillStyle="#efe2a0";let a=10+Math.random()*44;t.beginPath(),t.ellipse(a,16+Math.random()*14,3,9,.4,0,7),t.fill()}}),Oe.maize=n((t,i,s)=>{for(let r=0;r<3;r++){let a=14+r*18;t.strokeStyle="#b8d890",t.lineWidth=4,t.beginPath(),t.moveTo(a,s),t.lineTo(a,8),t.stroke();for(let o=30;o<s-10;o+=18)for(let c of[-1,1])t.strokeStyle="#c8e0a0",t.lineWidth=3,t.beginPath(),t.moveTo(a,o),t.quadraticCurveTo(a+c*14,o-8,a+c*22,o+10),t.stroke();t.fillStyle="#f0e6a0",t.fillRect(a-2,2,4,10)}}),Oe.groundnut=n((t,i,s)=>{for(let r=0;r<90;r++){t.fillStyle=`hsl(${95+Math.random()*20},45%,${55+Math.random()*20}%)`;let a=4+Math.random()*56,o=60+Math.random()*66;t.beginPath(),t.ellipse(a,o,4,3,Math.random()*3,0,7),t.fill()}for(let r=0;r<6;r++)t.fillStyle="#ffd54f",t.beginPath(),t.arc(8+Math.random()*48,64+Math.random()*40,2.5,0,7),t.fill()}),Oe.cotton=n((t,i,s)=>{t.strokeStyle="#8a7050",t.lineWidth=3,t.beginPath(),t.moveTo(32,s),t.lineTo(32,20),t.stroke();for(let r=0;r<70;r++)t.fillStyle=`hsl(${100+Math.random()*20},40%,${50+Math.random()*18}%)`,t.beginPath(),t.ellipse(8+Math.random()*48,12+Math.random()*100,5,4,Math.random()*3,0,7),t.fill();for(let r=0;r<14;r++)t.fillStyle="#fafafa",t.beginPath(),t.arc(8+Math.random()*48,14+Math.random()*90,4,0,7),t.fill()}),Oe.tomato=n((t,i,s)=>{for(let r=0;r<80;r++)t.fillStyle=`hsl(${100+Math.random()*25},45%,${42+Math.random()*18}%)`,t.beginPath(),t.ellipse(6+Math.random()*52,40+Math.random()*86,5,3,Math.random()*3,0,7),t.fill();for(let r=0;r<10;r++)t.fillStyle="#e53935",t.beginPath(),t.arc(8+Math.random()*48,60+Math.random()*56,4,0,7),t.fill()})}function hs(n,e,t,i,s={}){let r=document.createElement("canvas"),a=r.getContext("2d"),o=44,c=s.te;a.font=`bold ${o}px sans-serif`;let l=a.measureText(n).width;c&&(a.font=`bold ${o*.8}px "Noto Sans Telugu", sans-serif`,l=Math.max(l,a.measureText(c).width)),r.width=Math.ceil(l)+40,r.height=c?o*2+34:o+26,a.fillStyle=s.bg||"rgba(30,22,10,0.8)",a.beginPath(),a.roundRect(0,0,r.width,r.height,14),a.fill(),a.textBaseline="middle",a.textAlign="center",a.fillStyle=s.fg||"#ffe9a8",a.font=`bold ${o}px sans-serif`,a.fillText(n,r.width/2,o/2+14),c&&(a.font=`bold ${o*.8}px "Noto Sans Telugu", sans-serif`,a.fillStyle="#ffffff",a.fillText(c,r.width/2,o*1.5+18));let h=new Sr(r);h.colorSpace=Sn;let u=new xa(new vr({map:h,depthWrite:!1,fog:!0})),d=s.scale||1;return u.scale.set(r.width/r.height*(c?2.6:1.6)*d,(c?2.6:1.6)*d,1),u.position.set(e,t,i),_.scene.add(u),u}function xu(n,e,t,i,s=0,r=4,a="#1565c0"){let o=document.createElement("canvas");o.width=512,o.height=200;let c=o.getContext("2d");c.fillStyle=a,c.fillRect(0,0,512,200),c.strokeStyle="#fff",c.lineWidth=8,c.strokeRect(8,8,496,184),c.fillStyle="#fff",c.textAlign="center",c.textBaseline="middle",c.font="bold 58px sans-serif",c.fillText(n,256,e?70:100,480),e&&(c.font='bold 50px "Noto Sans Telugu", sans-serif',c.fillStyle="#ffeb3b",c.fillText(e,256,145,480));let l=new Sr(o);l.colorSpace=Sn;let h=new Xe,u=new pe(new wt(r,r*.39,.08),[re(7829367),re(7829367),re(7829367),re(7829367),new Lt({map:l}),re(5592405)]);u.position.y=2.2,gt(u,h);for(let d of[-r/2+.2,r/2-.2])Dt(.06,.06,2.2,5592405,d,1.1,-.05,6,h);return h.position.set(t,0,i),h.rotation.y=s,_.scene.add(h),{grp:h,canvas:o,tex:l,board:u}}function cg(n,e){Ni=e;let t=new Gh({canvas:n,antialias:e>0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio,e>1?2:e>0?1.5:1)),t.setSize(window.innerWidth,window.innerHeight,!1),t.outputColorSpace=Sn,Ni&&(t.shadowMap.enabled=!0,t.shadowMap.type=Tr),_.renderer=t;let i=_.scene=new oo;if(i.fog=new ao(13228256,90,e>0?560:340),_.camera=new On(55,window.innerWidth/window.innerHeight,.25,1500),_.hemi=new Ro(14675967,9071168,1.1),i.add(_.hemi),_.sun=new Do(16773590,1.8),i.add(_.sun),i.add(_.sun.target),Ni){_.sun.castShadow=!0;let r=_.sun.shadow;r.mapSize.set(e>1?2048:1024,e>1?2048:1024);let a=e>1?55:40;Object.assign(r.camera,{left:-a,right:a,top:a,bottom:-a,near:10,far:400}),r.bias=-8e-4,r.normalBias=.04}IM(),LM(),Zn(2400,2e3,re(16777215,{map:Oe.ground}),85,-20,0),Zn(245,190,re(16777215,{map:Oe.black}),97,145,.03),Zn(132,100,re(16777215,{map:Oe.red}),105,-.5,.03);let s=re(16777215,{map:Oe.murram});return s.map=Oe.murram.clone(),s.map.repeat.set(8,2),s.map.needsUpdate=!0,Zn(64,15,s,2,-18.5,.04),DM(),NM(),UM(),HM(),BM(),zM(),VM(),WM(),$M(e),YM(),JM(),KM(),QM(),tS(),nS(),XM(e),hs("Oil Palm \u2013 10 acres",95,6,50,{te:"\u0C06\u0C2F\u0C3F\u0C32\u0C4D \u0C2A\u0C3E\u0C2E\u0C4D \u0C24\u0C4B\u0C1F",scale:.9}),hs("Mosambi \u2013 3 acres",105,6,-50,{te:"\u0C2C\u0C24\u0C4D\u0C24\u0C3E\u0C2F\u0C3F \u0C24\u0C4B\u0C1F",scale:.9}),hs("Leased land \u2013 6 acres",-118,6,-61,{te:"\u0C15\u0C4C\u0C32\u0C41 \u0C2D\u0C42\u0C2E\u0C3F",scale:.9}),_}function LM(){let n=new yt(1300,24,12);_.skyMat=new Ci({side:Cn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ge(5214160)},hor:{value:new Ge(13624046)},sunDir:{value:new C(0,1,0)},sunCol:{value:new Ge(16773840)},glow:{value:1}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float glow; varying vec3 vP;
      void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55)); if (vP.y < 0.0) c = hor * 0.92;
        float d = max(dot(normalize(vP), normalize(sunDir)), 0.0); c += sunCol * (pow(d, 900.0) * 2.0 + pow(d, 12.0) * 0.35 * glow);
        gl_FragColor = vec4(c, 1.0); }`}),_.sky=new pe(n,_.skyMat),_.sky.renderOrder=-1,_.scene.add(_.sky);let e=700,t=new Ct,i=new Float32Array(e*3);for(let a=0;a<e;a++){let o=Math.random()*Math.PI*2,c=Math.random()*1.3;i[a*3]=Math.cos(o)*Math.sin(c)*1200,i[a*3+1]=Math.cos(c)*1200,i[a*3+2]=Math.sin(o)*Math.sin(c)*1200}t.setAttribute("position",new wn(i,3)),_.stars=new Mr(t,new zs({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),_.scene.add(_.stars),_.clouds=[];let s=new vr({map:Oe.cloud,transparent:!0,depthWrite:!1,fog:!1,opacity:.85});for(let a=0;a<26;a++){let o=new xa(s.clone()),c=120+at()*160;o.scale.set(c,c*.45,1),o.position.set(-600+at()*1300,180+at()*120,-600+at()*1200),_.scene.add(o),_.clouds.push(o)}_.birds=new Xe;let r=new ei({color:2236962,side:Ot});for(let a=0;a<9;a++){let o=new pe(new Ct().setFromPoints([new C(-.6,.15,0),new C(0,0,.2),new C(.6,.15,0),new C(0,0,-.1)]).setIndex([0,1,3,1,2,3]),r);o.position.set(a%3*2.2-(a>5?1:0),Math.floor(a/3)*.6,-Math.floor(a/3)*1.6),_.birds.add(o)}_.scene.add(_.birds)}function DM(){let n=re(16777215,{map:Oe.road.clone()});n.map.repeat.set(120,1),n.map.needsUpdate=!0,Zn(930,7,n,135,-64,.06);for(let i=-320;i<600;i+=12)Zn(4,.25,15261896,i,-64,.07);Zn(930,1.2,8219216,135,-68.1,.055),Zn(930,1.2,8219216,135,-59.9,.055);let e=(i,s,r,a)=>{let o=re(16777215,{map:Oe.murram.clone()});o.map.repeat.set(Math.max(1,i/6),Math.max(1,s/6)),o.map.needsUpdate=!0,Zn(i,s,o,r,a,.065)};e(5,310,-32,90),e(3,60,-14,-40),e(60,3,18,-14),e(3,52,45,-38),e(130,3,110,-48),e(3,46,172,-26),e(220,3,90,54),e(3,46,0,31),e(4,80,-118,-100),e(200,3,-118,-66);for(let i=0;i<26;i++)q(.25,9,.25,10395294,-320+i*36,4.5,-69),q(1.6,.15,.15,7829367,-320+i*36,8.6,-69);let t=[];for(let i=0;i<25;i++)for(let s of[-.7,.7])t.push(new C(-320+i*36+s,8.7,-69),new C(-320+(i+1)*36+s,8.7,-69));_.scene.add(new fo(new Ct().setFromPoints(t),new _a({color:2236962})))}function NM(){_.canalTex=Oe.water.clone(),_.canalTex.repeat.set(40,1),_.canalTex.needsUpdate=!0,_.canalWater=Zn(240,5,re(16777215,{map:_.canalTex,transparent:!0,opacity:.9}),-118,-207,.1);let n=re(11905686);for(let t of[-1,1]){let i=q(240,.15,2.2,n,-118,.25,-207+t*3.2);i.rotation.x=t*.35}q(240,.6,1.4,10127984,-118,.3,-202.2),q(240,.6,1.4,10127984,-118,.3,-211.8),hs("Canal (warabandi)",-40,3.5,-207,{te:"\u0C15\u0C3E\u0C32\u0C41\u0C35",scale:.7});let e=[];for(let t=-236;t<0;t+=14+at()*10)e.push([t,-214-at()*4]);for(let t=-60;t<30;t+=18)e.push([-236+at()*3,t]);for(let t=0;t<12;t++)e.push([-300+at()*60,-200+at()*180]);FM(e)}function FM(n){let e=new ft(.22,.32,1,7);e.translate(0,.5,0);let t=[];for(let c=0;c<16;c++){let l=new Vs(1.3,9,0,Math.PI*.9);l.rotateX(-.9+c%3*.4),l.translate(0,0,.9),l.rotateY(c/16*Math.PI*2),t.push(l)}let i=er(t),s=new Kt(e,re(5128502),n.length),r=new Kt(i,re(5929530,{side:Ot}),n.length),a=new rt,o=new Bn;n.forEach(([c,l],h)=>{let u=11+at()*6;a.compose(new C(c,0,l),o,new C(1,u,1)),s.setMatrixAt(h,a),a.compose(new C(c,u,l),o.setFromEuler(new ui(0,at()*6,0)),new C(1.2,1.2,1.2)),r.setMatrixAt(h,a)}),gt(s),gt(r,_.scene,!0,!1),s.computeBoundingSphere(),r.computeBoundingSphere()}var gu=[15985366,16774084,14281970,16177360,14938326];function yu(n,e,t,i,s,r,a={},o){_.roofs.push({x0:n,z0:e,x1:t,z1:i,y:s});let c=.3,l=(h,u,d,f,p=[])=>{let b=[h];for(let m of p.slice().sort((g,x)=>g-x))b.push(m-1.2,m+1.2);b.push(u);for(let m=0;m<b.length;m+=2){let g=b[m],x=b[m+1],S=x-g;if(S<=.05)continue;let v=(g+x)/2;f?q(S,s,c,r,v,s/2,d):q(c,s,S,r,d,s/2,v),o&&(f?q(S+.02,.6,c+.04,o,v,.3,d):q(c+.04,.6,S+.02,o,d,.3,v))}for(let m of p)f?q(2.4,.6,c,r,m,s-.3,d):q(c,.6,2.4,r,d,s-.3,m),f&&(q(.15,s-.6,c+.08,3046706,m-1.2,(s-.6)/2,d),q(.15,s-.6,c+.08,3046706,m+1.2,(s-.6)/2,d))};l(n,t,e,!0,a.s),l(n,t,i,!0,a.n),l(e,i,n,!1,a.w),l(e,i,t,!1,a.e)}function dl(n,e,t,i,s,r,a=0){let o=new Xe,c=new Lt({map:Oe.tiles.clone()});c.map.repeat.set(n/2,e/2),c.map.needsUpdate=!0;let l=Math.hypot(e/2,t);for(let u of[-1,1]){let d=new pe(new wt(n,.12,l+.3),c);d.position.set(0,t/2,u*e/4),d.rotation.x=u*Math.atan2(t,e/2),gt(d,o)}let h=new ba([new ye(-e/2,0),new ye(e/2,0),new ye(0,t)]);for(let u of[-1,1]){let d=new pe(new Eo(h),re(14273456,{side:Ot}));d.rotation.y=Math.PI/2,d.position.x=u*n/2,o.add(d)}return o.position.set(i,s,r),o.rotation.y=a,_.scene.add(o),o}function UM(){var r;_.wallMat=new Lt({color:gu[0],map:Oe.plaster});let n=re(10504746),e=re(13219738);Zn(24,16,re(16777215,{map:Oe.floor}),0,0,.31),q(24.8,.3,16.8,12101776,0,.15,0),yu(-12,-8,12,8,3.2,_.wallMat,{s:[0,-6],n:[0],w:[],e:[2]},n),q(.25,3.2,8,_.wallMat,-3,1.6,4),q(.25,3.2,6,_.wallMat,5,1.6,-5);for(let a of[-9,6,9]){q(1.4,1.1,.34,1784362,a,1.8,-8);for(let o=-2;o<=2;o++)q(.04,1.1,.36,3046706,a+o*.28,1.8,-8)}_.roof=new Xe,_.scene.add(_.roof),q(25,.35,17,14274749,0,3.35,0,_.roof),q(25.4,.9,.2,14274749,0,3.9,8.6,_.roof),q(25.4,.9,.2,14274749,0,3.9,-8.6,_.roof),q(.2,.9,17,14274749,12.6,3.9,0,_.roof),q(.2,.9,17,14274749,-12.6,3.9,0,_.roof),Dt(.8,.8,1.4,2236962,8,4.3,5,12,_.roof),dl(26,4,1.1,0,2.9,-10,0);for(let a of[-12,-6,0,6,12])Dt(.13,.15,2.9,7162931,a,1.45,-11.8,8),q(.4,.2,.4,7162931,a,2.85,-11.8);q(26,.3,4,11050120,0,.15,-10);let t=new Xe;q(1.9,.08,.9,14270602,0,.5,0,t);for(let[a,o]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])q(.08,.5,.08,7162931,a,.25,o,t);t.position.set(-8,.3,-10.5),_.scene.add(t);for(let[a,o]of[[9,.45],[9.8,.35],[10.5,.4]]){let c=new pe(new yt(o,12,8),re(10506797));c.scale.y=.85,c.position.set(a,.3+o*.8,-11),gt(c)}let i=Zn(5,5,new ei({map:Oe.rangoli,transparent:!0,depthWrite:!1}),0,-15.8,.07);i.receiveShadow=!1,OM(),Object.assign(_.anchors,{bed:{x:-9.5,z:5.5,name:"Bed",te:"\u0C2E\u0C02\u0C1A\u0C02"},stove:{x:9.5,z:6.5,name:"Kitchen",te:"\u0C35\u0C02\u0C1F\u0C17\u0C26\u0C3F"},wardrobe:{x:-9.5,z:1.9,name:"Wardrobe \u2013 clothes",te:"\u0C2C\u0C40\u0C30\u0C41\u0C35\u0C3E"},computer:{x:9.5,z:-2.8,name:"Farm office computer"},tap_house:{x:-10.5,z:-13,name:"Water tap (house)"}}),q(.3,1,.3,10395294,-10.5,.5,-13.5),q(.6,.1,.6,7829367,-10.5,.05,-13),q(1.2,1,1.2,14262374,0,.5,-19);let s=new pe(new zi(.6),re(3112242));s.position.set(0,1.4,-19),gt(s),_.farmSign=xu(((r=O.custom)==null?void 0:r.sign)||O.name,"\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C15\u0C4D\u0C37\u0C47\u0C24\u0C4D\u0C30\u0C02",-26,-58,0,5,"#2e7d32")}function OM(){let n=new Xe;_.scene.add(n),_.interior=n;let e=(x,S,v,A,E,y,T)=>q(x,S,v,A,E,y,T,n),t=(x,S,v,A,E,y,T,N=10)=>Dt(x,S,v,A,E,y,T,N,n),i=x=>new ei({color:x}),s=.31;e(5.5,2.9,.2,_.wallMat,-9.25,s+1.45,0),e(1.5,2.9,.2,_.wallMat,-3.75,s+1.45,0),e(1,.5,.2,_.wallMat,-5,s+2.65,0);let r=e(1,2.3,.04,re(16777215,{map:Oe.rangoli,color:9315498}),-5,s+1.25,.05);r.scale.x=.9;for(let[x,S,v,A]of[[23.6,.05,0,-7.82],[23.6,.05,0,7.82],[.05,15.6,-11.82,0],[.05,15.6,11.82,0]])e(x,.9,S,10467237,v,s+.45,A);_.tubes=[];for(let[x,S,v]of[[1,7.75,0],[-8,7.75,0],[9,7.75,0],[8.5,-7.75,0],[-11.75,-4,1]]){let A=e(1.2,.07,.07,i(16776166),x,s+2.5,S);v&&(A.rotation.y=Math.PI/2),_.tubes.push(A)}_.houseLight=new Io(16769712,0,18,1.2),_.houseLight.position.set(1,2.7,1),_.scene.add(_.houseLight),_.fans=[];for(let[x,S]of[[1,-3.5],[1.5,4],[-7.5,4],[8.5,4.5],[8.5,-5]]){let v=new Xe,A=new pe(new ft(.02,.02,.35,6),re(7951688));A.position.y=.18,v.add(A);let E=new pe(new ft(.12,.1,.1,10),re(9268835));v.add(E);for(let y=0;y<3;y++){let T=new pe(new wt(.55,.015,.11),re(10586239));T.position.x=.38;let N=new Xe;N.rotation.y=y*Math.PI*2/3,N.add(T),v.add(N)}v.position.set(x,s+2.55,S),n.add(v),_.fans.push(v)}Zn(3.2,2.2,re(16777215,{map:Oe.rangoli,color:12986408}),1.2,-4.8,s+.01,n);let a=new Xe;q(.9,.45,2.6,7158570,0,.32,0,a),q(.25,.6,2.6,7158570,-.35,.75,0,a);for(let x of[-1.3,1.3])q(.9,.35,.2,5910304,0,.62,x,a);for(let x of[-.85,0,.85])q(.7,.14,.8,13935475,.05,.6,x,a);a.position.set(-1.6,s,-4.8),n.add(a),e(.9,.42,1.4,8079914,1.1,s+.21,-4.8),t(.1,.07,.12,11581632,1.1,s+.48,-4.6),t(.05,.05,.14,15094016,1.2,s+.49,-5.1,6);for(let[x,S]of[[2.2,-6.6],[2.2,-3]]){let v=new Xe;q(.5,.05,.5,2001125,0,.45,0,v),q(.05,.5,.5,2001125,-.24,.72,0,v);for(let[A,E]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])q(.04,.45,.04,1402304,A,.22,E,v);v.position.set(x,s,S),v.rotation.y=Math.PI,n.add(v)}e(.5,.6,2.2,6111287,4.6,s+.3,-4.8),e(.08,.75,1.3,1118481,4.75,s+1.15,-4.8),_.tvScreen=e(.02,.66,1.2,i(1714746),4.7,s+1.15,-4.8),e(.2,.15,.2,2236962,4.6,s+.68,-4.1);let o=new Xe;q(.6,.9,1.4,7162931,0,.45,0,o),q(.5,1.1,1.2,9268811,-.05,1.45,0,o),q(.1,1,1,16769154,-.05,1.45,0,o);let c=new pe(new ti(.55,.6,4),re(13934615));c.position.set(-.05,2.3,0),c.rotation.y=Math.PI/4,o.add(c);for(let[x,S]of[[-.3,16740419],[0,2001125],[.3,11225020]])q(.04,.4,.25,S,.25,1.5,x,o);let l=new pe(new ft(.06,.1,.25,8),re(13934615));l.position.set(.15,1.04,-.45),o.add(l),_.deepam=new pe(new yt(.04,6,6),i(16757504)),_.deepam.scale.y=1.8,_.deepam.position.set(.15,1.22,-.45),_.deepam.visible=!1,o.add(_.deepam);for(let x=0;x<9;x++){let S=new pe(new yt(.05,6,5),re(x%2?16752640:16771899));S.position.set(.28,2-Math.abs(x-4)*.06,-.48+x*.12),o.add(S)}let h=new pe(new ti(.06,.1,8),re(13934615));h.position.set(.2,1,.45),o.add(h),o.position.set(-2.6,s,6.5),n.add(o),_.swing=new Xe;let u=new pe(new wt(1.8,.08,.8),re(9263659));u.position.y=-2,_.swing.add(u);for(let x of[-.8,.8])for(let S of[-.3,.3]){let v=new pe(new ft(.012,.012,2,4),re(10395294));v.position.set(x,-1,S),_.swing.add(v)}_.swing.position.set(2.2,s+2.85,4.2),n.add(_.swing),e(.6,.85,.03,re(16777215,{map:Oe.calendar}),3.5,s+1.8,7.8);for(let[x,S]of[[-.8,7162931],[.8,7162931]])e(.7,.55,.04,S,x,s+2,-7.8),e(.6,.45,.05,13154458,x,s+2,-7.79);t(.22,.22,.04,16777215,-1.5,s+2.3,7.8,16).rotation.x=Math.PI/2;let d=new Xe;for(let[x,S]of[[-1.1,-1.5],[1.1,-1.5],[-1.1,1.5],[1.1,1.5]])q(.06,2.1,.06,7162931,x,1.05,S,d);let f=new pe(new wt(2.2,1.2,3),new Lt({color:16777215,transparent:!0,opacity:.18,depthWrite:!1,side:Ot}));f.position.y=1.55,d.add(f);let p=new Xe;q(2.2,.5,3,8079914,0,.3,0,p),q(2.1,.2,2.9,15196914,0,.65,0,p),q(2.1,.25,.6,16777215,0,.8,1.1,p),q(2.15,.06,1.8,12720219,0,.77,-.5,p),q(2.2,1,.12,6109726,0,.75,1.5,p),p.add(d),p.position.set(-9.5,s,5.5),n.add(p),e(.5,.55,.45,7162931,-7.9,s+.28,6.7),t(.08,.12,.3,16774112,-7.9,s+.7,6.7),e(1.3,2,.6,9082009,-9.5,s+1,.45),e(.03,1.8,.02,5594979,-9.5,s+1,.76),t(.02,.02,.15,13684944,-9.38,s+1,.8,6),e(.9,.5,.5,1402304,-11.4,s+.25,3),e(.92,.05,.52,13934615,-11.4,s+.5,3),e(.5,1.6,.4,9268811,-4,s+.8,7.5),e(.45,.6,.03,13625589,-4,s+1.25,7.29);let b=e(5,.02,.02,14540253,-7.5,s+2.2,2.6);for(let[x,S]of[[-9,15022389],[-8,4431943],[-6.6,16635957]])e(.7,.9,.02,S,x,s+1.75,2.6);e(5.8,.9,.7,6052956,9.1,s+.45,7.45),e(5.8,.05,.75,2960685,9.1,s+.92,7.45);let m=new Xe;q(.9,.12,.5,2236962,0,0,0,m);for(let x of[-.25,.25]){let S=new pe(new ni(.1,.02,4,12),re(8947848));S.rotation.x=Math.PI/2,S.position.set(x,.07,0),m.add(S)}m.position.set(9.5,s+1.01,7.35),n.add(m),t(.25,.25,.9,12986408,11.5,s+.45,6.6),t(.2,.17,.2,10395294,9.25,s+1.17,7.35),t(.17,.17,.14,3622735,9.75,s+1.14,7.35),e(.6,.15,.45,11583173,7.2,s+.9,7.4),e(3,.06,.4,7162931,9,s+1.7,7.65);for(let x=0;x<6;x++)t(.13,.12,.3,[11581632,13934615,11581632,10506797,11581632,16766287][x],7.8+x*.45,s+1.88,7.65);for(let x=0;x<7;x++){let S=t(.17,.17,.02,13621468,7.6+x*.4,s+2.25,7.75,14);S.rotation.x=Math.PI/2}e(.75,1.75,.7,15527921,5.6,s+.88,7.3),e(.04,.5,.04,10395294,5.9,s+1.2,6.93);for(let[x,S]of[[11.3,4.4],[11.3,5.2]]){let v=new pe(new yt(.3,12,10),re(10506797));v.scale.y=1.1,v.position.set(x,s+.65,S),n.add(v),t(.32,.25,.3,7162931,x,s+.15,S)}t(.32,.36,.25,6381921,6.2,s+.13,4.6,14),t(.1,.1,.35,7697781,6.2,s+.4,4.6,8);for(let x=0;x<3;x++)e(.55,.32,.8,15261904,11.3,s+.16+x*.33,1.2-x*.05);e(1.6,.06,1,9263659,8.4,s+.76,3.4);for(let[x,S]of[[-.65,-.4],[.65,-.4],[-.65,.4],[.65,.4]])e(.06,.74,.06,7162931,8.4+x,s+.37,3.4+S);for(let[x,S,v]of[[7.2,3.4,Math.PI/2],[9.6,3.4,-Math.PI/2],[8.4,2.4,0],[8.4,4.4,Math.PI]]){let A=new Xe;q(.45,.05,.45,9263659,0,.45,0,A),q(.45,.5,.05,9263659,0,.72,-.2,A);for(let[E,y]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])q(.04,.45,.04,7162931,E,.22,y,A);A.position.set(x,s,S),A.rotation.y=v,n.add(A)}for(let x of[8,8.8])t(.16,.14,.03,13621468,x,s+.81,3.4,14);e(1.6,.06,.8,8016690,9.5,s+.78,-2.3);for(let x of[-.75,.75])e(.06,.78,.75,7162931,9.5+x,s+.39,-2.3);e(.75,.5,.05,1119256,9.5,s+1.15,-2),_.pcScreen=e(.68,.42,.02,i(3046706),9.5,s+1.15,-2.03),e(.5,.03,.18,3355443,9.5,s+.82,-2.45);let g=new Xe;q(.5,.06,.5,2503224,0,.48,0,g),q(.5,.6,.06,2503224,0,.8,-.23,g),Dt(.03,.03,.45,5592405,0,.23,0,6,g),g.position.set(9.5,s,-3.2),g.rotation.y=Math.PI,n.add(g),e(.45,1.9,1.6,7162931,11.5,s+.95,-5.5);for(let x=0;x<4;x++)for(let S=0;S<6;S++)e(.3,.32,.08,[12986408,1402304,3046706,16361509][(x+S)%4],11.4,s+.3+x*.45,-6.1+S*.22);e(.5,.45,.45,3622735,6,s+.23,-7.4),e(1.2,.8,.03,re(16777215,{map:Oe.calendar}),8.5,s+1.9,-7.8),Object.assign(_.anchors,{tv:{x:2.6,z:-4.8,name:"TV \u2013 news, weather & prices",te:"\u0C1F\u0C40\u0C35\u0C40"},pooja:{x:-1.7,z:6.5,name:"Pooja room \u2013 light the deepam",te:"\u0C26\u0C47\u0C35\u0C41\u0C21\u0C3F \u0C17\u0C26\u0C3F"},swing:{x:2.2,z:3.2,name:"Uyyala (swing) \u2013 rest a while",te:"\u0C09\u0C2F\u0C4D\u0C2F\u0C3E\u0C32"},fridge:{x:5.6,z:6.4,name:"Fridge \u2013 buttermilk",te:"\u0C2B\u0C4D\u0C30\u0C3F\u0C1C\u0C4D"}})}function BM(){let n=new Xe,e=re(1710618);for(let h of[-.65,.65]){let u=new pe(new ni(.3,.07,6,16),e);u.rotation.y=Math.PI/2,u.position.set(0,.37,h),n.add(u)}q(.22,.25,.9,12000284,0,.7,-.05,n),q(.25,.1,.6,2236962,0,.86,-.35,n),q(.3,.22,.32,12000284,0,.82,.25,n),q(.7,.04,.04,10395294,0,1.08,.55,n),q(.05,.45,.05,10395294,0,.82,.6,n),q(.18,.14,.1,16774557,0,.92,.7,n),n.position.set(7,0,-15),n.rotation.set(0,.4,.12),_.scene.add(n);for(let h of[12,19])Dt(.05,.05,2.2,7162931,h,1.1,-20,6);q(7,.02,.02,15658734,15.5,2.05,-20);for(let[h,u,d]of[[13,1.4,14162784],[14.8,1.6,35195],[16.6,.8,16777215],[18,1,16498733]]){let f=q(u,1.2,.02,re(d,{side:Ot}),h,1.43,-20);f.rotation.y=.05}let t=new Lt({map:Oe.frond,alphaTest:.35,side:Ot,color:10275941});for(let[h,u,d]of[[-15,-24,9],[15,-26,10],[32,-21,8.5],[-37,-7,9.5]]){let f=new pe(new ft(.18,.28,d,8),re(9272168));f.position.set(h+.4,d/2,u),f.rotation.z=-.08,gt(f);let p=[];for(let m=0;m<14;m++){let g=Hf(3.6,.5-m%3*.25,1.4,.9);g.rotateY(m*2.39996),p.push(g)}let b=new pe(er(p),t);b.position.set(h+.4-d*.08,d,u),gt(b,_.scene,!0,!1);for(let m=0;m<5;m++){let g=new pe(new yt(.22,8,6),re(8172354));g.position.set(b.position.x+Math.cos(m*1.3)*.35,d-.3,u+Math.sin(m*1.3)*.35),gt(g)}}let i=new Lt({color:6732650,side:Ot});for(let[h,u]of[[-15,11],[-13.5,12.5],[13,11.5],[-16,9.5]]){let d=new Xe;Dt(.14,.18,1.8,9159498,0,.9,0,8,d);for(let f=0;f<7;f++){let p=new pe(new Ri(.45,1.8),i);p.geometry.translate(0,.9,0),p.position.y=1.7,p.rotation.set(.9+f%2*.3,f*.9,0,"YXZ"),d.add(p)}d.position.set(h,0,u),d.rotation.y=h,_.scene.add(d)}for(let h of[-10,-8.4,-3.5,-2,2,3.5,8.4,10]){Dt(.2,.14,.32,10506797,h,.46,-11.95,10);for(let d=0;d<4;d++){let f=new pe(new yt(.09,6,5),re(d%2?16748288:16763432));f.position.set(h+Math.cos(d*1.6)*.1,.72,-11.95+Math.sin(d*1.6)*.1),_.scene.add(f)}let u=new pe(new zi(.17),re(3706428));u.position.set(h,.66,-11.95),_.scene.add(u)}for(let h=0;h<18;h++){let u=new pe(new ft(.17,.17,.04,10),re(6113846));u.rotation.x=Math.PI/2,u.position.set(-26+h%9*.95,.7+Math.floor(h/9)*.6,-6.18),_.scene.add(u)}let s=new pe(new yt(1.1,10,6,0,Math.PI*2,0,Math.PI/2),re(8172354));s.scale.y=.5,s.position.set(-30,0,-18),gt(s);for(let h of O.plots.filter(u=>u.owner!=="nbr").slice(0,3)){let u=new Xe;Dt(.05,.05,2.4,7162931,0,1.2,0,6,u),q(1.5,.05,.05,7162931,0,1.75,0,u),q(.6,.7,.25,2001125,0,1.55,0,u);let d=new pe(new yt(.22,10,8),re(16119285));d.position.y=2.15,u.add(d);let f=new pe(new ti(.35,.25,10),re(14267754));f.position.y=2.42,u.add(f);for(let p of[-.08,.08]){let b=new pe(new yt(.03,6,4),re(1118481));b.position.set(p,2.2,.2),u.add(b)}u.position.set(h.x+Vt-2.5,0,h.z+Vt-2.5),_.scene.add(u)}_.hens=[];for(let h=0;h<6;h++){let u=new Xe,d=[16119285,9259556,4073251][h%3],f=new pe(new yt(.16,8,6),re(d));f.scale.set(.8,.9,1.2),f.position.y=.22,u.add(f);let p=new Xe;p.position.set(0,.36,.15);let b=new pe(new yt(.07,6,5),re(d));p.add(b);let m=new pe(new wt(.02,.06,.08),re(13840175));m.position.y=.07,p.add(m);let g=new pe(new ti(.025,.06,4),re(16757504));g.rotation.x=Math.PI/2,g.position.z=.08,p.add(g),u.add(p),u.position.set(-6+at()*12,0,-16-at()*6),u.userData={head:p,goal:null,wait:at()*3},_.scene.add(u),_.hens.push(u)}let r=new Xe,a=re(12884588),o=new pe(new wt(.35,.3,.8),a);o.position.y=.2,r.add(o);let c=new pe(new wt(.28,.25,.3),a);c.position.set(0,.32,.5),r.add(c);for(let h of[-.1,.1]){let u=new pe(new ti(.05,.12,4),re(9268811));u.position.set(h,.5,.48),r.add(u)}let l=new pe(new ft(.03,.02,.35,5),a);l.position.set(0,.35,-.45),l.rotation.x=-.8,r.add(l),r.userData.tail=l,r.position.set(-3.2,.3,-10.8),r.rotation.y=.6,_.scene.add(r),_.dog=r}function kM(n,e){if(_.hens){for(let t of _.hens){let i=t.userData;if(i.wait>0){i.wait-=n,i.head.rotation.x=Math.max(0,Math.sin(e*9+t.id))*1.1;continue}i.goal||(i.goal=[-7+Math.random()*14,-14-Math.random()*9]);let s=i.goal[0]-t.position.x,r=i.goal[1]-t.position.z,a=Math.hypot(s,r);if(a<.2){i.goal=null,i.wait=1+Math.random()*4;continue}t.position.x+=s/a*n*.9,t.position.z+=r/a*n*.9,t.rotation.y=Math.atan2(s,r),i.head.rotation.x=0,t.position.y=Math.abs(Math.sin(e*14))*.03}_.dog.userData.tail.rotation.z=Math.sin(e*6)*.5}}function GM(n,e,t){if(!_.fans)return;let i=t<.35,s=i||_.inside;for(let a of _.fans)a.rotation.y+=n*(_.inside?9:4);for(let a of _.tubes)a.material.color.setHex(s?16776166:10132112);_.houseLight.intensity=_.inside?i?2.2:1.3:i?1.2:0,_.deepam.visible=O.poojaDay===Fe()&&qn()<21,_.deepam.visible&&_.deepam.scale.set(1+Math.sin(e*13)*.15,1.8+Math.sin(e*17)*.3,1),_.tvScreen.material.color.setHSL(_.tvOn?.55+Math.sin(e*2.3)*.08:.6,_.tvOn?.5:.2,_.tvOn?.35+Math.sin(e*7)*.08:.08);let r=_.swing.userData;r.a=(r.a||0)*Math.exp(-n*.15),r.push&&(r.a=.35,r.push=!1),_.swing.rotation.x=Math.sin(e*2.2)*(r.a||0)+0}function hg(n){let{canvas:e,tex:t}=_.farmSign,i=e.getContext("2d");i.fillStyle="#2e7d32",i.fillRect(0,0,512,200),i.strokeStyle="#fff",i.lineWidth=8,i.strokeRect(8,8,496,184),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",i.font="bold 58px sans-serif",i.fillText(n,256,70,480),i.font='bold 50px "Noto Sans Telugu", sans-serif',i.fillStyle="#ffeb3b",i.fillText("\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C15\u0C4D\u0C37\u0C47\u0C24\u0C4D\u0C30\u0C02",256,145,480),t.needsUpdate=!0}function ug(n){_.wallMat.color.set(gu[n%gu.length])}var dg=gu;function HM(){for(let s of[16,28])for(let r of[-12,2])q(.3,4.2,.3,7829367,s,2.1,r);let n=re(9279907);q(13,.15,15,n,22,4.3,-5),_.roofs.push({x0:15.5,z0:-12.5,x1:28.5,z1:2.5,y:4.2}),q(12,.08,14,7827558,22,.08,-5),q(4,1.6,.4,6111287,26.5,.8,1.2),_.anchors.rack={x:26.5,z:-.6,name:"Implement rack",te:"\u0C2A\u0C28\u0C3F\u0C2E\u0C41\u0C1F\u0C4D\u0C32\u0C41"},Dt(.4,.4,1,1402304,17.2,.5,1,14),Dt(.4,.4,1,1402304,18.1,.5,1.1,14),_.anchors.diesel={x:17.6,z:-.2,name:"Diesel drums"},hs("Garage",22,5.6,-12,{scale:.6});let e=new Lt({color:15260864,map:Oe.plaster});yu(-27,-6,-17,6,3,e,{e:[-3,3]},re(10504746)),dl(12.5,11,1.6,-22,3,0,Math.PI/2),hs("Input store \xB7 Produce store",-22,6,0,{te:"\u0C17\u0C4B\u0C26\u0C3E\u0C2E\u0C41",scale:.6}),_.anchors.store={x:-15.6,z:0,name:"Stores (fill bags, load trailer)",te:"\u0C17\u0C4B\u0C26\u0C3E\u0C2E\u0C41"};for(let s=0;s<6;s++)q(.9,.35,.6,15790312,-25.5+s%3*1,.18+Math.floor(s/3)*.36,-4.5);_.ffbHeap=new pe(new ws(1.6,1),re(11878430)),_.ffbHeap.scale.y=.6,_.ffbHeap.position.set(-22,.5,3),gt(_.ffbHeap),_.fruitCrates=new Xe;for(let s=0;s<8;s++){let r=q(.8,.45,.55,3046706,s%4*.85,.23+Math.floor(s/4)*.46,0,_.fruitCrates),a=q(.7,.1,.45,14205754,0,.25,0);r.add(a)}_.fruitCrates.position.set(-25,0,-1.8),_.scene.add(_.fruitCrates),_.grainBags=new Xe;for(let s=0;s<10;s++)q(.8,.35,.5,14142664,s%5*.85,.18+Math.floor(s/5)*.36,0,_.grainBags);_.grainBags.position.set(-25.5,0,1),_.scene.add(_.grainBags),Dt(1.6,1.6,2.4,2236962,-6,7,-12,16);for(let[s,r]of[[-7,-13],[-5,-13],[-7,-11],[-5,-11]])q(.25,5.8,.25,10066329,s,2.9,r);dl(10,6,1.2,-24,3,-20,0);for(let s of[-29,-19])for(let r of[-23,-17])Dt(.12,.12,3,7162931,s,1.5,r,6);_.cattle=[];for(let[s,r]of[[-26.5,15921128],[-24,2829099],[-21.5,13218970]]){let a=new Xe;q(1.8,.95,.7,r,0,1.1,0,a),q(.45,.45,.42,r,1.1,1.45,0,a);for(let o of[-1,1]){let c=Dt(.03,.05,.35,14142664,1.15,1.8,o*.18,5,a);c.rotation.z=o*.4}for(let o of[-.7,.7])for(let c of[-.25,.25])q(.14,.65,.14,r,o,.32,c,a);a.position.set(s,0,-20),a.rotation.y=Math.PI/2,_.scene.add(a),_.cattle.push(a)}_.anchors.cattle={x:-24,z:-16.6,name:"Cattle shed",te:"\u0C2A\u0C36\u0C41\u0C35\u0C41\u0C32 \u0C2A\u0C3E\u0C15"};let t=new pe(new ti(2.6,4,12),re(14267754));t.position.set(-32,2,-21),gt(t);let i=new Xe;q(1.4,.15,3,9268811,0,1,0,i);for(let s of[-1,1]){let r=new pe(new ni(.7,.07,6,16),re(6111287));r.position.set(s*.8,.75,.2),r.rotation.y=Math.PI/2,gt(r,i),q(.08,.08,2.4,7162931,s*.6,.95,-2.3,i)}i.position.set(-31,0,-14),i.rotation.y=.5,_.scene.add(i);for(let s=0;s<6;s++){let r=new pe(new ws(1,1),re(10393228)),a=1+at()*2.4;r.scale.set(a,a*.7,a*1.1),r.position.set(-40+at()*10,a*.35,-30+at()*20),r.rotation.y=at()*3,gt(r)}}function zM(){_.pumpLamps={},_.cisterns={},_.streams={};let n=(e,t,i,s)=>{let r=new Lt({color:13139802,map:Oe.plaster});yu(t-2.5,i-2,t+2.5,i+2,2.8,r,{s:[t]}),q(5.6,.2,4.6,8227474,t,2.9,i),q(1,1.2,.25,3622735,t-1.4,1.3,i-2.25),q(.3,.1,.1,15658734,t-1.4,1.1,i-2.42);let a=new pe(new yt(.1,10,8),new ei({color:3355443}));a.position.set(t-1.6,1.7,i-2.42),_.scene.add(a),_.pumpLamps[e]=a,q(.5,.4,.35,4545124,t+1.2,1.5,i-2.25),Dt(.15,.15,1.2,6253426,t+3,.6,i-1.2,10),q(1.6,.12,.12,6253426,t+3.6,1.2,i-1.2);let o=new pe(new ft(1.4,1.4,1,16,1,!0),re(10395294,{side:Ot}));o.position.set(t+4.5,.5,i),gt(o);let c=new pe(new Vs(1.35,16),re(5214144));c.rotation.x=-Math.PI/2,c.position.set(t+4.5,.1,i),_.scene.add(c),_.cisterns[e]=c;let l=new pe(new ft(.1,.16,1.1,8,1,!0),new ei({color:12575999,transparent:!0,opacity:.7}));l.position.set(t+4.4,.65,i-1.1),l.visible=!1,_.scene.add(l),_.streams[e]=l,q(.6,1.1,.6,1402304,t+6.5,.55,i),hs(s,t,4.6,i,{te:"\u0C2E\u0C4B\u0C1F\u0C3E\u0C30\u0C4D \u0C30\u0C42\u0C2E\u0C4D",scale:.6}),_.anchors[`pump_${e}`]={x:t-1.4,z:i-3.2,name:s+" \u2013 starter"},_.anchors[`cistern_${e}`]={x:t+4.5,z:i-2.2,name:"Cistern (fill water can)"}};n("palm",190,60,"Oil palm pump house"),n("mos",172,-6,"Mosambi pump house"),q(1.2,1.6,1,6323595,160,3.2,-60),q(.3,4,.3,9276813,159.4,2,-60),q(.3,4,.3,9276813,160.6,2,-60)}function VM(){let n=[];for(let i=0;i<15;i++)n.push([105,-42+i*6+.6,118]);for(let i=0;i<23;i++)n.push([i===0?75:100,60+i*7.8+.9,i===0?180:226]);let e=new Kt(new ft(.03,.03,1,4).rotateZ(Math.PI/2),re(1710618),n.length);n.forEach(([i,s,r],a)=>e.setMatrixAt(a,new rt().compose(new C(i,.06,s),new Bn,new C(r,1,1)))),_.scene.add(e),e.computeBoundingSphere(),q(.12,.12,92,3622735,45,.08,3),q(.12,.12,180,3622735,-13,.08,148),q(.12,.12,180,3622735,97,.08,148),q(130,.12,.12,3622735,110,.08,-48),q(.12,.12,108,3622735,172,.08,-2),q(.12,.12,4,3622735,190,.08,56),q(204,.12,.12,3622735,88,.08,56);let t=(i,s,r,a)=>{Dt(.08,.08,.6,3622735,s,.3,r,8);let o=new pe(new ni(.22,.04,6,14),new Lt({color:13840175}));o.position.set(s,.65,r),o.rotation.x=Math.PI/2,gt(o),_.valveWheels=_.valveWheels||{},_.valveWheels[i]=o,_.anchors[i]={x:s,z:r-.9,name:a}};t("valve_palm0",-13,56,"Valve \u2013 oil palm west zone"),t("valve_palm1",97,56,"Valve \u2013 oil palm east zone"),t("valve_mos",45,-46,"Valve \u2013 mosambi drip main")}function cs(n,e,t,i,s,r,a,o,c,l="flat"){let h=new Lt({color:a,map:Oe.plaster});yu(t-s/2,i-r/2,t+s/2,i+r/2,4,h,c>0?{s:[t]}:{n:[t]},re(9255460)),l==="tile"?dl(s+.8,r+.8,1.8,t,4,i,0):(q(s+.6,.3,r+.6,12432548,t,4.1,i),q(s+.6,.6,.15,12432548,t,4.5,i+(c>0?-r/2-.25:r/2+.25)));let u=q(s*.7,.08,1.6,c>0?2001125:15022389,t,3.2,i+(c>0?-r/2-.8:r/2+.8));u.rotation.x=c>0?.2:-.2,xu(n,e,t,i+(c>0?-r/2-2.4:r/2+2.4),c>0?0:Math.PI,Math.min(s,6.5),["#1565c0","#2e7d32","#6a1b9a","#c62828","#ef6c00"][Math.floor(Math.abs(t))%5]),_.anchors[o]={x:t,z:i+(c>0?-r/2-1.3:r/2+1.3),name:n,te:e}}function WM(){cs("Fruit Centre","\u0C2A\u0C02\u0C21\u0C4D\u0C32 \u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C46\u0C1F\u0C4D",345,-50,12,10,16045453,"fruit",1),cs("Oil Palm Centre","\u0C06\u0C2F\u0C3F\u0C32\u0C4D \u0C2A\u0C3E\u0C2E\u0C4D \u0C15\u0C47\u0C02\u0C26\u0C4D\u0C30\u0C02",368,-50,12,10,13166281,"opc",1),cs("Market Yard","\u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C46\u0C1F\u0C4D \u0C2F\u0C3E\u0C30\u0C4D\u0C21\u0C4D",392,-50,14,10,16769202,"yard",1,"tile"),cs("Fertilizer & Seeds","\u0C0E\u0C30\u0C41\u0C35\u0C41\u0C32 \u0C26\u0C41\u0C15\u0C3E\u0C23\u0C02",414,-50,10,9,11789820,"fert",1),cs("Rythu Vedika","\u0C30\u0C48\u0C24\u0C41 \u0C35\u0C47\u0C26\u0C3F\u0C15",436,-50,12,9,16774557,"vedika",1,"tile"),cs("Tractor Showroom","\u0C1F\u0C4D\u0C30\u0C3E\u0C15\u0C4D\u0C1F\u0C30\u0C4D \u0C37\u0C4B\u0C30\u0C42\u0C2E\u0C4D",345,-79,14,10,16764370,"dealer",-1),cs("Grameen Bank","\u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C40\u0C23 \u0C2C\u0C4D\u0C2F\u0C3E\u0C02\u0C15\u0C41",368,-79,11,9,13747433,"bank",-1),cs("Labour Adda","\u0C15\u0C42\u0C32\u0C40 \u0C05\u0C21\u0C4D\u0C21\u0C3E",390,-79,10,8,14142664,"labour",-1,"tile"),cs("Petrol Bunk","\u0C2A\u0C46\u0C1F\u0C4D\u0C30\u0C4B\u0C32\u0C4D \u0C2C\u0C02\u0C15\u0C4D",412,-79,10,8,16774557,"fuel",-1),cs("Kirana Store","\u0C15\u0C3F\u0C30\u0C3E\u0C23\u0C3E",432,-79,9,8,12968357,"kirana",-1,"tile");let n=re(12168600),e=re(9405553);for(let o of[-1,1])q(1.3,8,1.3,n,324,4,-64+o*5.2),q(1.7,.5,1.7,e,324,.25,-64+o*5.2),q(1.6,.4,1.6,e,324,7.2,-64+o*5.2);q(1.4,.8,12.6,n,324,8.4,-64),q(1.6,.35,13.2,e,324,8.95,-64);for(let o of[-1,1]){let c=new pe(new yt(.5,8,6),n);c.scale.set(1,.7,1.4),c.position.set(324,9.6,-64+o*4),gt(c);let l=Dt(.12,.15,.8,n,324,10.1,-64+o*4.6,6);l.rotation.x=o*.4}let t=new pe(new ti(.8,1.6,4),n);t.position.set(324,10,-64),gt(t),hs("Welcome \u2013 Ramapuram",324,12,-64,{te:"\u0C30\u0C3E\u0C2E\u0C3E\u0C2A\u0C41\u0C30\u0C02 \u2013 \u0C38\u0C4D\u0C35\u0C3E\u0C17\u0C24\u0C02",scale:.8}),q(7,3.4,7,16117730,462,1.7,-46),q(7.4,.4,7.4,14172949,462,3.6,-46);for(let o=0;o<5;o++)q(5-o*.9,.9,5-o*.9,o%2?15771200:16171626,462,4.2+o*.9,-46);let i=new pe(new yt(.4,10,8),re(16761095));i.position.set(462,8.9,-46),gt(i),Dt(.06,.06,9,12434877,457.5,4.5,-50.5,6);let s=new pe(new Ri(1.6,1),re(16740096,{side:Ot}));s.position.set(458.3,8.4,-50.5),_.scene.add(s),_.flag=s;for(let[o,c]of[[458,-52],[466,-52]]){let l=new Xe;[15277667,16771899,10233776,16750592,5025616].forEach((h,u)=>{let d=new pe(new ft(.6-u*.11,.7-u*.11,.25,14),re(h));d.position.y=.15+u*.25,gt(d,l)}),l.position.set(o,0,c),_.scene.add(l)}hs("Temple",462,11,-46,{te:"\u0C26\u0C47\u0C35\u0C3E\u0C32\u0C2F\u0C02",scale:.6}),q(4,2.6,3,16764092,450,1.3,-78),q(4.6,.15,4,15022389,450,2.8,-77.6);for(let o of[-1,1])q(2,.45,.5,7162931,450+o*1.4,.25,-75.5);xu("Chai","\u0C1F\u0C40 \u0C15\u0C4A\u0C1F\u0C4D\u0C1F\u0C41",450,-76,Math.PI,2.4,"#e65100"),_.anchors.chai={x:450,z:-75,name:"Tea stall",te:"\u0C1F\u0C40 \u0C15\u0C4A\u0C1F\u0C4D\u0C1F\u0C41"};let r=new pe(new zi(7,1),re(4090668,{map:Oe.leaf}));r.scale.y=.6,r.position.set(478,8,-54),gt(r),Dt(.8,1.2,6,6111287,478,3,-54,10),Dt(4,4,.6,12432548,478,.3,-54,16),Dt(5,5,4,14737632,500,18,-95,16),q(10.2,.6,10.2,2001125,500,16,-95);for(let[o,c]of[[-3,-3],[3,-3],[-3,3],[3,3]])q(.5,16,.5,12434877,500+o,8,-95+c);hs("Mission Bhagiratha",500,22,-95,{te:"\u0C2E\u0C3F\u0C37\u0C28\u0C4D \u0C2D\u0C17\u0C40\u0C30\u0C25",scale:.7});let a=[16301008,11722715,16775620,14794471,16764092,14478792];for(let o=0;o<18;o++){let c=444+o%6*12,l=o<6?-28:o<12?-100:-118,h=new Lt({color:a[o%6],map:Oe.plaster});q(8,3.2,7,h,c,1.6,l),q(8.1,.6,7.1,9255460,c,.3,l),q(1.2,2.2,.2,3046706,c,1.1,l+(o<6?-3.55:3.55)),o%2?dl(8.6,7.6,1.6,c,3.2,l,0):q(8.4,.3,7.4,10395294,c,3.3,l);let u=Zn(3,3,new ei({map:Oe.rangoli,transparent:!0,depthWrite:!1}),c,l+(o<6?-5.5:5.5),.07);u.receiveShadow=!1}}function $M(n){let e=new zi(1,1),t=new ft(.3,.45,1,6),i=[];for(let u=0;u<(n>0?220:110);u++){let d=-330+at()*900,f=-330+at()*620;d>-40&&d<225&&f>-60&&f<250||d>-240&&d<5&&f<-50&&f>-215||d>-220&&d<-80&&f>-52&&f<20||d>315&&d<520&&f>-130&&f<-20||d>-40&&d<35&&f>-35&&f<15||Math.abs(f+64)<9||Math.abs(f+207)<7||i.push([d,f,3+at()*4])}let s=re(16777215,{map:Oe.leaf}),r=new Kt(e,s,i.length*2),a=new Kt(t,re(6112562),i.length),o=new rt,c=new Ge,l=new Bn;i.forEach(([u,d,f],p)=>{o.compose(new C(u,f*1.3,d),l,new C(f,f*.75,f)),r.setMatrixAt(p*2,o),o.compose(new C(u+f*.5,f*1.55,d-f*.3),l,new C(f*.7,f*.55,f*.7)),r.setMatrixAt(p*2+1,o),c.setHSL(.25+at()*.07,.42,.3+at()*.08),r.setColorAt(p*2,c),r.setColorAt(p*2+1,c),o.compose(new C(u,f*.5,d),l,new C(f*.45,f,f*.45)),a.setMatrixAt(p,o)}),gt(r),gt(a),r.computeBoundingSphere(),a.computeBoundingSphere();let h=new ws(1,1);for(let u=0;u<22;u++){let d=new pe(h,re(10393228)),f=2+at()*6;d.scale.set(f,f*.7,f),d.position.set(-300+at()*250,f*.4,260+at()*80),d.rotation.y=at()*3,gt(d)}for(let u=0;u<12;u++){let d=new pe(new ti(60+at()*60,30+at()*40,7),re(8027482));d.position.set(-500+u*130,10,480+at()*80),_.scene.add(d)}}function XM(n){if(n===0)return;let e=n>1?9e3:5e3,t=new Ri(.9,.6);t.translate(0,.3,0);let i=t.clone().rotateY(Math.PI/2),s=er([t,i]),r=new Kt(s,new Lt({map:Oe.grassBlade,alphaTest:.45,side:Ot}),e),a=new rt,o=new Ge,c=new Bn,l=0,h=(u,d)=>u>-14&&u<14&&d>-12&&d<10||Math.abs(d+64)<5||Math.abs(u+32)<3&&d>-64||u>-30&&u<34&&d>-26&&d<-11||u>-216&&u<-20&&d>-201&&d<-70||u>-216&&u<-84&&d>-49&&d<16;for(let u=0;u<e*3&&l<e;u++){let d=-260+at()*520,f=-230+at()*470;if(h(d,f))continue;let p=.6+at()*1.1;a.compose(new C(d,0,f),c.setFromEuler(new ui(0,at()*3,0)),new C(p,p*(.7+at()*.7),p)),r.setMatrixAt(l,a),o.setHSL(.14+at()*.1,.35+at()*.2,.45+at()*.15),r.setColorAt(l++,o)}r.count=l,_.scene.add(r),r.computeBoundingSphere()}var Wt=new rt,gi=new Bn,xi=new C,Xi=new C,zn=new Ge,fl=new ui,fg=14;function qM(){let n=[],e=pl(5);for(let[i,s,r,a]of[[0,0,0,1],[.55,-.15,.3,.72],[-.5,-.1,-.35,.75],[.1,.45,-.2,.68],[-.3,-.2,.55,.62]]){let o=new zi(a,1),c=o.attributes.position;for(let l=0;l<c.count;l++){let h=.85+e()*.3;c.setXYZ(l,c.getX(l)*h,c.getY(l)*h,c.getZ(l)*h)}o.translate(i,s,r),n.push(o)}let t=er(n);return t.computeVertexNormals(),t}function YM(){let n=O.mos.length;_.mosCanopy=new Kt(qM(),re(16777215,{map:Oe.leaf}),n);let e=er([new ft(.08,.13,1,6).translate(0,.5,0),new ft(.04,.07,.8,5).rotateZ(.6).translate(.22,1.1,0),new ft(.04,.07,.8,5).rotateZ(-.6).translate(-.22,1.1,0)]);_.mosTrunk=new Kt(e,re(7162931),n),_.mosBasin=new Kt(new Vs(1,14),re(16777215),n),_.mosFruit=new Kt(new zi(.11,1),re(16777215),n*fg),_.mosFlower=new Kt(new zi(.07,0),new ei({color:16777215}),n*10),gt(_.mosCanopy,_.scene,Ni>0),gt(_.mosTrunk,_.scene,Ni>1),_.scene.add(_.mosBasin,_.mosFruit,_.mosFlower),_.mosBasin.receiveShadow=!!Ni,rr(!0)}function rr(n){let e=pl(11),t=0,i=0;O.mos.forEach((s,r)=>{let a=.8+Math.min(1.6,s.age/365/4)*.75,o=1;n&&(Wt.compose(xi.set(s.x,0,s.z),gi.setFromEuler(fl.set(0,r*1.7,0)),Xi.set(1,o,1)),_.mosTrunk.setMatrixAt(r,Wt),Wt.compose(xi.set(s.x,o+a*.75,s.z),gi.setFromEuler(fl.set(0,r*2.3,0)),Xi.set(a,a*.9,a)),_.mosCanopy.setMatrixAt(r,Wt),gi.setFromAxisAngle(xi.set(1,0,0),-Math.PI/2),Wt.compose(xi.set(s.x,.05,s.z),gi,Xi.set(1.4,1.4,1)),_.mosBasin.setMatrixAt(r,Wt));let c=s.health/100,l=s.moisture<.25;if(zn.setRGB(.2+(1-c)*.5+(l?.1:0),.42+c*.18-(l?.06:0),.14+(1-c)*.05),_.mosCanopy.setColorAt(r,zn),zn.setRGB(s.moisture>.55?.33:.55,s.moisture>.55?.22:.33,s.moisture>.55?.14:.2).lerp(new Ge(.35,.5,.2),Math.min(1,s.weeds/80)),_.mosBasin.setColorAt(r,zn),as(s)){let h=Math.min(fg,Math.ceil(s.fruits/45)),u=Ks(s);for(let d=0;d<h;d++){let f=e()*Math.PI*2,p=e()*1.1-.45,b=.6+Math.min(1,s.fw/220)*1;Wt.compose(xi.set(s.x+Math.cos(f)*a*Math.cos(p)*1.05,o+a*.75+Math.sin(p)*a*.85,s.z+Math.sin(f)*a*Math.cos(p)*1.05),gi.identity(),Xi.set(b,b,b)),_.mosFruit.setMatrixAt(t,Wt),_.mosFruit.setColorAt(t,zn.set(u?14271798:7774254)),t++}}else if(s.stage===1)for(let h=0;h<10;h++){let u=e()*6.28,d=e();Wt.compose(xi.set(s.x+Math.cos(u)*a*1.02,o+a*.6+d*a*.7,s.z+Math.sin(u)*a*1.02),gi.identity(),Xi.set(1,1,1)),_.mosFlower.setMatrixAt(i++,Wt)}}),_.mosFruit.count=t,_.mosFlower.count=i;for(let s of[_.mosCanopy,_.mosBasin,_.mosFruit])s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0);if(_.mosTrunk.instanceMatrix.needsUpdate=!0,_.mosFlower.instanceMatrix.needsUpdate=!0,n)for(let s of[_.mosCanopy,_.mosTrunk,_.mosBasin])s.computeBoundingSphere();_.mosFruit.computeBoundingSphere(),_.mosFlower.computeBoundingSphere()}function Hf(n,e,t,i){let r=[],a=[],o=[],c=0,l=0;for(let u=0;u<=10;u++){let d=u/10,f=e-t*d*d,p=i*(.25+.75*Math.sin(Math.min(1,d*1.15)*Math.PI*.95));u&&(c+=Math.cos(f)*n/10,l+=Math.sin(f)*n/10);let b=p*.28;if(r.push(-p/2,l+b,c,0,l,c,p/2,l+b,c),a.push(0,d,.5,d,1,d),u){let m=(u-1)*3,g=u*3;o.push(m,g,m+1,g,g+1,m+1,m+1,g+1,m+2,g+1,g+2,m+2)}}let h=new Ct;return h.setAttribute("position",new st(r,3)),h.setAttribute("uv",new st(a,2)),h.setIndex(o),h.computeVertexNormals(),h}function jM(){let n=[],e=pl(9),t=22;for(let i=0;i<t;i++){let s=i/t,r=1.25-s*1.35,a=3.4+(1-Math.abs(s-.45))*1.6,o=Hf(a,r,.9+s*.6,1.5);o.rotateY(i*2.39996+e()*.2),o.translate(0,.1+(1-s)*.5,0),n.push(o)}for(let i=0;i<3;i++){let s=Hf(1.6,1.45,.1,.4);s.rotateY(i*2.1),s.translate(0,.5,0),n.push(s)}return er(n)}_.focus={value:new C};function ZM(n){return n.onBeforeCompile=e=>{e.uniforms.uFocus=_.focus,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}function JM(){let n=O.palms.length,e=new ft(.42,.55,1,9);e.translate(0,.5,0);let t=re(16777215,{map:Oe.trunk.clone()});t.map.repeat.set(2,1),t.map.needsUpdate=!0,_.palmTrunk=new Kt(e,t,n),_.palmCrown=new Kt(jM(),ZM(new Lt({map:Oe.frond,alphaTest:.35,side:Ot})),n);let i=new ws(.38,1),s=i.attributes.position;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)*1.25);_.palmBunch=new Kt(i,re(16777215),n*4),_.palmBasin=new Kt(new Vs(2,14),re(16777215),n),_.palmStack=new Kt(new wt(6,.25,1.2),re(8022586),n),gt(_.palmTrunk,_.scene,Ni>0),gt(_.palmCrown,_.scene,Ni>1,!1),gt(_.palmBunch,_.scene,!1),_.scene.add(_.palmBasin,_.palmStack),_.palmBasin.receiveShadow=!!Ni,ar(!0)}function ar(n){let e=0;O.palms.forEach((t,i)=>{let s=t.age/365,r=.5+Math.max(0,s-2)*.45,a=.75+Math.min(1.3,s/5.5),o=i*2654435761%360*Math.PI/180;n&&(Wt.compose(xi.set(t.x,0,t.z),gi.setFromEuler(fl.set(0,o,0)),Xi.set(1,r,1)),_.palmTrunk.setMatrixAt(i,Wt),Wt.compose(xi.set(t.x,r,t.z),gi.setFromEuler(fl.set((i%7-3)*.015,o,(i%5-2)*.015)),Xi.set(a,a,a)),_.palmCrown.setMatrixAt(i,Wt),gi.setFromAxisAngle(xi.set(1,0,0),-Math.PI/2),Wt.compose(xi.set(t.x,.05,t.z),gi,Xi.set(1,1,1)),_.palmBasin.setMatrixAt(i,Wt),Wt.compose(xi.set(t.x+4.5,.12,t.z+3.9),gi.identity(),Xi.set(.8,1,1)),_.palmStack.setMatrixAt(i,Wt));let c=t.health/100;zn.setRGB(.32+(1-c)*.5,.52+c*.2,.24),_.palmCrown.setColorAt(i,zn),zn.setRGB(t.moisture>.55?.22:.38,t.moisture>.55?.18:.31,.14).lerp(new Ge(.35,.5,.2),Math.min(1,t.weeds/80)),_.palmBasin.setColorAt(i,zn),[...t.ripe.map(h=>h>7?2:1),...t.bunches.filter(h=>h>70).map(()=>0)].slice(0,4).forEach((h,u)=>{let d=o+u*1.6;Wt.compose(xi.set(t.x+Math.cos(d)*.6,r+.15,t.z+Math.sin(d)*.6),gi.identity(),Xi.set(1,1,1)),_.palmBunch.setMatrixAt(e,Wt),_.palmBunch.setColorAt(e,zn.set(h===1?14698778:h===2?9054736:2825506)),e++})}),_.palmBunch.count=e;for(let t of[_.palmCrown,_.palmBasin,_.palmBunch])t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0);if(_.palmTrunk.instanceMatrix.needsUpdate=!0,_.palmStack.instanceMatrix.needsUpdate=!0,n)for(let t of[_.palmCrown,_.palmTrunk,_.palmBasin,_.palmStack])t.computeBoundingSphere();_.palmBunch.computeBoundingSphere()}var pg=9;function KM(){_.plotTiles=[],_.plotCrops=[],_.plotFlood=[],_.plotCropKey=[];let n=Vt/8,e=(()=>{let t=new Ri(1.6,1);t.translate(0,.5,0);let i=t.clone().rotateY(Math.PI/2),s=t.clone().rotateY(Math.PI/4);return er([t,i,s])})();O.plots.forEach((t,i)=>{let s=new Kt(new Ri(n*.99,n*.99).rotateX(-Math.PI/2),re(16777215,{map:Oe.furrow}),64);s.receiveShadow=!!Ni;for(let o=0;o<64;o++){let c=o%8,l=Math.floor(o/8);Wt.makeTranslation(t.x+(c+.5)*n,.05,t.z+(l+.5)*n),s.setMatrixAt(o,Wt)}let r=new Kt(e,new Lt({map:Oe.paddy,alphaTest:.4,side:Ot}),64*pg);_.scene.add(s,r),s.computeBoundingSphere(),_.plotTiles.push(s),_.plotCrops.push(r),_.plotCropKey.push("");let a=Zn(Vt,Vt,re(6000565,{transparent:!0,opacity:.45}),t.x+Vt/2,t.z+Vt/2,.14);if(a.visible=!1,a.receiveShadow=!1,_.plotFlood.push(a),q(Vt+2,.4,1,9271893,t.x+Vt/2,.2,t.z-1),q(1,.4,Vt+2,9271893,t.x-1,.2,t.z+Vt/2),xu(t.id,t.owner==="nbr"?"\u0C2A\u0C4A\u0C30\u0C41\u0C17\u0C41 \u0C2A\u0C4A\u0C32\u0C02":"\u0C15\u0C4C\u0C32\u0C41 \u0C2A\u0C4A\u0C32\u0C02",t.x+4,t.z-2.5,0,2.6,t.owner==="nbr"?"#6d4c41":"#2e7d32"),t.owner!=="nbr"){let o=t.x+Vt/2,c=t.z+1.5;q(1.4,1,.3,5533306,o,.5,c-2.8),_.anchors[`gate_${i}`]={x:o,z:c,name:`Canal gate ${t.id}`}}}),_.tileHL=new pe(new Sa(n*.62,n*.7,4,1).rotateX(-Math.PI/2).rotateY(Math.PI/4),new ei({color:16769126,transparent:!0,opacity:.8,depthWrite:!1})),_.tileHL.visible=!1,_.scene.add(_.tileHL),qi()}function qi(){let n=Vt/8,e=pl(3);O.plots.forEach((t,i)=>{let s=_.plotTiles[i],r=_.plotCrops[i],a=0,o=Math.min(1,t.moisture),c=Lr[t.crop],l=t.crop||"";_.plotCropKey[i]!==l&&c&&(r.material.map=Oe[t.crop]||Oe.paddy,r.material.needsUpdate=!0,_.plotCropKey[i]=l);for(let h=0;h<64;h++){let u=t.soil[h],d=t.sown[h],f=t.cut[h];if(f?zn.setRGB(.72,.62,.38):u>=2?zn.setRGB(.42-o*.16,.3-o*.11,.2-o*.06):u===1?zn.setRGB(.5-o*.16,.38-o*.11,.26-o*.06):zn.setRGB(.62-o*.1,.58-o*.08,.36).lerp(new Ge(.42,.55,.25),Math.min(1,t.weeds/90)),d&&!f&&zn.multiplyScalar(.85),s.setColorAt(h,zn),d&&!f&&c&&(t.stage==="Growing"||t.stage==="Ready")){let p=h%8,b=Math.floor(h/8),m=t.crop==="maize"?2.4:t.crop==="cotton"?1.4:t.crop==="paddy"?1:.6,g=.08+t.growth*m,x=new Ge(1,1,1);t.stage==="Ready"&&(t.crop==="paddy"||t.crop==="maize")?x.setRGB(1.25,1.05,.55):t.growth>.8&&t.crop==="paddy"&&x.setRGB(1.15,1.08,.7),x.lerp(new Ge(.9,.8,.5),(1-t.health/100)*.6);for(let S=0;S<pg;S++){let v=(S%3+.5)/3,A=(Math.floor(S/3)+.5)/3,E=(e()-.5)*.25;Wt.compose(xi.set(t.x+(p+v+E*.3)*n,.05,t.z+(b+A)*n),gi.setFromEuler(fl.set(0,e()*3,0)),Xi.set(n/3*1.05,g,n/3*1.05)),r.setMatrixAt(a,Wt),r.setColorAt(a++,x)}}}r.count=a,s.instanceColor.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),_.plotFlood[i].visible=t.moisture>1||t.gate&&ls()&&t.owner!=="nbr"})}function _u(n,e){if(!n){_.tileHL.visible=!1;return}let t=Vt/8;_.tileHL.visible=!0,_.tileHL.position.set(n.x+(e%8+.5)*t,.2,n.z+(Math.floor(e/8)+.5)*t)}var ml=[12986408,1402304,3046706,15690752,4342338];function mu(n){let e=new Xe,t=re(4545124),i=re(15690752),s=re(1402304);if(n==="cultivator"){q(2.2,.15,.4,t,0,.6,0,e);for(let r=0;r<9;r++){let a=q(.06,.6,.12,2503224,-1+r*.25,.3,r%2?.2:-.1,e);a.rotation.x=-.4}}else if(n==="rotavator")q(2.2,.6,.8,i,0,.5,0,e),q(.4,.5,.4,t,0,.95,.2,e);else if(n==="seeddrill"){q(2.4,.7,.7,s,0,1,0,e);for(let r=0;r<9;r++)q(.05,.7,.05,2503224,-1.1+r*.27,.35,.1,e);Dt(.3,.3,2.4,3622735,0,.3,-.35,10,e).rotation.z=Math.PI/2}else if(n==="sprayer"){Dt(.6,.6,1.2,16635957,0,1.1,0,14,e),q(6,.08,.08,t,0,1,-.6,e);for(let r=0;r<12;r++)q(.04,.2,.04,2503224,-2.8+r*.5,.88,-.6,e)}else if(n==="harvester"){q(2.8,.8,1.2,3046706,0,.6,0,e);let r=Dt(.35,.35,2.6,16635957,0,1,-.4,8,e);r.rotation.z=Math.PI/2,e.userData.reel=r,q(.4,1.6,.4,3046706,.9,1.6,.4,e)}else if(n==="trailer"){q(2,.8,3.2,s,0,1,0,e),q(.1,.1,1.5,2236962,0,.65,2.1,e);let r=Dt(.45,.45,2.3,2236962,0,.45,.2,12,e);r.rotation.z=Math.PI/2;let a=new pe(new ws(.9,0),re(11878430));a.scale.set(1,.5,1.4),a.position.y=1.45,a.visible=!1,e.add(a),e.userData.cargo=a}return e}function QM(){let n=new Xe;_.tractorMat=new Lt({color:ml[0]});let e=_.tractorMat,t=re(2236962);q(1.3,.95,2.4,e,0,1.15,.5,n),q(1.36,.25,.3,10395294,0,1,1.72,n),q(1.5,.25,1.2,e,0,1.6,-.9,n);for(let h of[-1,1]){let u=q(.55,.1,1.4,e,h*.95,1.65,-.95,n);u.rotation.z=h*.2}q(.9,.9,.12,re(10076896,{transparent:!0,opacity:.45}),0,2.25,-.3,n),q(1.6,.1,1.6,e,0,2.8,-.9,n);for(let h of[-.7,.7])for(let u of[-.2,-1.6])q(.07,1.2,.07,t,h,2.2,u,n);q(.6,.55,.6,re(4073251),0,1.95,-1.15,n),Dt(.04,.05,1.3,3355443,.45,2.1,1.2,6,n),n.userData.steer=[];let i=(h,u,d,f)=>{let p=f>0,b=p?new Xe:n;p&&(b.position.set(d,h,f),n.add(b),n.userData.steer.push(b));let m=new pe(new ft(h,h,u,16),re(16777215,{map:Oe.tyre}));m.rotation.z=Math.PI/2,p||m.position.set(d,h,f),gt(m,b);let g=new pe(new ft(h*.5,h*.5,u+.02,10),re(16635957));return g.rotation.z=Math.PI/2,g.position.copy(m.position),gt(g,b),m};n.userData.wheels=[i(.85,.5,-.95,-1),i(.85,.5,.95,-1),i(.45,.3,-.72,1.4),i(.45,.3,.72,1.4)];let s=nr({shirt:16119285});s.position.set(0,1.1,-1.1),s.userData.legs.forEach(h=>h.rotation.x=-1.4),s.visible=!1,n.add(s),n.userData.driver=s,n.userData.impl={};for(let h of["cultivator","rotavator","seeddrill","sprayer","trailer"]){let u=mu(h);u.position.set(0,0,h==="trailer"?-4.2:-2.5),u.visible=!1,n.add(u),n.userData.impl[h]=u}let r=mu("harvester");r.position.set(0,0,2.6),r.visible=!1,n.add(r),n.userData.impl.harvester=r,_.tractor=n,_.scene.add(n),_.parked={};let a=30;for(let h of["cultivator","rotavator","seeddrill","sprayer","harvester"]){let u=mu(h);u.position.set(a,0,-1),u.rotation.y=Math.PI/2,u.visible=!1,_.scene.add(u),_.parked[h]=u,a+=3.2}let o=mu("trailer");o.position.set(24,0,6),o.rotation.y=Math.PI/2,_.scene.add(o),_.parked.trailer=o;let c=60,l=new Ct;l.setAttribute("position",new wn(new Float32Array(c*3),3)),_.dust=new Mr(l,new zs({color:10914404,size:.5,transparent:!0,opacity:.55,depthWrite:!1})),_.dust.userData={life:new Float32Array(c),i:0},_.scene.add(_.dust)}function mg(n,e){let t=_.dust,i=t.geometry.attributes.position.array,s=t.userData,r=s.i++%s.life.length;i[r*3]=n+(Math.random()-.5)*2,i[r*3+1]=.3,i[r*3+2]=e+(Math.random()-.5)*2,s.life[r]=1}function eS(n){let e=_.dust,t=e.geometry.attributes.position.array,i=e.userData;for(let s=0;s<i.life.length;s++){if(i.life[s]<=0){t[s*3+1]=-50;continue}i.life[s]-=n*.7,t[s*3+1]+=n*1.2}e.geometry.attributes.position.needsUpdate=!0}function tS(){_.player=nr({}),_.scene.add(_.player),_.ring=new pe(new Sa(1.1,1.35,24).rotateX(-Math.PI/2),new ei({color:16769126,transparent:!0,opacity:.85})),_.ring.visible=!1,_.scene.add(_.ring)}function nS(){let e=new Ct,t=new Float32Array(2500*3);for(let i=0;i<2500;i++)t[i*3]=(Math.random()-.5)*80,t[i*3+1]=Math.random()*40,t[i*3+2]=(Math.random()-.5)*80;e.setAttribute("position",new wn(t,3)),_.rain=new Mr(e,new zs({color:11191517,size:.12,transparent:!0,opacity:.7})),_.rain.visible=!1,_.scene.add(_.rain)}var ir=n=>new Ge(n),sr={dayTop:ir(4162508),dayHor:ir(13623530),duskTop:ir(3689082),duskHor:ir(15900774),nightTop:ir(396056),nightHor:ir(1713728),rainTop:ir(6122102),rainHor:ir(10134700)};function zf(n,e,t,i){let{doy:s}=os(Fe()),r=pf(s),a=qn(),o=Math.min(1,Math.max(0,(a-r.rise+.5)/1.2))*Math.min(1,Math.max(0,(r.set+.5-a)/1.2)),c=(a-r.rise)/(r.set-r.rise)*Math.PI,l=Math.cos(c),h=Math.sin(c);_.sun.position.set(e.x+l*120,Math.max(10,h*160),e.z-50),_.sun.target.position.set(e.x,0,e.z);let u=O.weather.cloud,d=Math.max(0,1-Math.abs(a-r.set)/1,1-Math.abs(a-r.rise)/1);_.sun.intensity=(.3+1.9*o)*(1-u*.5),_.sun.color.setRGB(1,.92-d*.25,.82-d*.4),_.hemi.intensity=.5+.8*o;let f=sr.nightTop.clone().lerp(sr.dayTop,o).lerp(sr.duskTop,d*.6*o).lerp(sr.rainTop,u*.7*o),p=sr.nightHor.clone().lerp(sr.dayHor,o).lerp(sr.duskHor,d*.8*Math.max(o,.3)).lerp(sr.rainHor,u*.6*o);_.skyMat.uniforms.top.value.copy(f),_.skyMat.uniforms.hor.value.copy(p),_.skyMat.uniforms.sunDir.value.set(l,h,-.3),_.skyMat.uniforms.glow.value=1-u*.7,_.scene.fog.color.copy(p);let b=i||e;_.sky.position.set(b.x,0,b.z),_.stars.position.copy(_.sky.position),_.stars.material.opacity=Math.max(0,1-o*3)*(1-u);let m=performance.now()/1e3;for(let g of _.clouds)g.position.x+=n*(3+O.weather.wind*.3),g.position.x>750&&(g.position.x=-650),g.material.opacity=(.35+u*.6)*(.25+o*.75),g.material.color.setScalar(.5+o*.5-u*.2);if(_.birds.visible=o>.5&&!t,_.birds.visible&&(_.birds.position.set(e.x+Math.cos(m*.05)*120,35+Math.sin(m*.3)*4,e.z+Math.sin(m*.05)*120),_.birds.rotation.y=-m*.05,_.birds.children.forEach((g,x)=>g.scale.y=.6+Math.sin(m*8+x)*.5)),_.rain.visible=t,t){_.rain.position.set(e.x,0,e.z);let g=_.rain.geometry.attributes.position.array;for(let x=1;x<g.length;x+=3)g[x]-=n*28,g[x]<0&&(g[x]+=40);_.rain.geometry.attributes.position.needsUpdate=!0}for(let g of["palm","mos"]){let x=Qs(g),S=O.pumps[g];_.pumpLamps[g].material.color.set(S.broken?16724016:x?3211104:5583667);let v=_.cisterns[g];v.position.y=x?.75+Math.sin(m*3)*.03:Math.max(.1,v.position.y-n*.05),_.streams[g].visible=x,x&&(_.streams[g].scale.x=1+Math.sin(m*20)*.1)}return _.valveWheels&&(_.valveWheels.valve_palm0.material.color.set(O.pumps.palm.valves[0]?3046706:13840175),_.valveWheels.valve_palm1.material.color.set(O.pumps.palm.valves[1]?3046706:13840175),_.valveWheels.valve_mos.material.color.set(O.pumps.mos.valves[0]?3046706:13840175)),_.canalWater.material.opacity=ls()?.92:.3,ls()&&(_.canalTex.offset.x-=n*.15),_.flag&&(_.flag.rotation.y=Math.sin(m*2)*.3),eS(n),GM(n,m,o),kM(n,m),_.tractor.userData.impl.harvester.visible&&(_.tractor.userData.impl.harvester.userData.reel.rotation.x+=n*4),_.sun.castShadow&&_.sun.shadow.camera.updateProjectionMatrix(),o}var $f={};Ap($f,{CAST:()=>gl,CHAPTERS:()=>xl,chapter:()=>Fa,check:()=>Ua,daily:()=>yl,ev:()=>pt,goalProgress:()=>vu,initStory:()=>Wf,ramuluUnlocked:()=>bu,storyState:()=>yi});var gl={narrator:{name:"Story",role:"",icon:"\u{1F4DC}",color:"#8d6e63"},ravi:{name:"Ravi (you)",role:"",icon:"\u{1F9D1}\u{1F3FD}\u200D\u{1F33E}",color:"#f9a825"},sujatha:{name:"Sujatha",role:"your wife",icon:"\u{1F469}\u{1F3FD}",color:"#c2185b"},ramulu:{name:"Ramulu",role:"farmhand \xB7 worked 30 years with your father",icon:"\u{1F474}\u{1F3FD}",color:"#6d4c41"},swapna:{name:"Swapna madam",role:"Agriculture Extension Officer",icon:"\u{1F469}\u{1F3FD}\u200D\u{1F4BC}",color:"#2e7d32"},mallesh:{name:"Mallesh",role:"neighbour farmer",icon:"\u{1F468}\u{1F3FD}\u200D\u{1F33E}",color:"#1565c0"},rao:{name:"Rao garu",role:"Grameen Bank manager",icon:"\u{1F468}\u{1F3FD}\u200D\u{1F4BC}",color:"#37474f"}},jt=(n,e)=>({who:n,text:e}),xl=[{id:"home",title:"Homecoming",te:"\u0C07\u0C02\u0C1F\u0C3F\u0C15\u0C3F \u0C24\u0C3F\u0C30\u0C3F\u0C17\u0C3F",intro:[jt("narrator","After eight years in an IT office in Hyderabad, Ravi has come home to the village near Mahabubnagar. His father Narsimha passed away last month. He left 13 acres, a leased canal field and a \u20B93,00,000 loan at the Grameen Bank."),jt("sujatha","Three generations lived on this land, Ravi. Appa wanted to see the palms bear fruit. Let us light the deepam for him first."),jt("ramulu","Chinna dora, welcome home. The palms have orange bunches and the mosambi is ripe. Come to the cattle shed. I will show you everything your father showed me.")],goals:[{id:"pooja",ev:"pooja",need:1,text:"Light the deepam in the pooja room"},{id:"ramulu",ev:"talk_ramulu",need:1,text:"Talk to Ramulu near the cattle shed"},{id:"mos",ev:"pick_mos",need:3,text:"Pick fruit from 3 ripe mosambi trees"},{id:"ffb",ev:"cut_ffb",need:5,text:"Cut 5 ripe palm bunches with the pole"}],outro:[jt("ramulu","Your hands remember, dora! Your father would be smiling. From now on you can give me a job every morning. Just find me at the shed.")],reward:{msg:"Ramulu now takes daily jobs from you."}},{id:"market",title:"To the Market",te:"\u0C38\u0C02\u0C24\u0C15\u0C41",intro:[jt("mallesh",'Ravi! Good to see you back. Cut bunches lose oil every hour. Take them to the Oil Palm Collection Centre today, or the weighbridge pays for "low-grade".'),jt("ramulu","Hitch the trailer at the rack beside the garage, then back it up to the store and load. The village is east along the main road.")],goals:[{id:"load",ev:"load_trailer",need:1,text:"Hitch the trailer and load produce at the store"},{id:"ffb",ev:"sell_ffb",need:1,text:"Sell FFB at the Oil Palm Collection Centre"},{id:"mos",ev:"sell_mos",need:1,text:"Sell mosambi at the Fruit Centre"},{id:"chai",ev:"chai",need:1,text:"Have a chai at the tea stall and hear the village news"}],outro:[jt("mallesh","Ha! First sale, first chai. Now you are a real farmer. Next comes the hard part: water.")],reward:{cash:0,items:{groceries:6},msg:"Mallesh's wife sent 6 bags of groceries home with you."}},{id:"water",title:"Water is Life",te:"\u0C28\u0C40\u0C30\u0C47 \u0C2A\u0C4D\u0C30\u0C3E\u0C23\u0C02",intro:[jt("ramulu","In this black soil a palm drinks 200 litres a day in summer. Your father ran the motors at dawn, when the power comes. Start the pump at the pump house and open the valve wheels in the field. Green means open."),jt("ramulu","Some trees at the edge never get enough. Carry water to them in the can. And dora, give me a job. Old hands are no good idle.")],goals:[{id:"pump",ev:"pump_on",need:1,text:"Start a borewell pump at a pump house"},{id:"valve",ev:"valve",need:1,text:"Turn a valve wheel by hand in the field"},{id:"water",ev:"water_tree",need:3,text:"Water 3 trees with the water can"},{id:"assign",ev:"assign_ramulu",need:1,text:"Give Ramulu a job for the day"}],outro:[jt("sujatha","The palms look happier already. Swapna madam from the Rythu Vedika asked about you. She helps every farmer in the mandal.")],reward:{msg:"The village now talks about the new young farmer."}},{id:"learn",title:"Learning the Land",te:"\u0C2D\u0C42\u0C2E\u0C3F\u0C28\u0C3F \u0C28\u0C47\u0C30\u0C4D\u0C1A\u0C41\u0C15\u0C4B\u0C35\u0C21\u0C02",intro:[jt("swapna","Namaskaram Ravi garu. Narsimha garu was a careful farmer. Mosambi needs nitrogen and potash in splits, and oil palm is hungry for potash. Come to the Rythu Vedika, and I will tell you what this season needs.")],goals:[{id:"advice",ev:"advice",need:1,text:"Ask Swapna madam for advice at the Rythu Vedika"},{id:"buy",ev:"buy_input",need:1,text:"Buy fertilizer or seed at the fertilizer shop"},{id:"fert",ev:"fert_tree",need:5,text:"Fill the fertilizer bag and feed 5 trees"},{id:"milk",ev:"milk",need:1,text:"Milk the buffalo (or ask Sujatha to)"}],outro:[jt("swapna","Very good. Now the leased canal land. Kharif or rabi, a field ploughed on time gives double. If you have no tractor implement, the Custom Hiring Centre rents them by the day.")],reward:{items:{urea:50},msg:"Swapna madam arranged a 50 kg urea bag under the soil-health scheme."}},{id:"ground",title:"Breaking Ground",te:"\u0C26\u0C41\u0C15\u0C4D\u0C15\u0C3F \u0C26\u0C41\u0C28\u0C4D\u0C28\u0C21\u0C02",intro:[jt("ramulu","In my time we ploughed with bullocks from dawn to dusk. Today you sit on 45 horsepower! Rent a cultivator, lower it on the field and drive in straight lines. Turn at the end of each strip.")],goals:[{id:"dig",ev:"dig",need:2,text:"Dig 2 field patches by hand with the hoe"},{id:"rent",ev:"rent_mach",need:1,text:"Rent or buy an implement at the tractor showroom"},{id:"plough",ev:"plough",need:40,text:"Plough 40 field patches with the tractor"},{id:"sow",ev:"sow",need:20,text:"Sow 20 patches (seed bag or seed drill)"}],outro:[jt("mallesh","I saw your furrows from the road, straight as a ruler! Listen, my own tractor has broken down. Can you help me?")],reward:{cash:5e3,msg:"Agri department incentive for timely sowing: \u20B95,000."}},{id:"help",title:"A Helping Hand",te:"\u0C1A\u0C47\u0C2F\u0C42\u0C24",intro:[jt("mallesh","The Rythu Vedika has a job board. Neighbours post ploughing and harvest work there and pay well. Take one of mine. Helping each other is how a village survives.")],goals:[{id:"take",ev:"take_job",need:1,text:"Accept a job on the Rythu Vedika job board"},{id:"done",ev:"job_done",need:1,text:"Finish the neighbour's field job"}],outro:[jt("rao","Ravi garu, people in the bank speak well of you. Your KCC loan is still open, though. Show me a good harvest and we will talk about clearing it.")],reward:{msg:"Your reputation in the village grows."}},{id:"harvest",title:"Harvest Season",te:"\u0C2A\u0C02\u0C1F \u0C15\u0C3E\u0C32\u0C02",intro:[jt("sujatha","When the crop is ready, every day in the field counts. Cut it with the sickle or rent the harvester, then sell at the Market Yard. Bathukamma will be sweeter this year.")],goals:[{id:"reap",ev:"reap",need:20,text:"Harvest 20 field patches"},{id:"sell",ev:"sell_crop",need:1,text:"Sell a field crop at the Market Yard"},{id:"rev",test:n=>n.stats.revenue>=3e5,text:"Reach \u20B93,00,000 in total sales",prog:n=>`\u20B9${Ii(n.stats.revenue)}`}],outro:[jt("rao","The numbers look healthy. Clear the loan, Ravi garu, and the Collector's office will hear about you.")],reward:{cash:0,msg:"The bank offers a lower interest rate for good repayment."}},{id:"free",title:"Debt Free",te:"\u0C30\u0C41\u0C23 \u0C35\u0C3F\u0C2E\u0C41\u0C15\u0C4D\u0C24\u0C3F",intro:[jt("sujatha","Appa carried that loan for years. Let us close it and stand on our own feet.")],goals:[{id:"loan",test:n=>n.loan<=0,text:"Repay the whole KCC loan at the Grameen Bank",prog:n=>`\u20B9${Ii(n.loan)} left`},{id:"save",test:n=>n.cash>=5e5,text:"Save \u20B95,00,000 cash",prog:n=>`\u20B9${Ii(n.cash)}`}],outro:[jt("swapna","Ravi garu! The District Collector has chosen you for the Uttama Rythu award: Best Farmer of the mandal!"),jt("sujatha","Appa's land is free and green again. This is only the beginning."),jt("narrator","Main story complete. The farm is yours to grow: buy every machine, master the bahar, and keep the palms heavy with fruit.")],reward:{cash:5e4,msg:"Uttama Rythu award: \u20B950,000 and a shawl from the Collector."}}],iS=[{id:"pooja",ev:"pooja",need:1,text:"Light the deepam"},{id:"milk",ev:"milk",need:1,text:"Milk the buffalo"},{id:"eat",ev:"eat",need:1,text:"Eat a proper meal"},{id:"ffb",ev:"cut_ffb",need:6,text:"Cut 6 palm bunches"},{id:"water",ev:"water_tree",need:2,text:"Water 2 trees by hand"},{id:"weed",ev:"weed",need:2,text:"Weed 2 tree basins"},{id:"sell",ev:"sell_any",need:1,text:"Sell produce in the village"},{id:"assign",ev:"assign_ramulu",need:1,text:"Give Ramulu a job"},{id:"mos",ev:"pick_mos",need:2,text:"Pick 2 mosambi trees"}],kr={say:()=>{},toast:()=>{},changed:()=>{}};function Wf(n){kr=n}function yi(){let n=O;return n.story||(n.story={ch:0,c:{},introSeen:-1,finished:!1,daily:null}),n.story}var Fa=()=>{let n=yi();return n.finished?null:xl[n.ch]};function Vf(n,e){return n.test?n.test(O):(e.c[n.id]||0)>=n.need}function vu(n){let e=yi();if(n.test)return{done:n.test(O),label:n.prog?n.prog(O):""};let t=Math.min(n.need,e.c[n.id]||0);return{done:t>=n.need,label:n.need>1?`${t}/${n.need}`:""}}function yl(){let n=yi(),e=Fe();if(!n.daily||n.daily.day!==e){let t=iS.filter(r=>r.id!=="assign"||n.ch>=1),i=[],s=e*7919;for(;i.length<3;){s=s*48271%2147483647;let r=t[s%t.length];i.includes(r)||i.push(r)}n.daily={day:e,list:i.map(r=>({id:r.id,ev:r.ev,need:r.need,text:r.text,n:0})),claimed:!1}}return n.daily}function pt(n,e=1){let t=yi(),i=Fa();if(i)for(let r of i.goals)r.ev===n&&!Vf(r,t)&&(t.c[r.id]=(t.c[r.id]||0)+e,Vf(r,t)&&kr.toast(`\u2714 ${r.text}`,1));let s=yl();for(let r of s.list)r.ev===n&&r.n<r.need&&(r.n=Math.min(r.need,r.n+e),r.n>=r.need&&kr.toast(`\u2714 Chore done: ${r.text}`,1));!s.claimed&&s.list.every(r=>r.n>=r.need)&&(s.claimed=!0,O.player.energy=Math.min(100,O.player.energy+15),pi(1e3,"General","Daily chores bonus"),kr.toast("All of today's chores done! Sujatha is proud: +15 energy, \u20B91,000 saved from the household budget.",1)),Ua(),kr.changed()}function Ua(){let n=yi(),e=Fa();if(e){if(n.introSeen<n.ch){n.introSeen=n.ch,kr.say(e.intro,`Chapter ${n.ch+1} \xB7 ${e.title}`,e.te);return}if(e.goals.every(t=>Vf(t,n))){let t=e.reward||{};if(t.cash&&pi(t.cash,"General",`Story reward: ${e.title}`),t.items)for(let[i,s]of Object.entries(t.items))en(i,s);n.ch++,n.c={},n.ch>=xl.length&&(n.finished=!0),kr.say([...e.outro,jt("narrator",`Chapter complete: ${e.title}. ${t.msg||""}`)],`Chapter ${n.ch} complete`,e.te,!0)}}}var bu=()=>yi().ch>=1||yi().finished;var oe=null,Xf,Ls,Ds,Gr,Mt={musicVol:.55,sfxVol:.8,on:!0,mood:"day",files:{},fileEl:null,started:!1},jf=Mt;function _g(n){var o,c,l;if(Object.assign(Mt,{musicVol:(o=n.musicVol)!=null?o:.55,sfxVol:(c=n.sfxVol)!=null?c:.8,on:(l=n.music)!=null?l:!0}),oe)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;oe=new e,Xf=oe.createGain(),Xf.connect(oe.destination);let t=oe.createDynamicsCompressor();t.connect(Xf),Ls=oe.createGain(),Ls.connect(t),Ds=oe.createGain(),Ds.connect(t);let i=oe.createConvolver(),s=oe.sampleRate*1.6,r=oe.createBuffer(2,s,oe.sampleRate);for(let h=0;h<2;h++){let u=r.getChannelData(h);for(let d=0;d<s;d++)u[d]=(Math.random()*2-1)*Math.pow(1-d/s,3)}i.buffer=r,Mt.rev=oe.createGain(),Mt.rev.gain.value=.28,Mt.rev.connect(i),i.connect(Ls),Gr=oe.createBuffer(1,oe.sampleRate*2,oe.sampleRate);let a=Gr.getChannelData(0);for(let h=0;h<a.length;h++)a[h]=Math.random()*2-1;Zf(),sS(),setInterval(lS,90),fS()}function vg(){oe&&oe.state!=="running"&&oe.resume()}function Zf(){oe&&(Ls.gain.setTargetAtTime(Mt.on?Mt.musicVol*.9:0,oe.currentTime,.3),Ds.gain.setTargetAtTime(Mt.sfxVol,oe.currentTime,.1),Mt.fileEl&&(Mt.fileEl.volume=Mt.on?Mt.musicVol:0))}function sS(){for(let n of["day","evening","night"]){let e=new Audio;e.preload="auto",e.loop=!0,e.src=`music/${n}.mp3`,e.addEventListener("canplaythrough",()=>{Mt.files[n]=e},{once:!0}),e.addEventListener("error",()=>{},{once:!0})}}function bg(n){if(n===Mt.mood&&Mt.started)return;Mt.mood=n,Mt.started=!0,Mt.fileEl&&(Mt.fileEl.pause(),Mt.fileEl=null);let e=Mt.files[n];e&&(Mt.fileEl=e,e.currentTime=0,e.volume=Mt.on?Mt.musicVol:0,e.play().catch(()=>{}))}var Mu=146.83,rS=[0,2,4,7,9],aS=n=>Mu*Math.pow(2,n/12),_l=0,qf=0,or=[],Yf=0,vl=7,bl=null,oS={day:100,evening:84,night:64,festival:118};function lS(){if(!oe||oe.state!=="running"||!Mt.on||Mt.fileEl)return;let n=60/oS[Mt.mood]/2;for(_l<oe.currentTime&&(_l=oe.currentTime+.05),bl||cS();_l<oe.currentTime+.3;)hS(qf,_l,n),_l+=n,qf=(qf+1)%16}function cS(){bl=[];for(let[n,e]of[[Mu/2,.05],[Mu*.75,.03],[Mu,.035]]){let t=oe.createOscillator(),i=oe.createBiquadFilter(),s=oe.createGain(),r=oe.createOscillator(),a=oe.createGain();t.type="sawtooth",t.frequency.value=n,i.type="lowpass",i.frequency.value=700,i.Q.value=3,r.frequency.value=.07+Math.random()*.05,a.gain.value=300,r.connect(a),a.connect(i.frequency),s.gain.value=e,t.connect(i),i.connect(s),s.connect(Ls),s.connect(Mt.rev),t.start(),r.start(),bl.push(s)}}function hS(n,e,t){let i=Mt.mood,s=i==="night";if(bl&&n===0&&bl.forEach((a,o)=>a.gain.setTargetAtTime((s?.6:1)*[.05,.03,.035][o],e,1)),s)n===0&&gg(e,.35);else{let a=[0,3,6,8,11,14],o=[2,5,7,10,13,15];a.includes(n)&&gg(e,n===0||n===8?1:.7),o.includes(n)&&(i!=="evening"||n%4===2)&&xg(e,.35+Math.random()*.2),i==="festival"&&n%2===1&&xg(e,.2)}Yf>=or.length&&uS();let r=or[Yf++];r&&r.on&&dS(e,aS(r.s+12),t*r.len*.95,s?.09:.13,r.glide)}function uS(){or=[];let n=16,e=0,t=Math.random()<(Mt.mood==="night"?.45:.2);for(;e<n;){let i=[1,1,2,2,3,4][Math.floor(Math.random()*6)];if(t&&e>8){or.push({on:!1}),e++;continue}let s=[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)];vl=Math.max(-5,Math.min(14,vl+s));let r=Math.floor(vl/5),a=rS[(vl%5+5)%5]+r*12;or.push({on:!0,s:a,len:i,glide:Math.random()<.25});for(let o=1;o<i;o++)or.push(null);e+=i}or=or.slice(0,n),Yf=0,Math.random()<.3&&(vl=7)}function dS(n,e,t,i,s){let r=oe.createOscillator(),a=oe.createOscillator(),o=oe.createGain(),c=oe.createOscillator(),l=oe.createGain();r.type="sine",a.type="triangle",r.frequency.value=e,a.frequency.value=e*2,s&&(r.frequency.setValueAtTime(e*.94,n),r.frequency.exponentialRampToValueAtTime(e,n+.12)),c.frequency.value=5.2,l.gain.value=e*.012,c.connect(l),l.connect(r.frequency);let h=oe.createGain();h.gain.value=.12,a.connect(h),h.connect(o);let u=oe.createBufferSource(),d=oe.createBiquadFilter(),f=oe.createGain();u.buffer=Gr,d.type="bandpass",d.frequency.value=e*2,d.Q.value=2,f.gain.value=.05,u.connect(d),d.connect(f),f.connect(o),o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(i,n+.06),o.gain.setTargetAtTime(i*.8,n+.1,.2),o.gain.setTargetAtTime(0,n+t,.08),r.connect(o),o.connect(Ls),o.connect(Mt.rev);for(let p of[r,a,c,u])p.start(n),p.stop(n+t+.5)}function gg(n,e){let t=oe.createOscillator(),i=oe.createGain();t.frequency.setValueAtTime(140,n),t.frequency.exponentialRampToValueAtTime(52,n+.18),i.gain.setValueAtTime(.5*e,n),i.gain.exponentialRampToValueAtTime(.001,n+.35),t.connect(i),i.connect(Ls),t.start(n),t.stop(n+.4);let s=oe.createBufferSource(),r=oe.createBiquadFilter(),a=oe.createGain();s.buffer=Gr,r.type="lowpass",r.frequency.value=900,a.gain.setValueAtTime(.18*e,n),a.gain.exponentialRampToValueAtTime(.001,n+.08),s.connect(r),r.connect(a),a.connect(Ls),s.start(n,Math.random()),s.stop(n+.1)}function xg(n,e){let t=oe.createBufferSource(),i=oe.createBiquadFilter(),s=oe.createGain();t.buffer=Gr,i.type="bandpass",i.frequency.value=2200+Math.random()*600,i.Q.value=1.4,s.gain.setValueAtTime(.35*e,n),s.gain.exponentialRampToValueAtTime(.001,n+.07),t.connect(i),i.connect(s),s.connect(Ls),t.start(n,Math.random()),t.stop(n+.09)}function Yi(n,e,t,i,s="bandpass",r=oe.currentTime){let a=oe.createBufferSource(),o=oe.createBiquadFilter(),c=oe.createGain();a.buffer=Gr,o.type=s,o.frequency.value=n,o.Q.value=e,c.gain.setValueAtTime(i,r),c.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o),o.connect(c),c.connect(Ds),a.start(r,Math.random()),a.stop(r+t+.05)}function Fi(n,e,t,i,s="sine",r=oe.currentTime){let a=oe.createOscillator(),o=oe.createGain();a.type=s,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+t),o.gain.setValueAtTime(i,r),o.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o),o.connect(Ds),a.start(r),a.stop(r+t+.05)}var xn={step(n){oe&&Yi(n?500:900,.8,.07,.07)},hoe(){oe&&(Fi(180,60,.15,.25,"triangle"),Yi(700,.7,.18,.25))},cut(){oe&&(Yi(3500,1.5,.14,.18,"highpass"),Yi(1500,1,.1,.1))},chop(){oe&&(Fi(220,90,.1,.3,"square"),Yi(1200,1,.2,.2))},thud(){oe&&(Fi(120,40,.3,.4),Yi(300,.7,.3,.2,"lowpass"))},pour(){if(oe)for(let n=0;n<6;n++)Yi(800+Math.random()*1500,3,.25,.08,"bandpass",oe.currentTime+n*.12)},spray(){oe&&Yi(5e3,.5,.6,.12,"highpass")},pick(){oe&&(Fi(500,300,.06,.12,"triangle"),Yi(1500,2,.05,.08))},coin(){oe&&(Fi(1320,1320,.12,.15,"square"),Fi(1980,1980,.25,.12,"square",oe.currentTime+.08))},click(){oe&&Fi(900,700,.04,.08,"triangle")},sow(){if(oe)for(let n=0;n<5;n++)Yi(4e3,2,.05,.06,"bandpass",oe.currentTime+n*.06)},switch(){oe&&(Fi(300,280,.05,.3,"square"),Yi(2e3,1,.05,.2))},bad(){oe&&Fi(300,180,.25,.15,"sawtooth")},moo(){if(!oe)return;let n=oe.currentTime,e=oe.createOscillator(),t=oe.createBiquadFilter(),i=oe.createGain();e.type="sawtooth",e.frequency.setValueAtTime(120,n),e.frequency.linearRampToValueAtTime(150,n+.4),e.frequency.linearRampToValueAtTime(100,n+1.2),t.type="lowpass",t.frequency.value=600,i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.12,n+.2),i.gain.linearRampToValueAtTime(0,n+1.3),e.connect(t),t.connect(i),i.connect(Ds),e.start(n),e.stop(n+1.4)}},Is={};function yg(n,e,t){let i=oe.createBufferSource();i.buffer=Gr,i.loop=!0;let s=oe.createBiquadFilter();s.type=e,s.frequency.value=n,s.Q.value=t||.7;let r=oe.createGain();return r.gain.value=0,i.connect(s),s.connect(r),r.connect(Ds),i.start(),{g:r,f:s}}function fS(){let n=oe.createOscillator(),e=oe.createOscillator(),t=oe.createBiquadFilter(),i=oe.createGain(),s=oe.createOscillator(),r=oe.createGain();n.type="sawtooth",e.type="square",t.type="lowpass",t.frequency.value=380,i.gain.value=0,s.frequency.value=14,r.gain.value=.4,s.connect(r);let a=oe.createGain();a.gain.value=.6,r.connect(a.gain),n.connect(t),e.connect(t),t.connect(a),a.connect(i),i.connect(Ds),n.start(),e.start(),s.start(),Is.engine={o1:n,o2:e,g:i,am:s};let o=oe.createOscillator(),c=oe.createGain();o.type="sawtooth",o.frequency.value=100;let l=oe.createBiquadFilter();l.type="lowpass",l.frequency.value=300,c.gain.value=0,o.connect(l),l.connect(c),c.connect(Ds),o.start(),Is.pump={g:c},Is.rain=yg(1200,"lowpass"),Is.wind=yg(400,"lowpass")}function Mg(n){if(!oe||!Is.engine)return;let e=oe.currentTime,t=Is.engine,i=n.engine?.35+Math.min(1,Math.abs(n.speed)/8)*.65+(n.load?.15:0):0;if(t.o1.frequency.setTargetAtTime(38+i*55,e,.2),t.o2.frequency.setTargetAtTime(38.6+i*55,e,.2),t.am.frequency.setTargetAtTime(9+i*16,e,.2),t.g.gain.setTargetAtTime(n.engine?.09+i*.08:0,e,.25),Is.pump.g.gain.setTargetAtTime(n.pump*.05,e,.4),Is.rain.g.gain.setTargetAtTime(n.rain?.22:0,e,1),Is.wind.g.gain.setTargetAtTime(.015+n.wind*.06,e,1),n.outdoors&&Math.random()<(n.day?.04:.08))if(n.day){let s=2200+Math.random()*1800,r=2+Math.floor(Math.random()*4);for(let a=0;a<r;a++)Fi(s,s*(.7+Math.random()*.6),.08+Math.random()*.06,.03,"sine",e+a*.11)}else{for(let s=0;s<6;s++)Fi(4300,4200,.025,.012,"sine",e+s*.045);Math.random()<.15&&Fi(300,200,.12,.03,"sine",e+.4)}n.nearCattle&&Math.random()<.002&&xn.moo()}var{ITEMS:qe,CROPS:Jt,TOOLS:fs,MACHINES:tn,fmtMoney:et,clamp:Kn}=ll,Ue=n=>document.querySelector(n),_e=()=>O,wl=n=>`grameen_slot${n}`,Le=Object.assign({quality:1,speed:1,ui:1,musicVol:.55,sfxVol:.8,music:!0,sfx:!0,sens:1,tctl:"wheel"},JSON.parse(localStorage.getItem("grameen_settings")||"{}")),Hr=()=>localStorage.setItem("grameen_settings",JSON.stringify(Le)),Tu=null,Ln="menu",Pt=null,bi=null,lt=!1,Ft=0,Ze={yaw:0,pitch:.35,dist:8,mapX:60,mapZ:0,mapH:260},Su=0,wu=0,ip=-1,Bt=null,cp=null,dr="hands",In=null,Sg=0,wg=0,yn={id:null,x:0,y:0,ox:0,oy:0},Qt={id:null,x:0,y:0},zr={d:0},Zt={},Jn={villagers:[],workers:[],family:null,ramulu:null};document.documentElement.style.setProperty("--ui",Le.ui);var hp=()=>({musicVol:Le.musicVol,sfxVol:Le.sfx?Le.sfxVol:0,music:Le.music,on:Le.music});function Pg(){Object.assign(jf,hp()),Zf(),Hr()}Object.assign(jf,hp());Fr.notify=(n,e)=>{Ln==="play"&&ce(n,e)};Fr.money=n=>{if(Ln!=="play")return;let e=document.createElement("div");e.className="money "+(n>=0?"up":"down"),e.textContent=(n>=0?"+\u20B9":"\u2212\u20B9")+et(Math.abs(n)),Ue("#hud").appendChild(e),setTimeout(()=>e.remove(),1800),n>0&&xn.coin()};var Ig=()=>{_g(hp()),vg()};window.addEventListener("pointerdown",Ig,{capture:!0});window.addEventListener("keydown",Ig,{capture:!0});Wf({say:(n,e,t,i)=>Au(n,e,t,i),toast:(n,e)=>ce(n,e),changed:()=>_i()});Eu();function Jf(n,e,t=0){if(n)kf(e||"Grameen Farm");else{let i=localStorage.getItem(wl(t));if(!i)return ce("No saved game in that slot.",2);yf(Bf(JSON.parse(i)))}Ue("#menu").classList.add("hidden"),lr=null,_.renderer?(rr(!0),ar(!0),qi()):(cg(Ue("#c"),Le.quality),US(),window.addEventListener("resize",pS),requestAnimationFrame(Lg)),Ln="play",Pt=null,bi=null,lt=!1,Ft=0,Ze.yaw=0,In=null,dr="hands",Ue("#panel").classList.add("hidden"),Ue("#dialog").classList.add("hidden"),Ue("#work").classList.add("hidden"),_.player.position.set(_e().player.x,.3,_e().player.z),_.player.rotation.y=_e().player.ry,mi(_.player,null),Ml(),ji(),ip=Fe(),rr(!1),ar(!1),qi(),cr(),up(),Ue("#hud").classList.remove("hidden"),Ue("#controls").classList.remove("hidden"),ai(),yi(),yl(),n&&(Tu=()=>cn("How to play",`<p>You wake at 6:00 AM in your farmhouse near Mahabubnagar, Telangana. Everything here is done <b>with your own hands</b> or with your machines.</p>
    <ul><li><b>Move:</b> left thumb. <b>Look:</b> drag the right side. <b>Pinch</b> to zoom.</li>
    <li><b>Tools</b> (bottom bar): hoe, sickle, water can, palm pole, fertilizer bag, seed bag. Pick one, walk up to a tree or a field patch and press the green button \u2013 you will see yourself working.</li>
    <li>Fill the fertilizer and seed bags at the <b>store</b> (west of the house) and the water can at any tap, cistern or the canal.</li>
    <li>The <b>tractor</b> is at the garage. Hitch the trailer or an implement at the rack, lower it with the button and drive over a field.</li>
    <li><b>FARM</b> = your phone/office. <b>MAP</b> = quick travel.</li></ul>
    <p>First jobs: pick the <b>ripe mosambi</b> (east of the house), cut <b>orange palm bunches</b> with the pole (north), load them into the trailer and sell in the village. FFB spoils within a day!</p>`)),setTimeout(()=>Ua(),400)}function Ml(){let n=_e().custom,e={shirt:hl[n.shirt%hl.length],lower:Na[n.lower%Na.length][1],lowerIdx:n.lower%Na.length,towelIdx:n.towel%cl.length};ul(_.player,e),ul(_.tractor.userData.driver,e),_.tractorMat.color.set(ml[n.tractor%ml.length]),ug(n.walls),hg(n.sign||_e().name)}function pS(){_.camera.aspect=innerWidth/innerHeight,_.camera.updateProjectionMatrix(),_.renderer.setSize(innerWidth,innerHeight,!1)}function Eu(){Ln="menu",Ue("#drivepad").classList.add("hidden"),document.body.classList.remove("wheelpad"),Ue("#hud").classList.add("hidden"),Ue("#controls").classList.add("hidden"),Ue("#toolbar").classList.add("hidden"),Ue("#work").classList.add("hidden");let n=[0,1,2,3].map(e=>{let t=localStorage.getItem(wl(e));if(!t)return null;try{let i=JSON.parse(t);return{i:e,name:i.name,date:si(Math.floor(i.min/1440)),cash:i.cash}}catch{return null}}).filter(Boolean);Ue("#menu").classList.remove("hidden"),Ue("#menu").innerHTML=`<div class="title"><h1>GRAMEEN</h1><h2>The Farm Life Simulator</h2><p class="te">\u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C40\u0C23\u0C4D \u2013 \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C1C\u0C40\u0C35\u0C3F\u0C24\u0C02</p><p class="tag">Build Your Land. Grow Your Legacy.</p><p class="blurb"><b>Matti Bidda \u2013 Son of the Soil.</b> Ravi left his IT job in Hyderabad and came home. Appa's 13 acres, a leased canal field, a \u20B93 lakh loan, old Ramulu by the shed and Amma's blessings. Can you make the land pay again?</p></div>
  <div class="menucard">
    ${n.length?`<h3>Continue</h3>${n.map(e=>`<button class="big" data-act="load:${e.i}">${e.i===0?"Autosave":"Slot "+e.i}: ${$t(e.name)}<small>${e.date} \xB7 \u20B9${et(e.cash)}</small></button>`).join("")}`:""}
    <h3>New farm</h3>
    <input id="farmname" maxlength="24" value="Grameen Farm" />
    <button class="big primary" data-act="new">Start new farm</button>
    <h3>Graphics</h3>
    <div class="row">${["Low","Medium","High"].map((e,t)=>`<button class="${Le.quality===t?"on":""}" data-act="quality:${t}">${e}</button>`).join("")}</div>
    <h3>Music & sound</h3>
    <div class="row"><button class="${Le.music?"on":""}" data-act="audio:music">\u{1F3B5} Music ${Le.music?"ON":"OFF"}</button><button class="${Le.sfx?"on":""}" data-act="audio:sfx">\u{1F50A} Sounds ${Le.sfx?"ON":"OFF"}</button></div>
    <p class="small">Low = fastest, no shadows. High = shadows from every tree. Music: Telangana folk-style flute and dappu, played live.</p>
  </div>`}var mS=new Fo;function Lg(){requestAnimationFrame(Lg);let n=Math.min(.05,mS.getDelta()),e=performance.now()/1e3;if(Ln==="play"){let t=Pt||bi;if(!t){if(Su+=n*Le.speed,Su>=1){let a=Math.floor(Su);Su-=a,Yn(a),Ng(a)}Ft===2?wS():lt?vS(n):yS(n,e),In&&DS(n,e),LS()}OS(n,e),wu+=n,Fe()!==ip&&(ip=Fe(),rr(!1),ar(!1),Tl()),wu>1.5&&!bi&&!Pt&&!In&&Ua(),wu>1.5&&(wu=0,qi(),rr(!1),ar(!1),cr(),up(),_i(),Cl(),!t&&!In&&Ui()),Ft!==2&&SS(n);let i=Ft===2?{x:Ze.mapX,z:Ze.mapZ}:lt?_.tractor.position:_.player.position;_.focus&&(Ft===0?_.focus.value.set(i.x,lt?1.2:.4,i.z):_.focus.value.copy(_.camera.position));let s=Zh(Math.floor(qn()))>0,r=zf(n,i,s,_.camera.position);_.inside=ur(_.player.position)&&!lt,_.roof.visible=!(_.inside&&Ft!==2),bi||(_.tvOn=!1),gS(r,s)}else if(_.renderer){let t=e/25;_.camera.position.set(60+Math.cos(t)*150,55,40+Math.sin(t)*150),_.camera.lookAt(60,0,40),zf(n,{x:60,z:40},!1,_.camera.position)}_.renderer&&_.renderer.render(_.scene,_.camera)}var ur=n=>n.x>-12&&n.x<12&&n.z>-8&&n.z<8;function gS(n,e){let t=qn(),i=gn();bg(t>=5&&t<17?i===9?"festival":"day":t>=17&&t<20.5?"evening":"night");let s=lt?_.tractor.position:_.player.position,r=0;for(let a of["palm","mos"])if(Qs(a)){let o=_.anchors[`pump_${a}`],c=Math.hypot(o.x-s.x,o.z-s.z);r=Math.max(r,Kn(1-c/40,0,1))}Mg({engine:lt,speed:Math.abs(Nt),load:_e().tractor.lowered,pump:r,rain:e,wind:Kn(_e().weather.wind/60,0,1),day:n>.5,outdoors:!ur(s),nearCattle:Math.hypot(s.x+24,s.z+20)<15})}function up(){if(_.valveWheels)for(let[n,e]of Object.entries(_.valveWheels))e.material.color.set(Cu(n)?3054906:13840175)}var xS=[[-12.2,7.8,-1.2,8.2],[1.2,7.8,12.2,8.2],[-12.2,-8.2,-7.2,-7.8],[-4.8,-8.2,-1.2,-7.8],[1.2,-8.2,12.2,-7.8],[-12.2,-8.2,-11.8,8.2],[11.8,-8.2,12.2,.8],[11.8,3.2,12.2,8.2],[-27.2,-6.2,-16.8,-5.8],[-27.2,5.8,-16.8,6.2],[-27.2,-6.2,-26.8,6.2],[-12,-.1,-6.5,.1],[-4.5,-.1,-2.9,.1],[-3.12,0,-2.88,8],[4.88,-8,5.12,-2],[-10.6,4,-8.4,7],[-10.2,.1,-8.8,.8],[-2.1,-6.1,-1.1,-3.5],[4.3,-5.9,5,-3.7],[-2.9,5.8,-2.3,7.2],[5.2,6.9,12,8],[7.6,2.9,9.2,3.9],[10.9,.7,11.7,1.6],[8.7,-2.65,10.3,-1.9],[11.2,-6.4,11.8,-4.6]];function sp(n,e){for(let t of xS)if(n>t[0]-.3&&n<t[2]+.3&&e>t[1]-.3&&e<t[3]+.3)return!0;return!1}function Dg(){let n=yn.x,e=yn.y;return(Zt.KeyW||Zt.ArrowUp)&&(e=1),(Zt.KeyS||Zt.ArrowDown)&&(e=-1),(Zt.KeyA||Zt.ArrowLeft)&&(n=-1),(Zt.KeyD||Zt.ArrowRight)&&(n=1),[n,e]}function yS(n,e){let[t,i]=Dg(),s=Math.min(1,Math.hypot(t,i)),r=_.player;if(In&&s>.3&&(In=null,Ue("#work").classList.add("hidden"),mi(r,dr),ce("Stopped working.",0),Ui()),!In){if(s>.08){let a=s>.85||Zt.ShiftLeft,o=_e().player.energy<8,c=(a?6.5:3.2)*(o?.5:1)*s,l=Math.sin(Ze.yaw),h=Math.cos(Ze.yaw),u=-l*i+h*t,d=-h*i-l*t,f=Math.hypot(u,d)||1,p=r.position.x+u/f*c*n,b=r.position.z+d/f*c*n;sp(p,r.position.z)||(r.position.x=Kn(p,-340,620)),sp(r.position.x,b)||(r.position.z=Kn(b,-330,330));let g=Math.atan2(u,d)-r.rotation.y;g=Math.atan2(Math.sin(g),Math.cos(g)),r.rotation.y+=g*Math.min(1,n*12),Sg+=n*(a?1.6:1),Di(r,a?"run":"walk",Sg),e-wg>(a?.28:.42)&&(wg=e,xn.step(ur(r.position)))}else Di(r,"idle",e);r.position.y=ur(r.position)?.3:0,_e().player.x=r.position.x,_e().player.z=r.position.z,_e().player.ry=r.rotation.y}}var Nt=0,_t={steer:0,gas:!1,brake:!1,cruise:!1,cruiseV:0,wheelId:null,a0:0,s0:0};function rp(){let n=Ln==="play"&&lt&&Ft!==2&&Le.tctl==="wheel";if(document.body.classList.toggle("wheelpad",n),Ue("#drivepad").classList.toggle("hidden",!n),!n)return;let e=_e().tractor,t=e.hitch&&e.hitch!=="trailer";Ue("#lowerbtn").classList.toggle("hidden",!t),Ue("#lowerbtn").classList.toggle("on",!!e.lowered),Ue("#lowerbtn").innerHTML=t?e.lowered?`\u2B06 Raise<small>${tn[e.hitch].name.split(" ")[0]}</small>`:`\u2B07 Lower<small>${tn[e.hitch].name.split(" ")[0]}</small>`:"",Ue("#cruisebtn").classList.toggle("on",_t.cruise)}function Kf(n){let e=Ue("#wheel").getBoundingClientRect();return Math.atan2(n.clientY-(e.top+e.height/2),n.clientX-(e.left+e.width/2))}function _S(){let n=Ue("#wheel");n.addEventListener("pointerdown",t=>{t.stopPropagation(),_t.wheelId=t.pointerId,_t.a0=Kf(t),_t.s0=_t.steer;try{n.setPointerCapture(t.pointerId)}catch{}}),n.addEventListener("pointermove",t=>{if(t.pointerId!==_t.wheelId)return;let i=Kf(t)-_t.a0;i=Math.atan2(Math.sin(i),Math.cos(i)),_t.steer=Kn(_t.s0+i/(Math.PI*.75),-1,1),Math.abs(i)>1.2&&(_t.a0=Kf(t),_t.s0=_t.steer)});let e=t=>{t.pointerId===_t.wheelId&&(_t.wheelId=null)};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e);for(let t of document.querySelectorAll("[data-pedal]")){let i=t.dataset.pedal,s=r=>{_t[i]=r,t.classList.toggle("on",r)};t.addEventListener("pointerdown",r=>{r.preventDefault(),s(!0);try{t.setPointerCapture(r.pointerId)}catch{}});for(let r of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(r,()=>s(!1))}}_S();location.hash==="#debug"&&(window.__g={G:ll,W:_,drv:_t,keys:Zt,runAction:n=>dp(n),people:Jn,ST:$f});function vS(n){let e=_e().tractor,[t,i]=Dg(),s=e.lowered&&e.hitch?tn[e.hitch].speed:e.hitch==="trailer"?7:8.5,r=Zt.KeyW||Zt.KeyS||Zt.KeyA||Zt.KeyD||Zt.ArrowUp||Zt.ArrowDown||Zt.ArrowLeft||Zt.ArrowRight;Le.tctl==="wheel"&&!r?(_t.wheelId===null&&(_t.steer*=Math.exp(-n*2.5)),t=_t.steer,e.fuel<=0&&(_t.gas=!1,_t.cruise=!1),_t.brake?(_t.cruise=!1,Nt>.3?Nt=Math.max(0,Nt-n*7):Nt+=(-.45*s-Nt)*Math.min(1,n*1.2)):_t.gas?(Nt+=(s-Nt)*Math.min(1,n*.9),_t.cruise&&(_t.cruiseV=Nt)):_t.cruise?Nt+=(Math.min(_t.cruiseV,s)-Nt)*Math.min(1,n*1.5):Nt*=Math.exp(-n*.9)):(e.fuel<=0&&(i=0),Nt+=(i*s-Nt)*Math.min(1,n*(Math.abs(i)>.05?1.2:2.5)),Zt.Space&&(Nt*=.85)),e.ry-=Nt*Math.tan(t*.62)/2.4*n;for(let l of _.tractor.userData.steer)l.rotation.y=-t*.55;if(Le.tctl==="wheel"){let l=Ue("#wheel");l&&(l.style.transform=`rotate(${t*135}deg)`)}let a=e.x+Math.sin(e.ry)*Nt*n,o=e.z+Math.cos(e.ry)*Nt*n;sp(a,o)?Nt=0:(e.x=Kn(a,-340,620),e.z=Kn(o,-330,330)),ji();for(let l of _.tractor.userData.wheels)l.rotation.x+=Nt*n/.8;let c=_.tractor.userData.driver;Di(c,"idle",0),c.userData.legs.forEach(l=>l.rotation.x=-1.4),c.userData.arms.forEach(l=>l.rotation.x=-1.1),_.player.position.set(e.x,-50,e.z),_e().player.x=e.x-Math.cos(e.ry)*2,_e().player.z=e.z+Math.sin(e.ry)*2,e.lowered&&e.hitch&&Math.abs(Nt)>.4&&MS()}function Ng(n){if(!lt)return;let e=_e().tractor,t=(Math.abs(Nt)>.3?e.lowered&&e.hitch?tn[e.hitch].fuel:.06:.015)*n,i=e.fuel;e.fuel=Math.max(0,e.fuel-t),e.fuel===0&&i>0&&ce("Tractor is out of diesel! Refuel at the farm drums or the petrol bunk.",3)}function ji(){let n=_e().tractor;_.tractor.position.set(n.x,0,n.z),_.tractor.rotation.y=n.ry;for(let[e,t]of Object.entries(_.tractor.userData.impl))t.visible=n.hitch===e,e!=="trailer"&&e!=="harvester"&&(t.position.y=n.lowered?-.2:.3);_.tractor.userData.driver.visible=lt;for(let[e,t]of Object.entries(_.parked))t.visible=n.hitch!==e&&Nr(e)}function bS(){let n=_e().tractor,e=n.hitch==="harvester"?-2.8:2.6;return{x:n.x-Math.sin(n.ry)*e,z:n.z-Math.cos(n.ry)*e}}function Fg(n,e){for(let t of _e().plots){if(n<t.x||n>t.x+Vt||e<t.z||e>t.z+Vt)continue;let i=Vt/8,s=Math.floor((n-t.x)/i),r=Math.floor((e-t.z)/i);return s<0||s>7||r<0||r>7?null:{p:t,k:r*8+s}}return null}var Tg=0;function MS(){let n=_e().tractor,e=n.hitch,t=bS(),i=performance.now(),s=(o,c=2)=>{i-Tg>4e3&&(Tg=i,ce(o,c))};if(!Nr(e))return n.lowered=!1,ji(),s(`The ${tn[e].name} rental is over. Rent again at the showroom or buy it.`);let r=Fg(t.x,t.z),a=!1;if(Math.random()<.5&&e!=="sprayer"&&mg(t.x,t.z),r){let{p:o,k:c}=r;if(e==="cultivator"||e==="rotavator"){let l=nl(o,c,e==="rotavator"?2:1);l==="crop"?s(`${o.name} has a standing crop \u2013 raise the implement!`):l||(a=!0,pt("plough"),Cs(o)>=.8&&!o._told&&(o._told=!0,ce(`${o.name}: ploughed \u2013 ready to sow.`,1)))}else if(e==="seeddrill"){let l=n.hopper;if(!l.crop||l.kg<=0)s("The seed drill hopper is empty \u2013 fill it at the store.");else{let h=lu(o,c,l.crop),u=ou(Jt[l.crop]);!h&&l.kg+1e-6>=u?(l.kg-=u,cu(o,c,l.crop),a=!0,pt("sow")):h&&h!=="Already sown."&&s(h)}}else if(e==="sprayer"){let l=n.boom;!l.chem||l.L<6?s("The boom sprayer tank is empty \u2013 fill it at the store."):(o.stage==="Growing"||o.stage==="Ready")&&o.sown[c]&&(o._spr=o._spr||[],o._spr[c]!==Fe()&&(o._spr[c]=Fe(),l.L-=6,hu(o)))}else e==="harvester"&&(il(o,c)>=0?(a=!0,pt("reap")):o.stage==="Growing"&&s(`${o.name} is not ready yet (${hn(o.growth)} grown).`));if(a){qi();let l=pu();l&&(pt("job_done"),ce(`Job done! ${l.who} paid \u20B9${et(l.reward)}.`,1))}}if(e==="sprayer"&&n.boom.chem&&n.boom.L>=3){for(let o of Hg(t.x,t.z,4.5))if(o.obj._boom!==Fe()&&(o.obj._boom=Fe(),n.boom.L-=3,Rf(o.obj,o.kind==="palm",n.boom.chem),n.boom.L<3))break}}function SS(n){Zt.KeyQ&&(Ze.yaw+=n*1.8),Zt.KeyZ&&(Ze.yaw-=n*1.8);let e=lt?_.tractor.position:_.player.position;if(Ft===1){let l=lt?2.6:ur(e)?2:1.7;_.camera.position.set(e.x,l,e.z),_.camera.lookAt(e.x-Math.sin(Ze.yaw)*Math.cos(Ze.pitch-.3),l-Math.sin(Ze.pitch-.3),e.z-Math.cos(Ze.yaw)*Math.cos(Ze.pitch-.3)),_.player.visible=!1;return}if(_.player.visible=!lt,lt&&Qt.id===null){let l=_e().tractor.ry+Math.PI-Ze.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),Ze.yaw+=l*Math.min(1,n*1.5)}let t=(lt?1.7:1)*Ze.dist*(ur(e)?.75:1),i=(l,h)=>_.roofs.find(u=>l>u.x0-.4&&l<u.x1+.4&&h>u.z0-.4&&h<u.z1+.4),s=i(e.x,e.z),r=l=>[e.x+Math.sin(Ze.yaw)*Math.cos(Ze.pitch)*l,1.6+Math.sin(Ze.pitch)*l,e.z+Math.cos(Ze.yaw)*Math.cos(Ze.pitch)*l],[a,o,c]=r(t);for(let l=0;l<12;l++){let h=i(a,c);if(!h||h===s||o>h.y+6)break;t*=.8,[a,o,c]=r(t)}if(s&&(o=Math.min(o,s.y-.5)),ur(e)&&!lt){let l=Math.min(1,...[[a,e.x,-11.5,11.5],[c,e.z,-7.5,7.5]].map(([h,u,d,f])=>h<d?(d-u)/(h-u):h>f?(f-u)/(h-u):1));l<1&&(a=e.x+(a-e.x)*l,c=e.z+(c-e.z)*l,o=Math.min(o,2.6))}_.camera.position.lerp(new C(a,o,c),Math.min(1,n*8)),_.camera.lookAt(e.x,1.4,e.z)}function wS(){_.camera.position.set(Ze.mapX,Ze.mapH,Ze.mapZ+Ze.mapH*.25),_.camera.lookAt(Ze.mapX,0,Ze.mapZ),_.player.visible=!lt}window.addEventListener("keydown",n=>{if(Zt[n.code]=!0,Ln==="play"&&(n.code==="Escape"&&Bg(),!(Pt||bi))){if(n.code==="KeyE"&&Bt&&!In){let e=Wg(Bt),t=e.find(i=>i.cls.includes("primary"))||e[0];t&&dp(t.id)}if(n.code==="KeyF"&&ap(),n.code==="KeyR"&&lt&&$g(),n.code==="KeyC"&&kg(),n.code==="KeyM"&&Rl(),n.code==="Tab"&&(n.preventDefault(),lp("overview")),/^Digit[1-9]$/.test(n.code)){let e=Vg(),t=+n.code.slice(5)-1;e[t]&&Sl(e[t])}}});window.addEventListener("keyup",n=>{Zt[n.code]=!1});window.addEventListener("wheel",n=>{Ln!=="play"||Pt||bi||(Ft===2?Ze.mapH=Kn(Ze.mapH*(1+n.deltaY*.001),40,600):Ze.dist=Kn(Ze.dist*(1+n.deltaY*.001),2.5,40))},{passive:!0});var Al=()=>Ue("#touch");function TS(n){if(Ln!=="play"||Pt||bi)return;let e=n.clientX,t=n.clientY;Ft!==2&&e<innerWidth*.4&&yn.id===null&&!(lt&&Le.tctl==="wheel")?(yn.id=n.pointerId,yn.ox=e,yn.oy=t,yn.x=yn.y=0,Og(e,t,0,0)):Qt.id===null?(Qt.id=n.pointerId,Qt.x=e,Qt.y=t,Qt.sx=e,Qt.sy=t,Qt.t=performance.now()):(zr.d=Math.hypot(e-Qt.x,t-Qt.y),zr.id=n.pointerId);try{Al().setPointerCapture(n.pointerId)}catch{}}function ES(n){if(n.pointerId===yn.id){let e=60*Le.ui,t=(n.clientX-yn.ox)/e,i=(n.clientY-yn.oy)/e,s=Math.hypot(t,i);s>1&&(t/=s,i/=s),yn.x=t,yn.y=-i,Og(yn.ox,yn.oy,t*e,i*e)}else if(n.pointerId===Qt.id){let e=n.clientX-Qt.x,t=n.clientY-Qt.y;if(Qt.x=n.clientX,Qt.y=n.clientY,Ft===2){let i=Ze.mapH/innerHeight*1.2;Ze.mapX-=e*i,Ze.mapZ-=t*i}else Ze.yaw-=e*.006*Le.sens,Ze.pitch=Kn(Ze.pitch+t*.004*Le.sens,-.2,1.35)}else if(n.pointerId===zr.id){let e=Math.hypot(n.clientX-Qt.x,n.clientY-Qt.y),t=zr.d/Math.max(20,e);zr.d=e,Ft===2?Ze.mapH=Kn(Ze.mapH*t,40,600):Ze.dist=Kn(Ze.dist*t,2.5,40)}}function Ug(n){n.pointerId===yn.id&&(yn.id=null,yn.x=yn.y=0,Ue("#joy").style.display="none"),n.pointerId===Qt.id&&(Qt.id=null,Ft===2&&Math.hypot(n.clientX-Qt.sx,n.clientY-Qt.sy)<8&&performance.now()-Qt.t<400&&RS(n.clientX,n.clientY)),n.pointerId===zr.id&&(zr.id=null)}function Og(n,e,t,i){let s=Ue("#joy");s.style.display="block",s.style.left=n+"px",s.style.top=e+"px",Ue("#knob").style.transform=`translate(${t}px,${i}px)`}Al().addEventListener("pointerdown",TS);Al().addEventListener("pointermove",ES);Al().addEventListener("pointerup",Ug);Al().addEventListener("pointercancel",Ug);document.addEventListener("click",n=>{let e=n.target.closest("[data-act]");!e||e.disabled||(n.preventDefault(),xn.click(),dp(e.dataset.act,e))});document.addEventListener("input",n=>{let e=n.target.dataset.set;e&&(Le[e]=+n.target.value,Pg())});window.grameenBack=Bg;function Bg(){return Ln!=="play"?!1:bi?(El(),!0):Pt?(Ru(),!0):In?(In=null,Ue("#work").classList.add("hidden"),mi(_.player,dr),Ui(),!0):Ft===2?(Rl(),!0):!1}function Rl(){if(Ft===2)Ft=0,cp=null,_.ring.visible=!1;else{Ft=2;let n=lt?_.tractor.position:_.player.position;Ze.mapX=n.x,Ze.mapZ=n.z,Ze.mapH=230}ai()}function kg(){if(Ft===2)return Rl();Ft=Ft===0?1:0,_i()}var Eg=new No,AS=new ci(new C(0,1,0),0);function RS(n,e){Eg.setFromCamera(new ye(n/innerWidth*2-1,-(e/innerHeight)*2+1),_.camera);let t=new C;if(!Eg.ray.intersectPlane(AS,t))return;let i=zg(t.x,t.z,4.5);cp=i,i?(_.ring.visible=!0,_.ring.position.set(i.obj.x,.15,i.obj.z)):_.ring.visible=!1,Ui()}var Gg=[["Farmhouse",2,-13],["Garage / tractor",23.5,-7.5],["Stores",-13,-3],["Cattle shed",-24,-19],["Mosambi orchard",50,-10],["Mosambi pump",172,-10],["Oil palm",0,52],["Oil palm pump",190,50],["Leased land",-30,-100],["Neighbour fields",-100,-56],["Village",345,-58,Math.PI/2],["Rythu Vedika",436,-58,Math.PI/2]];function CS(n){let[e,t,i,s=0]=Gg[n],r=lt?_.tractor.position:_.player.position,a=Math.hypot(t-r.x,i-r.z),o=Math.round(a/(lt?6:1.3)/60)+1;if(Yn(o),lt){let c=_e().tractor;c.x=t,c.z=i-4,s&&(c.ry=-Math.PI/2),ji(),Ng(o)}else _.player.position.set(t,0,i);_e().player.x=t,_e().player.z=i,Ze.yaw=lt?_e().tractor.ry+Math.PI:s,Rl(),ce(`Travelled to ${e} (${o} min).`,0)}var lr=null;function PS(n){if(!lr){lr={};for(let e of _e().palms){let t=Math.round((e.z-60)/7.8);(lr[t]=lr[t]||[]).push(e)}}return[...lr[n-1]||[],...lr[n]||[],...lr[n+1]||[]]}function Hg(n,e,t){let i=[];for(let s of _e().mos)(s.x-n)**2+(s.z-e)**2<t*t&&i.push({kind:"mos",obj:s});for(let s of PS(Math.round((e-60)/7.8)))(s.x-n)**2+(s.z-e)**2<t*t&&i.push({kind:"palm",obj:s});return i}function zg(n,e,t){let i=null,s=t*t;for(let r of Hg(n,e,t)){let a=(r.obj.x-n)**2+(r.obj.z-e)**2;a<s&&(s=a,i=r)}return i}var IS=["fruit","opc","yard","fuel","rack","diesel","store","dealer","kirana"];function LS(){if(Ft===2){Bt=cp,_u(null);return}let n=lt?_.tractor.position:_.player.position,e=null,t=1e9,i=a=>{var o;return a?a.kind+(a.obj&&(a.obj.id||""))+((o=a.k)!=null?o:"")+(a.id||""):""};if(lt){for(let[c,l]of Object.entries(_.anchors)){let h=Math.hypot(l.x-n.x,l.z-n.z);h<11&&h<t&&IS.includes(c)&&(t=h,e={kind:"anchor",id:c,obj:l})}let a=e||{kind:"tractor"},o=i(a)!==i(Bt);Bt=a,_.ring.visible=!1,_u(null),o&&Ui();return}for(let[a,o]of Object.entries(_.anchors)){let c=Math.hypot(o.x-n.x,o.z-n.z);c<2.6&&c<t&&(t=c,e={kind:"anchor",id:a,obj:o})}if(Jn.family){let a=Jn.family.position,o=Math.hypot(a.x-n.x,a.z-n.z);o<2.4&&o<t&&(t=o,e={kind:"family",obj:Jn.family})}if(Jn.ramulu){let a=Jn.ramulu.position,o=Math.hypot(a.x-n.x,a.z-n.z);o<2.4&&o<t&&(t=o,e={kind:"ramulu",obj:Jn.ramulu})}let s=Math.hypot(_.tractor.position.x-n.x,_.tractor.position.z-n.z);if(s<3.5&&s<t&&(t=s,e={kind:"tractor",obj:_.tractor}),e||(e=zg(n.x,n.z,3.2)),!e){let a=Fg(n.x,n.z);a&&(e={kind:"tile",obj:a.p,k:a.k})}let r=i(e)!==i(Bt);In&&r||(Bt=e,Bt&&(Bt.kind==="mos"||Bt.kind==="palm")?(_.ring.visible=!0,_.ring.position.set(Bt.obj.x,.12,Bt.obj.z)):_.ring.visible=!1,_u(Bt&&Bt.kind==="tile"?Bt.obj:null,Bt&&Bt.k),r&&!In&&Ui())}var Vg=()=>Object.keys(fs).filter(n=>_e().tools[n]);function Sl(n){dr=n,mi(_.player,n==="hands"?null:n),Cl(),Ui()}function hr(n){let e=_e().carry;return n==="can"?`${e.water.toFixed(0)} L`:n==="bag"?e.fert.id?`${e.fert.kg.toFixed(1)}kg ${qe[e.fert.id].name.split(" ")[0]}`:"empty":n==="seedbag"?e.seed.crop?`${e.seed.kg.toFixed(1)} ${Jt[e.seed.crop].name}`:"empty":n==="sprayer"?e.spray.chem?`${e.spray.L.toFixed(0)} L`:"empty":""}function Cl(){Ln==="play"&&(Ue("#toolbar").classList.toggle("hidden",lt||Ft===2),Ue("#toolbar").innerHTML=Vg().map(n=>`<button class="tool ${dr===n?"on":""}" data-act="tool:${n}" title="${fs[n].name}"><span>${fs[n].icon}</span><small>${hr(n)||fs[n].name.split(" ")[0]}</small></button>`).join(""))}function ln(n,e,t,i,s,r,a){if(_e().player.energy<s){ce("!You are too tired. Eat a meal, have chai or sleep.",2);return}t&&fs[t]&&t!=="hands"?mi(_.player,t):mi(_.player,null),In={label:n,secs:e,t:0,anim:t,mins:i,energy:s,fn:r,sound:a,tick:0},Ue("#work").classList.remove("hidden"),Ue("#actions").innerHTML=""}function DS(n,e){let t=In;if(t.t+=n,Bt&&(Bt.kind==="mos"||Bt.kind==="palm")){let i=Bt.obj.x-_.player.position.x,s=Bt.obj.z-_.player.position.z;_.player.rotation.y=Math.atan2(i,s)}if(Di(_.player,t.anim||"hands",e),t.sound&&e-t.tick>.55&&(t.tick=e,xn[t.sound]&&xn[t.sound]()),Ue("#work").innerHTML=`<b>${t.label}</b><span class="bar wide"><i style="width:${Math.min(100,t.t/t.secs*100)}%"></i></span><small>move to stop</small>`,t.t>=t.secs){In=null,Ue("#work").classList.add("hidden"),_e().player.energy=Math.max(0,_e().player.energy-t.energy),Yn(t.mins);let i=t.fn();i&&ce(i,0);let s=pu();s&&(pt("job_done"),ce(`Job done! ${s.who} paid \u20B9${et(s.reward)}.`,1)),mi(_.player,dr==="hands"?null:dr),rr(!1),ar(!1),qi(),cr(),up(),ai()}}var Re=(n,e,t="")=>({id:n,label:e,cls:t});function Wg(n){if(!n)return[];let e=_e(),t=e.carry,i=c=>!!e.tools[c],s=(c,l,h,u)=>Re(c,`${fs[l]?fs[l].icon+" ":""}${h}`,(dr===l||u?"primary":"")+(i(l)||l==="hands"?"":" dim"));if(n.kind==="mos"||n.kind==="palm"){if(Ft===2)return[Re("inspect","Details")];let c=n.obj,l=[];return n.kind==="mos"&&Ks(c)&&l.push(Re("mharvest",`\u270B Pick fruit (${c.fruits})`,"primary")),n.kind==="palm"&&c.ripe.length&&l.push(s("pharvest","pole",`Cut ${c.ripe.length} ripe bunch${c.ripe.length>1?"es":""}`,!0)),l.push(s("pour","can",`Pour water (${t.water.toFixed(0)} L)`),s("weed","hoe","Weed the basin")),l.push(s("fert","bag",t.fert.id?`Apply ${qe[t.fert.id].name.split(" ")[0]}`:"Fertilize (bag empty)")),i("sprayer")&&l.push(s("tspray","sprayer",t.spray.chem?`Spray ${qe[t.spray.chem].name.split(" ")[0]}`:"Spray (tank empty)")),l.push(Re("inspect","Details")),Ag(l)}if(n.kind==="tile"){let c=n.obj,l=n.k,h=[],u=c.stage==="Growing"||c.stage==="Ready",d=c.owner!=="nbr";return!u&&c.soil[l]<1&&h.push(s("dig","hoe","Dig this patch")),c.soil[l]>=1&&!c.sown[l]&&c.stage!=="Ready"&&h.push(s("sowtile","seedbag",t.seed.crop?`Sow ${Jt[t.seed.crop].name}`:"Sow (seed bag empty)")),c.stage==="Ready"&&c.sown[l]&&!c.cut[l]&&h.push(s("reap","sickle","Harvest this patch",!0)),c.stage==="Growing"&&(h.push(s("hoeweed","hoe","Hoe out weeds")),t.fert.id==="urea"&&h.push(s("topdress","bag","Top-dress urea")),i("sprayer")&&h.push(s("pspray","sprayer","Spray patch"))),h.push(s("fillcanal","can","Fill can from the channel")),d&&(!u&&Cs(c)<.8&&h.push(Re("hiretill",`Hire tilling \u20B9${et(an.tillService*c.acres)}`)),c.stage==="Ready"&&h.push(Re("hireharvest",`Hire 6 for harvest \u20B9${et(6*an.wage)}`))),h.push(Re("plotinfo",d?"Field details":"Whose field?")),Ag(h)}if(n.kind==="family")return[Re("talk","\u{1F4AC} Talk to Sujatha","primary"),Re("askmeal","\u{1F35B} Ask for a meal"),...e.milked!==Fe()&&!(e.sujTask&&e.sujTask.day===Fe())?[Re("sujmilk","\u{1F95B} Ask her to milk the buffalo")]:[]];if(n.kind==="ramulu")return[Re("talkramulu","\u{1F4AC} Talk to Ramulu",bu()?"":"primary"),...bu()?[Re("dlg:ramulu",e.contracts.some(c=>c.ramulu)?"\u{1F4CB} Today's job (assigned)":"\u{1F4CB} Give Ramulu a job","primary")]:[]];if(n.kind==="tractor"){if(lt){let c=[Re("exit","Get out")];return e.tractor.hitch&&e.tractor.hitch!=="trailer"&&Le.tctl!=="wheel"&&c.unshift(Re("lower",e.tractor.lowered?`Raise ${tn[e.tractor.hitch].name.split(" ")[0]}`:`Lower ${tn[e.tractor.hitch].name.split(" ")[0]} \u2013 start work`,"primary")),c}return[Re("drive","\u{1F69C} Drive tractor","primary"),Re("tinfo","Tractor info")]}let r=n.id,a=(c,l,h=14)=>Math.hypot(_.tractor.position.x-c,_.tractor.position.z-l)<h,o=c=>lt?[...c,Re("exit","Get out"),...e.tractor.hitch&&e.tractor.hitch!=="trailer"&&Le.tctl!=="wheel"?[Re("lower",e.tractor.lowered?"Raise implement":"Lower implement")]:[]]:c;if(r==="bed")return[Re("sleep","Sleep till 6 AM (save)","primary"),Re("nap","Nap 2 hours")];if(r==="stove")return[Re("cook","Cook a meal (1 groceries)","primary")];if(r==="wardrobe")return[Re("dlg:wardrobe","Change clothes","primary")];if(r==="computer")return[Re("panel:overview","Open farm office","primary")];if(r==="tv")return[Re("tv","\u{1F4FA} Watch Rythu news (30 min)","primary")];if(r==="pooja")return[Re("pooja",e.poojaDay===Fe()?"\u{1FA94} Deepam is lit":"\u{1FA94} Light the deepam","primary")];if(r==="swing")return[Re("swing","\u{1F60C} Sit on the uyyala (30 min)","primary")];if(r==="fridge")return[Re("fridge","\u{1F95B} Drink buttermilk","primary")];if(r==="tap_house"||r.startsWith("cistern_"))return[Re("fillcan",`\u{1FAA3} Fill water can (${t.water.toFixed(0)}/15 L)`,"primary")];if(r==="cattle")return[Re("milk",e.milked===Fe()?"Already milked today":"\u{1F95B} Milk the buffalo","primary"),Re("feed","\u{1F33E} Feed fodder")];if(r==="store"){let c=[],l=e.tractor;return a(-15.6,0)&&l.hitch==="trailer"&&c.push(Re("loadtrailer",`Load produce into trailer (${Da().toFixed(0)}/${Yh} kg)`,"primary"),Re("unloadtrailer","Unload trailer to store")),a(-15.6,0)&&l.hitch==="seeddrill"&&c.push(Re("dlg:filldrill",`Fill seed drill (${l.hopper.kg.toFixed(0)} ${l.hopper.crop?Jt[l.hopper.crop].name:""})`,"primary")),a(-15.6,0)&&l.hitch==="sprayer"&&c.push(Re("dlg:fillboom",`Fill boom sprayer (${l.boom.L.toFixed(0)} L)`,"primary")),lt||(c.push(Re("dlg:fillbag","\u{1F45C} Fill fertilizer bag",c.length?"":"primary"),Re("dlg:fillseed","\u{1F331} Fill seed bag")),e.tools.sprayer&&c.push(Re("dlg:fillspray","\u{1F4A8} Fill knapsack sprayer")),c.push(Re("panel:store","Check stores"))),o(c)}if(r==="diesel")return o([Re("refuel","Fill tractor from the drums","primary")]);if(r==="rack"){if(!a(26.5,-.6,13))return[Re("noop","Bring the tractor here to hitch")];let c=[],l=e.tractor;l.hitch&&c.push(Re("unhitch",`Unhitch ${tn[l.hitch].name}`));for(let h of Object.keys(tn))h!==l.hitch&&Nr(h)&&c.push(Re(`hitch:${h}`,`Hitch ${tn[h].name}`,"primary"));return c.length||c.push(Re("noop","No implements \u2013 buy or rent at the showroom")),o(c)}if(r.startsWith("pump_")){let c=r.slice(5),l=e.pumps[c],h=[];return l.broken?h.push(Re(`repair:${c}`,`Call mechanic \u20B9${et(an.pumpRepair)}`,"primary")):h.push(Re(`pump:${c}`,l.on?"\u23F9 Press STOP":"\u25B6 Press START","primary")),h.push(Re(`pumppanel:${c}`,"Timer settings\u2026")),h}if(r.startsWith("valve_"))return[Re(`valve:${r}`,Cu(r)?"Close the valve":"Open the valve","primary")];if(r.startsWith("gate_")){let c=e.plots[+r.slice(5)];return[Re(`gate:${r.slice(5)}`,c.gate?"Close canal gate":"Open canal gate","primary"),Re("fillcanal","\u{1FAA3} Fill water can from canal")]}return r==="fruit"?o([Re("sellat:fruit","Sell mosambi\u2026","primary")]):r==="opc"?o([Re("sellat:opc","Sell oil palm FFB\u2026","primary")]):r==="yard"?o([Re("sellat:yard","Sell grain & crops\u2026","primary")]):r==="fert"?[Re("shop:fert","Buy fertilizer, seed, pesticide, tools\u2026","primary")]:r==="kirana"?o([Re("shop:kirana","Buy groceries\u2026","primary"),Re("sellat:dairy","Sell milk (dairy point)")]):r==="fuel"?o([Re("fuelup","Fill tractor tank","primary"),Re("shop:fuel","Buy diesel for the farm drums\u2026")]):r==="dealer"?o([Re("dealer","Machinery \u2013 buy or rent\u2026","primary"),Re("dlg:paint","Paint the tractor\u2026")]):r==="bank"?[Re("panel:finance","Bank: loans & accounts","primary")]:r==="labour"?[Re("panel:labour","Hire workers\u2026","primary")]:r==="vedika"?[Re("dlg:jobs","Job board (neighbour fields)","primary"),Re("advice","Ask the agriculture officer")]:r==="chai"?[Re("chai","\u2615 Have a chai \u20B915","primary")]:[]}function Ag(n){return n.sort((e,t)=>(t.cls.includes("primary")?1:0)-(e.cls.includes("primary")?1:0))}function Cu(n){let e=_e();return n==="valve_mos"?e.pumps.mos.valves[0]:e.pumps.palm.valves[+n.slice(-1)]}var us=n=>_e().tools[n]?!0:(ce(`!You don't have a ${fs[n].name}. Buy one at the fertilizer shop.`,2),!1);function dp(n){let[e,t]=n.split(/:(.*)/s),i=_e(),s=Bt;switch(e){case"new":{let r=(Ue("#farmname").value||"Grameen Farm").trim();Jf(!0,r);return}case"load":Jf(!1,"",+t);return;case"quality":Le.quality=+t,Hr(),_.renderer&&ce("Graphics quality applies after restarting the app.",0),Ln==="menu"?Eu():Pn();return;case"noop":return;case"tool":Sl(t);return;case"farm":lp("overview");return;case"map":Rl();return;case"cam":kg();return;case"speed":Le.speed=+t,Hr(),_i();return;case"panel":lp(t);return;case"tab":Pt=t,Pn();return;case"close":Ru();return;case"closedlg":El();return;case"travel":CS(+t);return;case"drive":case"exit":ap();return;case"lower":$g();return;case"tinfo":cn("Tractor \u2013 45 HP",VS());return;case"inspect":cn(s.kind==="mos"?`Mosambi ${s.obj.id}`:`Oil palm ${s.obj.id}`,zS(s));return;case"mharvest":ln(`Picking mosambi from ${s.obj.id}`,4,"pick",45,10,()=>{let r=iu(s.obj);return r&&pt("pick_mos"),r?`Picked ${r.fruits} fruit = ${r.kg.toFixed(1)} kg (A ${r.a.toFixed(0)} \xB7 B ${r.b.toFixed(0)} \xB7 C ${r.c.toFixed(0)} kg) \u2192 crates at the store.`:"Nothing to pick."},"pick");return;case"pharvest":if(!us("pole"))return;ln(`Cutting bunches on ${s.obj.id}`,4.5,"pole",15,7,()=>{let r=au(s.obj);return r&&pt("cut_ffb",r.bunches),xn.thud(),r?`Cut ${r.bunches} bunch(es) = ${r.kg.toFixed(1)} kg FFB \u2192 produce store. Sell within a day!`:"No ripe bunches."},"chop");return;case"pour":if(!us("can"))return;if(i.carry.water<15)return ce("!The can is empty. Fill it at a tap, cistern or the canal.",2);ln("Watering the basin",2.2,"can",8,2,()=>(i.carry.water-=15,pt("water_tree"),s.kind==="mos"?nu(s.obj,15):ru(s.obj,15),`Poured 15 L. Soil water now ${hn(s.obj.moisture)}.`),"pour");return;case"weed":if(!us("hoe"))return;ln("Weeding the basin",3.2,"hoe",20,5,()=>{let r=s.obj.weeds;return s.obj.weeds=0,pt("weed"),`Basin weeded (weeds ${r.toFixed(0)}% \u2192 0%).`},"hoe");return;case"fert":if(!us("bag"))return;if(!i.carry.fert.id||i.carry.fert.kg<=0)return ce("!The fertilizer bag is empty \u2013 fill it at the store.",2);ln("Applying fertilizer in a ring",2.2,"bag",5,2,()=>{let r=Ef(s.obj,s.kind==="palm");return String(r).startsWith("!")||pt("fert_tree"),r},"sow");return;case"tspray":if(!us("sprayer"))return;if(!i.carry.spray.chem)return ce("!The knapsack sprayer is empty \u2013 fill it at the store.",2);ln("Spraying the tree",2.8,"sprayer",8,3,()=>Af(s.obj,s.kind==="palm"),"spray");return;case"dig":if(!us("hoe"))return;ln("Digging the patch with the hoe",3.5,"hoe",45,6,()=>(nl(s.obj,s.k,1),pt("dig"),`Patch dug (${hn(Cs(s.obj))} of ${s.obj.id} ploughed). A tractor does this 30\xD7 faster.`),"hoe");return;case"hoeweed":if(!us("hoe"))return;ln("Hoeing out weeds",3,"hoe",30,5,()=>(Pf(s.obj),`Weeds in ${s.obj.id}: ${s.obj.weeds.toFixed(0)}%.`),"hoe");return;case"sowtile":{if(!us("seedbag"))return;let r=i.carry.seed;if(!r.crop)return ce("!The seed bag is empty \u2013 fill it at the input store.",2);let a=lu(s.obj,s.k,r.crop);if(a)return ce("!"+a,2);let o=ou(Jt[r.crop]);if(r.kg+1e-6<o)return ce(`!Not enough seed in the bag (need ${o.toFixed(2)}).`,2);ln(`Sowing ${Jt[r.crop].name} by hand`,2.6,"seedbag",20,3,()=>(r.kg-=o,cu(s.obj,s.k,r.crop),pt("sow"),r.kg<.001&&(r.crop=null),`Sown. ${hn(Or(s.obj))} of ${s.obj.id} sown.`),"sow");return}case"reap":if(!us("sickle"))return;ln("Cutting the crop with the sickle",3.8,"sickle",50,7,()=>{var o;let r=((o=Jt[s.obj.crop])==null?void 0:o.name)||"",a=il(s.obj,s.k);return a>=0&&pt("reap"),a>0?`Harvested ${a.toFixed(0)} kg ${r} \u2192 store.`:a===0?"Cut and stacked for the neighbour.":"Nothing to cut."},"cut");return;case"topdress":ln("Broadcasting urea",2,"bag",10,2,()=>i.carry.fert.kg<.703125?"!Bag is empty.":(i.carry.fert.kg-=.703125,If(s.obj,.703125),`Top-dressed ${.703125.toFixed(1)} kg urea. Field N ${s.obj.n.toFixed(0)}.`),"sow");return;case"pspray":ln("Spraying the crop",2.5,"sprayer",15,3,()=>{let r=i.carry.spray;return!r.chem||r.L<4?"!Sprayer tank empty.":(r.L-=4,hu(s.obj),r.L<1&&(r.chem=null),`Sprayed. Pest pressure ${s.obj.pest.toFixed(0)}%.`)},"spray");return;case"plotinfo":cn(s.obj.name,HS(s.obj));return;case"hiretill":{let r=s.obj;if(!ri(an.tillService*r.acres,"Leased land",`Tilling service ${r.id}`))return ce("!Not enough cash.",2);Yn(120);for(let a=0;a<64;a++)nl(r,a,1);r._told=!0,qi(),ce(`A hired tractor ploughed ${r.name}. Ready to sow.`,1),Ui();return}case"hireharvest":{let r=s.obj,a=6*an.wage;if(!ri(a,"Leased land",`Harvest labour ${r.id}`))return ce("!Not enough cash for harvest wages.",2);Yn(240);let o=0;for(let c=0;c<64;c++){let l=il(r,c);l>0&&(o+=l)}qi(),ce(`The crew harvested ${o.toFixed(0)} kg \u2192 store.`,1),ai();return}case"sleep":{let r=qn(),a=Math.round((r>=6?30-r:6-r)*60);Yn(a),i.player.energy=Math.min(100,40+a/60*9),rr(!1),ar(!1),qi(),Tl(),ce(`Slept ${Math.round(a/60)} hours. Game saved. ${si(Fe())}.`,1),ai();return}case"nap":Yn(120),i.player.energy=Math.min(100,i.player.energy+20),ai(),ce("Napped for 2 hours.",0);return;case"cook":if(mt("groceries")<1)return ce("!No groceries. Buy some at the kirana store in the village.",2);ln("Cooking rice, dal and curry",3,"hands",40,0,()=>(Gn("groceries",1),i.player.food=Math.min(100,i.player.food+55),pt("eat"),i.player.energy=Math.min(100,i.player.energy+10),"Ate a hot meal. Food +55."));return;case"askmeal":if(!Gn("groceries",1))return ce('Sujatha: "There is nothing in the kitchen \u2013 please bring groceries from the kirana."',2);Yn(30),i.player.food=Math.min(100,i.player.food+60),pt("eat"),i.player.energy=Math.min(100,i.player.energy+12),ce("Sujatha served jonna rotte, pappu and pachi pulusu. Food +60.",1),_i();return;case"talk":Au([{who:"sujatha",text:BS()}],"Sujatha","");return;case"talkramulu":pt("talk_ramulu"),Au([{who:"ramulu",text:jS()}],"Ramulu","");return;case"ramulujob":{if(i.contracts.some(r=>r.ramulu))return;fu(t,1,1),i.contracts[i.contracts.length-1].ramulu=!0,pt("assign_ramulu"),El(),ce(`Ramulu: "${qn()<17?"I am going now, dora.":"I will start at 8 tomorrow, dora."}" (${Li[t].name})`,1);return}case"sujmilk":i.sujTask={type:"milk",day:Fe()},ce(`Sujatha: "I'll do it \u2013 you look after the fields."`,0),Ui();return;case"questtoggle":Le.questMin=!Le.questMin,Hr(),_i();return;case"replay":{let r=Fa();r&&(Ru(),Au(r.intro,`Chapter ${yi().ch+1} \xB7 ${r.title}`,r.te));return}case"fillcan":case"fillcanal":if(!us("can"))return;if(e==="fillcanal"&&s.kind==="tile"&&!(s.obj.gate&&ls()))return ce("!No water in the field channel \u2013 open the canal gate on a flowing day, or use a tap or cistern.",2);ln("Filling the water can",1.5,"can",3,0,()=>(i.carry.water=15,"Can full: 15 L."),"pour");return;case"milk":if(i.milked===Fe())return ce("The buffalo was already milked today.",0);ln("Milking the buffalo",3.5,"hands",25,3,()=>{i.milked=Fe(),pt("milk");let r=5+(i.fedDay>=Fe()-1?3:0);return en("milk",r),xn.moo(),`Milked ${r} L. Sell it at the dairy point (kirana) \u2013 it sours in a day.`});return;case"feed":ln("Feeding fodder",2,"hands",10,2,()=>(i.fedDay=Fe(),"The cattle are fed. Well-fed buffalo give more milk."));return;case"refuel":{let r=60-i.tractor.fuel,a=Math.min(r,mt("diesel"));if(Math.hypot(_.tractor.position.x-17.6,_.tractor.position.z)>12)return ce("!Park the tractor next to the drums first.",2);if(a<=0)return ce(r<=0?"Tank is full.":"!No diesel in the drums.",2);Gn("diesel",a),i.tractor.fuel+=a,ce(`Filled ${a.toFixed(1)} L. Tank ${i.tractor.fuel.toFixed(0)} L.`,1),_i();return}case"fuelup":{let r=60-i.tractor.fuel;if(Math.hypot(_.tractor.position.x-_.anchors.fuel.x,_.tractor.position.z-_.anchors.fuel.z)>14)return ce("!Bring the tractor to the pump.",2);if(r<=0)return ce("Tank is full.",0);if(!ri(r*qe.diesel.buy,"General",`Diesel ${r.toFixed(0)} L (tractor)`))return ce("!Not enough cash.",2);i.tractor.fuel=60,ce(`Filled ${r.toFixed(1)} L diesel.`,1),_i();return}case"hitch":i.tractor.hitch=t,i.tractor.lowered=!1,ji(),xn.thud(),ce(`Hitched the ${tn[t].name}. ${t==="trailer"?"Load produce at the store.":"Lower it with the green button when you are on the field."}`,1),ai();return;case"unhitch":i.tractor.hitch=null,i.tractor.lowered=!1,ji(),xn.thud(),ai();return;case"loadtrailer":{let r=Lf();r>0&&pt("load_trailer"),ce(r>0?`Loaded ${r.toFixed(0)} kg into the trailer. Drive to the village to sell.`:"Nothing to load (or the trailer is full).",r>0?1:0),Yn(Math.ceil(r/100)*2),cr(),ai();return}case"unloadtrailer":{let r=Df();ce(`Unloaded ${r.toFixed(0)} kg into the store.`,0),cr(),ai();return}case"pump":{let r=i.pumps[t];r.on=!r.on,r.on&&pt("pump_on"),xn.switch(),r.on&&!i.power?ce("Power cut \u2013 the motor will start when power returns.",2):ce(r.on?"Motor started.":r.auto?`Motor stopped (the timer still runs ${r.t0}:00\u2013${r.t1}:00).`:"Motor stopped.",0),Ui();return}case"repair":if(!ri(an.pumpRepair,t==="mos"?"Mosambi":"Oil palm","Pump motor rewinding"))return ce("!Not enough cash.",2);Yn(180),i.pumps[t].broken=!1,ce("The mechanic rewound the motor. Pump works again.",1),Ui();return;case"pumppanel":cn(t==="mos"?"Mosambi pump \u2013 starter panel":"Oil palm pump \u2013 starter panel",op(t));return;case"pset":{let[r,a,o]=t.split("|"),c=i.pumps[r];a==="auto"?c.auto=!c.auto:c[a]=(c[a]+ +o+24)%24,ds(op(r));return}case"valve":ln("Turning the valve wheel",1.6,"hands",3,1,()=>{if(t==="valve_mos")i.pumps.mos.valves[0]=!i.pumps.mos.valves[0];else{let r=+t.slice(-1);i.pumps.palm.valves[r]=!i.pumps.palm.valves[r]}return pt("valve"),Cu(t)?"Valve opened \u2013 water flows to this block when the pump runs.":"Valve closed."});return;case"gate":ln("Lifting the canal gate",2,"hands",5,2,()=>{let r=i.plots[+t];return r.gate=!r.gate,qi(),r.gate?rl()?`${r.id} gate open. Water flows on your warabandi days.`:"Gate open, but the canal is closed this month.":`${r.id} gate closed.`});return;case"sellat":cn({fruit:"Fruit Centre",opc:"Oil Palm Collection Centre",yard:"Market Yard",dairy:"Dairy collection point"}[t],ep(t));return;case"sellc":{let[r,a]=t.split("|"),o=Nf(r);o&&Qf(r),o&&ce(`Sold from the trailer for \u20B9${et(o.net)} (no transport charge).`,1),ds(ep(a)),cr();return}case"sells":{let[r,a]=t.split("|"),o=mt(r),c=ol(r,o,!0);if(c){Qf(r);let l=o*an.transportPerKg;pi(-l,qe[r].ent||"General","Auto-rickshaw transport"),ce(`Sold ${o.toFixed(0)} ${qe[r].unit} for \u20B9${et(c.net-l)} after \u20B9${et(l)} auto transport.`,1)}ds(ep(a)),cr();return}case"sellgate":{let r=mt(t),a=ol(t,r,!1);a&&Qf(t),a&&ce(`Trader paid \u20B9${et(a.net)} at the farm gate.`,1),Pn(),cr();return}case"shop":cn({kirana:"Kirana Store",fuel:"Petrol Bunk",fert:"Fertilizer, Seeds & Tools"}[t],tp(t));return;case"buy":{let[r,a,o]=t.split("|"),c=Ff(r,+a);ce(c,0),o==="fert"&&c.startsWith("Bought")&&pt("buy_input"),ds(tp(o));return}case"buytool":{let r=fs[t];if(i.tools[t])return;if(!ri(r.price,"General",`Bought ${r.name}`))return ce("!Not enough cash.",2);i.tools[t]=1,ce(`Bought a ${r.name}. It is on your tool bar.`,1),ds(tp("fert")),Cl();return}case"dealer":cn("Tractor Showroom & Custom Hiring Centre",np());return;case"buymach":{let r=tn[t];if(i.machines[t])return;if(!ri(r.price,"General",`Bought ${r.name}`))return ce(`!Need \u20B9${et(r.price)}. Take a loan at the bank.`,2);i.machines[t]=!0,pt("rent_mach"),ji(),ce(`${r.name} delivered to your implement rack at the garage.`,1),ds(np());return}case"rentmach":{let r=tn[t];if(Nr(t))return;if(!ri(r.rent,"General",`Rented ${r.name} for the day`))return ce("!Not enough cash.",2);i.rentals[t]=Fe(),pt("rent_mach"),ji(),ce(`${r.name} rented until midnight \u2013 it is waiting at your implement rack.`,1),ds(np());return}case"loan":Uf(+t),Pn();return;case"repay":Of(+t),Pn();return;case"hire":{let r=Ue("#hjob").value,a=+Ue("#hn").value,o=+Ue("#hd").value;fu(r,a,o),Pn();return}case"takejob":{let r=i.jobs.find(a=>a.id===t);r&&(r.taken=!0,pt("take_job"),ce(`Accepted: ${r.title}. Due ${si(r.due)}.`,1)),bi&&ds(mp()),Pt&&Pn();return}case"advice":pt("advice"),cn("Agriculture Extension Officer (AEO)",WS());return;case"chai":if(!ri(15,"Household","Chai"))return;Yn(15),i.player.energy=Math.min(100,i.player.energy+8),pt("chai"),ce(kS(),0),_i();return;case"dlg":NS(t);return;case"fill":FS(t);return;case"wear":{let[r,a]=t.split("|");i.custom[r]=+a,Ml(),bi&&ds(pp()),Pt&&Pn();return}case"paint":{let r=+t;if(i.custom.tractor===r)return;if(!ri(6e3,"General","Tractor repainting"))return ce("!Painting costs \u20B96,000.",2);i.custom.tractor=r,Ml(),ce("The workshop repainted your tractor.",1),ds(qg());return}case"housepaint":{if(i.custom.walls===+t)return;if(!ri(9e3,"Household","House painting"))return ce("!Painting the house costs \u20B99,000.",2);i.custom.walls=+t,Ml(),ce("The painters finished \u2013 the house looks new!",1),Pn();return}case"signname":{let r=(Ue("#signin").value||i.name).trim().slice(0,24);i.custom.sign=r,Ml(),ce("New farm name board painted.",1),Pn();return}case"solar":if(i.upgrades.solar)return;if(!ri(185e3,"General","Solar pump panels (after PM-KUSUM subsidy)"))return ce("!Need \u20B91,85,000 (after subsidy).",2);i.upgrades.solar=!0,ce("Solar panels installed: your pumps run 9 AM\u20134 PM even in power cuts.",1),Pn();return;case"audio":t==="music"?Le.music=!Le.music:t==="sfx"?Le.sfx=!Le.sfx:(Le.music&&Le.sfx?Le.music=!1:Le.sfx?Le.sfx=!1:Le.music=Le.sfx=!0,ce(Le.music?"Music and sounds on.":Le.sfx?"Music off \u2013 sounds on.":"All sound off.",0)),Pg(),Ln==="menu"?Eu():(Pn(),_i());return;case"tctl":Le.tctl=Le.tctl==="wheel"?"joy":"wheel",Hr(),rp(),Pn(),ce(Le.tctl==="wheel"?"Tractor: steering wheel and pedals.":"Tractor: joystick.",0);return;case"cruise":_t.cruise=!_t.cruise,_t.cruiseV=Math.abs(Nt)>.5?Nt:_e().tractor.lowered&&_e().tractor.hitch?tn[_e().tractor.hitch].speed:4,rp();return;case"tv":_.tvOn=!0,Yn(30),i.player.energy=Math.min(100,i.player.energy+3),cn("T-News Telangana \xB7 Rythu programme",$S());return;case"pooja":if(i.poojaDay===Fe())return ce("The deepam is already burning today.",0);ln("Lighting the deepam and praying",2.5,"hands",10,0,()=>(i.poojaDay=Fe(),pt("pooja"),i.player.energy=Math.min(100,i.player.energy+6),xn.pick(),"You lit the deepam. A calm start \u2013 energy +6."));return;case"swing":_.swing.userData.push=!0,ln("Resting on the uyyala",3,"idle",30,0,()=>(i.player.energy=Math.min(100,i.player.energy+12),"Rested on the swing for half an hour. Energy +12."));return;case"fridge":mt("milk")>=.5?(Gn("milk",.5),i.player.food=Math.min(100,i.player.food+12),i.player.energy=Math.min(100,i.player.energy+5),ce("Cold majjiga (buttermilk) with curry leaves and ginger. Food +12.",1)):(i.player.energy=Math.min(100,i.player.energy+2),ce("Only cold water \u2013 milk the buffalo for buttermilk.",0)),Yn(5),_i();return;case"sens":Le.sens=Kn(+(Le.sens+ +t).toFixed(1),.4,2.5),Hr(),Pn();return;case"save":Xg(+t),Pn();return;case"loadslot":Jf(!1,"",+t);return;case"quit":Tl(),Ru(),lt&&ap(),Eu();return;case"uisize":Le.ui=Kn(+(Le.ui+ +t).toFixed(2),.7,1.5),Hr(),document.documentElement.style.setProperty("--ui",Le.ui),Pn();return;case"help":cn("How to play",XS());return}}function Qf(n){pt("sell_any"),n.startsWith("ffb")?pt("sell_ffb"):n.startsWith("mosambi")?pt("sell_mos"):n!=="milk"&&pt("sell_crop")}function ap(){let n=_e().tractor;if(Object.assign(_t,{steer:0,gas:!1,brake:!1,cruise:!1}),lt)lt=!1,Nt=0,n.lowered=!1,ji(),_.player.position.set(n.x-Math.cos(n.ry)*2,0,n.z+Math.sin(n.ry)*2);else{if(Math.hypot(_.tractor.position.x-_.player.position.x,_.tractor.position.z-_.player.position.z)>4)return ce("Walk up to the tractor first.",0);lt=!0,In=null,Ue("#work").classList.add("hidden"),Ze.yaw=n.ry+Math.PI,ji(),xn.switch()}Bt=null,ai()}function $g(){let n=_e().tractor;if(!n.hitch||n.hitch==="trailer")return ce("No working implement hitched.",0);if(!n.lowered&&!Nr(n.hitch))return ce("!The rental period is over. Rent it again at the showroom.",2);n.lowered=!n.lowered,ji(),xn.thud(),ce(n.lowered?`${tn[n.hitch].name} working \u2013 drive slowly over the field (max ${Math.round(tn[n.hitch].speed*3.6)} km/h).`:"Implement raised.",0),ai()}function NS(n){let e=_e(),t=e.carry;n==="fillbag"?cn("Fill fertilizer bag (25 kg)",`<p>Bag now: ${t.fert.id?`${t.fert.kg.toFixed(1)} kg ${qe[t.fert.id].name}`:"empty"}. Choosing another fertilizer returns the rest to the store.</p>`+["urea","dap","mop","micro"].filter(i=>qe[i]).map(i=>`<button class="wide" data-act="fill:bag|${i}">${qe[i].name}<small>In store ${mt(i).toFixed(1)} kg \xB7 ${qe[i].desc||""}</small></button>`).join("")):n==="fillseed"?cn("Fill seed bag",`<p>Bag now: ${t.seed.crop?`${t.seed.kg.toFixed(1)} ${qe[Jt[t.seed.crop].seed].unit} ${Jt[t.seed.crop].name}`:"empty"}.</p>`+Object.entries(Jt).map(([i,s])=>`<button class="wide ${s.months.includes(gn())?"":"dim"}" data-act="fill:seed|${i}">${s.name} \u2013 ${s.seedPerAcre} ${qe[s.seed].unit}/acre<small>In store ${mt(s.seed).toFixed(1)} \xB7 sow in ${s.months.map(r=>Ir[r]).join(", ")} \xB7 ${s.days} days</small></button>`).join("")+'<p class="small">Buy seed at the Fertilizer & Seeds shop in the village.</p>'):n==="fillspray"?cn("Fill knapsack sprayer (16 L)",["insecticide","fungicide"].map(i=>`<button class="wide" data-act="fill:spray|${i}">${qe[i].name}<small>${qe[i].desc||""} \xB7 uses 0.25 ${qe[i].unit} per tank \xB7 in store ${mt(i).toFixed(2)}</small></button>`).join("")):n==="filldrill"?cn("Fill seed drill hopper",Object.entries(Jt).map(([i,s])=>`<button class="wide ${s.months.includes(gn())?"":"dim"}" data-act="fill:drill|${i}">${s.name}<small>In store ${mt(s.seed).toFixed(1)} ${qe[s.seed].unit} \xB7 ${s.seedPerAcre}/acre</small></button>`).join("")):n==="fillboom"?cn("Fill boom sprayer (400 L)",["insecticide","fungicide"].map(i=>`<button class="wide" data-act="fill:boom|${i}">${qe[i].name}<small>Uses 2 ${qe[i].unit} per 400 L tank \xB7 in store ${mt(i).toFixed(2)}</small></button>`).join("")):n==="wardrobe"?cn("Wardrobe",pp()):n==="ramulu"?cn("Give Ramulu a job",ZS()):n==="paint"?cn("Workshop \u2013 tractor paint",qg()):n==="jobs"&&cn("Rythu Vedika \u2013 job board",mp())}function FS(n){let[e,t]=n.split("|"),i=_e(),s=i.carry;if(e==="bag"){s.fert.id&&s.fert.id!==t&&(en(s.fert.id,s.fert.kg),s.fert={id:null,kg:0});let r=s.fert.id===t?s.fert.kg:0,a=Math.min(25-r,mt(t));if(a<=0)return ce(r?"The bag is already full.":`!No ${qe[t].name} in store \u2013 buy it in the village.`,2);Gn(t,a),s.fert={id:t,kg:r+a},ce(`Bag filled: ${s.fert.kg.toFixed(1)} kg ${qe[t].name}.`,1),i.tools.bag&&Sl("bag")}else if(e==="seed"){let r=Jt[t].seed;s.seed.crop&&s.seed.crop!==t&&(en(Jt[s.seed.crop].seed,s.seed.kg),s.seed={crop:null,kg:0});let a=s.seed.crop===t?s.seed.kg:0,o=Math.min(30-a,mt(r));if(o<=0)return ce(a?"The seed bag is already full.":`!No ${qe[r].name} in store \u2013 buy it in the village.`,2);Gn(r,o),s.seed={crop:t,kg:a+o},ce(`Seed bag: ${s.seed.kg.toFixed(1)} ${qe[r].unit} ${Jt[t].name}.`,1),i.tools.seedbag&&Sl("seedbag")}else if(e==="spray"){if(!Gn(t,.25))return ce(`!Need 0.25 ${qe[t].unit} of ${qe[t].name} in store.`,2);s.spray={chem:t,L:16},ce(`Sprayer filled with ${qe[t].name} mix (16 L).`,1),Sl("sprayer")}else if(e==="drill"){let r=i.tractor,a=Jt[t].seed;r.hopper.crop&&r.hopper.crop!==t&&(en(Jt[r.hopper.crop].seed,r.hopper.kg),r.hopper={crop:null,kg:0});let o=r.hopper.crop===t?r.hopper.kg:0,c=Math.min(gf-o,mt(a));if(c<=0)return ce(`!No ${qe[a].name} in store.`,2);Gn(a,c),r.hopper={crop:t,kg:o+c},ce(`Seed drill hopper: ${r.hopper.kg.toFixed(0)} ${qe[a].unit} ${Jt[t].name}.`,1)}else if(e==="boom"){if(!Gn(t,2))return ce(`!Need 2 ${qe[t].unit} of ${qe[t].name} in store.`,2);i.tractor.boom={chem:t,L:xf},ce(`Boom sprayer filled (400 L ${qe[t].name} mix).`,1)}xn.pour(),El(),Cl()}function US(){let n=nr({shirt:12720219,lower:12720219,sari:!0,skin:9067066});n.position.set(8.5,.3,6.2),_.scene.add(n),Jn.family=n;let e=[16119285,2001125,16635957,9315498,4431943,16740419,7162945,2533018],t=[[350,-58],[372,-58],[392,-58],[414,-58],[436,-58],[345,-70],[368,-70],[450,-72],[462,-54],[478,-58],[390,-70]];for(let s=0;s<10;s++){let r=s%3===0,a=nr({shirt:e[s%8],lower:r?e[(s+3)%8]:s%2?3043248:16447210,sari:r,towel:!r&&s%4===1?16777215:0,skin:[10251077,9067066,11566422][s%3]}),o=t[s%t.length];a.position.set(o[0],0,o[1]),Object.assign(a.userData,{goal:null,wait:Math.random()*4,spots:t}),_.scene.add(a),Jn.villagers.push(a)}let i=nr({shirt:15262936,lower:16447210,towel:12986408,skin:8015408,age:"old",build:.92});ul(i,{towelIdx:2,lowerIdx:0}),i.position.set(-20,0,-15),_.scene.add(i),Jn.ramulu=i;for(let s=0;s<6;s++){let r=nr({shirt:e[(s+2)%8],lower:s%2?3043248:16447210,sari:s%3===2,towel:s%3===2?0:16777215});r.visible=!1,_.scene.add(r),Jn.workers.push(r)}}function Oa(n,e,t,i,s,r){let a=e-n.position.x,o=t-n.position.z,c=Math.hypot(a,o);if(c<.4)return!0;let l=Math.min(c,s*i);return n.position.x+=a/c*l,n.position.z+=o/c*l,n.rotation.y=Math.atan2(a,o),Di(n,"walk",r,s/1.3),!1}var Ba=n=>n==="ffb"?"pole":n.startsWith("weed")?"hoe":n.startsWith("spray")?"sprayer":n.startsWith("fert")?"bag":"pick";function OS(n,e){if(Ln!=="play")return;let t=qn(),i=lt?_.tractor.position:_.player.position,s=Jn.family;if(s){let o=t>=6&&t<9||t>=18&&t<21,c=_e().sujTask&&_e().sujTask.day===Fe()?_e().sujTask:null,l=o?[8.5,5]:t>=21||t<6?[-7.5,4]:t<13?[-3,-15]:[-8,-11];if(c){if(l=[-24,-15.4],Oa(s,l[0],l[1],n,1.4,e)&&(s.rotation.y=Math.PI,Di(s,"hands",e),c.t=(c.t||0)+n,c.t>6)){let h=_e();if(h.sujTask=null,h.milked!==Fe()){h.milked=Fe();let u=5+(h.fedDay>=Fe()-1?3:0);en("milk",u),pt("milk"),ce(`Sujatha milked the buffalo: ${u} L in the store.`,1)}}s.position.y=0}else{let h=Oa(s,l[0],l[1],n,1.1,e);s.position.y=ur(s.position)?.3:0;let u=!o&&t>=9&&t<13;h?(mi(s,u?"hoe":null),Di(s,o?"hands":u?"hoe":"idle",e)):s.userData.toolId&&mi(s,null)}}let r=Jn.ramulu;if(r){let o=t>=8&&t<17?(_e().contracts.find(l=>l.ramulu)||{}).job:null,c=r.userData;if(o){let l=o.includes("palm")||o==="ffb"?_e().palms:_e().mos;if((!c.tree||c.jobId!==o)&&(c.jobId=o,c.tree=l[Math.floor(Math.random()*l.length)],c.work=0,mi(r,Ba(o)==="pick"?null:Ba(o))),Oa(r,c.tree.x+1.2,c.tree.z+1.2,n,1.8,e)&&(c.work+=n,r.rotation.y=Math.atan2(c.tree.x-r.position.x,c.tree.z-r.position.z),Di(r,Ba(o),e),c.work>9)){let h=l.filter(u=>Math.abs(u.x-c.tree.x)<14&&Math.abs(u.z-c.tree.z)<14);c.tree=h[Math.floor(Math.random()*h.length)],c.work=0}}else{c.jobId&&(c.jobId=null,c.tree=null,mi(r,null));let l=t>=5&&t<8?[-25.5,-15.2]:[-19.5,-14.5];Oa(r,l[0],l[1],n,1.6,e)&&(r.rotation.y=t>=5&&t<8?Math.PI:2.6,Di(r,t>=5&&t<8?"hands":"idle",e))}}if(Math.hypot(i.x-400,i.z+64)<260)for(let o of Jn.villagers){let c=o.userData;if(c.wait>0){c.wait-=n,Di(o,"idle",e);continue}if(!c.goal){let l=c.spots[Math.floor(Math.random()*c.spots.length)];c.goal=[l[0]+(Math.random()-.5)*6,l[1]+(Math.random()-.5)*4]}Oa(o,c.goal[0],c.goal[1],n,1.2,e)&&(c.goal=null,c.wait=2+Math.random()*8)}let a=[];if(t>=8&&t<17){for(let o of _e().contracts)if(!o.ramulu)for(let c=0;c<o.workers&&a.length<6;c++)a.push(o.job)}Jn.workers.forEach((o,c)=>{let l=a[c];o.visible=!!l;let h=o.userData;if(!l){h.tree=null,h.placed=!1;return}let u=l.includes("palm")||l==="ffb"?_e().palms:_e().mos;if((!h.tree||h.jobId!==l)&&(h.jobId=l,h.tree=u[Math.floor(Math.random()*u.length)],h.placed||(o.position.set(h.tree.x+3,0,h.tree.z-2),h.placed=!0),h.work=0,mi(o,Ba(l)==="pick"?null:Ba(l))),Oa(o,h.tree.x+1.2,h.tree.z+1.2,n,1.4,e)&&(h.work+=n,o.rotation.y=Math.atan2(h.tree.x-o.position.x,h.tree.z-o.position.z),Di(o,Ba(l),e),h.work>8)){let d=u.filter(f=>Math.abs(f.x-h.tree.x)<14&&Math.abs(f.z-h.tree.z)<14);h.tree=d[Math.floor(Math.random()*d.length)],h.work=0}})}function BS(){let n=_e(),e=[],t=n.mos.filter(r=>r.moisture<.3).length,i=n.palms.filter(r=>r.moisture<.3).length,s=n.palms.reduce((r,a)=>r+a.ripe.length,0);return n.player.food<35&&e.push("You have not eaten properly today. Sit, I will serve you something hot."),i>50&&e.push(`Ramulu said ${i} palms in the plantation look thirsty. Did the motor run today?`),t>40&&e.push(`The mosambi basins near the road are dry \u2013 ${t} trees. Check the valve.`),s>40&&e.push(`There are many orange bunches on the palms (${s}). The collection centre weighs FFB until 6 PM.`),mt("groceries")<3&&e.push("Rice and dal are almost finished. Please bring groceries from the kirana."),n.loan>35e4&&e.push("The bank loan keeps growing. Let us sell the fruit before prices fall."),gn()===9&&e.push("Bathukamma is coming! The girls are collecting tangedu and gunugu flowers."),n.milked!==Fe()&&e.push("The buffalo is waiting to be milked. The dairy point pays well for fresh milk."),e.push("Our elders always said: the land gives back what you give it.","Ask the officer at the Rythu Vedika before buying expensive pesticides.","The children want to ride in the tractor-trailer to the santha this week."),e[Math.floor(Math.random()*Math.min(e.length,3))]}function kS(){let n=["mosambi_a","ffb","maize","groundnut","cotton","tomato"].filter(s=>qe[s]),e=n[Math.floor(Math.random()*n.length)],t=O.pmul&&O.pmul[e]||1,i=t>1.08?"going up nicely":t<.93?"very low \u2013 better wait":"steady";return`Chai-wallah: "${qe[e].name} prices are ${i} this week \u2013 \u20B9${Br(e).toFixed(1)} at the centre."`}function Xg(n){try{localStorage.setItem(wl(n),JSON.stringify(_e())),ce(n===0?"Autosaved.":`Saved to slot ${n}.`,n===0?-1:1)}catch(e){ce("Save failed: "+e.message,3)}}function Tl(){Ln==="play"&&Xg(0)}window.grameenSave=Tl;document.addEventListener("visibilitychange",()=>{document.hidden&&Tl()});function $t(n){return String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}var hn=n=>`${Math.round(n*100)}%`;function vi(n,e=100,t=""){return`<span class="bar ${t}"><i style="width:${Kn(n/e*100,0,100)}%"></i></span>`}function ce(n,e=0){if(e<0)return;n=String(n),n.startsWith("!")&&(n=n.slice(1),e=Math.max(e,2),xn.bad());let t=document.createElement("div");for(t.className="toast l"+e,t.textContent=n,Ue("#toasts").prepend(t);Ue("#toasts").children.length>4;)Ue("#toasts").lastChild.remove();setTimeout(()=>t.classList.add("fade"),4200),setTimeout(()=>t.remove(),5e3)}function ai(){_i(),Ui(),Cl(),rp()}var GS=n=>/thunder|storm/i.test(n)?"\u26C8\uFE0F":/heavy rain/i.test(n)?"\u{1F327}\uFE0F":/rain|shower|drizzle/i.test(n)?"\u{1F326}\uFE0F":/cloud|overcast/i.test(n)?"\u26C5":/haze|mist|fog/i.test(n)?"\u{1F32B}\uFE0F":qn()>18.5||qn()<5.5?"\u{1F319}":"\u2600\uFE0F";function _i(){if(Ln!=="play")return;let n=_e(),e=n.weather,t=`<div class="clockrow"><span class="clock">${qh(n.min)}</span><span class="wxi">${GS(e.cond)}</span><span class="temp">${Mf().toFixed(0)}\xB0</span></div>
   <div class="date">${si(Fe())} \xB7 ${Dr(gn())}${n.power?"":' \xB7 <b class="warn">\u26A1 Power cut</b>'}</div>`;if(lt){let i=n.tractor;t+=`<div class="dash"><b>${Math.abs(Nt*3.6).toFixed(0)}</b> km/h <span class="fuel">\u26FD ${vi(i.fuel,60,i.fuel<8?"low":"gold")}</span>${i.hitch?`<span class="chip ${i.lowered?"ok":""}">${tn[i.hitch].name.split(" ")[0]}${i.hitch==="trailer"?` \xB7 ${Da().toFixed(0)} kg`:i.lowered?" \xB7 WORKING":" \xB7 raised"}</span>`:""}${i.hitch==="seeddrill"?`<span class="chip">\u{1F331} ${i.hopper.kg.toFixed(0)}</span>`:""}${i.hitch==="sprayer"?`<span class="chip">\u{1F4A7} ${i.boom.L.toFixed(0)} L</span>`:""}</div>`}Ue("#hud-left").innerHTML=t+qS(),Ue("#hud-mid").innerHTML=`<div class="cash"><span>\u20B9</span>${et(n.cash)}</div><div class="stats"><span title="Energy">\u26A1${vi(n.player.energy,100,n.player.energy<25?"low":"gold")}</span><span title="Food">\u{1F35B}${vi(n.player.food,100,n.player.food<25?"low":"")}</span></div>`,Ue("#hud-right").innerHTML=`<div class="seg">${[1,5,20].map(i=>`<button class="${Le.speed===i?"on":""}" data-act="speed:${i}">${i}\xD7</button>`).join("")}</div>
   <button class="ic" data-act="audio:cycle" title="Music / sound">${Le.music?"\u{1F50A}":Le.sfx?"\u{1F509}":"\u{1F507}"}</button><button class="ic" data-act="cam" title="Camera">${Ft===1?"\u{1F441}":"\u{1F3A5}"}</button><button class="ic ${Ft===2?"on":""}" data-act="map" title="Map">\u{1F5FA}\uFE0F</button><button class="farm" data-act="farm">\u{1F4F1} FARM</button>`}function Ui(){if(Ln!=="play")return;let n=Bt,e="";Ft===2?(e=`<div class="card"><b>Map</b><br><small>Drag to pan, pinch to zoom, tap a tree to inspect.</small><div class="places">${Gg.map((t,i)=>`<button data-act="travel:${i}">${t[0]}</button>`).join("")}</div></div>`,n&&(e+=Rg(n))):n&&(e=Rg(n)),Ue("#card").innerHTML=e,Ue("#actions").innerHTML=In?"":Wg(n).map(t=>`<button class="act ${t.cls}" data-act="${t.id}">${t.label}</button>`).join("")}function Rg(n){var e;if(n.kind==="mos"){let t=n.obj;return`<div class="card"><b>Mosambi ${t.id}</b> \xB7 ${(t.age/365).toFixed(1)} yrs<br>${eu(t)}${as(t)?` \xB7 ${t.fruits} fruit @ ${t.fw.toFixed(0)} g`:""}<br>Health ${vi(t.health)} Water ${vi(t.moisture,1,t.moisture<.3?"low":"blue")}<br>Weeds ${vi(t.weeds,100,"low")}${t.psylla>10?' <b class="warn">Psylla</b>':""}${t.canker>10?' <b class="warn">Canker</b>':""}</div>`}if(n.kind==="palm"){let t=n.obj;return`<div class="card"><b>Oil palm ${t.id}</b> \xB7 ${(t.age/365).toFixed(1)} yrs<br>Ripe bunches: <b>${t.ripe.length}</b>${t.ripe.some(i=>i>7)?' <b class="warn">over-ripe</b>':""} \xB7 developing ${t.bunches.length}<br>Health ${vi(t.health)} Water ${vi(t.moisture,1,t.moisture<.3?"low":"blue")}<br>Weeds ${vi(t.weeds,100,"low")}${t.beetle>10?' <b class="warn">Beetle</b>':""}</div>`}if(n.kind==="tile"){let t=n.obj,i=n.k,s=t.cut[i]?"Stubble (harvested)":t.sown[i]?t.stage==="Ready"?"Ripe \u2013 harvest":`${((e=Jt[t.crop])==null?void 0:e.name)||"Crop"} ${hn(t.growth)}`:["Unploughed","Ploughed","Fine tilth (rotavated)"][t.soil[i]],r=_e().jobs.find(a=>a.plot===t.id);return`<div class="card"><b>${t.name}</b> \xB7 patch ${String.fromCharCode(65+i%8)}${Math.floor(i/8)+1}<br>This patch: <b>${s}</b><br>Ploughed ${hn(Cs(t))} \xB7 sown ${hn(Or(t))} \xB7 weeds ${t.weeds.toFixed(0)}%${r?`<br><b class="ok">Job: ${$t(r.title)} \u2013 \u20B9${et(r.reward)}${r.taken?"":" (accept at Rythu Vedika)"}</b>`:""}</div>`}if(n.kind==="tractor"){let t=_e().tractor;return`<div class="card"><b>Tractor</b> \xB7 Diesel ${t.fuel.toFixed(1)} L \xB7 ${t.hitch?tn[t.hitch].name:"no implement"}</div>`}if(n.kind==="ramulu"){let t=_e().contracts.find(i=>i.ramulu);return`<div class="card"><b>Ramulu</b> \xB7 farmhand<br><small>${t?`Today: ${Li[t.job].name}`:"Waiting for work near the shed"}</small></div>`}if(n.kind==="family"){let t=qn();return`<div class="card"><b>Sujatha</b> (your wife)<br><small>${t>=6&&t<9||t>=18&&t<21?"Cooking in the kitchen":"Working around the house"}</small></div>`}if(n.kind==="anchor"){let t=n.id,i=n.obj.te?`<br><span class="te">${n.obj.te}</span>`:"";if(t.startsWith("pump_")){let s=t.slice(5),r=_e().pumps[s];return`<div class="card"><b>${n.obj.name}</b><br>${r.broken?'<b class="warn">Motor burnt out</b>':Qs(s)?'<b class="ok">RUNNING</b>':"Stopped"} \xB7 borewell ${sl(s).toFixed(0)} L/min<br>Timer ${r.auto?`${r.t0}:00\u2013${r.t1}:00`:"off"} \xB7 today ${(r.today/1e3).toFixed(1)} kL</div>`}if(t.startsWith("valve_"))return`<div class="card"><b>${n.obj.name}</b><br>${Cu(t)?'<b class="ok">OPEN</b>':'<b class="warn">CLOSED</b>'}</div>`;if(t.startsWith("gate_")){let s=_e().plots[+t.slice(5)];return`<div class="card"><b>${n.obj.name}</b><br>Gate ${s.gate?"OPEN":"closed"} \xB7 Canal ${rl()?ls()?"flowing today":"not your turn today":"closed this month"}</div>`}return t==="store"?`<div class="card"><b>${n.obj.name}</b>${i}<br><small>Bag: ${hr("bag")} \xB7 Seed: ${hr("seedbag")}${_e().tools.sprayer?" \xB7 Sprayer: "+hr("sprayer"):""}</small></div>`:t==="cattle"?`<div class="card"><b>${n.obj.name}</b>${i}<br><small>Milk in store: ${mt("milk").toFixed(0)} L \xB7 ${_e().milked===Fe()?"milked today":"not milked yet today"}</small></div>`:`<div class="card"><b>${n.obj.name}</b>${i}</div>`}return""}function HS(n){let e=Jt[n.crop],t=_e().jobs.find(i=>i.plot===n.id);return n.owner==="nbr"?`<p>${$t(n.name)} belongs to a neighbour.</p>${t?`<p class="ok">Open job: <b>${$t(t.title)}</b> \u2013 \u20B9${et(t.reward)}, due ${si(t.due)}. ${t.taken?"You accepted it.":"Accept it at the Rythu Vedika job board."}</p>`:"<p>No work offered here now. Check the Rythu Vedika job board.</p>"}`:`<table><tr><td>Stage</td><td>${n.stage}${e?` \u2013 ${e.name} ${hn(n.growth)}`:""}</td></tr><tr><td>Ploughed / sown</td><td>${hn(Cs(n))} / ${hn(Or(n))}</td></tr><tr><td>Soil water</td><td>${vi(n.moisture,1,"blue")} ${hn(n.moisture)}</td></tr><tr><td>Weeds / pests</td><td>${n.weeds.toFixed(0)}% / ${n.pest.toFixed(0)}%</td></tr><tr><td>Nitrogen</td><td>${n.n.toFixed(0)} (${Ur(n.n)})</td></tr><tr><td>Canal gate</td><td>${n.gate?"open":"closed"}</td></tr>${e?`<tr><td>Health / yield outlook</td><td>${n.health.toFixed(0)}% / ${hn(n.yp)}</td></tr><tr><td>Expected</td><td>${et(e.yieldKg*n.yp*Or(n))} kg</td></tr>`:""}</table>
  <p class="small">Each field is 64 patches of 8\xD78 m. Plough every patch (hoe, cultivator or rotavator \u2013 rotavated patches yield 5% more), sow it (seed bag or seed drill), open the canal gate on the south bund, top-dress urea, hoe or spray, and cut it when ripe (sickle or harvester).</p>`}function Cg(n){return`<table class="small"><tr><td>N</td><td>${n.n.toFixed(0)} ${Ur(n.n)}</td><td>P</td><td>${n.p.toFixed(0)} ${Ur(n.p)}</td></tr><tr><td>K</td><td>${n.k.toFixed(0)} ${Ur(n.k)}</td><td>Micro</td><td>${n.mi.toFixed(0)} ${Ur(n.mi)}</td></tr></table>`}function zS(n){let e=n.obj;return n.kind==="mos"?`<p><b>${eu(e)}</b>${e.bahar?` \xB7 bahar ${e.bahar}`:""}<br>Age ${(e.age/365).toFixed(1)} years \xB7 health ${e.health.toFixed(0)}%</p>
    <table><tr><td>Soil water</td><td>${hn(e.moisture)} ${vi(e.moisture,1,"blue")}</td></tr><tr><td>Fruit</td><td>${e.fruits} @ ${e.fw.toFixed(0)} g \xB7 quality ${hn(e.q)}</td></tr><tr><td>Expected yield</td><td>${tu(e).toFixed(0)} kg</td></tr>
    <tr><td>Psylla / canker / gummosis</td><td>${e.psylla.toFixed(0)} / ${e.canker.toFixed(0)} / ${e.gum.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${e.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${e.yearKg.toFixed(0)} kg</td></tr></table>${Cg(e)}
    <p class="small"><b>Bahar:</b> close the mosambi valve until soil water stays under 30% for 21 days ("Rested"), then irrigate heavily in a window \u2013 Ambe (Jan\u2013Feb), Mrig (Jun\u2013Jul) or Hasta (Sep\u2013Oct). Fruit matures ~220 days after flowering.</p>`:`<p>Age ${(e.age/365).toFixed(1)} years \xB7 health ${e.health.toFixed(0)}%</p><table><tr><td>Soil water</td><td>${hn(e.moisture)} ${vi(e.moisture,1,"blue")}</td></tr><tr><td>Ripe bunches</td><td>${e.ripe.length} (${su(e).toFixed(1)} kg each)${e.ripe.some(t=>t>7)?' \u2013 <b class="warn">over-ripe</b>':""}</td></tr><tr><td>Developing bunches</td><td>${e.bunches.length}</td></tr><tr><td>Bunches lost</td><td>${e.lost}</td></tr><tr><td>Beetle / bud rot</td><td>${e.beetle.toFixed(0)} / ${e.budRot.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${e.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${e.yearKg.toFixed(0)} kg</td></tr></table>${Cg(e)}<p class="small">A bunch ripens ~150 days after flowering (loose orange fruitlets) and rots 20 days later. Cut every 7\u201310 days with the pole and get FFB to the collection centre the same day.</p>`}function VS(){let n=_e().tractor;return`<p>Diesel <b>${n.fuel.toFixed(1)} L</b> / 60 L \xB7 Implement: <b>${n.hitch?tn[n.hitch].name:"none"}</b></p><table>${Object.entries(tn).map(([e,t])=>`<tr><td>${t.name}</td><td>${_e().machines[e]||e==="trailer"?"owned":_e().rentals[e]===Fe()?"rented today":"\u2014"}</td><td class="small">${t.desc}</td></tr>`).join("")}</table>
  ${n.hitch==="trailer"?`<p>Trailer load: ${Object.entries(_e().cargo).filter(([,e])=>e>0).map(([e,t])=>`${qe[e].name} ${t.toFixed(0)} kg`).join(", ")||"empty"}</p>`:""}${n.hitch==="seeddrill"?`<p>Seed hopper: ${n.hopper.kg.toFixed(1)} ${n.hopper.crop?Jt[n.hopper.crop].name:""}</p>`:""}${n.hitch==="sprayer"?`<p>Boom tank: ${n.boom.L.toFixed(0)} L ${n.boom.chem?qe[n.boom.chem].name:""}</p>`:""}
  <p class="small">Hitch at the rack beside the garage. On a field press <b>Lower</b> and drive slowly: every 8\xD78 m patch you pass gets ploughed / sown / sprayed / harvested. The boom sprayer also treats orchard trees you drive past.</p>`}function op(n){let e=_e().pumps[n];return`<p>${uu[n].name}: yield this month <b>${sl(n).toFixed(0)} L/min</b>. ${e.broken?'<b class="warn">Motor burnt out.</b>':Qs(n)?'<b class="ok">Running</b>':"Stopped"}${_e().power?"":' \xB7 <b class="warn">Power cut</b>'}</p>
   <table><tr><td>Daily timer</td><td><button data-act="pset:${n}|auto">${e.auto?"Enabled":"Disabled"}</button></td></tr>
   <tr><td>Start</td><td><button data-act="pset:${n}|t0|-1">\u2212</button> ${e.t0}:00 <button data-act="pset:${n}|t0|1">+</button></td></tr>
   <tr><td>Stop</td><td><button data-act="pset:${n}|t1|-1">\u2212</button> ${e.t1}:00 <button data-act="pset:${n}|t1|1">+</button></td></tr>
   <tr><td>Valves</td><td>${n==="palm"?`West ${e.valves[0]?"open":"closed"}, East ${e.valves[1]?"open":"closed"}`:e.valves[0]?"open":"closed"} <small>(turn them by hand at the red/green wheels in the field)</small></td></tr>
   <tr><td>Pumped today</td><td>${(e.today/1e3).toFixed(1)} kL</td></tr></table>
   <p class="small">Never run the pump with every valve closed \u2013 the motor overheats and burns out.</p>`}function ep(n){let e=(n==="fruit"?["mosambi_a","mosambi_b","mosambi_c"]:n==="opc"?["ffb","ffb_low"]:n==="dairy"?["milk"]:["paddy","maize","groundnut","cotton","tomato"]).filter(r=>qe[r]),t=_e().tractor,i=t.hitch==="trailer"&&(lt||Math.hypot(t.x-_.player.position.x,t.z-_.player.position.z)<30),s=e.map(r=>{let a=_e().cargo[r]||0,o=mt(r),c=al(r,1,!0),l=n==="dairy"?0:an.transportPerKg;return`<tr><td>${qe[r].name}</td><td>\u20B9${Br(r).toFixed(1)}</td>
    <td>${a>=1?`${a.toFixed(0)} ${qe[r].unit} ${i?`<button class="primary" data-act="sellc:${r}|${n}">Sell \u20B9${et(c.net*a)}</button>`:"<small>trailer not here</small>"}`:"\u2013"}</td>
    <td>${o>=1?`${o.toFixed(0)} ${qe[r].unit} <button data-act="sells:${r}|${n}">${n==="dairy"?"Sell":"Send by auto"} \u20B9${et(c.net*o-o*l)}</button>`:"\u2013"}</td></tr>`}).join("");return`<p class="small">Bring produce in your <b>tractor-trailer</b> (load it at the store) for full price. Produce still at the farm can be sent by auto-rickshaw for \u20B9${an.transportPerKg}/kg.</p>
   <table class="sell"><tr><th>Produce</th><th>Price</th><th>In trailer</th><th>At farm store</th></tr>${s}</table>`}function tp(n){let e=n==="kirana"?["groceries"]:n==="fuel"?["diesel"]:Object.keys(qe).filter(i=>["Fertilizer","Pesticide","Seed"].includes(qe[i].cat)),t=n==="fert"?Object.entries(fs).filter(([,i])=>i.price).map(([i,s])=>`<tr><td>${s.icon} ${s.name}<br><small>${s.desc||""}</small></td><td>tool</td><td>\u20B9${et(s.price)}</td><td>${_e().tools[i]?"owned":""}</td><td>${_e().tools[i]?"":`<button data-act="buytool:${i}">Buy</button>`}</td></tr>`).join(""):"";return`<p>Cash: <b>\u20B9${et(_e().cash)}</b></p><table class="sell"><tr><th>Item</th><th>Pack</th><th>Price</th><th>Have</th><th></th></tr>${t}${e.map(i=>{let s=qe[i],r=s.pack*s.buy,a=i==="groceries"?7:i==="diesel"?10:5;return`<tr><td>${s.name}<br><small>${s.desc||""}</small></td><td>${s.pack} ${s.unit}</td><td>\u20B9${et(r)}</td><td>${mt(i).toFixed(i==="insecticide"||i==="fungicide"?2:0)}</td><td><button data-act="buy:${i}|1|${n}">Buy 1</button><button data-act="buy:${i}|${a}|${n}">\xD7${a}</button></td></tr>`}).join("")}</table>`}function np(){let n=_e();return`<p>Cash: <b>\u20B9${et(n.cash)}</b>. Buy machines, or rent them for a day from the Custom Hiring Centre (delivered to your rack until midnight).</p><table class="sell"><tr><th>Machine</th><th>Buy</th><th>Rent / day</th></tr>${Object.entries(tn).filter(([e])=>e!=="trailer").map(([e,t])=>`<tr><td><b>${t.name}</b><br><small>${t.desc}</small></td><td>${n.machines[e]?"Owned":`<button data-act="buymach:${e}">\u20B9${et(t.price)}</button>`}</td><td>${n.machines[e]?"":n.rentals[e]===Fe()?"Rented today":`<button data-act="rentmach:${e}">\u20B9${et(t.rent)}</button>`}</td></tr>`).join("")}</table><p class="small">The Grameen Bank next door gives KCC loans at 7%.</p>`}var fp=n=>"#"+n.toString(16).padStart(6,"0");function pp(){let n=_e().custom;return`<p>Shirt</p><div class="row">${hl.map((e,t)=>`<button class="swatch ${n.shirt===t?"on":""}" style="background:${fp(e)}" data-act="wear:shirt|${t}"></button>`).join("")}</div>
   <p>Lower</p><div class="row">${Na.map((e,t)=>`<button class="${n.lower===t?"on":""}" data-act="wear:lower|${t}">${e[0]}</button>`).join("")}</div>
   <p>Head / towel</p><div class="row">${cl.map((e,t)=>`<button class="${n.towel===t?"on":""}" data-act="wear:towel|${t}">${e[0]}</button>`).join("")}</div>`}function qg(){let n=_e().custom;return`<p>Repainting costs \u20B96,000.</p><div class="row">${ml.map((e,t)=>`<button class="swatch big ${n.tractor===t?"on":""}" style="background:${fp(e)}" data-act="paint:${t}"></button>`).join("")}</div>`}function mp(){let n=_e();return`<p>Neighbours post field work here. Do it with your own machines or by hand; you get paid when it is done.</p>${n.jobs.length?n.jobs.map(e=>`<div class="card"><b>${$t(e.title)}</b> \u2013 \u20B9${et(e.reward)}<br><small>${e.type==="plough"?"Plough at least 90% of the field":"Cut all the ripe paddy"} \xB7 due ${si(e.due)}</small> ${e.taken?'<b class="ok">Accepted</b>':`<button class="primary" data-act="takejob:${e.id}">Accept</button>`}</div>`).join(""):"<p>No jobs posted today. Check again tomorrow.</p>"}<p class="small">Fields N1 and N2 are west of the farm, north of the leased land. Jobs completed: ${n.stats.jobs||0}.</p>`}function WS(){let n=gn(),e=[];e.push(`<b>Season:</b> ${Dr(n)} (${["Yasangi (Rabi)","Yasangi (Rabi)","Yasangi harvest","Summer \u2013 irrigate trees","Summer \u2013 irrigate trees","Vanakalam (Kharif) sowing","Vanakalam sowing","Vanakalam","Vanakalam","Kharif harvest / Yasangi prep","Yasangi sowing","Yasangi"][n]}).`);let t=Object.entries(Jt).filter(([,i])=>i.months.includes(n)).map(([,i])=>i.name);return e.push(`<b>Can be sown now:</b> ${t.join(", ")||"nothing \u2013 prepare land"}.`),e.push("<b>Mosambi:</b> 500 g N, 300 g P, 600 g K per tree per year in 2\u20133 splits. Spray imidacloprid at new flush against psylla."),e.push("<b>Oil palm:</b> harvest every 7\u201310 days; deliver FFB within 24 hours. Needs 150\u2013250 L water per palm per day in summer."),e.push("<b>Schemes:</b> Rythu Bharosa pays \u20B96,000/acre each season on 15 Jun and 15 Dec. Solar pumps under PM-KUSUM are subsidised (FARM \u25B8 Customize)."),e.map(i=>`<p>${i}</p>`).join("")}function $S(){let n=Jh(5),e=["mosambi_a","ffb","maize","paddy","groundnut","cotton","tomato","milk"].filter(i=>qe[i]),t=["Agriculture officers advise soil testing before Vanakalam sowing \u2013 free at the Rythu Vedika.","Oil palm growers: deliver FFB within 24 hours of cutting to get the full TS Oilfed price.","Citrus psylla is active on new flush \u2013 inspect mosambi leaves and spray if needed.","Rythu Bharosa instalments are credited on 15 June and 15 December.","Drip irrigation saves up to 40% water \u2013 check your laterals for blocked emitters.","Farmers are advised to keep harvested paddy covered \u2013 rain is likely this week."];return`<div class="grid"><div><b>Weather (IMD Hyderabad)</b><br>${n.map(i=>`${si(i.day).slice(0,10)}: ${i.cond}, ${i.tMin.toFixed(0)}\u2013${i.tMax.toFixed(0)}\xB0C${i.rain>1?`, rain ${i.rain.toFixed(0)} mm`:""}`).join("<br>")}</div>
  <div><b>Market prices today</b><br>${e.map(i=>`${qe[i].name}: \u20B9${Br(i).toFixed(1)}/${qe[i].unit}`).join("<br>")}</div></div>
  <p><b>Rythu news:</b> ${t[Fe()%t.length]}</p><p class="small">Watching took 30 minutes.</p>`}function XS(){return"<ul><li><b>Tools:</b> choose a tool on the bottom bar; actions that use it turn green. Fill bags at the store, the can at taps, cisterns or the canal.</li><li><b>Trees:</b> pick mosambi by hand, cut palm bunches with the pole, weed basins with the hoe, pour water, apply fertilizer, spray.</li><li><b>Irrigation:</b> start the motor at the pump house; open or close valves by hand at the wheels in the field (green = open); set daily timers on the starter panel.</li><li><b>Fields:</b> 64 patches each. Dig (hoe) or plough (cultivator/rotavator), sow (seed bag/drill), open the canal gate, top-dress, cut with the sickle or harvester.</li><li><b>Selling:</b> load the trailer at the store, drive to the village. FFB and milk spoil fast.</li><li><b>Jobs:</b> the Rythu Vedika board pays for ploughing or harvesting neighbours' fields.</li><li><b>You:</b> eat (stove, or ask Sujatha), sleep, have chai. Tired farmers move slowly.</li><li>1\xD7/5\xD7/20\xD7 speed up time. Keyboard: WASD, E act, F drive, R lower, M map, 1\u20139 tools.</li></ul>"}function Au(n,e,t,i){let s=0,r=()=>{let a=n[s],o=gl[a.who]||gl.narrator,c=s===n.length-1;bi={title:e,story:!0},Ue("#dialog").innerHTML=`<div class="scene ${a.who==="narrator"?"narr":""}"><div class="sc-head"><span class="chap">${$t(e)}</span>${t?`<span class="te">${t}</span>`:""}</div>
      <div class="sc-body"><div class="portrait" style="--pc:${o.color}"><span>${o.icon}</span></div><div class="sc-text"><b class="who" style="color:${o.color}">${$t(o.name)}</b>${o.role?`<small>${$t(o.role)}</small>`:""}<p>${$t(a.text)}</p></div></div>
      <div class="sc-foot"><span class="dots">${n.map((l,h)=>`<i class="${h===s?"on":""}"></i>`).join("")}</span><button class="primary" id="scnext">${c?i?"Continue \u25B6":t?"Let's begin \u25B6":"OK \u2714":"Next \u25B6"}</button></div></div>`,Ue("#dialog").classList.remove("hidden"),Ue("#scnext").onclick=l=>{if(l.stopPropagation(),xn.click(),c)if(El(),Tu){let h=Tu;Tu=null,h()}else setTimeout(()=>Ua(),300);else s++,r()}};i&&xn.coin(),r()}function qS(){let n=Fa(),e=yi(),t=yl();if(Le.questMin)return`<div class="quest min" data-act="questtoggle">\u{1F4DC} ${n?`Ch. ${e.ch+1}: ${$t(n.title)}`:"Chores"} \u25BE</div>`;let i=n?n.goals.map(r=>{let a=vu(r);return`<li class="${a.done?"done":""}"><i>${a.done?"\u2714":"\u25CB"}</i>${$t(r.text)}${a.label?` <em>${a.label}</em>`:""}</li>`}).join(""):"",s=t.list.map(r=>`<li class="${r.n>=r.need?"done":""}"><i>${r.n>=r.need?"\u2714":"\u25CB"}</i>${$t(r.text)}${r.need>1?` <em>${r.n}/${r.need}</em>`:""}</li>`).join("");return`<div class="quest" data-act="questtoggle">${n?`<div class="qh">\u{1F4DC} Chapter ${e.ch+1} \xB7 ${$t(n.title)}</div><ul>${i}</ul>`:'<div class="qh">\u{1F3C6} Story complete</div>'}<div class="qh sub">\u2600\uFE0F Today's chores${t.claimed?" \u2714":""}</div><ul>${s}</ul></div>`}function YS(){let n=yi();return'<p class="small">The main story: <b>Matti Bidda</b> (Son of the Soil). You can also play freely \u2013 chapters complete whenever you do the work.</p>'+xl.map((e,t)=>{let i=n.finished||t<n.ch?"done":t===n.ch?"now":"locked";return`<div class="card chapter ${i}"><b>${t+1}. ${$t(e.title)}</b> <span class="te">${e.te}</span> <span class="badge">${i==="done"?"\u2714 Done":i==="now"?"In progress":"\u{1F512}"}</span>
      ${i==="now"?`<ul>${e.goals.map(s=>{let r=vu(s);return`<li>${r.done?"\u2714":"\u25CB"} ${$t(s.text)} ${r.label}</li>`}).join("")}</ul><button data-act="replay">Replay chapter intro</button>`:""}</div>`}).join("")+`<h3>Cast</h3><div class="grid">${Object.entries(gl).filter(([e])=>!["narrator","ravi"].includes(e)).map(([,e])=>`<div><span class="avatar" style="--pc:${e.color}">${e.icon}</span> <b>${$t(e.name)}</b><br><small>${$t(e.role)}</small></div>`).join("")}</div>`}function jS(){let n=["Your father planted the first palm saplings with his own hands in 2018. He would talk to them every evening.","Never cut a half-ripe bunch, dora. Wait until five or six fruitlets fall on the ground.","Close the mosambi valve for three weeks before the bahar. The tree must rest and then it flowers like a festival.","Rats love the palm bunches. A clean circle around the trunk keeps them away.","When the power comes at dawn, the motor must already be on the timer, or we lose the whole morning.","The buffalo gives more milk when she is fed green fodder."];return n[Math.floor(Math.random()*n.length)]}function ZS(){let n=_e().contracts.find(e=>e.ramulu);return`<p>Ramulu works one day at a time for \u20B9${an.wage}. He starts at 8 AM, and you can watch him working in the orchard until 5 PM.</p>${n?`<p class="ok">Today he is doing: <b>${Li[n.job].name}</b>.</p>`:""}
   ${Object.entries(Li).map(([e,t])=>`<button class="wide" data-act="ramulujob:${e}" ${n?"disabled":""}>${t.name}<small>About ${t.perWorker} ${e==="ffb"?"bunches":"trees"} a day</small></button>`).join("")}`}function cn(n,e){bi={title:n},Ue("#dialog").innerHTML=`<div class="dlg"><div class="dh"><b>${$t(n)}</b><button data-act="closedlg">\u2715</button></div><div class="db">${e}</div></div>`,Ue("#dialog").classList.remove("hidden")}function ds(n){let e=Ue("#dialog .db");e&&(e.innerHTML=n),_i()}function El(){bi=null,Ue("#dialog").classList.add("hidden"),ai()}function lp(n){Pt=n,Pn(),Ue("#panel").classList.remove("hidden")}function Ru(){Pt=null,Ue("#panel").classList.add("hidden"),ai()}var JS=[["story","\u{1F4DC} Story"],["overview","Overview"],["trees","Trees"],["fields","Fields"],["water","Water"],["store","Store"],["market","Market"],["labour","Labour"],["jobs","Jobs"],["finance","Finance"],["diary","Diary"],["custom","Customize"],["system","Settings"]];function Pn(){if(!Pt)return;let n=_e(),e="";if(Pt==="story")e=YS();else if(Pt==="overview"){let t=Jh(5),i=n.palms.reduce((o,c)=>o+c.ripe.length,0),s=n.mos.filter(Ks).length,r=n.mos.filter(o=>o.moisture<.3).length,a=n.palms.filter(o=>o.moisture<.3).length;e=`<h3>${$t(n.name)} \xB7 ${si(Fe())}</h3>
    <div class="grid"><div><b>Today</b><br>${n.weather.cond}, ${n.weather.tMin.toFixed(0)}\u2013${n.weather.tMax.toFixed(0)}\xB0C, rain ${n.weather.rain.toFixed(0)} mm, ET\u2080 ${jh().toFixed(1)} mm</div>
    <div><b>Forecast</b><br>${t.map(o=>`${si(o.day).slice(0,3)}: ${o.cond} ${o.tMax.toFixed(0)}\xB0`).join("<br>")}</div>
    <div><b>To do</b><br>${s?`${s} mosambi trees ready to pick<br>`:""}${i?`${i} ripe palm bunches<br>`:""}${r?`<span class="warn">${r} mosambi trees dry</span><br>`:""}${a?`<span class="warn">${a} palms dry</span><br>`:""}${n.plots.filter(o=>o.stage==="Ready"&&o.owner!=="nbr").length?"Field crop ready to harvest<br>":""}${mt("ffb")>1?`<span class="warn">${mt("ffb").toFixed(0)} kg FFB waiting \u2013 sell today</span><br>`:""}${n.milked!==Fe()?"Milk the buffalo<br>":""}${n.jobs.filter(o=>o.taken).map(o=>`Job: ${$t(o.title)}<br>`).join("")}${n.player.food<30?"You are hungry \u2013 eat<br>":""}</div>
    <div><b>Money</b><br>Cash \u20B9${et(n.cash)}<br>KCC loan \u20B9${et(n.loan)}<br>Net \u20B9${et(n.cash-n.loan)}</div></div>
    <p class="small">Produced so far: mosambi ${et(n.stats.mosKg)} kg \xB7 FFB ${et(n.stats.ffbKg)} kg \xB7 field crops ${et(n.stats.cropKg)} kg \xB7 sales \u20B9${et(n.stats.revenue)} \xB7 jobs ${n.stats.jobs||0}</p>
    <button data-act="help">How to play</button>`}else if(Pt==="trees"){let t=(s,r)=>s.reduce((a,o)=>a+r(o),0)/s.length,i=Kh.map((s,r)=>`${s}: ${n.mos.filter(a=>a.stage===r).length}`).join(" \xB7 ");e=`<h3>Mosambi \u2013 300 trees</h3><p>Health ${t(n.mos,s=>s.health).toFixed(0)}% \xB7 soil water ${hn(t(n.mos,s=>s.moisture))} \xB7 ${i}<br>Fruit on trees: ${et(n.mos.reduce((s,r)=>s+(as(r)?r.fruits:0),0))} \xB7 expected ${et(n.mos.reduce((s,r)=>s+(as(r)?tu(r):0),0))} kg<br>Psylla in ${n.mos.filter(s=>s.psylla>5).length} trees \xB7 canker ${n.mos.filter(s=>s.canker>5).length} \xB7 weedy basins ${n.mos.filter(s=>s.weeds>50).length}</p>
    <h3>Oil palm \u2013 ${n.palms.length} palms</h3><p>Health ${t(n.palms,s=>s.health).toFixed(0)}% \xB7 soil water ${hn(t(n.palms,s=>s.moisture))}<br>Ripe bunches ${n.palms.reduce((s,r)=>s+r.ripe.length,0)} \xB7 developing ${n.palms.reduce((s,r)=>s+r.bunches.length,0)} \xB7 lost ${n.palms.reduce((s,r)=>s+r.lost,0)}<br>Beetle in ${n.palms.filter(s=>s.beetle>5).length} palms \xB7 weedy circles ${n.palms.filter(s=>s.weeds>50).length}</p>`}else if(Pt==="fields")e=`<p>Canal: ${rl()?ls()?'<b class="ok">flowing today</b> (your warabandi turn)':"flowing on alternate days \u2013 not today":"closed this month"} \xB7 Lease rent \u20B9${et(an.leaseRentPerAcre*6)}/year, paid Jan & Jul.</p>${n.plots.filter(t=>t.owner!=="nbr").map(t=>`<div class="card"><b>${t.name}</b> \xB7 ${t.stage}${Jt[t.crop]?` \u2013 ${Jt[t.crop].name} ${hn(t.growth)}`:""}<br>Ploughed ${hn(Cs(t))} \xB7 sown ${hn(Or(t))} \xB7 water ${vi(t.moisture,1,"blue")} weeds ${t.weeds.toFixed(0)}%</div>`).join("")}`;else if(Pt==="water")e=["palm","mos"].map(t=>`<h3>${uu[t].name}</h3>${op(t)}`).join("")+`<p class="small">${n.upgrades.solar?"Solar panels: pumps also run 9 AM\u20134 PM during power cuts.":"Tip: solar panels (Customize) keep pumps running during power cuts."} Pumps are switched on and off at the pump houses themselves.</p>`;else if(Pt==="store"){let t={};for(let[i,s]of Object.entries(n.inv)){let r=qe[i];!r||s<.005||(t[r.cat]=t[r.cat]||[]).push(`${r.name}: <b>${s.toFixed(s<10?2:0)} ${r.unit}</b>`)}e=Object.entries(t).map(([i,s])=>`<h3>${i}</h3><p>${s.join("<br>")}</p>`).join("")+`<h3>Carried</h3><p>Water can ${hr("can")} \xB7 Fertilizer bag ${hr("bag")} \xB7 Seed bag ${hr("seedbag")}${n.tools.sprayer?" \xB7 Sprayer "+hr("sprayer"):""}</p><h3>Trailer</h3><p>${Object.entries(n.cargo).filter(([,i])=>i>0).map(([i,s])=>`${qe[i].name} ${s.toFixed(0)} kg`).join("<br>")||"empty"}</p>`}else if(Pt==="market")e=`<p>Today's prices at the village centres. Call a trader to collect from the farm gate (lower price plus transport) \u2013 or haul it yourself for full price.</p><table class="sell"><tr><th>Produce</th><th>Price</th><th>At farm</th><th></th></tr>${du().map(t=>{let i=mt(t);return`<tr><td>${qe[t].name}</td><td>\u20B9${Br(t).toFixed(1)}</td><td>${i.toFixed(0)}</td><td>${i>=1?`<button data-act="sellgate:${t}">Trader \u20B9${et(al(t,i,!1).net)}</button>`:""}</td></tr>`}).join("")}</table>`;else if(Pt==="labour")e=`<p>Daily wage \u20B9${an.wage}. Workers come at 8 AM and you can watch them in the orchard; wages are paid at 5 PM and results go to the diary.</p>
    <div class="row"><select id="hjob">${Object.entries(Li).map(([t,i])=>`<option value="${t}">${i.name} (${i.perWorker}/worker/day)</option>`).join("")}</select>
    <select id="hn">${[2,4,6,8,10].map(t=>`<option>${t}</option>`).join("")}</select> workers <select id="hd">${[1,2,3,5,7].map(t=>`<option>${t}</option>`).join("")}</select> days <button class="primary" data-act="hire">Hire</button></div>
    <h3>Active contracts</h3>${n.contracts.length?n.contracts.map(t=>`<p>${Li[t.job].name}: ${t.workers} workers, ${t.days} day(s) left</p>`).join(""):"<p>None.</p>"}`;else if(Pt==="jobs")e=mp();else if(Pt==="finance"){let t=Object.entries(n.monthly).sort((s,r)=>s[0]-r[0]).slice(-12),i=Math.max(1,...t.map(([,s])=>Math.max(s.rev,s.cost)));e=`<div class="grid"><div><b>Cash</b><br>\u20B9${et(n.cash)}</div><div><b>KCC loan (7%)</b><br>\u20B9${et(n.loan)}</div>
     <div><b>Bank</b><br><button data-act="loan:50000">Borrow \u20B950,000</button><button data-act="loan:200000">Borrow \u20B92,00,000</button><br><button data-act="repay:50000">Repay \u20B950,000</button><button data-act="repay:${Math.ceil(n.loan)}">Repay all</button></div></div>
     <h3>Profit by enterprise</h3><table><tr><th></th><th>Revenue</th><th>Costs</th><th>Profit</th></tr>${Object.entries(n.byEnt).map(([s,r])=>`<tr><td>${s}</td><td>\u20B9${et(r.rev)}</td><td>\u20B9${et(r.cost)}</td><td>\u20B9${et(r.rev-r.cost)}</td></tr>`).join("")}</table>
     <h3>Cash flow by month</h3><div class="chart">${t.map(([s,r])=>`<div class="col"><i class="rev" style="height:${r.rev/i*100}%"></i><i class="cost" style="height:${r.cost/i*100}%"></i><span>${Ir[s%12]}</span></div>`).join("")}</div>
     <h3>Ledger</h3><table class="small">${n.ledger.slice(0,40).map(s=>`<tr><td>${si(s.d).slice(4)}</td><td>${$t(s.desc)}</td><td class="${s.a<0?"neg":"pos"}">\u20B9${et(s.a)}</td></tr>`).join("")}</table>`}else if(Pt==="diary")e=n.journal.slice(0,80).map(t=>`<p class="j l${t.level}"><small>${si(t.d).slice(4)} ${t.t}</small><br>${$t(t.text)}</p>`).join("");else if(Pt==="custom")e=`<h3>You</h3><p>You can also change at the wardrobe in the bedroom.</p>${pp()}
    <h3>Farmhouse colour (\u20B99,000)</h3><div class="row">${dg.map((t,i)=>`<button class="swatch big ${n.custom.walls===i?"on":""}" style="background:${fp(t)}" data-act="housepaint:${i}"></button>`).join("")}</div>
    <h3>Farm name board</h3><div class="row"><input id="signin" maxlength="24" value="${$t(n.custom.sign||n.name)}"><button data-act="signname">Paint board</button></div>
    <h3>Tractor colour</h3><p>Visit the workshop at the Tractor Showroom in the village (\u20B96,000).</p>
    <h3>Upgrades</h3><button class="wide" data-act="solar" ${n.upgrades.solar?"disabled":""}>\u2600\uFE0F Solar panels for both pumps \u2013 \u20B91,85,000 after PM-KUSUM subsidy<small>${n.upgrades.solar?"Installed":"Pumps keep running 9 AM\u20134 PM during power cuts"}</small></button>`;else if(Pt==="system"){let t=i=>{let s=localStorage.getItem(wl(i));if(!s)return"empty";try{let r=JSON.parse(s);return`${$t(r.name)} \u2013 ${si(Math.floor(r.min/1440))}`}catch{return"?"}};e=`<h3>Save / Load</h3>${[1,2,3].map(i=>`<div class="row">Slot ${i}: ${t(i)} <button data-act="save:${i}">Save</button>${localStorage.getItem(wl(i))?`<button data-act="loadslot:${i}">Load</button>`:""}</div>`).join("")}<div class="row">Autosave: ${t(0)} <button data-act="loadslot:0">Load</button></div>
    <h3>Music & sound</h3><div class="row"><button class="${Le.music?"on":""}" data-act="audio:music">\u{1F3B5} Music ${Le.music?"ON":"OFF"}</button> volume <input type="range" min="0" max="1" step="0.05" value="${Le.musicVol}" data-set="musicVol"></div>
    <div class="row"><button class="${Le.sfx?"on":""}" data-act="audio:sfx">\u{1F50A} Sounds ${Le.sfx?"ON":"OFF"}</button> volume <input type="range" min="0" max="1" step="0.05" value="${Le.sfxVol}" data-set="sfxVol"></div>
    <p class="small">The \u{1F50A} button at the top of the screen also switches music and sounds: all on \u2192 music off \u2192 everything off.</p>
    <p class="small">Your own songs: put day.mp3, evening.mp3 and night.mp3 in a "music" folder next to the game's index.html and they replace the generated folk tune.</p>
    <h3>Controls & display</h3><div class="row">Look sensitivity <button data-act="sens:-0.2">\u2212</button> ${Le.sens.toFixed(1)} <button data-act="sens:0.2">+</button></div>
    <div class="row">Tractor controls <button data-act="tctl">${Le.tctl==="wheel"?"Steering wheel + pedals":"Joystick"}</button></div>
    <div class="row">Interface size <button data-act="uisize:-0.1">\u2212</button> ${Math.round(Le.ui*100)}% <button data-act="uisize:0.1">+</button></div>
    <div class="row">Graphics ${["Low","Medium","High"].map((i,s)=>`<button class="${Le.quality===s?"on":""}" data-act="quality:${s}">${i}</button>`).join("")}</div>
    <div class="row"><button data-act="quit">Save & quit to menu</button></div>`}Ue("#panel").innerHTML=`<div class="ph"><div class="tabs">${JS.map(([t,i])=>`<button class="${Pt===t?"on":""}" data-act="tab:${t}">${i}</button>`).join("")}</div><button data-act="close">\u2715</button></div><div class="pb">${e}</div>`}function cr(){if(!_.ffbHeap)return;let n=mt("ffb")+mt("ffb_low");_.ffbHeap.visible=n>1,_.ffbHeap.scale.set(Math.min(2.5,.5+n/800),Math.min(1.5,.3+n/1500),Math.min(2.5,.5+n/800));let e=mt("mosambi_a")+mt("mosambi_b")+mt("mosambi_c");_.fruitCrates.children.forEach((r,a)=>r.visible=e>a*60);let t=["paddy","maize","groundnut","cotton","tomato"].reduce((r,a)=>r+mt(a),0);_.grainBags.children.forEach((r,a)=>r.visible=t>a*100);let i=_.tractor.userData.impl.trailer.userData.cargo,s=Da();i.visible=s>1,i.scale.set(1,.3+Math.min(1.2,s/2e3),1.4)}})();
