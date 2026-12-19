(()=>{var Vx=Object.defineProperty;var im=(n,e)=>{for(var t in e)Vx(n,t,{get:e[t],enumerable:!0})};var qm=0,Qd=1,Ym=2;var Or=1,jm=2,Fa=3,tr=0,bn=1,Nt=2,Rs=0,Ua=1,el=2,ef=3,tf=4,Km=5;var Br=100,Zm=101,Jm=102,Qm=103,e0=104,t0=200,n0=201,i0=202,s0=203,nf=204,sf=205,r0=206,a0=207,o0=208,l0=209,c0=210,h0=211,u0=212,d0=213,f0=214,Bc=0,kc=1,Gc=2,xa=3,Hc=4,zc=5,Vc=6,Wc=7,bh=0,p0=1,m0=2,as=0,tl=1,nl=2,il=3,kr=4,sl=5,rl=6,al=7;var rf=300,Gr=301,Oa=302,Mh=303,Sh=304,ya=1e3,ns=1001,$c=1002,Ln=1003,g0=1004;var ol=1005;var Qn=1006,wh=1007;var Cs=1008;var hi=1009,af=1010,of=1011,Ba=1012,Th=1013,Yi=1014,Ui=1015,Mn=1016,Eh=1017,Ah=1018,Hr=1020,lf=35902,cf=35899,hf=1021,uf=1022,ji=1023,Ts=1026,Ps=1027,Rh=1028,Ch=1029,nr=1030,Ph=1031;var Ih=1033,ll=33776,cl=33777,hl=33778,ul=33779,Lh=35840,Dh=35841,Nh=35842,Fh=35843,Uh=36196,Oh=37492,Bh=37496,kh=37488,Gh=37489,dl=37490,Hh=37491,zh=37808,Vh=37809,Wh=37810,$h=37811,Xh=37812,qh=37813,Yh=37814,jh=37815,Kh=37816,Zh=37817,Jh=37818,Qh=37819,eu=37820,tu=37821,nu=36492,iu=36494,su=36495,ru=36283,au=36284,fl=36285,ou=36286;var vo=2300,Xc=2301,Uc=2302,Gd=2303,Hd=2400,zd=2401,Vd=2402;var x0=3200;var lu=0,y0=1,Is="",In="srgb",_o="srgb-linear",bo="linear",bt="srgb";var Oc=7680;var v0=519,_0=512,b0=513,M0=514,df=515,S0=516,w0=517,ff=518,pf=519,mf=35044;var gf="300 es",Ni=2e3,va=2001;function Wx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $x(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function T0(){let n=Mo("canvas");return n.style.display="block",n}var sm={},_a=null;function So(...n){let e="THREE."+n.shift();_a?_a("log",e,...n):console.log(e,...n)}function E0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=E0(n);let e="THREE."+n.shift();if(_a)_a("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Xe(...n){n=E0(n);let e="THREE."+n.shift();if(_a)_a("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function go(...n){let e=n.join(" ");e in sm||(sm[e]=!0,He(...n))}function A0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var R0={[Bc]:Bc,[Gc]:Vc,[Hc]:Hc,[xa]:zc,[kc]:kc,[Vc]:Gc,[Wc]:Wc,[zc]:xa},is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fd=Math.PI/180,qc=180/Math.PI;function ir(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[t&63|128]+$n[t>>8&255]+"-"+$n[t>>16&255]+$n[t>>24&255]+$n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Xx(n,e){return(n%e+e)%e}function pd(n,e,t){return(1-t)*n+t*e}function C0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function P0(n,e){if(e.constructor===Float32Array)return n;let t=cu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function I0(n,e){if(e.constructor===Float32Array)return n;let t=cu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Mf=class Mf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mf.prototype.isVector2=!0;var ae=Mf,Un=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*b;m<0&&(d=-d,f=-f,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+b*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+b*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sf=class Sf{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return md.copy(this).projectOnVector(e),this.sub(md)}reflect(e){return this.sub(md.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sf.prototype.isVector3=!0;var C=Sf,md=new C,rm=new Un,wf=class wf{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],b=s[0],m=s[3],g=s[6],y=s[1],M=s[4],_=s[7],A=s[2],E=s[5],v=s[8];return r[0]=a*b+o*y+l*A,r[3]=a*m+o*M+l*E,r[6]=a*g+o*_+l*v,r[1]=c*b+h*y+u*A,r[4]=c*m+h*M+u*E,r[7]=c*g+h*_+u*v,r[2]=d*b+f*y+p*A,r[5]=d*m+f*M+p*E,r[8]=d*g+f*_+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(s*c-h*i)*b,e[2]=(o*i-s*a)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return go("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gd.makeScale(e,t)),this}rotate(e){return go("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gd.makeRotation(-e)),this}translate(e,t){return go("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wf.prototype.isMatrix3=!0;var Ye=wf,gd=new Ye,am=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),om=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qx(){let n={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=ma(s.r),s.g=ma(s.g),s.b=ma(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_o]:{primaries:e,whitePoint:i,transfer:bo,toXYZ:am,fromXYZ:om,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:am,fromXYZ:om,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),n}var ct=qx();function ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zr,Yc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zr===void 0&&(Zr=Mo("canvas")),Zr.width=e.width,Zr.height=e.height;let s=Zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Zr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Mo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ws(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ws(t[i]/255)*255):t[i]=ws(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yx=0,ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xd(s[a].image)):r.push(xd(s[a]))}else r=xd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function xd(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Yc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var jx=0,yd=new C,ei=class n extends is{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ns,s=ns,r=Qn,a=Cs,o=ji,l=hi,c=n.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=ir(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yd).x}get height(){return this.source.getSize(yd).y}get depth(){return this.source.getSize(yd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ya:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case $c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ya:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case $c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=rf;ei.DEFAULT_ANISOTROPY=1;var Tf=class Tf{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(f+1)/2,A=(g+1)/2,E=(h+d)/4,v=(u+b)/4,T=(p+m)/4;return M>_&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=v/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=v/r,s=T/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-b)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tf.prototype.isVector4=!0;var Vt=Tf,jc=class extends is{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ba(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends jc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wo=class extends ei{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends ei{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _h=class _h{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,b,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _h().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Jr.setFromMatrixColumn(e,0).length(),r=1/Jr.setFromMatrixColumn(e,1).length(),a=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kx,e,Zx)}lookAt(e,t,i){let s=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Ws.crossVectors(i,gi),Ws.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Ws.crossVectors(i,gi)),Ws.normalize(),ac.crossVectors(gi,Ws),s[0]=Ws.x,s[4]=ac.x,s[8]=gi.x,s[1]=Ws.y,s[5]=ac.y,s[9]=gi.y,s[2]=Ws.z,s[6]=ac.z,s[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],b=i[6],m=i[10],g=i[14],y=i[3],M=i[7],_=i[11],A=i[15],E=s[0],v=s[4],T=s[8],N=s[12],P=s[1],U=s[5],B=s[9],X=s[13],D=s[2],z=s[6],V=s[10],W=s[14],se=s[3],Y=s[7],te=s[11],ne=s[15];return r[0]=a*E+o*P+l*D+c*se,r[4]=a*v+o*U+l*z+c*Y,r[8]=a*T+o*B+l*V+c*te,r[12]=a*N+o*X+l*W+c*ne,r[1]=h*E+u*P+d*D+f*se,r[5]=h*v+u*U+d*z+f*Y,r[9]=h*T+u*B+d*V+f*te,r[13]=h*N+u*X+d*W+f*ne,r[2]=p*E+b*P+m*D+g*se,r[6]=p*v+b*U+m*z+g*Y,r[10]=p*T+b*B+m*V+g*te,r[14]=p*N+b*X+m*W+g*ne,r[3]=y*E+M*P+_*D+A*se,r[7]=y*v+M*U+_*z+A*Y,r[11]=y*T+M*B+_*V+A*te,r[15]=y*N+M*X+_*W+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],b=e[7],m=e[11],g=e[15],y=l*f-c*d,M=o*f-c*u,_=o*d-l*u,A=a*f-c*h,E=a*d-l*h,v=a*u-o*h;return t*(b*y-m*M+g*_)-i*(p*y-m*A+g*E)+s*(p*M-b*A+g*v)-r*(p*_-b*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],b=e[13],m=e[14],g=e[15],y=t*o-i*a,M=t*l-s*a,_=t*c-r*a,A=i*l-s*o,E=i*c-r*o,v=s*c-r*l,T=h*b-u*p,N=h*m-d*p,P=h*g-f*p,U=u*m-d*b,B=u*g-f*b,X=d*g-f*m,D=y*X-M*B+_*U+A*P-E*N+v*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return e[0]=(o*X-l*B+c*U)*z,e[1]=(s*B-i*X-r*U)*z,e[2]=(b*v-m*E+g*A)*z,e[3]=(d*E-u*v-f*A)*z,e[4]=(l*P-a*X-c*N)*z,e[5]=(t*X-s*P+r*N)*z,e[6]=(m*_-p*v-g*M)*z,e[7]=(h*v-d*_+f*M)*z,e[8]=(a*B-o*P+c*T)*z,e[9]=(i*P-t*B-r*T)*z,e[10]=(p*E-b*_+g*y)*z,e[11]=(u*_-h*E-f*y)*z,e[12]=(o*N-a*U-l*T)*z,e[13]=(t*U-i*N+s*T)*z,e[14]=(b*M-p*A-m*y)*z,e[15]=(h*A-u*M+d*y)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,b=a*h,m=a*u,g=o*u,y=l*c,M=l*h,_=l*u,A=i.x,E=i.y,v=i.z;return s[0]=(1-(b+g))*A,s[1]=(f+_)*A,s[2]=(p-M)*A,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(d+g))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(p+M)*v,s[9]=(m-y)*v,s[10]=(1-(d+b))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Jr.set(s[0],s[1],s[2]).length(),o=Jr.set(s[4],s[5],s[6]).length(),l=Jr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wi.copy(this);let c=1/a,h=1/o,u=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=h,Wi.elements[5]*=h,Wi.elements[6]*=h,Wi.elements[8]*=u,Wi.elements[9]*=u,Wi.elements[10]*=u,t.setFromRotationMatrix(Wi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ni,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===Ni)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===va)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ni,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===Ni)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===va)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};_h.prototype.isMatrix4=!0;var ot=_h,Jr=new C,Wi=new ot,Kx=new C(0,0,0),Zx=new C(1,1,1),Ws=new C,ac=new C,gi=new C,lm=new ot,cm=new Un,oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cm.setFromEuler(this),this.setFromQuaternion(cm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jx=0,hm=new C,Qr=new Un,ys=new ot,oc=new C,so=new C,Qx=new C,ey=new Un,um=new C(1,0,0),dm=new C(0,1,0),fm=new C(0,0,1),pm={type:"added"},ty={type:"removed"},ea={type:"childadded",child:null},vd={type:"childremoved",child:null},vn=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new oi,i=new Un,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ye}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(um,e)}rotateY(e){return this.rotateOnAxis(dm,e)}rotateZ(e){return this.rotateOnAxis(fm,e)}translateOnAxis(e,t){return hm.copy(e).applyQuaternion(this.quaternion),this.position.add(hm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(um,e)}translateY(e){return this.translateOnAxis(dm,e)}translateZ(e){return this.translateOnAxis(fm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oc.copy(e):oc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(so,oc,this.up):ys.lookAt(oc,so,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(ys),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pm),ea.child=e,this.dispatchEvent(ea),ea.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ty),vd.child=e,this.dispatchEvent(vd),vd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ys.multiply(e.parent.matrixWorld)),e.applyMatrix4(ys),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pm),ea.child=e,this.dispatchEvent(ea),ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,Qx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,ey,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new C(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var We=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},Sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new We;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},L0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},lc={h:0,s:0,l:0};function _d(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Xx(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=_d(a,r,e+1/3),this.g=_d(a,r,e),this.b=_d(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=In){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){let i=L0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return ct.workingToColorSpace(Xn.copy(this),e),Math.round(ht(Xn.r*255,0,255))*65536+Math.round(ht(Xn.g*255,0,255))*256+Math.round(ht(Xn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Xn.copy(this),t);let i=Xn.r,s=Xn.g,r=Xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=In){ct.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,i=Xn.g,s=Xn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($s),this.setHSL($s.h+e,$s.s+t,$s.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($s),e.getHSL(lc);let i=pd($s.h,lc.h,t),s=pd($s.s,lc.s,t),r=pd($s.l,lc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new Ne;Ne.NAMES=L0;var To=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Eo=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$i=new C,vs=new C,bd=new C,_s=new C,ta=new C,na=new C,mm=new C,Md=new C,Sd=new C,wd=new C,Td=new Vt,Ed=new Vt,Ad=new Vt,Ss=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),$i.subVectors(e,t),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){$i.subVectors(s,t),vs.subVectors(i,t),bd.subVectors(e,t);let a=$i.dot($i),o=$i.dot(vs),l=$i.dot(bd),c=vs.dot(vs),h=vs.dot(bd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(a,_s.y),l.addScaledVector(o,_s.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Td.setScalar(0),Ed.setScalar(0),Ad.setScalar(0),Td.fromBufferAttribute(e,t),Ed.fromBufferAttribute(e,i),Ad.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Td,r.x),a.addScaledVector(Ed,r.y),a.addScaledVector(Ad,r.z),a}static isFrontFacing(e,t,i,s){return $i.subVectors(i,t),vs.subVectors(e,t),$i.cross(vs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),$i.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ta.subVectors(s,i),na.subVectors(r,i),Md.subVectors(e,i);let l=ta.dot(Md),c=na.dot(Md);if(l<=0&&c<=0)return t.copy(i);Sd.subVectors(e,s);let h=ta.dot(Sd),u=na.dot(Sd);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(ta,a);wd.subVectors(e,r);let f=ta.dot(wd),p=na.dot(wd);if(p>=0&&f<=p)return t.copy(r);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(na,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return mm.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(mm,o);let g=1/(m+b+d);return a=b*g,o=d*g,t.copy(i).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ss=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xi):Xi.fromBufferAttribute(r,a),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cc.copy(i.boundingBox)),cc.applyMatrix4(e.matrixWorld),this.union(cc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),hc.subVectors(this.max,ro),ia.subVectors(e.a,ro),sa.subVectors(e.b,ro),ra.subVectors(e.c,ro),Xs.subVectors(sa,ia),qs.subVectors(ra,sa),Ar.subVectors(ia,ra);let t=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-Ar.z,Ar.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,Ar.z,0,-Ar.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-Ar.y,Ar.x,0];return!Rd(t,ia,sa,ra,hc)||(t=[1,0,0,0,1,0,0,0,1],!Rd(t,ia,sa,ra,hc))?!1:(uc.crossVectors(Xs,qs),t=[uc.x,uc.y,uc.z],Rd(t,ia,sa,ra,hc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bs=[new C,new C,new C,new C,new C,new C,new C,new C],Xi=new C,cc=new ss,ia=new C,sa=new C,ra=new C,Xs=new C,qs=new C,Ar=new C,ro=new C,hc=new C,uc=new C,Rr=new C;function Rd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Rr.fromArray(n,r);let o=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),l=e.dot(Rr),c=t.dot(Rr),h=i.dot(Rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cn=new C,dc=new ae,iy=0,yn=class extends is{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mf,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=e!==void 0?cu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dc.fromBufferAttribute(this,t),dc.applyMatrix3(e),this.setXY(t,dc.x,dc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):P0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):I0(e,this.array)}};var Ao=class extends yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ro=class extends yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends yn{constructor(e,t,i){super(new Float32Array(e),t,i)}},sy=new ss,ao=new C,Cd=new C,rs=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):sy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ao,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(Cd)),this.expandByPoint(ao.copy(e.center).sub(Cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ry=0,Di=new ot,Pd=new vn,aa=new C,xi=new ss,oo=new ss,Pn=new C,Rt=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wx(e)?Ro:Ao)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Di.makeRotationFromQuaternion(e),this.applyMatrix4(Di),this}rotateX(e){return Di.makeRotationX(e),this.applyMatrix4(Di),this}rotateY(e){return Di.makeRotationY(e),this.applyMatrix4(Di),this}rotateZ(e){return Di.makeRotationZ(e),this.applyMatrix4(Di),this}translate(e,t,i){return Di.makeTranslation(e,t,i),this.applyMatrix4(Di),this}scale(e,t,i){return Di.makeScale(e,t,i),this.applyMatrix4(Di),this}lookAt(e){return Pd.lookAt(e),Pd.updateMatrix(),this.applyMatrix4(Pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];oo.setFromBufferAttribute(o),this.morphTargetsRelative?(Pn.addVectors(xi.min,oo.min),xi.expandByPoint(Pn),Pn.addVectors(xi.max,oo.max),xi.expandByPoint(Pn)):(xi.expandByPoint(oo.min),xi.expandByPoint(oo.max))}xi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Pn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Pn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pn.fromBufferAttribute(o,c),l&&(aa.fromBufferAttribute(e,c),Pn.add(aa)),s=Math.max(s,i.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new C,l[N]=new C;let h=new C,u=new C,d=new C,f=new ae,p=new ae,b=new ae,m=new C,g=new C;function y(N,P,U){c[N]=c[P]=c[U]=1,h.fromBufferAttribute(i,N),u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,U),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,P),b.fromBufferAttribute(r,U),u.sub(h),d.sub(h),p.sub(f),b.sub(f);let B=1/(p.x*b.y-b.x*p.y);isFinite(B)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(B),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(B),o[N].add(m),o[P].add(m),o[U].add(m),l[N].add(g),l[P].add(g),l[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let N=0,P=M.length;N<P;++N){let U=M[N],B=U.start,X=U.count;for(let D=B,z=B+X;D<z;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new C,A=new C,E=new C,v=new C;function T(N){E.fromBufferAttribute(s,N),v.copy(E);let P=o[N];_.copy(P),_.sub(E.multiplyScalar(E.dot(P))).normalize(),A.crossVectors(v,P);let B=A.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,B)}for(let N=0,P=i.count;N<P;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pn.fromBufferAttribute(e,t),Pn.normalize(),e.setXYZ(t,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new yn(d,h,u)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mf,this.updateRanges=[],this.version=0,this.uuid=ir()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function gm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ir()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Jn=new C,wa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?cu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){So("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){So("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):P0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):I0(e,this.data.array)}},Id=new C,ay=new C,oy=new Ye,yi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Id.subVectors(i,t).cross(ay.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Id),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||oy.getNormalMatrix(e),s=this.coplanarPoint(Id).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ly=0,qi=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=Ua,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nf,this.blendDst=sf,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=v0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oc,this.stencilZFail=Oc,this.stencilZPass=Oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new yi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ir=class extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oa,lo=new C,la=new C,ca=new C,ha=new ae,co=new ae,D0=new ot,fc=new C,ho=new C,pc=new C,xm=new ae,Ld=new ae,ym=new ae,Ta=class extends vn{constructor(e=new Ir){if(super(),this.isSprite=!0,this.type="Sprite",oa===void 0){oa=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Co(t,5);oa.setIndex([0,1,2,0,2,3]),oa.setAttribute("position",new wa(i,3,0,!1)),oa.setAttribute("uv",new wa(i,2,3,!1))}this.geometry=oa,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),la.setFromMatrixScale(this.matrixWorld),D0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ca.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&la.multiplyScalar(-ca.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;mc(fc.set(-.5,-.5,0),ca,a,la,s,r),mc(ho.set(.5,-.5,0),ca,a,la,s,r),mc(pc.set(.5,.5,0),ca,a,la,s,r),xm.set(0,0),Ld.set(1,0),ym.set(1,1);let o=e.ray.intersectTriangle(fc,ho,pc,!1,lo);if(o===null&&(mc(ho.set(-.5,.5,0),ca,a,la,s,r),Ld.set(0,1),o=e.ray.intersectTriangle(fc,pc,ho,!1,lo),o===null))return;let l=e.ray.origin.distanceTo(lo);l<e.near||l>e.far||t.push({distance:l,point:lo.clone(),uv:Ss.getInterpolation(lo,fc,ho,pc,xm,Ld,ym,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function mc(n,e,t,i,s,r){ha.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(co.x=r*ha.x-s*ha.y,co.y=s*ha.x+r*ha.y):co.copy(ha),n.copy(e),n.x+=co.x,n.y+=co.y,n.applyMatrix4(D0)}var Ms=new C,Dd=new C,gc=new C,xc=new C,Lr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Dd.copy(e).add(t).multiplyScalar(.5),gc.copy(t).sub(e).normalize(),xc.copy(this.origin).sub(Dd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gc),o=xc.dot(this.direction),l=-xc.dot(gc),c=xc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dd).addScaledVector(gc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ms.subVectors(e.center,this.origin);let i=Ms.dot(this.direction),s=Ms.dot(Ms)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=i.x-a.x,y=i.y-a.y,M=i.z-a.z,_=Math.abs(l),A=Math.abs(c),E=Math.abs(h),v,T,N,P,U,B,X,D,z,V,W,se;if(_>=A&&_>=E?(N=l,B=u,z=p,se=g,l>=0?(v=c,T=h,P=d,U=f,X=b,D=m,V=y,W=M):(v=h,T=c,P=f,U=d,X=m,D=b,V=M,W=y)):A>=E?(N=c,B=d,z=b,se=y,c>=0?(v=h,T=l,P=f,U=u,X=m,D=p,V=M,W=g):(v=l,T=h,P=u,U=f,X=p,D=m,V=g,W=M)):(N=h,B=f,z=m,se=M,h>=0?(v=l,T=c,P=u,U=d,X=p,D=b,V=g,W=y):(v=c,T=l,P=d,U=u,X=b,D=p,V=y,W=g)),N===0)return null;let Y=v/N,te=T/N,ne=1/N,Fe=P-Y*B,Je=U-te*B,J=X-Y*z,we=D-te*z,Pe=V-Y*se,ze=W-te*se,Te=Pe*we-ze*J,et=Fe*ze-Je*Pe,on=J*Je-we*Fe;if(s){if(Te<0||et<0||on<0)return null}else if((Te<0||et<0||on<0)&&(Te>0||et>0||on>0))return null;let $e=Te+et+on;if($e===0)return null;let Et=ne*(Te*B+et*z+on*se);return($e>0?Et<0:Et>0)?null:this.at(Et/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vm=new ot,Cr=new Lr,yc=new rs,_m=new C,vc=new C,_c=new C,bc=new C,Nd=new C,Mc=new C,bm=new C,Sc=new C,oe=class extends vn{constructor(e=new Rt,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Mc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Nd.fromBufferAttribute(u,e),a?Mc.addScaledVector(Nd,h):Mc.addScaledVector(Nd.sub(t),h))}t.add(Mc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(r),Cr.copy(e.ray).recast(e.near),!(yc.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(yc,_m)===null||Cr.origin.distanceToSquared(_m)>(e.far-e.near)**2))&&(vm.copy(r).invert(),Cr.copy(e.ray).applyMatrix4(vm),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,A=M;_<A;_+=3){let E=o.getX(_),v=o.getX(_+1),T=o.getX(_+2);s=wc(this,g,e,i,c,h,u,E,v,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=wc(this,a,e,i,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,A=M;_<A;_+=3){let E=_,v=_+1,T=_+2;s=wc(this,g,e,i,c,h,u,E,v,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let y=m,M=m+1,_=m+2;s=wc(this,a,e,i,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function cy(n,e,t,i,s,r,a,o){let l;if(e.side===bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===tr,o),l===null)return null;Sc.copy(o),Sc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sc);return c<t.near||c>t.far?null:{distance:c,point:Sc.clone(),object:n}}function wc(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,vc),n.getVertexPosition(l,_c),n.getVertexPosition(c,bc);let h=cy(n,e,t,i,vc,_c,bc,bm);if(h){let u=new C;Ss.getBarycoord(bm,vc,_c,bc,u),s&&(h.uv=Ss.getInterpolatedAttribute(s,o,l,c,u,new ae)),r&&(h.uv1=Ss.getInterpolatedAttribute(r,o,l,c,u,new ae)),a&&(h.normal=Ss.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};Ss.getNormal(vc,_c,bc,d.normal),h.face=d,h.barycoord=u}return h}var Po=class extends ei{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Ln,h=Ln,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ea=class extends yn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ua=new ot,Mm=new ot,Tc=[],Sm=new ss,hy=new ot,uo=new oe,fo=new rs,Jt=class extends oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ea(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ua),Sm.copy(e.boundingBox).applyMatrix4(ua),this.boundingBox.union(Sm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ua),fo.copy(e.boundingSphere).applyMatrix4(ua),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(i),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ua),Mm.multiplyMatrices(i,ua),uo.matrixWorld=Mm,uo.raycast(e,Tc);for(let a=0,o=Tc.length;a<o;a++){let l=Tc[a];l.instanceId=r,l.object=this,t.push(l)}Tc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Po(new Float32Array(s*this.count),s,this.count,Rh,Ui));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pr=new rs,uy=new ae(.5,.5),Ec=new C,js=class{constructor(e=new yi,t=new yi,i=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],b=r[9],m=r[10],g=r[11],y=r[12],M=r[13],_=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,g-p,A-y).normalize(),s[1].setComponents(c+a,f+h,g+p,A+y).normalize(),s[2].setComponents(c+o,f+u,g+b,A+M).normalize(),s[3].setComponents(c-o,f-u,g-b,A-M).normalize(),i)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,g-m,A-_).normalize();else if(s[4].setComponents(c-l,f-d,g-m,A-_).normalize(),t===Ni)s[5].setComponents(c+l,f+d,g+m,A+_).normalize();else if(t===va)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);let t=uy.distanceTo(e.center);return Pr.radius=.7071067811865476+t,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ec.x=s.normal.x>0?e.max.x:e.min.x,Ec.y=s.normal.y>0?e.max.y:e.min.y,Ec.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wm=new ot,Zc=class n{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new js),i[s].setFromProjectionMatrix(wm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new js),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Aa=class extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jc=new C,Qc=new C,Tm=new ot,po=new Lr,Ac=new rs,Fd=new C,Em=new C,eh=class extends vn{constructor(e=new Rt,t=new Aa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Jc.fromBufferAttribute(t,s-1),Qc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Jc.distanceTo(Qc);e.setAttribute("lineDistance",new nt(i,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(s),Ac.radius+=r,e.ray.intersectsSphere(Ac)===!1)return;Tm.copy(s).invert(),po.copy(e.ray).applyMatrix4(Tm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=c){let g=h.getX(b),y=h.getX(b+1),M=Rc(this,e,po,l,g,y,b);M&&t.push(M)}if(this.isLineLoop){let b=h.getX(p-1),m=h.getX(f),g=Rc(this,e,po,l,b,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=c){let g=Rc(this,e,po,l,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=Rc(this,e,po,l,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Jc.fromBufferAttribute(o,s),Qc.fromBufferAttribute(o,r),t.distanceSqToSegment(Jc,Qc,Fd,Em)>i)return;Fd.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fd);if(!(c<e.near||c>e.far))return{distance:c,point:Em.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Am=new C,Rm=new C,Io=class extends eh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Am.fromBufferAttribute(t,s),Rm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Am.distanceTo(Rm);e.setAttribute("lineDistance",new nt(i,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ks=class extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cm=new ot,Wd=new Lr,Cc=new rs,Pc=new C,Dr=class extends vn{constructor(e=new Rt,t=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cc.copy(i.boundingSphere),Cc.applyMatrix4(s),Cc.radius+=r,e.ray.intersectsSphere(Cc)===!1)return;Cm.copy(s).invert(),Wd.copy(e.ray).applyMatrix4(Cm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let m=c.getX(p);Pc.fromBufferAttribute(u,m),Pm(Pc,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,b=f;p<b;p++)Pc.fromBufferAttribute(u,p),Pm(Pc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pm(n,e,t,i,s,r,a){let o=Wd.distanceSqToPoint(n);if(o<t){let l=new C;Wd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Lo=class extends ei{constructor(e=[],t=Gr,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nr=class extends ei{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class extends ei{constructor(e,t,i=Yi,s,r,a,o=Ln,l=Ln,c,h=Ts,u=1){if(h!==Ts&&h!==Ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Do=class extends Es{constructor(e,t=Yi,i=Gr,s,r,a=Ln,o=Ln,l,c=Ts){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},No=class extends ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tt=class n extends Rt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function p(b,m,g,y,M,_,A,E,v,T,N){let P=_/v,U=A/T,B=_/2,X=A/2,D=E/2,z=v+1,V=T+1,W=0,se=0,Y=new C;for(let te=0;te<V;te++){let ne=te*U-X;for(let Fe=0;Fe<z;Fe++){let Je=Fe*P-B;Y[b]=Je*y,Y[m]=ne*M,Y[g]=D,c.push(Y.x,Y.y,Y.z),Y[b]=0,Y[m]=0,Y[g]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Fe/v),u.push(1-te/T),W+=1}}for(let te=0;te<T;te++)for(let ne=0;ne<v;ne++){let Fe=d+ne+z*te,Je=d+ne+z*(te+1),J=d+(ne+1)+z*(te+1),we=d+(ne+1)+z*te;l.push(Fe,Je,we),l.push(Je,J,we),se+=6}o.addGroup(f,se,N),f+=se,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Zs=class n extends Rt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rt=class n extends Rt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,b=[],m=i/2,g=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function y(){let _=new C,A=new C,E=0,v=(t-e)/i;for(let T=0;T<=r;T++){let N=[],P=T/r,U=P*(t-e)+e;for(let B=0;B<=s;B++){let X=B/s,D=X*l+o,z=Math.sin(D),V=Math.cos(D);A.x=U*z,A.y=-P*i+m,A.z=U*V,u.push(A.x,A.y,A.z),_.set(z,v,V).normalize(),d.push(_.x,_.y,_.z),f.push(X,1-P),N.push(p++)}b.push(N)}for(let T=0;T<s;T++)for(let N=0;N<r;N++){let P=b[N][T],U=b[N+1][T],B=b[N+1][T+1],X=b[N][T+1];(e>0||N!==0)&&(h.push(P,U,X),E+=3),(t>0||N!==r-1)&&(h.push(U,B,X),E+=3)}c.addGroup(g,E,0),g+=E}function M(_){let A=p,E=new ae,v=new C,T=0,N=_===!0?e:t,P=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*P,0),d.push(0,P,0),f.push(.5,.5),p++;let U=p;for(let B=0;B<=s;B++){let D=B/s*l+o,z=Math.cos(D),V=Math.sin(D);v.x=N*V,v.y=m*P,v.z=N*z,u.push(v.x,v.y,v.z),d.push(0,P,0),E.x=z*.5+.5,E.y=V*.5*P+.5,f.push(E.x,E.y),p++}for(let B=0;B<s;B++){let X=A+B,D=U+B;_===!0?h.push(D,D+1,X):h.push(D+1,D,X),T+=3}c.addGroup(g,T,_===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ti=class n extends rt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fo=class n extends Rt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new C,_=new C,A=new C;for(let E=0;E<t.length;E+=3)f(t[E+0],M),f(t[E+1],_),f(t[E+2],A),l(M,_,A,y)}function l(y,M,_,A){let E=A+1,v=[];for(let T=0;T<=E;T++){v[T]=[];let N=y.clone().lerp(_,T/E),P=M.clone().lerp(_,T/E),U=E-T;for(let B=0;B<=U;B++)B===0&&T===E?v[T][B]=N:v[T][B]=N.clone().lerp(P,B/U)}for(let T=0;T<E;T++)for(let N=0;N<2*(E-T)-1;N++){let P=Math.floor(N/2);N%2===0?(d(v[T][P+1]),d(v[T+1][P]),d(v[T][P])):(d(v[T][P+1]),d(v[T+1][P+1]),d(v[T+1][P]))}}function c(y){let M=new C;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new C;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;a.push(_,1-A)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],A=a[y+4],E=Math.max(M,_,A),v=Math.min(M,_,A);E>.9&&v<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function p(){let y=new C,M=new C,_=new C,A=new C,E=new ae,v=new ae,T=new ae;for(let N=0,P=0;N<r.length;N+=9,P+=6){y.set(r[N+0],r[N+1],r[N+2]),M.set(r[N+3],r[N+4],r[N+5]),_.set(r[N+6],r[N+7],r[N+8]),E.set(a[P+0],a[P+1]),v.set(a[P+2],a[P+3]),T.set(a[P+4],a[P+5]),A.copy(y).add(M).add(_).divideScalar(3);let U=m(A);b(E,P+0,y,U),b(v,P+2,M,U),b(T,P+4,_,U)}}function b(y,M,_,A){A<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},As=class n extends Fo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ae:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],r=[],a=[],o=new C,l=new ot;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ra=class extends vi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},th=class extends Ra{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xf(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Im=new C,Lm=new C,Ud=new xf,Od=new xf,Bd=new xf,nh=class extends vi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lm.subVectors(s[0],s[1]).add(s[0]),c=Lm);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Im.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Im),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),Ud.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,b,m),Od.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,b,m),Bd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(Ud.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Od.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Bd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ud.calc(l),Od.calc(l),Bd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dm(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function dy(n,e){let t=1-n;return t*t*e}function fy(n,e){return 2*(1-n)*n*e}function py(n,e){return n*n*e}function xo(n,e,t,i){return dy(n,e)+fy(n,t)+py(n,i)}function my(n,e){let t=1-n;return t*t*t*e}function gy(n,e){let t=1-n;return 3*t*t*n*e}function xy(n,e){return 3*(1-n)*n*n*e}function yy(n,e){return n*n*n*e}function yo(n,e,t,i,s){return my(n,e)+gy(n,t)+xy(n,i)+yy(n,s)}var Uo=class extends vi{constructor(e=new ae,t=new ae,i=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yo(e,s.x,r.x,a.x,o.x),yo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ih=class extends vi{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yo(e,s.x,r.x,a.x,o.x),yo(e,s.y,r.y,a.y,o.y),yo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends vi{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sh=class extends vi{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends vi{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(xo(e,s.x,r.x,a.x),xo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rh=class extends vi{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(xo(e,s.x,r.x,a.x),xo(e,s.y,r.y,a.y),xo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Dm(o,l.x,c.x,h.x,u.x),Dm(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},Nm=Object.freeze({__proto__:null,ArcCurve:th,CatmullRomCurve3:nh,CubicBezierCurve:Uo,CubicBezierCurve3:ih,EllipseCurve:Ra,LineCurve:Oo,LineCurve3:sh,QuadraticBezierCurve:Bo,QuadraticBezierCurve3:rh,SplineCurve:ko}),ah=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nm[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Nm[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Go=class extends ah{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Oo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Bo(this.currentPoint.clone(),new ae(e,t),new ae(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Uo(this.currentPoint.clone(),new ae(e,t),new ae(i,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ko(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Ra(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ca=class extends Go{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Go().fromJSON(s))}return this}};function vy(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=N0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=wy(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ho(r,a,t,o,l,c,0),a}function N0(n,e,t,i,s){let r;if(s===Fy(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Fm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Fm(a/i|0,n[a],n[a+1],r);return r&&Pa(r,r.next)&&(Vo(r),r=r.next),r}function Fr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Pa(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Vo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ho(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Cy(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?by(n,i,s,r):_y(n)){e.push(l.i,n.i,c.i),Vo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=My(Fr(n),e),Ho(n,e,t,i,s,r,2)):a===2&&Sy(n,e,t,i,s,r):Ho(Fr(n),e,t,i,s,r,1);break}}}function _y(n){let e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&mo(s,o,r,l,a,c,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function by(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),b=Math.max(o,l,c),m=Math.max(h,u,d),g=$d(f,p,e,t,i),y=$d(b,m,e,t,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=f&&M.x<=b&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&mo(o,h,l,u,c,d,M.x,M.y)&&Zt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&mo(o,h,l,u,c,d,_.x,_.y)&&Zt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=b&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&mo(o,h,l,u,c,d,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&mo(o,h,l,u,c,d,_.x,_.y)&&Zt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function My(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Pa(i,s)&&U0(i,t,t.next,s)&&zo(i,s)&&zo(s,i)&&(e.push(i.i,t.i,s.i),Vo(t),Vo(t.next),t=n=s),t=t.next}while(t!==n);return Fr(t)}function Sy(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ly(a,o)){let l=O0(a,o);a=Fr(a,a.next),l=Fr(l,l.next),Ho(a,e,t,i,s,r,0),Ho(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function wy(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=N0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Iy(c))}s.sort(Ty);for(let r=0;r<s.length;r++)t=Ey(s[r],t);return t}function Ty(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ey(n,e){let t=Ay(n,e);if(!t)return e;let i=O0(t,n);return Fr(i,i.next),Fr(t,t.next)}function Ay(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Pa(n,t))return t;do{if(Pa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&F0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);zo(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Ry(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Ry(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function Cy(n,e,t,i){let s=n;do s.z===0&&(s.z=$d(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Py(s)}function Py(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function $d(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Iy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function F0(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function mo(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&F0(n,e,t,i,s,r,a,o)}function Ly(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Dy(n,e)&&(zo(n,e)&&zo(e,n)&&Ny(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||Pa(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Pa(n,e){return n.x===e.x&&n.y===e.y}function U0(n,e,t,i){let s=Lc(Zt(n,e,t)),r=Lc(Zt(n,e,i)),a=Lc(Zt(t,i,n)),o=Lc(Zt(t,i,e));return!!(s!==r&&a!==o||s===0&&Ic(n,t,e)||r===0&&Ic(n,i,e)||a===0&&Ic(t,n,i)||o===0&&Ic(t,e,i))}function Ic(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Lc(n){return n>0?1:n<0?-1:0}function Dy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&U0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function zo(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function Ny(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function O0(n,e){let t=Xd(n.i,n.x,n.y),i=Xd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Fm(n,e,t,i){let s=Xd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Vo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fy(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var qd=class{static triangulate(e,t,i=2){return vy(e,t,i)}},ga=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Um(e),Om(i,e);let a=e.length;t.forEach(Um);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Om(i,t[l]);let o=qd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Um(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Om(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Fi=class n extends Fo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var li=class n extends Rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let y=g*d-a;for(let M=0;M<c;M++){let _=M*u-r;p.push(_,-y,0),b.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,_=y+c*(g+1),A=y+1+c*(g+1),E=y+1+c*g;f.push(M,_,E),f.push(_,A,E)}this.setIndex(f),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(b,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ia=class n extends Rt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new C,p=new ae;for(let b=0;b<=s;b++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let b=0;b<s;b++){let m=b*(i+1);for(let g=0;g<i;g++){let y=g+m,M=y,_=y+i+1,A=y+i+2,E=y+1;o.push(M,_,E),o.push(_,A,E)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Wo=class n extends Rt{constructor(e=new Ca([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;ga.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];ga.isClockWise(y)===!0&&(p[m]=y.reverse())}let b=ga.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=b.length;m<g;m++){let y=b[m],M=y[0]+u,_=y[1]+u,A=y[2]+u;i.push(M,_,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Uy(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Uy(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var yt=class n extends Rt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],b=[],m=[];for(let g=0;g<=i;g++){let y=[],M=g/i,_=a+M*o,A=e*Math.cos(_),E=Math.sqrt(e*e-A*A),v=0;g===0&&a===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let N=T/t,P=s+N*r;u.x=-E*Math.cos(P),u.y=A,u.z=E*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(N+v,1-M),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let M=h[g][y+1],_=h[g][y],A=h[g+1][y],E=h[g+1][y+1];(g!==0||a>0)&&f.push(M,_,E),(g!==i-1||l<Math.PI)&&f.push(_,A,E)}this.setIndex(f),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(b,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ci=class n extends Rt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new C,f=new C,p=new C;for(let b=0;b<=i;b++){let m=a+b/i*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(b/i)}}for(let b=1;b<=i;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,y=(s+1)*(b-1)+m-1,M=(s+1)*(b-1)+m,_=(s+1)*b+m;l.push(g,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function zr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Bm(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Bm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Yn(n){let e={};for(let t=0;t<n.length;t++){let i=zr(n[t]);for(let s in i)e[s]=i[s]}return e}function Bm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Oy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Ls={clone:zr,merge:Yn},By=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ky=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=By,this.fragmentShader=ky,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=Oy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ot().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},La=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Lt=class extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=bh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oh=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lh=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function da(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Dc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Js=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ch=class extends Js{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hd,endingEnd:Hd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zd:r=e,o=2*t-i;break;case Vd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zd:a=e,l=2*i-t;break;case Vd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),b=p*p,m=b*p,g=-d*m+2*d*b-d*p,y=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*b+.5*p,_=f*m-f*b;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+y*a[c+A]+M*a[l+A]+_*a[u+A];return r}},hh=class extends Js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},uh=class extends Js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dh=class extends Js{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[c+p],m=a[l+p],g=f*d+p*2,y=u[g],M=u[g+1],_=e*d+p*2,A=h[_],E=h[_+1],v=Hy(i,t,y,A,s);r[p]=B0(v,b,M,E,m)}return r}};function B0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Gy(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Hy(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=B0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Gy(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _i=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=da(t,this.TimeBufferType),this.values=da(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:da(e.times,Array),values:da(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Dc(e.settings)&&(i.settings={inTangents:da(e.settings.inTangents,Array),outTangents:da(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vo:t=this.InterpolantFactoryMethodDiscrete;break;case Xc:t=this.InterpolantFactoryMethodLinear;break;case Uc:t=this.InterpolantFactoryMethodSmooth;break;case Gd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return Xc;case this.InterpolantFactoryMethodSmooth:return Uc;case this.InterpolantFactoryMethodBezier:return Gd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Dc(this.settings)&&(km(this.settings.inTangents,e),km(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Dc(this.settings)&&(Gm(this.settings.inTangents,e),Gm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&$x(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Uc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let b=t[u+p];if(b!==t[d+p]||b!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Dc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function km(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Gm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Xc;var Qs=class extends _i{constructor(e,t,i){super(e,t,i)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=vo;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};fh.prototype.ValueTypeName="color";var ph=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};ph.prototype.ValueTypeName="number";var mh=class extends Js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Un.slerpFlat(r,0,a,c-o,a,c,l);return r}},$o=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new mh(this.times,this.values,this.getValueSize(),e)}};$o.prototype.ValueTypeName="quaternion";$o.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends _i{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=vo;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};gh.prototype.ValueTypeName="vector";var xh=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},k0=new xh,yh=class{constructor(e){this.manager=e!==void 0?e:k0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xo=class extends Da{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kd=new ot,Hm=new C,zm=new C,qo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hm),zm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){kd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(kd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===va||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(kd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nc=new C,Fc=new Un,ts=new C,Yo=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nc,Fc,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nc,Fc,ts.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Nc,Fc,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nc,Fc,ts.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ys=new C,Vm=new ae,Wm=new ae,qn=class extends Yo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qc*2*Math.atan(Math.tan(fd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z)}getViewSize(e,t){return this.getViewBounds(e,Vm,Wm),t.subVectors(Wm,Vm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fd*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yd=class extends qo{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}},jo=class extends Da{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Yd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ur=class extends Yo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jd=class extends qo{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ko=class extends Da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new jd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var fa=-90,pa=1,Na=class extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(fa,pa,e,t);s.layers=this.layers,this.add(s);let r=new qn(fa,pa,e,t);r.layers=this.layers,this.add(r);let a=new qn(fa,pa,e,t);a.layers=this.layers,this.add(a);let o=new qn(fa,pa,e,t);o.layers=this.layers,this.add(o);let l=new qn(fa,pa,e,t);l.layers=this.layers,this.add(l);let c=new qn(fa,pa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},vh=class extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Zo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=zy.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function zy(){this._document.hidden===!1&&this.reset()}var vf="\\[\\]\\.:\\/",Vy=new RegExp("["+vf+"]","g"),_f="[^"+vf+"]",Wy="[^"+vf.replace("\\.","")+"]",$y=/((?:WC+[\/:])*)/.source.replace("WC",_f),Xy=/(WCOD+)?/.source.replace("WCOD",Wy),qy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_f),Yy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_f),jy=new RegExp("^"+$y+Xy+qy+Yy+"$"),Ky=["material","materials","bones","map"],Kd=class{constructor(e,t,i){let s=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vy,"")}static parseTrackName(e){let t=jy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ky.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Kd;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eT=new Float32Array(1);var $m=new ot,Jo=class{constructor(e,t,i=0,s=1/0){this.ray=new Lr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $m.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($m),this}intersectObject(e,t=!0,i=[]){return Zd(e,this,i,t),i.sort(Xm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Zd(e[s],this,i,t);return i.sort(Xm),i}};function Xm(n,e){return n.distance-e.distance}function Zd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Zd(r[a],e,t,!0)}}var Qo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,He("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Ef=class Ef{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ef.prototype.isMatrix2=!0;var Jd=Ef;function bf(n,e,t,i){let s=Zy(i);switch(t){case hf:return n*e;case Rh:return n*e/s.components*s.byteLength;case Ch:return n*e/s.components*s.byteLength;case nr:return n*e*2/s.components*s.byteLength;case Ph:return n*e*2/s.components*s.byteLength;case uf:return n*e*3/s.components*s.byteLength;case ji:return n*e*4/s.components*s.byteLength;case Ih:return n*e*4/s.components*s.byteLength;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dh:case Fh:return Math.max(n,16)*Math.max(e,8)/4;case Lh:case Nh:return Math.max(n,8)*Math.max(e,8)/2;case Uh:case Oh:case kh:case Gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bh:case dl:case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $h:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case tu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case nu:case iu:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ru:case au:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fl:case ou:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zy(n){switch(n){case hi:case af:return{byteLength:1,components:1};case Ba:case of:case Mn:return{byteLength:2,components:1};case Eh:case Ah:return{byteLength:2,components:4};case Yi:case Th:case Ui:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function og(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function iv(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],b=u[f];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let b=u[f];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rv=`#ifdef USE_ALPHAHASH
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
#endif`,av=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hv=`#ifdef USE_AOMAP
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
#endif`,uv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dv=`#ifdef USE_BATCHING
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
#endif`,fv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xv=`#ifdef USE_IRIDESCENCE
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
#endif`,yv=`#ifdef USE_BUMPMAP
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
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Av=`#define PI 3.141592653589793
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
} // validated`,Rv=`vec3 transformedNormal = objectNormal;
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
#endif`,Cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wv=`#ifdef USE_GRADIENTMAP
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
}`,$v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,t_=`uniform sampler2D dfgLUT;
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
}`,n_=`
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f_=`#if defined( USE_POINTS_UV )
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
#endif`,p_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x_=`#if defined( USE_MORPHCOLORS )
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
#endif`,y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`#ifdef USE_MORPHTARGETS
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
#endif`,__=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E_=`#ifdef USE_NORMALMAP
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
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z_=`float getShadowMask() {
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
}`,V_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,$_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ib=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sb=`uniform sampler2D t2D;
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
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ab=`uniform float backgroundBlurriness;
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`#include <common>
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
}`,hb=`#if DEPTH_PACKING == 3200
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
}`,ub=`#define DISTANCE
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
}`,db=`#define DISTANCE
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
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mb=`uniform float scale;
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
}`,gb=`uniform vec3 diffuse;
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
}`,xb=`#include <common>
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
}`,yb=`uniform vec3 diffuse;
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
}`,vb=`#define LAMBERT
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
}`,_b=`#define LAMBERT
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
}`,bb=`#define MATCAP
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
}`,Mb=`#define MATCAP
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
}`,Sb=`#define NORMAL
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
}`,wb=`#define NORMAL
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
}`,Tb=`#define PHONG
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
}`,Eb=`#define PHONG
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
}`,Ab=`#define STANDARD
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
}`,Rb=`#define STANDARD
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
}`,Cb=`#define TOON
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
}`,Pb=`#define TOON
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
}`,Ib=`uniform float size;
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
}`,Lb=`uniform vec3 diffuse;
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
}`,Db=`#include <common>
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
}`,Nb=`uniform vec3 color;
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
}`,Fb=`uniform float rotation;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:sv,alphahash_pars_fragment:rv,alphamap_fragment:av,alphamap_pars_fragment:ov,alphatest_fragment:lv,alphatest_pars_fragment:cv,aomap_fragment:hv,aomap_pars_fragment:uv,batching_pars_vertex:dv,batching_vertex:fv,begin_vertex:pv,beginnormal_vertex:mv,bsdfs:gv,iridescence_fragment:xv,bumpmap_pars_fragment:yv,clipping_planes_fragment:vv,clipping_planes_pars_fragment:_v,clipping_planes_pars_vertex:bv,clipping_planes_vertex:Mv,color_fragment:Sv,color_pars_fragment:wv,color_pars_vertex:Tv,color_vertex:Ev,common:Av,defaultnormal_vertex:Rv,displacementmap_pars_vertex:Cv,displacementmap_vertex:Pv,emissivemap_fragment:Iv,emissivemap_pars_fragment:Lv,colorspace_fragment:Dv,colorspace_pars_fragment:Nv,envmap_fragment:Fv,envmap_common_pars_fragment:Uv,envmap_pars_fragment:Ov,envmap_pars_vertex:Bv,envmap_physical_pars_fragment:jv,envmap_vertex:kv,fog_vertex:Gv,fog_pars_vertex:Hv,fog_fragment:zv,fog_pars_fragment:Vv,gradientmap_pars_fragment:Wv,lightmap_pars_fragment:$v,lights_lambert_fragment:Xv,lights_lambert_pars_fragment:qv,lights_pars_begin:Yv,lights_toon_fragment:Kv,lights_toon_pars_fragment:Zv,lights_phong_fragment:Jv,lights_phong_pars_fragment:Qv,lights_physical_fragment:e_,lights_physical_pars_fragment:t_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:s_,lightprobes_pars_fragment:r_,logdepthbuf_fragment:a_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:l_,logdepthbuf_vertex:c_,map_fragment:h_,map_pars_fragment:u_,map_particle_fragment:d_,map_particle_pars_fragment:f_,metalnessmap_fragment:p_,metalnessmap_pars_fragment:m_,morphinstance_vertex:g_,morphcolor_vertex:x_,morphnormal_vertex:y_,morphtarget_pars_vertex:v_,morphtarget_vertex:__,normal_fragment_begin:b_,normal_fragment_maps:M_,normal_pars_fragment:S_,normal_pars_vertex:w_,normal_vertex:T_,normalmap_pars_fragment:E_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:R_,clearcoat_pars_fragment:C_,iridescence_pars_fragment:P_,opaque_fragment:I_,packing:L_,premultiplied_alpha_fragment:D_,project_vertex:N_,dithering_fragment:F_,dithering_pars_fragment:U_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:B_,shadowmap_pars_fragment:k_,shadowmap_pars_vertex:G_,shadowmap_vertex:H_,shadowmask_pars_fragment:z_,skinbase_vertex:V_,skinning_pars_vertex:W_,skinning_vertex:$_,skinnormal_vertex:X_,specularmap_fragment:q_,specularmap_pars_fragment:Y_,tonemapping_fragment:j_,tonemapping_pars_fragment:K_,transmission_fragment:Z_,transmission_pars_fragment:J_,uv_pars_fragment:Q_,uv_pars_vertex:eb,uv_vertex:tb,worldpos_vertex:nb,background_vert:ib,background_frag:sb,backgroundCube_vert:rb,backgroundCube_frag:ab,cube_vert:ob,cube_frag:lb,depth_vert:cb,depth_frag:hb,distance_vert:ub,distance_frag:db,equirect_vert:fb,equirect_frag:pb,linedashed_vert:mb,linedashed_frag:gb,meshbasic_vert:xb,meshbasic_frag:yb,meshlambert_vert:vb,meshlambert_frag:_b,meshmatcap_vert:bb,meshmatcap_frag:Mb,meshnormal_vert:Sb,meshnormal_frag:wb,meshphong_vert:Tb,meshphong_frag:Eb,meshphysical_vert:Ab,meshphysical_frag:Rb,meshtoon_vert:Cb,meshtoon_frag:Pb,points_vert:Ib,points_frag:Lb,shadow_vert:Db,shadow_frag:Nb,sprite_vert:Fb,sprite_frag:Ub},Se={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ls={basic:{uniforms:Yn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Yn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Yn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Yn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Yn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ne(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Yn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Yn([Se.points,Se.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Yn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Yn([Se.common,Se.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Yn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Yn([Se.sprite,Se.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Yn([Se.common,Se.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Yn([Se.lights,Se.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ls.physical={uniforms:Yn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var hu={r:0,b:0,g:0},Ob=new ot,lg=new Ye;lg.set(-1,0,0,0,1,0,0,0,1);function Bb(n,e,t,i,s,r){let a=new Ne(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=e.get(M,_)}return M}function p(y){let M=!1,_=f(y);_===null?m(a,o):_&&_.isColor&&(m(_,1),M=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(y,M){let _=f(M);_&&_.isCubeTexture?(c===void 0&&(c=new oe(new Tt(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:zr(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ob.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lg),c.material.toneMapped=ct.getTransfer(_.colorSpace)!==bt,(h!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new oe(new li(2,2),new hn({name:"BackgroundMaterial",uniforms:zr(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ct.getTransfer(_.colorSpace)!==bt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(hu,yf(n)),t.buffers.color.setClear(hu.r,hu.g,hu.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:b,dispose:g}}function kb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(U,B,X,D,z){let V=!1,W=u(U,D,X,B);r!==W&&(r=W,c(r.object)),V=f(U,D,X,z),V&&p(U,D,X,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(U,B,X,D),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function u(U,B,X,D){let z=D.wireframe===!0,V=i[B.id];V===void 0&&(V={},i[B.id]=V);let W=U.isInstancedMesh===!0?U.id:0,se=V[W];se===void 0&&(se={},V[W]=se);let Y=se[X.id];Y===void 0&&(Y={},se[X.id]=Y);let te=Y[z];return te===void 0&&(te=d(l()),Y[z]=te),te}function d(U){let B=[],X=[],D=[];for(let z=0;z<t;z++)B[z]=0,X[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:D,object:U,attributes:{},index:null}}function f(U,B,X,D){let z=r.attributes,V=B.attributes,W=0,se=X.getAttributes();for(let Y in se)if(se[Y].location>=0){let ne=z[Y],Fe=V[Y];if(Fe===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(Fe=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(Fe=U.instanceColor)),ne===void 0||ne.attribute!==Fe||Fe&&ne.data!==Fe.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function p(U,B,X,D){let z={},V=B.attributes,W=0,se=X.getAttributes();for(let Y in se)if(se[Y].location>=0){let ne=V[Y];ne===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor));let Fe={};Fe.attribute=ne,ne&&ne.data&&(Fe.data=ne.data),z[Y]=Fe,W++}r.attributes=z,r.attributesNum=W,r.index=D}function b(){let U=r.newAttributes;for(let B=0,X=U.length;B<X;B++)U[B]=0}function m(U){g(U,0)}function g(U,B){let X=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;X[U]=1,D[U]===0&&(n.enableVertexAttribArray(U),D[U]=1),z[U]!==B&&(n.vertexAttribDivisor(U,B),z[U]=B)}function y(){let U=r.newAttributes,B=r.enabledAttributes;for(let X=0,D=B.length;X<D;X++)B[X]!==U[X]&&(n.disableVertexAttribArray(X),B[X]=0)}function M(U,B,X,D,z,V,W){W===!0?n.vertexAttribIPointer(U,B,X,z,V):n.vertexAttribPointer(U,B,X,D,z,V)}function _(U,B,X,D){b();let z=D.attributes,V=X.getAttributes(),W=B.defaultAttributeValues;for(let se in V){let Y=V[se];if(Y.location>=0){let te=z[se];if(te===void 0&&(se==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),se==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let ne=te.normalized,Fe=te.itemSize,Je=e.get(te);if(Je===void 0)continue;let J=Je.buffer,we=Je.type,Pe=Je.bytesPerElement,ze=we===n.INT||we===n.UNSIGNED_INT||te.gpuType===Th;if(te.isInterleavedBufferAttribute){let Te=te.data,et=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,on=te.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let $e=0;$e<Y.locationSize;$e++)g(Y.location+$e,Te.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let $e=0;$e<Y.locationSize;$e++)m(Y.location+$e);n.bindBuffer(n.ARRAY_BUFFER,J);for(let $e=0;$e<Y.locationSize;$e++)M(Y.location+$e,Fe/Y.locationSize,we,ne,et*Pe,(on+Fe/Y.locationSize*$e)*Pe,ze)}else{if(te.isInstancedBufferAttribute){for(let Te=0;Te<Y.locationSize;Te++)g(Y.location+Te,te.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Te=0;Te<Y.locationSize;Te++)m(Y.location+Te);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Te=0;Te<Y.locationSize;Te++)M(Y.location+Te,Fe/Y.locationSize,we,ne,Fe*Pe,Fe/Y.locationSize*Te*Pe,ze)}}else if(W!==void 0){let ne=W[se];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(Y.location,ne);break;case 3:n.vertexAttrib3fv(Y.location,ne);break;case 4:n.vertexAttrib4fv(Y.location,ne);break;default:n.vertexAttrib1fv(Y.location,ne)}}}}y()}function A(){N();for(let U in i){let B=i[U];for(let X in B){let D=B[X];for(let z in D){let V=D[z];for(let W in V)h(V[W].object),delete V[W];delete D[z]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;let B=i[U.id];for(let X in B){let D=B[X];for(let z in D){let V=D[z];for(let W in V)h(V[W].object),delete V[W];delete D[z]}}delete i[U.id]}function v(U){for(let B in i){let X=i[B];for(let D in X){let z=X[D];if(z[U.id]===void 0)continue;let V=z[U.id];for(let W in V)h(V[W].object),delete V[W];delete z[U.id]}}}function T(U){for(let B in i){let X=i[B],D=U.isInstancedMesh===!0?U.id:0,z=X[D];if(z!==void 0){for(let V in z){let W=z[V];for(let se in W)h(W[se].object),delete W[se];delete z[V]}delete X[D],Object.keys(X).length===0&&delete i[B]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function Gb(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ji&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==hi&&v!==Ui&&!T&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:A,samples:E}}function zb(n){let e=this,t=null,i=0,s=!1,r=!1,a=new yi,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,M=y*4,_=g.clippingState||null;l.value=_,_=h(p,d,M,f);for(let A=0;A!==M;++A)_[A]=t[A];g.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,p!==!0||m===null){let g=f+b*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==b;++M,_+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var gl=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Lo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tt(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Rs});r.uniforms.tEquirect.value=t;let a=new oe(s,r),o=t.minFilter;return t.minFilter===Cs&&(t.minFilter=Qn),new Na(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},G0=256,Vb=3,Wb=20,cg=256,hg=16,$b=3,Xb=new C,qb=new Ne,du=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Na(1,10,null),this._boxMesh=new oe(new Tt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Xb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(qb));let m=new Na(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(G0,C0(e))}_fromTexture(e,t){e.mapping===Gr||e.mapping===Oa?this._setSize(e.image.length===0?G0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=H0(e,!1,!1),i=Math.log2(e)-Vb;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=H0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Gr||e.mapping===Oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=z0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yb(),this._integrationMaterial=jb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-$b)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(cg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Kb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function H0(n,e,t){return new gl(n,{minFilter:Cs,generateMipmaps:e,type:Mn,colorSpace:_o,depthBuffer:t})}function xl(n,e,t){return new hn({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:bn,blending:Rs,depthTest:!1,depthWrite:!1})}function Yb(){return xl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cg}u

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
	`)}function jb(){return xl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hg}},`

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
	`)}function Kb(){return xl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wb}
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
	`)}function z0(){return xl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function V0(){return xl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zb(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Mh||f===Sh)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new gl(p.height);return b.fromEquirectangularTexture(n,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Mh||f===Sh,b=f===Gr||f===Oa;if(p||b){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new du(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||b&&y&&l(y)?(i===null&&(i=new du(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Mh?d.mapping=Gr:f===Sh&&(d.mapping=Oa),d}function l(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Jb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&go("WebGLRenderer: "+i+" extension not supported."),s}}}function Qb(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)e.update(b[m],n.ARRAY_BUFFER)}function u(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=b!==null?b.array.length:m.array.length/3-1,M=m.count>=65535?Ro:Ao,_=new M(Math.ceil(y/3)*6,1),A=_.array;if(b!==null){let v=b.array;g=b.version;for(let T=0,N=0;T<y;T+=3){let P=v[T+0],U=v[T+1],B=v[T+2];A[N++]=P,A[N++]=U,A[N++]=U,A[N++]=B,A[N++]=B,A[N++]=P}}else{g=m.version;for(let v=0,T=0;v<y;v+=3){let N=v+0,P=v+1,U=v+2;A[T++]=N,A[T++]=P,A[T++]=P,A[T++]=U,A[T++]=U,A[T++]=N}}_.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,_)}function d(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function e1(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function n1(n,e,t){let i=new WeakMap,s=new Vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let N=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),b===!0&&(M=3);let _=o.attributes.position.count*M,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*A*4*u),v=new wo(E,_,A,u);v.type=Ui,v.needsUpdate=!0;let T=M*4;for(let P=0;P<u;P++){let U=m[P],B=g[P],X=y[P],D=_*A*4*P;for(let z=0;z<U.count;z++){let V=z*T;f===!0&&(s.fromBufferAttribute(U,z),E[D+V+0]=s.x,E[D+V+1]=s.y,E[D+V+2]=s.z,E[D+V+3]=0),p===!0&&(s.fromBufferAttribute(B,z),E[D+V+4]=s.x,E[D+V+5]=s.y,E[D+V+6]=s.z,E[D+V+7]=0),b===!0&&(s.fromBufferAttribute(X,z),E[D+V+8]=s.x,E[D+V+9]=s.y,E[D+V+10]=s.z,E[D+V+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new ae(_,A)},i.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function i1(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var s1={[tl]:"LINEAR_TONE_MAPPING",[nl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[kr]:"ACES_FILMIC_TONE_MAPPING",[rl]:"AGX_TONE_MAPPING",[al]:"NEUTRAL_TONE_MAPPING",[sl]:"CUSTOM_TONE_MAPPING"};function r1(n,e,t,i,s,r){let a=new sn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Rt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let u=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new oe(h,u),f=new Ur(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,y=null,M=[],_=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),l!==null&&l.setSize(A,E);for(let v=0;v<M.length;v++){let T=M[v];T.setSize&&T.setSize(A,E)}},this.setEffects=function(A){M=A,_=M.length>0&&M[0].isRenderPass===!0;let E=a.width,v=a.height;M.length>0&&o===null&&(o=new sn(E,v,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(E,v,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(N=>N.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Es(E,v),r===!0&&(c.format=Ps,c.type=Hr)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let N=0;N<M.length;N++){let P=M[N];P.setSize&&P.setSize(E,v),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(A,E){if(m||A.toneMapping===as&&M.length===0)return!1;if(y=E,E!==null){let v=E.width,T=E.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return _===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=as,!0},this.hasRenderPass=function(){return _},this.end=function(A,E){A.toneMapping=g,m=!0;let v=a,T=o;for(let N=0;N<M.length;N++){let P=M[N];P.enabled!==!1&&(P.render(A,T,v,E),P.needsSwap!==!1&&(v=T,T=T===o?l:o))}if(p!==A.outputColorSpace||b!==A.toneMapping){p=A.outputColorSpace,b=A.toneMapping,u.defines={},ct.getTransfer(p)===bt&&(u.defines.SRGB_TRANSFER="");let N=s1[b];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(y),A.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ug=new ei,dg=new Es(1,1),fg=new Do(1),pg=new wo,mg=new Kc,gg=new Lo,W0=[],$0=[],X0=new Float32Array(16),q0=new Float32Array(9),Y0=new Float32Array(4);function Ga(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=W0[s];if(r===void 0&&(r=new Float32Array(s),W0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pu(n,e){let t=$0[e];t===void 0&&(t=new Int32Array(e),$0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function a1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function o1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function l1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function c1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function h1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;Y0.set(i),n.uniformMatrix2fv(this.addr,!1,Y0),wn(t,i)}}function u1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;q0.set(i),n.uniformMatrix3fv(this.addr,!1,q0),wn(t,i)}}function d1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,i))return;X0.set(i),n.uniformMatrix4fv(this.addr,!1,X0),wn(t,i)}}function f1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function g1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function x1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function v1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function _1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function mu(n){return n.version===0&&(n.compareFunction=pf,n.needsUpdate=!0),n}function b1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=mu(dg):r=ug,t.setTexture2D(e||r,s)}function M1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||mg,s)}function S1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=mu(fg):r=gg,t.setTextureCube(e||r,s)}function w1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||pg,s)}function T1(n){switch(n){case 5126:return a1;case 35664:return o1;case 35665:return l1;case 35666:return c1;case 35674:return h1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return x1;case 36294:return y1;case 36295:return v1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return w1}}function E1(n,e){n.uniform1fv(this.addr,e)}function A1(n,e){let t=Ga(e,this.size,2);n.uniform2fv(this.addr,t)}function R1(n,e){let t=Ga(e,this.size,3);n.uniform3fv(this.addr,t)}function C1(n,e){let t=Ga(e,this.size,4);n.uniform4fv(this.addr,t)}function P1(n,e){let t=Ga(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function I1(n,e){let t=Ga(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function L1(n,e){let t=Ga(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function D1(n,e){n.uniform1iv(this.addr,e)}function N1(n,e){n.uniform2iv(this.addr,e)}function F1(n,e){n.uniform3iv(this.addr,e)}function U1(n,e){n.uniform4iv(this.addr,e)}function O1(n,e){n.uniform1uiv(this.addr,e)}function B1(n,e){n.uniform2uiv(this.addr,e)}function k1(n,e){n.uniform3uiv(this.addr,e)}function G1(n,e){n.uniform4uiv(this.addr,e)}function H1(n,e,t){let i=this.cache,s=e.length,r=pu(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=mu(dg):a=ug;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function z1(n,e,t){let i=this.cache,s=e.length,r=pu(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mg,r[a])}function V1(n,e,t){let i=this.cache,s=e.length,r=pu(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=mu(fg):a=gg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function W1(n,e,t){let i=this.cache,s=e.length,r=pu(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pg,r[a])}function $1(n){switch(n){case 5126:return E1;case 35664:return A1;case 35665:return R1;case 35666:return C1;case 35674:return P1;case 35675:return I1;case 35676:return L1;case 5124:case 35670:return D1;case 35667:case 35671:return N1;case 35668:case 35672:return F1;case 35669:case 35673:return U1;case 5125:return O1;case 36294:return B1;case 36295:return k1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return W1}}var Cf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=T1(t.type)}},Pf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$1(t.type)}},If=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Af=/(\w+)(\])?(\[|\.)?/g;function j0(n,e){n.seq.push(e),n.map[e.id]=e}function X1(n,e,t){let i=n.name,s=i.length;for(Af.lastIndex=0;;){let r=Af.exec(i),a=Af.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){j0(t,c===void 0?new Cf(o,n,e):new Pf(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new If(o),j0(t,u)),t=u}}}var ka=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);X1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function K0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var q1=37297,Y1=0;function j1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Z0=new Ye;function K1(n){ct._getMatrix(Z0,ct.workingColorSpace,n);let e=`mat3( ${Z0.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case bo:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function J0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+j1(n.getShaderSource(e),o)}else return r}function Z1(n,e){let t=K1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J1={[tl]:"Linear",[nl]:"Reinhard",[il]:"Cineon",[kr]:"ACESFilmic",[rl]:"AgX",[al]:"Neutral",[sl]:"Custom"};function Q1(n,e){let t=J1[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uu=new C;function eM(){ct.getLuminanceCoefficients(uu);let n=uu.x.toFixed(4),e=uu.y.toFixed(4),t=uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ml).join(`
`)}function nM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function iM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ml(n){return n!==""}function Q0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function eg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lf(n){return n.replace(sM,rM)}function rM(n,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lf(t)}var aM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tg(n){return n.replace(aM,oM)}function oM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ng(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var lM={[Or]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};function cM(n){return lM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hM={[Oa]:"ENVMAP_MODE_REFRACTION"};function uM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dM={[bh]:"ENVMAP_BLENDING_MULTIPLY",[p0]:"ENVMAP_BLENDING_MIX",[m0]:"ENVMAP_BLENDING_ADD"};function fM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dM[n.combine]||"ENVMAP_BLENDING_NONE"}function pM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=cM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uM(t),u=fM(t),d=tM(t),f=nM(r),p=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ml).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ml).join(`
`),m.length>0&&(m+=`
`)):(b=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ml).join(`
`),m=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==as?"#define TONE_MAPPING":"",t.toneMapping!==as?at.tonemapping_pars_fragment:"",t.toneMapping!==as?Q1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Z1("linearToOutputTexel",t.outputColorSpace),eM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ml).join(`
`)),a=Lf(a),a=Q0(a,t),a=eg(a,t),o=Lf(o),o=Q0(o,t),o=eg(o,t),a=tg(a),o=tg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+b+a,M=g+m+o,_=K0(s,s.VERTEX_SHADER,y),A=K0(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(P){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(_)||"",X=s.getShaderInfoLog(A)||"",D=U.trim(),z=B.trim(),V=X.trim(),W=!0,se=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,A);else{let Y=J0(s,_,"vertex"),te=J0(s,A,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+Y+`
`+te)}else D!==""?He("WebGLProgram: Program Info Log:",D):(z===""||V==="")&&(se=!1);se&&(P.diagnostics={runnable:W,programLog:D,vertexShader:{log:z,prefix:b},fragmentShader:{log:V,prefix:m}})}s.deleteShader(_),s.deleteShader(A),v=new ka(s,p),T=iM(s,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,q1)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=A,this}var mM=0,Df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nf(e),t.set(e,i)),i}},Nf=class{constructor(e){this.id=mM++,this.code=e,this.usedTimes=0}};function gM(n){return n===nr||n===dl||n===fl}function xM(n,e,t,i,s,r){let a=new Ma,o=new Df,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,T,N,P,U,B){let X=P.fog,D=U.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=e.get(v.envMap||z,V),se=d[v.type],Y=i.precision;v.precision!==null&&(Y=i.getMaxPrecision(v.precision),Y!==v.precision&&He("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let te=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=te!==void 0?te.length:0,Fe=0;D.morphAttributes.position!==void 0&&(Fe=1),D.morphAttributes.normal!==void 0&&(Fe=2),D.morphAttributes.color!==void 0&&(Fe=3);let Je,J,we,Pe;if(se){let Me=ls[se];Je=Me.vertexShader,J=Me.fragmentShader}else{Je=v.vertexShader,J=v.fragmentShader;let Me=o.getVertexShaderStage(v),At=o.getFragmentShaderStage(v);o.update(v,Me,At),we=Me.id,Pe=At.id}let ze=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),et=U.isInstancedMesh===!0,on=U.isBatchedMesh===!0,$e=!!v.map,Et=!!v.matcap,Pt=!!W,pt=Pt&&W.isPMREMTexture===!0,Nn=!!v.aoMap,gn=!!v.lightMap,ai=!!v.bumpMap&&v.wireframe===!1,jt=!!v.normalMap,es=!!v.displacementMap,An=!!v.emissiveMap,Ci=!!v.metalnessMap,Pi=!!v.roughnessMap,Ii=v.anisotropy>0,O=v.clearcoat>0,Li=v.diffuseRoughness>0,Ht=v.dispersion>0,zt=v.retroreflectivity>0,be=v.iridescence>0,xn=v.sheen>0,Ve=v.transmission>0,Ke=Ii&&!!v.anisotropyMap,R=O&&!!v.clearcoatMap,S=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,re=Li&&!!v.diffuseRoughnessMap,ee=be&&!!v.iridescenceMap,de=be&&!!v.iridescenceThicknessMap,ye=xn&&!!v.sheenColorMap,K=xn&&!!v.sheenRoughnessMap,Z=!!v.specularMap,pe=!!v.specularColorMap,I=!!v.specularIntensityMap,Q=Ve&&!!v.transmissionMap,j=Ve&&!!v.thicknessMap,me=!!v.gradientMap,ue=!!v.alphaMap,fe=v.alphaTest>0,ke=!!v.alphaHash,st=!!v.extensions,le=as;v.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(le=n.toneMapping);let Ge=pt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,it={shaderID:se,shaderType:v.type,shaderName:v.name,vertexShader:Je,fragmentShader:J,defines:v.defines,customVertexShaderID:we,customFragmentShaderID:Pe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:on,batchingColor:on&&U._colorsTexture!==null,instancing:et,instancingColor:et&&U.instanceColor!==null,instancingMorph:et&&U.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:$e,matcap:Et,envMap:Pt,envMapMode:Pt&&W.mapping,envMapPMREM:pt,envMapMaxLod:pt?Ge.length-1:null,envMapSize:pt?Ge[0].width:null,aoMap:Nn,lightMap:gn,bumpMap:ai,normalMap:jt,displacementMap:es,emissiveMap:An,normalMapObjectSpace:jt&&v.normalMapType===y0,normalMapTangentSpace:jt&&v.normalMapType===lu,packedNormalMap:jt&&v.normalMapType===lu&&gM(v.normalMap.format),metalnessMap:Ci,roughnessMap:Pi,anisotropy:Ii,anisotropyMap:Ke,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:Li,diffuseRoughnessMap:re,dispersion:Ht,retroreflection:zt,iridescence:be,iridescenceMap:ee,iridescenceThicknessMap:de,sheen:xn,sheenColorMap:ye,sheenRoughnessMap:K,specularMap:Z,specularColorMap:pe,specularIntensityMap:I,transmission:Ve,transmissionMap:Q,thicknessMap:j,gradientMap:me,opaque:v.transparent===!1&&v.blending===Ua&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:fe,alphaHash:ke,combine:v.combine,mapUv:$e&&f(v.map.channel),aoMapUv:Nn&&f(v.aoMap.channel),lightMapUv:gn&&f(v.lightMap.channel),bumpMapUv:ai&&f(v.bumpMap.channel),normalMapUv:jt&&f(v.normalMap.channel),displacementMapUv:es&&f(v.displacementMap.channel),emissiveMapUv:An&&f(v.emissiveMap.channel),metalnessMapUv:Ci&&f(v.metalnessMap.channel),roughnessMapUv:Pi&&f(v.roughnessMap.channel),anisotropyMapUv:Ke&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(v.sheenRoughnessMap.channel),specularMapUv:Z&&f(v.specularMap.channel),specularColorMapUv:pe&&f(v.specularColorMap.channel),specularIntensityMapUv:I&&f(v.specularIntensityMap.channel),transmissionMapUv:Q&&f(v.transmissionMap.channel),thicknessMapUv:j&&f(v.thicknessMap.channel),alphaMapUv:ue&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(jt||Ii),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&($e||ue),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&jt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Fe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:B.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:$e&&v.map.isVideoTexture===!0&&ct.getTransfer(v.map.colorSpace)===bt,decodeVideoTextureEmissive:An&&v.emissiveMap.isVideoTexture===!0&&ct.getTransfer(v.emissiveMap.colorSpace)===bt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nt,flipSided:v.side===bn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&v.extensions.multiDraw===!0||on)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function b(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)T.push(N),T.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(m(T,v),g(T,v),T.push(n.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function g(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let T=d[v.type],N;if(T){let P=ls[T];N=Ls.clone(P.uniforms)}else N=v.uniforms;return N}function M(v,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new pM(n,T,v,s),c.push(N),h.set(T,N)),N}function _(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:E}}function yM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function vM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ig(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,m,g){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:g},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=b,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function l(d,f,p,b,m,g,y){y.reversedDepth===!0&&(m=-m);let M=o(d,f,p,b,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(d,f,p,b,m,g){let y=o(d,f,p,b,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||vM),i.length>1&&i.sort(f||ig),s.length>1&&s.sort(f||ig)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function _M(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new sg,n.set(i,[a])):s>=r.length?(a=new sg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function bM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ne};break;case"SpotLight":t={position:new C,direction:new C,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function MM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var SM=0;function wM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function TM(n){let e=new bM,t=MM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,r=new ot,a=new ot;function o(c){let h=0,u=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,p=0,b=0,m=0,g=0,y=0,M=0,_=0,A=0,E=0,v=0,T=0,N=0,P=0;c.sort(wM);for(let B=0,X=c.length;B<X;B++){let D=c[B],z=D.color,V=D.intensity,W=D.distance,se=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===nr?se=D.shadow.map.texture:se=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*V,u+=z.g*V,d+=z.b*V;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],V);P++}else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,ne=t.get(D);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[p]=ne,i.sunShadowMap[p]=se;let Fe=te.getViewportCount();for(let Je=0;Je<Fe;Je++)i.sunShadowMatrix[b+Je]=te.getMatrix(Je),i.sunShadowCascade[b+Je]=te._cascadeData[Je];b+=Fe,p++}i.sun[f]=Y,f++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,ne=t.get(D);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.directionalShadow[m]=ne,i.directionalShadowMap[m]=se,i.directionalShadowMatrix[m]=D.shadow.matrix,A++}i.directional[m]=Y,m++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(z).multiplyScalar(V),Y.distance=W,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[y]=Y;let te=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,te.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[y]=te.matrix,D.castShadow){let ne=t.get(D);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.spotShadow[y]=ne,i.spotShadowMap[y]=se,v++}y++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(z).multiplyScalar(V),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=Y,M++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let te=D.shadow,ne=t.get(D);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,ne.shadowCameraNear=te.camera.near,ne.shadowCameraFar=te.camera.far,i.pointShadow[g]=ne,i.pointShadowMap[g]=se,i.pointShadowMatrix[g]=D.shadow.matrix,E++}i.point[g]=Y,g++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(V),Y.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[_]=Y,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let U=i.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==g||U.spotLength!==y||U.rectAreaLength!==M||U.hemiLength!==_||U.numSunShadows!==p||U.numDirectionalShadows!==A||U.numPointShadows!==E||U.numSpotShadows!==v||U.numSpotMaps!==T||U.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-N,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=P,U.sunLength=f,U.directionalLength=m,U.pointLength=g,U.spotLength=y,U.rectAreaLength=M,U.hemiLength=_,U.numSunShadows=p,U.numDirectionalShadows=A,U.numPointShadows=E,U.numSpotShadows=v,U.numSpotMaps=T,U.numLightProbes=P,i.version=SM++)}function l(c,h){let u=0,d=0,f=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(_.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let A=i.rectArea[b];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function rg(n){let e=new TM(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function EM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rg(n),e.set(s,[o])):r>=a.length?(o=new rg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var AM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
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
}`,CM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],PM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],ag=new ot,pl=new C,Rf=new C;function IM(n,e,t){let i=new js,s=new ae,r=new ae,a=new Vt,o=new oh,l=new lh,c={},h=t.maxTextureSize,u={[tr]:bn,[bn]:tr,[Nt]:Nt},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:AM,fragmentShader:RM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new oe(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let g=this.type;this.render=function(E,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===jm&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let N=n.getRenderTarget(),P=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Rs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let X=g!==this.type;X&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=E.length;D<z;D++){let V=E[D],W=V.shadow;if(W===void 0){He("WebGLShadowMap:",V,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let se=W.getFrameExtents();s.multiply(se),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,W.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||X===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Fa){if(V.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new sn(s.x,s.y,{format:nr,type:Mn,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),W.map.texture.name=V.name+".shadowMap",W.map.depthTexture=new Es(s.x,s.y,Ui),W.map.depthTexture.name=V.name+".shadowMapDepth",W.map.depthTexture.format=Ts,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ln,W.map.depthTexture.magFilter=Ln}else V.isPointLight?(W.map=new gl(s.x),W.map.depthTexture=new Do(s.x,Yi)):(W.map=new sn(s.x,s.y),W.map.depthTexture=new Es(s.x,s.y,Yi)),W.map.depthTexture.name=V.name+".shadowMap",W.map.depthTexture.format=Ts,this.type===Or?(W.map.depthTexture.compareFunction=Y?ff:df,W.map.depthTexture.minFilter=Qn,W.map.depthTexture.magFilter=Qn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ln,W.map.depthTexture.magFilter=Ln);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let te=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();V.isPointLight!==!0&&W.updateMatrices(V,T);let ne=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let Fe=0;Fe<te;Fe++){let Je=W.getCamera(Fe);if(V.isPointLight){let J=W.camera,we=W.matrix,Pe=V.distance||J.far;Pe!==J.far&&(J.far=Pe,J.updateProjectionMatrix()),pl.setFromMatrixPosition(V.matrixWorld),J.position.copy(pl),Rf.copy(J.position),Rf.add(CM[Fe]),J.up.copy(PM[Fe]),J.lookAt(Rf),J.updateMatrixWorld(),we.makeTranslation(-pl.x,-pl.y,-pl.z),ag.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ag,J.coordinateSystem,J.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Fe),n.clear();else{Fe===0&&(n.setRenderTarget(W.map),n.clear());let J=W.getViewport(Fe);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(a)}i=W.getFrustum(Fe),_(v,T,Je,V,ne,this.type)}W.isPointLightShadow!==!0&&this.type===Fa&&y(W,T),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(N,P,U)};function y(E,v){let T=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new sn(s.x,s.y,{format:nr,type:Mn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,T,d,b,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,T,f,b,null)}function M(E,v,T,N){let P=null,U=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)P=U;else if(P=T.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=P.uuid,X=v.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let z=D[X];z===void 0&&(z=P.clone(),D[X]=z,v.addEventListener("dispose",A)),P=z}if(P.visible=v.visible,P.wireframe=v.wireframe,N===Fa?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:u[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=n.properties.get(P);B.light=T}return P}function _(E,v,T,N,P,U){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===Fa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let D=e.update(E),z=E.material;if(Array.isArray(z)){let V=D.groups;for(let W=0,se=V.length;W<se;W++){let Y=V[W],te=z[Y.materialIndex];if(te&&te.visible){let ne=M(E,te,N,U);E.onBeforeShadow(n,E,v,T,D,ne,Y),n.renderBufferDirect(T,null,D,ne,E,Y),E.onAfterShadow(n,E,v,T,D,ne,Y)}}}else if(z.visible){let V=M(E,z,N,U);E.onBeforeShadow(n,E,v,T,D,V,null),n.renderBufferDirect(T,null,D,V,E,null),E.onAfterShadow(n,E,v,T,D,V,null)}}let X=E.children;for(let D=0,z=X.length;D<z;D++)_(X[D],v,T,N,P,U)}function A(E){E.target.removeEventListener("dispose",A);for(let T in c){let N=c[T],P=E.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function LM(n,e){function t(){let I=!1,Q=new Vt,j=null,me=new Vt(0,0,0,0);return{setMask:function(ue){j!==ue&&!I&&(n.colorMask(ue,ue,ue,ue),j=ue)},setLocked:function(ue){I=ue},setClear:function(ue,fe,ke,st,le){le===!0&&(ue*=st,fe*=st,ke*=st),Q.set(ue,fe,ke,st),me.equals(Q)===!1&&(n.clearColor(ue,fe,ke,st),me.copy(Q))},reset:function(){I=!1,j=null,me.set(-1,0,0,0)}}}function i(){let I=!1,Q=!1,j=null,me=null,ue=null;return{setReversed:function(fe){if(Q!==fe){let ke=e.get("EXT_clip_control");fe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Q=fe;let st=ue;ue=null,this.setClear(st)}},getReversed:function(){return Q},setTest:function(fe){fe?Te(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(fe){j!==fe&&!I&&(n.depthMask(fe),j=fe)},setFunc:function(fe){if(Q&&(fe=R0[fe]),me!==fe){switch(fe){case Bc:n.depthFunc(n.NEVER);break;case kc:n.depthFunc(n.ALWAYS);break;case Gc:n.depthFunc(n.LESS);break;case xa:n.depthFunc(n.LEQUAL);break;case Hc:n.depthFunc(n.EQUAL);break;case zc:n.depthFunc(n.GEQUAL);break;case Vc:n.depthFunc(n.GREATER);break;case Wc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=fe}},setLocked:function(fe){I=fe},setClear:function(fe){ue!==fe&&(ue=fe,Q&&(fe=1-fe),n.clearDepth(fe))},reset:function(){I=!1,j=null,me=null,ue=null,Q=!1}}}function s(){let I=!1,Q=null,j=null,me=null,ue=null,fe=null,ke=null,st=null,le=null;return{setTest:function(Ge){I||(Ge?Te(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(Ge){Q!==Ge&&!I&&(n.stencilMask(Ge),Q=Ge)},setFunc:function(Ge,it,Me){(j!==Ge||me!==it||ue!==Me)&&(n.stencilFunc(Ge,it,Me),j=Ge,me=it,ue=Me)},setOp:function(Ge,it,Me){(fe!==Ge||ke!==it||st!==Me)&&(n.stencilOp(Ge,it,Me),fe=Ge,ke=it,st=Me)},setLocked:function(Ge){I=Ge},setClear:function(Ge){le!==Ge&&(n.clearStencil(Ge),le=Ge)},reset:function(){I=!1,Q=null,j=null,me=null,ue=null,fe=null,ke=null,st=null,le=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],b=null,m=!1,g=null,y=null,M=null,_=null,A=null,E=null,v=null,T=new Ne(0,0,0),N=0,P=!1,U=null,B=null,X=null,D=null,z=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,se=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=se>=1):Y.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=se>=2);let te=null,ne={},Fe=n.getParameter(n.SCISSOR_BOX),Je=n.getParameter(n.VIEWPORT),J=new Vt().fromArray(Fe),we=new Vt().fromArray(Je);function Pe(I,Q,j,me){let ue=new Uint8Array(4),fe=n.createTexture();n.bindTexture(I,fe),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<j;ke++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(Q+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return fe}let ze={};ze[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(n.DEPTH_TEST),a.setFunc(xa),ai(!1),jt(Qd),Te(n.CULL_FACE),Nn(Rs);function Te(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function et(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function on(I,Q){return d[I]!==Q?(n.bindFramebuffer(I,Q),d[I]=Q,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Q),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function $e(I,Q){let j=p,me=!1;if(I){j=f.get(Q),j===void 0&&(j=[],f.set(Q,j));let ue=I.textures;if(j.length!==ue.length||j[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,ke=ue.length;fe<ke;fe++)j[fe]=n.COLOR_ATTACHMENT0+fe;j.length=ue.length,me=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,me=!0);me&&n.drawBuffers(j)}function Et(I){return b!==I?(n.useProgram(I),b=I,!0):!1}let Pt={[Br]:n.FUNC_ADD,[Zm]:n.FUNC_SUBTRACT,[Jm]:n.FUNC_REVERSE_SUBTRACT};Pt[Qm]=n.MIN,Pt[e0]=n.MAX;let pt={[t0]:n.ZERO,[n0]:n.ONE,[i0]:n.SRC_COLOR,[nf]:n.SRC_ALPHA,[c0]:n.SRC_ALPHA_SATURATE,[o0]:n.DST_COLOR,[r0]:n.DST_ALPHA,[s0]:n.ONE_MINUS_SRC_COLOR,[sf]:n.ONE_MINUS_SRC_ALPHA,[l0]:n.ONE_MINUS_DST_COLOR,[a0]:n.ONE_MINUS_DST_ALPHA,[h0]:n.CONSTANT_COLOR,[u0]:n.ONE_MINUS_CONSTANT_COLOR,[d0]:n.CONSTANT_ALPHA,[f0]:n.ONE_MINUS_CONSTANT_ALPHA};function Nn(I,Q,j,me,ue,fe,ke,st,le,Ge){if(I===Rs){m===!0&&(et(n.BLEND),m=!1);return}if(m===!1&&(Te(n.BLEND),m=!0),I!==Km){if(I!==g||Ge!==P){if((y!==Br||A!==Br)&&(n.blendEquation(n.FUNC_ADD),y=Br,A=Br),Ge)switch(I){case Ua:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case el:n.blendFunc(n.ONE,n.ONE);break;case ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",I);break}else switch(I){case Ua:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case el:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ef:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",I);break}M=null,_=null,E=null,v=null,T.set(0,0,0),N=0,g=I,P=Ge}return}ue=ue||Q,fe=fe||j,ke=ke||me,(Q!==y||ue!==A)&&(n.blendEquationSeparate(Pt[Q],Pt[ue]),y=Q,A=ue),(j!==M||me!==_||fe!==E||ke!==v)&&(n.blendFuncSeparate(pt[j],pt[me],pt[fe],pt[ke]),M=j,_=me,E=fe,v=ke),(st.equals(T)===!1||le!==N)&&(n.blendColor(st.r,st.g,st.b,le),T.copy(st),N=le),g=I,P=!1}function gn(I,Q){I.side===Nt?et(n.CULL_FACE):Te(n.CULL_FACE);let j=I.side===bn;Q&&(j=!j),ai(j),I.blending===Ua&&I.transparent===!1?Nn(Rs):Nn(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let me=I.stencilWrite;o.setTest(me),me&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),An(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function ai(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function jt(I){I!==qm?(Te(n.CULL_FACE),I!==B&&(I===Qd?n.cullFace(n.BACK):I===Ym?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),B=I}function es(I){I!==X&&(W&&n.lineWidth(I),X=I)}function An(I,Q,j){I?(Te(n.POLYGON_OFFSET_FILL),(D!==Q||z!==j)&&(D=Q,z=j,a.getReversed()&&(Q=-Q,j=-j),n.polygonOffset(Q,j))):et(n.POLYGON_OFFSET_FILL)}function Ci(I){I?Te(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function Pi(I){I===void 0&&(I=n.TEXTURE0+V-1),te!==I&&(n.activeTexture(I),te=I)}function Ii(I,Q,j){j===void 0&&(te===null?j=n.TEXTURE0+V-1:j=te);let me=ne[j];me===void 0&&(me={type:void 0,texture:void 0},ne[j]=me),(me.type!==I||me.texture!==Q)&&(te!==j&&(n.activeTexture(j),te=j),n.bindTexture(I,Q||ze[I]),me.type=I,me.texture=Q)}function O(){let I=ne[te];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Li(){try{n.compressedTexImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Ht(){try{n.compressedTexImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function zt(){try{n.texSubImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function be(){try{n.texSubImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function xn(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function Ke(){try{n.texStorage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function R(){try{n.texStorage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function S(){try{n.texImage2D(...arguments)}catch(I){Xe("WebGLState:",I)}}function G(){try{n.texImage3D(...arguments)}catch(I){Xe("WebGLState:",I)}}function re(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function ee(I,Q){u[I]!==Q&&(n.pixelStorei(I,Q),u[I]=Q)}function de(I){J.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function ye(I){we.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),we.copy(I))}function K(I,Q){let j=c.get(Q);j===void 0&&(j=new WeakMap,c.set(Q,j));let me=j.get(I);me===void 0&&(me=n.getUniformBlockIndex(Q,I.name),n.uniformBlockBinding(Q,me,me),j.set(I,me))}function Z(I,Q,j){let ue=c.get(Q).get(I);l[ue]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,j),l[ue]=j)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,ne={},d={},l={},f=new WeakMap,p=[],b=null,m=!1,g=null,y=null,M=null,_=null,A=null,E=null,v=null,T=new Ne(0,0,0),N=0,P=!1,U=null,B=null,X=null,D=null,z=null,J.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:et,bindFramebuffer:on,drawBuffers:$e,useProgram:Et,setBlending:Nn,setMaterial:gn,setFlipSided:ai,setCullFace:jt,setLineWidth:es,setPolygonOffset:An,setScissorTest:Ci,activeTexture:Pi,bindTexture:Ii,unbindTexture:O,compressedTexImage2D:Li,compressedTexImage3D:Ht,texImage2D:S,texImage3D:G,pixelStorei:ee,getParameter:re,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:Ke,texStorage3D:R,texSubImage2D:zt,texSubImage3D:be,compressedTexSubImage2D:xn,compressedTexSubImage3D:Ve,scissor:de,viewport:ye,reset:pe}}function DM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return m?new OffscreenCanvas(R,S):Mo("canvas")}function y(R,S,G){let re=1,ee=Ke(R);if((ee.width>G||ee.height>G)&&(re=G/Math.max(ee.width,ee.height)),re<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let de=Math.floor(re*ee.width),ye=Math.floor(re*ee.height);d===void 0&&(d=g(de,ye));let K=S?g(de,ye):d;return K.width=de,K.height=ye,K.getContext("2d").drawImage(R,0,0,de,ye),He("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+de+"x"+ye+")."),K}else return"data"in R&&He("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function M(R){return R.generateMipmaps}function _(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,S,G,re,ee,de=!1){if(R!==null){if(n[R]!==void 0)return n[R];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ye;re&&(ye=e.get("EXT_texture_norm16"),ye||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8),G===n.UNSIGNED_SHORT&&ye&&(K=ye.R16_EXT),G===n.SHORT&&ye&&(K=ye.R16_SNORM_EXT)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),S===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8),G===n.UNSIGNED_SHORT&&ye&&(K=ye.RG16_EXT),G===n.SHORT&&ye&&(K=ye.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),S===n.RGB&&(G===n.UNSIGNED_SHORT&&ye&&(K=ye.RGB16_EXT),G===n.SHORT&&ye&&(K=ye.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),S===n.RGBA){let Z=de?bo:ct.getTransfer(ee);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=Z===bt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ye&&(K=ye.RGBA16_EXT),G===n.SHORT&&ye&&(K=ye.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(R,S){let G;return R?S===null||S===Yi||S===Hr?G=n.DEPTH24_STENCIL8:S===Ui?G=n.DEPTH32F_STENCIL8:S===Ba&&(G=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Yi||S===Hr?G=n.DEPTH_COMPONENT24:S===Ui?G=n.DEPTH_COMPONENT32F:S===Ba&&(G=n.DEPTH_COMPONENT16),G}function T(R,S){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ln&&R.minFilter!==Qn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function N(R){let S=new WeakRef(R);i.get(R).__ref=S,p.add(S),b.register(R,S,S)}function P(R){let S=i.get(R).__ref;S!==void 0&&(p.delete(S),b.unregister(S))}function U(R){X(R.target)}function B(R){D(R.target)}function X(R){R.removeEventListener("dispose",U),P(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function D(R){R.removeEventListener("dispose",B),P(R),se(R)}function z(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):X(S))}p.clear(),u.clear()}function V(R){let S=i.get(R);if(S.__webglInit===void 0)return;let G=R.source,re=f.get(G);if(re){let ee=re[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&W(R),Object.keys(re).length===0&&f.delete(G)}i.remove(R)}function W(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let G=R.source,re=f.get(G);delete re[S.__cacheKey],a.memory.textures--}function se(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&X(G),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let de=0;de<S.__webglFramebuffer[ee].length;de++)n.deleteFramebuffer(S.__webglFramebuffer[ee][de]);else n.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[ee]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=R.textures;for(let ee=0,de=re.length;ee<de;ee++){let ye=i.get(re[ee]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(re[ee])}i.remove(R)}let Y=0;function te(){Y=0}function ne(){return Y}function Fe(R){Y=R}function Je(){let R=Y;return R>=s.maxTextures&&He("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function J(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function we(R,S){let G=i.get(R);if(R.isVideoTexture&&xn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let re=R.image;if(re===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{gn(G,R,S);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function Pe(R,S){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){gn(G,R,S);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function ze(R,S){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){gn(G,R,S);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function Te(R,S){let G=i.get(R);if(R.version>0&&G.__version!==R.version){ai(G,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let et={[ya]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[$c]:n.MIRRORED_REPEAT},on={[Ln]:n.NEAREST,[g0]:n.NEAREST_MIPMAP_NEAREST,[ol]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[wh]:n.LINEAR_MIPMAP_NEAREST,[Cs]:n.LINEAR_MIPMAP_LINEAR},$e={[_0]:n.NEVER,[pf]:n.ALWAYS,[b0]:n.LESS,[df]:n.LEQUAL,[M0]:n.EQUAL,[ff]:n.GEQUAL,[S0]:n.GREATER,[w0]:n.NOTEQUAL};function Et(R,S){if(S.type===Ui&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Qn||S.magFilter===wh||S.magFilter===ol||S.magFilter===Cs||S.minFilter===Qn||S.minFilter===wh||S.minFilter===ol||S.minFilter===Cs)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,et[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,et[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,et[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,on[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,on[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,$e[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ln||S.minFilter!==ol&&S.minFilter!==Cs||S.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Pt(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",U),N(S));let re=S.source,ee=f.get(re);ee===void 0&&(ee={},f.set(re,ee));let de=J(S);if(de!==R.__cacheKey){ee[de]===void 0&&(ee[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[de].usedTimes++;let ye=ee[R.__cacheKey];ye!==void 0&&(ee[R.__cacheKey].usedTimes--,ye.usedTimes===0&&W(S)),R.__cacheKey=de,R.__webglTexture=ee[de].texture}return G}function pt(R,S,G){return Math.floor(Math.floor(R/G)/S)}function Nn(R,S,G,re){let de=R.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,G,re,S.data);else{de.sort((I,Q)=>I.start-Q.start);let ye=0;for(let I=1;I<de.length;I++){let Q=de[ye],j=de[I],me=Q.start+Q.count,ue=pt(j.start,S.width,4),fe=pt(Q.start,S.width,4);j.start<=me+1&&ue===fe&&pt(j.start+j.count-1,S.width,4)===ue?Q.count=Math.max(Q.count,j.start+j.count-Q.start):(++ye,de[ye]=j)}de.length=ye+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let I=0,Q=de.length;I<Q;I++){let j=de[I],me=Math.floor(j.start/4),ue=Math.ceil(j.count/4),fe=me%S.width,ke=Math.floor(me/S.width),st=ue,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(n.TEXTURE_2D,0,fe,ke,st,le,G,re,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function gn(R,S,G){let re=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=n.TEXTURE_3D);let ee=Pt(R,S),de=S.source;t.bindTexture(re,R.__webglTexture,n.TEXTURE0+G);let ye=i.get(de);if(de.version!==ye.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let le=ct.getPrimaries(ct.workingColorSpace),Ge=S.colorSpace===Is?null:ct.getPrimaries(S.colorSpace),it=S.colorSpace===Is||le===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Z=y(S.image,!1,s.maxTextureSize);Z=Ve(S,Z);let pe=r.convert(S.format,S.colorSpace),I=r.convert(S.type),Q=E(S.internalFormat,pe,I,S.normalized,S.colorSpace,S.isVideoTexture);Et(re,S);let j,me=S.mipmaps,ue=S.isVideoTexture!==!0,fe=ye.__version===void 0||ee===!0,ke=de.dataReady,st=T(S,Z);if(S.isDepthTexture)Q=v(S.format===Ps,S.type),fe&&(ue?t.texStorage2D(n.TEXTURE_2D,1,Q,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,Q,Z.width,Z.height,0,pe,I,null));else if(S.isDataTexture)if(me.length>0){ue&&fe&&t.texStorage2D(n.TEXTURE_2D,st,Q,me[0].width,me[0].height);for(let le=0,Ge=me.length;le<Ge;le++)j=me[le],ue?ke&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,j.width,j.height,pe,I,j.data):t.texImage2D(n.TEXTURE_2D,le,Q,j.width,j.height,0,pe,I,j.data);S.generateMipmaps=!1}else ue?(fe&&t.texStorage2D(n.TEXTURE_2D,st,Q,Z.width,Z.height),ke&&Nn(S,Z,pe,I)):t.texImage2D(n.TEXTURE_2D,0,Q,Z.width,Z.height,0,pe,I,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ue&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,Q,me[0].width,me[0].height,Z.depth);for(let le=0,Ge=me.length;le<Ge;le++)if(j=me[le],S.format!==ji)if(pe!==null)if(ue){if(ke)if(S.layerUpdates.size>0){let it=bf(j.width,j.height,S.format,S.type);for(let Me of S.layerUpdates){let At=j.data.subarray(Me*it/j.data.BYTES_PER_ELEMENT,(Me+1)*it/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Me,j.width,j.height,1,pe,At)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,Z.depth,pe,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Q,j.width,j.height,Z.depth,0,j.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?ke&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,Z.depth,pe,I,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Q,j.width,j.height,Z.depth,0,pe,I,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ue&&fe&&t.texStorage2D(n.TEXTURE_2D,st,Q,me[0].width,me[0].height);for(let le=0,Ge=me.length;le<Ge;le++)j=me[le],S.format!==ji?pe!==null?ue?ke&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,j.width,j.height,pe,j.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Q,j.width,j.height,0,j.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?ke&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,j.width,j.height,pe,I,j.data):t.texImage2D(n.TEXTURE_2D,le,Q,j.width,j.height,0,pe,I,j.data)}else if(S.isDataArrayTexture)if(ue){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,Q,Z.width,Z.height,Z.depth),ke)if(S.layerUpdates.size>0){let le=bf(Z.width,Z.height,S.format,S.type);for(let Ge of S.layerUpdates){let it=Z.data.subarray(Ge*le/Z.data.BYTES_PER_ELEMENT,(Ge+1)*le/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,Z.width,Z.height,1,pe,I,it)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,pe,I,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,Z.width,Z.height,Z.depth,0,pe,I,Z.data);else if(S.isData3DTexture)ue?(fe&&t.texStorage3D(n.TEXTURE_3D,st,Q,Z.width,Z.height,Z.depth),ke&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,pe,I,Z.data)):t.texImage3D(n.TEXTURE_3D,0,Q,Z.width,Z.height,Z.depth,0,pe,I,Z.data);else if(S.isFramebufferTexture){if(fe)if(ue)t.texStorage2D(n.TEXTURE_2D,st,Q,Z.width,Z.height);else{let le=Z.width,Ge=Z.height;for(let it=0;it<st;it++)t.texImage2D(n.TEXTURE_2D,it,Q,le,Ge,0,pe,I,null),le>>=1,Ge>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),Z.parentNode!==le){le.appendChild(Z),u.add(S),le.onpaint=Ge=>{let it=Ge.changedElements;for(let Me of u)it.includes(Me.image)&&(Me.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Z);else{let it=n.RGBA,Me=n.RGBA,At=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,it,Me,At,Z)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(ue&&fe){let le=Ke(me[0]);t.texStorage2D(n.TEXTURE_2D,st,Q,le.width,le.height)}for(let le=0,Ge=me.length;le<Ge;le++)j=me[le],ue?ke&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,pe,I,j):t.texImage2D(n.TEXTURE_2D,le,Q,pe,I,j);S.generateMipmaps=!1}else if(ue){if(fe){let le=Ke(Z);t.texStorage2D(n.TEXTURE_2D,st,Q,le.width,le.height)}ke&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,I,Z)}else t.texImage2D(n.TEXTURE_2D,0,Q,pe,I,Z);M(S)&&S.mipmapsAutoUpdate===!0&&_(re),ye.__version=de.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ai(R,S,G){if(S.image.length!==6)return;let re=Pt(R,S),ee=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let de=i.get(ee);if(ee.version!==de.__version||re===!0){t.activeTexture(n.TEXTURE0+G);let ye=ct.getPrimaries(ct.workingColorSpace),K=S.colorSpace===Is?null:ct.getPrimaries(S.colorSpace),Z=S.colorSpace===Is||ye===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let pe=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,Q=[];for(let Me=0;Me<6;Me++)!pe&&!I?Q[Me]=y(S.image[Me],!0,s.maxCubemapSize):Q[Me]=I?S.image[Me].image:S.image[Me],Q[Me]=Ve(S,Q[Me]);let j=Q[0],me=r.convert(S.format,S.colorSpace),ue=r.convert(S.type),fe=E(S.internalFormat,me,ue,S.normalized,S.colorSpace),ke=S.isVideoTexture!==!0,st=de.__version===void 0||re===!0,le=ee.dataReady,Ge=T(S,j);Et(n.TEXTURE_CUBE_MAP,S);let it;if(S.isDepthTexture){if(fe=v(S.format===Ps,S.type),st)if(ke)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,j.width,j.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,j.width,j.height,0,me,ue,null)}else if(pe){ke&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,fe,j.width,j.height);for(let Me=0;Me<6;Me++){it=Q[Me].mipmaps;for(let At=0;At<it.length;At++){let Rn=it[At];S.format!==ji?me!==null?ke?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,At,0,0,Rn.width,Rn.height,me,Rn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,At,fe,Rn.width,Rn.height,0,Rn.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,At,0,0,Rn.width,Rn.height,me,ue,Rn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,At,fe,Rn.width,Rn.height,0,me,ue,Rn.data)}}}else{if(it=S.mipmaps,ke&&st){it.length>0&&Ge++;let Me=Ke(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,fe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(I){ke?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Q[Me].width,Q[Me].height,me,ue,Q[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,Q[Me].width,Q[Me].height,0,me,ue,Q[Me].data);for(let At=0;At<it.length;At++){let zs=it[At].image[Me].image;ke?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,At+1,0,0,zs.width,zs.height,me,ue,zs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,At+1,fe,zs.width,zs.height,0,me,ue,zs.data)}}else{ke?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,me,ue,Q[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,me,ue,Q[Me]);for(let At=0;At<it.length;At++){let Rn=it[At];ke?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,At+1,0,0,me,ue,Rn.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,At+1,fe,me,ue,Rn.image[Me])}}}M(S)&&S.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),de.__version=ee.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function jt(R,S,G,re,ee,de){let ye=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Z=E(G.internalFormat,ye,K,G.normalized,G.colorSpace),pe=i.get(S),I=i.get(G);if(I.__renderTarget=S,!pe.__hasExternalTextures){let Q=Math.max(1,S.width>>de),j=Math.max(1,S.height>>de);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,de,Z,Q,j,S.depth,0,ye,K,null):t.texImage2D(ee,de,Z,Q,j,0,ye,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),be(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ee,I.__webglTexture,0,zt(S)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ee,I.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function es(R,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let re=S.depthTexture,ee=re&&re.isDepthTexture?re.type:null,de=v(S.stencilBuffer,ee),ye=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(S),de,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(S),de,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,de,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,R)}else{let re=S.textures;for(let ee=0;ee<re.length;ee++){let de=re[ee],ye=r.convert(de.format,de.colorSpace),K=r.convert(de.type),Z=E(de.internalFormat,ye,K,de.normalized,de.colorSpace);be(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(S),Z,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(S),Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function An(R,S,G){let re=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(S.depthTexture);ee.__renderTarget=S;let de=re?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||de.width!==S.width||de.height!==S.height)&&(de.width=S.width,de.height=S.height,S.depthTexture.needsUpdate=!0),re?Te(S.depthTexture,0):we(S.depthTexture,0);let ye=ee.__webglTexture,K=zt(S),Z=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,pe=S.depthTexture.format===Ps?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ts)be(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Z,ye,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pe,Z,ye,0);else if(S.depthTexture.format===Ps)be(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Z,ye,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pe,Z,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ci(R){let S=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",ee)};re.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=re}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let re=0;re<6;re++)An(S.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?An(S.__webglFramebuffer[0],R,0):An(S.__webglFramebuffer,R,0);else if(G){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=n.createRenderbuffer(),es(S.__webglDepthbuffer[re],R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,de)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),es(S.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pi(R,S,G){let re=i.get(R);S!==void 0&&jt(re.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ci(R)}function Ii(R){let S=R.texture,G=i.get(R),re=i.get(S);R.addEventListener("dispose",B),N(R);let ee=R.textures,de=R.isWebGLCubeRenderTarget===!0,ye=ee.length>1;if(ye||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=S.version,a.memory.textures++),de){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Z=0;Z<S.mipmaps.length;Z++)G.__webglFramebuffer[K][Z]=n.createFramebuffer()}else G.__webglFramebuffer[K]=n.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)G.__webglFramebuffer[K]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ye)for(let K=0,Z=ee.length;K<Z;K++){let pe=i.get(ee[K]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&be(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let Z=ee[K];G.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let pe=r.convert(Z.format,Z.colorSpace),I=r.convert(Z.type),Q=E(Z.internalFormat,pe,I,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),j=zt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,Q,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,G.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),es(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Et(n.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)jt(G.__webglFramebuffer[K][Z],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else jt(G.__webglFramebuffer[K],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(S)?_(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let K=0,Z=ee.length;K<Z;K++){let pe=ee[K],I=i.get(pe),Q=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,I.__webglTexture),Et(Q,pe),jt(G.__webglFramebuffer,R,pe,n.COLOR_ATTACHMENT0+K,Q,0),M(pe)&&_(Q)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,re.__webglTexture),Et(K,S),S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)jt(G.__webglFramebuffer[Z],R,S,n.COLOR_ATTACHMENT0,K,Z);else jt(G.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,K,0);M(S)?_(K):S.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ci(R)}function O(R){let S=R.textures;for(let G=0,re=S.length;G<re;G++){let ee=S[G];if(M(ee)&&ee.mipmapsAutoUpdate===!0){let de=A(R),ye=i.get(ee).__webglTexture;t.bindTexture(de,ye),_(de),t.unbindTexture()}}}let Li=[];function Ht(R){if(R.samples>0){if(be(R)===!1){let S=R.textures,G=R.width,re=R.height,ee=n.COLOR_BUFFER_BIT,de=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(R),K=S.length>1;if(K)for(let pe=0;pe<S.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let pe=0;pe<S.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);let I=i.get(S[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,G,re,0,0,G,re,ee,n.NEAREST),l===!0&&(Li.length=0,Li.push(n.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Li.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Li))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let pe=0;pe<S.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);let I=i.get(S[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function zt(R){return Math.min(s.maxSamples,R.samples)}function be(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xn(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ve(R,S){let G=R.colorSpace,re=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==_o&&G!==Is&&(ct.getTransfer(G)===bt?(re!==ji||ee!==hi)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",G)),S}function Ke(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=te,this.getTextureUnits=ne,this.setTextureUnits=Fe,this.setTexture2D=we,this.setTexture2DArray=Pe,this.setTexture3D=ze,this.setTextureCube=Te,this.rebindTextures=Pi,this.setupRenderTarget=Ii,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Ci,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=be,this.dispose=z}function NM(n,e){function t(i,s=Is){let r,a=ct.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===Eh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ah)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===af)return n.BYTE;if(i===of)return n.SHORT;if(i===Ba)return n.UNSIGNED_SHORT;if(i===Th)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===Mn)return n.HALF_FLOAT;if(i===hf)return n.ALPHA;if(i===uf)return n.RGB;if(i===ji)return n.RGBA;if(i===Ts)return n.DEPTH_COMPONENT;if(i===Ps)return n.DEPTH_STENCIL;if(i===Rh)return n.RED;if(i===Ch)return n.RED_INTEGER;if(i===nr)return n.RG;if(i===Ph)return n.RG_INTEGER;if(i===Ih)return n.RGBA_INTEGER;if(i===ll||i===cl||i===hl||i===ul)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lh||i===Dh||i===Nh||i===Fh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uh||i===Oh||i===Bh||i===kh||i===Gh||i===dl||i===Hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uh||i===Oh)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===kh)return r.COMPRESSED_R11_EAC;if(i===Gh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===dl)return r.COMPRESSED_RG11_EAC;if(i===Hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zh||i===Vh||i===Wh||i===$h||i===Xh||i===qh||i===Yh||i===jh||i===Kh||i===Zh||i===Jh||i===Qh||i===eu||i===tu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$h)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qh)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eu)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tu)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nu||i===iu||i===su)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===nu)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===su)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ru||i===au||i===fl||i===ou)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ru)return r.COMPRESSED_RED_RGTC1_EXT;if(i===au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var FM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UM=`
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

}`,Ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new No(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hn({vertexShader:FM,fragmentShader:UM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends is{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,b=typeof XRWebGLBinding!="undefined",m=new Ff,g={},y=t.getContextAttributes(),M=null,_=null,A=[],E=[],v=new ae,T=null,N=null,P=new qn;P.viewport=new Vt;let U=new qn;U.viewport=new Vt;let B=[P,U],X=new vh,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let we=A[J];return we===void 0&&(we=new Sa,A[J]=we),we.getTargetRaySpace()},this.getControllerGrip=function(J){let we=A[J];return we===void 0&&(we=new Sa,A[J]=we),we.getGripSpace()},this.getHand=function(J){let we=A[J];return we===void 0&&(we=new Sa,A[J]=we),we.getHandSpace()};function V(J){let we=E.indexOf(J.inputSource);if(we===-1)return;let Pe=A[we];Pe!==void 0&&(Pe.update(J.inputSource,J.frame,c||a),Pe.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",se);for(let J=0;J<A.length;J++){let we=E[J];we!==null&&(E[J]=null,A[J].disconnect(we))}D=null,z=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,_=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(v.width,v.height,!1),N!==null){let J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,ze=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=y.stencil?Ps:Ts,ze=y.stencil?Hr:Yi);let et={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new sn(d.textureWidth,d.textureHeight,{format:ji,type:hi,depthTexture:new Es(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new sn(f.framebufferWidth,f.framebufferHeight,{format:ji,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(J){for(let we=0;we<J.removed.length;we++){let Pe=J.removed[we],ze=E.indexOf(Pe);ze>=0&&(E[ze]=null,A[ze].disconnect(Pe))}for(let we=0;we<J.added.length;we++){let Pe=J.added[we],ze=E.indexOf(Pe);if(ze===-1){for(let et=0;et<A.length;et++)if(et>=E.length){E.push(Pe),ze=et;break}else if(E[et]===null){E[et]=Pe,ze=et;break}if(ze===-1)break}let Te=A[ze];Te&&Te.connect(Pe)}}function Y(J,we){we===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(we.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let we=J.near,Pe=J.far;m.texture!==null&&(m.depthNear>0&&(we=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),X.near=U.near=P.near=we,X.far=U.far=P.far=Pe,(D!==X.near||z!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,z=X.far),X.layers.mask=J.layers.mask|6,P.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;let ze=J.parent,Te=X.cameras;Y(X,ze);for(let et=0;et<Te.length;et++)Y(Te[et],ze);X.projectionMatrix.copy(P.projectionMatrix),X.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),te(J,X,ze)};function te(J,we,Pe){Pe===null?J.matrix.copy(we.matrixWorld):(J.matrix.copy(Pe.matrixWorld),J.matrix.invert(),J.matrix.multiply(we.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(we.projectionMatrix),J.projectionMatrixInverse.copy(we.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(J){return g[J]};let ne=null;function Fe(J,we){if(h=we.getViewerPose(c||a),p=we,h!==null){let Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ze=!1;Pe.length!==X.cameras.length&&(X.cameras.length=0,ze=!0);for(let $e=0;$e<Pe.length;$e++){let Et=Pe[$e],Pt=null;if(f!==null)Pt=f.getViewport(Et);else{let Nn=u.getViewSubImage(d,Et);Pt=Nn.viewport,$e===0&&(e.setRenderTargetTextures(_,Nn.colorTexture,Nn.depthStencilTexture),e.setRenderTarget(_))}let pt=B[$e];pt===void 0&&(pt=new qn,pt.layers.enable($e),pt.viewport=new Vt,B[$e]=pt),pt.matrix.fromArray(Et.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Et.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),$e===0&&(X.matrix.copy(pt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ze===!0&&X.cameras.push(pt)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let $e=u.getDepthInformation(Pe[0]);$e&&$e.isValid&&$e.texture&&m.init($e,s.renderState)}if(Te&&Te.includes("camera-access")&&b){e.state.unbindTexture(),u=i.getBinding();for(let $e=0;$e<Pe.length;$e++){let Et=Pe[$e].camera;if(Et){let Pt=g[Et];Pt||(Pt=new No,g[Et]=Pt);let pt=u.getCameraImage(Et);Pt.sourceTexture=pt}}}}for(let Pe=0;Pe<A.length;Pe++){let ze=E[Pe],Te=A[Pe];ze!==null&&Te!==void 0&&Te.update(ze,we,c||a)}ne&&ne(J,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),p=null}let Je=new og;Je.setAnimationLoop(Fe),this.setAnimationLoop=function(J){ne=J},this.dispose=function(){}}},OM=new ot,xg=new Ye;xg.set(-1,0,0,0,1,0,0,0,1);function BM(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,yf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(OM.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kM(n,e,t,i){let s={},r={};function a(y,M){let _=M.program;i.uniformBlockBinding(y,_,s[y.id])}function o(y,M){let _=s[y.id];_===void 0&&(p(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let A=M.program;i.updateUBOMapping(y,A);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let M=n.createBuffer(),_=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,A),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],_=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,v=_.length;E<v;E++){let T=_[E];if(Array.isArray(T))for(let N=0,P=T.length;N<P;N++)h(T[N],E,N,A);else h(T,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,M,_,A){if(d(y,M,_,A)===!0){let E=y.__offset,v=y.value;if(Array.isArray(v)){let T=0;for(let N=0;N<v.length;N++){let P=v[N],U=b(P,!0);u(P,y.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function d(y,M,_,A){let E=y.value,v=M+"_"+_;if(Array.isArray(E)){A[v]===void 0&&(A[v]=[]);let T=A[v],N=!1;for(let P=0;P<E.length;P++)f(E[P],T,P)===!0&&(N=!0);return N}return f(E,A,v)}function f(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let A=M[_];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let M=y.uniforms,_=0,A=16;for(let v=0,T=M.length;v<T;v++){let N=Array.isArray(M[v])?M[v]:[M[v]];for(let P=0,U=N.length;P<U;P++){let B=N[P],X=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(M[v])||Array.isArray(B.value),z=_;for(let W=0,se=X.length;W<se;W++){let Y=X[W],te=b(Y,D),ne=_%A,Fe=ne%te.boundary,Je=ne+Fe;_+=Fe,Je!==0&&A-Je<te.storage&&(_+=A-Je),W===0&&(z=_),_+=te.storage}let V=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new V((_-z)/Float32Array.BYTES_PER_ELEMENT),B.__offset=z}}let E=_%A;return E>0&&(_+=A-E),y.__size=_,y.__cache={},this}function b(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):He("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let M=y.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var GM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;function HM(){return os===null&&(os=new Po(GM,16,16,nr,Mn),os.name="DFG_LUT",os.minFilter=Qn,os.magFilter=Qn,os.wrapS=ns,os.wrapT=ns,os.generateMipmaps=!1,os.needsUpdate=!0),os}var fu=class{constructor(e={}){let{canvas:t=T0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=hi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let b=f,m=new Set([Ih,Ph,Ch]),g=new Set([hi,Yi,Ba,Hr,Eh,Ah]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},A=null,E=null,v=[],T=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,B=null,X=null,D=null,z=null;this._outputColorSpace=In;let V=0,W=0,se=null,Y=-1,te=null,ne=new Vt,Fe=new Vt,Je=null,J=new Ne(0),we=0,Pe=t.width,ze=t.height,Te=1,et=null,on=null,$e=new Vt(0,0,Pe,ze),Et=new Vt(0,0,Pe,ze),Pt=!1,pt=new js,Nn=new Zc,gn=!1,ai=!1,jt=new ot,es=new C,An=new Vt,Ci={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pi=!1;function Ii(){return se===null?Te:1}let O=i;function Li(w,F){return t.getContext(w,F)}let Ht,zt,be,xn,Ve,Ke,R,S,G,re,ee,de,ye,K,Z,pe,I,Q,j,me,ue,fe,ke;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Me,!1),O===null){let F="webgl2";if(O=Li(F,w),O===null)throw Li(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(w){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Xe("WebGLRenderer: "+w.message),w}function st(){Ht=new Jb(O),Ht.init(),ue=new NM(O,Ht),zt=new Hb(O,Ht,e,ue),be=new LM(O,Ht),zt.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),X=O.createFramebuffer(),D=O.createFramebuffer(),z=O.createFramebuffer(),xn=new t1(O),Ve=new yM,Ke=new DM(O,Ht,be,Ve,zt,ue,xn),R=new Zb(P),S=new iv(O),fe=new kb(O,S),G=new Qb(O,S,xn,fe),re=new i1(O,G,S,fe,xn),Q=new n1(O,zt,Ke),Z=new zb(Ve),ee=new xM(P,R,Ht,zt,fe,Z),de=new BM(P,Ve),ye=new _M,K=new EM(Ht),I=new Bb(P,R,be,re,p,l),pe=new IM(P,re,zt),ke=new kM(O,xn,zt,be),j=new Gb(O,Ht,xn),me=new e1(O,Ht,xn),xn.programs=ee.programs,P.capabilities=zt,P.extensions=Ht,P.properties=Ve,P.renderLists=ye,P.shadowMap=pe,P.state=be,P.info=xn}b!==hi&&(N=new r1(b,t.width,t.height,o,s,r));let le=new Uf(P,O);this.xr=le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(w){w!==void 0&&(Te=w,this.setSize(Pe,ze,!1))},this.getSize=function(w){return w.set(Pe,ze)},this.setSize=function(w,F,$=!0){if(le.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=w,ze=F,t.width=Math.floor(w*Te),t.height=Math.floor(F*Te),$===!0&&(t.style.width=w+"px",t.style.height=F+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Pe*Te,ze*Te).floor()},this.setDrawingBufferSize=function(w,F,$){Pe=w,ze=F,Te=$,t.width=Math.floor(w*$),t.height=Math.floor(F*$),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(b===hi){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ne)},this.getViewport=function(w){return w.copy($e)},this.setViewport=function(w,F,$,k){w.isVector4?$e.set(w.x,w.y,w.z,w.w):$e.set(w,F,$,k),be.viewport(ne.copy($e).multiplyScalar(Ii()).round())},this.getScissor=function(w){return w.copy(Et)},this.setScissor=function(w,F,$,k){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,F,$,k),be.scissor(Fe.copy(Et).multiplyScalar(Ii()).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(w){be.setScissorTest(Pt=w)},this.setOpaqueSort=function(w){et=w},this.setTransparentSort=function(w){on=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,$=!0){let k=0;if(w){let H=!1;if(se!==null){let ve=se.texture.format;H=m.has(ve)}if(H){let ve=se.texture.type,Ae=g.has(ve),xe=I.getClearColor(),Ee=I.getClearAlpha(),Ue=xe.r,Qe=xe.g,mt=xe.b;Ae?(y[0]=Ue,y[1]=Qe,y[2]=mt,y[3]=Ee,O.clearBufferuiv(O.COLOR,0,y)):(M[0]=Ue,M[1]=Qe,M[2]=mt,M[3]=Ee,O.clearBufferiv(O.COLOR,0,M))}else k|=O.COLOR_BUFFER_BIT}F&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),I.dispose(),ye.dispose(),K.dispose(),Ke.dispose(),Ve.dispose(),R.dispose(),re.dispose(),G.dispose(),fe.dispose(),ke.dispose(),ee.dispose(),le.dispose(),le.removeEventListener("sessionstart",qp),le.removeEventListener("sessionend",Yp),wr.stop()};function Ge(w){w.preventDefault(),So("WebGLRenderer: Context Lost."),U=!0}function it(){So("WebGLRenderer: Context Restored."),U=!1;let w=xn.autoReset,F=pe.enabled,$=pe.autoUpdate,k=pe.needsUpdate,H=pe.type;st(),xn.autoReset=w,pe.enabled=F,pe.autoUpdate=$,pe.needsUpdate=k,pe.type=H}function Me(w){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function At(w){let F=w.target;F.removeEventListener("dispose",At),Rn(F)}function Rn(w){zs(w),Ve.remove(w)}function zs(w){let F=Ve.get(w).programs;F!==void 0&&(F.forEach(function($){ee.releaseProgram($)}),w.isShaderMaterial&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,$,k,H,ve){F===null&&(F=Ci);let Ae=H.isMesh&&H.matrixWorld.determinantAffine()<0,xe=Gx(w,F,$,k,H);be.setMaterial(k,Ae);let Ee=$.index,Ue=1;if(k.wireframe===!0){if(Ee=G.getWireframeAttribute($),Ee===void 0)return;Ue=2}let Qe=$.drawRange,mt=$.attributes.position,Ie=Qe.start*Ue,gt=(Qe.start+Qe.count)*Ue;ve!==null&&(Ie=Math.max(Ie,ve.start*Ue),gt=Math.min(gt,(ve.start+ve.count)*Ue)),Ee!==null?(Ie=Math.max(Ie,0),gt=Math.min(gt,Ee.count)):mt!=null&&(Ie=Math.max(Ie,0),gt=Math.min(gt,mt.count));let ln=gt-Ie;if(ln<0||ln===1/0)return;fe.setup(H,k,xe,$,Ee);let Dt,It=j;if(Ee!==null&&(Dt=S.get(Ee),It=me,It.setIndex(Dt)),H.isMesh)k.wireframe===!0?(be.setLineWidth(k.wireframeLinewidth*Ii()),It.setMode(O.LINES)):It.setMode(O.TRIANGLES);else if(H.isLine){let Vn=k.linewidth;Vn===void 0&&(Vn=1),be.setLineWidth(Vn*Ii()),H.isLineSegments?It.setMode(O.LINES):H.isLineLoop?It.setMode(O.LINE_LOOP):It.setMode(O.LINE_STRIP)}else H.isPoints?It.setMode(O.POINTS):H.isSprite&&It.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))It.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Vn=H._multiDrawStarts,Le=H._multiDrawCounts,Zn=H._multiDrawCount,St=Ee?S.get(Ee).bytesPerElement:1,Tr=Ve.get(k).currentProgram.getUniforms();for(let Wn=0;Wn<Zn;Wn++)Tr.setValue(O,"_gl_DrawID",Wn),It.render(Vn[Wn]/St,Le[Wn])}else if(H.isInstancedMesh)It.renderInstances(Ie,ln,H.count);else if($.isInstancedBufferGeometry){let Vn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Le=Math.min($.instanceCount,Vn);It.renderInstances(Ie,ln,Le)}else It.render(Ie,ln)};function Xp(w,F,$,k){B!==null&&w.isNodeMaterial&&B.setObject(k,w),gn===!0&&Z.setState(w,$,!1),w.transparent===!0&&w.side===Nt&&w.forceSinglePass===!1?(w.side=bn,w.needsUpdate=!0,io(w,F,k),w.side=tr,w.needsUpdate=!0,io(w,F,k),w.side=Nt):io(w,F,k)}this.compile=function(w,F,$=null){$===null&&($=w),B!==null&&B.renderStart(w,F,$),E=K.get($),E.init(F),T.push(E),$.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),w!==$&&w.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),ai=this.localClippingEnabled,gn=Z.init(this.clippingPlanes,ai),gn===!0&&Z.setGlobalState(this.clippingPlanes,F),B!==null&&pe.render(E.state.shadowsArray,$,F);let k=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ve=H.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){let xe=ve[Ae];Xp(xe,$,F,H),k.add(xe)}else Xp(ve,$,F,H),k.add(ve)}),E=T.pop(),B!==null&&B.renderEnd(),k},this.compileAsync=function(w,F,$=null){let k=this.compile(w,F,$);return new Promise(H=>{function ve(){if(k.forEach(function(Ae){let Ee=Ve.get(Ae).currentProgram;(Ee===void 0||Ee.isReady())&&k.delete(Ae)}),k.size===0){H(w);return}setTimeout(ve,10)}Ht.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ud=null;function Bx(w){ud&&ud(w)}function qp(){wr.stop()}function Yp(){wr.start()}let wr=new og;wr.setAnimationLoop(Bx),typeof self!="undefined"&&wr.setContext(self),this.setAnimationLoop=function(w){ud=w,le.setAnimationLoop(w),w===null?wr.stop():wr.start()},le.addEventListener("sessionstart",qp),le.addEventListener("sessionend",Yp),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(w,F);let $=le.enabled===!0&&le.isPresenting===!0,k=N!==null&&(se===null||$)&&N.begin(P,se);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(F),F=le.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,F,se),E=K.get(w,T.length),E.init(F),E.state.textureUnits=Ke.getTextureUnits(),T.push(E),jt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Nn.setFromArrayCamera(F):pt.setFromProjectionMatrix(jt,Ni,F.reversedDepth),ai=this.localClippingEnabled,gn=Z.init(this.clippingPlanes,ai),A=ye.get(w,v.length),A.init(),v.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ae=P.xr.getDepthSensingMesh();Ae!==null&&dd(Ae,F,-1/0,P.sortObjects)}dd(w,F,0,P.sortObjects),A.finish(),B!==null&&B.updateLights(E.state.lightsArray),P.sortObjects===!0&&A.sort(et,on),Pi=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Pi&&I.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),gn===!0&&Z.beginShadows();let H=E.state.shadowsArray;if(pe.render(H,w,F),gn===!0&&Z.endShadows(),(k&&N.hasRenderPass())===!1){let Ae=A.opaque,xe=A.transmissive;if(E.setupLights(),F.isArrayCamera){let Ee=F.cameras;if(xe.length>0)for(let Ue=0,Qe=Ee.length;Ue<Qe;Ue++){let mt=Ee[Ue];Kp(Ae,xe,w,mt)}Pi&&I.render(w);for(let Ue=0,Qe=Ee.length;Ue<Qe;Ue++){let mt=Ee[Ue];jp(A,w,mt,mt.viewport)}}else xe.length>0&&Kp(Ae,xe,w,F),Pi&&I.render(w),jp(A,w,F)}se!==null&&W===0&&(Ke.updateMultisampleRenderTarget(se),Ke.updateRenderTargetMipmap(se)),k&&N.end(P),w.isScene===!0&&w.onAfterRender(P,w,F),fe.resetDefaultState(),Y=-1,te=null,T.pop(),T.length>0?(E=T[T.length-1],Ke.setTextureUnits(E.state.textureUnits),gn===!0&&Z.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,B!==null&&B.renderEnd()};function dd(w,F,$,k){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ae=F.isArrayCamera?Nn:pt;if(!w.frustumCulled||w.intersectsFrustum(Ae)){k&&An.setFromMatrixPosition(w.matrixWorld).applyMatrix4(jt);let xe=re.update(w),Ee=w.material;Ee.visible&&A.push(w,xe,Ee,$,An.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Ae=F.isArrayCamera?Nn:pt;if(!w.frustumCulled||w.intersectsFrustum(Ae)){let xe=re.update(w),Ee=w.material;if(k&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),An.copy(w.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),An.copy(xe.boundingSphere.center)),An.applyMatrix4(w.matrixWorld).applyMatrix4(jt)),Array.isArray(Ee)){let Ue=xe.groups;for(let Qe=0,mt=Ue.length;Qe<mt;Qe++){let Ie=Ue[Qe],gt=Ee[Ie.materialIndex];gt&&gt.visible&&A.push(w,xe,gt,$,An.z,Ie,F)}}else Ee.visible&&A.push(w,xe,Ee,$,An.z,null,F)}}}let ve=w.children;for(let Ae=0,xe=ve.length;Ae<xe;Ae++)dd(ve[Ae],F,$,k)}function jp(w,F,$,k){let{opaque:H,transmissive:ve,transparent:Ae}=w;E.setupLightsView($),gn===!0&&Z.setGlobalState(P.clippingPlanes,$),k&&be.viewport(ne.copy(k)),H.length>0&&sc(H,F,$),ve.length>0&&sc(ve,F,$),Ae.length>0&&sc(Ae,F,$),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Kp(w,F,$,k){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let Ie=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new sn(1,1,{generateMipmaps:!0,type:Ie?Mn:hi,minFilter:Cs,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let ve=E.state.transmissionRenderTarget[k.id],Ae=k.viewport||ne;ve.setSize(Ae.z*P.transmissionResolutionScale,Ae.w*P.transmissionResolutionScale);let xe=P.getRenderTarget(),Ee=P.getActiveCubeFace(),Ue=P.getActiveMipmapLevel();P.setRenderTarget(ve),P.getClearColor(J),we=P.getClearAlpha(),we<1&&P.setClearColor(16777215,.5),P.clear(),Pi&&I.render($);let Qe=P.toneMapping;P.toneMapping=as;let mt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),gn===!0&&Z.setGlobalState(P.clippingPlanes,k),sc(w,$,k),Ke.updateMultisampleRenderTarget(ve),Ke.updateRenderTargetMipmap(ve),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let gt=0,ln=F.length;gt<ln;gt++){let Dt=F[gt],{object:It,geometry:Vn,material:Le,group:Zn}=Dt;if(Le.side===Nt&&It.layers.test(k.layers)){let St=Le.side;Le.side=bn,Le.needsUpdate=!0,Zp(It,$,k,Vn,Le,Zn),Le.side=St,Le.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ke.updateMultisampleRenderTarget(ve),Ke.updateRenderTargetMipmap(ve))}P.setRenderTarget(xe,Ee,Ue),P.setClearColor(J,we),mt!==void 0&&(k.viewport=mt),P.toneMapping=Qe}function sc(w,F,$){let k=F.isScene===!0?F.overrideMaterial:null;for(let H=0,ve=w.length;H<ve;H++){let Ae=w[H],{object:xe,geometry:Ee,group:Ue}=Ae,Qe=Ae.material;Qe.allowOverride===!0&&k!==null&&(Qe=k),xe.layers.test($.layers)&&Zp(xe,F,$,Ee,Qe,Ue)}}function Zp(w,F,$,k,H,ve){B!==null&&H.isNodeMaterial&&B.setObject(w,H),w.onBeforeRender(P,F,$,k,H,ve),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(P,F,$,k,w,ve),H.transparent===!0&&H.side===Nt&&H.forceSinglePass===!1?(H.side=bn,H.needsUpdate=!0,P.renderBufferDirect($,F,k,H,w,ve),H.side=tr,H.needsUpdate=!0,P.renderBufferDirect($,F,k,H,w,ve),H.side=Nt):P.renderBufferDirect($,F,k,H,w,ve),w.onAfterRender(P,F,$,k,H,ve)}function Jp(w){let F=0;for(let $ of w)$.texture!==null&&F++;return F}function io(w,F,$){F.isScene!==!0&&(F=Ci);let k=Ve.get(w),H=E.state.lights,ve=E.state.shadowsArray,Ae=H.state.version,xe=ee.getParameters(w,H.state,ve,F,$,E.state.lightProbeGridArray),Ee=ee.getProgramCacheKey(xe),Ue=k.programs;k.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,k.fog=F.fog;let Qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;k.envMap=R.get(w.envMap||k.environment,Qe),k.envMapRotation=k.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ue===void 0&&(w.addEventListener("dispose",At),Ue=new Map,k.programs=Ue,k.programVariants=new Map);let mt=Ue.get(Ee);if(mt!==void 0){if(k.currentProgram===mt&&k.lightsStateVersion===Ae)return em(w,xe),mt}else xe.uniforms=ee.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,$,xe),w.onBeforeCompile(xe,P),mt=ee.acquireProgram(xe,Ee),Ue.set(Ee,mt),k.uniforms=xe.uniforms;let Ie=k.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=Z.uniform),em(w,xe),k.needsLights=zx(w),k.lightsStateVersion=Ae,k.needsLights&&(Ie.ambientLightColor.value=H.state.ambient,Ie.lightProbe.value=H.state.probe,Ie.sunLights.value=H.state.sun,Ie.sunLightShadows.value=H.state.sunShadow,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.sunShadowMatrix.value=H.state.sunShadowMatrix,Ie.sunShadowCascade.value=H.state.sunShadowCascade,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=Jp(E.state.lightProbeGridArray),k.currentProgram=mt,k.uniformsList=null,mt}function kx(w,F,$,k,H){let ve=Ve.get(w),Ae=ve.currentProgram.id+","+k+","+H,xe=ve.programVariants.get(Ae);return xe===void 0?(xe=io(w,F,$),ve.programVariants.set(Ae,xe)):(ve.currentProgram=xe,ve.uniformsList=null,ve.outputColorSpace=k,ve.toneMapping=H),xe}function Qp(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=ka.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function em(w,F){let $=Ve.get(w);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function Gx(w,F,$,k,H){F.isScene!==!0&&(F=Ci),Ke.resetTextureUnits();let ve=F.fog,Ae=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?F.environment:null,xe=se===null?P.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ct.workingColorSpace,Ee=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ue=R.get(k.envMap||Ae,Ee),Qe=k.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,mt=!!$.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ie=!!$.morphAttributes.position,gt=!!$.morphAttributes.normal,ln=!!$.morphAttributes.color,Dt=as;k.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Dt=P.toneMapping);let It=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Vn=It!==void 0?It.length:0,Le=Ve.get(k),Zn=E.state.lights;if(gn===!0&&(ai===!0||w!==te)){let Kt=w===te&&k.id===Y;Z.setState(k,w,Kt)}let St=!1,Tr=!1;k.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Zn.state.version||H.isBatchedMesh&&Le.batching===!1||!H.isBatchedMesh&&Le.batching===!0||H.isBatchedMesh&&Le.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Le.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Le.instancing===!1||!H.isInstancedMesh&&Le.instancing===!0||H.isSkinnedMesh&&Le.skinning===!1||!H.isSkinnedMesh&&Le.skinning===!0||H.isInstancedMesh&&Le.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Le.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Le.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Le.instancingMorph===!1&&H.morphTexture!==null||Le.envMap!==Ue||k.fog===!0&&Le.fog!==ve||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Z.numPlanes||Le.numIntersection!==Z.numIntersection)||Le.vertexAlphas!==Qe||Le.vertexTangents!==mt||Le.morphTargets!==Ie||Le.morphNormals!==gt||Le.morphColors!==ln||Le.morphTargetsCount!==Vn||Le.numLightProbeGrids!==Jp(E.state.lightProbeGridArray)?St=!0:(Le.outputColorSpace!==xe||Le.toneMapping!==Dt)&&(Tr=!0):(St=!0,Le.__version=k.version);let Wn=Le.currentProgram;(St===!0||Tr===!0)&&(Wn=Tr===!0?kx(k,F,H,xe,Dt):io(k,F,H),B&&k.isNodeMaterial&&B.onUpdateProgram(k,Wn,Le));let rc=!1,Vs=!1,Er=!1,_t=Wn.getUniforms(),Fn=Le.uniforms;if(be.useProgram(Wn.program)&&(rc=!0,Vs=!0,Er=!0),k.id!==Y&&(Y=k.id,Vs=!0),rc||te!==w){be.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_t.setValue(O,"projectionMatrix",w.projectionMatrix),_t.setValue(O,"viewMatrix",w.matrixWorldInverse);let Cn=_t.map.cameraPosition;Cn!==void 0&&Cn.setValue(O,es.setFromMatrixPosition(w.matrixWorld)),zt.logarithmicDepthBuffer&&_t.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&_t.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),te!==w&&(te=w,Vs=!0,Er=!0)}if(Le.needsLights&&(Zn.state.sunShadowMap.length>0&&_t.setValue(O,"sunShadowMap",Zn.state.sunShadowMap,Ke),Zn.state.directionalShadowMap.length>0&&_t.setValue(O,"directionalShadowMap",Zn.state.directionalShadowMap,Ke),Zn.state.spotShadowMap.length>0&&_t.setValue(O,"spotShadowMap",Zn.state.spotShadowMap,Ke),Zn.state.pointShadowMap.length>0&&_t.setValue(O,"pointShadowMap",Zn.state.pointShadowMap,Ke)),H.isSkinnedMesh){_t.setOptional(O,H,"bindMatrix"),_t.setOptional(O,H,"bindMatrixInverse");let Kt=H.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),_t.setValue(O,"boneTexture",Kt.boneTexture,Ke))}H.isBatchedMesh&&(_t.setOptional(O,H,"batchingTexture"),_t.setValue(O,"batchingTexture",H._matricesTexture,Ke),_t.setOptional(O,H,"batchingIdTexture"),_t.setValue(O,"batchingIdTexture",H._indirectTexture,Ke),_t.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&_t.setValue(O,"batchingColorTexture",H._colorsTexture,Ke));let Vi=$.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&Q.update(H,$,Wn),(Vs||Le.receiveShadow!==H.receiveShadow)&&(Le.receiveShadow=H.receiveShadow,_t.setValue(O,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&F.environment!==null&&(Fn.envMapIntensity.value=F.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=HM()),Vs){if(_t.setValue(O,"toneMappingExposure",P.toneMappingExposure),Le.needsLights&&Hx(Fn,Er),ve&&k.fog===!0&&de.refreshFogUniforms(Fn,ve),de.refreshMaterialUniforms(Fn,k,Te,ze,E.state.transmissionRenderTarget[w.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Kt=_,Cn=0;for(let xs of E.state.lightProbeGridArray)xs.texture!==null&&(Kt.textures[Cn]=xs.texture,Kt.min[Cn]=xs.boundingBox.min,Kt.max[Cn]=xs.boundingBox.max,Kt.resolution[Cn]=xs.resolution,Cn++);for(let xs in Kt)Kt[xs].length=Cn;Fn.probesSH.value=Kt.textures,Fn.probesMin.value=Kt.min,Fn.probesMax.value=Kt.max,Fn.probesResolution.value=Kt.resolution}ka.upload(O,Qp(Le),Fn,Ke)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ka.upload(O,Qp(Le),Fn,Ke),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&_t.setValue(O,"center",H.center),_t.setValue(O,"modelViewMatrix",H.modelViewMatrix),_t.setValue(O,"normalMatrix",H.normalMatrix),_t.setValue(O,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let Kt=k.uniformsGroups;for(let Cn=0,xs=Kt.length;Cn<xs;Cn++){let nm=Kt[Cn];ke.update(nm,Wn),ke.bind(nm,Wn)}}return Wn}function Hx(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function zx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(w,F,$){let k=Ve.get(w);k.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ve.get(w.texture).__webglTexture=F,Ve.get(w.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:$,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let $=Ve.get(w);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,$=0){se=w,V=F,W=$;let k=null,H=!1,ve=!1;if(w){let xe=Ve.get(w);if(xe.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),ne.copy(w.viewport),Fe.copy(w.scissor),Je=w.scissorTest,be.viewport(ne),be.scissor(Fe),be.setScissorTest(Je),Y=-1;return}else if(xe.__webglFramebuffer===void 0)Ke.setupRenderTarget(w);else if(xe.__hasExternalTextures)Ke.rebindTextures(w,Ve.get(w.texture).__webglTexture,Ve.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qe=w.depthTexture;if(xe.__boundDepthTexture!==Qe){if(Qe!==null&&Ve.has(Qe)&&(w.width!==Qe.image.width||w.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(w)}}let Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);let Ue=Ve.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ue[F])?k=Ue[F][$]:k=Ue[F],H=!0):w.samples>0&&Ke.useMultisampledRTT(w)===!1?k=Ve.get(w).__webglMultisampledFramebuffer:Array.isArray(Ue)?k=Ue[$]:k=Ue,ne.copy(w.viewport),Fe.copy(w.scissor),Je=w.scissorTest}else ne.copy($e).multiplyScalar(Te).floor(),Fe.copy(Et).multiplyScalar(Te).floor(),Je=Pt;if($!==0&&(k=X),be.bindFramebuffer(O.FRAMEBUFFER,k)&&be.drawBuffers(w,k),be.viewport(ne),be.scissor(Fe),be.setScissorTest(Je),H){let xe=Ve.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,$)}else if(ve){let xe=F;for(let Ee=0;Ee<w.textures.length;Ee++){let Ue=Ve.get(w.textures[Ee]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ee,Ue.__webglTexture,$,xe)}}else if(w!==null&&$!==0){let xe=Ve.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,$)}Y=-1};function tm(w){let F=Ve.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=zt.textureFormatReadable(w.format),F.__typeReadable=zt.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,$,k,H,ve,Ae,xe=0){if(!(w&&w.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ee=Ee[Ae],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){be.bindFramebuffer(O.FRAMEBUFFER,Ee);try{let Ue=w.textures[xe],Qe=Ue.format,mt=Ue.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let Ie=tm(Ue);if(Ie.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-k&&$>=0&&$<=w.height-H&&O.readPixels(F,$,k,H,ue.convert(Qe),ue.convert(mt),ve)}finally{let Ue=se!==null?Ve.get(se).__webglFramebuffer:null;be.bindFramebuffer(O.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(w,F,$,k,H,ve,Ae,xe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ee=Ee[Ae],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(F>=0&&F<=w.width-k&&$>=0&&$<=w.height-H){be.bindFramebuffer(O.FRAMEBUFFER,Ee);let Ue=w.textures[xe],Qe=Ue.format,mt=Ue.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let Ie=tm(Ue);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,gt),O.bufferData(O.PIXEL_PACK_BUFFER,ve.byteLength,O.STREAM_READ),O.readPixels(F,$,k,H,ue.convert(Qe),ue.convert(mt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let ln=se!==null?Ve.get(se).__webglFramebuffer:null;be.bindFramebuffer(O.FRAMEBUFFER,ln);let Dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await A0(O,Dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,gt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ve),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(gt),O.deleteSync(Dt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,$=0){let k=Math.pow(2,-$),H=Math.floor(w.image.width*k),ve=Math.floor(w.image.height*k),Ae=F!==null?F.x:0,xe=F!==null?F.y:0;Ke.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,Ae,xe,H,ve),be.unbindTexture()},this.copyTextureToTexture=function(w,F,$=null,k=null,H=0,ve=0){let Ae,xe,Ee,Ue,Qe,mt,Ie,gt,ln,Dt=w.isCompressedTexture?w.mipmaps[ve]:w.image;if($!==null)Ae=$.max.x-$.min.x,xe=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,Ue=$.min.x,Qe=$.min.y,mt=$.isBox3?$.min.z:0;else{let _t=Math.pow(2,-H);Ae=Math.floor(Dt.width*_t),xe=Math.floor(Dt.height*_t),w.isDataArrayTexture?Ee=Dt.depth:w.isData3DTexture?Ee=Math.floor(Dt.depth*_t):Ee=1,Ue=0,Qe=0,mt=0}k!==null?(Ie=k.x,gt=k.y,ln=k.z):(Ie=0,gt=0,ln=0);let It=ue.convert(F.format),Vn=ue.convert(F.type),Le;F.isData3DTexture?(Ke.setTexture3D(F,0),Le=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ke.setTexture2DArray(F,0),Le=O.TEXTURE_2D_ARRAY):(Ke.setTexture2D(F,0),Le=O.TEXTURE_2D),be.activeTexture(O.TEXTURE0),be.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),be.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),be.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Zn=be.getParameter(O.UNPACK_ROW_LENGTH),St=be.getParameter(O.UNPACK_IMAGE_HEIGHT),Tr=be.getParameter(O.UNPACK_SKIP_PIXELS),Wn=be.getParameter(O.UNPACK_SKIP_ROWS),rc=be.getParameter(O.UNPACK_SKIP_IMAGES);be.pixelStorei(O.UNPACK_ROW_LENGTH,Dt.width),be.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dt.height),be.pixelStorei(O.UNPACK_SKIP_PIXELS,Ue),be.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),be.pixelStorei(O.UNPACK_SKIP_IMAGES,mt);let Vs=w.isDataArrayTexture||w.isData3DTexture,Er=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let _t=Ve.get(w),Fn=Ve.get(F),Vi=Ve.get(_t.__renderTarget),Kt=Ve.get(Fn.__renderTarget);be.bindFramebuffer(O.READ_FRAMEBUFFER,Vi.__webglFramebuffer),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Cn=0;Cn<Ee;Cn++)Vs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.get(w).__webglTexture,H,mt+Cn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.get(F).__webglTexture,ve,ln+Cn)),O.blitFramebuffer(Ue,Qe,Ue+Ae,Qe+xe,Ie,gt,Ie+Ae,gt+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Ve.has(w)){let _t=Ve.get(w),Fn=Ve.get(F);be.bindFramebuffer(O.READ_FRAMEBUFFER,D),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Vi=0;Vi<Ee;Vi++)Vs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_t.__webglTexture,H,mt+Vi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,H),Er?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fn.__webglTexture,ve,ln+Vi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Fn.__webglTexture,ve),H!==0?O.blitFramebuffer(Ue,Qe,Ue+Ae,Qe+xe,Ie,gt,Ie+Ae,gt+xe,O.COLOR_BUFFER_BIT,O.NEAREST):Er?O.copyTexSubImage3D(Le,ve,Ie,gt,ln+Vi,Ue,Qe,Ae,xe):O.copyTexSubImage2D(Le,ve,Ie,gt,Ue,Qe,Ae,xe);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Er?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Le,ve,Ie,gt,ln,Ae,xe,Ee,It,Vn,Dt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Le,ve,Ie,gt,ln,Ae,xe,Ee,It,Dt.data):O.texSubImage3D(Le,ve,Ie,gt,ln,Ae,xe,Ee,It,Vn,Dt):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ve,Ie,gt,Ae,xe,It,Vn,Dt.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ve,Ie,gt,Dt.width,Dt.height,It,Dt.data):O.texSubImage2D(O.TEXTURE_2D,ve,Ie,gt,Ae,xe,It,Vn,Dt);be.pixelStorei(O.UNPACK_ROW_LENGTH,Zn),be.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St),be.pixelStorei(O.UNPACK_SKIP_PIXELS,Tr),be.pixelStorei(O.UNPACK_SKIP_ROWS,Wn),be.pixelStorei(O.UNPACK_SKIP_IMAGES,rc),ve===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Le),be.unbindTexture()},this.initRenderTarget=function(w){Ve.get(w).__webglFramebuffer===void 0&&Ke.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ke.setTextureCube(w,0):w.isData3DTexture?Ke.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ke.setTexture2DArray(w,0):Ke.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){V=0,W=0,se=null,be.reset(),fe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var $a={};im($a,{BOOM_CAP:()=>Wf,BOREWELLS:()=>Ou,CROPS:()=>Vr,DRILL_CAP:()=>Vf,ECON:()=>$t,ITEMS:()=>Kn,JOBS:()=>Oi,KARTE:()=>Ug,MACHINES:()=>qM,MONTHS:()=>ar,MOS:()=>cs,MSTAGE:()=>Tu,NBR:()=>gS,PALM:()=>Ds,PLOT_SIZE:()=>qt,PRODUCE:()=>Bu,R:()=>_e,S:()=>L,TMAX:()=>zf,TOOLS:()=>YM,TRAILER_CAP:()=>bu,advanceMinutes:()=>Bn,baharWindow:()=>Ig,bunchWeight:()=>Jf,buy:()=>hp,canSowHere:()=>Nu,canalFlowing:()=>hs,canalSeason:()=>Pl,cargoKg:()=>Wa,checkJobs:()=>Gu,clamp:()=>Tn,clamp01:()=>rr,cropSeason:()=>rp,cutFrac:()=>Dg,dateOf:()=>bi,day:()=>Re,dayFromDate:()=>wg,et0Today:()=>Mu,etWeight:()=>Xf,fertTile:()=>sp,fmtDate:()=>ni,fmtMoney:()=>un,fmtTime:()=>_u,forecast:()=>wu,getDose:()=>Sl,harvestTile:()=>Rl,hire:()=>ku,hourF:()=>Dn,inv:()=>vt,invAdd:()=>Qt,invTake:()=>jn,journal:()=>ut,karte:()=>ap,ledger:()=>On,lerp:()=>vu,loadCargo:()=>op,machineReady:()=>Wr,maxFruits:()=>Eu,migrate:()=>dp,mods:()=>ui,month:()=>Xt,mosAddWater:()=>Ru,mosCanHarvest:()=>or,mosCap:()=>Kf,mosExpectedKg:()=>Va,mosHarvest:()=>Cu,mosHasFruit:()=>Bi,mosStageLabel:()=>Au,newGame:()=>fp,nutrientFactor:()=>qf,nutrientLabel:()=>Xr,palmAddWater:()=>Iu,palmBunchKg:()=>Pu,palmCap:()=>Zf,palmHarvest:()=>Lu,plotAddWater:()=>Ng,plotWS:()=>Lg,priceOf:()=>Fs,pumpLpm:()=>Cl,pumpRunning:()=>lr,rainThisHour:()=>Su,repayLoan:()=>Dl,rngSeed:()=>Mg,seasonOf:()=>za,seedPerTile:()=>Du,sell:()=>Ll,sellCargo:()=>cp,sellQuote:()=>Il,setState:()=>$f,sowTile:()=>Fu,sownFrac:()=>qr,spend:()=>di,sprayTile:()=>Uu,sunTimes:()=>Hf,takeLoan:()=>up,tempNow:()=>jf,tillTile:()=>Al,tilledFrac:()=>Ns,treeFertCarry:()=>Qf,treeFertilize:()=>aS,treeSpray:()=>oS,treeSprayBoom:()=>tp,treeSprayCarry:()=>ep,ui:()=>$r,unloadCargo:()=>lp,weedTile:()=>ip});var Tn=(n,e,t)=>n<e?e:n>t?t:n,rr=n=>Tn(n,0,1),vu=(n,e,t)=>n+(e-n)*t,_g=(n,e,t)=>{let i=rr((t-n)/(e-n));return i*i*(3-2*i)},bg=(n,e,t)=>Math.abs(e-n)<=t?e:n+Math.sign(e-n)*t;function Mg(n){let t={s:(n^2654435769)>>>0||1};for(let i=0;i<4;i++)Sg(t);return t.s}function Sg(n){let e=n.s;return e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,n.s=e||1,n.s}var _e={v(){return(Sg(L.rng)>>>8)/16777216},range(n,e){return n+(e-n)*_e.v()},int(n,e){return n+Math.floor(_e.v()*(e-n))},chance(n){return _e.v()<n},gauss(n,e){return n+(_e.v()+_e.v()+_e.v()+_e.v()-2)*e*1.732},exp(n){return-Math.log(1-_e.v()*.9999)*n}},ar=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Gf=[31,28,31,30,31,30,31,31,30,31,30,31],zM=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],gu=n=>n%4===0&&n%100!==0||n%400===0;function bi(n){let e=2025,t=n;for(;;){let r=gu(e)?366:365;if(t<r)break;t-=r,e++}let i=t,s=0;for(;;){let r=Gf[s]+(s===1&&gu(e)?1:0);if(t<r)break;t-=r,s++}return{y:e,m:s,d:t+1,doy:i,dow:(n+2)%7}}function wg(n,e,t){let i=0;for(let s=2025;s<n;s++)i+=gu(s)?366:365;for(let s=0;s<e;s++)i+=Gf[s]+(s===1&&gu(n)?1:0);return i+t-1}function za(n){return n===11||n<=1?"Winter":n<=4?"Summer":n<=8?"Monsoon":"Post-monsoon"}function Hf(n){let e=12.05+.85*Math.cos((n-172)/365*Math.PI*2);return{rise:12.3-e/2,set:12.3+e/2}}var Re=()=>Math.floor(L.min/1440),Dn=()=>L.min%1440/60,Xt=()=>bi(Re()).m;function ni(n){let e=bi(n);return`${zM[e.dow]} ${e.d} ${ar[e.m]} ${e.y}`}function _u(n){let e=Math.floor(n%1440),t=Math.floor(e/60),i=e%60;return`${t%12===0?12:t%12}:${String(i).padStart(2,"0")} ${t<12?"AM":"PM"}`}var zf=[30.5,33.5,37,40,42,36.5,31.5,30.5,31,31,29.5,28.5],VM=[15.5,18,22,25.5,28,26,24,23.5,23,21,17.5,14.5],WM=[5,5,10,16,32,95,145,155,140,95,25,5],yg=[.6,.6,1.2,1.8,3.2,8,12,12.5,10,6,2,.6],$M=[55,45,38,35,40,63,76,79,76,68,62,58],XM=[4,5,6.3,7.4,8.4,6.5,4.6,4.3,4.4,4.2,3.8,3.6],cs={kc:.65,canopy:16,years:8,rootL:260,n:.2,k:.14,p:.07,mi:.06,drought:.45,wlog:.8},Ds={kc:.95,canopy:50,years:8,rootL:1500,n:.16,k:.22,p:.05,mi:.04,drought:.3,wlog:.3},Wt=(n,e,t,i,s,r,a,o,l=.02)=>({id:n,name:e,cat:t,unit:i,buy:s,sell:r,pack:a,desc:o,vol:l}),Kn=Object.fromEntries([Wt("mosambi_a","Mosambi Grade A","Produce","kg",0,42,1,"Large blemish-free fruit",.035),Wt("mosambi_b","Mosambi Grade B","Produce","kg",0,30,1,"Medium fruit",.035),Wt("mosambi_c","Mosambi Grade C","Produce","kg",0,16,1,"Small / juice grade",.035),Wt("ffb","Oil Palm FFB","Produce","kg",0,19.5,1,"Fresh fruit bunches",.004),Wt("ffb_low","Oil Palm FFB (over-ripe)","Produce","kg",0,15.5,1,"Over-ripe bunches",.004),Wt("paddy","Paddy (Sanna, BPT-5204)","Produce","kg",0,28.89,1,"MSP \u20B92,389/qtl + \u20B9500 Sanna bonus at the PACS centre",.004),Wt("maize","Maize","Produce","kg",0,24,1,"Grain",.02),Wt("groundnut","Groundnut pods","Produce","kg",0,72,1,"Dry pods",.02),Wt("cotton","Cotton (kapas)","Produce","kg",0,77.1,1,"CCI buys at MSP \u20B97,710/qtl (medium staple)",.015),Wt("tomato","Tomato","Produce","kg",0,12,1,"Volatile price",.08),Wt("milk","Buffalo milk","Produce","L",0,48,1,"Sold to the dairy collection centre",.01),Wt("urea","Urea (46% N)","Fertilizer","kg",266.5/45,0,45,"45 kg bag \u2013 nitrogen"),Wt("dap","DAP (18-46-0)","Fertilizer","kg",1350/50,0,50,"50 kg bag \u2013 phosphorus"),Wt("mop","Potash (MOP)","Fertilizer","kg",1700/50,0,50,"50 kg bag \u2013 potassium"),Wt("micro","Micronutrient mix","Fertilizer","kg",95,0,5,"5 kg pack \u2013 Zn, B, Mg"),Wt("insecticide","Insecticide","Pesticide","L",1100,0,1,"Psylla, leaf miner, beetles"),Wt("fungicide","Fungicide (COC)","Pesticide","kg",780,0,1,"Canker, gummosis, bud rot"),Wt("seed_paddy","Paddy seed","Seed","kg",55,0,25,""),Wt("seed_maize","Maize hybrid seed","Seed","kg",380,0,4,""),Wt("seed_groundnut","Groundnut seed","Seed","kg",110,0,30,""),Wt("seed_cotton","Bt cotton seed","Seed","pkt",901,0,1,""),Wt("seed_tomato","Tomato seedlings","Seed","tray",380,0,1,""),Wt("diesel","Diesel","Fuel","L",97,0,1,"Tractor fuel"),Wt("groceries","Groceries (meals)","Household","meal",120,0,1,"Rice, dal, vegetables")].map(n=>[n.id,n])),Vr={paddy:{name:"Paddy",seed:"seed_paddy",seedPerAcre:25,days:130,yieldKg:2500,nNeed:1.2,months:[5,6,10,11],color:9421642},maize:{name:"Maize",seed:"seed_maize",seedPerAcre:8,days:110,yieldKg:2600,nNeed:1.3,months:[5,6,9,10,11],color:6989882},groundnut:{name:"Groundnut",seed:"seed_groundnut",seedPerAcre:60,days:110,yieldKg:900,nNeed:.5,months:[5,6,10,11,0],color:8172354},cotton:{name:"Cotton",seed:"seed_cotton",seedPerAcre:2,days:165,yieldKg:850,nNeed:1,months:[5,6],color:10275941},tomato:{name:"Tomato",seed:"seed_tomato",seedPerAcre:60,days:100,yieldKg:1e4,nNeed:1.1,months:[0,1,5,6,7,8,9,10,11],color:5606191}},Ml={palm:{name:"Oil palm borewell",cap:220,yieldLpm:[150,135,115,95,80,110,175,200,210,200,185,165]},mos:{name:"Mosambi borewell",cap:130,yieldLpm:[95,85,72,60,50,70,110,125,125,120,110,100]}},$t={loanRate:.07,leaseRentPerAcre:15e3,wage:550,transportPerKg:.8,commission:.06,hamali:.25,farmGate:.15,tillService:1800,pumpRepair:6500},qM={trailer:{name:"Tipping trailer (3 t)",price:85e3,rent:0,speed:8,fuel:.07,desc:"Haul produce to the village \u2013 no transport charge."},cultivator:{name:"9-tyne cultivator",price:42e3,rent:700,speed:3.2,fuel:.14,desc:"Breaks and ploughs the soil. Fast primary tillage."},rotavator:{name:"Rotavator 6 ft",price:112e3,rent:1400,speed:2.5,fuel:.17,desc:"Fine tilth: +5% yield on rotavated ground, kills weeds."},seeddrill:{name:"Seed drill 9-row",price:68e3,rent:1e3,speed:3.2,fuel:.1,desc:"Sows in neat rows. Fill the hopper with seed at the store."},sprayer:{name:"Boom sprayer 400 L",price:48e3,rent:800,speed:4,fuel:.08,desc:"Sprays fields and orchard rows. Fill at the store."},harvester:{name:"Tractor-mounted harvester",price:265e3,rent:3200,speed:2.2,fuel:.2,desc:"Cuts and threshes ripe field crops."}},YM={hands:{name:"Hands",icon:"\u270B"},hoe:{name:"Hoe (paara)",icon:"\u26CF\uFE0F",desc:"Dig and plough patches, weed basins"},sickle:{name:"Sickle (kodavali)",icon:"\u{1F319}",desc:"Harvest field crops, cut weeds"},can:{name:"Water can 15 L",icon:"\u{1FAA3}",cap:15,desc:"Fill at a tap, cistern or canal"},pole:{name:"Palm harvesting pole",icon:"\u{1F531}",desc:"Cut ripe oil palm bunches"},bag:{name:"Fertilizer bag",icon:"\u{1F45C}",cap:25,desc:"Fill at the input store"},seedbag:{name:"Seed bag",icon:"\u{1F331}",cap:30,desc:"Fill at the input store, broadcast by hand"},sprayer:{name:"Knapsack sprayer 16 L",icon:"\u{1F4A8}",cap:16,price:3200,desc:"Fill with pesticide at the store"}},bu=3e3,Vf=120,Wf=400,Wr=n=>n==="trailer"||!!L.machines[n]||L.rentals[n]===Re(),qt=63.6,L=null,$r={notify:()=>{},money:()=>{}},ui={bonus:()=>0};function $f(n){L=n}function ut(n,e=0){L.journal.unshift({d:Re(),t:_u(L.min),text:n,level:e}),L.journal.length>200&&(L.journal.length=200),$r.notify(n,e)}function On(n,e,t){L.cash+=n,L.ledger.unshift({d:Re(),a:Math.round(n),e,desc:t}),L.ledger.length>400&&(L.ledger.length=400);let i=bi(Re()),s=i.y*12+i.m,r=L.monthly[s]||(L.monthly[s]={rev:0,cost:0});n>=0?r.rev+=n:r.cost-=n;let a=L.byEnt[e]||(L.byEnt[e]={rev:0,cost:0});n>=0?a.rev+=n:a.cost-=n,$r.money(n)}function di(n,e,t){return L.cash<n?!1:(On(-n,e,t),!0)}var vt=n=>L.inv[n]||0;function Qt(n,e){L.inv[n]=Math.max(0,vt(n)+e),L.inv[n]<1e-4&&delete L.inv[n]}function jn(n,e){return vt(n)+1e-6<e?!1:(Qt(n,-e),!0)}var El=n=>n/365,Tg=(n,e)=>Math.max(2,n.canopy*_g(0,n.years,El(e))),Eg=(n,e,t)=>n.rootL*(.5+.5*_g(0,n.years,El(e)))*(t==="black"?1.25:.8);function Xf(n){if(n<6||n>18)return .004;let e=(n+.5-12.5)/3.4;return Math.exp(-e*e)*.122}function Ag(n,e,t,i,s,r,a,o){let l=s*i*t*Xf(r),c=n<.3?n/.3:1;return n-=l*c/e,a>0&&(n+=a*Math.max(9,t*1.6)/e),n>1&&(n-=(n-1)*(o==="red"?.45:o==="black"?.06:.15),n>1.35&&(n=1.35)),n<0?0:n}var qf=(n,e,t,i)=>rr((.35*n+.15*e+.3*t+.2*i)/55),Xr=n=>n>=70?"High":n>=45?"Adequate":n>=25?"Low":"Deficient";function Sl(n,e,t){let i=Tn(.4+El(t)*.15,.4,1.6);e&&(i*=2.6);let s={kg:0,n:0,p:0,k:0,mi:0};if(n==="urea")s.kg=.3*i,s.n=28;else if(n==="dap")s.kg=.25*i,s.p=28,s.n=7;else if(n==="mop")s.kg=.25*i*(e?1.4:1),s.k=30;else if(n==="micro")s.kg=.05*i,s.mi=35;else return null;return s.label=s.kg<1?`${Math.round(s.kg*1e3)} g`:`${s.kg.toFixed(1)} kg`,s}function xu(n,e){let t=n.moisture>.25?1:.6;n.n=Math.min(100,n.n+e.n*t),n.p=Math.min(100,n.p+e.p*t),n.k=Math.min(100,n.k+e.k*t),n.mi=Math.min(100,n.mi+e.mi*t)}function Yf(n){let{m:e,d:t}=bi(n),i=L.drought>0,s=Gf[e],r=_e.chance(yg[e]/s*(i?.2:1)),a=r?Tn(_e.exp(WM[e]/yg[e]),.5,160):0,o=r?_e.range(.6,1):Tn(_e.range(0,.5)+(e>=5&&e<=8?.35:0),0,1),l=_e.gauss(0,1.4)+(i?1.5:0),c=zf[e]+l-o*3-(r?2:0),h=VM[e]+l*.6,u=e>=3&&e<=8&&(a>45||r&&_e.chance(.12)),d=u?_e.range(40,75):_e.range(4,14),f=!1;(e===3||e===4)&&!r&&_e.chance(i?.35:.12)&&(f=!0,c=_e.range(44,46.5),o=.05);let p=u?"Thunderstorm":a>30?"Heavy rain":r?"Rain":f?"Heatwave":o>.65?"Overcast":o>.3?"Partly cloudy":"Clear";return{day:n,rain:a,cloud:o,tMax:c,tMin:h,wind:d,storm:u,heatwave:f,cond:p,hum:Tn($M[e]+(r?15:0),10,100)}}function Mu(){let n=L.weather,e=Xt();return Math.max(.8,XM[e]*(1+(n.tMax-zf[e])*.035)*(1-n.cloud*.35)*(1+(n.wind-8)*.01))}function Su(n){let e=L.weather.rain;return e<=0?0:e>40?e/24:n>=14&&n<20?e/6:0}function wu(n){let e=L.rng.s,t=[];for(let i=1;i<=n;i++)t.push(Yf(Re()+i));return L.rng.s=e,t}function jf(){let n=L.weather,e=Dn(),t=(Math.cos((e-15)/24*Math.PI*2)+1)/2;return vu(n.tMin,n.tMax,t)}var Tu=["Resting","Flowering","Fruit set","Developing","Mature","Post-harvest"],[vl,yl,_l,Ha,sr,Bf]=[0,1,2,3,4,5],Rg=20,Cg=30,wl=220,Pg=40,jM=200,Eu=n=>Math.floor(800*rr((El(n)-2.5)/3.5)),Tl=n=>240/(1+Math.exp(-(n-110)/30));function Ig(n){return n<=59?"Ambe":n>=151&&n<=212?"Mrig":n>=257&&n<=304?"Hasta":null}var Kf=n=>Eg(cs,n.age,"red"),KM=n=>n>1.02?.8:n>=.5?1:n/.5,Bi=n=>n.fruits>0&&n.stage>=_l&&n.stage<=sr,or=n=>n.fruits>0&&(n.stage===sr||n.stage===Ha&&n.dsf>=jM);function Au(n){switch(n.stage){case vl:return n.rest>=21?"Rested \u2013 ready to flower":n.rest>0?`Resting (bahar stress ${n.rest} d)`:"Vegetative";case sr:return n.sd>Pg?"Over-mature \u2013 harvest now!":"Mature \u2013 ready to harvest";default:return Tu[n.stage]}}function Va(n){if(Bi(n)){let e=n.fw;return n.dsf<wl&&(e+=(Tl(wl)-Tl(n.dsf))*.8),n.fruits*e/1e3}return Eu(n.age)*.6*(n.health/100)*.21}function ZM(n,e,t){for(let i of L.mos)i.moisture=Ag(i.moisture,Kf(i),Tg(cs,i.age),cs.kc,e,n,t,"red")}function Ru(n,e){n.moisture=Math.min(1.3,n.moisture+e/Kf(n)),n.wToday+=e}function JM(){let n=L.weather,e=Re(),{doy:t,y:i}=bi(e),s=za(Xt()),r=Ig(t),a=0;for(let c of L.mos)a+=c.psylla;a/=Math.max(1,L.mos.length);let o=0,l=0;for(let c of L.mos){c.age++,c.sd++,c.stage>=yl&&c.stage<=sr&&c.dsf++;let h=KM(c.moisture),u=qf(c.n,c.p,c.k,c.mi),d=Bi(c)||c.stage===yl;if(c.stage===vl||c.stage===Bf){if(c.moisture<.3)c.rest++;else if(c.moisture>.55){let _=c.rest>=21&&r!=null;_&&(c.stage=yl,c.sd=0,c.dsf=0,c.bahar=`${r} ${i}`,c.fi=Tn((c.rest-5)/25,.35,1)*(.5+.5*c.health/100)*(.6+.4*u),c.q=1,o++),c.rest=_?0:Math.max(0,c.rest-5),c.stage===Bf&&c.rest===0&&(c.stage=vl)}}switch(c.stage){case yl:if(n.tMax>38&&(c.fi*=.985),c.fi*=.99+.01*h,c.sd>=Rg){let _=.35+.4*c.health/100+.15*rr(c.mi/60)-(1-h)*.25;c.fruits=Math.floor(Eu(c.age)*c.fi*Tn(_,.1,.95)),c.fw=2,c.stage=_l,c.sd=0}break;case _l:case Ha:{let _=h*Math.sqrt(u)*Math.pow(c.health/100,.3);c.fw+=(Tl(c.dsf)-Tl(c.dsf-1))*(.4+.6*_);let A=(c.stage===_l?.003:5e-4)+.015*(1-h)+c.gum*2e-4;n.storm&&(A+=.03);let E=c.fruits*A,v=Math.floor(E);_e.chance(E-v)&&v++,c.fruits=Math.max(0,c.fruits-v),c.stage===_l&&c.sd>=Cg&&(c.stage=Ha,c.sd=0),c.stage===Ha&&c.dsf>=wl&&(c.stage=sr,c.sd=0,l++),c.fruits===0&&(c.stage=vl,c.sd=0);break}case sr:c.sd>Pg&&(c.fruits=Math.max(0,c.fruits-Math.max(1,Math.floor(c.fruits*.025))),c.q=Math.max(.2,c.q-.012),c.fruits===0&&(c.stage=vl,c.sd=0)),n.storm&&(c.fruits=Math.max(0,c.fruits-Math.floor(c.fruits*.05)));break}Bi(c)&&(c.q-=c.psylla*4e-5+c.canker*8e-5,n.heatwave&&(c.q-=.006),c.q=Tn(c.q,.15,1));let f=d?1.3:.8,p=1+c.weeds/150;c.n=Math.max(0,c.n-cs.n*f*p),c.p=Math.max(0,c.p-cs.p*f),c.k=Math.max(0,c.k-cs.k*f*(c.stage===Ha?1.4:1)),c.mi=Math.max(0,c.mi-cs.mi);let b=s==="Monsoon"?1.1:s==="Post-monsoon"?.6:s==="Winter"?.25:.15;c.weeds=Math.min(100,c.weeds+b*(c.moisture>.4?1.2:.6));let m=e<c.prot;if(c.psylla>0)c.psylla=Math.min(100,c.psylla+(m?-3:c.psylla*.05+.4));else if(!m){let _=.0015+(c.stage===yl?.012:0)+(s==="Monsoon"?.004:0)+a/4e3;_e.chance(_)&&(c.psylla=_e.range(3,10))}c.psylla<0&&(c.psylla=0),c.moisture>1.02?c.wet++:c.wet=0,c.wet>2?c.gum=Math.min(100,c.gum+1.5*cs.wlog):c.gum>8&&!m&&(c.gum=Math.min(100,c.gum+.25)),n.rain>2&&!m&&_e.chance(s==="Monsoon"?.006:.002)&&(c.canker=Math.max(c.canker,_e.range(4,12))),c.canker>0&&(c.canker=Math.min(100,c.canker+(m?-2:n.rain>0?.6:.12))),c.canker<0&&(c.canker=0),m&&c.gum>0&&(c.gum=Math.max(0,c.gum-1.5));let g=!d,M=100*(.55+.45*(g?Math.max(h,.75):h))*(.6+.4*u)*(1-c.psylla/250)*(1-(c.gum+c.canker)/200)*(1-c.weeds/600);if(c.health=bg(c.health,M,M>c.health?1.2:2),c.moisture<.12){c.dry++;let _=(g?.25:1.5)*(1-cs.drought)*(c.dry>30?3:1);n.heatwave&&(_*=2),c.health-=_}else c.dry=0;c.health=Tn(c.health,5,100),c.wToday=0}o&&ut(`${o} mosambi trees burst into flower (bahar induced). Spray against psylla during the new flush.`,1),l&&ut(`${l} mosambi trees have mature fruit. Harvest within 40 days.`,1)}function Cu(n){if(!or(n))return null;let e=n.fw*(n.stage===sr?1:.93),t=n.fruits*e/1e3,i=Math.min(1,rr((e-160)/80)*rr((n.q-.55)/.4)+ui.bonus("gradeA")),s=Tn((175-e)/70+(1-n.q)*.35,0,1-i),r=1-i-s;Qt("mosambi_a",t*i),Qt("mosambi_b",t*r),Qt("mosambi_c",t*s),n.yearKg+=t,L.stats.mosKg+=t;let a={fruits:n.fruits,kg:t,a:t*i,b:t*r,c:t*s};return n.fruits=0,n.fw=0,n.stage=Bf,n.sd=0,n.rest=0,n.dsf=0,a}var QM=150,eS=7,tS=20,nS=14,Zf=n=>Eg(Ds,n.age,"black"),Jf=n=>Tn(3+(El(n)-2.5)*3.8,2.5,24),iS=n=>n>1.1?.9:n>=.55?1:n/.55,Pu=n=>n.nbw*(.6+.4*n.health/100);function sS(n,e,t){for(let i of L.palms)i.moisture=Ag(i.moisture,Zf(i),Tg(Ds,i.age),Ds.kc,e,n,t,"black")}function Iu(n,e){n.moisture=Math.min(1.3,n.moisture+e/Zf(n)),n.wToday+=e}function rS(){let n=L.weather,e=Re(),t=za(Xt()),i=bi(e).doy===0,s=0,r=0;for(let a of L.palms){a.age++;let o=iS(a.moisture),l=qf(a.n,a.p,a.k,a.mi);if(a.s90+=(1-o-a.s90)/90,--a.toInf<=0){a.toInf=nS+_e.int(-2,3);let d=.5*(1-.5*a.s90)*(.7+.3*a.health/100);_e.chance(d)&&a.bunches.push(0)}for(let d=a.bunches.length-1;d>=0;d--){if(a.bunches[d]++,a.bunches[d]<60&&o<.4&&_e.chance(.012)){a.bunches.splice(d,1),a.lost++;continue}a.bunches[d]>=QM&&(a.bunches.splice(d,1),a.ripe.push(0),r++)}for(let d=a.ripe.length-1;d>=0;d--)a.ripe[d]++,a.ripe[d]>tS&&(a.ripe.splice(d,1),a.lost++,s++);a.nbw=vu(a.nbw,Jf(a.age)*(.75+.25*l),.02),a.n=Math.max(0,a.n-Ds.n*(1+a.weeds/150)),a.p=Math.max(0,a.p-Ds.p),a.k=Math.max(0,a.k-Ds.k),a.mi=Math.max(0,a.mi-Ds.mi);let c=t==="Monsoon"?1.2:t==="Post-monsoon"?.7:.3;a.weeds=Math.min(100,a.weeds+c*(a.moisture>.4?1.2:.6));let h=e<a.prot;a.beetle>0?a.beetle=Math.min(100,a.beetle+(h?-3:.5)):!h&&_e.chance(t==="Monsoon"?.002:8e-4)&&(a.beetle=_e.range(4,12)),a.beetle<0&&(a.beetle=0),n.rain>5&&!h&&_e.chance(.0012)&&(a.budRot=Math.max(a.budRot,_e.range(5,12))),a.budRot>0&&(a.budRot=Math.max(0,Math.min(100,a.budRot+(h?-2.5:n.rain>0?.7:.15)))),n.storm&&_e.chance(.12)&&(a.health-=_e.range(2,6));let u=100*(.5+.5*o)*(.6+.4*l)*(1-a.beetle/220)*(1-a.budRot/140)*(1-a.weeds/500);a.health=bg(a.health,u,u>a.health?1:1.8),a.moisture<.15?(a.dry++,a.health-=.8*(1-Ds.drought)*(a.dry>20?2.5:1)*(n.heatwave?2:1)):a.dry=0,a.health=Tn(a.health,5,100),a.wToday=0,i&&(a.yearKg=0)}s?ut(`${s} oil palm bunches rotted on the palm. Harvest every 10 days to avoid losses.`,3):r>25&&ut(`${r} oil palm bunches ripened today. Time for a harvest round.`,1)}function Lu(n){if(!n.ripe.length)return null;let e=Pu(n),t=0,i=0;for(let a of n.ripe)a<=eS?t+=e:i+=e*.9;let s=1+ui.bonus("ffbKg");t*=s,i*=s;let r=n.ripe.length;return n.ripe=[],Qt("ffb",t),Qt("ffb_low",i),n.yearKg+=t+i,L.stats.ffbKg+=t+i,{bunches:r,kg:t+i}}function aS(n,e,t){let i=Sl(t,e,n.age);return i?jn(t,i.kg)?(xu(n,i),`Applied ${i.label} ${Kn[t].name}.`):`Not enough ${Kn[t].name} in store (need ${i.label}). Buy at the fertilizer shop.`:"Not a fertilizer."}function Qf(n,e){let t=L.carry.fert;if(!t.id||t.kg<=0)return"The fertilizer bag is empty \u2013 fill it at the input store.";let i=Sl(t.id,e,n.age);return t.kg+1e-6<i.kg?`Not enough ${Kn[t.id].name} in the bag (need ${i.label}).`:(t.kg-=i.kg,xu(n,i),`Applied ${i.label} ${Kn[t.id].name} around the basin. Bag: ${t.kg.toFixed(1)} kg left.`)}function ep(n,e){let t=L.carry.spray;return!t.chem||t.L<2?"The knapsack sprayer is empty \u2013 fill it at the input store.":(t.L-=2,e?t.chem==="insecticide"?n.beetle*=.1:n.budRot*=.3:t.chem==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Re()+25),`Sprayed ${Kn[t.chem].name}. Protected for 25 days. Tank ${t.L.toFixed(0)} L left.`)}function tp(n,e,t){e?t==="insecticide"?n.beetle*=.1:n.budRot*=.3:t==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Re()+25)}function oS(n,e,t){return jn(t,e?t==="insecticide"?.02:.04:t==="insecticide"?.015:.03)?(e?t==="insecticide"?n.beetle*=.1:n.budRot*=.3:t==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Re()+25),`Sprayed ${Kn[t].name}. Protected for 25 days.`):`No ${Kn[t].name} in store.`}var kf=120;function lS(n){return n.stage!=="Growing"&&n.stage!=="Ready"?.25:vu(.45,1.15,Math.min(1,n.growth*1.8))*(n.growth>.85?.8:1)}function Lg(n){let e=n.crop==="paddy"?.85:.5;return n.moisture>1.05&&n.crop!=="paddy"?.75:n.moisture>=e?1:n.moisture/e}var yu=n=>n.reduce((e,t)=>e+(t?1:0),0),Ns=n=>yu(n.soil.map(e=>e>0))/64,qr=n=>yu(n.sown)/64,Dg=n=>{let e=yu(n.sown);return e?yu(n.sown.map((t,i)=>t&&n.cut[i]))/e:1},Du=n=>n.seedPerAcre*1/64;function cS(n,e,t){for(let i of L.plots){let s=e*lS(i)*Xf(n),r=i.moisture<.3?i.moisture/.3:1;i.moisture-=s*r/kf,i.moisture+=t/kf,i.moisture>1&&(i.moisture-=(i.moisture-1)*.12),i.moisture=Tn(i.moisture,0,1.3)}}function Ng(n,e){n.moisture=Math.min(1.3,n.moisture+e/(qt*qt)/kf)}function np(n){n.soil.fill(0),n.sown.fill(!1),n.cut.fill(!1)}function hS(){let n=za(Xt()),e=L.weather;for(let t of L.plots){let i=n==="Monsoon"?1.4:n==="Summer"?.2:.7;if(t.weeds=Math.min(100,t.weeds+i*(t.moisture>.35?1.2:.5)),t.stage==="Fallow"||t.stage==="Harvested")continue;if(t.stage==="Tilled"){t.weeds>60&&(t.stage="Fallow",np(t),t.owner!=="nbr"&&ut(`${t.name}: weeds took over the ploughed ground. Till again before sowing.`,2));continue}let s=Vr[t.crop];if(!s)continue;let r=Lg(t),a=rr(t.n/(45*s.nNeed));if(t.n=Math.max(0,t.n-.35*s.nNeed*(t.stage==="Growing"?1:.2)),t.owner==="nbr"){t.stage==="Growing"&&(t.growth=Math.min(1,t.growth+1/s.days),t.growth>=1&&(t.stage="Ready",t.ready=0));continue}if(t.pest>0?t.pest=Math.min(100,t.pest+.8):_e.chance(n==="Monsoon"?.02:.008)&&(t.pest=_e.range(4,10)),t.stage==="Growing"){t.growth=Math.min(1,t.growth+1/s.days);let o=((1-r)*.9+(1-a)*.55+t.weeds/100*.45+t.pest/100*.6)/s.days;e.storm&&t.growth>.6&&(o+=.02),t.yp=Math.max(.05,t.yp-o),t.health=Tn(100*r*(.5+.5*a)*(1-t.weeds/250)*(1-t.pest/200),0,100),t.growth>=1&&(t.stage="Ready",t.ready=0,ut(`${t.name}: ${s.name} is ready for harvest.`,1))}else t.stage==="Ready"&&(t.ready++,t.ready>20&&(t.yp=Math.max(.05,t.yp-.012)))}}function Al(n,e,t){return n.stage==="Growing"||n.stage==="Ready"?"crop":n.soil[e]>=t?"done":(n.soil[e]=t,n.weeds=Math.max(0,n.weeds*.955-.2),(n.stage==="Fallow"||n.stage==="Harvested")&&(n.stage="Tilled",n.crop="",n.sown.fill(!1),n.cut.fill(!1)),null)}function Nu(n,e,t){let i=Vr[t];return i?n.soil[e]<1?"Plough this patch first.":n.sown[e]?"Already sown.":n.stage==="Growing"&&(n.crop!==t||n.growth>.12)?`This plot already has ${Vr[n.crop].name}.`:n.stage==="Ready"?"Crop is ready \u2013 harvest first.":i.months.includes(Xt())?null:`${i.name} can't be sown in ${ar[Xt()]} (sow in ${i.months.map(s=>ar[s]).join(", ")}).`:"Choose a crop."}function Fu(n,e,t){n.stage!=="Growing"&&Object.assign(n,{stage:"Growing",crop:t,sown_d:Re(),growth:0,yp:1,health:100,pest:0,ready:0,weeds:Math.min(n.weeds,15)}),n.sown[e]=!0,n.cut[e]=!1}function Rl(n,e){if(n.stage!=="Ready"||!n.sown[e]||n.cut[e])return-1;let t=Vr[n.crop];n.cut[e]=!0;let i=t.yieldKg*n.acres*n.yp*(n.soil[e]>=2?1.05:1)*(n.owner==="nbr"?1:1+ui.bonus("fieldYield"))/64;return n.owner!=="nbr"&&(Qt(n.crop,i),L.stats.cropKg+=i),Dg(n)>=1&&(n.owner!=="nbr"&&ut(`${n.name}: harvest complete.`,1),n.stage="Harvested",np(n),n.growth=0),n.owner==="nbr"?0:i}function ip(n){n.weeds=Math.max(0,n.weeds*.955-.15)}function sp(n,e){n.n=Math.min(100,n.n+e/45*40)}function Uu(n){n.pest=Math.max(0,n.pest*.965-.05)}function lr(n){let e=L.pumps[n],t=Math.floor(Dn());return e.broken||!L.power&&!(L.upgrades.solar&&t>=9&&t<16)?!1:e.on?!0:e.auto&&(e.t0<=e.t1?t>=e.t0&&t<e.t1:t>=e.t0||t<e.t1)}var Cl=n=>Math.min(Ml[n].cap*((L.bwMult||{})[n]||1),Ml[n].yieldLpm[Xt()]*((L.bwMult||{})[n]||1)),Ou=Ml;function uS(){for(let n of["palm","mos"]){let e=L.pumps[n];if(!lr(n)){e.dead=0;continue}let t=Cl(n)*60*.9;if(e.today+=t,e.hours+=1,n==="palm"){let i=L.palms.filter(r=>e.valves[r.zone]);if(!i.length){e.dead++,e.dead===1&&ut(`${Ml.palm.name} is running with every valve closed \u2013 the motor is overheating!`,3),e.dead>=3&&(e.broken=!0,e.on=!1,ut("The oil palm pump motor burnt out. Repair it at the pump house (\u20B96,500).",3));continue}let s=t/i.length;for(let r of i)Iu(r,s)}else{if(!e.valves[0]){e.dead++,e.dead===1&&ut(`${Ml.mos.name} is running with the valve closed \u2013 the motor is overheating!`,3),e.dead>=3&&(e.broken=!0,e.on=!1,ut("The mosambi pump motor burnt out. Repair it at the pump house (\u20B96,500).",3));continue}let i=t/L.mos.length;for(let s of L.mos)Ru(s,i)}e.dead=0}if(hs()){let n=L.plots.filter(e=>e.gate);if(n.length){let e=36e3/n.length;for(let t of n)Ng(t,e)}}}function hs(){let n=Xt();return n>=6&&n<=10||n<=2?Re()%2===0:!1}function Pl(){let n=Xt();return n>=6&&n<=10||n<=2}function Fs(n){return L.prices[n]||Kn[n].sell}function dS(n,e){return n.startsWith("mosambi")?[1.05,1.1,1.2,1.3,1.35,1.15,.95,.85,.8,.85,.9,1][e]:n==="tomato"?[.7,.6,.8,1.2,1.6,1.5,1.4,1.1,.9,.8,.7,.7][e]:1}function Fg(){let n=Xt();for(let e in Kn){let t=Kn[e];t.sell&&(L.pmul[e]=Tn((L.pmul[e]||1)*(1+_e.gauss(0,t.vol))*.97+.03,.6,1.6),L.prices[e]=+(t.sell*dS(e,n)*L.pmul[e]).toFixed(2))}if(!L.ffbNotice||L.ffbNotice.m!==n){let e=L.ffbNotice?L.ffbNotice.t:19500,t=Math.round(Tn(e*(1+_e.gauss(0,.035)),16500,22500)/10)*10,i=+_e.range(18.6,19.6).toFixed(1);L.ffbNotice={m:n,t,oer:i},ut(`Oil palm price for ${ar[n]} notified: \u20B9${un(t)} per tonne of FFB (OER ${i}%). Over-ripe and under-ripe bunches are paid less.`,1)}L.prices.ffb=+(L.ffbNotice.t/1e3).toFixed(2),L.prices.ffb_low=+(L.ffbNotice.t*.8/1e3).toFixed(2)}function rp(n=Xt()){return n>=5&&n<=9?"Vanakalam":n>=10||n<=2?"Yasangi":"Endakalam"}var Ug=["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Arudra","Punarvasu","Pushyami","Ashlesha","Makha","Pubba","Uttara","Hasta","Chitta","Swati","Vishakha","Anuradha","Jyeshta","Moola","Purvashada","Uttarashada","Shravana","Dhanishta","Shatabhisha","Purvabhadra","Uttarabhadra","Revati"];function ap(n=Re()){let e=bi(n).doy;return Ug[Math.floor(((e-104)%365+365)%365/(365.25/27))%27]}var Wa=()=>Object.values(L.cargo).reduce((n,e)=>n+e,0),Bu=()=>Object.keys(Kn).filter(n=>Kn[n].sell);function op(){let n=bu-Wa(),e=0;for(let t of Bu()){let i=Math.min(n,vt(t));i<=0||(Qt(t,-i),L.cargo[t]=(L.cargo[t]||0)+i,n-=i,e+=i)}return e}function lp(){let n=0;for(let[e,t]of Object.entries(L.cargo))Qt(e,t),n+=t;return L.cargo={},n}function cp(n){let e=L.cargo[n]||0;return e<=0?null:(Qt(n,e),delete L.cargo[n],Ll(n,e,!0))}function Il(n,e,t){let i=Fs(n)*e*(1+ui.bonus("price")),s=n.startsWith("mosambi"),r=s&&t?i*$t.commission*(1-ui.bonus("commCut")):0,a=t?0:e*$t.transportPerKg,o=t?0:i*$t.farmGate,l=t&&n!=="milk"&&!n.startsWith("ffb")?e*$t.hamali:0;return{gross:i,comm:r,transport:a,gate:o,hamali:l,net:i-r-a-o-l}}function Ll(n,e,t){if(e=Math.min(e,vt(n)),e<=0)return null;let i=Il(n,e,t);Qt(n,-e);let s=n.startsWith("mosambi")?"Mosambi":n.startsWith("ffb")?"Oil palm":n==="milk"?"Dairy":"Leased land";return On(i.net,s,`Sold ${e.toFixed(0)} kg ${Kn[n].name}${t?"":" (farm-gate trader)"}`),L.stats.revenue+=i.net,i}function hp(n,e){let t=Kn[n],i=t.buy*t.pack*e,s=t.cat==="Household"?"Household":(t.cat==="Fuel","General");return di(i,s,`Bought ${e} \xD7 ${t.pack} ${t.unit} ${t.name}`)?(Qt(n,t.pack*e),`Bought ${e*t.pack} ${t.unit} ${t.name}.`):`Not enough cash (need \u20B9${un(i)}).`}function un(n){let e=n<0;n=Math.round(Math.abs(n));let t=String(n);if(t.length<=3)return(e?"-":"")+t;let i=t.slice(-3),s=t.slice(0,-3);return s=s.replace(/\B(?=(\d{2})+(?!\d))/g,","),(e?"-":"")+s+","+i}var Oi={ffb:{name:"Harvest oil palm FFB",perWorker:70},mos_harvest:{name:"Harvest mosambi",perWorker:8},weed_mos:{name:"Weed mosambi basins",perWorker:35},weed_palm:{name:"Weed oil palm circles",perWorker:30},fert_mos:{name:"Fertilize mosambi (urea+MOP)",perWorker:60},fert_palm:{name:"Fertilize oil palm (urea+MOP)",perWorker:50},spray_mos:{name:"Spray mosambi (insecticide)",perWorker:60}};function ku(n,e,t){L.contracts.push({job:n,workers:e,days:t,done:0}),ut(`Hired ${e} workers for ${t} day(s): ${Oi[n].name}. They come at 8 AM.`,0)}function fS(){if(!L.contracts.length)return;let n=[];for(let e of L.contracts){let t=e.workers*$t.wage,i=0;e.ramulu&&L.ramAdvance>0&&(i=Math.min(t,L.ramAdvance),L.ramAdvance-=i),t-i>0&&On(-(t-i),e.job.includes("mos")?"Mosambi":"Oil palm",`Wages: ${e.ramulu?"Ramulu":e.workers+" \xD7"} ${Oi[e.job].name}`),i&&ut(`\u20B9${un(i)} of Ramulu's wage went towards his advance (\u20B9${un(L.ramAdvance)} left).`,0);let s=Math.round(e.workers*Oi[e.job].perWorker*(e.ramulu&&L.ramLoyal?1.25:1)),r=0,a=0,o="";if(e.job==="ffb"){for(let l of L.palms){if(s<=0)break;if(l.ripe.length){let c=Lu(l);a+=c.kg,r++,s--}}o=`${r} palms harvested, ${a.toFixed(0)} kg FFB to the store`}else if(e.job==="mos_harvest"){for(let l of L.mos){if(s<=0)break;if(or(l)){let c=Cu(l);a+=c.kg,r++,s--}}o=`${r} trees picked, ${a.toFixed(0)} kg fruit graded`}else if(e.job==="weed_mos"||e.job==="weed_palm"){let l=(e.job==="weed_mos"?L.mos:L.palms).slice().sort((c,h)=>h.weeds-c.weeds);for(let c of l){if(s<=0||c.weeds<5)break;c.weeds=0,r++,s--}o=`${r} basins weeded`}else if(e.job==="fert_mos"||e.job==="fert_palm"){let l=e.job==="fert_palm",c=(l?L.palms:L.mos).slice().sort((h,u)=>h.n+h.k-u.n-u.k);for(let h of c){if(s<=0)break;let u=Sl("urea",l,h.age),d=Sl("mop",l,h.age);if(vt("urea")<u.kg||vt("mop")<d.kg){o="ran out of urea/MOP \u2013 ";break}jn("urea",u.kg),jn("mop",d.kg),xu(h,u),xu(h,d),r++,s--}o+=`${r} trees fertilized`}else if(e.job==="spray_mos"){let l=L.mos.slice().sort((c,h)=>h.psylla-c.psylla);for(let c of l){if(s<=0)break;if(!jn("insecticide",.015)){o="ran out of insecticide \u2013 ";break}c.psylla*=.1,c.prot=Re()+25,r++,s--}o+=`${r} trees sprayed`}ut(`Workers (${Oi[e.job].name}): ${o}. Wages \u20B9${un(t)}.`,0),e.days--,e.done++,e.days>0&&n.push(e)}L.contracts=n}function pS(){let n=Xt();if(L.drought>0&&L.drought--,(n===2||n===3)&&_e.chance(.004)&&(L.drought=30,ut("Weather office: a dry spell is expected for the next month. Borewell yields will fall.",2)),_e.chance(.02)&&(L.powerCut=_e.int(3,9),ut(`Transformer trip \u2013 no power for about ${L.powerCut} hours. Pumps cannot run.`,2)),!L.pumps.palm.broken&&_e.chance(.002)&&(L.pumps.palm.broken=!0,ut("The oil palm borewell pump has failed. Repair it at the pump house (\u20B96,500).",3)),_e.chance(.003)){let t=_e.chance(.5)?"mosambi_a":"tomato";L.pmul[t]=(L.pmul[t]||1)*1.3,ut(`Market news: ${Kn[t].name} prices jump after short arrivals.`,1)}let e=bi(Re());if(e.d===15&&(e.m===5||e.m===11)&&(On(78e3,"General",`Rythu Bharosa ${e.m===5?"Vanakalam":"Yasangi"} support (13 acres)`),ut(`Rythu Bharosa: \u20B9${un(78e3)} investment support credited by the Telangana government.`,1)),e.d===2&&(e.m===3||e.m===7||e.m===11)&&(On(2e3,"General","PM-KISAN instalment"),ut("PM-KISAN: \u20B92,000 instalment credited to your bank account.",1)),e.d===1&&vg[e.m]&&ut(`Rythu Vedika advisory: ${vg[e.m]}`,0),mS(),xS(),e.d===1){let t=L.loan*$t.loanRate/12;if(L.loan>0&&(L.loan+=t,L.yrInt=(L.yrInt||0)+t,ut(`Bank: \u20B9${un(t)} interest added to your KCC loan (7% a year).`,0)),e.m===3){let i=L.yrInt||0,s=L.yrPaid||0;if(i>0&&s>=i){let r=i*3/7;L.loan=Math.max(0,L.loan-r),ut(`KCC Prompt Repayment Incentive: \u20B9${un(r)} interest waived \u2013 your effective rate was 4%.`,1)}else i>0&&ut("KCC: you repaid less than the year's interest, so you lost the 3% prompt repayment incentive. Repay on time next year.",2);L.yrInt=0,L.yrPaid=0}if(e.m===0||e.m===6){let i=$t.leaseRentPerAcre*6/2;On(-i,"Leased land","Half-yearly lease rent (6 acres)"),ut(`Paid \u20B9${un(i)} half-yearly rent for the leased land.`,1)}}}function mS(){let n={milk:.5,mosambi_a:.992,mosambi_b:.992,mosambi_c:.99,tomato:.96,ffb_low:.97},e=0;for(let t of[L.inv,L.cargo]){for(let[i,s]of Object.entries(n))t[i]&&(t[i]*=s);if(t.ffb>1){let i=t.ffb*.35;t.ffb-=i,t.ffb_low=(t.ffb_low||0)+i,e+=i}}e>20&&ut(`${e.toFixed(0)} kg of stored FFB went over-ripe overnight. Oil palm bunches must reach the collection centre within a day.`,2)}var vg={0:"Mosambi Ambe bahar: keep a light water stress till end of January, then irrigate to bring on flowering.",1:"Citrus psylla attack on the new flush. Spray imidacloprid or neem oil when tender leaves curl.",2:"Oil palm: summer is here. Do not let basins dry \u2013 bunch failure shows up 2 years later. Mulch with cut fronds.",3:"Heat above 40\xB0C. Irrigate at night or dawn, whitewash young trunks, give cattle water three times a day.",4:"Deep summer ploughing kills pupae of pests. Get soil tested at the Rythu Vedika before Vanakalam.",5:"Mrigashira karte: first rains. Sow cotton and maize after 60 mm of rain. Apply DAP at sowing.",6:"Citrus canker spreads with rain splash. Spray copper oxychloride on mosambi; drain standing water.",7:"Oil palm: check crowns for rhinoceros beetle holes. Top-dress urea on paddy at tillering.",8:"Hasta bahar for mosambi. Watch for fruit drop after heavy rain; apply potash.",9:"Paddy harvest season. PACS and IKP centres open for MSP procurement \u2013 keep moisture below 17%.",10:"Yasangi sowing: groundnut and maize. Give mosambi its post-monsoon NPK dose.",11:"Winter: Ganoderma butt rot in old palms shows as unopened spears. Report to the oil palm field officer."},gS=["N1","N2"];function xS(){if(L.jobs=L.jobs.filter(n=>Re()>n.due?(ut(`Job expired: ${n.title}. ${n.taken?"The farmer is disappointed.":""}`,n.taken?2:0),!1):!0),L.jobs.length<2&&_e.chance(.25)){let n=L.plots.filter(r=>r.owner==="nbr"&&!L.jobs.some(a=>a.plot===r.id));if(!n.length)return;let e=n[_e.int(0,n.length)],t=_e.chance(.45),i=["Ramulu","Yadaiah","Lakshmi","Venkatesh","Saroja","Mallesh"][_e.int(0,6)];np(e),t?(Object.assign(e,{stage:"Ready",crop:"paddy",growth:1,yp:1,ready:0,weeds:15}),e.soil.fill(1),e.sown.fill(!0)):Object.assign(e,{stage:"Fallow",crop:"",growth:0,weeds:55});let s=Math.round((t?3800:2600)*_e.range(.9,1.25)/50)*50;L.jobs.push({id:`J${L.stats.days}`,plot:e.id,type:t?"harvest":"plough",who:i,reward:s,due:Re()+_e.int(3,7),taken:!1,title:`${t?"Harvest paddy":"Plough"} ${i}'s field ${e.id}`}),ut(`Panchayat board: new job \u2013 ${L.jobs[L.jobs.length-1].title} for \u20B9${un(s)}.`,0)}}function Gu(){for(let n of L.jobs.slice()){if(!n.taken)continue;let e=L.plots.find(i=>i.id===n.plot);if(n.type==="plough"?Ns(e)>=.9:e.stage==="Harvested")return On(n.reward,"General",`Contract job: ${n.title}`),ut(`${n.who} paid you \u20B9${un(n.reward)} for "${n.title}". Thank you!`,1),L.jobs=L.jobs.filter(i=>i!==n),L.stats.jobs=(L.stats.jobs||0)+1,n.type==="plough"&&(Object.assign(e,{stage:"Growing",crop:"maize",growth:.02,yp:1}),e.sown.fill(!0)),n}return null}function up(n){L.loan+=n,On(n,"General","KCC loan drawn")}function Dl(n){return n=Math.min(n,L.loan,L.cash),n<=0?0:(L.loan-=n,L.cash-=n,L.yrPaid=(L.yrPaid||0)+n,L.ledger.unshift({d:Re(),a:-Math.round(n),e:"General",desc:"Loan repayment"}),$r.money(-n),n)}function Bn(n){for(;n>0;){let e=60-L.min%60,t=Math.min(n,e);L.min+=t,n-=t,L.min%60===0&&yS()}}function yS(){let n=Math.floor(L.min%1440/60);n===0&&vS(),L.powerCut>0?(L.powerCut--,L.power=L.powerCut===0,L.power&&ut("Power is back.",0)):L.power=!0;let e=Mu(),t=Su(n);uS(),ZM(n,e,t),sS(n,e,t),cS(n,e,t),n===17&&fS(),L.player.food=Math.max(0,L.player.food-2.2),L.player.food<1&&(L.player.energy=Math.max(0,L.player.energy-3))}function vS(){for(let n of["palm","mos"])L.pumps[n].today=0;L.weather=Yf(Re()),L.weather.storm?ut("Thunderstorm with strong winds today. Expect fruit drop and frond damage.",2):L.weather.heatwave?ut(`Heatwave: ${L.weather.tMax.toFixed(0)}\xB0C. Irrigate trees well.`,2):L.weather.rain>30&&ut(`Heavy rain expected (${L.weather.rain.toFixed(0)} mm). Close valves to avoid waterlogging.`,1),JM(),rS(),hS(),Fg(),pS(),L.stats.days++}function bl(n,e,t,i,s){return{id:n,name:e,owner:s,x:t,z:i,acres:1,stage:"Fallow",soil:new Array(64).fill(0),sown:new Array(64).fill(!1),cut:new Array(64).fill(!1),crop:"",sown_d:-1,growth:0,health:100,moisture:.35,n:45,weeds:40,pest:0,yp:1,ready:0,gate:!1}}function dp(n){if(n.v>=2)return n;for(let e of n.plots){let t=e.sown;e.soil||(e.soil=(e.tilled||new Array(64).fill(!1)).map(i=>i?2:0),e.sown=new Array(64).fill(e.stage==="Growing"||e.stage==="Ready"),e.cut=new Array(64).fill(!1),e.sown[0]&&e.soil.fill(Math.max(1,e.soil[0])),delete e.tilled),e.owner=e.owner||"me",e.sown_d=typeof t=="number"?t:e.sown_d}return n.plots.some(e=>e.id==="N1")||n.plots.push(bl("N1","Neighbour field N1",-215,-48,"nbr"),bl("N2","Neighbour field N2",-149.4,-48,"nbr")),Object.assign(n,{cargo:n.cargo||{},jobs:n.jobs||[],rentals:n.rentals||{},upgrades:n.upgrades||{}}),n.tools=n.tools||{hands:1,hoe:1,sickle:1,can:1,pole:1,bag:1,seedbag:1},n.carry=n.carry||{water:0,fert:{id:null,kg:0},seed:{crop:null,kg:0},spray:{chem:null,L:0}},n.custom=n.custom||{shirt:n.player.outfit||0,lower:0,towel:1,tractor:0,walls:0,sign:n.name},n.tractor.hopper=n.tractor.hopper||{crop:null,kg:0},n.tractor.boom=n.tractor.boom||{chem:null,L:0},n.v=2,n}function fp(n,e=Date.now()&2147483647){L={v:2,name:n,min:wg(2026,0,5)*1440+360,rng:{s:Mg(e)},cash:25e4,loan:3e5,inv:{urea:90,dap:50,mop:50,micro:5,insecticide:2,fungicide:1,diesel:40,groceries:14},prices:{},pmul:{},journal:[],ledger:[],monthly:{},byEnt:{},contracts:[],machines:{},drought:0,power:!0,powerCut:0,pumps:{palm:{on:!1,auto:!0,t0:6,t1:12,valves:[!0,!0],today:0,hours:0,dead:0,broken:!1},mos:{on:!1,auto:!0,t0:6,t1:8,valves:[!0],today:0,hours:0,dead:0,broken:!1}},player:{x:6,z:4,ry:Math.PI,energy:100,food:80,outfit:0},cargo:{},jobs:[],rentals:{},upgrades:{},tools:{hands:1,hoe:1,sickle:1,can:1,pole:1,bag:1,seedbag:1},carry:{water:0,fert:{id:null,kg:0},seed:{crop:null,kg:0},spray:{chem:null,L:0}},custom:{shirt:0,lower:0,towel:1,tractor:0,walls:0,sign:n},tractor:{x:21,z:-5,ry:0,fuel:30,hitch:null,lowered:!1,hopper:{crop:null,kg:0},boom:{chem:null,L:0}},stats:{mosKg:0,ffbKg:0,cropKg:0,revenue:0,days:0},mos:[],palms:[],plots:[]},L.weather=Yf(Re());let t=4*365;for(let i=0;i<15;i++)for(let s=0;s<20;s++){let r=t+_e.int(-40,40),a=Tn(_e.gauss(82,7),55,98),o={id:`MOS-${String.fromCharCode(65+i)}${String(s+1).padStart(2,"0")}`,x:48+s*6+_e.range(-.25,.25),z:-42+i*6+_e.range(-.25,.25),age:r,health:a,moisture:_e.range(.45,.7),n:_e.range(40,60),p:_e.range(40,60),k:_e.range(40,60),mi:_e.range(35,55),weeds:_e.range(10,35),stage:Ha,sd:0,dsf:_e.int(185,222),rest:0,fi:_e.range(.6,.95),q:_e.range(.75,.95),fruits:0,fw:0,bahar:"Mrig 2025",psylla:_e.chance(.08)?_e.range(3,12):0,canker:0,gum:0,wet:0,dry:0,prot:0,wToday:0,yearKg:0};o.fruits=Math.floor(Eu(r)*o.fi*_e.range(.55,.8)*a/100),o.fw=Tl(o.dsf)*_e.range(.85,1),o.dsf>=wl?(o.stage=sr,o.sd=o.dsf-wl):o.sd=o.dsf-Rg-Cg,L.mos.push(o)}for(let i=0;i<23;i++)for(let s=0;s<25;s++){if(i===0&&s>=20)continue;let r={id:`OP-${String(i+1).padStart(2,"0")}-${String(s+1).padStart(2,"0")}`,x:-10+s*9+(i%2?4.5:0),z:60+i*7.8,zone:s<12?0:1,age:3*365+_e.int(-30,30),health:Tn(_e.gauss(84,6),60,98),moisture:_e.range(.5,.8),n:_e.range(40,60),p:_e.range(40,60),k:_e.range(40,60),mi:_e.range(35,55),weeds:_e.range(10,40),bunches:[],ripe:[],toInf:_e.int(1,14),s90:0,nbw:0,beetle:0,budRot:0,dry:0,prot:0,lost:0,wToday:0,yearKg:0};r.nbw=Jf(r.age);let a=_e.int(3,7);for(let o=0;o<a;o++)r.bunches.push(_e.int(5,148));_e.chance(.25)&&r.ripe.push(_e.int(0,5)),L.palms.push(r)}for(let i=0;i<6;i++){let s=i%3,r=Math.floor(i/3);L.plots.push(bl(`L${i+1}`,`Leased plot L${i+1}`,-215+s*(qt+2),-200+r*(qt+2),"me"))}return L.plots.push(bl("N1","Neighbour field N1",-215,-48,"nbr"),bl("N2","Neighbour field N2",-149.4,-48,"nbr")),L.plots[6].stage="Growing",L.plots[6].crop="maize",L.plots[6].growth=.3,L.plots[6].soil.fill(1),L.plots[6].sown.fill(!0),Fg(),ut(`Welcome to ${n}! 10 acres oil palm, 3 acres mosambi and 6 acres leased canal land. KCC loan \u20B93,00,000.`,1),ut("Tip: the mosambi trees carry Mrig-bahar fruit that will mature this month. Harvest it and sell at the village fruit centre.",0),L}function cr(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Og(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let p=Og(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Og(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new yn(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let b=h.getComponent(d,p);o.setComponent(d+u,p,b)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Bg={},ii=n=>Bg[n]||(Bg[n]=new Lt({color:n}));function pp(n,e,t,i,s,r,a,o){let l=new oe(new Tt(n,e,t),typeof i=="number"?ii(i):i);return l.position.set(s,r,a),l.castShadow=!0,o.add(l),l}function hr(n,e,t,i,s,r=8){let a=new oe(new rt(n,e,t,r),ii(i));return a.castShadow=!0,s.add(a),a}var Fl=[16119285,2001125,4431943,16635957,9315498,15022389,16748288,35195],Xa=[["Dhoti",16447210],["Lungi (check)",3043248],["Trousers",4078134],["Lungi (green)",3836490]],Nl=[["None",0],["White towel",16777215],["Red towel",12986408],["Green turban",3046706],["Saffron turban",16748288]],_S=[10251077,9067066,11566422,7227952];function ur(n={}){var P,U,B,X,D;let e=new We,t=new We;e.add(t);let i=ii((P=n.skin)!=null?P:_S[0]),s=ii(n.age==="old"?11578534:1315088),r=ii(1709072),a=new Lt({color:(U=n.shirt)!=null?U:Fl[0]}),o=new Lt({color:(B=n.lower)!=null?B:Xa[0][1]}),l=new Lt({color:n.towel||16777215}),c=!!n.sari,h=(X=n.build)!=null?X:1,u=(z,V,W,se,Y,te=t)=>{let ne=new oe(z,V);return ne.position.set(W,se,Y),ne.castShadow=!0,te.add(ne),ne},d=u(new rt(.25*h,.21*h,.56,10),a,0,1.27,0);if(d.scale.z=.62,u(new yt(.25*h,10,6,0,Math.PI*2,0,Math.PI/2),a,0,1.53,0).scale.set(1,.32,.62),!c){u(new ci(.085,.025,4,10,Math.PI*1.4),a,0,1.58,.03).rotation.set(Math.PI/2,0,Math.PI*.8);for(let V=0;V<4;V++)u(new yt(.012,4,3),ii(15658734),0,1.48-V*.12,.165*h);u(new Tt(.11,.1,.012),a,-.11,1.42,.158*h)}let f=u(new rt(.06,.07,.1,8),i,0,1.6,0),p=new We;p.position.set(0,1.76,0),t.add(p),u(new yt(.135,14,12),i,0,0,0,p).scale.set(.92,1.1,1),u(new yt(.095,10,8),i,0,-.07,.03,p).scale.set(1,.9,1);for(let z of[-1,1])u(new yt(.03,6,5),i,z*.125,-.005,0,p).scale.set(.5,1,.8);u(new ti(.022,.06,5),i,0,-.02,.135,p).rotation.x=Math.PI/2.2;for(let z of[-1,1]){u(new yt(.02,6,5),ii(16052714),z*.045,.025,.118,p).scale.set(1.2,.8,.6),u(new yt(.011,5,4),r,z*.045,.025,.128,p);let V=u(new Tt(.05,.011,.012),s,z*.047,.058,.122,p);V.rotation.z=-z*.15}u(new Tt(.055,.01,.01),ii(7158570),0,-.07,.122,p),u(new yt(.142,14,10,0,Math.PI*2,0,Math.PI*(c?.62:.5)),s,0,.012,-.008,p).scale.set(.95,1.1,1.04);let g=null;if(c){let z=u(new rt(.03,.015,.55,6),s,0,-.3,-.13,p);z.rotation.x=.12;for(let V=0;V<5;V++)u(new yt(.03,6,4),ii(V%2?16777215:16757504),Math.sin(V)*.05,.03-V*.012,-.135,p);u(new yt(.011,6,4),ii(12986408),0,.068,.128,p)}else g=u(new Tt(.08,.022,.02),s,0,-.045,.128,p),n.age==="old"&&u(new yt(.06,8,6),s,0,-.1,.07,p).scale.set(1.3,.8,.7);let y=u(new ci(.13,.055,6,16),l,0,.08,0,p);y.rotation.x=Math.PI/2,y.scale.set(1,1.1,1);let M=new We;t.add(M),u(new Tt(.15,.04,.36),l,-.15,1.565,0,M),u(new Tt(.13,.32,.03),l,-.16,1.39,.16,M),u(new Tt(.13,.36,.03),l,-.16,1.37,-.16,M);let _=(z,V)=>{let W=new We;return W.position.set(z,V,0),t.add(W),W},A=[-1,1].map(z=>{let V=_(z*.1,.97);return u(new rt(.085,.065,.48,8),o,0,-.24,0,V),u(new rt(.06,.045,.44,8),n.lowerIdx===2?o:i,0,-.68,0,V).userData.shin=!0,u(new Tt(.1,.035,.24),ii(5125166),0,-.92,.05,V),u(new Tt(.08,.04,.18),i,0,-.885,.05,V),V}),E=[-1,1].map(z=>{let V=_(z*.3*h,1.5);if(u(new rt(.068,.062,.26,8),c?i:a,0,-.12,0,V),u(new rt(.048,.04,.3,8),i,0,-.4,0,V),u(new yt(.048,8,6),i,0,-.58,.01,V).scale.set(.8,1.1,.6),c)for(let W=0;W<3;W++)u(new ci(.045,.008,4,10),ii([12986408,3046706,16761095][W]),0,-.5+W*.02,0,V).rotation.x=Math.PI/2;return V}),v=u(new rt(.22,c?.3:.26,.78,12,1,!0),o,0,.6,0);if(v.material.side=Nt,c){d.material=o;let z=u(new rt(.235,.215,.2,10),ii((D=n.blouse)!=null?D:16761095),0,1.45,0);z.scale.z=.64;let V=u(new Tt(.2,.75,.03),o,.02,1.25,.16);V.rotation.z=.55;let W=u(new Tt(.22,.9,.03),o,-.12,1.15,-.16);W.rotation.z=-.2,u(new ci(.235,.02,4,20),ii(13934615),0,.22,0).rotation.x=Math.PI/2}let T=new We;T.position.set(0,-.58,.05),E[1].add(T);let N=new We;return N.position.set(0,1.25,-.2),t.add(N),e.userData={skinM:i,body:t,head:p,legs:A,arms:E,hand:T,back:N,shirtM:a,lowerM:o,towelM:l,turban:y,shoulder:M,skirt:v,sari:c,mous:g,tool:null,phase:Math.random()*6},Ul(e,n),e}function Ul(n,e){let t=n.userData;e.shirt!=null&&t.shirtM.color.set(e.shirt),e.lower!=null&&t.lowerM.color.set(e.lower);let i=e.towelIdx;if(i!=null?(t.turban.visible=i>=3,t.shoulder.visible=i===1||i===2,Nl[i][1]&&t.towelM.color.set(Nl[i][1])):e.towel!=null&&(t.turban.visible=!!e.towel&&!e.sari,e.towel&&t.towelM.color.set(e.towel),t.shoulder.visible=!!e.towel&&!e.sari&&!t.turban.visible),e.lowerIdx!=null){t.skirt.visible=e.lowerIdx!==2,t.skirt.scale.y=e.lowerIdx===0?1:.85,t.skirt.position.y=e.lowerIdx===0?.6:.66;for(let s of t.legs)s.traverse(r=>{r.userData.shin&&(r.material=e.lowerIdx===2?t.lowerM:t.skinM)})}}function bS(n){let e=new We;if(n==="hoe"){let t=hr(.025,.025,1.2,9268811,e);t.position.y=-.1,pp(.24,.03,.2,5593952,0,-.68,.08,e)}else if(n==="sickle"){hr(.025,.025,.22,7162931,e).position.y=-.05;let t=new oe(new ci(.13,.015,4,12,Math.PI*1.2),ii(11581632));t.position.set(0,-.25,.1),t.rotation.y=Math.PI/2,e.add(t)}else if(n==="can"){hr(.13,.15,.3,3046810,e,10).position.set(0,-.15,.05);let i=hr(.015,.02,.35,3046810,e,6);i.position.set(0,-.08,.28),i.rotation.x=Math.PI/3}else if(n==="pole"){let t=hr(.025,.03,4.2,13218698,e,6);t.position.y=1.6;let i=pp(.03,.28,.14,11581632,0,3.72,.06,e);i.rotation.x=.6}else if(n==="bag"||n==="seedbag"){let t=pp(.3,.38,.18,n==="bag"?15790312:13214570,0,-.2,.1,e)}else if(n==="sprayer"){let t=hr(.012,.012,.8,3355443,e,5);t.rotation.x=Math.PI/2.4,t.position.set(0,-.1,.35)}else n==="basket"&&hr(.22,.15,.2,11569232,e,10).position.set(0,-.2,.15);return e}function Mi(n,e){let t=n.userData;if(t.toolId!==e&&(t.toolId=e,t.hand.clear(),t.back.clear(),!(!e||e==="hands")&&(t.hand.add(bS(e)),e==="sprayer"))){let i=hr(.17,.17,.5,13840175,t.back,10);i.position.y=.05}}function ki(n,e,t,i=1){let s=n.userData,[r,a]=s.legs,[o,l]=s.arms;if(s.body.rotation.set(0,0,0),s.body.position.y=0,s.head&&(s.head.rotation.y=e==="idle"?Math.sin(t*.4+s.phase)*.35:0),e==="walk"||e==="run"){let u=(e==="run"?11:7)*i,d=Math.sin(t*u+s.phase)*(e==="run"?.8:.55);r.rotation.x=d,a.rotation.x=-d,o.rotation.x=-d*.8,l.rotation.x=s.toolId&&s.toolId!=="hands"?-.3:d*.8,s.body.position.y=Math.abs(Math.sin(t*u+s.phase))*.05;return}for(let u of[r,a,o,l])u.rotation.x*=.8,u.rotation.z*=.8;if(e==="idle"){l.rotation.x=s.toolId&&s.toolId!=="hands"?-.3:0;return}let c=Math.sin(t*6+s.phase),h=Math.cos(t*6+s.phase);switch(e){case"hoe":s.body.rotation.x=.35+c*.12,l.rotation.x=o.rotation.x=-1.6+c*1.2,r.rotation.x=.3,a.rotation.x=-.2;break;case"sickle":s.body.rotation.x=.85,r.rotation.x=.9,a.rotation.x=.9,s.body.position.y=-.3,l.rotation.x=-1.2,l.rotation.z=c*.8,o.rotation.x=-1.1;break;case"can":l.rotation.x=-.9,l.rotation.z=-.3+c*.1,s.body.rotation.x=.2;break;case"pole":l.rotation.x=-2.8+c*.15,o.rotation.x=-2.6+c*.15,s.body.rotation.x=-.15+h*.05;break;case"bag":case"seedbag":l.rotation.x=-.6+c*.6,l.rotation.z=-.4+h*.5,o.rotation.x=-.4;break;case"sprayer":l.rotation.x=-.9,l.rotation.z=c*.6,o.rotation.x=-.5+c*.3;break;case"pick":l.rotation.x=-2.2+c*.4,o.rotation.x=-2+h*.4;break;default:l.rotation.x=-1.2+c*.4,o.rotation.x=-1.2-c*.4,s.body.rotation.x=.4;break}}var qa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Si=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},MS=new Ur(-1,1,1,-1,0,1),mp=class extends Rt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}},SS=new mp,dr=class{constructor(e){this._mesh=new oe(SS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,MS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ya=class extends Si{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof hn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ls.clone(e.uniforms),this.material=new hn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new dr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ol=class extends Si{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Hu=class extends Si{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var zu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ae);this._width=i.width,this._height=i.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ya(qa),this.copyPass.material.blending=Rs,this.timer=new Zo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ol!==void 0&&(a instanceof Ol?i=!0:a instanceof Hu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vu=class extends Si{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ne}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var kg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ja=class n extends Si{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,a,{type:Mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new sn(r,a,{type:Mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new sn(r,a,{type:Mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=kg;this.highPassUniforms=Ls.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ae(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ls.clone(qa.uniforms),this.blendMaterial=new hn({uniforms:this.copyUniforms,vertexShader:qa.vertexShader,fragmentShader:qa.fragmentShader,premultipliedAlpha:!0,blending:el,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new _n,this._fsQuad=new dr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new hn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new hn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ja.BlurDirectionX=new ae(1,0);ja.BlurDirectionY=new ae(0,1);var Bl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Wu=class extends Si{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ls.clone(Bl.uniforms),this.material=new La({name:Bl.name,uniforms:this.uniforms,vertexShader:Bl.vertexShader,fragmentShader:Bl.fragmentShader}),this._fsQuad=new dr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===tl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===il?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===kr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===al?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var x={anchors:{},roofs:[]},Gg={},ie=(n,e)=>e?new Lt({color:n,...e}):Gg[n]||(Gg[n]=new Lt({color:n})),Gi=1;function lt(n,e=x.scene,t=!0,i=!0){return Gi&&t&&(n.castShadow=!0),Gi&&i&&(n.receiveShadow=!0),e.add(n),n}var q=(n,e,t,i,s,r,a,o)=>{let l=new oe(new Tt(n,e,t),typeof i=="number"?ie(i):i);return l.position.set(s,r,a),lt(l,o)};function Ft(n,e,t,i,s,r,a,o=10,l){let c=new oe(new rt(n,e,t,o),typeof i=="number"?ie(i):i);return c.position.set(s,r,a),lt(c,l)}function fi(n,e,t,i,s,r=.02,a){let o=new oe(new li(n,e),typeof t=="number"?ie(t):t);return o.rotation.x=-Math.PI/2,o.position.set(i,r,s),lt(o,a,!1,!0)}function Ka(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ze=Ka(1234);function dn(n,e,t,i=1,s=!1){let r=document.createElement("canvas");r.width=n,r.height=e;let a=r.getContext("2d");t(a,n,e);let o=new Nr(r);return o.colorSpace=In,o.wrapS=o.wrapT=ya,o.repeat.set(i,i),o.anisotropy=4,s&&(o.premultiplyAlpha=!1),o}function Us(n,e,t,i,s,r,a){n.fillStyle=i,n.fillRect(0,0,e,t);for(let o=0;o<r;o++){n.fillStyle=s[Math.floor(Math.random()*s.length)];let l=Math.random()*a+.5;n.globalAlpha=.25+Math.random()*.5,n.beginPath(),n.ellipse(Math.random()*e,Math.random()*t,l,l*(.4+Math.random()),Math.random()*3,0,7),n.fill()}n.globalAlpha=1}var Be={};function wS(){Be.ground=dn(512,512,(t,i,s)=>{Us(t,i,s,"#9b8a56",["#8a7a45","#a89660","#7d7a40","#b3a070","#6f7a3a","#8b6d45"],9e3,6)},140),Be.black=dn(256,256,(t,i,s)=>Us(t,i,s,"#4a4036",["#3a322a","#55493c","#5d5a3a","#433a30"],5e3,4),40),Be.red=dn(256,256,(t,i,s)=>Us(t,i,s,"#9a4f30",["#8a4026","#a85b38","#b06a45","#7a3c22","#8a7a45"],5e3,4),30),Be.road=dn(256,256,(t,i,s)=>Us(t,i,s,"#58534d",["#4a4642","#64605a","#3e3a36"],4e3,2),1),Be.murram=dn(128,128,(t,i,s)=>Us(t,i,s,"#a8764a",["#b8875a","#94643c","#c49a6c"],1500,3),1),Be.furrow=dn(128,128,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=8)t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(0,r,i,3),t.fillStyle="rgba(255,255,255,0.15)",t.fillRect(0,r+4,i,2);for(let r=0;r<700;r++)t.fillStyle=`rgba(0,0,0,${Math.random()*.2})`,t.fillRect(Math.random()*i,Math.random()*s,2,2)},1),Be.grassTile=dn(128,128,(t,i,s)=>{Us(t,i,s,"#ffffff",["#c8d8a0","#e8e0b0","#b0c890","#f0ecd0"],900,3)},1),Be.tyre=dn(64,128,(t,i,s)=>{t.fillStyle="#1e1e1e",t.fillRect(0,0,i,s),t.fillStyle="#3a3a3a";for(let r=0;r<16;r++)t.save(),t.translate(i/2,r*8+4),t.rotate(r%2?.5:-.5),t.fillRect(-26,-2,26,4),t.restore()}),Be.calendar=dn(128,180,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s),t.fillStyle="#c62828",t.fillRect(0,0,i,56),t.fillStyle="#ffeb3b",t.beginPath(),t.arc(i/2,28,18,0,7),t.fill(),t.fillStyle="#333";for(let r=0;r<5;r++)for(let a=0;a<7;a++)t.fillRect(8+a*16.5,70+r*21,11,11);t.fillStyle="#c62828",t.fillRect(8,70,11,95)}),Be.floor=dn(256,256,(t,i,s)=>{let a=i/4;for(let o=0;o<4;o++)for(let l=0;l<4;l++){let c=(o+l)%2;Us(t,0,0,c?"#b5563a":"#d9c7a4",[],0,0),t.fillStyle=c?"#b5563a":"#dccbaa",t.fillRect(o*a,l*a,a,a);for(let h=0;h<120;h++)t.fillStyle=c?"rgba(90,30,20,.18)":"rgba(120,100,70,.15)",t.fillRect(o*a+Math.random()*a,l*a+Math.random()*a,2,2)}t.strokeStyle="#7d6a55",t.lineWidth=2;for(let o=0;o<=4;o++)t.beginPath(),t.moveTo(o*a,0),t.lineTo(o*a,s),t.moveTo(0,o*a),t.lineTo(i,o*a),t.stroke()},6),Be.plaster=dn(128,128,(t,i,s)=>Us(t,i,s,"#ffffff",["#f0ece4","#e4ddd2","#faf8f2"],600,5),1),Be.tiles=dn(128,128,(t,i,s)=>{t.fillStyle="#b5482c",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=16){t.fillStyle="#8a3220",t.fillRect(0,r+13,i,3);for(let a=r/16%2?0:8;a<i;a+=16)t.fillStyle="rgba(0,0,0,.25)",t.fillRect(a,r,2,13),t.fillStyle="rgba(255,190,150,.15)",t.fillRect(a+3,r+2,9,4)}},1),Be.water=dn(128,128,(t,i,s)=>{t.fillStyle="#3c7aa0",t.fillRect(0,0,i,s);for(let r=0;r<160;r++){t.strokeStyle=`rgba(200,230,255,${.1+Math.random()*.2})`,t.beginPath();let a=Math.random()*i,o=Math.random()*s;t.moveTo(a,o),t.quadraticCurveTo(a+6,o-2,a+12,o),t.stroke()}},1),Be.leaf=dn(128,128,(t,i,s)=>Us(t,i,s,"#ffffff",["#c6dcb0","#8fb070","#a8c890","#dfe8c8","#7a9a60"],2500,4),2),Be.trunk=dn(64,128,(t,i,s)=>{t.fillStyle="#6b5a45",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=14)for(let a=r/14%2?0:8;a<i;a+=16)t.fillStyle="#4a3c2e",t.beginPath(),t.moveTo(a,r),t.lineTo(a+8,r+12),t.lineTo(a+16,r),t.fill(),t.fillStyle="#857058",t.fillRect(a+4,r+2,8,3)},1),Be.frond=dn(128,512,(t,i,s)=>{t.clearRect(0,0,i,s),t.strokeStyle="#d8e4b0",t.lineWidth=3,t.beginPath(),t.moveTo(i/2,0),t.lineTo(i/2,s),t.stroke();for(let r=10;r<s-6;r+=7)for(let a of[-1,1]){let o=(i/2-4)*(.55+.45*Math.sin(r/s*Math.PI));t.strokeStyle=`hsl(${88+Math.random()*16},${40+Math.random()*15}%,${62+Math.random()*14}%)`,t.lineWidth=3+Math.random()*1.5,t.beginPath(),t.moveTo(i/2,r),t.quadraticCurveTo(i/2+a*o*.5,r+4,i/2+a*o,r+14+Math.random()*6),t.stroke()}},1,!0),Be.grassBlade=dn(64,64,(t,i,s)=>{t.clearRect(0,0,i,s);for(let r=0;r<16;r++){let a=8+Math.random()*48;t.strokeStyle=`hsl(${55+Math.random()*35},${30+Math.random()*20}%,${55+Math.random()*25}%)`,t.lineWidth=2,t.beginPath(),t.moveTo(a,s),t.quadraticCurveTo(a+(Math.random()-.5)*10,s*.5,a+(Math.random()-.5)*22,4+Math.random()*20),t.stroke()}},1,!0),Be.rangoli=dn(256,256,(t,i,s)=>{t.clearRect(0,0,i,s),t.strokeStyle="#fff",t.fillStyle="#fff",t.lineWidth=4;let r=7,a=i/(r+1);for(let o=1;o<=r;o++)for(let l=1;l<=r;l++)t.beginPath(),t.arc(o*a,l*a,3,0,7),t.fill();for(let o=1;o<r;o++)for(let l=1;l<r;l++)(o+l)%2&&(t.beginPath(),t.ellipse((o+.5)*a,(l+.5)*a,a*.55,a*.3,Math.PI/4*(o%2*2+1),0,7),t.stroke());t.strokeStyle="#e53935",t.beginPath(),t.arc(i/2,s/2,i*.18,0,7),t.stroke(),t.strokeStyle="#fdd835",t.beginPath(),t.arc(i/2,s/2,i*.12,0,7),t.stroke(),t.strokeStyle="#43a047",t.beginPath(),t.arc(i/2,s/2,i*.42,0,7),t.stroke()},1,!0),Be.cloud=dn(128,64,(t,i,s)=>{for(let r=0;r<18;r++){let a=20+Math.random()*88,o=22+Math.random()*22,l=10+Math.random()*16,c=t.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,"rgba(255,255,255,0.9)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(0,0,i,s)}},1,!0);let n=t=>dn(64,128,(i,s,r)=>{i.clearRect(0,0,s,r),t(i,s,r)},1,!0),e=(t,i,s,r,a,o=2)=>{for(let l=0;l<r;l++){let c=6+Math.random()*52;t.strokeStyle=a(),t.lineWidth=o,t.beginPath(),t.moveTo(c,s),t.quadraticCurveTo(c,s*.4,c+(Math.random()-.5)*30,Math.random()*30),t.stroke()}};Be.paddy=n((t,i,s)=>{e(t,i,s,26,()=>`hsl(${85+Math.random()*20},55%,${55+Math.random()*20}%)`);for(let r=0;r<6;r++){t.fillStyle="#efe2a0";let a=10+Math.random()*44;t.beginPath(),t.ellipse(a,16+Math.random()*14,3,9,.4,0,7),t.fill()}}),Be.maize=n((t,i,s)=>{for(let r=0;r<3;r++){let a=14+r*18;t.strokeStyle="#b8d890",t.lineWidth=4,t.beginPath(),t.moveTo(a,s),t.lineTo(a,8),t.stroke();for(let o=30;o<s-10;o+=18)for(let l of[-1,1])t.strokeStyle="#c8e0a0",t.lineWidth=3,t.beginPath(),t.moveTo(a,o),t.quadraticCurveTo(a+l*14,o-8,a+l*22,o+10),t.stroke();t.fillStyle="#f0e6a0",t.fillRect(a-2,2,4,10)}}),Be.groundnut=n((t,i,s)=>{for(let r=0;r<90;r++){t.fillStyle=`hsl(${95+Math.random()*20},45%,${55+Math.random()*20}%)`;let a=4+Math.random()*56,o=60+Math.random()*66;t.beginPath(),t.ellipse(a,o,4,3,Math.random()*3,0,7),t.fill()}for(let r=0;r<6;r++)t.fillStyle="#ffd54f",t.beginPath(),t.arc(8+Math.random()*48,64+Math.random()*40,2.5,0,7),t.fill()}),Be.cotton=n((t,i,s)=>{t.strokeStyle="#8a7050",t.lineWidth=3,t.beginPath(),t.moveTo(32,s),t.lineTo(32,20),t.stroke();for(let r=0;r<70;r++)t.fillStyle=`hsl(${100+Math.random()*20},40%,${50+Math.random()*18}%)`,t.beginPath(),t.ellipse(8+Math.random()*48,12+Math.random()*100,5,4,Math.random()*3,0,7),t.fill();for(let r=0;r<14;r++)t.fillStyle="#fafafa",t.beginPath(),t.arc(8+Math.random()*48,14+Math.random()*90,4,0,7),t.fill()}),Be.tomato=n((t,i,s)=>{for(let r=0;r<80;r++)t.fillStyle=`hsl(${100+Math.random()*25},45%,${42+Math.random()*18}%)`,t.beginPath(),t.ellipse(6+Math.random()*52,40+Math.random()*86,5,3,Math.random()*3,0,7),t.fill();for(let r=0;r<10;r++)t.fillStyle="#e53935",t.beginPath(),t.arc(8+Math.random()*48,60+Math.random()*56,4,0,7),t.fill()})}function ds(n,e,t,i,s={}){let r=document.createElement("canvas"),a=r.getContext("2d"),o=44,l=s.te;a.font=`bold ${o}px sans-serif`;let c=a.measureText(n).width;l&&(a.font=`bold ${o*.8}px "Noto Sans Telugu", sans-serif`,c=Math.max(c,a.measureText(l).width)),r.width=Math.ceil(c)+40,r.height=l?o*2+34:o+26,a.fillStyle=s.bg||"rgba(30,22,10,0.8)",a.beginPath(),a.roundRect(0,0,r.width,r.height,14),a.fill(),a.textBaseline="middle",a.textAlign="center",a.fillStyle=s.fg||"#ffe9a8",a.font=`bold ${o}px sans-serif`,a.fillText(n,r.width/2,o/2+14),l&&(a.font=`bold ${o*.8}px "Noto Sans Telugu", sans-serif`,a.fillStyle="#ffffff",a.fillText(l,r.width/2,o*1.5+18));let h=new Nr(r);h.colorSpace=In;let u=new Ta(new Ir({map:h,depthWrite:!1,fog:!0})),d=s.scale||1;return u.scale.set(r.width/r.height*(l?2.6:1.6)*d,(l?2.6:1.6)*d,1),u.position.set(e,t,i),x.scene.add(u),u}function Yu(n,e,t,i,s=0,r=4,a="#1565c0"){let o=document.createElement("canvas");o.width=512,o.height=200;let l=o.getContext("2d");l.fillStyle=a,l.fillRect(0,0,512,200),l.strokeStyle="#fff",l.lineWidth=8,l.strokeRect(8,8,496,184),l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle",l.font="bold 58px sans-serif",l.fillText(n,256,e?70:100,480),e&&(l.font='bold 50px "Noto Sans Telugu", sans-serif',l.fillStyle="#ffeb3b",l.fillText(e,256,145,480));let c=new Nr(o);c.colorSpace=In;let h=new We,u=new oe(new Tt(r,r*.39,.08),[ie(7829367),ie(7829367),ie(7829367),ie(7829367),new Lt({map:c}),ie(5592405)]);u.position.y=2.2,lt(u,h);for(let d of[-r/2+.2,r/2-.2])Ft(.06,.06,2.2,5592405,d,1.1,-.05,6,h);return h.position.set(t,0,i),h.rotation.y=s,x.scene.add(h),{grp:h,canvas:o,tex:c,board:u}}function Hg(n,e){Gi=e;let t=new fu({canvas:n,antialias:e>0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio,e>1?2:e>0?1.5:1)),t.setSize(window.innerWidth,window.innerHeight,!1),t.outputColorSpace=In,t.toneMapping=kr,t.toneMappingExposure=1.18,Gi&&(t.shadowMap.enabled=!0,t.shadowMap.type=Or),x.renderer=t,x.quality=e;let i=x.scene=new Eo;if(i.fog=new To(13228256,70,e>0?640:380),x.camera=new qn(55,window.innerWidth/window.innerHeight,.25,1500),x.hemi=new Xo(14675967,9071168,1.1),i.add(x.hemi),x.sun=new Ko(16773590,1.8),i.add(x.sun),i.add(x.sun.target),Gi){x.sun.castShadow=!0;let r=x.sun.shadow;r.mapSize.set(2048,2048),r.radius=e>1?3:2;let a=e>1?55:40;Object.assign(r.camera,{left:-a,right:a,top:a,bottom:-a,near:10,far:400}),r.bias=-8e-4,r.normalBias=.04}wS(),PS(),TS(e),e>1&&AS();{let r=new li(2400,2e3,160,130),a=r.attributes.position,o=new Float32Array(a.count*3);for(let c=0;c<a.count;c++){let h=a.getX(c),u=a.getY(c),d=Xu(h*.012,u*.012),f=Xu(h*.05+7,u*.05-3),p=Math.min(1,Math.max(0,d*1.6-.25));o[c*3]=.86+p*.22+f*.06,o[c*3+1]=.9+p*.08-f*.04,o[c*3+2]=.8-p*.1}r.setAttribute("color",new yn(o,3));let l=new oe(r,ie(16777215,{map:Be.ground,vertexColors:!0}));l.rotation.x=-Math.PI/2,l.position.set(85,0,-20),lt(l,x.scene,!1,!0)}fi(245,190,ie(16777215,{map:Be.black}),97,145,.03),fi(132,100,ie(16777215,{map:Be.red}),105,-.5,.03);let s=ie(16777215,{map:Be.murram});return s.map=Be.murram.clone(),s.map.repeat.set(8,2),s.map.needsUpdate=!0,fi(64,15,s,2,-18.5,.04),IS(),LS(),NS(),kS(),US(),RS(),GS(),HS(),zS(),VS(e),XS(),jS(),KS(),ZS(),QS(),ew(),WS(e),ds("Oil Palm \u2013 10 acres",95,6,50,{te:"\u0C06\u0C2F\u0C3F\u0C32\u0C4D \u0C2A\u0C3E\u0C2E\u0C4D \u0C24\u0C4B\u0C1F",scale:.9}),ds("Mosambi \u2013 3 acres",105,6,-50,{te:"\u0C2C\u0C24\u0C4D\u0C24\u0C3E\u0C2F\u0C3F \u0C24\u0C4B\u0C1F",scale:.9}),ds("Leased land \u2013 6 acres",-118,6,-61,{te:"\u0C15\u0C4C\u0C32\u0C41 \u0C2D\u0C42\u0C2E\u0C3F",scale:.9}),x}function kl(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=(c,h)=>{let u=Math.sin(c*127.1+h*311.7)*43758.5453;return u-Math.floor(u)},o=s*s*(3-2*s),l=r*r*(3-2*r);return(a(t,i)*(1-o)+a(t+1,i)*o)*(1-l)+(a(t,i+1)*(1-o)+a(t+1,i+1)*o)*l}function Xu(n,e){return kl(n,e)*.55+kl(n*2.1,e*2.1)*.3+kl(n*4.3,e*4.3)*.15}function TS(n){let i=new rt(1050,1050,1,160,1,!0),s=i.attributes.position;for(let M=0;M<s.count;M++)if(s.getY(M)>0){let _=Math.atan2(s.getZ(M),s.getX(M));s.setY(M,18+Xu(_*3+10,1.7)*95+kl(_*14,3)*18)}else s.setY(M,-5);i.computeVertexNormals(),x.ridgeMat=new _n({color:9082272,fog:!1,side:bn}),x.ridge=new oe(i,x.ridgeMat),x.ridge.renderOrder=-.5,x.scene.add(x.ridge);let r=new rt(1050*.82,1050*.82,1,160,1,!0),a=r.attributes.position;for(let M=0;M<a.count;M++)if(a.getY(M)>0){let _=Math.atan2(a.getZ(M),a.getX(M));a.setY(M,6+Math.max(0,Xu(_*5-4,9.3)-.35)*120)}else a.setY(M,-5);x.ridge2Mat=new _n({color:7305842,fog:!1,side:bn}),x.ridge2=new oe(r,x.ridge2Mat),x.ridge2.renderOrder=-.4,x.scene.add(x.ridge2);let o=new Fi(1,2),l=o.attributes.position;for(let M=0;M<l.count;M++){let _=l.getX(M),A=l.getY(M),E=l.getZ(M),v=1+(kl(_*2+5,E*2+A)-.5)*.28;l.setXYZ(M,_*v,A*v*.82,E*v)}o.computeVertexNormals();let c=[],h=Ka(77),u=n>0?34:18;for(let M=0;M<u;M++){let _=h()*Math.PI*2,A=420+h()*230;c.push([85+Math.cos(_)*A,-20+Math.sin(_)*A,1.4+h()*1.6])}for(let[M,_]of[[-300,120],[-280,-280],[260,-260],[560,60],[600,-220],[-60,330],[300,330]])c.push([M,_,.8+h()*.6]);let d=c.length*9,f=new Jt(o,new Lt({color:16777215}),d),p=new ot,b=new Ne,m=new Un,g=new oi,y=0;for(let[M,_,A]of c){let E=5+Math.floor(h()*5),v=0;for(let T=0;T<E&&y<d;T++){let N=(T<3?6+h()*7:3+h()*5)*A,P=(h()-.5)*14*A,U=(h()-.5)*14*A,B=T<3?N*.55:v+N*.6;T>=3?v=B+N*.4:v=Math.max(v,N*1.1),p.compose(new C(M+(T>=3?P*.3:P),B,_+(T>=3?U*.3:U)),m.setFromEuler(g.set(h()*.5,h()*6,h()*.5)),new C(N*(.9+h()*.4),N,N*(.9+h()*.3))),f.setMatrixAt(y,p),b.setHSL(.06+h()*.04,.1+h()*.08,.5+h()*.14),f.setColorAt(y++,b)}}f.count=y,lt(f,x.scene,!0,!0),f.computeBoundingSphere()}var ES={uniforms:{tDiffuse:{value:null},warmth:{value:.04},sat:{value:1.1},contrast:{value:1.06}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float warmth, sat, contrast; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.2126,0.7152,0.0722));
      vec3 col = mix(vec3(l), c.rgb, sat); col = (col - 0.18) * contrast + 0.18; col += vec3(warmth, warmth*0.4, -warmth*0.6) * l;
      gl_FragColor = vec4(max(col, 0.0), c.a); }`};function AS(){let n=x.renderer,e=n.getDrawingBufferSize(new ae),t=new sn(e.x,e.y,{type:Mn,samples:4}),i=new zu(n,t);i.addPass(new Vu(x.scene,x.camera)),x.bloom=new ja(new ae(e.x/2,e.y/2),.22,.6,.92),i.addPass(x.bloom),x.grade=new Ya(ES),i.addPass(x.grade),i.addPass(new Wu),x.composer=i}function zg(){x.composer?x.composer.render():x.renderer.render(x.scene,x.camera)}function Vg(n,e){x.camera.aspect=n/e,x.camera.updateProjectionMatrix(),x.renderer.setSize(n,e,!1),x.composer&&(x.composer.setPixelRatio(x.renderer.getPixelRatio()),x.composer.setSize(n,e))}function RS(){x.egrets=[];let n=ie(16250350),e=ie(14721056),t=ie(3355443),i=[[-22,-22],[-18,-24],[-27,-21],[-110,-30],[-104,-36],[-160,-95],[-150,-100],[-60,-120]];for(let[r,a]of i){let o=new We,l=new oe(new yt(.16,8,6),n);l.scale.set(1,.8,1.7),l.position.y=.42,lt(l,o);let c=new oe(new rt(.035,.05,.26,5),n);c.position.set(0,.6,.18),c.rotation.x=.5,lt(c,o,!1);let h=new oe(new yt(.06,6,5),n);h.position.set(0,.72,.26),lt(h,o,!1);let u=new oe(new ti(.018,.14,4),e);u.rotation.x=Math.PI/2,u.position.set(0,.71,.36),o.add(u);for(let d of[-.05,.05]){let f=new oe(new rt(.01,.01,.32,3),t);f.position.set(d,.16,0),o.add(f)}o.position.set(r,0,a),o.rotation.y=Ze()*6,o.userData={hx:r,hz:a,t:Ze()*10,head:h,neck:c},x.scene.add(o),x.egrets.push(o)}x.butterflies=[];let s=new li(.12,.09);s.translate(.06,0,0);for(let r=0;r<10;r++){let a=[16757504,16777215,5227511,16740419,16773494][r%5],o=new _n({color:a,side:Nt}),l=new We,c=new oe(s,o),h=new oe(s,o);h.rotation.y=Math.PI,l.add(c,h);let u=r<5?[4+Ze()*10,6+Ze()*6]:[70+Ze()*40,-60+Ze()*30];l.userData={home:u,ph:Ze()*10,l:c,r:h},x.scene.add(l),x.butterflies.push(l)}}function CS(n,e){for(let t of x.egrets){let i=t.userData;i.t+=n;let s=Math.floor(i.t/3)%3;s===0&&(t.rotation.y+=Math.sin(i.t*.7)*n*.6,t.position.x+=Math.sin(t.rotation.y)*n*.35,t.position.z+=Math.cos(t.rotation.y)*n*.35,t.position.y=Math.abs(Math.sin(i.t*9))*.02);let r=t.position.x-i.hx,a=t.position.z-i.hz;r*r+a*a>30&&(t.rotation.y=Math.atan2(-r,-a)),i.neck.rotation.x=s===1?1.4+Math.sin(i.t*6)*.3:.5,i.head.position.set(0,s===1?.5:.72,s===1?.34:.26)}for(let t of x.butterflies){let i=t.userData,s=e*.6+i.ph;t.position.set(i.home[0]+Math.sin(s)*3+Math.sin(s*2.3)*1.2,.8+Math.sin(s*1.7)*.5,i.home[1]+Math.cos(s*.8)*3),t.rotation.y=-s;let r=Math.sin(e*22+i.ph)*1.1;i.l.rotation.z=r,i.r.rotation.z=-r}}function PS(){let n=new yt(1300,24,12);x.skyMat=new hn({side:bn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ne(5214160)},hor:{value:new Ne(13624046)},sunDir:{value:new C(0,1,0)},sunCol:{value:new Ne(16773840)},glow:{value:1}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float glow; varying vec3 vP;
      void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55)); if (vP.y < 0.0) c = hor * 0.92;
        float d = max(dot(normalize(vP), normalize(sunDir)), 0.0); c += sunCol * (pow(d, 900.0) * 2.0 + pow(d, 12.0) * 0.35 * glow);
        gl_FragColor = vec4(c, 1.0); }`}),x.sky=new oe(n,x.skyMat),x.sky.renderOrder=-1,x.scene.add(x.sky);let e=700,t=new Rt,i=new Float32Array(e*3);for(let a=0;a<e;a++){let o=Math.random()*Math.PI*2,l=Math.random()*1.3;i[a*3]=Math.cos(o)*Math.sin(l)*1200,i[a*3+1]=Math.cos(l)*1200,i[a*3+2]=Math.sin(o)*Math.sin(l)*1200}t.setAttribute("position",new yn(i,3)),x.stars=new Dr(t,new Ks({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),x.scene.add(x.stars),x.clouds=[];let s=new Ir({map:Be.cloud,transparent:!0,depthWrite:!1,fog:!1,opacity:.85});for(let a=0;a<26;a++){let o=new Ta(s.clone()),l=120+Ze()*160;o.scale.set(l,l*.45,1),o.position.set(-600+Ze()*1300,180+Ze()*120,-600+Ze()*1200),x.scene.add(o),x.clouds.push(o)}x.birds=new We;let r=new _n({color:2236962,side:Nt});for(let a=0;a<9;a++){let o=new oe(new Rt().setFromPoints([new C(-.6,.15,0),new C(0,0,.2),new C(.6,.15,0),new C(0,0,-.1)]).setIndex([0,1,3,1,2,3]),r);o.position.set(a%3*2.2-(a>5?1:0),Math.floor(a/3)*.6,-Math.floor(a/3)*1.6),x.birds.add(o)}x.scene.add(x.birds)}function IS(){let n=ie(16777215,{map:Be.road.clone()});n.map.repeat.set(120,1),n.map.needsUpdate=!0,fi(930,7,n,135,-64,.06);for(let i=-320;i<600;i+=12)fi(4,.25,15261896,i,-64,.07);fi(930,1.2,8219216,135,-68.1,.055),fi(930,1.2,8219216,135,-59.9,.055);let e=(i,s,r,a)=>{let o=ie(16777215,{map:Be.murram.clone()});o.map.repeat.set(Math.max(1,i/6),Math.max(1,s/6)),o.map.needsUpdate=!0,fi(i,s,o,r,a,.065)};e(5,310,-32,90),e(3,60,-14,-40),e(60,3,18,-14),e(3,52,45,-38),e(130,3,110,-48),e(3,46,172,-26),e(220,3,90,54),e(3,46,0,31),e(4,80,-118,-100),e(200,3,-118,-66);for(let i=0;i<26;i++)q(.25,9,.25,10395294,-320+i*36,4.5,-69),q(1.6,.15,.15,7829367,-320+i*36,8.6,-69);let t=[];for(let i=0;i<25;i++)for(let s of[-.7,.7])t.push(new C(-320+i*36+s,8.7,-69),new C(-320+(i+1)*36+s,8.7,-69));x.scene.add(new Io(new Rt().setFromPoints(t),new Aa({color:2236962})))}function LS(){x.canalTex=Be.water.clone(),x.canalTex.repeat.set(40,1),x.canalTex.needsUpdate=!0,x.canalWater=fi(240,5,ie(16777215,{map:x.canalTex,transparent:!0,opacity:.9}),-118,-207,.1);let n=ie(11905686);for(let t of[-1,1]){let i=q(240,.15,2.2,n,-118,.25,-207+t*3.2);i.rotation.x=t*.35}q(240,.6,1.4,10127984,-118,.3,-202.2),q(240,.6,1.4,10127984,-118,.3,-211.8),ds("Canal (warabandi)",-40,3.5,-207,{te:"\u0C15\u0C3E\u0C32\u0C41\u0C35",scale:.7});let e=[];for(let t=-236;t<0;t+=14+Ze()*10)e.push([t,-214-Ze()*4]);for(let t=-60;t<30;t+=18)e.push([-236+Ze()*3,t]);for(let t=0;t<12;t++)e.push([-300+Ze()*60,-200+Ze()*180]);DS(e)}function DS(n){let e=new rt(.22,.32,1,7);e.translate(0,.5,0);let t=[];for(let l=0;l<16;l++){let c=new Zs(1.3,9,0,Math.PI*.9);c.rotateX(-.9+l%3*.4),c.translate(0,0,.9),c.rotateY(l/16*Math.PI*2),t.push(c)}let i=cr(t),s=new Jt(e,ie(5128502),n.length),r=new Jt(i,ie(5929530,{side:Nt}),n.length),a=new ot,o=new Un;n.forEach(([l,c],h)=>{let u=11+Ze()*6;a.compose(new C(l,0,c),o,new C(1,u,1)),s.setMatrixAt(h,a),a.compose(new C(l,u,c),o.setFromEuler(new oi(0,Ze()*6,0)),new C(1.2,1.2,1.2)),r.setMatrixAt(h,a)}),lt(s),lt(r,x.scene,!0,!1),s.computeBoundingSphere(),r.computeBoundingSphere()}var qu=[15985366,16774084,14281970,16177360,14938326];function ju(n,e,t,i,s,r,a={},o){x.roofs.push({x0:n,z0:e,x1:t,z1:i,y:s});let l=.3,c=(h,u,d,f,p=[])=>{let b=[h];for(let m of p.slice().sort((g,y)=>g-y))b.push(m-1.2,m+1.2);b.push(u);for(let m=0;m<b.length;m+=2){let g=b[m],y=b[m+1],M=y-g;if(M<=.05)continue;let _=(g+y)/2;f?q(M,s,l,r,_,s/2,d):q(l,s,M,r,d,s/2,_),o&&(f?q(M+.02,.6,l+.04,o,_,.3,d):q(l+.04,.6,M+.02,o,d,.3,_))}for(let m of p)f?q(2.4,.6,l,r,m,s-.3,d):q(l,.6,2.4,r,d,s-.3,m),f&&(q(.15,s-.6,l+.08,3046706,m-1.2,(s-.6)/2,d),q(.15,s-.6,l+.08,3046706,m+1.2,(s-.6)/2,d))};c(n,t,e,!0,a.s),c(n,t,i,!0,a.n),c(e,i,n,!1,a.w),c(e,i,t,!1,a.e)}function Gl(n,e,t,i,s,r,a=0){let o=new We,l=new Lt({map:Be.tiles.clone()});l.map.repeat.set(n/2,e/2),l.map.needsUpdate=!0;let c=Math.hypot(e/2,t);for(let u of[-1,1]){let d=new oe(new Tt(n,.12,c+.3),l);d.position.set(0,t/2,u*e/4),d.rotation.x=u*Math.atan2(t,e/2),lt(d,o)}let h=new Ca([new ae(-e/2,0),new ae(e/2,0),new ae(0,t)]);for(let u of[-1,1]){let d=new oe(new Wo(h),ie(14273456,{side:Nt}));d.rotation.y=Math.PI/2,d.position.x=u*n/2,o.add(d)}return o.position.set(i,s,r),o.rotation.y=a,x.scene.add(o),o}function NS(){var r;x.wallMat=new Lt({color:qu[0],map:Be.plaster});let n=ie(10504746),e=ie(13219738);fi(24,16,ie(16777215,{map:Be.floor}),0,0,.31),q(24.8,.3,16.8,12101776,0,.15,0),ju(-12,-8,12,8,3.2,x.wallMat,{s:[0,-6],n:[0],w:[],e:[2]},n),q(.25,3.2,8,x.wallMat,-3,1.6,4),q(.25,3.2,6,x.wallMat,5,1.6,-5);for(let a of[-9,6,9]){q(1.4,1.1,.34,1784362,a,1.8,-8);for(let o=-2;o<=2;o++)q(.04,1.1,.36,3046706,a+o*.28,1.8,-8)}x.roof=new We,x.scene.add(x.roof),q(25,.35,17,14274749,0,3.35,0,x.roof),q(25.4,.9,.2,14274749,0,3.9,8.6,x.roof),q(25.4,.9,.2,14274749,0,3.9,-8.6,x.roof),q(.2,.9,17,14274749,12.6,3.9,0,x.roof),q(.2,.9,17,14274749,-12.6,3.9,0,x.roof),Ft(.8,.8,1.4,2236962,8,4.3,5,12,x.roof),Gl(26,4,1.1,0,2.9,-10,0);for(let a of[-12,-6,0,6,12])Ft(.13,.15,2.9,7162931,a,1.45,-11.8,8),q(.4,.2,.4,7162931,a,2.85,-11.8);q(26,.3,4,11050120,0,.15,-10);let t=new We;q(1.9,.08,.9,14270602,0,.5,0,t);for(let[a,o]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])q(.08,.5,.08,7162931,a,.25,o,t);t.position.set(-8,.3,-10.5),x.scene.add(t);for(let[a,o]of[[9,.45],[9.8,.35],[10.5,.4]]){let l=new oe(new yt(o,12,8),ie(10506797));l.scale.y=.85,l.position.set(a,.3+o*.8,-11),lt(l)}let i=fi(5,5,new _n({map:Be.rangoli,transparent:!0,depthWrite:!1}),0,-15.8,.07);i.receiveShadow=!1,FS(),Object.assign(x.anchors,{bed:{x:-9.5,z:5.5,name:"Bed",te:"\u0C2E\u0C02\u0C1A\u0C02"},stove:{x:9.5,z:6.5,name:"Kitchen",te:"\u0C35\u0C02\u0C1F\u0C17\u0C26\u0C3F"},wardrobe:{x:-9.5,z:1.9,name:"Wardrobe \u2013 clothes",te:"\u0C2C\u0C40\u0C30\u0C41\u0C35\u0C3E"},computer:{x:9.5,z:-2.8,name:"Farm office computer"},tap_house:{x:-10.5,z:-13,name:"Water tap (house)"}}),q(.3,1,.3,10395294,-10.5,.5,-13.5),q(.6,.1,.6,7829367,-10.5,.05,-13),q(1.2,1,1.2,14262374,0,.5,-19);let s=new oe(new Fi(.6),ie(3112242));s.position.set(0,1.4,-19),lt(s),x.farmSign=Yu(((r=L.custom)==null?void 0:r.sign)||L.name,"\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C15\u0C4D\u0C37\u0C47\u0C24\u0C4D\u0C30\u0C02",-26,-58,0,5,"#2e7d32")}function FS(){let n=new We;x.scene.add(n),x.interior=n;let e=(y,M,_,A,E,v,T)=>q(y,M,_,A,E,v,T,n),t=(y,M,_,A,E,v,T,N=10)=>Ft(y,M,_,A,E,v,T,N,n),i=y=>new _n({color:y}),s=.31;e(5.5,2.9,.2,x.wallMat,-9.25,s+1.45,0),e(1.5,2.9,.2,x.wallMat,-3.75,s+1.45,0),e(1,.5,.2,x.wallMat,-5,s+2.65,0);let r=e(1,2.3,.04,ie(16777215,{map:Be.rangoli,color:9315498}),-5,s+1.25,.05);r.scale.x=.9;for(let[y,M,_,A]of[[23.6,.05,0,-7.82],[23.6,.05,0,7.82],[.05,15.6,-11.82,0],[.05,15.6,11.82,0]])e(y,.9,M,10467237,_,s+.45,A);x.tubes=[];for(let[y,M,_]of[[1,7.75,0],[-8,7.75,0],[9,7.75,0],[8.5,-7.75,0],[-11.75,-4,1]]){let A=e(1.2,.07,.07,i(16776166),y,s+2.5,M);_&&(A.rotation.y=Math.PI/2),x.tubes.push(A)}x.houseLight=new jo(16769712,0,18,1.2),x.houseLight.position.set(1,2.7,1),x.scene.add(x.houseLight),x.fans=[];for(let[y,M]of[[1,-3.5],[1.5,4],[-7.5,4],[8.5,4.5],[8.5,-5]]){let _=new We,A=new oe(new rt(.02,.02,.35,6),ie(7951688));A.position.y=.18,_.add(A);let E=new oe(new rt(.12,.1,.1,10),ie(9268835));_.add(E);for(let v=0;v<3;v++){let T=new oe(new Tt(.55,.015,.11),ie(10586239));T.position.x=.38;let N=new We;N.rotation.y=v*Math.PI*2/3,N.add(T),_.add(N)}_.position.set(y,s+2.55,M),n.add(_),x.fans.push(_)}fi(3.2,2.2,ie(16777215,{map:Be.rangoli,color:12986408}),1.2,-4.8,s+.01,n);let a=new We;q(.9,.45,2.6,7158570,0,.32,0,a),q(.25,.6,2.6,7158570,-.35,.75,0,a);for(let y of[-1.3,1.3])q(.9,.35,.2,5910304,0,.62,y,a);for(let y of[-.85,0,.85])q(.7,.14,.8,13935475,.05,.6,y,a);a.position.set(-1.6,s,-4.8),n.add(a),e(.9,.42,1.4,8079914,1.1,s+.21,-4.8),t(.1,.07,.12,11581632,1.1,s+.48,-4.6),t(.05,.05,.14,15094016,1.2,s+.49,-5.1,6);for(let[y,M]of[[2.2,-6.6],[2.2,-3]]){let _=new We;q(.5,.05,.5,2001125,0,.45,0,_),q(.05,.5,.5,2001125,-.24,.72,0,_);for(let[A,E]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])q(.04,.45,.04,1402304,A,.22,E,_);_.position.set(y,s,M),_.rotation.y=Math.PI,n.add(_)}e(.5,.6,2.2,6111287,4.6,s+.3,-4.8),e(.08,.75,1.3,1118481,4.75,s+1.15,-4.8),x.tvScreen=e(.02,.66,1.2,i(1714746),4.7,s+1.15,-4.8),e(.2,.15,.2,2236962,4.6,s+.68,-4.1);let o=new We;q(.6,.9,1.4,7162931,0,.45,0,o),q(.5,1.1,1.2,9268811,-.05,1.45,0,o),q(.1,1,1,16769154,-.05,1.45,0,o);let l=new oe(new ti(.55,.6,4),ie(13934615));l.position.set(-.05,2.3,0),l.rotation.y=Math.PI/4,o.add(l);for(let[y,M]of[[-.3,16740419],[0,2001125],[.3,11225020]])q(.04,.4,.25,M,.25,1.5,y,o);let c=new oe(new rt(.06,.1,.25,8),ie(13934615));c.position.set(.15,1.04,-.45),o.add(c),x.deepam=new oe(new yt(.04,6,6),i(16757504)),x.deepam.scale.y=1.8,x.deepam.position.set(.15,1.22,-.45),x.deepam.visible=!1,o.add(x.deepam);for(let y=0;y<9;y++){let M=new oe(new yt(.05,6,5),ie(y%2?16752640:16771899));M.position.set(.28,2-Math.abs(y-4)*.06,-.48+y*.12),o.add(M)}let h=new oe(new ti(.06,.1,8),ie(13934615));h.position.set(.2,1,.45),o.add(h),o.position.set(-2.6,s,6.5),n.add(o),x.swing=new We;let u=new oe(new Tt(1.8,.08,.8),ie(9263659));u.position.y=-2,x.swing.add(u);for(let y of[-.8,.8])for(let M of[-.3,.3]){let _=new oe(new rt(.012,.012,2,4),ie(10395294));_.position.set(y,-1,M),x.swing.add(_)}x.swing.position.set(2.2,s+2.85,4.2),n.add(x.swing),e(.6,.85,.03,ie(16777215,{map:Be.calendar}),3.5,s+1.8,7.8);for(let[y,M]of[[-.8,7162931],[.8,7162931]])e(.7,.55,.04,M,y,s+2,-7.8),e(.6,.45,.05,13154458,y,s+2,-7.79);t(.22,.22,.04,16777215,-1.5,s+2.3,7.8,16).rotation.x=Math.PI/2;let d=new We;for(let[y,M]of[[-1.1,-1.5],[1.1,-1.5],[-1.1,1.5],[1.1,1.5]])q(.06,2.1,.06,7162931,y,1.05,M,d);let f=new oe(new Tt(2.2,1.2,3),new Lt({color:16777215,transparent:!0,opacity:.18,depthWrite:!1,side:Nt}));f.position.y=1.55,d.add(f);let p=new We;q(2.2,.5,3,8079914,0,.3,0,p),q(2.1,.2,2.9,15196914,0,.65,0,p),q(2.1,.25,.6,16777215,0,.8,1.1,p),q(2.15,.06,1.8,12720219,0,.77,-.5,p),q(2.2,1,.12,6109726,0,.75,1.5,p),p.add(d),p.position.set(-9.5,s,5.5),n.add(p),e(.5,.55,.45,7162931,-7.9,s+.28,6.7),t(.08,.12,.3,16774112,-7.9,s+.7,6.7),e(1.3,2,.6,9082009,-9.5,s+1,.45),e(.03,1.8,.02,5594979,-9.5,s+1,.76),t(.02,.02,.15,13684944,-9.38,s+1,.8,6),e(.9,.5,.5,1402304,-11.4,s+.25,3),e(.92,.05,.52,13934615,-11.4,s+.5,3),e(.5,1.6,.4,9268811,-4,s+.8,7.5),e(.45,.6,.03,13625589,-4,s+1.25,7.29);let b=e(5,.02,.02,14540253,-7.5,s+2.2,2.6);for(let[y,M]of[[-9,15022389],[-8,4431943],[-6.6,16635957]])e(.7,.9,.02,M,y,s+1.75,2.6);e(5.8,.9,.7,6052956,9.1,s+.45,7.45),e(5.8,.05,.75,2960685,9.1,s+.92,7.45);let m=new We;q(.9,.12,.5,2236962,0,0,0,m);for(let y of[-.25,.25]){let M=new oe(new ci(.1,.02,4,12),ie(8947848));M.rotation.x=Math.PI/2,M.position.set(y,.07,0),m.add(M)}m.position.set(9.5,s+1.01,7.35),n.add(m),t(.25,.25,.9,12986408,11.5,s+.45,6.6),t(.2,.17,.2,10395294,9.25,s+1.17,7.35),t(.17,.17,.14,3622735,9.75,s+1.14,7.35),e(.6,.15,.45,11583173,7.2,s+.9,7.4),e(3,.06,.4,7162931,9,s+1.7,7.65);for(let y=0;y<6;y++)t(.13,.12,.3,[11581632,13934615,11581632,10506797,11581632,16766287][y],7.8+y*.45,s+1.88,7.65);for(let y=0;y<7;y++){let M=t(.17,.17,.02,13621468,7.6+y*.4,s+2.25,7.75,14);M.rotation.x=Math.PI/2}e(.75,1.75,.7,15527921,5.6,s+.88,7.3),e(.04,.5,.04,10395294,5.9,s+1.2,6.93);for(let[y,M]of[[11.3,4.4],[11.3,5.2]]){let _=new oe(new yt(.3,12,10),ie(10506797));_.scale.y=1.1,_.position.set(y,s+.65,M),n.add(_),t(.32,.25,.3,7162931,y,s+.15,M)}t(.32,.36,.25,6381921,6.2,s+.13,4.6,14),t(.1,.1,.35,7697781,6.2,s+.4,4.6,8);for(let y=0;y<3;y++)e(.55,.32,.8,15261904,11.3,s+.16+y*.33,1.2-y*.05);e(1.6,.06,1,9263659,8.4,s+.76,3.4);for(let[y,M]of[[-.65,-.4],[.65,-.4],[-.65,.4],[.65,.4]])e(.06,.74,.06,7162931,8.4+y,s+.37,3.4+M);for(let[y,M,_]of[[7.2,3.4,Math.PI/2],[9.6,3.4,-Math.PI/2],[8.4,2.4,0],[8.4,4.4,Math.PI]]){let A=new We;q(.45,.05,.45,9263659,0,.45,0,A),q(.45,.5,.05,9263659,0,.72,-.2,A);for(let[E,v]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])q(.04,.45,.04,7162931,E,.22,v,A);A.position.set(y,s,M),A.rotation.y=_,n.add(A)}for(let y of[8,8.8])t(.16,.14,.03,13621468,y,s+.81,3.4,14);e(1.6,.06,.8,8016690,9.5,s+.78,-2.3);for(let y of[-.75,.75])e(.06,.78,.75,7162931,9.5+y,s+.39,-2.3);e(.75,.5,.05,1119256,9.5,s+1.15,-2),x.pcScreen=e(.68,.42,.02,i(3046706),9.5,s+1.15,-2.03),e(.5,.03,.18,3355443,9.5,s+.82,-2.45);let g=new We;q(.5,.06,.5,2503224,0,.48,0,g),q(.5,.6,.06,2503224,0,.8,-.23,g),Ft(.03,.03,.45,5592405,0,.23,0,6,g),g.position.set(9.5,s,-3.2),g.rotation.y=Math.PI,n.add(g),e(.45,1.9,1.6,7162931,11.5,s+.95,-5.5);for(let y=0;y<4;y++)for(let M=0;M<6;M++)e(.3,.32,.08,[12986408,1402304,3046706,16361509][(y+M)%4],11.4,s+.3+y*.45,-6.1+M*.22);e(.5,.45,.45,3622735,6,s+.23,-7.4),e(1.2,.8,.03,ie(16777215,{map:Be.calendar}),8.5,s+1.9,-7.8),Object.assign(x.anchors,{tv:{x:2.6,z:-4.8,name:"TV \u2013 news, weather & prices",te:"\u0C1F\u0C40\u0C35\u0C40"},pooja:{x:-1.7,z:6.5,name:"Pooja room \u2013 light the deepam",te:"\u0C26\u0C47\u0C35\u0C41\u0C21\u0C3F \u0C17\u0C26\u0C3F"},swing:{x:2.2,z:3.2,name:"Uyyala (swing) \u2013 rest a while",te:"\u0C09\u0C2F\u0C4D\u0C2F\u0C3E\u0C32"},fridge:{x:5.6,z:6.4,name:"Fridge \u2013 buttermilk",te:"\u0C2B\u0C4D\u0C30\u0C3F\u0C1C\u0C4D"}})}function US(){let n=new We,e=ie(1710618);for(let h of[-.65,.65]){let u=new oe(new ci(.3,.07,6,16),e);u.rotation.y=Math.PI/2,u.position.set(0,.37,h),n.add(u)}q(.22,.25,.9,12000284,0,.7,-.05,n),q(.25,.1,.6,2236962,0,.86,-.35,n),q(.3,.22,.32,12000284,0,.82,.25,n),q(.7,.04,.04,10395294,0,1.08,.55,n),q(.05,.45,.05,10395294,0,.82,.6,n),q(.18,.14,.1,16774557,0,.92,.7,n),n.position.set(7,0,-15),n.rotation.set(0,.4,.12),x.scene.add(n);for(let h of[12,19])Ft(.05,.05,2.2,7162931,h,1.1,-20,6);q(7,.02,.02,15658734,15.5,2.05,-20);for(let[h,u,d]of[[13,1.4,14162784],[14.8,1.6,35195],[16.6,.8,16777215],[18,1,16498733]]){let f=q(u,1.2,.02,ie(d,{side:Nt}),h,1.43,-20);f.rotation.y=.05}let t=new Lt({map:Be.frond,alphaTest:.35,side:Nt,color:10275941});for(let[h,u,d]of[[-15,-24,9],[15,-26,10],[32,-21,8.5],[-37,-7,9.5]]){let f=new oe(new rt(.18,.28,d,8),ie(9272168));f.position.set(h+.4,d/2,u),f.rotation.z=-.08,lt(f);let p=[];for(let m=0;m<14;m++){let g=gp(3.6,.5-m%3*.25,1.4,.9);g.rotateY(m*2.39996),p.push(g)}let b=new oe(cr(p),t);b.position.set(h+.4-d*.08,d,u),lt(b,x.scene,!0,!1);for(let m=0;m<5;m++){let g=new oe(new yt(.22,8,6),ie(8172354));g.position.set(b.position.x+Math.cos(m*1.3)*.35,d-.3,u+Math.sin(m*1.3)*.35),lt(g)}}let i=new Lt({color:6732650,side:Nt});for(let[h,u]of[[-15,11],[-13.5,12.5],[13,11.5],[-16,9.5]]){let d=new We;Ft(.14,.18,1.8,9159498,0,.9,0,8,d);for(let f=0;f<7;f++){let p=new oe(new li(.45,1.8),i);p.geometry.translate(0,.9,0),p.position.y=1.7,p.rotation.set(.9+f%2*.3,f*.9,0,"YXZ"),d.add(p)}d.position.set(h,0,u),d.rotation.y=h,x.scene.add(d)}for(let h of[-10,-8.4,-3.5,-2,2,3.5,8.4,10]){Ft(.2,.14,.32,10506797,h,.46,-11.95,10);for(let d=0;d<4;d++){let f=new oe(new yt(.09,6,5),ie(d%2?16748288:16763432));f.position.set(h+Math.cos(d*1.6)*.1,.72,-11.95+Math.sin(d*1.6)*.1),x.scene.add(f)}let u=new oe(new Fi(.17),ie(3706428));u.position.set(h,.66,-11.95),x.scene.add(u)}for(let h=0;h<18;h++){let u=new oe(new rt(.17,.17,.04,10),ie(6113846));u.rotation.x=Math.PI/2,u.position.set(-26+h%9*.95,.7+Math.floor(h/9)*.6,-6.18),x.scene.add(u)}let s=new oe(new yt(1.1,10,6,0,Math.PI*2,0,Math.PI/2),ie(8172354));s.scale.y=.5,s.position.set(-30,0,-18),lt(s);for(let h of L.plots.filter(u=>u.owner!=="nbr").slice(0,3)){let u=new We;Ft(.05,.05,2.4,7162931,0,1.2,0,6,u),q(1.5,.05,.05,7162931,0,1.75,0,u),q(.6,.7,.25,2001125,0,1.55,0,u);let d=new oe(new yt(.22,10,8),ie(16119285));d.position.y=2.15,u.add(d);let f=new oe(new ti(.35,.25,10),ie(14267754));f.position.y=2.42,u.add(f);for(let p of[-.08,.08]){let b=new oe(new yt(.03,6,4),ie(1118481));b.position.set(p,2.2,.2),u.add(b)}u.position.set(h.x+qt-2.5,0,h.z+qt-2.5),x.scene.add(u)}x.hens=[];for(let h=0;h<6;h++){let u=new We,d=[16119285,9259556,4073251][h%3],f=new oe(new yt(.16,8,6),ie(d));f.scale.set(.8,.9,1.2),f.position.y=.22,u.add(f);let p=new We;p.position.set(0,.36,.15);let b=new oe(new yt(.07,6,5),ie(d));p.add(b);let m=new oe(new Tt(.02,.06,.08),ie(13840175));m.position.y=.07,p.add(m);let g=new oe(new ti(.025,.06,4),ie(16757504));g.rotation.x=Math.PI/2,g.position.z=.08,p.add(g),u.add(p),u.position.set(-6+Ze()*12,0,-16-Ze()*6),u.userData={head:p,goal:null,wait:Ze()*3},x.scene.add(u),x.hens.push(u)}let r=new We,a=ie(12884588),o=new oe(new Tt(.35,.3,.8),a);o.position.y=.2,r.add(o);let l=new oe(new Tt(.28,.25,.3),a);l.position.set(0,.32,.5),r.add(l);for(let h of[-.1,.1]){let u=new oe(new ti(.05,.12,4),ie(9268811));u.position.set(h,.5,.48),r.add(u)}let c=new oe(new rt(.03,.02,.35,5),a);c.position.set(0,.35,-.45),c.rotation.x=-.8,r.add(c),r.userData.tail=c,r.position.set(-3.2,.3,-10.8),r.rotation.y=.6,x.scene.add(r),x.dog=r}function OS(n,e){if(x.egrets&&CS(n,e),!!x.hens){for(let t of x.hens){let i=t.userData;if(i.wait>0){i.wait-=n,i.head.rotation.x=Math.max(0,Math.sin(e*9+t.id))*1.1;continue}i.goal||(i.goal=[-7+Math.random()*14,-14-Math.random()*9]);let s=i.goal[0]-t.position.x,r=i.goal[1]-t.position.z,a=Math.hypot(s,r);if(a<.2){i.goal=null,i.wait=1+Math.random()*4;continue}t.position.x+=s/a*n*.9,t.position.z+=r/a*n*.9,t.rotation.y=Math.atan2(s,r),i.head.rotation.x=0,t.position.y=Math.abs(Math.sin(e*14))*.03}x.dog.userData.tail.rotation.z=Math.sin(e*6)*.5}}function BS(n,e,t){if(!x.fans)return;let i=t<.35,s=i||x.inside;for(let a of x.fans)a.rotation.y+=n*(x.inside?9:4);for(let a of x.tubes)a.material.color.setHex(s?16776166:10132112);x.houseLight.intensity=x.inside?i?2.2:1.3:i?1.2:0,x.deepam.visible=L.poojaDay===Re()&&Dn()<21,x.deepam.visible&&x.deepam.scale.set(1+Math.sin(e*13)*.15,1.8+Math.sin(e*17)*.3,1),x.tvScreen.material.color.setHSL(x.tvOn?.55+Math.sin(e*2.3)*.08:.6,x.tvOn?.5:.2,x.tvOn?.35+Math.sin(e*7)*.08:.08);let r=x.swing.userData;r.a=(r.a||0)*Math.exp(-n*.15),r.push&&(r.a=.35,r.push=!1),x.swing.rotation.x=Math.sin(e*2.2)*(r.a||0)+0}function Wg(n){let{canvas:e,tex:t}=x.farmSign,i=e.getContext("2d");i.fillStyle="#2e7d32",i.fillRect(0,0,512,200),i.strokeStyle="#fff",i.lineWidth=8,i.strokeRect(8,8,496,184),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",i.font="bold 58px sans-serif",i.fillText(n,256,70,480),i.font='bold 50px "Noto Sans Telugu", sans-serif',i.fillStyle="#ffeb3b",i.fillText("\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C15\u0C4D\u0C37\u0C47\u0C24\u0C4D\u0C30\u0C02",256,145,480),t.needsUpdate=!0}function $g(n){x.wallMat.color.set(qu[n%qu.length])}var Xg=qu;function kS(){for(let s of[16,28])for(let r of[-12,2])q(.3,4.2,.3,7829367,s,2.1,r);let n=ie(9279907);q(13,.15,15,n,22,4.3,-5),x.roofs.push({x0:15.5,z0:-12.5,x1:28.5,z1:2.5,y:4.2}),q(12,.08,14,7827558,22,.08,-5),q(4,1.6,.4,6111287,26.5,.8,1.2),x.anchors.rack={x:26.5,z:-.6,name:"Implement rack",te:"\u0C2A\u0C28\u0C3F\u0C2E\u0C41\u0C1F\u0C4D\u0C32\u0C41"},Ft(.4,.4,1,1402304,17.2,.5,1,14),Ft(.4,.4,1,1402304,18.1,.5,1.1,14),x.anchors.diesel={x:17.6,z:-.2,name:"Diesel drums"},ds("Garage",22,5.6,-12,{scale:.6});let e=new Lt({color:15260864,map:Be.plaster});ju(-27,-6,-17,6,3,e,{e:[-3,3]},ie(10504746)),Gl(12.5,11,1.6,-22,3,0,Math.PI/2),ds("Input store \xB7 Produce store",-22,6,0,{te:"\u0C17\u0C4B\u0C26\u0C3E\u0C2E\u0C41",scale:.6}),x.anchors.store={x:-15.6,z:0,name:"Stores (fill bags, load trailer)",te:"\u0C17\u0C4B\u0C26\u0C3E\u0C2E\u0C41"};for(let s=0;s<6;s++)q(.9,.35,.6,15790312,-25.5+s%3*1,.18+Math.floor(s/3)*.36,-4.5);x.ffbHeap=new oe(new As(1.6,1),ie(11878430)),x.ffbHeap.scale.y=.6,x.ffbHeap.position.set(-22,.5,3),lt(x.ffbHeap),x.fruitCrates=new We;for(let s=0;s<8;s++){let r=q(.8,.45,.55,3046706,s%4*.85,.23+Math.floor(s/4)*.46,0,x.fruitCrates),a=q(.7,.1,.45,14205754,0,.25,0);r.add(a)}x.fruitCrates.position.set(-25,0,-1.8),x.scene.add(x.fruitCrates),x.grainBags=new We;for(let s=0;s<10;s++)q(.8,.35,.5,14142664,s%5*.85,.18+Math.floor(s/5)*.36,0,x.grainBags);x.grainBags.position.set(-25.5,0,1),x.scene.add(x.grainBags),Ft(1.6,1.6,2.4,2236962,-6,7,-12,16);for(let[s,r]of[[-7,-13],[-5,-13],[-7,-11],[-5,-11]])q(.25,5.8,.25,10066329,s,2.9,r);Gl(10,6,1.2,-24,3,-20,0);for(let s of[-29,-19])for(let r of[-23,-17])Ft(.12,.12,3,7162931,s,1.5,r,6);x.cattle=[];for(let[s,r]of[[-26.5,15921128],[-24,2829099],[-21.5,13218970]]){let a=new We;q(1.8,.95,.7,r,0,1.1,0,a),q(.45,.45,.42,r,1.1,1.45,0,a);for(let o of[-1,1]){let l=Ft(.03,.05,.35,14142664,1.15,1.8,o*.18,5,a);l.rotation.z=o*.4}for(let o of[-.7,.7])for(let l of[-.25,.25])q(.14,.65,.14,r,o,.32,l,a);a.position.set(s,0,-20),a.rotation.y=Math.PI/2,x.scene.add(a),x.cattle.push(a)}x.anchors.cattle={x:-24,z:-16.6,name:"Cattle shed",te:"\u0C2A\u0C36\u0C41\u0C35\u0C41\u0C32 \u0C2A\u0C3E\u0C15"};let t=new oe(new ti(2.6,4,12),ie(14267754));t.position.set(-32,2,-21),lt(t);let i=new We;q(1.4,.15,3,9268811,0,1,0,i);for(let s of[-1,1]){let r=new oe(new ci(.7,.07,6,16),ie(6111287));r.position.set(s*.8,.75,.2),r.rotation.y=Math.PI/2,lt(r,i),q(.08,.08,2.4,7162931,s*.6,.95,-2.3,i)}i.position.set(-31,0,-14),i.rotation.y=.5,x.scene.add(i);for(let s=0;s<6;s++){let r=new oe(new As(1,1),ie(10393228)),a=1+Ze()*2.4;r.scale.set(a,a*.7,a*1.1),r.position.set(-40+Ze()*10,a*.35,-30+Ze()*20),r.rotation.y=Ze()*3,lt(r)}}function GS(){x.pumpLamps={},x.cisterns={},x.streams={};let n=(e,t,i,s)=>{let r=new Lt({color:13139802,map:Be.plaster});ju(t-2.5,i-2,t+2.5,i+2,2.8,r,{s:[t]}),q(5.6,.2,4.6,8227474,t,2.9,i),q(1,1.2,.25,3622735,t-1.4,1.3,i-2.25),q(.3,.1,.1,15658734,t-1.4,1.1,i-2.42);let a=new oe(new yt(.1,10,8),new _n({color:3355443}));a.position.set(t-1.6,1.7,i-2.42),x.scene.add(a),x.pumpLamps[e]=a,q(.5,.4,.35,4545124,t+1.2,1.5,i-2.25),Ft(.15,.15,1.2,6253426,t+3,.6,i-1.2,10),q(1.6,.12,.12,6253426,t+3.6,1.2,i-1.2);let o=new oe(new rt(1.4,1.4,1,16,1,!0),ie(10395294,{side:Nt}));o.position.set(t+4.5,.5,i),lt(o);let l=new oe(new Zs(1.35,16),ie(5214144));l.rotation.x=-Math.PI/2,l.position.set(t+4.5,.1,i),x.scene.add(l),x.cisterns[e]=l;let c=new oe(new rt(.1,.16,1.1,8,1,!0),new _n({color:12575999,transparent:!0,opacity:.7}));c.position.set(t+4.4,.65,i-1.1),c.visible=!1,x.scene.add(c),x.streams[e]=c,q(.6,1.1,.6,1402304,t+6.5,.55,i),ds(s,t,4.6,i,{te:"\u0C2E\u0C4B\u0C1F\u0C3E\u0C30\u0C4D \u0C30\u0C42\u0C2E\u0C4D",scale:.6}),x.anchors[`pump_${e}`]={x:t-1.4,z:i-3.2,name:s+" \u2013 starter"},x.anchors[`cistern_${e}`]={x:t+4.5,z:i-2.2,name:"Cistern (fill water can)"}};n("palm",190,60,"Oil palm pump house"),n("mos",172,-6,"Mosambi pump house"),q(1.2,1.6,1,6323595,160,3.2,-60),q(.3,4,.3,9276813,159.4,2,-60),q(.3,4,.3,9276813,160.6,2,-60)}function HS(){let n=[];for(let i=0;i<15;i++)n.push([105,-42+i*6+.6,118]);for(let i=0;i<23;i++)n.push([i===0?75:100,60+i*7.8+.9,i===0?180:226]);let e=new Jt(new rt(.03,.03,1,4).rotateZ(Math.PI/2),ie(1710618),n.length);n.forEach(([i,s,r],a)=>e.setMatrixAt(a,new ot().compose(new C(i,.06,s),new Un,new C(r,1,1)))),x.scene.add(e),e.computeBoundingSphere(),q(.12,.12,92,3622735,45,.08,3),q(.12,.12,180,3622735,-13,.08,148),q(.12,.12,180,3622735,97,.08,148),q(130,.12,.12,3622735,110,.08,-48),q(.12,.12,108,3622735,172,.08,-2),q(.12,.12,4,3622735,190,.08,56),q(204,.12,.12,3622735,88,.08,56);let t=(i,s,r,a)=>{Ft(.08,.08,.6,3622735,s,.3,r,8);let o=new oe(new ci(.22,.04,6,14),new Lt({color:13840175}));o.position.set(s,.65,r),o.rotation.x=Math.PI/2,lt(o),x.valveWheels=x.valveWheels||{},x.valveWheels[i]=o,x.anchors[i]={x:s,z:r-.9,name:a}};t("valve_palm0",-13,56,"Valve \u2013 oil palm west zone"),t("valve_palm1",97,56,"Valve \u2013 oil palm east zone"),t("valve_mos",45,-46,"Valve \u2013 mosambi drip main")}function us(n,e,t,i,s,r,a,o,l,c="flat"){let h=new Lt({color:a,map:Be.plaster});ju(t-s/2,i-r/2,t+s/2,i+r/2,4,h,l>0?{s:[t]}:{n:[t]},ie(9255460)),c==="tile"?Gl(s+.8,r+.8,1.8,t,4,i,0):(q(s+.6,.3,r+.6,12432548,t,4.1,i),q(s+.6,.6,.15,12432548,t,4.5,i+(l>0?-r/2-.25:r/2+.25)));let u=q(s*.7,.08,1.6,l>0?2001125:15022389,t,3.2,i+(l>0?-r/2-.8:r/2+.8));u.rotation.x=l>0?.2:-.2,Yu(n,e,t,i+(l>0?-r/2-2.4:r/2+2.4),l>0?0:Math.PI,Math.min(s,6.5),["#1565c0","#2e7d32","#6a1b9a","#c62828","#ef6c00"][Math.floor(Math.abs(t))%5]),x.anchors[o]={x:t,z:i+(l>0?-r/2-1.3:r/2+1.3),name:n,te:e}}function zS(){us("Fruit Centre","\u0C2A\u0C02\u0C21\u0C4D\u0C32 \u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C46\u0C1F\u0C4D",345,-50,12,10,16045453,"fruit",1),us("Oil Palm Centre","\u0C06\u0C2F\u0C3F\u0C32\u0C4D \u0C2A\u0C3E\u0C2E\u0C4D \u0C15\u0C47\u0C02\u0C26\u0C4D\u0C30\u0C02",368,-50,12,10,13166281,"opc",1),us("Market Yard","\u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C46\u0C1F\u0C4D \u0C2F\u0C3E\u0C30\u0C4D\u0C21\u0C4D",392,-50,14,10,16769202,"yard",1,"tile"),us("Fertilizer & Seeds","\u0C0E\u0C30\u0C41\u0C35\u0C41\u0C32 \u0C26\u0C41\u0C15\u0C3E\u0C23\u0C02",414,-50,10,9,11789820,"fert",1),us("Rythu Vedika","\u0C30\u0C48\u0C24\u0C41 \u0C35\u0C47\u0C26\u0C3F\u0C15",436,-50,12,9,16774557,"vedika",1,"tile"),us("Tractor Showroom","\u0C1F\u0C4D\u0C30\u0C3E\u0C15\u0C4D\u0C1F\u0C30\u0C4D \u0C37\u0C4B\u0C30\u0C42\u0C2E\u0C4D",345,-79,14,10,16764370,"dealer",-1),us("Grameen Bank","\u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C40\u0C23 \u0C2C\u0C4D\u0C2F\u0C3E\u0C02\u0C15\u0C41",368,-79,11,9,13747433,"bank",-1),us("Labour Adda","\u0C15\u0C42\u0C32\u0C40 \u0C05\u0C21\u0C4D\u0C21\u0C3E",390,-79,10,8,14142664,"labour",-1,"tile"),us("Petrol Bunk","\u0C2A\u0C46\u0C1F\u0C4D\u0C30\u0C4B\u0C32\u0C4D \u0C2C\u0C02\u0C15\u0C4D",412,-79,10,8,16774557,"fuel",-1),us("Kirana Store","\u0C15\u0C3F\u0C30\u0C3E\u0C23\u0C3E",432,-79,9,8,12968357,"kirana",-1,"tile");let n=ie(12168600),e=ie(9405553);for(let o of[-1,1])q(1.3,8,1.3,n,324,4,-64+o*5.2),q(1.7,.5,1.7,e,324,.25,-64+o*5.2),q(1.6,.4,1.6,e,324,7.2,-64+o*5.2);q(1.4,.8,12.6,n,324,8.4,-64),q(1.6,.35,13.2,e,324,8.95,-64);for(let o of[-1,1]){let l=new oe(new yt(.5,8,6),n);l.scale.set(1,.7,1.4),l.position.set(324,9.6,-64+o*4),lt(l);let c=Ft(.12,.15,.8,n,324,10.1,-64+o*4.6,6);c.rotation.x=o*.4}let t=new oe(new ti(.8,1.6,4),n);t.position.set(324,10,-64),lt(t),ds("Welcome \u2013 Ramapuram",324,12,-64,{te:"\u0C30\u0C3E\u0C2E\u0C3E\u0C2A\u0C41\u0C30\u0C02 \u2013 \u0C38\u0C4D\u0C35\u0C3E\u0C17\u0C24\u0C02",scale:.8}),q(7,3.4,7,16117730,462,1.7,-46),q(7.4,.4,7.4,14172949,462,3.6,-46);for(let o=0;o<5;o++)q(5-o*.9,.9,5-o*.9,o%2?15771200:16171626,462,4.2+o*.9,-46);let i=new oe(new yt(.4,10,8),ie(16761095));i.position.set(462,8.9,-46),lt(i),Ft(.06,.06,9,12434877,457.5,4.5,-50.5,6);let s=new oe(new li(1.6,1),ie(16740096,{side:Nt}));s.position.set(458.3,8.4,-50.5),x.scene.add(s),x.flag=s;for(let[o,l]of[[458,-52],[466,-52]]){let c=new We;[15277667,16771899,10233776,16750592,5025616].forEach((h,u)=>{let d=new oe(new rt(.6-u*.11,.7-u*.11,.25,14),ie(h));d.position.y=.15+u*.25,lt(d,c)}),c.position.set(o,0,l),x.scene.add(c)}ds("Temple",462,11,-46,{te:"\u0C26\u0C47\u0C35\u0C3E\u0C32\u0C2F\u0C02",scale:.6}),q(4,2.6,3,16764092,450,1.3,-78),q(4.6,.15,4,15022389,450,2.8,-77.6);for(let o of[-1,1])q(2,.45,.5,7162931,450+o*1.4,.25,-75.5);Yu("Chai","\u0C1F\u0C40 \u0C15\u0C4A\u0C1F\u0C4D\u0C1F\u0C41",450,-76,Math.PI,2.4,"#e65100"),x.anchors.chai={x:450,z:-75,name:"Tea stall",te:"\u0C1F\u0C40 \u0C15\u0C4A\u0C1F\u0C4D\u0C1F\u0C41"};let r=new oe(new Fi(7,1),ie(4090668,{map:Be.leaf}));r.scale.y=.6,r.position.set(478,8,-54),lt(r),Ft(.8,1.2,6,6111287,478,3,-54,10),Ft(4,4,.6,12432548,478,.3,-54,16),Ft(5,5,4,14737632,500,18,-95,16),q(10.2,.6,10.2,2001125,500,16,-95);for(let[o,l]of[[-3,-3],[3,-3],[-3,3],[3,3]])q(.5,16,.5,12434877,500+o,8,-95+l);ds("Mission Bhagiratha",500,22,-95,{te:"\u0C2E\u0C3F\u0C37\u0C28\u0C4D \u0C2D\u0C17\u0C40\u0C30\u0C25",scale:.7});let a=[16301008,11722715,16775620,14794471,16764092,14478792];for(let o=0;o<18;o++){let l=444+o%6*12,c=o<6?-28:o<12?-100:-118,h=new Lt({color:a[o%6],map:Be.plaster});q(8,3.2,7,h,l,1.6,c),q(8.1,.6,7.1,9255460,l,.3,c),q(1.2,2.2,.2,3046706,l,1.1,c+(o<6?-3.55:3.55)),o%2?Gl(8.6,7.6,1.6,l,3.2,c,0):q(8.4,.3,7.4,10395294,l,3.3,c);let u=fi(3,3,new _n({map:Be.rangoli,transparent:!0,depthWrite:!1}),l,c+(o<6?-5.5:5.5),.07);u.receiveShadow=!1}}function VS(n){let e=new Fi(1,1),t=new rt(.3,.45,1,6),i=[];for(let u=0;u<(n>0?220:110);u++){let d=-330+Ze()*900,f=-330+Ze()*620;d>-40&&d<225&&f>-60&&f<250||d>-240&&d<5&&f<-50&&f>-215||d>-220&&d<-80&&f>-52&&f<20||d>315&&d<520&&f>-130&&f<-20||d>-40&&d<35&&f>-35&&f<15||Math.abs(f+64)<9||Math.abs(f+207)<7||i.push([d,f,3+Ze()*4])}let s=ie(16777215,{map:Be.leaf}),r=new Jt(e,s,i.length*2),a=new Jt(t,ie(6112562),i.length),o=new ot,l=new Ne,c=new Un;i.forEach(([u,d,f],p)=>{o.compose(new C(u,f*1.3,d),c,new C(f,f*.75,f)),r.setMatrixAt(p*2,o),o.compose(new C(u+f*.5,f*1.55,d-f*.3),c,new C(f*.7,f*.55,f*.7)),r.setMatrixAt(p*2+1,o),l.setHSL(.25+Ze()*.07,.42,.3+Ze()*.08),r.setColorAt(p*2,l),r.setColorAt(p*2+1,l),o.compose(new C(u,f*.5,d),c,new C(f*.45,f,f*.45)),a.setMatrixAt(p,o)}),lt(r),lt(a),r.computeBoundingSphere(),a.computeBoundingSphere();let h=new As(1,1);for(let u=0;u<22;u++){let d=new oe(h,ie(10393228)),f=2+Ze()*6;d.scale.set(f,f*.7,f),d.position.set(-300+Ze()*250,f*.4,260+Ze()*80),d.rotation.y=Ze()*3,lt(d)}for(let u=0;u<12;u++){let d=new oe(new ti(60+Ze()*60,30+Ze()*40,7),ie(8027482));d.position.set(-500+u*130,10,480+Ze()*80),x.scene.add(d)}}function WS(n){if(n===0)return;let e=n>1?9e3:5e3,t=new li(.9,.6);t.translate(0,.3,0);let i=t.clone().rotateY(Math.PI/2),s=cr([t,i]),r=new Jt(s,new Lt({map:Be.grassBlade,alphaTest:.45,side:Nt}),e),a=new ot,o=new Ne,l=new Un,c=0,h=(u,d)=>u>-14&&u<14&&d>-12&&d<10||Math.abs(d+64)<5||Math.abs(u+32)<3&&d>-64||u>-30&&u<34&&d>-26&&d<-11||u>-216&&u<-20&&d>-201&&d<-70||u>-216&&u<-84&&d>-49&&d<16;for(let u=0;u<e*3&&c<e;u++){let d=-260+Ze()*520,f=-230+Ze()*470;if(h(d,f))continue;let p=.6+Ze()*1.1;a.compose(new C(d,0,f),l.setFromEuler(new oi(0,Ze()*3,0)),new C(p,p*(.7+Ze()*.7),p)),r.setMatrixAt(c,a),o.setHSL(.14+Ze()*.1,.35+Ze()*.2,.45+Ze()*.15),r.setColorAt(c++,o)}r.count=c,x.scene.add(r),r.computeBoundingSphere()}var Yt=new ot,wi=new Un,Ti=new C,Ki=new C,kn=new Ne,Hl=new oi,qg=14;function $S(){let n=[],e=Ka(5);for(let[i,s,r,a]of[[0,0,0,1],[.55,-.15,.3,.72],[-.5,-.1,-.35,.75],[.1,.45,-.2,.68],[-.3,-.2,.55,.62]]){let o=new Fi(a,1),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=.85+e()*.3;l.setXYZ(c,l.getX(c)*h,l.getY(c)*h,l.getZ(c)*h)}o.translate(i,s,r),n.push(o)}let t=cr(n);return t.computeVertexNormals(),t}function XS(){let n=L.mos.length;x.mosCanopy=new Jt($S(),ie(16777215,{map:Be.leaf}),n);let e=cr([new rt(.08,.13,1,6).translate(0,.5,0),new rt(.04,.07,.8,5).rotateZ(.6).translate(.22,1.1,0),new rt(.04,.07,.8,5).rotateZ(-.6).translate(-.22,1.1,0)]);x.mosTrunk=new Jt(e,ie(7162931),n),x.mosBasin=new Jt(new Zs(1,14),ie(16777215),n),x.mosFruit=new Jt(new Fi(.11,1),ie(16777215),n*qg),x.mosFlower=new Jt(new Fi(.07,0),new _n({color:16777215}),n*10),lt(x.mosCanopy,x.scene,Gi>0),lt(x.mosTrunk,x.scene,Gi>1),x.scene.add(x.mosBasin,x.mosFruit,x.mosFlower),x.mosBasin.receiveShadow=!!Gi,fr(!0)}function fr(n){let e=Ka(11),t=0,i=0;L.mos.forEach((s,r)=>{let a=.8+Math.min(1.6,s.age/365/4)*.75,o=1;n&&(Yt.compose(Ti.set(s.x,0,s.z),wi.setFromEuler(Hl.set(0,r*1.7,0)),Ki.set(1,o,1)),x.mosTrunk.setMatrixAt(r,Yt),Yt.compose(Ti.set(s.x,o+a*.75,s.z),wi.setFromEuler(Hl.set(0,r*2.3,0)),Ki.set(a,a*.9,a)),x.mosCanopy.setMatrixAt(r,Yt),wi.setFromAxisAngle(Ti.set(1,0,0),-Math.PI/2),Yt.compose(Ti.set(s.x,.05,s.z),wi,Ki.set(1.4,1.4,1)),x.mosBasin.setMatrixAt(r,Yt));let l=s.health/100,c=s.moisture<.25;if(kn.setRGB(.2+(1-l)*.5+(c?.1:0),.42+l*.18-(c?.06:0),.14+(1-l)*.05),x.mosCanopy.setColorAt(r,kn),kn.setRGB(s.moisture>.55?.33:.55,s.moisture>.55?.22:.33,s.moisture>.55?.14:.2).lerp(new Ne(.35,.5,.2),Math.min(1,s.weeds/80)),x.mosBasin.setColorAt(r,kn),Bi(s)){let h=Math.min(qg,Math.ceil(s.fruits/45)),u=or(s);for(let d=0;d<h;d++){let f=e()*Math.PI*2,p=e()*1.1-.45,b=.6+Math.min(1,s.fw/220)*1;Yt.compose(Ti.set(s.x+Math.cos(f)*a*Math.cos(p)*1.05,o+a*.75+Math.sin(p)*a*.85,s.z+Math.sin(f)*a*Math.cos(p)*1.05),wi.identity(),Ki.set(b,b,b)),x.mosFruit.setMatrixAt(t,Yt),x.mosFruit.setColorAt(t,kn.set(u?14271798:7774254)),t++}}else if(s.stage===1)for(let h=0;h<10;h++){let u=e()*6.28,d=e();Yt.compose(Ti.set(s.x+Math.cos(u)*a*1.02,o+a*.6+d*a*.7,s.z+Math.sin(u)*a*1.02),wi.identity(),Ki.set(1,1,1)),x.mosFlower.setMatrixAt(i++,Yt)}}),x.mosFruit.count=t,x.mosFlower.count=i;for(let s of[x.mosCanopy,x.mosBasin,x.mosFruit])s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0);if(x.mosTrunk.instanceMatrix.needsUpdate=!0,x.mosFlower.instanceMatrix.needsUpdate=!0,n)for(let s of[x.mosCanopy,x.mosTrunk,x.mosBasin])s.computeBoundingSphere();x.mosFruit.computeBoundingSphere(),x.mosFlower.computeBoundingSphere()}function gp(n,e,t,i){let r=[],a=[],o=[],l=0,c=0;for(let u=0;u<=10;u++){let d=u/10,f=e-t*d*d,p=i*(.25+.75*Math.sin(Math.min(1,d*1.15)*Math.PI*.95));u&&(l+=Math.cos(f)*n/10,c+=Math.sin(f)*n/10);let b=p*.28;if(r.push(-p/2,c+b,l,0,c,l,p/2,c+b,l),a.push(0,d,.5,d,1,d),u){let m=(u-1)*3,g=u*3;o.push(m,g,m+1,g,g+1,m+1,m+1,g+1,m+2,g+1,g+2,m+2)}}let h=new Rt;return h.setAttribute("position",new nt(r,3)),h.setAttribute("uv",new nt(a,2)),h.setIndex(o),h.computeVertexNormals(),h}function qS(){let n=[],e=Ka(9),t=22;for(let i=0;i<t;i++){let s=i/t,r=1.25-s*1.35,a=3.4+(1-Math.abs(s-.45))*1.6,o=gp(a,r,.9+s*.6,1.5);o.rotateY(i*2.39996+e()*.2),o.translate(0,.1+(1-s)*.5,0),n.push(o)}for(let i=0;i<3;i++){let s=gp(1.6,1.45,.1,.4);s.rotateY(i*2.1),s.translate(0,.5,0),n.push(s)}return cr(n)}x.focus={value:new C};function YS(n){return n.onBeforeCompile=e=>{e.uniforms.uFocus=x.focus,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}function jS(){let n=L.palms.length,e=new rt(.42,.55,1,9);e.translate(0,.5,0);let t=ie(16777215,{map:Be.trunk.clone()});t.map.repeat.set(2,1),t.map.needsUpdate=!0,x.palmTrunk=new Jt(e,t,n),x.palmCrown=new Jt(qS(),YS(new Lt({map:Be.frond,alphaTest:.35,side:Nt})),n);let i=new As(.38,1),s=i.attributes.position;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)*1.25);x.palmBunch=new Jt(i,ie(16777215),n*4),x.palmBasin=new Jt(new Zs(2,14),ie(16777215),n),x.palmStack=new Jt(new Tt(6,.25,1.2),ie(8022586),n),lt(x.palmTrunk,x.scene,Gi>0),lt(x.palmCrown,x.scene,Gi>1,!1),lt(x.palmBunch,x.scene,!1),x.scene.add(x.palmBasin,x.palmStack),x.palmBasin.receiveShadow=!!Gi,pr(!0)}function pr(n){let e=0;L.palms.forEach((t,i)=>{let s=t.age/365,r=.5+Math.max(0,s-2)*.45,a=.75+Math.min(1.3,s/5.5),o=i*2654435761%360*Math.PI/180;n&&(Yt.compose(Ti.set(t.x,0,t.z),wi.setFromEuler(Hl.set(0,o,0)),Ki.set(1,r,1)),x.palmTrunk.setMatrixAt(i,Yt),Yt.compose(Ti.set(t.x,r,t.z),wi.setFromEuler(Hl.set((i%7-3)*.015,o,(i%5-2)*.015)),Ki.set(a,a,a)),x.palmCrown.setMatrixAt(i,Yt),wi.setFromAxisAngle(Ti.set(1,0,0),-Math.PI/2),Yt.compose(Ti.set(t.x,.05,t.z),wi,Ki.set(1,1,1)),x.palmBasin.setMatrixAt(i,Yt),Yt.compose(Ti.set(t.x+4.5,.12,t.z+3.9),wi.identity(),Ki.set(.8,1,1)),x.palmStack.setMatrixAt(i,Yt));let l=t.health/100;kn.setRGB(.32+(1-l)*.5,.52+l*.2,.24),x.palmCrown.setColorAt(i,kn),kn.setRGB(t.moisture>.55?.22:.38,t.moisture>.55?.18:.31,.14).lerp(new Ne(.35,.5,.2),Math.min(1,t.weeds/80)),x.palmBasin.setColorAt(i,kn),[...t.ripe.map(h=>h>7?2:1),...t.bunches.filter(h=>h>70).map(()=>0)].slice(0,4).forEach((h,u)=>{let d=o+u*1.6;Yt.compose(Ti.set(t.x+Math.cos(d)*.6,r+.15,t.z+Math.sin(d)*.6),wi.identity(),Ki.set(1,1,1)),x.palmBunch.setMatrixAt(e,Yt),x.palmBunch.setColorAt(e,kn.set(h===1?14698778:h===2?9054736:2825506)),e++})}),x.palmBunch.count=e;for(let t of[x.palmCrown,x.palmBasin,x.palmBunch])t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0);if(x.palmTrunk.instanceMatrix.needsUpdate=!0,x.palmStack.instanceMatrix.needsUpdate=!0,n)for(let t of[x.palmCrown,x.palmTrunk,x.palmBasin,x.palmStack])t.computeBoundingSphere();x.palmBunch.computeBoundingSphere()}var Yg=9;function KS(){x.plotTiles=[],x.plotCrops=[],x.plotFlood=[],x.plotCropKey=[];let n=qt/8,e=(()=>{let t=new li(1.6,1);t.translate(0,.5,0);let i=t.clone().rotateY(Math.PI/2),s=t.clone().rotateY(Math.PI/4);return cr([t,i,s])})();L.plots.forEach((t,i)=>{let s=new Jt(new li(n*.99,n*.99).rotateX(-Math.PI/2),ie(16777215,{map:Be.furrow}),64);s.receiveShadow=!!Gi;for(let o=0;o<64;o++){let l=o%8,c=Math.floor(o/8);Yt.makeTranslation(t.x+(l+.5)*n,.05,t.z+(c+.5)*n),s.setMatrixAt(o,Yt)}let r=new Jt(e,new Lt({map:Be.paddy,alphaTest:.4,side:Nt}),64*Yg);x.scene.add(s,r),s.computeBoundingSphere(),x.plotTiles.push(s),x.plotCrops.push(r),x.plotCropKey.push("");let a=fi(qt,qt,ie(6000565,{transparent:!0,opacity:.45}),t.x+qt/2,t.z+qt/2,.14);if(a.visible=!1,a.receiveShadow=!1,x.plotFlood.push(a),q(qt+2,.4,1,9271893,t.x+qt/2,.2,t.z-1),q(1,.4,qt+2,9271893,t.x-1,.2,t.z+qt/2),Yu(t.id,t.owner==="nbr"?"\u0C2A\u0C4A\u0C30\u0C41\u0C17\u0C41 \u0C2A\u0C4A\u0C32\u0C02":"\u0C15\u0C4C\u0C32\u0C41 \u0C2A\u0C4A\u0C32\u0C02",t.x+4,t.z-2.5,0,2.6,t.owner==="nbr"?"#6d4c41":"#2e7d32"),t.owner!=="nbr"){let o=t.x+qt/2,l=t.z+1.5;q(1.4,1,.3,5533306,o,.5,l-2.8),x.anchors[`gate_${i}`]={x:o,z:l,name:`Canal gate ${t.id}`}}}),x.tileHL=new oe(new Ia(n*.62,n*.7,4,1).rotateX(-Math.PI/2).rotateY(Math.PI/4),new _n({color:16769126,transparent:!0,opacity:.8,depthWrite:!1})),x.tileHL.visible=!1,x.scene.add(x.tileHL),Zi()}function Zi(){let n=qt/8,e=Ka(3);L.plots.forEach((t,i)=>{let s=x.plotTiles[i],r=x.plotCrops[i],a=0,o=Math.min(1,t.moisture),l=Vr[t.crop],c=t.crop||"";x.plotCropKey[i]!==c&&l&&(r.material.map=Be[t.crop]||Be.paddy,r.material.needsUpdate=!0,x.plotCropKey[i]=c);for(let h=0;h<64;h++){let u=t.soil[h],d=t.sown[h],f=t.cut[h];if(f?kn.setRGB(.72,.62,.38):u>=2?kn.setRGB(.5-o*.16,.37-o*.11,.26-o*.06):u===1?kn.setRGB(.58-o*.16,.45-o*.11,.32-o*.06):kn.setRGB(.64-o*.12,.54-o*.1,.38-o*.05).lerp(new Ne(.5,.58,.3),Math.min(1,t.weeds/110)).multiplyScalar(.94+h*7919%13/100),d&&!f&&kn.multiplyScalar(.85),kn.convertSRGBToLinear(),s.setColorAt(h,kn),d&&!f&&l&&(t.stage==="Growing"||t.stage==="Ready")){let p=h%8,b=Math.floor(h/8),m=t.crop==="maize"?2.4:t.crop==="cotton"?1.4:t.crop==="paddy"?1:.6,g=.08+t.growth*m,y=new Ne(1,1,1);t.stage==="Ready"&&(t.crop==="paddy"||t.crop==="maize")?y.setRGB(1.25,1.05,.55):t.growth>.8&&t.crop==="paddy"&&y.setRGB(1.15,1.08,.7),y.lerp(new Ne(.9,.8,.5),(1-t.health/100)*.6);for(let M=0;M<Yg;M++){let _=(M%3+.5)/3,A=(Math.floor(M/3)+.5)/3,E=(e()-.5)*.25;Yt.compose(Ti.set(t.x+(p+_+E*.3)*n,.05,t.z+(b+A)*n),wi.setFromEuler(Hl.set(0,e()*3,0)),Ki.set(n/3*1.05,g,n/3*1.05)),r.setMatrixAt(a,Yt),r.setColorAt(a++,y)}}}r.count=a,s.instanceColor.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),x.plotFlood[i].visible=t.moisture>1||t.gate&&hs()&&t.owner!=="nbr"})}function Ku(n,e){if(!n){x.tileHL.visible=!1;return}let t=qt/8;x.tileHL.visible=!0,x.tileHL.position.set(n.x+(e%8+.5)*t,.2,n.z+(Math.floor(e/8)+.5)*t)}var zl=[12986408,1402304,3046706,15690752,4342338];function $u(n){let e=new We,t=ie(4545124),i=ie(15690752),s=ie(1402304);if(n==="cultivator"){q(2.2,.15,.4,t,0,.6,0,e);for(let r=0;r<9;r++){let a=q(.06,.6,.12,2503224,-1+r*.25,.3,r%2?.2:-.1,e);a.rotation.x=-.4}}else if(n==="rotavator")q(2.2,.6,.8,i,0,.5,0,e),q(.4,.5,.4,t,0,.95,.2,e);else if(n==="seeddrill"){q(2.4,.7,.7,s,0,1,0,e);for(let r=0;r<9;r++)q(.05,.7,.05,2503224,-1.1+r*.27,.35,.1,e);Ft(.3,.3,2.4,3622735,0,.3,-.35,10,e).rotation.z=Math.PI/2}else if(n==="sprayer"){Ft(.6,.6,1.2,16635957,0,1.1,0,14,e),q(6,.08,.08,t,0,1,-.6,e);for(let r=0;r<12;r++)q(.04,.2,.04,2503224,-2.8+r*.5,.88,-.6,e)}else if(n==="harvester"){q(2.8,.8,1.2,3046706,0,.6,0,e);let r=Ft(.35,.35,2.6,16635957,0,1,-.4,8,e);r.rotation.z=Math.PI/2,e.userData.reel=r,q(.4,1.6,.4,3046706,.9,1.6,.4,e)}else if(n==="trailer"){q(2,.8,3.2,s,0,1,0,e),q(.1,.1,1.5,2236962,0,.65,2.1,e);let r=Ft(.45,.45,2.3,2236962,0,.45,.2,12,e);r.rotation.z=Math.PI/2;let a=new oe(new As(.9,0),ie(11878430));a.scale.set(1,.5,1.4),a.position.y=1.45,a.visible=!1,e.add(a),e.userData.cargo=a}return e}function ZS(){let n=new We;x.tractorMat=new Lt({color:zl[0]});let e=x.tractorMat,t=ie(2236962);q(1.3,.95,2.4,e,0,1.15,.5,n),q(1.36,.25,.3,10395294,0,1,1.72,n),q(1.5,.25,1.2,e,0,1.6,-.9,n);for(let h of[-1,1]){let u=q(.55,.1,1.4,e,h*.95,1.65,-.95,n);u.rotation.z=h*.2}q(.9,.9,.12,ie(10076896,{transparent:!0,opacity:.45}),0,2.25,-.3,n),q(1.6,.1,1.6,e,0,2.8,-.9,n);for(let h of[-.7,.7])for(let u of[-.2,-1.6])q(.07,1.2,.07,t,h,2.2,u,n);q(.6,.55,.6,ie(4073251),0,1.95,-1.15,n),Ft(.04,.05,1.3,3355443,.45,2.1,1.2,6,n),n.userData.steer=[];let i=(h,u,d,f)=>{let p=f>0,b=p?new We:n;p&&(b.position.set(d,h,f),n.add(b),n.userData.steer.push(b));let m=new oe(new rt(h,h,u,16),ie(16777215,{map:Be.tyre}));m.rotation.z=Math.PI/2,p||m.position.set(d,h,f),lt(m,b);let g=new oe(new rt(h*.5,h*.5,u+.02,10),ie(16635957));return g.rotation.z=Math.PI/2,g.position.copy(m.position),lt(g,b),m};n.userData.wheels=[i(.85,.5,-.95,-1),i(.85,.5,.95,-1),i(.45,.3,-.72,1.4),i(.45,.3,.72,1.4)];let s=ur({shirt:16119285});s.position.set(0,1.1,-1.1),s.userData.legs.forEach(h=>h.rotation.x=-1.4),s.visible=!1,n.add(s),n.userData.driver=s,n.userData.impl={};for(let h of["cultivator","rotavator","seeddrill","sprayer","trailer"]){let u=$u(h);u.position.set(0,0,h==="trailer"?-4.2:-2.5),u.visible=!1,n.add(u),n.userData.impl[h]=u}let r=$u("harvester");r.position.set(0,0,2.6),r.visible=!1,n.add(r),n.userData.impl.harvester=r,x.tractor=n,x.scene.add(n),x.parked={};let a=30;for(let h of["cultivator","rotavator","seeddrill","sprayer","harvester"]){let u=$u(h);u.position.set(a,0,-1),u.rotation.y=Math.PI/2,u.visible=!1,x.scene.add(u),x.parked[h]=u,a+=3.2}let o=$u("trailer");o.position.set(24,0,6),o.rotation.y=Math.PI/2,x.scene.add(o),x.parked.trailer=o;let l=60,c=new Rt;c.setAttribute("position",new yn(new Float32Array(l*3),3)),x.dust=new Dr(c,new Ks({color:10914404,size:.5,transparent:!0,opacity:.55,depthWrite:!1})),x.dust.userData={life:new Float32Array(l),i:0},x.scene.add(x.dust)}function jg(n,e){let t=x.dust,i=t.geometry.attributes.position.array,s=t.userData,r=s.i++%s.life.length;i[r*3]=n+(Math.random()-.5)*2,i[r*3+1]=.3,i[r*3+2]=e+(Math.random()-.5)*2,s.life[r]=1}function JS(n){let e=x.dust,t=e.geometry.attributes.position.array,i=e.userData;for(let s=0;s<i.life.length;s++){if(i.life[s]<=0){t[s*3+1]=-50;continue}i.life[s]-=n*.7,t[s*3+1]+=n*1.2}e.geometry.attributes.position.needsUpdate=!0}function QS(){x.player=ur({}),x.scene.add(x.player),x.ring=new oe(new Ia(1.1,1.35,24).rotateX(-Math.PI/2),new _n({color:16769126,transparent:!0,opacity:.85})),x.ring.visible=!1,x.scene.add(x.ring)}function ew(){let e=new Rt,t=new Float32Array(2500*3);for(let i=0;i<2500;i++)t[i*3]=(Math.random()-.5)*80,t[i*3+1]=Math.random()*40,t[i*3+2]=(Math.random()-.5)*80;e.setAttribute("position",new yn(t,3)),x.rain=new Dr(e,new Ks({color:11191517,size:.12,transparent:!0,opacity:.7})),x.rain.visible=!1,x.scene.add(x.rain)}var Os=n=>new Ne(n),Bs={dayTop:Os(4162508),dayHor:Os(13623530),duskTop:Os(3689082),duskHor:Os(15900774),nightTop:Os(396056),nightHor:Os(1713728),rainTop:Os(6122102),rainHor:Os(10134700),ridge:Os(5200453)};function xp(n,e,t,i){let{doy:s}=bi(Re()),r=Hf(s),a=Dn(),o=Math.min(1,Math.max(0,(a-r.rise+.5)/1.2))*Math.min(1,Math.max(0,(r.set+.5-a)/1.2)),l=(a-r.rise)/(r.set-r.rise)*Math.PI,c=Math.cos(l),h=Math.sin(l);x.sun.position.set(e.x+c*120,Math.max(10,h*160),e.z-50),x.sun.target.position.set(e.x,0,e.z);let u=L.weather.cloud,d=Math.max(0,1-Math.abs(a-r.set)/1,1-Math.abs(a-r.rise)/1);x.sun.intensity=(.3+1.9*o)*(1-u*.5),x.sun.color.setRGB(1,.92-d*.25,.82-d*.4),x.hemi.intensity=.5+.8*o;let f=Bs.nightTop.clone().lerp(Bs.dayTop,o).lerp(Bs.duskTop,d*.6*o).lerp(Bs.rainTop,u*.7*o),p=Bs.nightHor.clone().lerp(Bs.dayHor,o).lerp(Bs.duskHor,d*.8*Math.max(o,.3)).lerp(Bs.rainHor,u*.6*o);x.skyMat.uniforms.top.value.copy(f),x.skyMat.uniforms.hor.value.copy(p),x.skyMat.uniforms.sunDir.value.set(c,h,-.3),x.skyMat.uniforms.glow.value=1-u*.7,x.scene.fog.color.copy(p),x.ridge&&(x.ridgeMat.color.copy(p).lerp(f,.25).multiplyScalar(.82+.1*o),x.ridge2Mat.color.copy(p).lerp(Bs.ridge,.35*(.3+.7*o)).multiplyScalar(.78+.12*o),x.ridge.position.set((i||e).x,0,(i||e).z),x.ridge2.position.copy(x.ridge.position));let b=i||e;x.sky.position.set(b.x,0,b.z),x.stars.position.copy(x.sky.position),x.stars.material.opacity=Math.max(0,1-o*3)*(1-u);let m=performance.now()/1e3;for(let g of x.clouds)g.position.x+=n*(3+L.weather.wind*.3),g.position.x>750&&(g.position.x=-650),g.material.opacity=(.35+u*.6)*(.25+o*.75),g.material.color.setScalar(.5+o*.5-u*.2);if(x.birds.visible=o>.5&&!t,x.birds.visible&&(x.birds.position.set(e.x+Math.cos(m*.05)*120,35+Math.sin(m*.3)*4,e.z+Math.sin(m*.05)*120),x.birds.rotation.y=-m*.05,x.birds.children.forEach((g,y)=>g.scale.y=.6+Math.sin(m*8+y)*.5)),x.rain.visible=t,t){x.rain.position.set(e.x,0,e.z);let g=x.rain.geometry.attributes.position.array;for(let y=1;y<g.length;y+=3)g[y]-=n*28,g[y]<0&&(g[y]+=40);x.rain.geometry.attributes.position.needsUpdate=!0}for(let g of["palm","mos"]){let y=lr(g),M=L.pumps[g];x.pumpLamps[g].material.color.set(M.broken?16724016:y?3211104:5583667);let _=x.cisterns[g];_.position.y=y?.75+Math.sin(m*3)*.03:Math.max(.1,_.position.y-n*.05),x.streams[g].visible=y,y&&(x.streams[g].scale.x=1+Math.sin(m*20)*.1)}return x.valveWheels&&(x.valveWheels.valve_palm0.material.color.set(L.pumps.palm.valves[0]?3046706:13840175),x.valveWheels.valve_palm1.material.color.set(L.pumps.palm.valves[1]?3046706:13840175),x.valveWheels.valve_mos.material.color.set(L.pumps.mos.valves[0]?3046706:13840175)),x.canalWater.material.opacity=hs()?.92:.3,hs()&&(x.canalTex.offset.x-=n*.15),x.flag&&(x.flag.rotation.y=Math.sin(m*2)*.3),JS(n),BS(n,m,o),OS(n,m),x.tractor.userData.impl.harvester.visible&&(x.tractor.userData.impl.harvester.userData.reel.rotation.x+=n*4),x.sun.castShadow&&x.sun.shadow.camera.updateProjectionMatrix(),o}var bp={};im(bp,{CAST:()=>Wl,CHAPTERS:()=>$l,SIDE:()=>td,chapter:()=>Ja,check:()=>Qa,daily:()=>Xl,ev:()=>xt,goalProgress:()=>nd,initStory:()=>_p,ramuluUnlocked:()=>id,storyState:()=>Ei});var mr={thota:{name:"Orchard care",te:"\u0C24\u0C4B\u0C1F \u0C2A\u0C28\u0C3F",icon:"\u{1F34A}",desc:"Picking, basin weeding, watering and feeding trees.",perk:n=>`Tree work ${fs(Zu(n))} faster \xB7 +${fs(.025*(n-1))} Grade A mosambi`},gela:{name:"Palm harvesting",te:"\u0C17\u0C46\u0C32 \u0C15\u0C4B\u0C24",icon:"\u{1F334}",desc:"Cutting oil palm bunches cleanly with the pole and collecting loose fruit.",perk:n=>`Cutting ${fs(Zu(n))} faster \xB7 +${fs(.015*(n-1))} FFB weight (loose fruit)`},polam:{name:"Field craft",te:"\u0C2A\u0C4A\u0C32\u0C02 \u0C2A\u0C28\u0C3F",icon:"\u{1F33E}",desc:"Digging, sowing, top-dressing and sickle harvest.",perk:n=>`Field work ${fs(Zu(n))} faster \xB7 +${fs(.02*(n-1))} crop yield`},tractor:{name:"Tractor driving",te:"\u0C1F\u0C4D\u0C30\u0C3E\u0C15\u0C4D\u0C1F\u0C30\u0C4D",icon:"\u{1F69C}",desc:"Ploughing, drilling and spraying with implements.",perk:n=>`${fs(.04*(n-1))} less diesel per hour`},pashu:{name:"Animal care",te:"\u0C2A\u0C36\u0C41 \u0C2A\u0C4B\u0C37\u0C23",icon:"\u{1F403}",desc:"Milking and feeding the buffalo.",perk:n=>`+${Math.floor((n-1)/2)} L milk a day \xB7 milking ${fs(Zu(n))} faster`},vyaparam:{name:"Trade & bargaining",te:"\u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3E\u0C30\u0C02",icon:"\u2696\uFE0F",desc:"Selling at the centres and dealing with traders.",perk:n=>`+${fs(.006*(n-1))} better price \xB7 commission cut ${fs(.05*(n-1))}`}},fs=n=>`${Math.round(n*100)}%`,Zu=n=>.035*(n-1),tw={pick_mos:["thota",14],water_tree:["thota",6],weed:["thota",6],fert_tree:["thota",8],cut_ffb:["gela",5],dig:["polam",8],sow:["polam",3],reap:["polam",4],plough:["tractor",1.2],milk:["pashu",20],feed:["pashu",8],sell_any:["vyaparam",18],chai:["vyaparam",4]},yp=n=>40*(n-1)*(n-1)+60*(n-1),Vl=10,Kg={toast:()=>{}};function Zg(n){Kg=n,ui.bonus=nw}function Jg(){let n=L;return n.skills||(n.skills=Object.fromEntries(Object.keys(mr).map(e=>[e,0]))),n.skills}var Ju=n=>Jg()[n]||0;function gr(n){let e=Ju(n),t=1;for(;t<Vl&&e>=yp(t+1);)t++;return t}function Qg(n){let e=gr(n);if(e>=Vl)return{l:e,frac:1,need:0};let t=yp(e),i=yp(e+1);return{l:e,frac:(Ju(n)-t)/(i-t),need:Math.ceil(i-Ju(n))}}function ex(n,e=1){let t=tw[n];if(!t)return;let[i,s]=t,r=gr(i);Jg()[i]=Ju(i)+s*e;let a=gr(i);a>r&&Kg.toast(`\u2B50 ${mr[i].name} reached level ${a}! ${mr[i].perk(a)}`,1)}function nw(n){let e=t=>gr(t)-1;switch(n){case"gradeA":return .025*e("thota");case"ffbKg":return .015*e("gela");case"fieldYield":return .02*e("polam");case"fuel":return .04*e("tractor");case"milkL":return Math.floor(e("pashu")/2);case"price":return .006*e("vyaparam");case"commCut":return .05*e("vyaparam");default:return 0}}function tx(n,e=""){return/buffalo|fodder/i.test(e)?"pashu":n==="pole"?"gela":n==="pick"||n==="can"||/tree|basin/i.test(e)&&n!=="hands"?"thota":["hoe","sickle","seedbag","bag","sprayer"].includes(n)?"polam":null}function nx(n){if(!n)return{t:1,e:1};let e=gr(n)-1;return{t:1-.035*e,e:1-.04*e}}function ix(){let n=Object.keys(mr).reduce((i,s)=>i+gr(s),0),e=[[6,"Kotha Rythu","New farmer"],[12,"Rythu","Farmer"],[20,"Anubhava Rythu","Experienced farmer"],[30,"Pedda Rythu","Master farmer"],[61,"Rythu Ratna","Jewel of farmers"]],t=e.find(i=>n<i[0])||e[e.length-1];return{total:n,te:t[1],en:t[2]}}var Wl={narrator:{name:"Story",role:"",icon:"\u{1F4DC}",color:"#8d6e63"},ravi:{name:"Ravi (you)",role:"",icon:"\u{1F9D1}\u{1F3FD}\u200D\u{1F33E}",color:"#f9a825"},sujatha:{name:"Sujatha",role:"your wife",icon:"\u{1F469}\u{1F3FD}",color:"#c2185b"},ramulu:{name:"Ramulu",role:"farmhand \xB7 worked 30 years with your father",icon:"\u{1F474}\u{1F3FD}",color:"#6d4c41"},swapna:{name:"Swapna madam",role:"Agriculture Extension Officer",icon:"\u{1F469}\u{1F3FD}\u200D\u{1F4BC}",color:"#2e7d32"},mallesh:{name:"Mallesh",role:"neighbour farmer",icon:"\u{1F468}\u{1F3FD}\u200D\u{1F33E}",color:"#1565c0"},rao:{name:"Rao garu",role:"Grameen Bank manager",icon:"\u{1F468}\u{1F3FD}\u200D\u{1F4BC}",color:"#37474f"},yadagiri:{name:"Yadagiri",role:"fruit trader (beram contractor)",icon:"\u{1F9D4}\u{1F3FD}",color:"#ef6c00"},kiran:{name:"Kiran",role:"old team lead, Hitec City (on the phone)",icon:"\u{1F4F1}",color:"#5e35b1"},sathaiah:{name:"Sathaiah",role:"borewell driller",icon:"\u{1F477}\u{1F3FD}",color:"#00838f"}},dt=(n,e)=>({who:n,text:e}),$l=[{id:"home",title:"Homecoming",te:"\u0C07\u0C02\u0C1F\u0C3F\u0C15\u0C3F \u0C24\u0C3F\u0C30\u0C3F\u0C17\u0C3F",intro:[dt("narrator","After eight years in an IT office in Hyderabad, Ravi has come home to the village near Mahabubnagar. His father Narsimha passed away last month. He left 10 acres of oil palm, 3 acres of mosambi, a canal field on lease and a \u20B93,00,000 Kisan Credit Card loan at the Grameen Bank."),dt("narrator","The bank wants the loan regularised before March. The palms were planted under the National Mission on Edible Oils and are finally bearing. Everyone in the village is watching to see whether the software engineer will last one summer."),dt("sujatha","Three generations lived on this land, Ravi. Appa wanted to see the palms bear fruit. Let us light the deepam for him first."),dt("ramulu","Chinna dora, welcome home. The palms have orange bunches and the mosambi is ripe. Come to the cattle shed. I will show you everything your father showed me.")],goals:[{id:"pooja",ev:"pooja",need:1,text:"Light the deepam in the pooja room"},{id:"ramulu",ev:"talk_ramulu",need:1,text:"Talk to Ramulu near the cattle shed"},{id:"mos",ev:"pick_mos",need:3,text:"Pick fruit from 3 ripe mosambi trees"},{id:"ffb",ev:"cut_ffb",need:5,text:"Cut 5 ripe palm bunches with the pole"}],outro:[dt("ramulu","Your hands remember, dora! Your father would be smiling. From now on you can give me a job every morning. Just find me at the shed.")],reward:{msg:"Ramulu now takes daily jobs from you."}},{id:"market",title:"To the Market",te:"\u0C38\u0C02\u0C24\u0C15\u0C41",intro:[dt("mallesh","Ravi! Good to see you back. Cut bunches lose oil every hour \u2013 the free fatty acid goes up and the mill pays less. Take them to the Oil Palm Collection Centre the same day. They weigh you on the weighbridge, grade the ripeness and pay the price the government notifies each month."),dt("ramulu","Hitch the trailer at the rack beside the garage, then back it up to the store and load. The village is east along the main road.")],goals:[{id:"load",ev:"load_trailer",need:1,text:"Hitch the trailer and load produce at the store"},{id:"ffb",ev:"sell_ffb",need:1,text:"Sell FFB at the Oil Palm Collection Centre"},{id:"mos",ev:"sell_mos",need:1,text:"Sell mosambi at the Fruit Centre"},{id:"chai",ev:"chai",need:1,text:"Have a chai at the tea stall and hear the village news"}],outro:[dt("mallesh","Ha! First sale, first chai. Now you are a real farmer. Next comes the hard part: water.")],reward:{cash:0,items:{groceries:6},msg:"Mallesh's wife sent 6 bags of groceries home with you."}},{id:"water",title:"Water is Life",te:"\u0C28\u0C40\u0C30\u0C47 \u0C2A\u0C4D\u0C30\u0C3E\u0C23\u0C02",intro:[dt("ramulu","In this black soil a palm drinks 200 litres a day in summer. Your father ran the motors at dawn, when the power comes. Start the pump at the pump house and open the valve wheels in the field. Green means open."),dt("ramulu","Some trees at the edge never get enough. Carry water to them in the can. And dora, give me a job. Old hands are no good idle.")],goals:[{id:"pump",ev:"pump_on",need:1,text:"Start a borewell pump at a pump house"},{id:"valve",ev:"valve",need:1,text:"Turn a valve wheel by hand in the field"},{id:"water",ev:"water_tree",need:3,text:"Water 3 trees with the water can"},{id:"assign",ev:"assign_ramulu",need:1,text:"Give Ramulu a job for the day"}],outro:[dt("sujatha","The palms look happier already. Swapna madam from the Rythu Vedika asked about you. She helps every farmer in the mandal.")],reward:{msg:"The village now talks about the new young farmer."}},{id:"learn",title:"Learning the Land",te:"\u0C2D\u0C42\u0C2E\u0C3F\u0C28\u0C3F \u0C28\u0C47\u0C30\u0C4D\u0C1A\u0C41\u0C15\u0C4B\u0C35\u0C21\u0C02",intro:[dt("swapna","Namaskaram Ravi garu. Narsimha garu was a careful farmer. Mosambi needs nitrogen and potash in splits, and oil palm is hungry for potash. Come to the Rythu Vedika, and I will tell you what this season needs."),dt("swapna","And please \u2013 no more blind urea. Your Soil Health Card says potash is low and zinc is deficient. Fertilizer should follow the card, not the neighbour.")],goals:[{id:"advice",ev:"advice",need:1,text:"Ask Swapna madam for advice at the Rythu Vedika"},{id:"buy",ev:"buy_input",need:1,text:"Buy fertilizer or seed at the fertilizer shop"},{id:"fert",ev:"fert_tree",need:5,text:"Fill the fertilizer bag and feed 5 trees"},{id:"milk",ev:"milk",need:1,text:"Milk the buffalo (or ask Sujatha to)"}],outro:[dt("swapna","Very good. Now the leased canal land. Vanakalam or Yasangi, a field sown on time in the right karte gives double. If you have no tractor implement, the Custom Hiring Centre rents them by the day.")],reward:{items:{urea:50},msg:"Swapna madam arranged a 50 kg urea bag under the soil-health scheme."}},{id:"ground",title:"Breaking Ground",te:"\u0C26\u0C41\u0C15\u0C4D\u0C15\u0C3F \u0C26\u0C41\u0C28\u0C4D\u0C28\u0C21\u0C02",intro:[dt("ramulu","In my time we ploughed with bullocks from dawn to dusk. Today you sit on 45 horsepower! Rent a cultivator, lower it on the field and drive in straight lines. Turn at the end of each strip.")],goals:[{id:"dig",ev:"dig",need:2,text:"Dig 2 field patches by hand with the hoe"},{id:"rent",ev:"rent_mach",need:1,text:"Rent or buy an implement at the tractor showroom"},{id:"plough",ev:"plough",need:40,text:"Plough 40 field patches with the tractor"},{id:"sow",ev:"sow",need:20,text:"Sow 20 patches (seed bag or seed drill)"}],outro:[dt("mallesh","I saw your furrows from the road, straight as a ruler! Listen, my own tractor has broken down. Can you help me?")],reward:{cash:5e3,msg:"Agri department incentive for timely sowing: \u20B95,000."}},{id:"help",title:"A Helping Hand",te:"\u0C1A\u0C47\u0C2F\u0C42\u0C24",intro:[dt("mallesh","The Rythu Vedika has a job board. Neighbours post ploughing and harvest work there and pay well. Take one of mine. Helping each other is how a village survives.")],goals:[{id:"take",ev:"take_job",need:1,text:"Accept a job on the Rythu Vedika job board"},{id:"done",ev:"job_done",need:1,text:"Finish the neighbour's field job"}],outro:[dt("rao","Ravi garu, people in the bank speak well of you. Your KCC loan is still open, though. Show me a good harvest and we will talk about clearing it.")],reward:{msg:"Your reputation in the village grows."}},{id:"harvest",title:"Harvest Season",te:"\u0C2A\u0C02\u0C1F \u0C15\u0C3E\u0C32\u0C02",intro:[dt("sujatha","When the crop is ready, every day in the field counts. Cut it with the sickle or rent the harvester, then sell at the Market Yard. Paddy goes to the PACS centre at MSP \u2013 and fine Sanna rice gets the \u20B9500 bonus. Bathukamma will be sweeter this year.")],goals:[{id:"reap",ev:"reap",need:20,text:"Harvest 20 field patches"},{id:"sell",ev:"sell_crop",need:1,text:"Sell a field crop at the Market Yard"},{id:"rev",test:n=>n.stats.revenue>=3e5,text:"Reach \u20B93,00,000 in total sales",prog:n=>`\u20B9${un(n.stats.revenue)}`}],outro:[dt("rao","The numbers look healthy. Clear the loan, Ravi garu, and the Collector's office will hear about you. And remember: pay the interest before 31 March each year and the 3% prompt repayment incentive brings your rate down to 4%.")],reward:{cash:0,msg:"The bank offers a lower interest rate for good repayment."}},{id:"free",title:"Debt Free",te:"\u0C30\u0C41\u0C23 \u0C35\u0C3F\u0C2E\u0C41\u0C15\u0C4D\u0C24\u0C3F",intro:[dt("sujatha","Appa carried that loan for years. Let us close it and stand on our own feet.")],goals:[{id:"loan",test:n=>n.loan<=0,text:"Repay the whole KCC loan at the Grameen Bank",prog:n=>`\u20B9${un(n.loan)} left`},{id:"save",test:n=>n.cash>=5e5,text:"Save \u20B95,00,000 cash",prog:n=>`\u20B9${un(n.cash)}`}],outro:[dt("swapna","Ravi garu! The District Collector has chosen you for the Uttama Rythu award: Best Farmer of the mandal!"),dt("sujatha","Appa's land is free and green again. This is only the beginning."),dt("narrator","Main story complete. The farm is yours to grow: buy every machine, master the bahar, and keep the palms heavy with fruit.")],reward:{cash:5e4,msg:"Uttama Rythu award: \u20B950,000 and a shawl from the Collector."}}],ed=()=>L.mos.filter(n=>Bi(n)),Qu=()=>Math.round(ed().reduce((n,e)=>n+Va(e),0)*Fs("mosambi_b")*.72/100)*100,Za=(n,e,t)=>L.cash<n?!1:(On(-n,e,t),!0),td=[{id:"beram",title:"The Standing Crop",te:"\u0C24\u0C4B\u0C1F \u0C2C\u0C47\u0C30\u0C02",when:n=>n.story.ch>=2&&ed().length>=60&&Qu()>4e4,lines:()=>[dt("yadagiri",`Namaste Ravi garu. I buy mosambi gardens standing, like I did with your father. ${ed().length} trees have fruit. I will pay \u20B9${un(Qu())} cash today \u2013 my labour picks, my lorry, my risk.`),dt("ramulu","Dora, his rate is low, but the money comes today and no fruit will drop in a storm. If we pick and sell at Kothapet ourselves, we earn more \u2013 if the price holds.")],choices:[{label:()=>`Sell the standing crop (\u20B9${un(Qu())})`,fx:()=>{let n=Qu();for(let e of ed())e.fruits=0,e.fw=0,e.stage=5,e.sd=0,e.rest=0,e.dsf=0;return On(n,"Mosambi","Standing crop sold to trader (thota beram)"),L.stats.revenue+=n,{who:"yadagiri",text:"A fair deal! My boys come tomorrow at dawn. Your money is safe with you now."}}},{label:"Refuse \u2013 we will pick and sell ourselves",fx:()=>({who:"ramulu",text:"Good. Then we pick by the grade \u2013 big fruit in one crate, small in another. Kothapet pays for Grade A."})}]},{id:"divya",title:"Ramulu's Granddaughter",te:"\u0C26\u0C3F\u0C35\u0C4D\u0C2F \u0C1A\u0C26\u0C41\u0C35\u0C41",when:n=>n.story.ch>=3&&n.cash>4e4,lines:()=>[dt("ramulu","Dora\u2026 I have never asked your family for anything. My granddaughter Divya got a B.Sc. Agriculture seat at Jayashankar Agricultural University in Rajendranagar. The first fees are \u20B915,000. I am short."),dt("sujatha","She topped the mandal in Intermediate, Ravi. One day she will be an agriculture officer like Swapna madam.")],choices:[{label:"Give it as a gift \u2013 she is family",fx:()=>Za(15e3,"Household","Gift: Divya's college fees")?(L.ramLoyal=!0,{who:"ramulu",text:"Dora\u2026 your father's heart, your father's hands. I will work like a young man again \u2013 watch me."}):{who:"narrator",text:"You do not have \u20B915,000 in hand right now."}},{label:"Lend \u20B915,000 against his wages",fx:()=>Za(15e3,"Labour","Advance to Ramulu (fees)")?(L.ramAdvance=15e3,{who:"ramulu",text:"Thank you, dora. Cut it from my daily wage until it is paid. I will not forget this."}):{who:"narrator",text:"You do not have \u20B915,000 in hand right now."}},{label:"Sorry, not this month",fx:()=>({who:"ramulu",text:"I understand, dora. The harvest comes first. I will ask the self-help group."})}]},{id:"kiran",title:"Hyderabad Calling",te:"\u0C39\u0C48\u0C26\u0C30\u0C3E\u0C2C\u0C3E\u0C26\u0C4D \u0C2A\u0C3F\u0C32\u0C41\u0C2A\u0C41",when:n=>n.story.ch>=2&&n.stats.days>=12,lines:()=>[dt("kiran","Ravi! The client is screaming and nobody knows the old payment module like you. Do a weekend sprint for us \u2013 \u20B940,000. Just two days, bro. And honestly, come back. A senior role is open."),dt("sujatha","It is your decision. But two days away now means the palm bunches wait.")],choices:[{label:"Take the weekend job (\u20B940,000, 2 days away)",fx:()=>(On(4e4,"General","Freelance software work"),Bn(2*1440),L.player.energy=Math.max(10,L.player.energy-35),{who:"narrator",text:"Two long days in a Hitec City office later, Ravi is back \u2013 richer and exhausted. Some palm bunches went over-ripe while he was away."})},{label:"Decline \u2013 the farm needs me now",fx:()=>(L.player.energy=Math.min(100,L.player.energy+10),{who:"sujatha",text:"Appa would be proud. The palms do not wait for weekends."})}]},{id:"soilcard",title:"The Soil Health Card",te:"\u0C2D\u0C42\u0C38\u0C3E\u0C30 \u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C41",when:n=>n.story.ch>=4,lines:()=>[dt("swapna","Ravi garu, your soil test results are back. Black cotton soil, pH 8.1, organic carbon low, potash medium, zinc deficient. For mosambi: 2 bags of MOP and zinc sulphate before the next bahar."),dt("swapna","Under the soil-health scheme the micronutrients come at 50% subsidy. Shall I write the indent?")],choices:[{label:"Follow the card (\u20B92,450 after subsidy)",fx:()=>Za(2450,"Mosambi","Soil Health Card inputs (subsidised)")?(Qt("mop",100),Qt("micro",10),{who:"swapna",text:"Indent written: 100 kg MOP and 10 kg micronutrient mix will be at your store. Feed by the card, and the fruit size will show it."}):{who:"narrator",text:"Not enough cash right now."}},{label:"Not now",fx:()=>({who:"swapna",text:"The card is in your file at the Rythu Vedika whenever you need it."})}]},{id:"borewell",title:"The Falling Borewell",te:"\u0C2C\u0C4B\u0C30\u0C41 \u0C2C\u0C3E\u0C35\u0C3F",when:n=>n.story.ch>=3&&(Xt()===3||Xt()===4||n.drought>0),lines:()=>[dt("ramulu","Dora, the palm borewell gives half of what it gave in January. The water table drops every summer. Sathaiah the driller is here."),dt("sathaiah","I can flush it with compressor air and take it from 300 to 450 feet. \u20B945,000, and you get about 25% more water every month. Or put drip lines on the mosambi \u2013 the government pays 90% under the micro-irrigation scheme; your share is \u20B918,000, and each litre goes straight to the roots.")],choices:[{label:"Deepen the oil palm borewell (\u20B945,000)",fx:()=>Za(45e3,"Oil palm","Borewell flushing and deepening")?(L.bwMult=Object.assign({},L.bwMult,{palm:1.25}),{who:"sathaiah",text:"Done \u2013 clean water at 410 feet. The motor will thank you."}):{who:"narrator",text:"Not enough cash right now."}},{label:"Drip on mosambi, 90% subsidy (\u20B918,000)",fx:()=>Za(18e3,"Mosambi","Drip irrigation (farmer share, 90% subsidy)")?(L.bwMult=Object.assign({},L.bwMult,{mos:1.4}),{who:"swapna",text:"Drip installed and geo-tagged. The same borewell now waters the orchard as if it gave 40% more."}):{who:"narrator",text:"Not enough cash right now."}},{label:"Manage with what we have",fx:()=>({who:"ramulu",text:"Then we run the motor at night and water the weakest trees by hand."})}]},{id:"bathukamma",title:"Bathukamma",te:"\u0C2C\u0C24\u0C41\u0C15\u0C2E\u0C4D\u0C2E",when:n=>Xt()===9&&bi(Re()).d<=20,lines:()=>[dt("sujatha","Ravi, Bathukamma starts! The women are stacking tangedu and gunugu flowers in the temple square. This is our first one back home. Shall we do it properly this year?")],choices:[{label:"Buy flowers and new clothes (\u20B93,500)",fx:()=>Za(3500,"Household","Bathukamma festival")?(L.player.energy=100,L.player.food=100,{who:"sujatha",text:"Look at it \u2013 nine layers of flowers! Your mother is singing again. (Energy and food full.)"}):{who:"narrator",text:"Not enough cash right now."}},{label:"Keep it simple this year",fx:()=>({who:"sujatha",text:"Fine \u2013 I will pick tangedu from the field bunds myself. It is the bhakti that counts."})}]},{id:"pri",title:"Before 31 March",te:"\u0C2C\u0C4D\u0C2F\u0C3E\u0C02\u0C15\u0C41",when:n=>Xt()===2&&n.loan>0&&(n.yrInt||0)>(n.yrPaid||0)&&n.cash>(n.yrInt||0),lines:()=>[dt("rao",`Ravi garu, a friendly reminder. This year's KCC interest is \u20B9${un(L.yrInt||0)}. Pay at least that before 31 March and the Centre refunds 3% \u2013 your rate becomes 4%. Miss it, and you pay the full 7%.`)],choices:[{label:()=>`Pay the interest now (\u20B9${un(Math.max(0,(L.yrInt||0)-(L.yrPaid||0)))})`,fx:()=>(Dl(Math.max(0,(L.yrInt||0)-(L.yrPaid||0))),{who:"rao",text:"Received. Your account stays standard, and the incentive will be credited in April."})},{label:"I will come later",fx:()=>({who:"rao",text:"The bank closes the year on 31 March. Do not be late, Ravi garu."})}]}],iw=[{id:"pooja",ev:"pooja",need:1,text:"Light the deepam"},{id:"milk",ev:"milk",need:1,text:"Milk the buffalo"},{id:"eat",ev:"eat",need:1,text:"Eat a proper meal"},{id:"ffb",ev:"cut_ffb",need:6,text:"Cut 6 palm bunches"},{id:"water",ev:"water_tree",need:2,text:"Water 2 trees by hand"},{id:"weed",ev:"weed",need:2,text:"Weed 2 tree basins"},{id:"sell",ev:"sell_any",need:1,text:"Sell produce in the village"},{id:"assign",ev:"assign_ramulu",need:1,text:"Give Ramulu a job"},{id:"mos",ev:"pick_mos",need:2,text:"Pick 2 mosambi trees"}],xr={say:()=>{},toast:()=>{},changed:()=>{}};function _p(n){xr=n}function Ei(){let n=L;return n.story||(n.story={ch:0,c:{},introSeen:-1,finished:!1,daily:null}),n.story}var Ja=()=>{let n=Ei();return n.finished?null:$l[n.ch]};function vp(n,e){return n.test?n.test(L):(e.c[n.id]||0)>=n.need}function nd(n){let e=Ei();if(n.test)return{done:n.test(L),label:n.prog?n.prog(L):""};let t=Math.min(n.need,e.c[n.id]||0);return{done:t>=n.need,label:n.need>1?`${t}/${n.need}`:""}}function Xl(){let n=Ei(),e=Re();if(!n.daily||n.daily.day!==e){let t=iw.filter(r=>r.id!=="assign"||n.ch>=1),i=[],s=e*7919;for(;i.length<3;){s=s*48271%2147483647;let r=t[s%t.length];i.includes(r)||i.push(r)}n.daily={day:e,list:i.map(r=>({id:r.id,ev:r.ev,need:r.need,text:r.text,n:0})),claimed:!1}}return n.daily}function xt(n,e=1){ex(n,e);let t=Ei(),i=Ja();if(i)for(let r of i.goals)r.ev===n&&!vp(r,t)&&(t.c[r.id]=(t.c[r.id]||0)+e,vp(r,t)&&xr.toast(`\u2714 ${r.text}`,1));let s=Xl();for(let r of s.list)r.ev===n&&r.n<r.need&&(r.n=Math.min(r.need,r.n+e),r.n>=r.need&&xr.toast(`\u2714 Chore done: ${r.text}`,1));!s.claimed&&s.list.every(r=>r.n>=r.need)&&(s.claimed=!0,L.player.energy=Math.min(100,L.player.energy+15),On(1e3,"General","Daily chores bonus"),xr.toast("All of today's chores done! Sujatha is proud: +15 energy, \u20B91,000 saved from the household budget.",1)),Qa(),xr.changed()}function Qa(){let n=Ei(),e=Ja();if(!e){rx(n);return}if(n.introSeen<n.ch){n.introSeen=n.ch,xr.say(e.intro,`Chapter ${n.ch+1} \xB7 ${e.title}`,e.te);return}if(e.goals.every(t=>vp(t,n))){let t=e.reward||{};if(t.cash&&On(t.cash,"General",`Story reward: ${e.title}`),t.items)for(let[i,s]of Object.entries(t.items))Qt(i,s);n.ch++,n.c={},n.ch>=$l.length&&(n.finished=!0),xr.say([...e.outro,dt("narrator",`Chapter complete: ${e.title}. ${t.msg||""}`)],`Chapter ${n.ch} complete`,e.te,!0);return}rx(n)}function rx(n){if(n.side=n.side||{},n.sideDay===Re()||Dn()<7||Dn()>20)return;let e=td.find(t=>!n.side[t.id]&&t.when(L));e&&(n.side[e.id]=Re(),n.sideDay=Re(),xr.say(e.lines(),e.title,e.te,!1,e.choices.map(t=>({label:typeof t.label=="function"?t.label():t.label,fx:t.fx}))))}var id=()=>Ei().ch>=1||Ei().finished;var ce=null,Mp,Gs,Hs,Yr,wt={musicVol:.55,sfxVol:.8,on:!0,mood:"day",files:{},fileEl:null,started:!1},Tp=wt;function cx(n){var o,l,c;if(Object.assign(wt,{musicVol:(o=n.musicVol)!=null?o:.55,sfxVol:(l=n.sfxVol)!=null?l:.8,on:(c=n.music)!=null?c:!0}),ce)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;ce=new e,Mp=ce.createGain(),Mp.connect(ce.destination);let t=ce.createDynamicsCompressor();t.connect(Mp),Gs=ce.createGain(),Gs.connect(t),Hs=ce.createGain(),Hs.connect(t);let i=ce.createConvolver(),s=ce.sampleRate*1.6,r=ce.createBuffer(2,s,ce.sampleRate);for(let h=0;h<2;h++){let u=r.getChannelData(h);for(let d=0;d<s;d++)u[d]=(Math.random()*2-1)*Math.pow(1-d/s,3)}i.buffer=r,wt.rev=ce.createGain(),wt.rev.gain.value=.28,wt.rev.connect(i),i.connect(Gs),Yr=ce.createBuffer(1,ce.sampleRate*2,ce.sampleRate);let a=Yr.getChannelData(0);for(let h=0;h<a.length;h++)a[h]=Math.random()*2-1;Ep(),sw(),setInterval(lw,90),fw()}function hx(){ce&&ce.state!=="running"&&ce.resume()}function Ep(){ce&&(Gs.gain.setTargetAtTime(wt.on?wt.musicVol*.9:0,ce.currentTime,.3),Hs.gain.setTargetAtTime(wt.sfxVol,ce.currentTime,.1),wt.fileEl&&(wt.fileEl.volume=wt.on?wt.musicVol:0))}function sw(){for(let n of["day","evening","night"]){let e=new Audio;e.preload="auto",e.loop=!0,e.src=`music/${n}.mp3`,e.addEventListener("canplaythrough",()=>{wt.files[n]=e},{once:!0}),e.addEventListener("error",()=>{},{once:!0})}}function ux(n){if(n===wt.mood&&wt.started)return;wt.mood=n,wt.started=!0,wt.fileEl&&(wt.fileEl.pause(),wt.fileEl=null);let e=wt.files[n];e&&(wt.fileEl=e,e.currentTime=0,e.volume=wt.on?wt.musicVol:0,e.play().catch(()=>{}))}var sd=146.83,rw=[0,2,4,7,9],aw=n=>sd*Math.pow(2,n/12),ql=0,Sp=0,yr=[],wp=0,Yl=7,jl=null,ow={day:100,evening:84,night:64,festival:118};function lw(){if(!ce||ce.state!=="running"||!wt.on||wt.fileEl)return;let n=60/ow[wt.mood]/2;for(ql<ce.currentTime&&(ql=ce.currentTime+.05),jl||cw();ql<ce.currentTime+.3;)hw(Sp,ql,n),ql+=n,Sp=(Sp+1)%16}function cw(){jl=[];for(let[n,e]of[[sd/2,.05],[sd*.75,.03],[sd,.035]]){let t=ce.createOscillator(),i=ce.createBiquadFilter(),s=ce.createGain(),r=ce.createOscillator(),a=ce.createGain();t.type="sawtooth",t.frequency.value=n,i.type="lowpass",i.frequency.value=700,i.Q.value=3,r.frequency.value=.07+Math.random()*.05,a.gain.value=300,r.connect(a),a.connect(i.frequency),s.gain.value=e,t.connect(i),i.connect(s),s.connect(Gs),s.connect(wt.rev),t.start(),r.start(),jl.push(s)}}function hw(n,e,t){let i=wt.mood,s=i==="night";if(jl&&n===0&&jl.forEach((a,o)=>a.gain.setTargetAtTime((s?.6:1)*[.05,.03,.035][o],e,1)),s)n===0&&ax(e,.35);else{let a=[0,3,6,8,11,14],o=[2,5,7,10,13,15];a.includes(n)&&ax(e,n===0||n===8?1:.7),o.includes(n)&&(i!=="evening"||n%4===2)&&ox(e,.35+Math.random()*.2),i==="festival"&&n%2===1&&ox(e,.2)}wp>=yr.length&&uw();let r=yr[wp++];r&&r.on&&dw(e,aw(r.s+12),t*r.len*.95,s?.09:.13,r.glide)}function uw(){yr=[];let n=16,e=0,t=Math.random()<(wt.mood==="night"?.45:.2);for(;e<n;){let i=[1,1,2,2,3,4][Math.floor(Math.random()*6)];if(t&&e>8){yr.push({on:!1}),e++;continue}let s=[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)];Yl=Math.max(-5,Math.min(14,Yl+s));let r=Math.floor(Yl/5),a=rw[(Yl%5+5)%5]+r*12;yr.push({on:!0,s:a,len:i,glide:Math.random()<.25});for(let o=1;o<i;o++)yr.push(null);e+=i}yr=yr.slice(0,n),wp=0,Math.random()<.3&&(Yl=7)}function dw(n,e,t,i,s){let r=ce.createOscillator(),a=ce.createOscillator(),o=ce.createGain(),l=ce.createOscillator(),c=ce.createGain();r.type="sine",a.type="triangle",r.frequency.value=e,a.frequency.value=e*2,s&&(r.frequency.setValueAtTime(e*.94,n),r.frequency.exponentialRampToValueAtTime(e,n+.12)),l.frequency.value=5.2,c.gain.value=e*.012,l.connect(c),c.connect(r.frequency);let h=ce.createGain();h.gain.value=.12,a.connect(h),h.connect(o);let u=ce.createBufferSource(),d=ce.createBiquadFilter(),f=ce.createGain();u.buffer=Yr,d.type="bandpass",d.frequency.value=e*2,d.Q.value=2,f.gain.value=.05,u.connect(d),d.connect(f),f.connect(o),o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(i,n+.06),o.gain.setTargetAtTime(i*.8,n+.1,.2),o.gain.setTargetAtTime(0,n+t,.08),r.connect(o),o.connect(Gs),o.connect(wt.rev);for(let p of[r,a,l,u])p.start(n),p.stop(n+t+.5)}function ax(n,e){let t=ce.createOscillator(),i=ce.createGain();t.frequency.setValueAtTime(140,n),t.frequency.exponentialRampToValueAtTime(52,n+.18),i.gain.setValueAtTime(.5*e,n),i.gain.exponentialRampToValueAtTime(.001,n+.35),t.connect(i),i.connect(Gs),t.start(n),t.stop(n+.4);let s=ce.createBufferSource(),r=ce.createBiquadFilter(),a=ce.createGain();s.buffer=Yr,r.type="lowpass",r.frequency.value=900,a.gain.setValueAtTime(.18*e,n),a.gain.exponentialRampToValueAtTime(.001,n+.08),s.connect(r),r.connect(a),a.connect(Gs),s.start(n,Math.random()),s.stop(n+.1)}function ox(n,e){let t=ce.createBufferSource(),i=ce.createBiquadFilter(),s=ce.createGain();t.buffer=Yr,i.type="bandpass",i.frequency.value=2200+Math.random()*600,i.Q.value=1.4,s.gain.setValueAtTime(.35*e,n),s.gain.exponentialRampToValueAtTime(.001,n+.07),t.connect(i),i.connect(s),s.connect(Gs),t.start(n,Math.random()),t.stop(n+.09)}function Ji(n,e,t,i,s="bandpass",r=ce.currentTime){let a=ce.createBufferSource(),o=ce.createBiquadFilter(),l=ce.createGain();a.buffer=Yr,o.type=s,o.frequency.value=n,o.Q.value=e,l.gain.setValueAtTime(i,r),l.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o),o.connect(l),l.connect(Hs),a.start(r,Math.random()),a.stop(r+t+.05)}function Hi(n,e,t,i,s="sine",r=ce.currentTime){let a=ce.createOscillator(),o=ce.createGain();a.type=s,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+t),o.gain.setValueAtTime(i,r),o.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o),o.connect(Hs),a.start(r),a.stop(r+t+.05)}var rn={step(n){ce&&Ji(n?500:900,.8,.07,.07)},hoe(){ce&&(Hi(180,60,.15,.25,"triangle"),Ji(700,.7,.18,.25))},cut(){ce&&(Ji(3500,1.5,.14,.18,"highpass"),Ji(1500,1,.1,.1))},chop(){ce&&(Hi(220,90,.1,.3,"square"),Ji(1200,1,.2,.2))},thud(){ce&&(Hi(120,40,.3,.4),Ji(300,.7,.3,.2,"lowpass"))},pour(){if(ce)for(let n=0;n<6;n++)Ji(800+Math.random()*1500,3,.25,.08,"bandpass",ce.currentTime+n*.12)},spray(){ce&&Ji(5e3,.5,.6,.12,"highpass")},pick(){ce&&(Hi(500,300,.06,.12,"triangle"),Ji(1500,2,.05,.08))},coin(){ce&&(Hi(1320,1320,.12,.15,"square"),Hi(1980,1980,.25,.12,"square",ce.currentTime+.08))},click(){ce&&Hi(900,700,.04,.08,"triangle")},sow(){if(ce)for(let n=0;n<5;n++)Ji(4e3,2,.05,.06,"bandpass",ce.currentTime+n*.06)},switch(){ce&&(Hi(300,280,.05,.3,"square"),Ji(2e3,1,.05,.2))},bad(){ce&&Hi(300,180,.25,.15,"sawtooth")},moo(){if(!ce)return;let n=ce.currentTime,e=ce.createOscillator(),t=ce.createBiquadFilter(),i=ce.createGain();e.type="sawtooth",e.frequency.setValueAtTime(120,n),e.frequency.linearRampToValueAtTime(150,n+.4),e.frequency.linearRampToValueAtTime(100,n+1.2),t.type="lowpass",t.frequency.value=600,i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.12,n+.2),i.gain.linearRampToValueAtTime(0,n+1.3),e.connect(t),t.connect(i),i.connect(Hs),e.start(n),e.stop(n+1.4)}},ks={};function lx(n,e,t){let i=ce.createBufferSource();i.buffer=Yr,i.loop=!0;let s=ce.createBiquadFilter();s.type=e,s.frequency.value=n,s.Q.value=t||.7;let r=ce.createGain();return r.gain.value=0,i.connect(s),s.connect(r),r.connect(Hs),i.start(),{g:r,f:s}}function fw(){let n=ce.createOscillator(),e=ce.createOscillator(),t=ce.createBiquadFilter(),i=ce.createGain(),s=ce.createOscillator(),r=ce.createGain();n.type="sawtooth",e.type="square",t.type="lowpass",t.frequency.value=380,i.gain.value=0,s.frequency.value=14,r.gain.value=.4,s.connect(r);let a=ce.createGain();a.gain.value=.6,r.connect(a.gain),n.connect(t),e.connect(t),t.connect(a),a.connect(i),i.connect(Hs),n.start(),e.start(),s.start(),ks.engine={o1:n,o2:e,g:i,am:s};let o=ce.createOscillator(),l=ce.createGain();o.type="sawtooth",o.frequency.value=100;let c=ce.createBiquadFilter();c.type="lowpass",c.frequency.value=300,l.gain.value=0,o.connect(c),c.connect(l),l.connect(Hs),o.start(),ks.pump={g:l},ks.rain=lx(1200,"lowpass"),ks.wind=lx(400,"lowpass")}function dx(n){if(!ce||!ks.engine)return;let e=ce.currentTime,t=ks.engine,i=n.engine?.35+Math.min(1,Math.abs(n.speed)/8)*.65+(n.load?.15:0):0;if(t.o1.frequency.setTargetAtTime(38+i*55,e,.2),t.o2.frequency.setTargetAtTime(38.6+i*55,e,.2),t.am.frequency.setTargetAtTime(9+i*16,e,.2),t.g.gain.setTargetAtTime(n.engine?.09+i*.08:0,e,.25),ks.pump.g.gain.setTargetAtTime(n.pump*.05,e,.4),ks.rain.g.gain.setTargetAtTime(n.rain?.22:0,e,1),ks.wind.g.gain.setTargetAtTime(.015+n.wind*.06,e,1),n.outdoors&&Math.random()<(n.day?.04:.08))if(n.day){let s=2200+Math.random()*1800,r=2+Math.floor(Math.random()*4);for(let a=0;a<r;a++)Hi(s,s*(.7+Math.random()*.6),.08+Math.random()*.06,.03,"sine",e+a*.11)}else{for(let s=0;s<6;s++)Hi(4300,4200,.025,.012,"sine",e+s*.045);Math.random()<.15&&Hi(300,200,.12,.03,"sine",e+.4)}n.nearCattle&&Math.random()<.002&&rn.moo()}var{ITEMS:qe,CROPS:tn,TOOLS:gs,MACHINES:an,fmtMoney:tt,clamp:ri}=$a,Oe=n=>document.querySelector(n),ge=()=>L,Ql=n=>`grameen_slot${n}`,De=Object.assign({quality:1,speed:1,ui:1,musicVol:.55,sfxVol:.8,music:!0,sfx:!0,sens:1,tctl:"wheel"},JSON.parse(localStorage.getItem("grameen_settings")||"{}")),jr=()=>localStorage.setItem("grameen_settings",JSON.stringify(De)),od=null,zn="menu",Ct=null,Ri=null,ft=!1,Bt=0,je={yaw:0,pitch:.35,dist:8,mapX:60,mapZ:0,mapH:260},rd=0,ad=0,Dp=-1,Gt=null,kp=null,Sr="hands",Hn=null,fx=0,px=0,En={id:null,x:0,y:0,ox:0,oy:0},nn={id:null,x:0,y:0},Kr={d:0},en={},si={villagers:[],workers:[],family:null,ramulu:null};document.documentElement.style.setProperty("--ui",De.ui);var Gp=()=>({musicVol:De.musicVol,sfxVol:De.sfx?De.sfxVol:0,music:De.music,on:De.music});function _x(){Object.assign(Tp,Gp()),Ep(),jr()}Object.assign(Tp,Gp());$r.notify=(n,e)=>{zn==="play"&&he(n,e)};$r.money=n=>{if(zn!=="play")return;let e=document.createElement("div");e.className="money "+(n>=0?"up":"down"),e.textContent=(n>=0?"+\u20B9":"\u2212\u20B9")+tt(Math.abs(n)),Oe("#hud").appendChild(e),setTimeout(()=>e.remove(),1800),n>0&&rn.coin()};var bx=()=>{cx(Gp()),hx()};window.addEventListener("pointerdown",bx,{capture:!0});window.addEventListener("keydown",bx,{capture:!0});Zg({toast:(n,e)=>{he(n,e),rn.coin()}});_p({say:(n,e,t,i,s)=>Jl(n,e,t,i,s),toast:(n,e)=>he(n,e),changed:()=>pi()});ld();function Ap(n,e,t=0){if(n)fp(e||"Grameen Farm");else{let i=localStorage.getItem(Ql(t));if(!i)return he("No saved game in that slot.",2);$f(dp(JSON.parse(i)))}Oe("#menu").classList.add("hidden"),vr=null,x.renderer?(fr(!0),pr(!0),Zi()):(Hg(Oe("#c"),De.quality),Uw(),window.addEventListener("resize",pw),requestAnimationFrame(Mx)),zn="play",Ct=null,Ri=null,ft=!1,Bt=0,je.yaw=0,Hn=null,Sr="hands",Oe("#panel").classList.add("hidden"),Oe("#dialog").classList.add("hidden"),Oe("#work").classList.add("hidden"),x.player.position.set(ge().player.x,.3,ge().player.z),x.player.rotation.y=ge().player.ry,Mi(x.player,null),Kl(),Qi(),Dp=Re(),fr(!1),pr(!1),Zi(),_r(),Hp(),Oe("#hud").classList.remove("hidden"),Oe("#controls").classList.remove("hidden"),mi(),Ei(),Xl(),n&&(od=()=>pn("How to play",`<p>You wake at 6:00 AM in your farmhouse near Mahabubnagar, Telangana. Everything here is done <b>with your own hands</b> or with your machines.</p>
    <ul><li><b>Move:</b> left thumb. <b>Look:</b> drag the right side. <b>Pinch</b> to zoom.</li>
    <li><b>Tools</b> (bottom bar): hoe, sickle, water can, palm pole, fertilizer bag, seed bag. Pick one, walk up to a tree or a field patch and press the green button \u2013 you will see yourself working.</li>
    <li>Fill the fertilizer and seed bags at the <b>store</b> (west of the house) and the water can at any tap, cistern or the canal.</li>
    <li>The <b>tractor</b> is at the garage. Hitch the trailer or an implement at the rack, lower it with the button and drive over a field.</li>
    <li><b>FARM</b> = your phone/office. <b>MAP</b> = quick travel.</li></ul>
    <p>First jobs: pick the <b>ripe mosambi</b> (east of the house), cut <b>orange palm bunches</b> with the pole (north), load them into the trailer and sell in the village. FFB spoils within a day!</p>`)),setTimeout(()=>Qa(),400)}function Kl(){let n=ge().custom,e={shirt:Fl[n.shirt%Fl.length],lower:Xa[n.lower%Xa.length][1],lowerIdx:n.lower%Xa.length,towelIdx:n.towel%Nl.length};Ul(x.player,e),Ul(x.tractor.userData.driver,e),x.tractorMat.color.set(zl[n.tractor%zl.length]),$g(n.walls),Wg(n.sign||ge().name)}function pw(){Vg(innerWidth,innerHeight)}function ld(){zn="menu",Oe("#drivepad").classList.add("hidden"),document.body.classList.remove("wheelpad"),Oe("#hud").classList.add("hidden"),Oe("#controls").classList.add("hidden"),Oe("#toolbar").classList.add("hidden"),Oe("#work").classList.add("hidden");let n=[0,1,2,3].map(e=>{let t=localStorage.getItem(Ql(e));if(!t)return null;try{let i=JSON.parse(t);return{i:e,name:i.name,date:ni(Math.floor(i.min/1440)),cash:i.cash}}catch{return null}}).filter(Boolean);Oe("#menu").classList.remove("hidden"),Oe("#menu").innerHTML=`<div class="title"><h1>GRAMEEN</h1><h2>The Farm Life Simulator</h2><p class="te">\u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C40\u0C23\u0C4D \u2013 \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C1C\u0C40\u0C35\u0C3F\u0C24\u0C02</p><p class="tag">Build Your Land. Grow Your Legacy.</p><p class="blurb"><b>Matti Bidda \u2013 Son of the Soil.</b> Ravi left his IT job in Hyderabad and came home. Appa's 13 acres, a leased canal field, a \u20B93 lakh loan, old Ramulu by the shed and Amma's blessings. Can you make the land pay again?</p></div>
  <div class="menucard">
    ${n.length?`<h3>Continue</h3>${n.map(e=>`<button class="big" data-act="load:${e.i}">${e.i===0?"Autosave":"Slot "+e.i}: ${Ot(e.name)}<small>${e.date} \xB7 \u20B9${tt(e.cash)}</small></button>`).join("")}`:""}
    <h3>New farm</h3>
    <input id="farmname" maxlength="24" value="Grameen Farm" />
    <button class="big primary" data-act="new">Start new farm</button>
    <h3>Graphics</h3>
    <div class="row">${["Low","Medium","High"].map((e,t)=>`<button class="${De.quality===t?"on":""}" data-act="quality:${t}">${e}</button>`).join("")}</div>
    <h3>Music & sound</h3>
    <div class="row"><button class="${De.music?"on":""}" data-act="audio:music">\u{1F3B5} Music ${De.music?"ON":"OFF"}</button><button class="${De.sfx?"on":""}" data-act="audio:sfx">\u{1F50A} Sounds ${De.sfx?"ON":"OFF"}</button></div>
    <p class="small">Low = fastest, no shadows. High = shadows from every tree. Music: Telangana folk-style flute and dappu, played live.</p>
  </div>`}var mw=new Qo;function Mx(){requestAnimationFrame(Mx);let n=Math.min(.05,mw.getDelta()),e=performance.now()/1e3;if(zn==="play"){let t=Ct||Ri;if(!t){if(rd+=n*De.speed,rd>=1){let a=Math.floor(rd);rd-=a,Bn(a),wx(a)}Bt===2?ww():ft?_w(n):yw(n,e),Hn&&Dw(n,e),Lw()}Ow(n,e),ad+=n,Re()!==Dp&&(Dp=Re(),fr(!1),pr(!1),ec()),ad>1.5&&!Ri&&!Ct&&!Hn&&Qa(),ad>1.5&&(ad=0,Zi(),fr(!1),pr(!1),_r(),Hp(),pi(),ic(),!t&&!Hn&&zi()),Bt!==2&&Sw(n);let i=Bt===2?{x:je.mapX,z:je.mapZ}:ft?x.tractor.position:x.player.position;x.focus&&(Bt===0?x.focus.value.set(i.x,ft?1.2:.4,i.z):x.focus.value.copy(x.camera.position));let s=Su(Math.floor(Dn()))>0,r=xp(n,i,s,x.camera.position);x.inside=Mr(x.player.position)&&!ft,x.roof.visible=!(x.inside&&Bt!==2),Ri||(x.tvOn=!1),gw(r,s)}else if(x.renderer){let t=e/25;x.camera.position.set(60+Math.cos(t)*150,55,40+Math.sin(t)*150),x.camera.lookAt(60,0,40),xp(n,{x:60,z:40},!1,x.camera.position)}x.renderer&&zg()}var Mr=n=>n.x>-12&&n.x<12&&n.z>-8&&n.z<8;function gw(n,e){let t=Dn(),i=Xt();ux(t>=5&&t<17?i===9?"festival":"day":t>=17&&t<20.5?"evening":"night");let s=ft?x.tractor.position:x.player.position,r=0;for(let a of["palm","mos"])if(lr(a)){let o=x.anchors[`pump_${a}`],l=Math.hypot(o.x-s.x,o.z-s.z);r=Math.max(r,ri(1-l/40,0,1))}dx({engine:ft,speed:Math.abs(Ut),load:ge().tractor.lowered,pump:r,rain:e,wind:ri(ge().weather.wind/60,0,1),day:n>.5,outdoors:!Mr(s),nearCattle:Math.hypot(s.x+24,s.z+20)<15})}function Hp(){if(x.valveWheels)for(let[n,e]of Object.entries(x.valveWheels))e.material.color.set(hd(n)?3054906:13840175)}var xw=[[-12.2,7.8,-1.2,8.2],[1.2,7.8,12.2,8.2],[-12.2,-8.2,-7.2,-7.8],[-4.8,-8.2,-1.2,-7.8],[1.2,-8.2,12.2,-7.8],[-12.2,-8.2,-11.8,8.2],[11.8,-8.2,12.2,.8],[11.8,3.2,12.2,8.2],[-27.2,-6.2,-16.8,-5.8],[-27.2,5.8,-16.8,6.2],[-27.2,-6.2,-26.8,6.2],[-12,-.1,-6.5,.1],[-4.5,-.1,-2.9,.1],[-3.12,0,-2.88,8],[4.88,-8,5.12,-2],[-10.6,4,-8.4,7],[-10.2,.1,-8.8,.8],[-2.1,-6.1,-1.1,-3.5],[4.3,-5.9,5,-3.7],[-2.9,5.8,-2.3,7.2],[5.2,6.9,12,8],[7.6,2.9,9.2,3.9],[10.9,.7,11.7,1.6],[8.7,-2.65,10.3,-1.9],[11.2,-6.4,11.8,-4.6]];function Np(n,e){for(let t of xw)if(n>t[0]-.3&&n<t[2]+.3&&e>t[1]-.3&&e<t[3]+.3)return!0;return!1}function Sx(){let n=En.x,e=En.y;return(en.KeyW||en.ArrowUp)&&(e=1),(en.KeyS||en.ArrowDown)&&(e=-1),(en.KeyA||en.ArrowLeft)&&(n=-1),(en.KeyD||en.ArrowRight)&&(n=1),[n,e]}function yw(n,e){let[t,i]=Sx(),s=Math.min(1,Math.hypot(t,i)),r=x.player;if(Hn&&s>.3&&(Hn=null,Oe("#work").classList.add("hidden"),Mi(r,Sr),he("Stopped working.",0),zi()),!Hn){if(s>.08){let a=s>.85||en.ShiftLeft,o=ge().player.energy<8,l=(a?6.5:3.2)*(o?.5:1)*s,c=Math.sin(je.yaw),h=Math.cos(je.yaw),u=-c*i+h*t,d=-h*i-c*t,f=Math.hypot(u,d)||1,p=r.position.x+u/f*l*n,b=r.position.z+d/f*l*n;Np(p,r.position.z)||(r.position.x=ri(p,-340,620)),Np(r.position.x,b)||(r.position.z=ri(b,-330,330));let g=Math.atan2(u,d)-r.rotation.y;g=Math.atan2(Math.sin(g),Math.cos(g)),r.rotation.y+=g*Math.min(1,n*12),fx+=n*(a?1.6:1),ki(r,a?"run":"walk",fx),e-px>(a?.28:.42)&&(px=e,rn.step(Mr(r.position)))}else ki(r,"idle",e);r.position.y=Mr(r.position)?.3:0,ge().player.x=r.position.x,ge().player.z=r.position.z,ge().player.ry=r.rotation.y}}var Ut=0,Mt={steer:0,gas:!1,brake:!1,cruise:!1,cruiseV:0,wheelId:null,a0:0,s0:0};function Fp(){let n=zn==="play"&&ft&&Bt!==2&&De.tctl==="wheel";if(document.body.classList.toggle("wheelpad",n),Oe("#drivepad").classList.toggle("hidden",!n),!n)return;let e=ge().tractor,t=e.hitch&&e.hitch!=="trailer";Oe("#lowerbtn").classList.toggle("hidden",!t),Oe("#lowerbtn").classList.toggle("on",!!e.lowered),Oe("#lowerbtn").innerHTML=t?e.lowered?`\u2B06 Raise<small>${an[e.hitch].name.split(" ")[0]}</small>`:`\u2B07 Lower<small>${an[e.hitch].name.split(" ")[0]}</small>`:"",Oe("#cruisebtn").classList.toggle("on",Mt.cruise)}function Rp(n){let e=Oe("#wheel").getBoundingClientRect();return Math.atan2(n.clientY-(e.top+e.height/2),n.clientX-(e.left+e.width/2))}function vw(){let n=Oe("#wheel");n.addEventListener("pointerdown",t=>{t.stopPropagation(),Mt.wheelId=t.pointerId,Mt.a0=Rp(t),Mt.s0=Mt.steer;try{n.setPointerCapture(t.pointerId)}catch{}}),n.addEventListener("pointermove",t=>{if(t.pointerId!==Mt.wheelId)return;let i=Rp(t)-Mt.a0;i=Math.atan2(Math.sin(i),Math.cos(i)),Mt.steer=ri(Mt.s0+i/(Math.PI*.75),-1,1),Math.abs(i)>1.2&&(Mt.a0=Rp(t),Mt.s0=Mt.steer)});let e=t=>{t.pointerId===Mt.wheelId&&(Mt.wheelId=null)};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e);for(let t of document.querySelectorAll("[data-pedal]")){let i=t.dataset.pedal,s=r=>{Mt[i]=r,t.classList.toggle("on",r)};t.addEventListener("pointerdown",r=>{r.preventDefault(),s(!0);try{t.setPointerCapture(r.pointerId)}catch{}});for(let r of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(r,()=>s(!1))}}vw();location.hash==="#debug"&&(window.__g={G:$a,W:x,drv:Mt,keys:en,runAction:n=>zp(n),people:si,ST:bp,cam:je});function _w(n){let e=ge().tractor,[t,i]=Sx(),s=e.lowered&&e.hitch?an[e.hitch].speed:e.hitch==="trailer"?7:8.5,r=en.KeyW||en.KeyS||en.KeyA||en.KeyD||en.ArrowUp||en.ArrowDown||en.ArrowLeft||en.ArrowRight;De.tctl==="wheel"&&!r?(Mt.wheelId===null&&(Mt.steer*=Math.exp(-n*2.5)),t=Mt.steer,e.fuel<=0&&(Mt.gas=!1,Mt.cruise=!1),Mt.brake?(Mt.cruise=!1,Ut>.3?Ut=Math.max(0,Ut-n*7):Ut+=(-.45*s-Ut)*Math.min(1,n*1.2)):Mt.gas?(Ut+=(s-Ut)*Math.min(1,n*.9),Mt.cruise&&(Mt.cruiseV=Ut)):Mt.cruise?Ut+=(Math.min(Mt.cruiseV,s)-Ut)*Math.min(1,n*1.5):Ut*=Math.exp(-n*.9)):(e.fuel<=0&&(i=0),Ut+=(i*s-Ut)*Math.min(1,n*(Math.abs(i)>.05?1.2:2.5)),en.Space&&(Ut*=.85)),e.ry-=Ut*Math.tan(t*.62)/2.4*n;for(let c of x.tractor.userData.steer)c.rotation.y=-t*.55;if(De.tctl==="wheel"){let c=Oe("#wheel");c&&(c.style.transform=`rotate(${t*135}deg)`)}let a=e.x+Math.sin(e.ry)*Ut*n,o=e.z+Math.cos(e.ry)*Ut*n;Np(a,o)?Ut=0:(e.x=ri(a,-340,620),e.z=ri(o,-330,330)),Qi();for(let c of x.tractor.userData.wheels)c.rotation.x+=Ut*n/.8;let l=x.tractor.userData.driver;ki(l,"idle",0),l.userData.legs.forEach(c=>c.rotation.x=-1.4),l.userData.arms.forEach(c=>c.rotation.x=-1.1),x.player.position.set(e.x,-50,e.z),ge().player.x=e.x-Math.cos(e.ry)*2,ge().player.z=e.z+Math.sin(e.ry)*2,e.lowered&&e.hitch&&Math.abs(Ut)>.4&&Mw()}function wx(n){if(!ft)return;let e=ge().tractor,t=(Math.abs(Ut)>.3?e.lowered&&e.hitch?an[e.hitch].fuel:.06:.015)*n*(1-ui.bonus("fuel")),i=e.fuel;e.fuel=Math.max(0,e.fuel-t),e.fuel===0&&i>0&&he("Tractor is out of diesel! Refuel at the farm drums or the petrol bunk.",3)}function Qi(){let n=ge().tractor;x.tractor.position.set(n.x,0,n.z),x.tractor.rotation.y=n.ry;for(let[e,t]of Object.entries(x.tractor.userData.impl))t.visible=n.hitch===e,e!=="trailer"&&e!=="harvester"&&(t.position.y=n.lowered?-.2:.3);x.tractor.userData.driver.visible=ft;for(let[e,t]of Object.entries(x.parked))t.visible=n.hitch!==e&&Wr(e)}function bw(){let n=ge().tractor,e=n.hitch==="harvester"?-2.8:2.6;return{x:n.x-Math.sin(n.ry)*e,z:n.z-Math.cos(n.ry)*e}}function Tx(n,e){for(let t of ge().plots){if(n<t.x||n>t.x+qt||e<t.z||e>t.z+qt)continue;let i=qt/8,s=Math.floor((n-t.x)/i),r=Math.floor((e-t.z)/i);return s<0||s>7||r<0||r>7?null:{p:t,k:r*8+s}}return null}var mx=0;function Mw(){let n=ge().tractor,e=n.hitch,t=bw(),i=performance.now(),s=(o,l=2)=>{i-mx>4e3&&(mx=i,he(o,l))};if(!Wr(e))return n.lowered=!1,Qi(),s(`The ${an[e].name} rental is over. Rent again at the showroom or buy it.`);let r=Tx(t.x,t.z),a=!1;if(Math.random()<.5&&e!=="sprayer"&&jg(t.x,t.z),r){let{p:o,k:l}=r;if(e==="cultivator"||e==="rotavator"){let c=Al(o,l,e==="rotavator"?2:1);c==="crop"?s(`${o.name} has a standing crop \u2013 raise the implement!`):c||(a=!0,xt("plough"),Ns(o)>=.8&&!o._told&&(o._told=!0,he(`${o.name}: ploughed \u2013 ready to sow.`,1)))}else if(e==="seeddrill"){let c=n.hopper;if(!c.crop||c.kg<=0)s("The seed drill hopper is empty \u2013 fill it at the store.");else{let h=Nu(o,l,c.crop),u=Du(tn[c.crop]);!h&&c.kg+1e-6>=u?(c.kg-=u,Fu(o,l,c.crop),a=!0,xt("sow")):h&&h!=="Already sown."&&s(h)}}else if(e==="sprayer"){let c=n.boom;!c.chem||c.L<6?s("The boom sprayer tank is empty \u2013 fill it at the store."):(o.stage==="Growing"||o.stage==="Ready")&&o.sown[l]&&(o._spr=o._spr||[],o._spr[l]!==Re()&&(o._spr[l]=Re(),c.L-=6,Uu(o)))}else e==="harvester"&&(Rl(o,l)>=0?(a=!0,xt("reap")):o.stage==="Growing"&&s(`${o.name} is not ready yet (${mn(o.growth)} grown).`));if(a){Zi();let c=Gu();c&&(xt("job_done"),he(`Job done! ${c.who} paid \u20B9${tt(c.reward)}.`,1))}}if(e==="sprayer"&&n.boom.chem&&n.boom.L>=3){for(let o of Ix(t.x,t.z,4.5))if(o.obj._boom!==Re()&&(o.obj._boom=Re(),n.boom.L-=3,tp(o.obj,o.kind==="palm",n.boom.chem),n.boom.L<3))break}}function Sw(n){en.KeyQ&&(je.yaw+=n*1.8),en.KeyZ&&(je.yaw-=n*1.8);let e=ft?x.tractor.position:x.player.position;if(Bt===1){let c=ft?2.6:Mr(e)?2:1.7;x.camera.position.set(e.x,c,e.z),x.camera.lookAt(e.x-Math.sin(je.yaw)*Math.cos(je.pitch-.3),c-Math.sin(je.pitch-.3),e.z-Math.cos(je.yaw)*Math.cos(je.pitch-.3)),x.player.visible=!1;return}if(x.player.visible=!ft,ft&&nn.id===null){let c=ge().tractor.ry+Math.PI-je.yaw;c=Math.atan2(Math.sin(c),Math.cos(c)),je.yaw+=c*Math.min(1,n*1.5)}let t=(ft?1.7:1)*je.dist*(Mr(e)?.75:1),i=(c,h)=>x.roofs.find(u=>c>u.x0-.4&&c<u.x1+.4&&h>u.z0-.4&&h<u.z1+.4),s=i(e.x,e.z),r=c=>[e.x+Math.sin(je.yaw)*Math.cos(je.pitch)*c,1.6+Math.sin(je.pitch)*c,e.z+Math.cos(je.yaw)*Math.cos(je.pitch)*c],[a,o,l]=r(t);for(let c=0;c<12;c++){let h=i(a,l);if(!h||h===s||o>h.y+6)break;t*=.8,[a,o,l]=r(t)}if(s&&(o=Math.min(o,s.y-.5)),Mr(e)&&!ft){let c=Math.min(1,...[[a,e.x,-11.5,11.5],[l,e.z,-7.5,7.5]].map(([h,u,d,f])=>h<d?(d-u)/(h-u):h>f?(f-u)/(h-u):1));c<1&&(a=e.x+(a-e.x)*c,l=e.z+(l-e.z)*c,o=Math.min(o,2.6))}x.camera.position.lerp(new C(a,o,l),Math.min(1,n*8)),x.camera.lookAt(e.x,1.4,e.z)}function ww(){x.camera.position.set(je.mapX,je.mapH,je.mapZ+je.mapH*.25),x.camera.lookAt(je.mapX,0,je.mapZ),x.player.visible=!ft}window.addEventListener("keydown",n=>{if(en[n.code]=!0,zn==="play"&&(n.code==="Escape"&&Rx(),!(Ct||Ri))){if(n.code==="KeyE"&&Gt&&!Hn){let e=Nx(Gt),t=e.find(i=>i.cls.includes("primary"))||e[0];t&&zp(t.id)}if(n.code==="KeyF"&&Up(),n.code==="KeyR"&&ft&&Fx(),n.code==="KeyC"&&Cx(),n.code==="KeyM"&&nc(),n.code==="Tab"&&(n.preventDefault(),Bp("overview")),/^Digit[1-9]$/.test(n.code)){let e=Dx(),t=+n.code.slice(5)-1;e[t]&&Zl(e[t])}}});window.addEventListener("keyup",n=>{en[n.code]=!1});window.addEventListener("wheel",n=>{zn!=="play"||Ct||Ri||(Bt===2?je.mapH=ri(je.mapH*(1+n.deltaY*.001),40,600):je.dist=ri(je.dist*(1+n.deltaY*.001),2.5,40))},{passive:!0});var tc=()=>Oe("#touch");function Tw(n){if(zn!=="play"||Ct||Ri)return;let e=n.clientX,t=n.clientY;Bt!==2&&e<innerWidth*.4&&En.id===null&&!(ft&&De.tctl==="wheel")?(En.id=n.pointerId,En.ox=e,En.oy=t,En.x=En.y=0,Ax(e,t,0,0)):nn.id===null?(nn.id=n.pointerId,nn.x=e,nn.y=t,nn.sx=e,nn.sy=t,nn.t=performance.now()):(Kr.d=Math.hypot(e-nn.x,t-nn.y),Kr.id=n.pointerId);try{tc().setPointerCapture(n.pointerId)}catch{}}function Ew(n){if(n.pointerId===En.id){let e=60*De.ui,t=(n.clientX-En.ox)/e,i=(n.clientY-En.oy)/e,s=Math.hypot(t,i);s>1&&(t/=s,i/=s),En.x=t,En.y=-i,Ax(En.ox,En.oy,t*e,i*e)}else if(n.pointerId===nn.id){let e=n.clientX-nn.x,t=n.clientY-nn.y;if(nn.x=n.clientX,nn.y=n.clientY,Bt===2){let i=je.mapH/innerHeight*1.2;je.mapX-=e*i,je.mapZ-=t*i}else je.yaw-=e*.006*De.sens,je.pitch=ri(je.pitch+t*.004*De.sens,-.2,1.35)}else if(n.pointerId===Kr.id){let e=Math.hypot(n.clientX-nn.x,n.clientY-nn.y),t=Kr.d/Math.max(20,e);Kr.d=e,Bt===2?je.mapH=ri(je.mapH*t,40,600):je.dist=ri(je.dist*t,2.5,40)}}function Ex(n){n.pointerId===En.id&&(En.id=null,En.x=En.y=0,Oe("#joy").style.display="none"),n.pointerId===nn.id&&(nn.id=null,Bt===2&&Math.hypot(n.clientX-nn.sx,n.clientY-nn.sy)<8&&performance.now()-nn.t<400&&Rw(n.clientX,n.clientY)),n.pointerId===Kr.id&&(Kr.id=null)}function Ax(n,e,t,i){let s=Oe("#joy");s.style.display="block",s.style.left=n+"px",s.style.top=e+"px",Oe("#knob").style.transform=`translate(${t}px,${i}px)`}tc().addEventListener("pointerdown",Tw);tc().addEventListener("pointermove",Ew);tc().addEventListener("pointerup",Ex);tc().addEventListener("pointercancel",Ex);document.addEventListener("click",n=>{let e=n.target.closest("[data-act]");!e||e.disabled||(n.preventDefault(),rn.click(),zp(e.dataset.act,e))});document.addEventListener("input",n=>{let e=n.target.dataset.set;e&&(De[e]=+n.target.value,_x())});window.grameenBack=Rx;function Rx(){return zn!=="play"?!1:Ri?(no(),!0):Ct?(cd(),!0):Hn?(Hn=null,Oe("#work").classList.add("hidden"),Mi(x.player,Sr),zi(),!0):Bt===2?(nc(),!0):!1}function nc(){if(Bt===2)Bt=0,kp=null,x.ring.visible=!1;else{Bt=2;let n=ft?x.tractor.position:x.player.position;je.mapX=n.x,je.mapZ=n.z,je.mapH=230}mi()}function Cx(){if(Bt===2)return nc();Bt=Bt===0?1:0,pi()}var gx=new Jo,Aw=new yi(new C(0,1,0),0);function Rw(n,e){gx.setFromCamera(new ae(n/innerWidth*2-1,-(e/innerHeight)*2+1),x.camera);let t=new C;if(!gx.ray.intersectPlane(Aw,t))return;let i=Lx(t.x,t.z,4.5);kp=i,i?(x.ring.visible=!0,x.ring.position.set(i.obj.x,.15,i.obj.z)):x.ring.visible=!1,zi()}var Px=[["Farmhouse",2,-13],["Garage / tractor",23.5,-7.5],["Stores",-13,-3],["Cattle shed",-24,-19],["Mosambi orchard",50,-10],["Mosambi pump",172,-10],["Oil palm",0,52],["Oil palm pump",190,50],["Leased land",-30,-100],["Neighbour fields",-100,-56],["Village",345,-58,Math.PI/2],["Rythu Vedika",436,-58,Math.PI/2]];function Cw(n){let[e,t,i,s=0]=Px[n],r=ft?x.tractor.position:x.player.position,a=Math.hypot(t-r.x,i-r.z),o=Math.round(a/(ft?6:1.3)/60)+1;if(Bn(o),ft){let l=ge().tractor;l.x=t,l.z=i-4,s&&(l.ry=-Math.PI/2),Qi(),wx(o)}else x.player.position.set(t,0,i);ge().player.x=t,ge().player.z=i,je.yaw=ft?ge().tractor.ry+Math.PI:s,nc(),he(`Travelled to ${e} (${o} min).`,0)}var vr=null;function Pw(n){if(!vr){vr={};for(let e of ge().palms){let t=Math.round((e.z-60)/7.8);(vr[t]=vr[t]||[]).push(e)}}return[...vr[n-1]||[],...vr[n]||[],...vr[n+1]||[]]}function Ix(n,e,t){let i=[];for(let s of ge().mos)(s.x-n)**2+(s.z-e)**2<t*t&&i.push({kind:"mos",obj:s});for(let s of Pw(Math.round((e-60)/7.8)))(s.x-n)**2+(s.z-e)**2<t*t&&i.push({kind:"palm",obj:s});return i}function Lx(n,e,t){let i=null,s=t*t;for(let r of Ix(n,e,t)){let a=(r.obj.x-n)**2+(r.obj.z-e)**2;a<s&&(s=a,i=r)}return i}var Iw=["fruit","opc","yard","fuel","rack","diesel","store","dealer","kirana"];function Lw(){if(Bt===2){Gt=kp,Ku(null);return}let n=ft?x.tractor.position:x.player.position,e=null,t=1e9,i=a=>{var o;return a?a.kind+(a.obj&&(a.obj.id||""))+((o=a.k)!=null?o:"")+(a.id||""):""};if(ft){for(let[l,c]of Object.entries(x.anchors)){let h=Math.hypot(c.x-n.x,c.z-n.z);h<11&&h<t&&Iw.includes(l)&&(t=h,e={kind:"anchor",id:l,obj:c})}let a=e||{kind:"tractor"},o=i(a)!==i(Gt);Gt=a,x.ring.visible=!1,Ku(null),o&&zi();return}for(let[a,o]of Object.entries(x.anchors)){let l=Math.hypot(o.x-n.x,o.z-n.z);l<2.6&&l<t&&(t=l,e={kind:"anchor",id:a,obj:o})}if(si.family){let a=si.family.position,o=Math.hypot(a.x-n.x,a.z-n.z);o<2.4&&o<t&&(t=o,e={kind:"family",obj:si.family})}if(si.ramulu){let a=si.ramulu.position,o=Math.hypot(a.x-n.x,a.z-n.z);o<2.4&&o<t&&(t=o,e={kind:"ramulu",obj:si.ramulu})}let s=Math.hypot(x.tractor.position.x-n.x,x.tractor.position.z-n.z);if(s<3.5&&s<t&&(t=s,e={kind:"tractor",obj:x.tractor}),e||(e=Lx(n.x,n.z,3.2)),!e){let a=Tx(n.x,n.z);a&&(e={kind:"tile",obj:a.p,k:a.k})}let r=i(e)!==i(Gt);Hn&&r||(Gt=e,Gt&&(Gt.kind==="mos"||Gt.kind==="palm")?(x.ring.visible=!0,x.ring.position.set(Gt.obj.x,.12,Gt.obj.z)):x.ring.visible=!1,Ku(Gt&&Gt.kind==="tile"?Gt.obj:null,Gt&&Gt.k),r&&!Hn&&zi())}var Dx=()=>Object.keys(gs).filter(n=>ge().tools[n]);function Zl(n){Sr=n,Mi(x.player,n==="hands"?null:n),ic(),zi()}function br(n){let e=ge().carry;return n==="can"?`${e.water.toFixed(0)} L`:n==="bag"?e.fert.id?`${e.fert.kg.toFixed(1)}kg ${qe[e.fert.id].name.split(" ")[0]}`:"empty":n==="seedbag"?e.seed.crop?`${e.seed.kg.toFixed(1)} ${tn[e.seed.crop].name}`:"empty":n==="sprayer"?e.spray.chem?`${e.spray.L.toFixed(0)} L`:"empty":""}function ic(){zn==="play"&&(Oe("#toolbar").classList.toggle("hidden",ft||Bt===2),Oe("#toolbar").innerHTML=Dx().map(n=>`<button class="tool ${Sr===n?"on":""}" data-act="tool:${n}" title="${gs[n].name}"><span>${gs[n].icon}</span><small>${br(n)||gs[n].name.split(" ")[0]}</small></button>`).join(""))}function fn(n,e,t,i,s,r,a){let o=ge(),l=nx(tx(t,n));if(e*=l.t,i=Math.round(i*l.t),s*=l.e,o.player.energy<s){he("!You are too tired. Eat a meal, have chai or sleep.",2);return}t&&gs[t]&&t!=="hands"?Mi(x.player,t):Mi(x.player,null),Hn={label:n,secs:e,t:0,anim:t,mins:i,energy:s,fn:r,sound:a,tick:0},Oe("#work").classList.remove("hidden"),Oe("#actions").innerHTML=""}function Dw(n,e){let t=Hn;if(t.t+=n,Gt&&(Gt.kind==="mos"||Gt.kind==="palm")){let i=Gt.obj.x-x.player.position.x,s=Gt.obj.z-x.player.position.z;x.player.rotation.y=Math.atan2(i,s)}if(ki(x.player,t.anim||"hands",e),t.sound&&e-t.tick>.55&&(t.tick=e,rn[t.sound]&&rn[t.sound]()),Oe("#work").innerHTML=`<b>${t.label}</b><span class="bar wide"><i style="width:${Math.min(100,t.t/t.secs*100)}%"></i></span><small>move to stop</small>`,t.t>=t.secs){Hn=null,Oe("#work").classList.add("hidden"),ge().player.energy=Math.max(0,ge().player.energy-t.energy),Bn(t.mins);let i=t.fn();i&&he(i,0);let s=Gu();s&&(xt("job_done"),he(`Job done! ${s.who} paid \u20B9${tt(s.reward)}.`,1)),Mi(x.player,Sr==="hands"?null:Sr),fr(!1),pr(!1),Zi(),_r(),Hp(),mi()}}var Ce=(n,e,t="")=>({id:n,label:e,cls:t});function Nx(n){if(!n)return[];let e=ge(),t=e.carry,i=l=>!!e.tools[l],s=(l,c,h,u)=>Ce(l,`${gs[c]?gs[c].icon+" ":""}${h}`,(Sr===c||u?"primary":"")+(i(c)||c==="hands"?"":" dim"));if(n.kind==="mos"||n.kind==="palm"){if(Bt===2)return[Ce("inspect","Details")];let l=n.obj,c=[];return n.kind==="mos"&&or(l)&&c.push(Ce("mharvest",`\u270B Pick fruit (${l.fruits})`,"primary")),n.kind==="palm"&&l.ripe.length&&c.push(s("pharvest","pole",`Cut ${l.ripe.length} ripe bunch${l.ripe.length>1?"es":""}`,!0)),c.push(s("pour","can",`Pour water (${t.water.toFixed(0)} L)`),s("weed","hoe","Weed the basin")),c.push(s("fert","bag",t.fert.id?`Apply ${qe[t.fert.id].name.split(" ")[0]}`:"Fertilize (bag empty)")),i("sprayer")&&c.push(s("tspray","sprayer",t.spray.chem?`Spray ${qe[t.spray.chem].name.split(" ")[0]}`:"Spray (tank empty)")),c.push(Ce("inspect","Details")),xx(c)}if(n.kind==="tile"){let l=n.obj,c=n.k,h=[],u=l.stage==="Growing"||l.stage==="Ready",d=l.owner!=="nbr";return!u&&l.soil[c]<1&&h.push(s("dig","hoe","Dig this patch")),l.soil[c]>=1&&!l.sown[c]&&l.stage!=="Ready"&&h.push(s("sowtile","seedbag",t.seed.crop?`Sow ${tn[t.seed.crop].name}`:"Sow (seed bag empty)")),l.stage==="Ready"&&l.sown[c]&&!l.cut[c]&&h.push(s("reap","sickle","Harvest this patch",!0)),l.stage==="Growing"&&(h.push(s("hoeweed","hoe","Hoe out weeds")),t.fert.id==="urea"&&h.push(s("topdress","bag","Top-dress urea")),i("sprayer")&&h.push(s("pspray","sprayer","Spray patch"))),h.push(s("fillcanal","can","Fill can from the channel")),d&&(!u&&Ns(l)<.8&&h.push(Ce("hiretill",`Hire tilling \u20B9${tt($t.tillService*l.acres)}`)),l.stage==="Ready"&&h.push(Ce("hireharvest",`Hire 6 for harvest \u20B9${tt(6*$t.wage)}`))),h.push(Ce("plotinfo",d?"Field details":"Whose field?")),xx(h)}if(n.kind==="family")return[Ce("talk","\u{1F4AC} Talk to Sujatha","primary"),Ce("askmeal","\u{1F35B} Ask for a meal"),...e.milked!==Re()&&!(e.sujTask&&e.sujTask.day===Re())?[Ce("sujmilk","\u{1F95B} Ask her to milk the buffalo")]:[]];if(n.kind==="ramulu")return[Ce("talkramulu","\u{1F4AC} Talk to Ramulu",id()?"":"primary"),...id()?[Ce("dlg:ramulu",e.contracts.some(l=>l.ramulu)?"\u{1F4CB} Today's job (assigned)":"\u{1F4CB} Give Ramulu a job","primary")]:[]];if(n.kind==="tractor"){if(ft){let l=[Ce("exit","Get out")];return e.tractor.hitch&&e.tractor.hitch!=="trailer"&&De.tctl!=="wheel"&&l.unshift(Ce("lower",e.tractor.lowered?`Raise ${an[e.tractor.hitch].name.split(" ")[0]}`:`Lower ${an[e.tractor.hitch].name.split(" ")[0]} \u2013 start work`,"primary")),l}return[Ce("drive","\u{1F69C} Drive tractor","primary"),Ce("tinfo","Tractor info")]}let r=n.id,a=(l,c,h=14)=>Math.hypot(x.tractor.position.x-l,x.tractor.position.z-c)<h,o=l=>ft?[...l,Ce("exit","Get out"),...e.tractor.hitch&&e.tractor.hitch!=="trailer"&&De.tctl!=="wheel"?[Ce("lower",e.tractor.lowered?"Raise implement":"Lower implement")]:[]]:l;if(r==="bed")return[Ce("sleep","Sleep till 6 AM (save)","primary"),Ce("nap","Nap 2 hours")];if(r==="stove")return[Ce("cook","Cook a meal (1 groceries)","primary")];if(r==="wardrobe")return[Ce("dlg:wardrobe","Change clothes","primary")];if(r==="computer")return[Ce("panel:overview","Open farm office","primary")];if(r==="tv")return[Ce("tv","\u{1F4FA} Watch Rythu news (30 min)","primary")];if(r==="pooja")return[Ce("pooja",e.poojaDay===Re()?"\u{1FA94} Deepam is lit":"\u{1FA94} Light the deepam","primary")];if(r==="swing")return[Ce("swing","\u{1F60C} Sit on the uyyala (30 min)","primary")];if(r==="fridge")return[Ce("fridge","\u{1F95B} Drink buttermilk","primary")];if(r==="tap_house"||r.startsWith("cistern_"))return[Ce("fillcan",`\u{1FAA3} Fill water can (${t.water.toFixed(0)}/15 L)`,"primary")];if(r==="cattle")return[Ce("milk",e.milked===Re()?"Already milked today":"\u{1F95B} Milk the buffalo","primary"),Ce("feed","\u{1F33E} Feed fodder")];if(r==="store"){let l=[],c=e.tractor;return a(-15.6,0)&&c.hitch==="trailer"&&l.push(Ce("loadtrailer",`Load produce into trailer (${Wa().toFixed(0)}/${bu} kg)`,"primary"),Ce("unloadtrailer","Unload trailer to store")),a(-15.6,0)&&c.hitch==="seeddrill"&&l.push(Ce("dlg:filldrill",`Fill seed drill (${c.hopper.kg.toFixed(0)} ${c.hopper.crop?tn[c.hopper.crop].name:""})`,"primary")),a(-15.6,0)&&c.hitch==="sprayer"&&l.push(Ce("dlg:fillboom",`Fill boom sprayer (${c.boom.L.toFixed(0)} L)`,"primary")),ft||(l.push(Ce("dlg:fillbag","\u{1F45C} Fill fertilizer bag",l.length?"":"primary"),Ce("dlg:fillseed","\u{1F331} Fill seed bag")),e.tools.sprayer&&l.push(Ce("dlg:fillspray","\u{1F4A8} Fill knapsack sprayer")),l.push(Ce("panel:store","Check stores"))),o(l)}if(r==="diesel")return o([Ce("refuel","Fill tractor from the drums","primary")]);if(r==="rack"){if(!a(26.5,-.6,13))return[Ce("noop","Bring the tractor here to hitch")];let l=[],c=e.tractor;c.hitch&&l.push(Ce("unhitch",`Unhitch ${an[c.hitch].name}`));for(let h of Object.keys(an))h!==c.hitch&&Wr(h)&&l.push(Ce(`hitch:${h}`,`Hitch ${an[h].name}`,"primary"));return l.length||l.push(Ce("noop","No implements \u2013 buy or rent at the showroom")),o(l)}if(r.startsWith("pump_")){let l=r.slice(5),c=e.pumps[l],h=[];return c.broken?h.push(Ce(`repair:${l}`,`Call mechanic \u20B9${tt($t.pumpRepair)}`,"primary")):h.push(Ce(`pump:${l}`,c.on?"\u23F9 Press STOP":"\u25B6 Press START","primary")),h.push(Ce(`pumppanel:${l}`,"Timer settings\u2026")),h}if(r.startsWith("valve_"))return[Ce(`valve:${r}`,hd(r)?"Close the valve":"Open the valve","primary")];if(r.startsWith("gate_")){let l=e.plots[+r.slice(5)];return[Ce(`gate:${r.slice(5)}`,l.gate?"Close canal gate":"Open canal gate","primary"),Ce("fillcanal","\u{1FAA3} Fill water can from canal")]}return r==="fruit"?o([Ce("sellat:fruit","Sell mosambi\u2026","primary")]):r==="opc"?o([Ce("sellat:opc","Sell oil palm FFB\u2026","primary")]):r==="yard"?o([Ce("sellat:yard","Sell grain & crops\u2026","primary")]):r==="fert"?[Ce("shop:fert","Buy fertilizer, seed, pesticide, tools\u2026","primary")]:r==="kirana"?o([Ce("shop:kirana","Buy groceries\u2026","primary"),Ce("sellat:dairy","Sell milk (dairy point)")]):r==="fuel"?o([Ce("fuelup","Fill tractor tank","primary"),Ce("shop:fuel","Buy diesel for the farm drums\u2026")]):r==="dealer"?o([Ce("dealer","Machinery \u2013 buy or rent\u2026","primary"),Ce("dlg:paint","Paint the tractor\u2026")]):r==="bank"?[Ce("panel:finance","Bank: loans & accounts","primary")]:r==="labour"?[Ce("panel:labour","Hire workers\u2026","primary")]:r==="vedika"?[Ce("dlg:jobs","Job board (neighbour fields)","primary"),Ce("advice","Ask the agriculture officer")]:r==="chai"?[Ce("chai","\u2615 Have a chai \u20B915","primary")]:[]}function xx(n){return n.sort((e,t)=>(t.cls.includes("primary")?1:0)-(e.cls.includes("primary")?1:0))}function hd(n){let e=ge();return n==="valve_mos"?e.pumps.mos.valves[0]:e.pumps.palm.valves[+n.slice(-1)]}var ps=n=>ge().tools[n]?!0:(he(`!You don't have a ${gs[n].name}. Buy one at the fertilizer shop.`,2),!1);function zp(n){let[e,t]=n.split(/:(.*)/s),i=ge(),s=Gt;switch(e){case"new":{let r=(Oe("#farmname").value||"Grameen Farm").trim();Ap(!0,r);return}case"load":Ap(!1,"",+t);return;case"quality":De.quality=+t,jr(),x.renderer&&he("Graphics quality applies after restarting the app.",0),zn==="menu"?ld():Gn();return;case"noop":return;case"tool":Zl(t);return;case"farm":Bp("overview");return;case"map":nc();return;case"cam":Cx();return;case"speed":De.speed=+t,jr(),pi();return;case"panel":Bp(t);return;case"tab":Ct=t,Gn();return;case"close":cd();return;case"closedlg":no();return;case"travel":Cw(+t);return;case"drive":case"exit":Up();return;case"lower":Fx();return;case"tinfo":pn("Tractor \u2013 45 HP",Vw());return;case"inspect":pn(s.kind==="mos"?`Mosambi ${s.obj.id}`:`Oil palm ${s.obj.id}`,zw(s));return;case"mharvest":fn(`Picking mosambi from ${s.obj.id}`,4,"pick",45,10,()=>{let r=Cu(s.obj);return r&&xt("pick_mos"),r?`Picked ${r.fruits} fruit = ${r.kg.toFixed(1)} kg (A ${r.a.toFixed(0)} \xB7 B ${r.b.toFixed(0)} \xB7 C ${r.c.toFixed(0)} kg) \u2192 crates at the store.`:"Nothing to pick."},"pick");return;case"pharvest":if(!ps("pole"))return;fn(`Cutting bunches on ${s.obj.id}`,4.5,"pole",15,7,()=>{let r=Lu(s.obj);return r&&xt("cut_ffb",r.bunches),rn.thud(),r?`Cut ${r.bunches} bunch(es) = ${r.kg.toFixed(1)} kg FFB \u2192 produce store. Sell within a day!`:"No ripe bunches."},"chop");return;case"pour":if(!ps("can"))return;if(i.carry.water<15)return he("!The can is empty. Fill it at a tap, cistern or the canal.",2);fn("Watering the basin",2.2,"can",8,2,()=>(i.carry.water-=15,xt("water_tree"),s.kind==="mos"?Ru(s.obj,15):Iu(s.obj,15),`Poured 15 L. Soil water now ${mn(s.obj.moisture)}.`),"pour");return;case"weed":if(!ps("hoe"))return;fn("Weeding the basin",3.2,"hoe",20,5,()=>{let r=s.obj.weeds;return s.obj.weeds=0,xt("weed"),`Basin weeded (weeds ${r.toFixed(0)}% \u2192 0%).`},"hoe");return;case"fert":if(!ps("bag"))return;if(!i.carry.fert.id||i.carry.fert.kg<=0)return he("!The fertilizer bag is empty \u2013 fill it at the store.",2);fn("Applying fertilizer in a ring",2.2,"bag",5,2,()=>{let r=Qf(s.obj,s.kind==="palm");return String(r).startsWith("!")||xt("fert_tree"),r},"sow");return;case"tspray":if(!ps("sprayer"))return;if(!i.carry.spray.chem)return he("!The knapsack sprayer is empty \u2013 fill it at the store.",2);fn("Spraying the tree",2.8,"sprayer",8,3,()=>ep(s.obj,s.kind==="palm"),"spray");return;case"dig":if(!ps("hoe"))return;fn("Digging the patch with the hoe",3.5,"hoe",45,6,()=>(Al(s.obj,s.k,1),xt("dig"),`Patch dug (${mn(Ns(s.obj))} of ${s.obj.id} ploughed). A tractor does this 30\xD7 faster.`),"hoe");return;case"hoeweed":if(!ps("hoe"))return;fn("Hoeing out weeds",3,"hoe",30,5,()=>(ip(s.obj),`Weeds in ${s.obj.id}: ${s.obj.weeds.toFixed(0)}%.`),"hoe");return;case"sowtile":{if(!ps("seedbag"))return;let r=i.carry.seed;if(!r.crop)return he("!The seed bag is empty \u2013 fill it at the input store.",2);let a=Nu(s.obj,s.k,r.crop);if(a)return he("!"+a,2);let o=Du(tn[r.crop]);if(r.kg+1e-6<o)return he(`!Not enough seed in the bag (need ${o.toFixed(2)}).`,2);fn(`Sowing ${tn[r.crop].name} by hand`,2.6,"seedbag",20,3,()=>(r.kg-=o,Fu(s.obj,s.k,r.crop),xt("sow"),r.kg<.001&&(r.crop=null),`Sown. ${mn(qr(s.obj))} of ${s.obj.id} sown.`),"sow");return}case"reap":if(!ps("sickle"))return;fn("Cutting the crop with the sickle",3.8,"sickle",50,7,()=>{var o;let r=((o=tn[s.obj.crop])==null?void 0:o.name)||"",a=Rl(s.obj,s.k);return a>=0&&xt("reap"),a>0?`Harvested ${a.toFixed(0)} kg ${r} \u2192 store.`:a===0?"Cut and stacked for the neighbour.":"Nothing to cut."},"cut");return;case"topdress":fn("Broadcasting urea",2,"bag",10,2,()=>i.carry.fert.kg<.703125?"!Bag is empty.":(i.carry.fert.kg-=.703125,sp(s.obj,.703125),`Top-dressed ${.703125.toFixed(1)} kg urea. Field N ${s.obj.n.toFixed(0)}.`),"sow");return;case"pspray":fn("Spraying the crop",2.5,"sprayer",15,3,()=>{let r=i.carry.spray;return!r.chem||r.L<4?"!Sprayer tank empty.":(r.L-=4,Uu(s.obj),r.L<1&&(r.chem=null),`Sprayed. Pest pressure ${s.obj.pest.toFixed(0)}%.`)},"spray");return;case"plotinfo":pn(s.obj.name,Hw(s.obj));return;case"hiretill":{let r=s.obj;if(!di($t.tillService*r.acres,"Leased land",`Tilling service ${r.id}`))return he("!Not enough cash.",2);Bn(120);for(let a=0;a<64;a++)Al(r,a,1);r._told=!0,Zi(),he(`A hired tractor ploughed ${r.name}. Ready to sow.`,1),zi();return}case"hireharvest":{let r=s.obj,a=6*$t.wage;if(!di(a,"Leased land",`Harvest labour ${r.id}`))return he("!Not enough cash for harvest wages.",2);Bn(240);let o=0;for(let l=0;l<64;l++){let c=Rl(r,l);c>0&&(o+=c)}Zi(),he(`The crew harvested ${o.toFixed(0)} kg \u2192 store.`,1),mi();return}case"sleep":{let r=Dn(),a=Math.round((r>=6?30-r:6-r)*60);Bn(a),i.player.energy=Math.min(100,40+a/60*9),fr(!1),pr(!1),Zi(),ec(),he(`Slept ${Math.round(a/60)} hours. Game saved. ${ni(Re())}.`,1),mi();return}case"nap":Bn(120),i.player.energy=Math.min(100,i.player.energy+20),mi(),he("Napped for 2 hours.",0);return;case"cook":if(vt("groceries")<1)return he("!No groceries. Buy some at the kirana store in the village.",2);fn("Cooking rice, dal and curry",3,"hands",40,0,()=>(jn("groceries",1),i.player.food=Math.min(100,i.player.food+55),xt("eat"),i.player.energy=Math.min(100,i.player.energy+10),"Ate a hot meal. Food +55."));return;case"askmeal":if(!jn("groceries",1))return he('Sujatha: "There is nothing in the kitchen \u2013 please bring groceries from the kirana."',2);Bn(30),i.player.food=Math.min(100,i.player.food+60),xt("eat"),i.player.energy=Math.min(100,i.player.energy+12),he("Sujatha served jonna rotte, pappu and pachi pulusu. Food +60.",1),pi();return;case"talk":Jl([{who:"sujatha",text:Bw()}],"Sujatha","");return;case"talkramulu":xt("talk_ramulu"),Jl([{who:"ramulu",text:Kw()}],"Ramulu","");return;case"ramulujob":{if(i.contracts.some(r=>r.ramulu))return;ku(t,1,1),i.contracts[i.contracts.length-1].ramulu=!0,xt("assign_ramulu"),no(),he(`Ramulu: "${Dn()<17?"I am going now, dora.":"I will start at 8 tomorrow, dora."}" (${Oi[t].name})`,1);return}case"sujmilk":i.sujTask={type:"milk",day:Re()},he(`Sujatha: "I'll do it \u2013 you look after the fields."`,0),zi();return;case"questtoggle":De.questMin=!De.questMin,jr(),pi();return;case"replay":{let r=Ja();r&&(cd(),Jl(r.intro,`Chapter ${Ei().ch+1} \xB7 ${r.title}`,r.te));return}case"fillcan":case"fillcanal":if(!ps("can"))return;if(e==="fillcanal"&&s.kind==="tile"&&!(s.obj.gate&&hs()))return he("!No water in the field channel \u2013 open the canal gate on a flowing day, or use a tap or cistern.",2);fn("Filling the water can",1.5,"can",3,0,()=>(i.carry.water=15,"Can full: 15 L."),"pour");return;case"milk":if(i.milked===Re())return he("The buffalo was already milked today.",0);fn("Milking the buffalo",3.5,"hands",25,3,()=>{i.milked=Re(),xt("milk");let r=5+(i.fedDay>=Re()-1?3:0)+ui.bonus("milkL");return Qt("milk",r),rn.moo(),`Milked ${r} L. Sell it at the dairy point (kirana) \u2013 it sours in a day.`});return;case"feed":fn("Feeding fodder",2,"hands",10,2,()=>(i.fedDay=Re(),xt("feed"),"The cattle are fed. Well-fed buffalo give more milk."));return;case"refuel":{let r=60-i.tractor.fuel,a=Math.min(r,vt("diesel"));if(Math.hypot(x.tractor.position.x-17.6,x.tractor.position.z)>12)return he("!Park the tractor next to the drums first.",2);if(a<=0)return he(r<=0?"Tank is full.":"!No diesel in the drums.",2);jn("diesel",a),i.tractor.fuel+=a,he(`Filled ${a.toFixed(1)} L. Tank ${i.tractor.fuel.toFixed(0)} L.`,1),pi();return}case"fuelup":{let r=60-i.tractor.fuel;if(Math.hypot(x.tractor.position.x-x.anchors.fuel.x,x.tractor.position.z-x.anchors.fuel.z)>14)return he("!Bring the tractor to the pump.",2);if(r<=0)return he("Tank is full.",0);if(!di(r*qe.diesel.buy,"General",`Diesel ${r.toFixed(0)} L (tractor)`))return he("!Not enough cash.",2);i.tractor.fuel=60,he(`Filled ${r.toFixed(1)} L diesel.`,1),pi();return}case"hitch":i.tractor.hitch=t,i.tractor.lowered=!1,Qi(),rn.thud(),he(`Hitched the ${an[t].name}. ${t==="trailer"?"Load produce at the store.":"Lower it with the green button when you are on the field."}`,1),mi();return;case"unhitch":i.tractor.hitch=null,i.tractor.lowered=!1,Qi(),rn.thud(),mi();return;case"loadtrailer":{let r=op();r>0&&xt("load_trailer"),he(r>0?`Loaded ${r.toFixed(0)} kg into the trailer. Drive to the village to sell.`:"Nothing to load (or the trailer is full).",r>0?1:0),Bn(Math.ceil(r/100)*2),_r(),mi();return}case"unloadtrailer":{let r=lp();he(`Unloaded ${r.toFixed(0)} kg into the store.`,0),_r(),mi();return}case"pump":{let r=i.pumps[t];r.on=!r.on,r.on&&xt("pump_on"),rn.switch(),r.on&&!i.power?he("Power cut \u2013 the motor will start when power returns.",2):he(r.on?"Motor started.":r.auto?`Motor stopped (the timer still runs ${r.t0}:00\u2013${r.t1}:00).`:"Motor stopped.",0),zi();return}case"repair":if(!di($t.pumpRepair,t==="mos"?"Mosambi":"Oil palm","Pump motor rewinding"))return he("!Not enough cash.",2);Bn(180),i.pumps[t].broken=!1,he("The mechanic rewound the motor. Pump works again.",1),zi();return;case"pumppanel":pn(t==="mos"?"Mosambi pump \u2013 starter panel":"Oil palm pump \u2013 starter panel",Op(t));return;case"pset":{let[r,a,o]=t.split("|"),l=i.pumps[r];a==="auto"?l.auto=!l.auto:l[a]=(l[a]+ +o+24)%24,ms(Op(r));return}case"valve":fn("Turning the valve wheel",1.6,"hands",3,1,()=>{if(t==="valve_mos")i.pumps.mos.valves[0]=!i.pumps.mos.valves[0];else{let r=+t.slice(-1);i.pumps.palm.valves[r]=!i.pumps.palm.valves[r]}return xt("valve"),hd(t)?"Valve opened \u2013 water flows to this block when the pump runs.":"Valve closed."});return;case"gate":fn("Lifting the canal gate",2,"hands",5,2,()=>{let r=i.plots[+t];return r.gate=!r.gate,Zi(),r.gate?Pl()?`${r.id} gate open. Water flows on your warabandi days.`:"Gate open, but the canal is closed this month.":`${r.id} gate closed.`});return;case"sellat":pn({fruit:"Fruit Centre",opc:"Oil Palm Collection Centre",yard:"Market Yard",dairy:"Dairy collection point"}[t],Pp(t));return;case"sellc":{let[r,a]=t.split("|"),o=cp(r);o&&Cp(r),o&&he(`Sold from the trailer for \u20B9${tt(o.net)} (no transport charge).`,1),ms(Pp(a)),_r();return}case"sells":{let[r,a]=t.split("|"),o=vt(r),l=Ll(r,o,!0);if(l){Cp(r);let c=o*$t.transportPerKg;On(-c,qe[r].ent||"General","Auto-rickshaw transport"),he(`Sold ${o.toFixed(0)} ${qe[r].unit} for \u20B9${tt(l.net-c)} after \u20B9${tt(c)} auto transport.`,1)}ms(Pp(a)),_r();return}case"sellgate":{let r=vt(t),a=Ll(t,r,!1);a&&Cp(t),a&&he(`Trader paid \u20B9${tt(a.net)} at the farm gate.`,1),Gn(),_r();return}case"shop":pn({kirana:"Kirana Store",fuel:"Petrol Bunk",fert:"Fertilizer, Seeds & Tools"}[t],Ip(t));return;case"buy":{let[r,a,o]=t.split("|"),l=hp(r,+a);he(l,0),o==="fert"&&l.startsWith("Bought")&&xt("buy_input"),ms(Ip(o));return}case"buytool":{let r=gs[t];if(i.tools[t])return;if(!di(r.price,"General",`Bought ${r.name}`))return he("!Not enough cash.",2);i.tools[t]=1,he(`Bought a ${r.name}. It is on your tool bar.`,1),ms(Ip("fert")),ic();return}case"dealer":pn("Tractor Showroom & Custom Hiring Centre",Lp());return;case"buymach":{let r=an[t];if(i.machines[t])return;if(!di(r.price,"General",`Bought ${r.name}`))return he(`!Need \u20B9${tt(r.price)}. Take a loan at the bank.`,2);i.machines[t]=!0,xt("rent_mach"),Qi(),he(`${r.name} delivered to your implement rack at the garage.`,1),ms(Lp());return}case"rentmach":{let r=an[t];if(Wr(t))return;if(!di(r.rent,"General",`Rented ${r.name} for the day`))return he("!Not enough cash.",2);i.rentals[t]=Re(),xt("rent_mach"),Qi(),he(`${r.name} rented until midnight \u2013 it is waiting at your implement rack.`,1),ms(Lp());return}case"loan":up(+t),Gn();return;case"repay":Dl(+t),Gn();return;case"hire":{let r=Oe("#hjob").value,a=+Oe("#hn").value,o=+Oe("#hd").value;ku(r,a,o),Gn();return}case"takejob":{let r=i.jobs.find(a=>a.id===t);r&&(r.taken=!0,xt("take_job"),he(`Accepted: ${r.title}. Due ${ni(r.due)}.`,1)),Ri&&ms($p()),Ct&&Gn();return}case"advice":xt("advice"),pn("Agriculture Extension Officer (AEO)",Ww());return;case"chai":if(!di(15,"Household","Chai"))return;Bn(15),i.player.energy=Math.min(100,i.player.energy+8),xt("chai"),he(kw(),0),pi();return;case"dlg":Nw(t);return;case"fill":Fw(t);return;case"wear":{let[r,a]=t.split("|");i.custom[r]=+a,Kl(),Ri&&ms(Wp()),Ct&&Gn();return}case"paint":{let r=+t;if(i.custom.tractor===r)return;if(!di(6e3,"General","Tractor repainting"))return he("!Painting costs \u20B96,000.",2);i.custom.tractor=r,Kl(),he("The workshop repainted your tractor.",1),ms(Ox());return}case"housepaint":{if(i.custom.walls===+t)return;if(!di(9e3,"Household","House painting"))return he("!Painting the house costs \u20B99,000.",2);i.custom.walls=+t,Kl(),he("The painters finished \u2013 the house looks new!",1),Gn();return}case"signname":{let r=(Oe("#signin").value||i.name).trim().slice(0,24);i.custom.sign=r,Kl(),he("New farm name board painted.",1),Gn();return}case"solar":if(i.upgrades.solar)return;if(!di(185e3,"General","Solar pump panels (after PM-KUSUM subsidy)"))return he("!Need \u20B91,85,000 (after subsidy).",2);i.upgrades.solar=!0,he("Solar panels installed: your pumps run 9 AM\u20134 PM even in power cuts.",1),Gn();return;case"audio":t==="music"?De.music=!De.music:t==="sfx"?De.sfx=!De.sfx:(De.music&&De.sfx?De.music=!1:De.sfx?De.sfx=!1:De.music=De.sfx=!0,he(De.music?"Music and sounds on.":De.sfx?"Music off \u2013 sounds on.":"All sound off.",0)),_x(),zn==="menu"?ld():(Gn(),pi());return;case"tctl":De.tctl=De.tctl==="wheel"?"joy":"wheel",jr(),Fp(),Gn(),he(De.tctl==="wheel"?"Tractor: steering wheel and pedals.":"Tractor: joystick.",0);return;case"cruise":Mt.cruise=!Mt.cruise,Mt.cruiseV=Math.abs(Ut)>.5?Ut:ge().tractor.lowered&&ge().tractor.hitch?an[ge().tractor.hitch].speed:4,Fp();return;case"tv":x.tvOn=!0,Bn(30),i.player.energy=Math.min(100,i.player.energy+3),pn("T-News Telangana \xB7 Rythu programme",$w());return;case"pooja":if(i.poojaDay===Re())return he("The deepam is already burning today.",0);fn("Lighting the deepam and praying",2.5,"hands",10,0,()=>(i.poojaDay=Re(),xt("pooja"),i.player.energy=Math.min(100,i.player.energy+6),rn.pick(),"You lit the deepam. A calm start \u2013 energy +6."));return;case"swing":x.swing.userData.push=!0,fn("Resting on the uyyala",3,"idle",30,0,()=>(i.player.energy=Math.min(100,i.player.energy+12),"Rested on the swing for half an hour. Energy +12."));return;case"fridge":vt("milk")>=.5?(jn("milk",.5),i.player.food=Math.min(100,i.player.food+12),i.player.energy=Math.min(100,i.player.energy+5),he("Cold majjiga (buttermilk) with curry leaves and ginger. Food +12.",1)):(i.player.energy=Math.min(100,i.player.energy+2),he("Only cold water \u2013 milk the buffalo for buttermilk.",0)),Bn(5),pi();return;case"sens":De.sens=ri(+(De.sens+ +t).toFixed(1),.4,2.5),jr(),Gn();return;case"save":Ux(+t),Gn();return;case"loadslot":Ap(!1,"",+t);return;case"quit":ec(),cd(),ft&&Up(),ld();return;case"uisize":De.ui=ri(+(De.ui+ +t).toFixed(2),.7,1.5),jr(),document.documentElement.style.setProperty("--ui",De.ui),Gn();return;case"help":pn("How to play",Xw());return}}function Cp(n){xt("sell_any"),n.startsWith("ffb")?xt("sell_ffb"):n.startsWith("mosambi")?xt("sell_mos"):n!=="milk"&&xt("sell_crop")}function Up(){let n=ge().tractor;if(Object.assign(Mt,{steer:0,gas:!1,brake:!1,cruise:!1}),ft)ft=!1,Ut=0,n.lowered=!1,Qi(),x.player.position.set(n.x-Math.cos(n.ry)*2,0,n.z+Math.sin(n.ry)*2);else{if(Math.hypot(x.tractor.position.x-x.player.position.x,x.tractor.position.z-x.player.position.z)>4)return he("Walk up to the tractor first.",0);ft=!0,Hn=null,Oe("#work").classList.add("hidden"),je.yaw=n.ry+Math.PI,Qi(),rn.switch()}Gt=null,mi()}function Fx(){let n=ge().tractor;if(!n.hitch||n.hitch==="trailer")return he("No working implement hitched.",0);if(!n.lowered&&!Wr(n.hitch))return he("!The rental period is over. Rent it again at the showroom.",2);n.lowered=!n.lowered,Qi(),rn.thud(),he(n.lowered?`${an[n.hitch].name} working \u2013 drive slowly over the field (max ${Math.round(an[n.hitch].speed*3.6)} km/h).`:"Implement raised.",0),mi()}function Nw(n){let e=ge(),t=e.carry;n==="fillbag"?pn("Fill fertilizer bag (25 kg)",`<p>Bag now: ${t.fert.id?`${t.fert.kg.toFixed(1)} kg ${qe[t.fert.id].name}`:"empty"}. Choosing another fertilizer returns the rest to the store.</p>`+["urea","dap","mop","micro"].filter(i=>qe[i]).map(i=>`<button class="wide" data-act="fill:bag|${i}">${qe[i].name}<small>In store ${vt(i).toFixed(1)} kg \xB7 ${qe[i].desc||""}</small></button>`).join("")):n==="fillseed"?pn("Fill seed bag",`<p>Bag now: ${t.seed.crop?`${t.seed.kg.toFixed(1)} ${qe[tn[t.seed.crop].seed].unit} ${tn[t.seed.crop].name}`:"empty"}.</p>`+Object.entries(tn).map(([i,s])=>`<button class="wide ${s.months.includes(Xt())?"":"dim"}" data-act="fill:seed|${i}">${s.name} \u2013 ${s.seedPerAcre} ${qe[s.seed].unit}/acre<small>In store ${vt(s.seed).toFixed(1)} \xB7 sow in ${s.months.map(r=>ar[r]).join(", ")} \xB7 ${s.days} days</small></button>`).join("")+'<p class="small">Buy seed at the Fertilizer & Seeds shop in the village.</p>'):n==="fillspray"?pn("Fill knapsack sprayer (16 L)",["insecticide","fungicide"].map(i=>`<button class="wide" data-act="fill:spray|${i}">${qe[i].name}<small>${qe[i].desc||""} \xB7 uses 0.25 ${qe[i].unit} per tank \xB7 in store ${vt(i).toFixed(2)}</small></button>`).join("")):n==="filldrill"?pn("Fill seed drill hopper",Object.entries(tn).map(([i,s])=>`<button class="wide ${s.months.includes(Xt())?"":"dim"}" data-act="fill:drill|${i}">${s.name}<small>In store ${vt(s.seed).toFixed(1)} ${qe[s.seed].unit} \xB7 ${s.seedPerAcre}/acre</small></button>`).join("")):n==="fillboom"?pn("Fill boom sprayer (400 L)",["insecticide","fungicide"].map(i=>`<button class="wide" data-act="fill:boom|${i}">${qe[i].name}<small>Uses 2 ${qe[i].unit} per 400 L tank \xB7 in store ${vt(i).toFixed(2)}</small></button>`).join("")):n==="wardrobe"?pn("Wardrobe",Wp()):n==="ramulu"?pn("Give Ramulu a job",Zw()):n==="paint"?pn("Workshop \u2013 tractor paint",Ox()):n==="jobs"&&pn("Rythu Vedika \u2013 job board",$p())}function Fw(n){let[e,t]=n.split("|"),i=ge(),s=i.carry;if(e==="bag"){s.fert.id&&s.fert.id!==t&&(Qt(s.fert.id,s.fert.kg),s.fert={id:null,kg:0});let r=s.fert.id===t?s.fert.kg:0,a=Math.min(25-r,vt(t));if(a<=0)return he(r?"The bag is already full.":`!No ${qe[t].name} in store \u2013 buy it in the village.`,2);jn(t,a),s.fert={id:t,kg:r+a},he(`Bag filled: ${s.fert.kg.toFixed(1)} kg ${qe[t].name}.`,1),i.tools.bag&&Zl("bag")}else if(e==="seed"){let r=tn[t].seed;s.seed.crop&&s.seed.crop!==t&&(Qt(tn[s.seed.crop].seed,s.seed.kg),s.seed={crop:null,kg:0});let a=s.seed.crop===t?s.seed.kg:0,o=Math.min(30-a,vt(r));if(o<=0)return he(a?"The seed bag is already full.":`!No ${qe[r].name} in store \u2013 buy it in the village.`,2);jn(r,o),s.seed={crop:t,kg:a+o},he(`Seed bag: ${s.seed.kg.toFixed(1)} ${qe[r].unit} ${tn[t].name}.`,1),i.tools.seedbag&&Zl("seedbag")}else if(e==="spray"){if(!jn(t,.25))return he(`!Need 0.25 ${qe[t].unit} of ${qe[t].name} in store.`,2);s.spray={chem:t,L:16},he(`Sprayer filled with ${qe[t].name} mix (16 L).`,1),Zl("sprayer")}else if(e==="drill"){let r=i.tractor,a=tn[t].seed;r.hopper.crop&&r.hopper.crop!==t&&(Qt(tn[r.hopper.crop].seed,r.hopper.kg),r.hopper={crop:null,kg:0});let o=r.hopper.crop===t?r.hopper.kg:0,l=Math.min(Vf-o,vt(a));if(l<=0)return he(`!No ${qe[a].name} in store.`,2);jn(a,l),r.hopper={crop:t,kg:o+l},he(`Seed drill hopper: ${r.hopper.kg.toFixed(0)} ${qe[a].unit} ${tn[t].name}.`,1)}else if(e==="boom"){if(!jn(t,2))return he(`!Need 2 ${qe[t].unit} of ${qe[t].name} in store.`,2);i.tractor.boom={chem:t,L:Wf},he(`Boom sprayer filled (400 L ${qe[t].name} mix).`,1)}rn.pour(),no(),ic()}function Uw(){let n=ur({shirt:12720219,lower:12720219,sari:!0,skin:9067066});n.position.set(8.5,.3,6.2),x.scene.add(n),si.family=n;let e=[16119285,2001125,16635957,9315498,4431943,16740419,7162945,2533018],t=[[350,-58],[372,-58],[392,-58],[414,-58],[436,-58],[345,-70],[368,-70],[450,-72],[462,-54],[478,-58],[390,-70]];for(let s=0;s<10;s++){let r=s%3===0,a=ur({shirt:e[s%8],lower:r?e[(s+3)%8]:s%2?3043248:16447210,sari:r,towel:!r&&s%4===1?16777215:0,skin:[10251077,9067066,11566422][s%3]}),o=t[s%t.length];a.position.set(o[0],0,o[1]),Object.assign(a.userData,{goal:null,wait:Math.random()*4,spots:t}),x.scene.add(a),si.villagers.push(a)}let i=ur({shirt:15262936,lower:16447210,towel:12986408,skin:8015408,age:"old",build:.92});Ul(i,{towelIdx:2,lowerIdx:0}),i.position.set(-20,0,-15),x.scene.add(i),si.ramulu=i;for(let s=0;s<6;s++){let r=ur({shirt:e[(s+2)%8],lower:s%2?3043248:16447210,sari:s%3===2,towel:s%3===2?0:16777215});r.visible=!1,x.scene.add(r),si.workers.push(r)}}function eo(n,e,t,i,s,r){let a=e-n.position.x,o=t-n.position.z,l=Math.hypot(a,o);if(l<.4)return!0;let c=Math.min(l,s*i);return n.position.x+=a/l*c,n.position.z+=o/l*c,n.rotation.y=Math.atan2(a,o),ki(n,"walk",r,s/1.3),!1}var to=n=>n==="ffb"?"pole":n.startsWith("weed")?"hoe":n.startsWith("spray")?"sprayer":n.startsWith("fert")?"bag":"pick";function Ow(n,e){if(zn!=="play")return;let t=Dn(),i=ft?x.tractor.position:x.player.position,s=si.family;if(s){let o=t>=6&&t<9||t>=18&&t<21,l=ge().sujTask&&ge().sujTask.day===Re()?ge().sujTask:null,c=o?[8.5,5]:t>=21||t<6?[-7.5,4]:t<13?[-3,-15]:[-8,-11];if(l){if(c=[-24,-15.4],eo(s,c[0],c[1],n,1.4,e)&&(s.rotation.y=Math.PI,ki(s,"hands",e),l.t=(l.t||0)+n,l.t>6)){let h=ge();if(h.sujTask=null,h.milked!==Re()){h.milked=Re();let u=5+(h.fedDay>=Re()-1?3:0)+ui.bonus("milkL");Qt("milk",u),xt("milk"),he(`Sujatha milked the buffalo: ${u} L in the store.`,1)}}s.position.y=0}else{let h=eo(s,c[0],c[1],n,1.1,e);s.position.y=Mr(s.position)?.3:0;let u=!o&&t>=9&&t<13;h?(Mi(s,u?"hoe":null),ki(s,o?"hands":u?"hoe":"idle",e)):s.userData.toolId&&Mi(s,null)}}let r=si.ramulu;if(r){let o=t>=8&&t<17?(ge().contracts.find(c=>c.ramulu)||{}).job:null,l=r.userData;if(o){let c=o.includes("palm")||o==="ffb"?ge().palms:ge().mos;if((!l.tree||l.jobId!==o)&&(l.jobId=o,l.tree=c[Math.floor(Math.random()*c.length)],l.work=0,Mi(r,to(o)==="pick"?null:to(o))),eo(r,l.tree.x+1.2,l.tree.z+1.2,n,1.8,e)&&(l.work+=n,r.rotation.y=Math.atan2(l.tree.x-r.position.x,l.tree.z-r.position.z),ki(r,to(o),e),l.work>9)){let h=c.filter(u=>Math.abs(u.x-l.tree.x)<14&&Math.abs(u.z-l.tree.z)<14);l.tree=h[Math.floor(Math.random()*h.length)],l.work=0}}else{l.jobId&&(l.jobId=null,l.tree=null,Mi(r,null));let c=t>=5&&t<8?[-25.5,-15.2]:[-19.5,-14.5];eo(r,c[0],c[1],n,1.6,e)&&(r.rotation.y=t>=5&&t<8?Math.PI:2.6,ki(r,t>=5&&t<8?"hands":"idle",e))}}if(Math.hypot(i.x-400,i.z+64)<260)for(let o of si.villagers){let l=o.userData;if(l.wait>0){l.wait-=n,ki(o,"idle",e);continue}if(!l.goal){let c=l.spots[Math.floor(Math.random()*l.spots.length)];l.goal=[c[0]+(Math.random()-.5)*6,c[1]+(Math.random()-.5)*4]}eo(o,l.goal[0],l.goal[1],n,1.2,e)&&(l.goal=null,l.wait=2+Math.random()*8)}let a=[];if(t>=8&&t<17){for(let o of ge().contracts)if(!o.ramulu)for(let l=0;l<o.workers&&a.length<6;l++)a.push(o.job)}si.workers.forEach((o,l)=>{let c=a[l];o.visible=!!c;let h=o.userData;if(!c){h.tree=null,h.placed=!1;return}let u=c.includes("palm")||c==="ffb"?ge().palms:ge().mos;if((!h.tree||h.jobId!==c)&&(h.jobId=c,h.tree=u[Math.floor(Math.random()*u.length)],h.placed||(o.position.set(h.tree.x+3,0,h.tree.z-2),h.placed=!0),h.work=0,Mi(o,to(c)==="pick"?null:to(c))),eo(o,h.tree.x+1.2,h.tree.z+1.2,n,1.4,e)&&(h.work+=n,o.rotation.y=Math.atan2(h.tree.x-o.position.x,h.tree.z-o.position.z),ki(o,to(c),e),h.work>8)){let d=u.filter(f=>Math.abs(f.x-h.tree.x)<14&&Math.abs(f.z-h.tree.z)<14);h.tree=d[Math.floor(Math.random()*d.length)],h.work=0}})}function Bw(){let n=ge(),e=[],t=n.mos.filter(r=>r.moisture<.3).length,i=n.palms.filter(r=>r.moisture<.3).length,s=n.palms.reduce((r,a)=>r+a.ripe.length,0);return n.player.food<35&&e.push("You have not eaten properly today. Sit, I will serve you something hot."),i>50&&e.push(`Ramulu said ${i} palms in the plantation look thirsty. Did the motor run today?`),t>40&&e.push(`The mosambi basins near the road are dry \u2013 ${t} trees. Check the valve.`),s>40&&e.push(`There are many orange bunches on the palms (${s}). The collection centre weighs FFB until 6 PM.`),vt("groceries")<3&&e.push("Rice and dal are almost finished. Please bring groceries from the kirana."),n.loan>35e4&&e.push("The bank loan keeps growing. Let us sell the fruit before prices fall."),Xt()===9&&e.push("Bathukamma is coming! The girls are collecting tangedu and gunugu flowers."),n.milked!==Re()&&e.push("The buffalo is waiting to be milked. The dairy point pays well for fresh milk."),e.push("Our elders always said: the land gives back what you give it.","Ask the officer at the Rythu Vedika before buying expensive pesticides.","The children want to ride in the tractor-trailer to the santha this week."),e[Math.floor(Math.random()*Math.min(e.length,3))]}function kw(){let n=["mosambi_a","ffb","maize","groundnut","cotton","tomato"].filter(s=>qe[s]),e=n[Math.floor(Math.random()*n.length)],t=L.pmul&&L.pmul[e]||1,i=t>1.08?"going up nicely":t<.93?"very low \u2013 better wait":"steady";return`Chai-wallah: "${qe[e].name} prices are ${i} this week \u2013 \u20B9${Fs(e).toFixed(1)} at the centre."`}function Ux(n){try{localStorage.setItem(Ql(n),JSON.stringify(ge())),he(n===0?"Autosaved.":`Saved to slot ${n}.`,n===0?-1:1)}catch(e){he("Save failed: "+e.message,3)}}function ec(){zn==="play"&&Ux(0)}window.grameenSave=ec;document.addEventListener("visibilitychange",()=>{document.hidden&&ec()});function Ot(n){return String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}var mn=n=>`${Math.round(n*100)}%`;function Ai(n,e=100,t=""){return`<span class="bar ${t}"><i style="width:${ri(n/e*100,0,100)}%"></i></span>`}function he(n,e=0){if(e<0)return;n=String(n),n.startsWith("!")&&(n=n.slice(1),e=Math.max(e,2),rn.bad());let t=document.createElement("div");for(t.className="toast l"+e,t.textContent=n,Oe("#toasts").prepend(t);Oe("#toasts").children.length>4;)Oe("#toasts").lastChild.remove();setTimeout(()=>t.classList.add("fade"),4200),setTimeout(()=>t.remove(),5e3)}function mi(){pi(),zi(),ic(),Fp()}var Gw=n=>/thunder|storm/i.test(n)?"\u26C8\uFE0F":/heavy rain/i.test(n)?"\u{1F327}\uFE0F":/rain|shower|drizzle/i.test(n)?"\u{1F326}\uFE0F":/cloud|overcast/i.test(n)?"\u26C5":/haze|mist|fog/i.test(n)?"\u{1F32B}\uFE0F":Dn()>18.5||Dn()<5.5?"\u{1F319}":"\u2600\uFE0F";function pi(){if(zn!=="play")return;let n=ge(),e=n.weather,t=`<div class="clockrow"><span class="clock">${_u(n.min)}</span><span class="wxi">${Gw(e.cond)}</span><span class="temp">${jf().toFixed(0)}\xB0</span></div>
   <div class="date">${ni(Re())} \xB7 ${rp()} \xB7 ${ap()} karte${n.power?"":' \xB7 <b class="warn">\u26A1 Power cut</b>'}</div>`;if(ft){let i=n.tractor;t+=`<div class="dash"><b>${Math.abs(Ut*3.6).toFixed(0)}</b> km/h <span class="fuel">\u26FD ${Ai(i.fuel,60,i.fuel<8?"low":"gold")}</span>${i.hitch?`<span class="chip ${i.lowered?"ok":""}">${an[i.hitch].name.split(" ")[0]}${i.hitch==="trailer"?` \xB7 ${Wa().toFixed(0)} kg`:i.lowered?" \xB7 WORKING":" \xB7 raised"}</span>`:""}${i.hitch==="seeddrill"?`<span class="chip">\u{1F331} ${i.hopper.kg.toFixed(0)}</span>`:""}${i.hitch==="sprayer"?`<span class="chip">\u{1F4A7} ${i.boom.L.toFixed(0)} L</span>`:""}</div>`}Oe("#hud-left").innerHTML=t+Yw(),Oe("#hud-mid").innerHTML=`<div class="cash"><span>\u20B9</span>${tt(n.cash)}</div><div class="stats"><span title="Energy">\u26A1${Ai(n.player.energy,100,n.player.energy<25?"low":"gold")}</span><span title="Food">\u{1F35B}${Ai(n.player.food,100,n.player.food<25?"low":"")}</span></div>`,Oe("#hud-right").innerHTML=`<div class="seg">${[1,5,20].map(i=>`<button class="${De.speed===i?"on":""}" data-act="speed:${i}">${i}\xD7</button>`).join("")}</div>
   <button class="ic" data-act="audio:cycle" title="Music / sound">${De.music?"\u{1F50A}":De.sfx?"\u{1F509}":"\u{1F507}"}</button><button class="ic" data-act="cam" title="Camera">${Bt===1?"\u{1F441}":"\u{1F3A5}"}</button><button class="ic ${Bt===2?"on":""}" data-act="map" title="Map">\u{1F5FA}\uFE0F</button><button class="farm" data-act="farm">\u{1F4F1} FARM</button>`}function zi(){if(zn!=="play")return;let n=Gt,e="";Bt===2?(e=`<div class="card"><b>Map</b><br><small>Drag to pan, pinch to zoom, tap a tree to inspect.</small><div class="places">${Px.map((t,i)=>`<button data-act="travel:${i}">${t[0]}</button>`).join("")}</div></div>`,n&&(e+=yx(n))):n&&(e=yx(n)),Oe("#card").innerHTML=e,Oe("#actions").innerHTML=Hn?"":Nx(n).map(t=>`<button class="act ${t.cls}" data-act="${t.id}">${t.label}</button>`).join("")}function yx(n){var e;if(n.kind==="mos"){let t=n.obj;return`<div class="card"><b>Mosambi ${t.id}</b> \xB7 ${(t.age/365).toFixed(1)} yrs<br>${Au(t)}${Bi(t)?` \xB7 ${t.fruits} fruit @ ${t.fw.toFixed(0)} g`:""}<br>Health ${Ai(t.health)} Water ${Ai(t.moisture,1,t.moisture<.3?"low":"blue")}<br>Weeds ${Ai(t.weeds,100,"low")}${t.psylla>10?' <b class="warn">Psylla</b>':""}${t.canker>10?' <b class="warn">Canker</b>':""}</div>`}if(n.kind==="palm"){let t=n.obj;return`<div class="card"><b>Oil palm ${t.id}</b> \xB7 ${(t.age/365).toFixed(1)} yrs<br>Ripe bunches: <b>${t.ripe.length}</b>${t.ripe.some(i=>i>7)?' <b class="warn">over-ripe</b>':""} \xB7 developing ${t.bunches.length}<br>Health ${Ai(t.health)} Water ${Ai(t.moisture,1,t.moisture<.3?"low":"blue")}<br>Weeds ${Ai(t.weeds,100,"low")}${t.beetle>10?' <b class="warn">Beetle</b>':""}</div>`}if(n.kind==="tile"){let t=n.obj,i=n.k,s=t.cut[i]?"Stubble (harvested)":t.sown[i]?t.stage==="Ready"?"Ripe \u2013 harvest":`${((e=tn[t.crop])==null?void 0:e.name)||"Crop"} ${mn(t.growth)}`:["Unploughed","Ploughed","Fine tilth (rotavated)"][t.soil[i]],r=ge().jobs.find(a=>a.plot===t.id);return`<div class="card"><b>${t.name}</b> \xB7 patch ${String.fromCharCode(65+i%8)}${Math.floor(i/8)+1}<br>This patch: <b>${s}</b><br>Ploughed ${mn(Ns(t))} \xB7 sown ${mn(qr(t))} \xB7 weeds ${t.weeds.toFixed(0)}%${r?`<br><b class="ok">Job: ${Ot(r.title)} \u2013 \u20B9${tt(r.reward)}${r.taken?"":" (accept at Rythu Vedika)"}</b>`:""}</div>`}if(n.kind==="tractor"){let t=ge().tractor;return`<div class="card"><b>Tractor</b> \xB7 Diesel ${t.fuel.toFixed(1)} L \xB7 ${t.hitch?an[t.hitch].name:"no implement"}</div>`}if(n.kind==="ramulu"){let t=ge().contracts.find(i=>i.ramulu);return`<div class="card"><b>Ramulu</b> \xB7 farmhand<br><small>${t?`Today: ${Oi[t.job].name}`:"Waiting for work near the shed"}</small></div>`}if(n.kind==="family"){let t=Dn();return`<div class="card"><b>Sujatha</b> (your wife)<br><small>${t>=6&&t<9||t>=18&&t<21?"Cooking in the kitchen":"Working around the house"}</small></div>`}if(n.kind==="anchor"){let t=n.id,i=n.obj.te?`<br><span class="te">${n.obj.te}</span>`:"";if(t.startsWith("pump_")){let s=t.slice(5),r=ge().pumps[s];return`<div class="card"><b>${n.obj.name}</b><br>${r.broken?'<b class="warn">Motor burnt out</b>':lr(s)?'<b class="ok">RUNNING</b>':"Stopped"} \xB7 borewell ${Cl(s).toFixed(0)} L/min<br>Timer ${r.auto?`${r.t0}:00\u2013${r.t1}:00`:"off"} \xB7 today ${(r.today/1e3).toFixed(1)} kL</div>`}if(t.startsWith("valve_"))return`<div class="card"><b>${n.obj.name}</b><br>${hd(t)?'<b class="ok">OPEN</b>':'<b class="warn">CLOSED</b>'}</div>`;if(t.startsWith("gate_")){let s=ge().plots[+t.slice(5)];return`<div class="card"><b>${n.obj.name}</b><br>Gate ${s.gate?"OPEN":"closed"} \xB7 Canal ${Pl()?hs()?"flowing today":"not your turn today":"closed this month"}</div>`}return t==="store"?`<div class="card"><b>${n.obj.name}</b>${i}<br><small>Bag: ${br("bag")} \xB7 Seed: ${br("seedbag")}${ge().tools.sprayer?" \xB7 Sprayer: "+br("sprayer"):""}</small></div>`:t==="cattle"?`<div class="card"><b>${n.obj.name}</b>${i}<br><small>Milk in store: ${vt("milk").toFixed(0)} L \xB7 ${ge().milked===Re()?"milked today":"not milked yet today"}</small></div>`:`<div class="card"><b>${n.obj.name}</b>${i}</div>`}return""}function Hw(n){let e=tn[n.crop],t=ge().jobs.find(i=>i.plot===n.id);return n.owner==="nbr"?`<p>${Ot(n.name)} belongs to a neighbour.</p>${t?`<p class="ok">Open job: <b>${Ot(t.title)}</b> \u2013 \u20B9${tt(t.reward)}, due ${ni(t.due)}. ${t.taken?"You accepted it.":"Accept it at the Rythu Vedika job board."}</p>`:"<p>No work offered here now. Check the Rythu Vedika job board.</p>"}`:`<table><tr><td>Stage</td><td>${n.stage}${e?` \u2013 ${e.name} ${mn(n.growth)}`:""}</td></tr><tr><td>Ploughed / sown</td><td>${mn(Ns(n))} / ${mn(qr(n))}</td></tr><tr><td>Soil water</td><td>${Ai(n.moisture,1,"blue")} ${mn(n.moisture)}</td></tr><tr><td>Weeds / pests</td><td>${n.weeds.toFixed(0)}% / ${n.pest.toFixed(0)}%</td></tr><tr><td>Nitrogen</td><td>${n.n.toFixed(0)} (${Xr(n.n)})</td></tr><tr><td>Canal gate</td><td>${n.gate?"open":"closed"}</td></tr>${e?`<tr><td>Health / yield outlook</td><td>${n.health.toFixed(0)}% / ${mn(n.yp)}</td></tr><tr><td>Expected</td><td>${tt(e.yieldKg*n.yp*qr(n))} kg</td></tr>`:""}</table>
  <p class="small">Each field is 64 patches of 8\xD78 m. Plough every patch (hoe, cultivator or rotavator \u2013 rotavated patches yield 5% more), sow it (seed bag or seed drill), open the canal gate on the south bund, top-dress urea, hoe or spray, and cut it when ripe (sickle or harvester).</p>`}function vx(n){return`<table class="small"><tr><td>N</td><td>${n.n.toFixed(0)} ${Xr(n.n)}</td><td>P</td><td>${n.p.toFixed(0)} ${Xr(n.p)}</td></tr><tr><td>K</td><td>${n.k.toFixed(0)} ${Xr(n.k)}</td><td>Micro</td><td>${n.mi.toFixed(0)} ${Xr(n.mi)}</td></tr></table>`}function zw(n){let e=n.obj;return n.kind==="mos"?`<p><b>${Au(e)}</b>${e.bahar?` \xB7 bahar ${e.bahar}`:""}<br>Age ${(e.age/365).toFixed(1)} years \xB7 health ${e.health.toFixed(0)}%</p>
    <table><tr><td>Soil water</td><td>${mn(e.moisture)} ${Ai(e.moisture,1,"blue")}</td></tr><tr><td>Fruit</td><td>${e.fruits} @ ${e.fw.toFixed(0)} g \xB7 quality ${mn(e.q)}</td></tr><tr><td>Expected yield</td><td>${Va(e).toFixed(0)} kg</td></tr>
    <tr><td>Psylla / canker / gummosis</td><td>${e.psylla.toFixed(0)} / ${e.canker.toFixed(0)} / ${e.gum.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${e.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${e.yearKg.toFixed(0)} kg</td></tr></table>${vx(e)}
    <p class="small"><b>Bahar:</b> close the mosambi valve until soil water stays under 30% for 21 days ("Rested"), then irrigate heavily in a window \u2013 Ambe (Jan\u2013Feb), Mrig (Jun\u2013Jul) or Hasta (Sep\u2013Oct). Fruit matures ~220 days after flowering.</p>`:`<p>Age ${(e.age/365).toFixed(1)} years \xB7 health ${e.health.toFixed(0)}%</p><table><tr><td>Soil water</td><td>${mn(e.moisture)} ${Ai(e.moisture,1,"blue")}</td></tr><tr><td>Ripe bunches</td><td>${e.ripe.length} (${Pu(e).toFixed(1)} kg each)${e.ripe.some(t=>t>7)?' \u2013 <b class="warn">over-ripe</b>':""}</td></tr><tr><td>Developing bunches</td><td>${e.bunches.length}</td></tr><tr><td>Bunches lost</td><td>${e.lost}</td></tr><tr><td>Beetle / bud rot</td><td>${e.beetle.toFixed(0)} / ${e.budRot.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${e.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${e.yearKg.toFixed(0)} kg</td></tr></table>${vx(e)}<p class="small">A bunch ripens ~150 days after flowering (loose orange fruitlets) and rots 20 days later. Cut every 7\u201310 days with the pole and get FFB to the collection centre the same day.</p>`}function Vw(){let n=ge().tractor;return`<p>Diesel <b>${n.fuel.toFixed(1)} L</b> / 60 L \xB7 Implement: <b>${n.hitch?an[n.hitch].name:"none"}</b></p><table>${Object.entries(an).map(([e,t])=>`<tr><td>${t.name}</td><td>${ge().machines[e]||e==="trailer"?"owned":ge().rentals[e]===Re()?"rented today":"\u2014"}</td><td class="small">${t.desc}</td></tr>`).join("")}</table>
  ${n.hitch==="trailer"?`<p>Trailer load: ${Object.entries(ge().cargo).filter(([,e])=>e>0).map(([e,t])=>`${qe[e].name} ${t.toFixed(0)} kg`).join(", ")||"empty"}</p>`:""}${n.hitch==="seeddrill"?`<p>Seed hopper: ${n.hopper.kg.toFixed(1)} ${n.hopper.crop?tn[n.hopper.crop].name:""}</p>`:""}${n.hitch==="sprayer"?`<p>Boom tank: ${n.boom.L.toFixed(0)} L ${n.boom.chem?qe[n.boom.chem].name:""}</p>`:""}
  <p class="small">Hitch at the rack beside the garage. On a field press <b>Lower</b> and drive slowly: every 8\xD78 m patch you pass gets ploughed / sown / sprayed / harvested. The boom sprayer also treats orchard trees you drive past.</p>`}function Op(n){let e=ge().pumps[n];return`<p>${Ou[n].name}: yield this month <b>${Cl(n).toFixed(0)} L/min</b>. ${e.broken?'<b class="warn">Motor burnt out.</b>':lr(n)?'<b class="ok">Running</b>':"Stopped"}${ge().power?"":' \xB7 <b class="warn">Power cut</b>'}</p>
   <table><tr><td>Daily timer</td><td><button data-act="pset:${n}|auto">${e.auto?"Enabled":"Disabled"}</button></td></tr>
   <tr><td>Start</td><td><button data-act="pset:${n}|t0|-1">\u2212</button> ${e.t0}:00 <button data-act="pset:${n}|t0|1">+</button></td></tr>
   <tr><td>Stop</td><td><button data-act="pset:${n}|t1|-1">\u2212</button> ${e.t1}:00 <button data-act="pset:${n}|t1|1">+</button></td></tr>
   <tr><td>Valves</td><td>${n==="palm"?`West ${e.valves[0]?"open":"closed"}, East ${e.valves[1]?"open":"closed"}`:e.valves[0]?"open":"closed"} <small>(turn them by hand at the red/green wheels in the field)</small></td></tr>
   <tr><td>Pumped today</td><td>${(e.today/1e3).toFixed(1)} kL</td></tr></table>
   <p class="small">Never run the pump with every valve closed \u2013 the motor overheats and burns out.</p>`}function Pp(n){let e=(n==="fruit"?["mosambi_a","mosambi_b","mosambi_c"]:n==="opc"?["ffb","ffb_low"]:n==="dairy"?["milk"]:["paddy","maize","groundnut","cotton","tomato"]).filter(r=>qe[r]),t=ge().tractor,i=t.hitch==="trailer"&&(ft||Math.hypot(t.x-x.player.position.x,t.z-x.player.position.z)<30),s=e.map(r=>{let a=ge().cargo[r]||0,o=vt(r),l=Il(r,1,!0),c=n==="dairy"?0:$t.transportPerKg;return`<tr><td>${qe[r].name}</td><td>\u20B9${Fs(r).toFixed(1)}</td>
    <td>${a>=1?`${a.toFixed(0)} ${qe[r].unit} ${i?`<button class="primary" data-act="sellc:${r}|${n}">Sell \u20B9${tt(l.net*a)}</button>`:"<small>trailer not here</small>"}`:"\u2013"}</td>
    <td>${o>=1?`${o.toFixed(0)} ${qe[r].unit} <button data-act="sells:${r}|${n}">${n==="dairy"?"Sell":"Send by auto"} \u20B9${tt(l.net*o-o*c)}</button>`:"\u2013"}</td></tr>`}).join("");return`<p class="small">Bring produce in your <b>tractor-trailer</b> (load it at the store) for full price. Produce still at the farm can be sent by auto-rickshaw for \u20B9${$t.transportPerKg}/kg.${n==="fruit"?` The commission agent (adthi) keeps ${Math.round($t.commission*(1-ui.bonus("commCut"))*1e3)/10}% and hamali (loading and weighing) is \u20B9${$t.hamali*100}/quintal.`:n==="opc"?` FFB is paid at the state-notified price: \u20B9${tt((ge().ffbNotice||{}).t||0)}/tonne this month (OER ${(ge().ffbNotice||{}).oer||"\u2013"}%). Bunches must arrive within 24 hours of cutting.`:n==="dairy"?"":` Hamali \u20B9${$t.hamali*100}/quintal. Paddy is bought at MSP plus the \u20B9500 Sanna bonus.`}${gr("vyaparam")>1?` <b>Bargaining bonus +${(ui.bonus("price")*100).toFixed(1)}%.</b>`:""}</p>
   <table class="sell"><tr><th>Produce</th><th>Price</th><th>In trailer</th><th>At farm store</th></tr>${s}</table>`}function Ip(n){let e=n==="kirana"?["groceries"]:n==="fuel"?["diesel"]:Object.keys(qe).filter(i=>["Fertilizer","Pesticide","Seed"].includes(qe[i].cat)),t=n==="fert"?Object.entries(gs).filter(([,i])=>i.price).map(([i,s])=>`<tr><td>${s.icon} ${s.name}<br><small>${s.desc||""}</small></td><td>tool</td><td>\u20B9${tt(s.price)}</td><td>${ge().tools[i]?"owned":""}</td><td>${ge().tools[i]?"":`<button data-act="buytool:${i}">Buy</button>`}</td></tr>`).join(""):"";return`<p>Cash: <b>\u20B9${tt(ge().cash)}</b></p><table class="sell"><tr><th>Item</th><th>Pack</th><th>Price</th><th>Have</th><th></th></tr>${t}${e.map(i=>{let s=qe[i],r=s.pack*s.buy,a=i==="groceries"?7:i==="diesel"?10:5;return`<tr><td>${s.name}<br><small>${s.desc||""}</small></td><td>${s.pack} ${s.unit}</td><td>\u20B9${tt(r)}</td><td>${vt(i).toFixed(i==="insecticide"||i==="fungicide"?2:0)}</td><td><button data-act="buy:${i}|1|${n}">Buy 1</button><button data-act="buy:${i}|${a}|${n}">\xD7${a}</button></td></tr>`}).join("")}</table>`}function Lp(){let n=ge();return`<p>Cash: <b>\u20B9${tt(n.cash)}</b>. Buy machines, or rent them for a day from the Custom Hiring Centre (delivered to your rack until midnight).</p><table class="sell"><tr><th>Machine</th><th>Buy</th><th>Rent / day</th></tr>${Object.entries(an).filter(([e])=>e!=="trailer").map(([e,t])=>`<tr><td><b>${t.name}</b><br><small>${t.desc}</small></td><td>${n.machines[e]?"Owned":`<button data-act="buymach:${e}">\u20B9${tt(t.price)}</button>`}</td><td>${n.machines[e]?"":n.rentals[e]===Re()?"Rented today":`<button data-act="rentmach:${e}">\u20B9${tt(t.rent)}</button>`}</td></tr>`).join("")}</table><p class="small">The Grameen Bank next door gives KCC loans at 7%.</p>`}var Vp=n=>"#"+n.toString(16).padStart(6,"0");function Wp(){let n=ge().custom;return`<p>Shirt</p><div class="row">${Fl.map((e,t)=>`<button class="swatch ${n.shirt===t?"on":""}" style="background:${Vp(e)}" data-act="wear:shirt|${t}"></button>`).join("")}</div>
   <p>Lower</p><div class="row">${Xa.map((e,t)=>`<button class="${n.lower===t?"on":""}" data-act="wear:lower|${t}">${e[0]}</button>`).join("")}</div>
   <p>Head / towel</p><div class="row">${Nl.map((e,t)=>`<button class="${n.towel===t?"on":""}" data-act="wear:towel|${t}">${e[0]}</button>`).join("")}</div>`}function Ox(){let n=ge().custom;return`<p>Repainting costs \u20B96,000.</p><div class="row">${zl.map((e,t)=>`<button class="swatch big ${n.tractor===t?"on":""}" style="background:${Vp(e)}" data-act="paint:${t}"></button>`).join("")}</div>`}function $p(){let n=ge();return`<p>Neighbours post field work here. Do it with your own machines or by hand; you get paid when it is done.</p>${n.jobs.length?n.jobs.map(e=>`<div class="card"><b>${Ot(e.title)}</b> \u2013 \u20B9${tt(e.reward)}<br><small>${e.type==="plough"?"Plough at least 90% of the field":"Cut all the ripe paddy"} \xB7 due ${ni(e.due)}</small> ${e.taken?'<b class="ok">Accepted</b>':`<button class="primary" data-act="takejob:${e.id}">Accept</button>`}</div>`).join(""):"<p>No jobs posted today. Check again tomorrow.</p>"}<p class="small">Fields N1 and N2 are west of the farm, north of the leased land. Jobs completed: ${n.stats.jobs||0}.</p>`}function Ww(){let n=Xt(),e=[];e.push(`<b>Season:</b> ${za(n)} (${["Yasangi (Rabi)","Yasangi (Rabi)","Yasangi harvest","Summer \u2013 irrigate trees","Summer \u2013 irrigate trees","Vanakalam (Kharif) sowing","Vanakalam sowing","Vanakalam","Vanakalam","Kharif harvest / Yasangi prep","Yasangi sowing","Yasangi"][n]}).`);let t=Object.entries(tn).filter(([,i])=>i.months.includes(n)).map(([,i])=>i.name);return e.push(`<b>Can be sown now:</b> ${t.join(", ")||"nothing \u2013 prepare land"}.`),e.push("<b>Mosambi:</b> 500 g N, 300 g P, 600 g K per tree per year in 2\u20133 splits. Spray imidacloprid at new flush against psylla."),e.push("<b>Oil palm:</b> harvest every 7\u201310 days; deliver FFB within 24 hours. Needs 150\u2013250 L water per palm per day in summer."),e.push("<b>Schemes:</b> Rythu Bharosa pays \u20B96,000/acre each season on 15 Jun and 15 Dec. Solar pumps under PM-KUSUM are subsidised (FARM \u25B8 Customize)."),e.map(i=>`<p>${i}</p>`).join("")}function $w(){let n=wu(5),e=["mosambi_a","ffb","maize","paddy","groundnut","cotton","tomato","milk"].filter(i=>qe[i]),t=["Agriculture officers advise soil testing before Vanakalam sowing \u2013 free at the Rythu Vedika.","Oil palm growers: deliver FFB within 24 hours of cutting to get the full TS Oilfed price.","Citrus psylla is active on new flush \u2013 inspect mosambi leaves and spray if needed.","Rythu Bharosa instalments are credited on 15 June and 15 December.","Drip irrigation saves up to 40% water \u2013 check your laterals for blocked emitters.","Farmers are advised to keep harvested paddy covered \u2013 rain is likely this week."];return`<div class="grid"><div><b>Weather (IMD Hyderabad)</b><br>${n.map(i=>`${ni(i.day).slice(0,10)}: ${i.cond}, ${i.tMin.toFixed(0)}\u2013${i.tMax.toFixed(0)}\xB0C${i.rain>1?`, rain ${i.rain.toFixed(0)} mm`:""}`).join("<br>")}</div>
  <div><b>Market prices today</b><br>${e.map(i=>`${qe[i].name}: \u20B9${Fs(i).toFixed(1)}/${qe[i].unit}`).join("<br>")}</div></div>
  <p><b>Rythu news:</b> ${t[Re()%t.length]}</p><p class="small">Watching took 30 minutes.</p>`}function Xw(){return"<ul><li><b>Tools:</b> choose a tool on the bottom bar; actions that use it turn green. Fill bags at the store, the can at taps, cisterns or the canal.</li><li><b>Trees:</b> pick mosambi by hand, cut palm bunches with the pole, weed basins with the hoe, pour water, apply fertilizer, spray.</li><li><b>Irrigation:</b> start the motor at the pump house; open or close valves by hand at the wheels in the field (green = open); set daily timers on the starter panel.</li><li><b>Fields:</b> 64 patches each. Dig (hoe) or plough (cultivator/rotavator), sow (seed bag/drill), open the canal gate, top-dress, cut with the sickle or harvester.</li><li><b>Selling:</b> load the trailer at the store, drive to the village. FFB and milk spoil fast.</li><li><b>Jobs:</b> the Rythu Vedika board pays for ploughing or harvesting neighbours' fields.</li><li><b>You:</b> eat (stove, or ask Sujatha), sleep, have chai. Tired farmers move slowly.</li><li>1\xD7/5\xD7/20\xD7 speed up time. Keyboard: WASD, E act, F drive, R lower, M map, 1\u20139 tools.</li></ul>"}function qw(){let n=ix();return`<p class="small">Ravi gets better at whatever he does himself. Each level makes that work faster and less tiring, and adds a bonus.</p>
  <div class="rankcard"><span class="rk-ic">\u{1F3C5}</span><div><b>${n.en}</b> <span class="te">${n.te}</span><br><small>Total skill level ${n.total} / ${Object.keys(mr).length*Vl}</small></div></div>
  <div class="grid">${Object.entries(mr).map(([e,t])=>{let i=Qg(e);return`<div class="skill"><div class="sk-h"><span class="sk-ic">${t.icon}</span><b>${t.name}</b><span class="lv">Lv ${i.l}</span></div><span class="te">${t.te}</span>
    <span class="bar gold wide"><i style="width:${Math.round(i.frac*100)}%"></i></span><small>${i.l>=Vl?"Mastered":`${i.need} XP to level ${i.l+1}`}</small>
    <p class="small">${t.desc}</p><p class="ok small">${i.l>1?mr[e].perk(i.l):"No bonus yet \u2013 practise to improve."}</p></div>`}).join("")}</div>`}function Jl(n,e,t,i,s){let r=0,a=()=>{let o=n[r],l=Wl[o.who]||Wl.narrator,c=r===n.length-1;if(Ri={title:e,story:!0},Oe("#dialog").innerHTML=`<div class="scene ${o.who==="narrator"?"narr":""}"><div class="sc-head"><span class="chap">${Ot(e)}</span>${t?`<span class="te">${t}</span>`:""}</div>
      <div class="sc-body"><div class="portrait" style="--pc:${l.color}"><span>${l.icon}</span></div><div class="sc-text"><b class="who" style="color:${l.color}">${Ot(l.name)}</b>${l.role?`<small>${Ot(l.role)}</small>`:""}<p>${Ot(o.text)}</p></div></div>
      <div class="sc-foot"><span class="dots">${n.map((h,u)=>`<i class="${u===r?"on":""}"></i>`).join("")}</span>${c&&s?`<span class="choices">${s.map((h,u)=>`<button class="${u===0?"primary":""}" data-ch="${u}">${Ot(h.label)}</button>`).join("")}</span>`:`<button class="primary" id="scnext">${c?i?"Continue \u25B6":t?"Let's begin \u25B6":"OK \u2714":"Next \u25B6"}</button>`}</div></div>`,Oe("#dialog").classList.remove("hidden"),c&&s){for(let h of Oe("#dialog").querySelectorAll("[data-ch]"))h.onclick=u=>{u.stopPropagation(),rn.click();let d=s[+h.dataset.ch];no();let f=d.fx?d.fx():null;f&&Jl([{who:f.who||"narrator",text:f.text}],e,""),pi()};return}Oe("#scnext").onclick=h=>{if(h.stopPropagation(),rn.click(),c)if(no(),od){let u=od;od=null,u()}else setTimeout(()=>Qa(),300);else r++,a()}};i&&rn.coin(),a()}function Yw(){let n=Ja(),e=Ei(),t=Xl();if(De.questMin)return`<div class="quest min" data-act="questtoggle">\u{1F4DC} ${n?`Ch. ${e.ch+1}: ${Ot(n.title)}`:"Chores"} \u25BE</div>`;let i=n?n.goals.map(r=>{let a=nd(r);return`<li class="${a.done?"done":""}"><i>${a.done?"\u2714":"\u25CB"}</i>${Ot(r.text)}${a.label?` <em>${a.label}</em>`:""}</li>`}).join(""):"",s=t.list.map(r=>`<li class="${r.n>=r.need?"done":""}"><i>${r.n>=r.need?"\u2714":"\u25CB"}</i>${Ot(r.text)}${r.need>1?` <em>${r.n}/${r.need}</em>`:""}</li>`).join("");return`<div class="quest" data-act="questtoggle">${n?`<div class="qh">\u{1F4DC} Chapter ${e.ch+1} \xB7 ${Ot(n.title)}</div><ul>${i}</ul>`:'<div class="qh">\u{1F3C6} Story complete</div>'}<div class="qh sub">\u2600\uFE0F Today's chores${t.claimed?" \u2714":""}</div><ul>${s}</ul></div>`}function jw(){let n=Ei();return'<p class="small">The main story: <b>Matti Bidda</b> (Son of the Soil). You can also play freely \u2013 chapters complete whenever you do the work.</p>'+$l.map((e,t)=>{let i=n.finished||t<n.ch?"done":t===n.ch?"now":"locked";return`<div class="card chapter ${i}"><b>${t+1}. ${Ot(e.title)}</b> <span class="te">${e.te}</span> <span class="badge">${i==="done"?"\u2714 Done":i==="now"?"In progress":"\u{1F512}"}</span>
      ${i==="now"?`<ul>${e.goals.map(s=>{let r=nd(s);return`<li>${r.done?"\u2714":"\u25CB"} ${Ot(s.text)} ${r.label}</li>`}).join("")}</ul><button data-act="replay">Replay chapter intro</button>`:""}</div>`}).join("")+`<h3>Village stories</h3><p class="small">Side stories happen when the time is right. Your choices change the farm.</p><div class="grid">${td.map(e=>{let t=(n.side||{})[e.id]!==void 0;return`<div class="${t?"":"dim"}"><b>${t?Ot(e.title):"???"}</b> <span class="te">${t?e.te:""}</span><br><small>${t?`Happened on ${ni(n.side[e.id])}`:"Not yet happened"}</small></div>`}).join("")}</div><h3>Cast</h3><div class="grid">${Object.entries(Wl).filter(([e])=>!["narrator","ravi"].includes(e)).map(([,e])=>`<div><span class="avatar" style="--pc:${e.color}">${e.icon}</span> <b>${Ot(e.name)}</b><br><small>${Ot(e.role)}</small></div>`).join("")}</div>`}function Kw(){let n=["Your father planted the first palm saplings with his own hands in 2018. He would talk to them every evening.","Never cut a half-ripe bunch, dora. Wait until five or six fruitlets fall on the ground.","Close the mosambi valve for three weeks before the bahar. The tree must rest and then it flowers like a festival.","Rats love the palm bunches. A clean circle around the trunk keeps them away.","When the power comes at dawn, the motor must already be on the timer, or we lose the whole morning.","The buffalo gives more milk when she is fed green fodder."];return n[Math.floor(Math.random()*n.length)]}function Zw(){let n=ge().contracts.find(e=>e.ramulu);return`<p>Ramulu works one day at a time for \u20B9${$t.wage}. He starts at 8 AM, and you can watch him working in the orchard until 5 PM.</p>${n?`<p class="ok">Today he is doing: <b>${Oi[n.job].name}</b>.</p>`:""}
   ${Object.entries(Oi).map(([e,t])=>`<button class="wide" data-act="ramulujob:${e}" ${n?"disabled":""}>${t.name}<small>About ${t.perWorker} ${e==="ffb"?"bunches":"trees"} a day</small></button>`).join("")}`}function pn(n,e){Ri={title:n},Oe("#dialog").innerHTML=`<div class="dlg"><div class="dh"><b>${Ot(n)}</b><button data-act="closedlg">\u2715</button></div><div class="db">${e}</div></div>`,Oe("#dialog").classList.remove("hidden")}function ms(n){let e=Oe("#dialog .db");e&&(e.innerHTML=n),pi()}function no(){Ri=null,Oe("#dialog").classList.add("hidden"),mi()}function Bp(n){Ct=n,Gn(),Oe("#panel").classList.remove("hidden")}function cd(){Ct=null,Oe("#panel").classList.add("hidden"),mi()}var Jw=[["story","\u{1F4DC} Story"],["skills","\u2B50 Skills"],["overview","Overview"],["trees","Trees"],["fields","Fields"],["water","Water"],["store","Store"],["market","Market"],["labour","Labour"],["jobs","Jobs"],["finance","Finance"],["diary","Diary"],["custom","Customize"],["system","Settings"]];function Gn(){if(!Ct)return;let n=ge(),e="";if(Ct==="story")e=jw();else if(Ct==="skills")e=qw();else if(Ct==="overview"){let t=wu(5),i=n.palms.reduce((o,l)=>o+l.ripe.length,0),s=n.mos.filter(or).length,r=n.mos.filter(o=>o.moisture<.3).length,a=n.palms.filter(o=>o.moisture<.3).length;e=`<h3>${Ot(n.name)} \xB7 ${ni(Re())}</h3>
    <div class="grid"><div><b>Today</b><br>${n.weather.cond}, ${n.weather.tMin.toFixed(0)}\u2013${n.weather.tMax.toFixed(0)}\xB0C, rain ${n.weather.rain.toFixed(0)} mm, ET\u2080 ${Mu().toFixed(1)} mm</div>
    <div><b>Forecast</b><br>${t.map(o=>`${ni(o.day).slice(0,3)}: ${o.cond} ${o.tMax.toFixed(0)}\xB0`).join("<br>")}</div>
    <div><b>To do</b><br>${s?`${s} mosambi trees ready to pick<br>`:""}${i?`${i} ripe palm bunches<br>`:""}${r?`<span class="warn">${r} mosambi trees dry</span><br>`:""}${a?`<span class="warn">${a} palms dry</span><br>`:""}${n.plots.filter(o=>o.stage==="Ready"&&o.owner!=="nbr").length?"Field crop ready to harvest<br>":""}${vt("ffb")>1?`<span class="warn">${vt("ffb").toFixed(0)} kg FFB waiting \u2013 sell today</span><br>`:""}${n.milked!==Re()?"Milk the buffalo<br>":""}${n.jobs.filter(o=>o.taken).map(o=>`Job: ${Ot(o.title)}<br>`).join("")}${n.player.food<30?"You are hungry \u2013 eat<br>":""}</div>
    <div><b>Money</b><br>Cash \u20B9${tt(n.cash)}<br>KCC loan \u20B9${tt(n.loan)}<br>Net \u20B9${tt(n.cash-n.loan)}</div></div>
    <p class="small">Produced so far: mosambi ${tt(n.stats.mosKg)} kg \xB7 FFB ${tt(n.stats.ffbKg)} kg \xB7 field crops ${tt(n.stats.cropKg)} kg \xB7 sales \u20B9${tt(n.stats.revenue)} \xB7 jobs ${n.stats.jobs||0}</p>
    <button data-act="help">How to play</button>`}else if(Ct==="trees"){let t=(s,r)=>s.reduce((a,o)=>a+r(o),0)/s.length,i=Tu.map((s,r)=>`${s}: ${n.mos.filter(a=>a.stage===r).length}`).join(" \xB7 ");e=`<h3>Mosambi \u2013 300 trees</h3><p>Health ${t(n.mos,s=>s.health).toFixed(0)}% \xB7 soil water ${mn(t(n.mos,s=>s.moisture))} \xB7 ${i}<br>Fruit on trees: ${tt(n.mos.reduce((s,r)=>s+(Bi(r)?r.fruits:0),0))} \xB7 expected ${tt(n.mos.reduce((s,r)=>s+(Bi(r)?Va(r):0),0))} kg<br>Psylla in ${n.mos.filter(s=>s.psylla>5).length} trees \xB7 canker ${n.mos.filter(s=>s.canker>5).length} \xB7 weedy basins ${n.mos.filter(s=>s.weeds>50).length}</p>
    <h3>Oil palm \u2013 ${n.palms.length} palms</h3><p>Health ${t(n.palms,s=>s.health).toFixed(0)}% \xB7 soil water ${mn(t(n.palms,s=>s.moisture))}<br>Ripe bunches ${n.palms.reduce((s,r)=>s+r.ripe.length,0)} \xB7 developing ${n.palms.reduce((s,r)=>s+r.bunches.length,0)} \xB7 lost ${n.palms.reduce((s,r)=>s+r.lost,0)}<br>Beetle in ${n.palms.filter(s=>s.beetle>5).length} palms \xB7 weedy circles ${n.palms.filter(s=>s.weeds>50).length}</p>`}else if(Ct==="fields")e=`<p>Canal: ${Pl()?hs()?'<b class="ok">flowing today</b> (your warabandi turn)':"flowing on alternate days \u2013 not today":"closed this month"} \xB7 Lease rent \u20B9${tt($t.leaseRentPerAcre*6)}/year, paid Jan & Jul.</p>${n.plots.filter(t=>t.owner!=="nbr").map(t=>`<div class="card"><b>${t.name}</b> \xB7 ${t.stage}${tn[t.crop]?` \u2013 ${tn[t.crop].name} ${mn(t.growth)}`:""}<br>Ploughed ${mn(Ns(t))} \xB7 sown ${mn(qr(t))} \xB7 water ${Ai(t.moisture,1,"blue")} weeds ${t.weeds.toFixed(0)}%</div>`).join("")}`;else if(Ct==="water")e=["palm","mos"].map(t=>`<h3>${Ou[t].name}</h3>${Op(t)}`).join("")+`<p class="small">${n.upgrades.solar?"Solar panels: pumps also run 9 AM\u20134 PM during power cuts.":"Tip: solar panels (Customize) keep pumps running during power cuts."} Pumps are switched on and off at the pump houses themselves.</p>`;else if(Ct==="store"){let t={};for(let[i,s]of Object.entries(n.inv)){let r=qe[i];!r||s<.005||(t[r.cat]=t[r.cat]||[]).push(`${r.name}: <b>${s.toFixed(s<10?2:0)} ${r.unit}</b>`)}e=Object.entries(t).map(([i,s])=>`<h3>${i}</h3><p>${s.join("<br>")}</p>`).join("")+`<h3>Carried</h3><p>Water can ${br("can")} \xB7 Fertilizer bag ${br("bag")} \xB7 Seed bag ${br("seedbag")}${n.tools.sprayer?" \xB7 Sprayer "+br("sprayer"):""}</p><h3>Trailer</h3><p>${Object.entries(n.cargo).filter(([,i])=>i>0).map(([i,s])=>`${qe[i].name} ${s.toFixed(0)} kg`).join("<br>")||"empty"}</p>`}else if(Ct==="market")e=`<p>Today's prices at the village centres. Call a trader to collect from the farm gate (lower price plus transport) \u2013 or haul it yourself for full price.</p><table class="sell"><tr><th>Produce</th><th>Price</th><th>At farm</th><th></th></tr>${Bu().map(t=>{let i=vt(t);return`<tr><td>${qe[t].name}</td><td>\u20B9${Fs(t).toFixed(1)}</td><td>${i.toFixed(0)}</td><td>${i>=1?`<button data-act="sellgate:${t}">Trader \u20B9${tt(Il(t,i,!1).net)}</button>`:""}</td></tr>`}).join("")}</table>`;else if(Ct==="labour")e=`<p>Daily wage \u20B9${$t.wage}. Workers come at 8 AM and you can watch them in the orchard; wages are paid at 5 PM and results go to the diary.</p>
    <div class="row"><select id="hjob">${Object.entries(Oi).map(([t,i])=>`<option value="${t}">${i.name} (${i.perWorker}/worker/day)</option>`).join("")}</select>
    <select id="hn">${[2,4,6,8,10].map(t=>`<option>${t}</option>`).join("")}</select> workers <select id="hd">${[1,2,3,5,7].map(t=>`<option>${t}</option>`).join("")}</select> days <button class="primary" data-act="hire">Hire</button></div>
    <h3>Active contracts</h3>${n.contracts.length?n.contracts.map(t=>`<p>${Oi[t.job].name}: ${t.workers} workers, ${t.days} day(s) left</p>`).join(""):"<p>None.</p>"}`;else if(Ct==="jobs")e=$p();else if(Ct==="finance"){let t=Object.entries(n.monthly).sort((s,r)=>s[0]-r[0]).slice(-12),i=Math.max(1,...t.map(([,s])=>Math.max(s.rev,s.cost)));e=`<div class="grid"><div><b>Cash</b><br>\u20B9${tt(n.cash)}</div><div><b>KCC loan (7%)</b><br>\u20B9${tt(n.loan)}</div>
     <div><b>Bank</b><br><button data-act="loan:50000">Borrow \u20B950,000</button><button data-act="loan:200000">Borrow \u20B92,00,000</button><br><button data-act="repay:50000">Repay \u20B950,000</button><button data-act="repay:${Math.ceil(n.loan)}">Repay all</button></div></div>
     <h3>Profit by enterprise</h3><table><tr><th></th><th>Revenue</th><th>Costs</th><th>Profit</th></tr>${Object.entries(n.byEnt).map(([s,r])=>`<tr><td>${s}</td><td>\u20B9${tt(r.rev)}</td><td>\u20B9${tt(r.cost)}</td><td>\u20B9${tt(r.rev-r.cost)}</td></tr>`).join("")}</table>
     <h3>Cash flow by month</h3><div class="chart">${t.map(([s,r])=>`<div class="col"><i class="rev" style="height:${r.rev/i*100}%"></i><i class="cost" style="height:${r.cost/i*100}%"></i><span>${ar[s%12]}</span></div>`).join("")}</div>
     <h3>Ledger</h3><table class="small">${n.ledger.slice(0,40).map(s=>`<tr><td>${ni(s.d).slice(4)}</td><td>${Ot(s.desc)}</td><td class="${s.a<0?"neg":"pos"}">\u20B9${tt(s.a)}</td></tr>`).join("")}</table>`}else if(Ct==="diary")e=n.journal.slice(0,80).map(t=>`<p class="j l${t.level}"><small>${ni(t.d).slice(4)} ${t.t}</small><br>${Ot(t.text)}</p>`).join("");else if(Ct==="custom")e=`<h3>You</h3><p>You can also change at the wardrobe in the bedroom.</p>${Wp()}
    <h3>Farmhouse colour (\u20B99,000)</h3><div class="row">${Xg.map((t,i)=>`<button class="swatch big ${n.custom.walls===i?"on":""}" style="background:${Vp(t)}" data-act="housepaint:${i}"></button>`).join("")}</div>
    <h3>Farm name board</h3><div class="row"><input id="signin" maxlength="24" value="${Ot(n.custom.sign||n.name)}"><button data-act="signname">Paint board</button></div>
    <h3>Tractor colour</h3><p>Visit the workshop at the Tractor Showroom in the village (\u20B96,000).</p>
    <h3>Upgrades</h3><button class="wide" data-act="solar" ${n.upgrades.solar?"disabled":""}>\u2600\uFE0F Solar panels for both pumps \u2013 \u20B91,85,000 after PM-KUSUM subsidy<small>${n.upgrades.solar?"Installed":"Pumps keep running 9 AM\u20134 PM during power cuts"}</small></button>`;else if(Ct==="system"){let t=i=>{let s=localStorage.getItem(Ql(i));if(!s)return"empty";try{let r=JSON.parse(s);return`${Ot(r.name)} \u2013 ${ni(Math.floor(r.min/1440))}`}catch{return"?"}};e=`<h3>Save / Load</h3>${[1,2,3].map(i=>`<div class="row">Slot ${i}: ${t(i)} <button data-act="save:${i}">Save</button>${localStorage.getItem(Ql(i))?`<button data-act="loadslot:${i}">Load</button>`:""}</div>`).join("")}<div class="row">Autosave: ${t(0)} <button data-act="loadslot:0">Load</button></div>
    <h3>Music & sound</h3><div class="row"><button class="${De.music?"on":""}" data-act="audio:music">\u{1F3B5} Music ${De.music?"ON":"OFF"}</button> volume <input type="range" min="0" max="1" step="0.05" value="${De.musicVol}" data-set="musicVol"></div>
    <div class="row"><button class="${De.sfx?"on":""}" data-act="audio:sfx">\u{1F50A} Sounds ${De.sfx?"ON":"OFF"}</button> volume <input type="range" min="0" max="1" step="0.05" value="${De.sfxVol}" data-set="sfxVol"></div>
    <p class="small">The \u{1F50A} button at the top of the screen also switches music and sounds: all on \u2192 music off \u2192 everything off.</p>
    <p class="small">Your own songs: put day.mp3, evening.mp3 and night.mp3 in a "music" folder next to the game's index.html and they replace the generated folk tune.</p>
    <h3>Controls & display</h3><div class="row">Look sensitivity <button data-act="sens:-0.2">\u2212</button> ${De.sens.toFixed(1)} <button data-act="sens:0.2">+</button></div>
    <div class="row">Tractor controls <button data-act="tctl">${De.tctl==="wheel"?"Steering wheel + pedals":"Joystick"}</button></div>
    <div class="row">Interface size <button data-act="uisize:-0.1">\u2212</button> ${Math.round(De.ui*100)}% <button data-act="uisize:0.1">+</button></div>
    <div class="row">Graphics ${["Low","Medium","High"].map((i,s)=>`<button class="${De.quality===s?"on":""}" data-act="quality:${s}">${i}</button>`).join("")}</div>
    <div class="row"><button data-act="quit">Save & quit to menu</button></div>`}Oe("#panel").innerHTML=`<div class="ph"><div class="tabs">${Jw.map(([t,i])=>`<button class="${Ct===t?"on":""}" data-act="tab:${t}">${i}</button>`).join("")}</div><button data-act="close">\u2715</button></div><div class="pb">${e}</div>`}function _r(){if(!x.ffbHeap)return;let n=vt("ffb")+vt("ffb_low");x.ffbHeap.visible=n>1,x.ffbHeap.scale.set(Math.min(2.5,.5+n/800),Math.min(1.5,.3+n/1500),Math.min(2.5,.5+n/800));let e=vt("mosambi_a")+vt("mosambi_b")+vt("mosambi_c");x.fruitCrates.children.forEach((r,a)=>r.visible=e>a*60);let t=["paddy","maize","groundnut","cotton","tomato"].reduce((r,a)=>r+vt(a),0);x.grainBags.children.forEach((r,a)=>r.visible=t>a*100);let i=x.tractor.userData.impl.trailer.userData.cargo,s=Wa();i.visible=s>1,i.scale.set(1,.3+Math.min(1.2,s/2e3),1.4)}})();
