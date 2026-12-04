(()=>{var Fg=Object.defineProperty;var Ug=(n,e)=>{for(var t in e)Fg(n,t,{get:e[t],enumerable:!0})};var Qp=0,ed=1,em=2;var br=1,tm=2,ba=3,zs=0,En=1,$t=2,Mr=0,Ma=1,td=2,nd=3,id=4,nm=5;var Sr=100,im=101,sm=102,rm=103,am=104,om=200,lm=201,cm=202,hm=203,sd=204,rd=205,um=206,dm=207,fm=208,pm=209,mm=210,gm=211,xm=212,ym=213,_m=214,jl=0,Kl=1,Ql=2,sa=3,ec=4,tc=5,nc=6,ic=7,Fc=0,vm=1,bm=2,qi=0,ad=1,od=2,ld=3,cd=4,hd=5,ud=6,dd=7;var fd=300,wr=301,Sa=302,Uc=303,Oc=304,ra=1e3,Vi=1001,sc=1002,vn=1003,Mm=1004;var Co=1005;var Hn=1006,Bc=1007;var xs=1008;var Zn=1009,pd=1010,md=1011,wa=1012,kc=1013,Pi=1014,xi=1015,Ii=1016,Gc=1017,zc=1018,Er=1020,gd=35902,xd=35899,yd=1021,_d=1022,Li=1023,ps=1026,ys=1027,Hc=1028,Vc=1029,Hs=1030,Wc=1031;var $c=1033,Po=33776,Io=33777,Lo=33778,Do=33779,Xc=35840,qc=35841,Yc=35842,Zc=35843,Jc=36196,jc=37492,Kc=37496,Qc=37488,eh=37489,No=37490,th=37491,nh=37808,ih=37809,sh=37810,rh=37811,ah=37812,oh=37813,lh=37814,ch=37815,hh=37816,uh=37817,dh=37818,fh=37819,ph=37820,mh=37821,gh=36492,xh=36494,yh=36495,_h=36283,vh=36284,Fo=36285,bh=36286;var qa=2300,rc=2301,Zl=2302,zu=2303,Hu=2400,Vu=2401,Wu=2402;var Sm=3200;var Mh=0,wm=1,_s="",yn="srgb",Ya="srgb-linear",Za="linear",vt="srgb";var Jl=7680;var Em=519,Tm=512,Am=513,Rm=514,vd=515,Cm=516,Pm=517,bd=518,Md=519,Sd=35044;var wd="300 es",fi=2e3,aa=2001;function Og(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Im(){let n=Ja("canvas");return n.style.display="block",n}var hp={},oa=null;function ja(...n){let e="THREE."+n.shift();oa?oa("log",e,...n):console.log(e,...n)}function Lm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=Lm(n);let e="THREE."+n.shift();if(oa)oa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=Lm(n);let e="THREE."+n.shift();if(oa)oa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Wa(...n){let e=n.join(" ");e in hp||(hp[e]=!0,Ge(...n))}function Dm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Nm={[jl]:jl,[Ql]:nc,[ec]:ec,[sa]:tc,[Kl]:Kl,[nc]:Ql,[ic]:ic,[tc]:sa},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pu=Math.PI/180,ac=180/Math.PI;function Vs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function kg(n,e){return(n%e+e)%e}function mu(n,e,t){return(1-t)*n+t*e}function Fm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Sh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Um(n,e){if(e.constructor===Float32Array)return n;let t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Om(n,e){if(e.constructor===Float32Array)return n;let t=Sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Pd=class Pd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pd.prototype.isVector2=!0;var ye=Pd,Nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],b=r[a+3];if(u!==b||c!==d||l!==f||h!==g){let p=c*d+l*f+h*g+u*b;p<0&&(d=-d,f=-f,g=-g,b=-b,p=-p);let m=1-o;if(p<.9995){let x=Math.acos(p),S=Math.sin(x);m=Math.sin(m*x)/S,o=Math.sin(o*x)/S,c=c*m+d*o,l=l*m+f*o,h=h*m+g*o,u=u*m+b*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+g*o,u=u*m+b*o;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Id=class Id{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(up.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(up.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gu.copy(this).projectOnVector(e),this.sub(gu)}reflect(e){return this.sub(gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Id.prototype.isVector3=!0;var C=Id,gu=new C,up=new Nn,Ld=class Ld{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],b=s[0],p=s[3],m=s[6],x=s[1],S=s[4],v=s[7],A=s[2],T=s[5],y=s[8];return r[0]=a*b+o*x+c*A,r[3]=a*p+o*S+c*T,r[6]=a*m+o*v+c*y,r[1]=l*b+h*x+u*A,r[4]=l*p+h*S+u*T,r[7]=l*m+h*v+u*y,r[2]=d*b+f*x+g*A,r[5]=d*p+f*S+g*T,r[8]=d*m+f*v+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*l-h*i)*b,e[2]=(o*i-s*a)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Wa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xu.makeScale(e,t)),this}rotate(e){return Wa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xu.makeRotation(-e)),this}translate(e,t){return Wa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ld.prototype.isMatrix3=!0;var Ye=Ld,xu=new Ye,dp=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fp=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gg(){let n={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=na(s.r),s.g=na(s.g),s.b=na(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ya]:{primaries:e,whitePoint:i,transfer:Za,toXYZ:dp,fromXYZ:fp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:dp,fromXYZ:fp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var dt=Gg();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Br,oc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Br===void 0&&(Br=Ja("canvas")),Br.width=e.width,Br.height=e.height;let s=Br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fs(t[i]/255)*255):t[i]=fs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zg=0,la=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yu(s[a].image)):r.push(yu(s[a]))}else r=yu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function yu(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?oc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Hg=0,_u=new C,Vn=class n extends Wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Vi,s=Vi,r=Hn,a=xs,o=Li,c=Zn,l=n.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Vs(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_u).x}get height(){return this.source.getSize(_u).y}get depth(){return this.source.getSize(_u).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ra:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ra:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=fd;Vn.DEFAULT_ANISOTROPY=1;var Dd=class Dd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],b=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,v=(f+1)/2,A=(m+1)/2,T=(h+d)/4,y=(u+b)/4,E=(g+p)/4;return S>v&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=y/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=E/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=y/r,s=E/r),this.set(i,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-b)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dd.prototype.isVector4=!0;var Ot=Dd,lc=class extends Wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new la(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends lc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ka=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Nc=class Nc{constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,g,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,g,b,p)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,g,b,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/kr.setFromMatrixColumn(e,0).length(),r=1/kr.setFromMatrixColumn(e,1).length(),a=1/kr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d+b*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vg,e,Wg)}lookAt(e,t,i){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ps.crossVectors(i,Qn),Ps.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ps.crossVectors(i,Qn)),Ps.normalize(),_l.crossVectors(Qn,Ps),s[0]=Ps.x,s[4]=_l.x,s[8]=Qn.x,s[1]=Ps.y,s[5]=_l.y,s[9]=Qn.y,s[2]=Ps.z,s[6]=_l.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],b=i[6],p=i[10],m=i[14],x=i[3],S=i[7],v=i[11],A=i[15],T=s[0],y=s[4],E=s[8],N=s[12],I=s[1],F=s[5],O=s[9],X=s[13],L=s[2],W=s[6],Z=s[10],V=s[14],re=s[3],Y=s[7],te=s[11],ne=s[15];return r[0]=a*T+o*I+c*L+l*re,r[4]=a*y+o*F+c*W+l*Y,r[8]=a*E+o*O+c*Z+l*te,r[12]=a*N+o*X+c*V+l*ne,r[1]=h*T+u*I+d*L+f*re,r[5]=h*y+u*F+d*W+f*Y,r[9]=h*E+u*O+d*Z+f*te,r[13]=h*N+u*X+d*V+f*ne,r[2]=g*T+b*I+p*L+m*re,r[6]=g*y+b*F+p*W+m*Y,r[10]=g*E+b*O+p*Z+m*te,r[14]=g*N+b*X+p*V+m*ne,r[3]=x*T+S*I+v*L+A*re,r[7]=x*y+S*F+v*W+A*Y,r[11]=x*E+S*O+v*Z+A*te,r[15]=x*N+S*X+v*V+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],b=e[7],p=e[11],m=e[15],x=c*f-l*d,S=o*f-l*u,v=o*d-c*u,A=a*f-l*h,T=a*d-c*h,y=a*u-o*h;return t*(b*x-p*S+m*v)-i*(g*x-p*A+m*T)+s*(g*S-b*A+m*y)-r*(g*v-b*T+p*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],b=e[13],p=e[14],m=e[15],x=t*o-i*a,S=t*c-s*a,v=t*l-r*a,A=i*c-s*o,T=i*l-r*o,y=s*l-r*c,E=h*b-u*g,N=h*p-d*g,I=h*m-f*g,F=u*p-d*b,O=u*m-f*b,X=d*m-f*p,L=x*X-S*O+v*F+A*I-T*N+y*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/L;return e[0]=(o*X-c*O+l*F)*W,e[1]=(s*O-i*X-r*F)*W,e[2]=(b*y-p*T+m*A)*W,e[3]=(d*T-u*y-f*A)*W,e[4]=(c*I-a*X-l*N)*W,e[5]=(t*X-s*I+r*N)*W,e[6]=(p*v-g*y-m*S)*W,e[7]=(h*y-d*v+f*S)*W,e[8]=(a*O-o*I+l*E)*W,e[9]=(i*I-t*O-r*E)*W,e[10]=(g*T-b*v+m*x)*W,e[11]=(u*v-h*T-f*x)*W,e[12]=(o*N-a*F-c*E)*W,e[13]=(t*F-i*N+s*E)*W,e[14]=(b*S-g*A-p*x)*W,e[15]=(h*A-u*S+d*x)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,b=a*h,p=a*u,m=o*u,x=c*l,S=c*h,v=c*u,A=i.x,T=i.y,y=i.z;return s[0]=(1-(b+m))*A,s[1]=(f+v)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+m))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(g+S)*y,s[9]=(p-x)*y,s[10]=(1-(d+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=kr.set(s[0],s[1],s[2]).length(),o=kr.set(s[4],s[5],s[6]).length(),c=kr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let l=1/a,h=1/o,u=1/c;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=l,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,t.setFromRotationMatrix(wi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=fi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),g,b;if(c)g=r/(a-r),b=a*r/(a-r);else if(o===fi)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===aa)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=fi,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),g,b;if(c)g=1/(a-r),b=a/(a-r);else if(o===fi)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===aa)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Nc.prototype.isMatrix4=!0;var rt=Nc,kr=new C,wi=new rt,Vg=new C(0,0,0),Wg=new C(1,1,1),Ps=new C,_l=new C,Qn=new C,pp=new rt,mp=new Nn,ii=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mp.setFromEuler(this),this.setFromQuaternion(mp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$g=0,gp=new C,Gr=new Nn,os=new rt,vl=new C,Da=new C,Xg=new C,qg=new Nn,xp=new C(1,0,0),yp=new C(0,1,0),_p=new C(0,0,1),vp={type:"added"},Yg={type:"removed"},zr={type:"childadded",child:null},vu={type:"childremoved",child:null},on=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new ii,i=new Nn,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ye}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(xp,e)}rotateY(e){return this.rotateOnAxis(yp,e)}rotateZ(e){return this.rotateOnAxis(_p,e)}translateOnAxis(e,t){return gp.copy(e).applyQuaternion(this.quaternion),this.position.add(gp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xp,e)}translateY(e){return this.translateOnAxis(yp,e)}translateZ(e){return this.translateOnAxis(_p,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vl.copy(e):vl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Da,vl,this.up):os.lookAt(vl,Da,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Gr.setFromRotationMatrix(os),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vp),zr.child=e,this.dispatchEvent(zr),zr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yg),vu.child=e,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vp),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,Xg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,qg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new C(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zg={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,i),m=this._getHandJoint(l,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},bl={h:0,s:0,l:0};function bu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=kg(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=bu(a,r,e+1/3),this.g=bu(a,r,e),this.b=bu(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=yn){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){let i=Bm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return dt.workingToColorSpace(Ln.copy(this),e),Math.round(ot(Ln.r*255,0,255))*65536+Math.round(ot(Ln.g*255,0,255))*256+Math.round(ot(Ln.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Ln.copy(this),t);let i=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=yn){dt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,i=Ln.g,s=Ln.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(bl);let i=mu(Is.h,bl.h,t),s=mu(Is.s,bl.s,t),r=mu(Is.l,bl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new ke;ke.NAMES=Bm;var Qa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},eo=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new C,ls=new C,Mu=new C,cs=new C,Hr=new C,Vr=new C,bp=new C,Su=new C,wu=new C,Eu=new C,Tu=new Ot,Au=new Ot,Ru=new Ot,ds=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ei.subVectors(s,t),ls.subVectors(i,t),Mu.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ls),c=Ei.dot(Mu),l=ls.dot(ls),h=ls.dot(Mu),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,cs.x),c.addScaledVector(a,cs.y),c.addScaledVector(o,cs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Tu.setScalar(0),Au.setScalar(0),Ru.setScalar(0),Tu.fromBufferAttribute(e,t),Au.fromBufferAttribute(e,i),Ru.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Tu,r.x),a.addScaledVector(Au,r.y),a.addScaledVector(Ru,r.z),a}static isFrontFacing(e,t,i,s){return Ei.subVectors(i,t),ls.subVectors(e,t),Ei.cross(ls).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ei.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Hr.subVectors(s,i),Vr.subVectors(r,i),Su.subVectors(e,i);let c=Hr.dot(Su),l=Vr.dot(Su);if(c<=0&&l<=0)return t.copy(i);wu.subVectors(e,s);let h=Hr.dot(wu),u=Vr.dot(wu);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(Hr,a);Eu.subVectors(e,r);let f=Hr.dot(Eu),g=Vr.dot(Eu);if(g>=0&&f<=g)return t.copy(r);let b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Vr,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return bp.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(bp,o);let m=1/(p+b+d);return a=b*m,o=d*m,t.copy(i).addScaledVector(Hr,a).addScaledVector(Vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$i=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(e.matrixWorld),this.union(Ml)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Na),Sl.subVectors(this.max,Na),Wr.subVectors(e.a,Na),$r.subVectors(e.b,Na),Xr.subVectors(e.c,Na),Ls.subVectors($r,Wr),Ds.subVectors(Xr,$r),dr.subVectors(Wr,Xr);let t=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-dr.z,dr.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,dr.z,0,-dr.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-dr.y,dr.x,0];return!Cu(t,Wr,$r,Xr,Sl)||(t=[1,0,0,0,1,0,0,0,1],!Cu(t,Wr,$r,Xr,Sl))?!1:(wl.crossVectors(Ls,Ds),t=[wl.x,wl.y,wl.z],Cu(t,Wr,$r,Xr,Sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new C,new C,new C,new C,new C,new C,new C,new C],Ti=new C,Ml=new $i,Wr=new C,$r=new C,Xr=new C,Ls=new C,Ds=new C,dr=new C,Na=new C,Sl=new C,wl=new C,fr=new C;function Cu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fr.fromArray(n,r);let o=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),c=e.dot(fr),l=t.dot(fr),h=i.dot(fr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Qt=new C,El=new ye,Jg=0,_n=class extends Wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sd,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=e!==void 0?Sh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Um(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Om(e,this.array)}};var to=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var no=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}},jg=new $i,Fa=new C,Pu=new C,Xi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);let t=Fa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Fa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(Pu)),this.expandByPoint(Fa.copy(e.center).sub(Pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kg=0,di=new rt,Iu=new on,qr=new C,ei=new $i,Ua=new $i,xn=new C,Et=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Og(e)?no:to)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,i){return di.makeTranslation(e,t,i),this.applyMatrix4(di),this}scale(e,t,i){return di.makeScale(e,t,i),this.applyMatrix4(di),this}lookAt(e){return Iu.lookAt(e),Iu.updateMatrix(),this.applyMatrix4(Iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ua.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(ei.min,Ua.min),ei.expandByPoint(xn),xn.addVectors(ei.max,Ua.max),ei.expandByPoint(xn)):(ei.expandByPoint(Ua.min),ei.expandByPoint(Ua.max))}ei.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)xn.fromBufferAttribute(o,l),c&&(qr.fromBufferAttribute(e,l),xn.add(qr)),s=Math.max(s,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new _n(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new C,c[N]=new C;let h=new C,u=new C,d=new C,f=new ye,g=new ye,b=new ye,p=new C,m=new C;function x(N,I,F){l[N]=l[I]=l[F]=1,h.fromBufferAttribute(i,N),u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,F),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,I),b.fromBufferAttribute(r,F),u.sub(h),d.sub(h),g.sub(f),b.sub(f);let O=1/(g.x*b.y-b.x*g.y);isFinite(O)&&(p.copy(u).multiplyScalar(b.y).addScaledVector(d,-g.y).multiplyScalar(O),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-b.x).multiplyScalar(O),o[N].add(p),o[I].add(p),o[F].add(p),c[N].add(m),c[I].add(m),c[F].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,I=S.length;N<I;++N){let F=S[N],O=F.start,X=F.count;for(let L=O,W=O+X;L<W;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new C,A=new C,T=new C,y=new C;function E(N){T.fromBufferAttribute(s,N),y.copy(T);let I=o[N];v.copy(I),v.sub(T.multiplyScalar(T.dot(I))).normalize(),A.crossVectors(y,I);let O=A.dot(c[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,O)}for(let N=0,I=i.count;N<I;++N)l[N]&&E(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),b=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let b=0,p=c.length;b<p;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new _n(d,h,u)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},io=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sd,this.updateRanges=[],this.version=0,this.uuid=Vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Mp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Vs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var zn=new C,ua=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Sh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _n(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Um(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Om(e,this.data.array)}},Lu=new C,Qg=new C,ex=new Ye,ti=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Lu.subVectors(i,t).cross(Qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ex.getNormalMatrix(e),s=this.coplanarPoint(Lu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tx=0,Ai=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=Ma,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sd,this.blendDst=rd,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Em,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jl,this.stencilZFail=Jl,this.stencilZPass=Jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ti().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gr=class extends Ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yr,Oa=new C,Zr=new C,Jr=new C,jr=new ye,Ba=new ye,km=new rt,Tl=new C,ka=new C,Al=new C,Sp=new ye,Du=new ye,wp=new ye,da=class extends on{constructor(e=new gr){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new io(t,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new ua(i,3,0,!1)),Yr.setAttribute("uv",new ua(i,2,3,!1))}this.geometry=Yr,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),km.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-Jr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Rl(Tl.set(-.5,-.5,0),Jr,a,Zr,s,r),Rl(ka.set(.5,-.5,0),Jr,a,Zr,s,r),Rl(Al.set(.5,.5,0),Jr,a,Zr,s,r),Sp.set(0,0),Du.set(1,0),wp.set(1,1);let o=e.ray.intersectTriangle(Tl,ka,Al,!1,Oa);if(o===null&&(Rl(ka.set(-.5,.5,0),Jr,a,Zr,s,r),Du.set(0,1),o=e.ray.intersectTriangle(Tl,Al,ka,!1,Oa),o===null))return;let c=e.ray.origin.distanceTo(Oa);c<e.near||c>e.far||t.push({distance:c,point:Oa.clone(),uv:ds.getInterpolation(Oa,Tl,ka,Al,Sp,Du,wp,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Rl(n,e,t,i,s,r){jr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ba.x=r*jr.x-s*jr.y,Ba.y=s*jr.x+r*jr.y):Ba.copy(jr),n.copy(e),n.x+=Ba.x,n.y+=Ba.y,n.applyMatrix4(km)}var us=new C,Nu=new C,Cl=new C,Pl=new C,xr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Nu.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),Pl.copy(this.origin).sub(Nu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Cl),o=Pl.dot(this.direction),c=-Pl.dot(Cl),l=Pl.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nu).addScaledVector(Cl,d),f}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);let i=us.dot(this.direction),s=us.dot(us)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,b=t.y-a.y,p=t.z-a.z,m=i.x-a.x,x=i.y-a.y,S=i.z-a.z,v=Math.abs(c),A=Math.abs(l),T=Math.abs(h),y,E,N,I,F,O,X,L,W,Z,V,re;if(v>=A&&v>=T?(N=c,O=u,W=g,re=m,c>=0?(y=l,E=h,I=d,F=f,X=b,L=p,Z=x,V=S):(y=h,E=l,I=f,F=d,X=p,L=b,Z=S,V=x)):A>=T?(N=l,O=d,W=b,re=x,l>=0?(y=h,E=c,I=f,F=u,X=p,L=g,Z=S,V=m):(y=c,E=h,I=u,F=f,X=g,L=p,Z=m,V=S)):(N=h,O=f,W=p,re=S,h>=0?(y=c,E=l,I=u,F=d,X=g,L=b,Z=m,V=x):(y=l,E=c,I=d,F=u,X=b,L=g,Z=x,V=m)),N===0)return null;let Y=y/N,te=E/N,ne=1/N,Le=I-Y*O,je=F-te*O,K=X-Y*W,Se=L-te*W,Re=Z-Y*re,ze=V-te*re,we=Re*Se-ze*K,Qe=Le*ze-je*Re,jt=K*je-Se*Le;if(s){if(we<0||Qe<0||jt<0)return null}else if((we<0||Qe<0||jt<0)&&(we>0||Qe>0||jt>0))return null;let We=we+Qe+jt;if(We===0)return null;let bt=ne*(we*O+Qe*W+jt*re);return(We>0?bt<0:bt>0)?null:this.at(bt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ep=new rt,pr=new xr,Il=new Xi,Tp=new C,Ll=new C,Dl=new C,Nl=new C,Fu=new C,Fl=new C,Ap=new C,Ul=new C,ce=class extends on{constructor(e=new Et,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Fl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Fu.fromBufferAttribute(u,e),a?Fl.addScaledVector(Fu,h):Fl.addScaledVector(Fu.sub(t),h))}t.add(Fl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(r),pr.copy(e.ray).recast(e.near),!(Il.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Il,Tp)===null||pr.origin.distanceToSquared(Tp)>(e.far-e.near)**2))&&(Ep.copy(r).invert(),pr.copy(e.ray).applyMatrix4(Ep),!(i.boundingBox!==null&&pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,A=S;v<A;v+=3){let T=o.getX(v),y=o.getX(v+1),E=o.getX(v+2);s=Ol(this,m,e,i,l,h,u,T,y,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let p=g,m=b;p<m;p+=3){let x=o.getX(p),S=o.getX(p+1),v=o.getX(p+2);s=Ol(this,a,e,i,l,h,u,x,S,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),S=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,A=S;v<A;v+=3){let T=v,y=v+1,E=v+2;s=Ol(this,m,e,i,l,h,u,T,y,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let p=g,m=b;p<m;p+=3){let x=p,S=p+1,v=p+2;s=Ol(this,a,e,i,l,h,u,x,S,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function nx(n,e,t,i,s,r,a,o){let c;if(e.side===En?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===zs,o),c===null)return null;Ul.copy(o),Ul.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ul);return l<t.near||l>t.far?null:{distance:l,point:Ul.clone(),object:n}}function Ol(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Ll),n.getVertexPosition(c,Dl),n.getVertexPosition(l,Nl);let h=nx(n,e,t,i,Ll,Dl,Nl,Ap);if(h){let u=new C;ds.getBarycoord(Ap,Ll,Dl,Nl,u),s&&(h.uv=ds.getInterpolatedAttribute(s,o,c,l,u,new ye)),r&&(h.uv1=ds.getInterpolatedAttribute(r,o,c,l,u,new ye)),a&&(h.normal=ds.getInterpolatedAttribute(a,o,c,l,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new C,materialIndex:0};ds.getNormal(Ll,Dl,Nl,d.normal),h.face=d,h.barycoord=u}return h}var so=class extends Vn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=vn,h=vn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fa=class extends _n{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kr=new rt,Rp=new rt,Bl=[],Cp=new $i,ix=new rt,Ga=new ce,za=new Xi,Yt=class extends ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ix)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Kr),Cp.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Kr),za.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(i),e.ray.intersectsSphere(za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),Rp.multiplyMatrices(i,Kr),Ga.matrixWorld=Rp,Ga.raycast(e,Bl);for(let a=0,o=Bl.length;a<o;a++){let c=Bl[a];c.instanceId=r,c.object=this,t.push(c)}Bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new so(new Float32Array(s*this.count),s,this.count,Hc,xi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mr=new Xi,sx=new ye(.5,.5),kl=new C,Fs=class{constructor(e=new ti,t=new ti,i=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],b=r[9],p=r[10],m=r[11],x=r[12],S=r[13],v=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,m-g,A-x).normalize(),s[1].setComponents(l+a,f+h,m+g,A+x).normalize(),s[2].setComponents(l+o,f+u,m+b,A+S).normalize(),s[3].setComponents(l-o,f-u,m-b,A-S).normalize(),i)s[4].setComponents(c,d,p,v).normalize(),s[5].setComponents(l-c,f-d,m-p,A-v).normalize();else if(s[4].setComponents(l-c,f-d,m-p,A-v).normalize(),t===fi)s[5].setComponents(l+c,f+d,m+p,A+v).normalize();else if(t===aa)s[5].setComponents(c,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=sx.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(kl.x=s.normal.x>0?e.max.x:e.min.x,kl.y=s.normal.y>0?e.max.y:e.min.y,kl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pp=new rt,hc=class n{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Fs),i[s].setFromProjectionMatrix(Pp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var pa=class extends Ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uc=new C,dc=new C,Ip=new rt,Ha=new xr,Gl=new Xi,Uu=new C,Lp=new C,fc=class extends on{constructor(e=new Et,t=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)uc.fromBufferAttribute(t,s-1),dc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=uc.distanceTo(dc);e.setAttribute("lineDistance",new st(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,e.ray.intersectsSphere(Gl)===!1)return;Ip.copy(s).invert(),Ha.copy(e.ray).applyMatrix4(Ip);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=f,p=g-1;b<p;b+=l){let m=h.getX(b),x=h.getX(b+1),S=zl(this,e,Ha,c,m,x,b);S&&t.push(S)}if(this.isLineLoop){let b=h.getX(g-1),p=h.getX(f),m=zl(this,e,Ha,c,b,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=f,p=g-1;b<p;b+=l){let m=zl(this,e,Ha,c,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=zl(this,e,Ha,c,g-1,f,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(uc.fromBufferAttribute(o,s),dc.fromBufferAttribute(o,r),t.distanceSqToSegment(uc,dc,Uu,Lp)>i)return;Uu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Uu);if(!(l<e.near||l>e.far))return{distance:l,point:Lp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Dp=new C,Np=new C,ro=class extends fc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Dp.fromBufferAttribute(t,s),Np.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Dp.distanceTo(Np);e.setAttribute("lineDistance",new st(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Us=class extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fp=new rt,$u=new xr,Hl=new Xi,Vl=new C,yr=class extends on{constructor(e=new Et,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(s),Hl.radius+=r,e.ray.intersectsSphere(Hl)===!1)return;Fp.copy(s).invert(),$u.copy(e.ray).applyMatrix4(Fp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,b=f;g<b;g++){let p=l.getX(g);Vl.fromBufferAttribute(u,p),Up(Vl,p,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,b=f;g<b;g++)Vl.fromBufferAttribute(u,g),Up(Vl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Up(n,e,t,i,s,r,a){let o=$u.distanceSqToPoint(n);if(o<t){let c=new C;$u.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ao=class extends Vn{constructor(e=[],t=wr,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_r=class extends Vn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ms=class extends Vn{constructor(e,t,i=Pi,s,r,a,o=vn,c=vn,l,h=ps,u=1){if(h!==ps&&h!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oo=class extends ms{constructor(e,t=Pi,i=wr,s,r,a=vn,o=vn,c,l=ps){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lo=class extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ln=class n extends Et{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function g(b,p,m,x,S,v,A,T,y,E,N){let I=v/y,F=A/E,O=v/2,X=A/2,L=T/2,W=y+1,Z=E+1,V=0,re=0,Y=new C;for(let te=0;te<Z;te++){let ne=te*F-X;for(let Le=0;Le<W;Le++){let je=Le*I-O;Y[b]=je*x,Y[p]=ne*S,Y[m]=L,l.push(Y.x,Y.y,Y.z),Y[b]=0,Y[p]=0,Y[m]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Le/y),u.push(1-te/E),V+=1}}for(let te=0;te<E;te++)for(let ne=0;ne<y;ne++){let Le=d+ne+W*te,je=d+ne+W*(te+1),K=d+(ne+1)+W*(te+1),Se=d+(ne+1)+W*te;c.push(Le,je,Se),c.push(je,K,Se),re+=6}o.addGroup(f,re,N),f+=re,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Os=class n extends Et{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new C,h=new ye;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tt=class n extends Et{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,b=[],p=i/2,m=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function x(){let v=new C,A=new C,T=0,y=(t-e)/i;for(let E=0;E<=r;E++){let N=[],I=E/r,F=I*(t-e)+e;for(let O=0;O<=s;O++){let X=O/s,L=X*c+o,W=Math.sin(L),Z=Math.cos(L);A.x=F*W,A.y=-I*i+p,A.z=F*Z,u.push(A.x,A.y,A.z),v.set(W,y,Z).normalize(),d.push(v.x,v.y,v.z),f.push(X,1-I),N.push(g++)}b.push(N)}for(let E=0;E<s;E++)for(let N=0;N<r;N++){let I=b[N][E],F=b[N+1][E],O=b[N+1][E+1],X=b[N][E+1];(e>0||N!==0)&&(h.push(I,F,X),T+=3),(t>0||N!==r-1)&&(h.push(F,O,X),T+=3)}l.addGroup(m,T,0),m+=T}function S(v){let A=g,T=new ye,y=new C,E=0,N=v===!0?e:t,I=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*I,0),d.push(0,I,0),f.push(.5,.5),g++;let F=g;for(let O=0;O<=s;O++){let L=O/s*c+o,W=Math.cos(L),Z=Math.sin(L);y.x=N*Z,y.y=p*I,y.z=N*W,u.push(y.x,y.y,y.z),d.push(0,I,0),T.x=W*.5+.5,T.y=Z*.5*I+.5,f.push(T.x,T.y),g++}for(let O=0;O<s;O++){let X=A+O,L=F+O;v===!0?h.push(L,L+1,X):h.push(L+1,L,X),E+=3}l.addGroup(m,E,v===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pi=class n extends Tt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},co=class n extends Et{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new C,v=new C,A=new C;for(let T=0;T<t.length;T+=3)f(t[T+0],S),f(t[T+1],v),f(t[T+2],A),c(S,v,A,x)}function c(x,S,v,A){let T=A+1,y=[];for(let E=0;E<=T;E++){y[E]=[];let N=x.clone().lerp(v,E/T),I=S.clone().lerp(v,E/T),F=T-E;for(let O=0;O<=F;O++)O===0&&E===T?y[E][O]=N:y[E][O]=N.clone().lerp(I,O/F)}for(let E=0;E<T;E++)for(let N=0;N<2*(T-E)-1;N++){let I=Math.floor(N/2);N%2===0?(d(y[E][I+1]),d(y[E+1][I]),d(y[E][I])):(d(y[E][I+1]),d(y[E+1][I+1]),d(y[E+1][I]))}}function l(x){let S=new C;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(x),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let x=new C;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let v=p(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;a.push(v,1-A)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let S=a[x+0],v=a[x+2],A=a[x+4],T=Math.max(S,v,A),y=Math.min(S,v,A);T>.9&&y<.1&&(S<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,S){let v=x*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function g(){let x=new C,S=new C,v=new C,A=new C,T=new ye,y=new ye,E=new ye;for(let N=0,I=0;N<r.length;N+=9,I+=6){x.set(r[N+0],r[N+1],r[N+2]),S.set(r[N+3],r[N+4],r[N+5]),v.set(r[N+6],r[N+7],r[N+8]),T.set(a[I+0],a[I+1]),y.set(a[I+2],a[I+3]),E.set(a[I+4],a[I+5]),A.copy(x).add(S).add(v).divideScalar(3);let F=p(A);b(T,I+0,x,F),b(y,I+2,S,F),b(E,I+4,v,F)}}function b(x,S,v,A){A<0&&x.x===1&&(a[S]=x.x-1),v.x===0&&v.z===0&&(a[S]=A/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},gs=class n extends co{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ye:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new C,s=[],r=[],a=[],o=new C,c=new rt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ot(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ot(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ma=class extends si{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ye){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pc=class extends ma{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ed(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Op=new C,Bp=new C,Ou=new Ed,Bu=new Ed,ku=new Ed,mc=class extends si{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Bp.subVectors(s[0],s[1]).add(s[0]),l=Bp);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Op.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Op),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),g<1e-4&&(g=b),p<1e-4&&(p=b),Ou.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,b,p),Bu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,b,p),ku.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,b,p)}else this.curveType==="catmullrom"&&(Ou.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Bu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ku.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Ou.calc(c),Bu.calc(c),ku.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kp(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function rx(n,e){let t=1-n;return t*t*e}function ax(n,e){return 2*(1-n)*n*e}function ox(n,e){return n*n*e}function $a(n,e,t,i){return rx(n,e)+ax(n,t)+ox(n,i)}function lx(n,e){let t=1-n;return t*t*t*e}function cx(n,e){let t=1-n;return 3*t*t*n*e}function hx(n,e){return 3*(1-n)*n*n*e}function ux(n,e){return n*n*n*e}function Xa(n,e,t,i,s){return lx(n,e)+cx(n,t)+hx(n,i)+ux(n,s)}var ho=class extends si{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xa(e,s.x,r.x,a.x,o.x),Xa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gc=class extends si{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xa(e,s.x,r.x,a.x,o.x),Xa(e,s.y,r.y,a.y,o.y),Xa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends si{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xc=class extends si{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends si{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set($a(e,s.x,r.x,a.x),$a(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends si{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set($a(e,s.x,r.x,a.x),$a(e,s.y,r.y,a.y),$a(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(kp(o,c.x,l.x,h.x,u.x),kp(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Gp=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:mc,CubicBezierCurve:ho,CubicBezierCurve3:gc,EllipseCurve:ma,LineCurve:uo,LineCurve3:xc,QuadraticBezierCurve:fo,QuadraticBezierCurve3:yc,SplineCurve:po}),_c=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gp[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Gp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},mo=class extends _c{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new uo(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new fo(this.currentPoint.clone(),new ye(e,t),new ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ho(this.currentPoint.clone(),new ye(e,t),new ye(i,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new po(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new ma(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ga=class extends mo{constructor(e){super(e),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new mo().fromJSON(s))}return this}};function dx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Gm(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=xx(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=n[d],g=n[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return go(r,a,t,o,c,l,0),a}function Gm(n,e,t,i,s){let r;if(s===Rx(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=zp(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=zp(a/i|0,n[a],n[a+1],r);return r&&xa(r,r.next)&&(yo(r),r=r.next),r}function vr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(xa(t,t.next)||Vt(t.prev,t,t.next)===0)){if(yo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function go(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Mx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?px(n,i,s,r):fx(n)){e.push(c.i,n.i,l.i),yo(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=mx(vr(n),e),go(n,e,t,i,s,r,2)):a===2&&gx(n,e,t,i,s,r):go(vr(n),e,t,i,s,r,1);break}}}function fx(n){let e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Va(s,o,r,c,a,l,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function px(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Vt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),b=Math.max(o,c,l),p=Math.max(h,u,d),m=Xu(f,g,e,t,i),x=Xu(b,p,e,t,i),S=n.prevZ,v=n.nextZ;for(;S&&S.z>=m&&v&&v.z<=x;){if(S.x>=f&&S.x<=b&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&Va(o,h,c,u,l,d,S.x,S.y)&&Vt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=b&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Va(o,h,c,u,l,d,v.x,v.y)&&Vt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=m;){if(S.x>=f&&S.x<=b&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&Va(o,h,c,u,l,d,S.x,S.y)&&Vt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=b&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Va(o,h,c,u,l,d,v.x,v.y)&&Vt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function mx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!xa(i,s)&&Hm(i,t,t.next,s)&&xo(i,s)&&xo(s,i)&&(e.push(i.i,t.i,s.i),yo(t),yo(t.next),t=n=s),t=t.next}while(t!==n);return vr(t)}function gx(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ex(a,o)){let c=Vm(a,o);a=vr(a,a.next),c=vr(c,c.next),go(a,e,t,i,s,r,0),go(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function xx(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Gm(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(wx(l))}s.sort(yx);for(let r=0;r<s.length;r++)t=_x(s[r],t);return t}function yx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function _x(n,e){let t=vx(n,e);if(!t)return e;let i=Vm(t,n);return vr(i,i.next),vr(t,t.next)}function vx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(xa(n,t))return t;do{if(xa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&zm(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);xo(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&bx(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function bx(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function Mx(n,e,t,i){let s=n;do s.z===0&&(s.z=Xu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sx(s)}function Sx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Xu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function wx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function zm(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Va(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&zm(n,e,t,i,s,r,a,o)}function Ex(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Tx(n,e)&&(xo(n,e)&&xo(e,n)&&Ax(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||xa(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function xa(n,e){return n.x===e.x&&n.y===e.y}function Hm(n,e,t,i){let s=$l(Vt(n,e,t)),r=$l(Vt(n,e,i)),a=$l(Vt(t,i,n)),o=$l(Vt(t,i,e));return!!(s!==r&&a!==o||s===0&&Wl(n,t,e)||r===0&&Wl(n,i,e)||a===0&&Wl(t,n,i)||o===0&&Wl(t,e,i))}function Wl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function $l(n){return n>0?1:n<0?-1:0}function Tx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Hm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function xo(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function Ax(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Vm(n,e){let t=qu(n.i,n.x,n.y),i=qu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function zp(n,e,t,i){let s=qu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function yo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rx(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Yu=class{static triangulate(e,t,i=2){return dx(e,t,i)}},ia=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Hp(e),Vp(i,e);let a=e.length;t.forEach(Hp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Vp(i,t[c]);let o=Yu.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Hp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Vp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ri=class n extends co{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var mi=class n extends Et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],b=[],p=[];for(let m=0;m<h;m++){let x=m*d-a;for(let S=0;S<l;S++){let v=S*u-r;g.push(v,-x,0),b.push(0,0,1),p.push(S/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let S=x+l*m,v=x+l*(m+1),A=x+1+l*(m+1),T=x+1+l*m;f.push(S,v,T),f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(b,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ya=class n extends Et{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new C,g=new ye;for(let b=0;b<=s;b++){for(let p=0;p<=i;p++){let m=r+p/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let b=0;b<s;b++){let p=b*(i+1);for(let m=0;m<i;m++){let x=m+p,S=x,v=x+i+1,A=x+i+2,T=x+1;o.push(S,v,T),o.push(v,A,T)}}this.setIndex(o),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},_o=class n extends Et{constructor(e=new ga([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(a,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;ia.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];ia.isClockWise(x)===!0&&(g[p]=x.reverse())}let b=ia.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,m=b.length;p<m;p++){let x=b[p],S=x[0]+u,v=x[1]+u,A=x[2]+u;i.push(S,v,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Cx(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Cx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Wt=class n extends Et{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,d=new C,f=[],g=[],b=[],p=[];for(let m=0;m<=i;m++){let x=[],S=m/i,v=a+S*o,A=e*Math.cos(v),T=Math.sqrt(e*e-A*A),y=0;m===0&&a===0?y=.5/t:m===i&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let N=E/t,I=s+N*r;u.x=-T*Math.cos(I),u.y=A,u.z=T*Math.sin(I),g.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),p.push(N+y,1-S),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<t;x++){let S=h[m][x+1],v=h[m][x],A=h[m+1][x],T=h[m+1][x+1];(m!==0||a>0)&&f.push(S,v,T),(m!==i-1||c<Math.PI)&&f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(b,3)),this.setAttribute("uv",new st(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ci=class n extends Et{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new C,f=new C,g=new C;for(let b=0;b<=i;b++){let p=a+b/i*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(x),f.y=(e+t*Math.cos(p))*Math.sin(x),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(b/i)}}for(let b=1;b<=i;b++)for(let p=1;p<=s;p++){let m=(s+1)*b+p-1,x=(s+1)*(b-1)+p-1,S=(s+1)*(b-1)+p,v=(s+1)*b+p;c.push(m,x,v),c.push(x,S,v)}this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Tr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Wp(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Wp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Fn(n){let e={};for(let t=0;t<n.length;t++){let i=Tr(n[t]);for(let s in i)e[s]=i[s]}return e}function Wp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Px(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Td(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Wm={clone:Tr,merge:Fn},Ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ix,this.fragmentShader=Lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=Px(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vc=class extends gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Rt=class extends Ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bc=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mc=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Bs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vu:r=e,o=2*t-i;break;case Wu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Vu:a=e,c=2*i-t;break;case Wu:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),b=g*g,p=b*g,m=-d*p+2*d*b-d*g,x=(1+d)*p+(-1.5-2*d)*b+(-.5+d)*g+1,S=(-1-f)*p+(1.5+f)*b+.5*g,v=f*p-f*b;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+x*a[l+A]+S*a[c+A]+v*a[u+A];return r}},wc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Ec=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tc=class extends Bs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-t)/(s-t),b=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*b+a[c+p]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let b=a[l+g],p=a[c+g],m=f*d+g*2,x=u[m],S=u[m+1],v=e*d+g*2,A=h[v],T=h[v+1],y=Nx(i,t,x,A,s);r[g]=$m(y,b,S,T,p)}return r}};function $m(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Dx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Nx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=$m(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Dx(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ri=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qr(t,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Qr(e.times,Array),values:Qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Xl(e.settings)&&(i.settings={inTangents:Qr(e.settings.inTangents,Array),outTangents:Qr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qa:t=this.InterpolantFactoryMethodDiscrete;break;case rc:t=this.InterpolantFactoryMethodLinear;break;case Zl:t=this.InterpolantFactoryMethodSmooth;break;case zu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return Zl;case this.InterpolantFactoryMethodBezier:return zu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Xl(this.settings)&&($p(this.settings.inTangents,e),$p(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Xl(this.settings)&&(Xp(this.settings.inTangents,e),Xp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){$e("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Bg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){$e("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let b=t[u+g];if(b!==t[d+g]||b!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $p(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Xp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=rc;var ks=class extends ri{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=qa;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};Ac.prototype.ValueTypeName="color";var Rc=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};Rc.prototype.ValueTypeName="number";var Cc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Nn.slerpFlat(r,0,a,l-o,a,l,c);return r}},vo=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends ri{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=qa;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};Pc.prototype.ValueTypeName="vector";var Ic=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xm=new Ic,Lc=class{constructor(e){this.manager=e!==void 0?e:Xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bo=class extends _a{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gu=new rt,qp=new C,Yp=new C,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qp.setFromMatrixPosition(e.matrixWorld),t.position.copy(qp),Yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===aa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ql=new C,Yl=new Nn,Hi=new C,So=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ql,Yl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Yl,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ql,Yl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Yl,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ns=new C,Zp=new ye,Jp=new ye,Dn=class extends So{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ac*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ac*2*Math.atan(Math.tan(pu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,Zp,Jp),t.subVectors(Jp,Zp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zu=class extends Mo{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},wo=class extends _a{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Eo=class extends So{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ju=class extends Mo{constructor(){super(new Eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends _a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Ju}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ea=-90,ta=1,va=class extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(ea,ta,e,t);s.layers=this.layers,this.add(s);let r=new Dn(ea,ta,e,t);r.layers=this.layers,this.add(r);let a=new Dn(ea,ta,e,t);a.layers=this.layers,this.add(a);let o=new Dn(ea,ta,e,t);o.layers=this.layers,this.add(o);let c=new Dn(ea,ta,e,t);c.layers=this.layers,this.add(c);let l=new Dn(ea,ta,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Dc=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ad="\\[\\]\\.:\\/",Fx=new RegExp("["+Ad+"]","g"),Rd="[^"+Ad+"]",Ux="[^"+Ad.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",Rd),Bx=/(WCOD+)?/.source.replace("WCOD",Ux),kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rd),Gx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rd),zx=new RegExp("^"+Ox+Bx+kx+Gx+"$"),Hx=["material","materials","bones","map"],ju=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fx,"")}static parseTrackName(e){let t=zx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=ju;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PS=new Float32Array(1);var jp=new rt,Ao=class{constructor(e,t,i=0,s=1/0){this.ray=new xr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jp),this}intersectObject(e,t=!0,i=[]){return Ku(e,this,i,t),i.sort(Kp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ku(e[s],this,i,t);return i.sort(Kp),i}};function Kp(n,e){return n.distance-e.distance}function Ku(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ku(r[a],e,t,!0)}}var Ro=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ge("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Nd=class Nd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Nd.prototype.isMatrix2=!0;var Qu=Nd;function Cd(n,e,t,i){let s=Vx(i);switch(t){case yd:return n*e;case Hc:return n*e/s.components*s.byteLength;case Vc:return n*e/s.components*s.byteLength;case Hs:return n*e*2/s.components*s.byteLength;case Wc:return n*e*2/s.components*s.byteLength;case _d:return n*e*3/s.components*s.byteLength;case Li:return n*e*4/s.components*s.byteLength;case $c:return n*e*4/s.components*s.byteLength;case Po:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:case Zc:return Math.max(n,16)*Math.max(e,8)/4;case Xc:case Yc:return Math.max(n,8)*Math.max(e,8)/2;case Jc:case jc:case Qc:case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kc:case No:case th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gh:case xh:case yh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _h:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Fo:case bh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vx(n){switch(n){case Zn:case pd:return{byteLength:1,components:1};case wa:case md:case Ii:return{byteLength:2,components:1};case Gc:case zc:return{byteLength:2,components:4};case Pi:case kc:case xi:return{byteLength:4,components:1};case gd:case xd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function p0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Zx(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],b=u[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let b=u[f];n.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jx=`#ifdef USE_ALPHAHASH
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
#endif`,Kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ey=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ty=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ny=`#ifdef USE_AOMAP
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
#endif`,iy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sy=`#ifdef USE_BATCHING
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
#endif`,ry=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ly=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cy=`#ifdef USE_IRIDESCENCE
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
#endif`,hy=`#ifdef USE_BUMPMAP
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
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,my=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_y=`#define PI 3.141592653589793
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
} // validated`,vy=`vec3 transformedNormal = objectNormal;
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
#endif`,by=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ey="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ty=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iy=`#ifdef USE_ENVMAP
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
#endif`,Ly=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ny=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uy=`#ifdef USE_GRADIENTMAP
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
}`,Oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,By=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zy=`#ifdef USE_ENVMAP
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
#endif`,Hy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xy=`PhysicalMaterial material;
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
#endif`,qy=`uniform sampler2D dfgLUT;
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
}`,Yy=`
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
#endif`,Zy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r_=`#if defined( USE_POINTS_UV )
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
#endif`,a_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c_=`#if defined( USE_MORPHCOLORS )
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
#endif`,h_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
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
#endif`,d_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y_=`#ifdef USE_NORMALMAP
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
#endif`,__=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N_=`float getShadowMask() {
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
}`,F_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,O_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,k_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform float backgroundBlurriness;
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`#include <common>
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
}`,nv=`#if DEPTH_PACKING == 3200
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
}`,iv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,fv=`#define MATCAP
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
}`,pv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,xv=`#define PHONG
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
}`,yv=`#define PHONG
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
}`,_v=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,bv=`#define TOON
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
}`,Mv=`#define TOON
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
}`,Sv=`uniform float size;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Tv=`uniform vec3 color;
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
}`,Av=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Jx,alphahash_pars_fragment:jx,alphamap_fragment:Kx,alphamap_pars_fragment:Qx,alphatest_fragment:ey,alphatest_pars_fragment:ty,aomap_fragment:ny,aomap_pars_fragment:iy,batching_pars_vertex:sy,batching_vertex:ry,begin_vertex:ay,beginnormal_vertex:oy,bsdfs:ly,iridescence_fragment:cy,bumpmap_pars_fragment:hy,clipping_planes_fragment:uy,clipping_planes_pars_fragment:dy,clipping_planes_pars_vertex:fy,clipping_planes_vertex:py,color_fragment:my,color_pars_fragment:gy,color_pars_vertex:xy,color_vertex:yy,common:_y,defaultnormal_vertex:vy,displacementmap_pars_vertex:by,displacementmap_vertex:My,emissivemap_fragment:Sy,emissivemap_pars_fragment:wy,colorspace_fragment:Ey,colorspace_pars_fragment:Ty,envmap_fragment:Ay,envmap_common_pars_fragment:Ry,envmap_pars_fragment:Cy,envmap_pars_vertex:Py,envmap_physical_pars_fragment:zy,envmap_vertex:Iy,fog_vertex:Ly,fog_pars_vertex:Dy,fog_fragment:Ny,fog_pars_fragment:Fy,gradientmap_pars_fragment:Uy,lightmap_pars_fragment:Oy,lights_lambert_fragment:By,lights_lambert_pars_fragment:ky,lights_pars_begin:Gy,lights_toon_fragment:Hy,lights_toon_pars_fragment:Vy,lights_phong_fragment:Wy,lights_phong_pars_fragment:$y,lights_physical_fragment:Xy,lights_physical_pars_fragment:qy,lights_fragment_begin:Yy,lights_fragment_maps:Zy,lights_fragment_end:Jy,lightprobes_pars_fragment:jy,logdepthbuf_fragment:Ky,logdepthbuf_pars_fragment:Qy,logdepthbuf_pars_vertex:e_,logdepthbuf_vertex:t_,map_fragment:n_,map_pars_fragment:i_,map_particle_fragment:s_,map_particle_pars_fragment:r_,metalnessmap_fragment:a_,metalnessmap_pars_fragment:o_,morphinstance_vertex:l_,morphcolor_vertex:c_,morphnormal_vertex:h_,morphtarget_pars_vertex:u_,morphtarget_vertex:d_,normal_fragment_begin:f_,normal_fragment_maps:p_,normal_pars_fragment:m_,normal_pars_vertex:g_,normal_vertex:x_,normalmap_pars_fragment:y_,clearcoat_normal_fragment_begin:__,clearcoat_normal_fragment_maps:v_,clearcoat_pars_fragment:b_,iridescence_pars_fragment:M_,opaque_fragment:S_,packing:w_,premultiplied_alpha_fragment:E_,project_vertex:T_,dithering_fragment:A_,dithering_pars_fragment:R_,roughnessmap_fragment:C_,roughnessmap_pars_fragment:P_,shadowmap_pars_fragment:I_,shadowmap_pars_vertex:L_,shadowmap_vertex:D_,shadowmask_pars_fragment:N_,skinbase_vertex:F_,skinning_pars_vertex:U_,skinning_vertex:O_,skinnormal_vertex:B_,specularmap_fragment:k_,specularmap_pars_fragment:G_,tonemapping_fragment:z_,tonemapping_pars_fragment:H_,transmission_fragment:V_,transmission_pars_fragment:W_,uv_pars_fragment:$_,uv_pars_vertex:X_,uv_vertex:q_,worldpos_vertex:Y_,background_vert:Z_,background_frag:J_,backgroundCube_vert:j_,backgroundCube_frag:K_,cube_vert:Q_,cube_frag:ev,depth_vert:tv,depth_frag:nv,distance_vert:iv,distance_frag:sv,equirect_vert:rv,equirect_frag:av,linedashed_vert:ov,linedashed_frag:lv,meshbasic_vert:cv,meshbasic_frag:hv,meshlambert_vert:uv,meshlambert_frag:dv,meshmatcap_vert:fv,meshmatcap_frag:pv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:xv,meshphong_frag:yv,meshphysical_vert:_v,meshphysical_frag:vv,meshtoon_vert:bv,meshtoon_frag:Mv,points_vert:Sv,points_frag:wv,shadow_vert:Ev,shadow_frag:Tv,sprite_vert:Av,sprite_frag:Rv},Me={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Zi={basic:{uniforms:Fn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Fn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Fn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Fn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Fn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ke(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Fn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Fn([Me.points,Me.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Fn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Fn([Me.common,Me.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Fn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Fn([Me.sprite,Me.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Fn([Me.common,Me.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Fn([Me.lights,Me.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Zi.physical={uniforms:Fn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var wh={r:0,b:0,g:0},Cv=new rt,m0=new Ye;m0.set(-1,0,0,0,1,0,0,0,1);function Pv(n,e,t,i,s,r){let a=new ke(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let v=x.backgroundBlurriness>0;S=e.get(S,v)}return S}function g(x){let S=!1,v=f(x);v===null?p(a,o):v&&v.isColor&&(p(v,1),S=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(x,S){let v=f(S);v&&v.isCubeTexture?(l===void 0&&(l=new ce(new ln(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Tr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(m0),l.material.toneMapped=dt.getTransfer(v.colorSpace)!==vt,(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ce(new mi(2,2),new gi({name:"BackgroundMaterial",uniforms:Tr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=dt.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,S){x.getRGB(wh,Td(n)),t.buffers.color.setClear(wh.r,wh.g,wh.b,S,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:g,addToRenderList:b,dispose:m}}function Iv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(F,O,X,L,W){let Z=!1,V=u(F,L,X,O);r!==V&&(r=V,l(r.object)),Z=f(F,L,X,W),Z&&g(F,L,X,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(F,O,X,L),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function u(F,O,X,L){let W=L.wireframe===!0,Z=i[O.id];Z===void 0&&(Z={},i[O.id]=Z);let V=F.isInstancedMesh===!0?F.id:0,re=Z[V];re===void 0&&(re={},Z[V]=re);let Y=re[X.id];Y===void 0&&(Y={},re[X.id]=Y);let te=Y[W];return te===void 0&&(te=d(c()),Y[W]=te),te}function d(F){let O=[],X=[],L=[];for(let W=0;W<t;W++)O[W]=0,X[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:L,object:F,attributes:{},index:null}}function f(F,O,X,L){let W=r.attributes,Z=O.attributes,V=0,re=X.getAttributes();for(let Y in re)if(re[Y].location>=0){let ne=W[Y],Le=Z[Y];if(Le===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(Le=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(Le=F.instanceColor)),ne===void 0||ne.attribute!==Le||Le&&ne.data!==Le.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function g(F,O,X,L){let W={},Z=O.attributes,V=0,re=X.getAttributes();for(let Y in re)if(re[Y].location>=0){let ne=Z[Y];ne===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor));let Le={};Le.attribute=ne,ne&&ne.data&&(Le.data=ne.data),W[Y]=Le,V++}r.attributes=W,r.attributesNum=V,r.index=L}function b(){let F=r.newAttributes;for(let O=0,X=F.length;O<X;O++)F[O]=0}function p(F){m(F,0)}function m(F,O){let X=r.newAttributes,L=r.enabledAttributes,W=r.attributeDivisors;X[F]=1,L[F]===0&&(n.enableVertexAttribArray(F),L[F]=1),W[F]!==O&&(n.vertexAttribDivisor(F,O),W[F]=O)}function x(){let F=r.newAttributes,O=r.enabledAttributes;for(let X=0,L=O.length;X<L;X++)O[X]!==F[X]&&(n.disableVertexAttribArray(X),O[X]=0)}function S(F,O,X,L,W,Z,V){V===!0?n.vertexAttribIPointer(F,O,X,W,Z):n.vertexAttribPointer(F,O,X,L,W,Z)}function v(F,O,X,L){b();let W=L.attributes,Z=X.getAttributes(),V=O.defaultAttributeValues;for(let re in Z){let Y=Z[re];if(Y.location>=0){let te=W[re];if(te===void 0&&(re==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),re==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){let ne=te.normalized,Le=te.itemSize,je=e.get(te);if(je===void 0)continue;let K=je.buffer,Se=je.type,Re=je.bytesPerElement,ze=Se===n.INT||Se===n.UNSIGNED_INT||te.gpuType===kc;if(te.isInterleavedBufferAttribute){let we=te.data,Qe=we.isInterleavedBuffer===!0?we.stride:we.itemSize,jt=te.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let We=0;We<Y.locationSize;We++)m(Y.location+We,we.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let We=0;We<Y.locationSize;We++)p(Y.location+We);n.bindBuffer(n.ARRAY_BUFFER,K);for(let We=0;We<Y.locationSize;We++)S(Y.location+We,Le/Y.locationSize,Se,ne,Qe*Re,(jt+Le/Y.locationSize*We)*Re,ze)}else{if(te.isInstancedBufferAttribute){for(let we=0;we<Y.locationSize;we++)m(Y.location+we,te.meshPerAttribute);F.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let we=0;we<Y.locationSize;we++)p(Y.location+we);n.bindBuffer(n.ARRAY_BUFFER,K);for(let we=0;we<Y.locationSize;we++)S(Y.location+we,Le/Y.locationSize,Se,ne,Le*Re,Le/Y.locationSize*we*Re,ze)}}else if(V!==void 0){let ne=V[re];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(Y.location,ne);break;case 3:n.vertexAttrib3fv(Y.location,ne);break;case 4:n.vertexAttrib4fv(Y.location,ne);break;default:n.vertexAttrib1fv(Y.location,ne)}}}}x()}function A(){N();for(let F in i){let O=i[F];for(let X in O){let L=O[X];for(let W in L){let Z=L[W];for(let V in Z)h(Z[V].object),delete Z[V];delete L[W]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;let O=i[F.id];for(let X in O){let L=O[X];for(let W in L){let Z=L[W];for(let V in Z)h(Z[V].object),delete Z[V];delete L[W]}}delete i[F.id]}function y(F){for(let O in i){let X=i[O];for(let L in X){let W=X[L];if(W[F.id]===void 0)continue;let Z=W[F.id];for(let V in Z)h(Z[V].object),delete Z[V];delete W[F.id]}}}function E(F){for(let O in i){let X=i[O],L=F.isInstancedMesh===!0?F.id:0,W=X[L];if(W!==void 0){for(let Z in W){let V=W[Z];for(let re in V)h(V[re].object),delete V[re];delete W[Z]}delete X[L],Object.keys(X).length===0&&delete i[O]}}}function N(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:p,disableUnusedAttributes:x}}function Lv(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Li&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Zn&&y!==xi&&!E&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ge("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:v,maxSamples:A,samples:T}}function Nv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ti,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,b=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let x=r?0:i,S=x*4,v=m.clippingState||null;c.value=v,v=h(g,d,S,f);for(let A=0;A!==S;++A)v[A]=t[A];m.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let b=u!==null?u.length:0,p=null;if(b!==0){if(p=c.value,g!==!0||p===null){let m=f+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,v=f;S!==b;++S,v+=4)a.copy(u[S]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var Bo=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:Mr});r.uniforms.tEquirect.value=t;let a=new ce(s,r),o=t.minFilter;return t.minFilter===xs&&(t.minFilter=Hn),new va(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},qm=256,Fv=3,Uv=20,g0=256,x0=16,Ov=3,Bv=new C,kv=new ke,Th=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new va(1,10,null),this._boxMesh=new ce(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Bv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(kv));let p=new va(i,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qm,Fm(e))}_fromTexture(e,t){e.mapping===wr||e.mapping===Sa?this._setSize(e.image.length===0?qm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ym(e,!1,!1),i=Math.log2(e)-Fv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ym(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===wr||e.mapping===Sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gv(),this._integrationMaterial=zv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/x0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ov)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(g0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Ym(n,e,t){return new Bo(n,{minFilter:xs,generateMipmaps:e,type:Ii,colorSpace:Ya,depthBuffer:t})}function ko(n,e,t){return new gi({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:En,blending:Mr,depthTest:!1,depthWrite:!1})}function Gv(){return ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g0}u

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
	`)}function zv(){return ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:x0}},`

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
	`)}function Hv(){return ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uv}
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
	`)}function Zm(){return ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jm(){return ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Uc||f===Oc)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let b=new Bo(g.height);return b.fromEquirectangularTexture(n,d),e.set(d,b),d.addEventListener("dispose",l),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Uc||f===Oc,b=f===wr||f===Sa;if(g||b){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Th(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return g&&x&&x.height>0||b&&x&&c(x)?(i===null&&(i=new Th(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Uc?d.mapping=wr:f===Oc&&(d.mapping=Sa),d}function c(d){let f=0,g=6;for(let b=0;b<g;b++)d[b]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Wv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Wa("WebGLRenderer: "+i+" extension not supported."),s}}}function $v(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(g){let b=g.attributes;for(let p in b)e.update(b[p],n.ARRAY_BUFFER)}function u(g){let b=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=b!==null?b.array.length:p.array.length/3-1,S=p.count>=65535?no:to,v=new S(Math.ceil(x/3)*6,1),A=v.array;if(b!==null){let y=b.array;m=b.version;for(let E=0,N=0;E<x;E+=3){let I=y[E+0],F=y[E+1],O=y[E+2];A[N++]=I,A[N++]=F,A[N++]=F,A[N++]=O,A[N++]=O,A[N++]=I}}else{m=p.version;for(let y=0,E=0;y<x;y+=3){let N=y+0,I=y+1,F=y+2;A[E++]=N,A[E++]=I,A[E++]=I,A[E++]=F,A[E++]=F,A[E++]=N}}v.version=m;let T=r.get(g);T&&e.remove(T),r.set(g,v)}function d(g){let b=r.get(g);if(b){let p=g.index;p!==null&&b.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let b=s[g].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Xv(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let b=0;for(let p=0;p<f;p++)b+=d[p];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function qv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Yv(n,e,t){let i=new WeakMap,s=new Ot;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let N=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),b===!0&&(S=3);let v=o.attributes.position.count*S,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*A*4*u),y=new Ka(T,v,A,u);y.type=xi,y.needsUpdate=!0;let E=S*4;for(let I=0;I<u;I++){let F=p[I],O=m[I],X=x[I],L=v*A*4*I;for(let W=0;W<F.count;W++){let Z=W*E;f===!0&&(s.fromBufferAttribute(F,W),T[L+Z+0]=s.x,T[L+Z+1]=s.y,T[L+Z+2]=s.z,T[L+Z+3]=0),g===!0&&(s.fromBufferAttribute(O,W),T[L+Z+4]=s.x,T[L+Z+5]=s.y,T[L+Z+6]=s.z,T[L+Z+7]=0),b===!0&&(s.fromBufferAttribute(X,W),T[L+Z+8]=s.x,T[L+Z+9]=s.y,T[L+Z+10]=s.z,T[L+Z+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new ye(v,A)},i.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Zv(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Jv={[ad]:"LINEAR_TONE_MAPPING",[od]:"REINHARD_TONE_MAPPING",[ld]:"CINEON_TONE_MAPPING",[cd]:"ACES_FILMIC_TONE_MAPPING",[ud]:"AGX_TONE_MAPPING",[dd]:"NEUTRAL_TONE_MAPPING",[hd]:"CUSTOM_TONE_MAPPING"};function jv(n,e,t,i,s,r){let a=new ni(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Et;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let u=new vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ce(h,u),f=new Eo(-1,1,1,-1,0,1),g=null,b=null,p=!1,m,x=null,S=[],v=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),c!==null&&c.setSize(A,T);for(let y=0;y<S.length;y++){let E=S[y];E.setSize&&E.setSize(A,T)}},this.setEffects=function(A){S=A,v=S.length>0&&S[0].isRenderPass===!0;let T=a.width,y=a.height;S.length>0&&o===null&&(o=new ni(T,y,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),c=new ni(T,y,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&S.some(N=>N.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new ms(T,y),r===!0&&(l.format=ys,l.type=Er)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let N=0;N<S.length;N++){let I=S[N];I.setSize&&I.setSize(T,y),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(A,T){if(p||A.toneMapping===qi&&S.length===0)return!1;if(x=T,T!==null){let y=T.width,E=T.height;(a.width!==y||a.height!==E)&&this.setSize(y,E)}return v===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=qi,!0},this.hasRenderPass=function(){return v},this.end=function(A,T){A.toneMapping=m,p=!0;let y=a,E=o;for(let N=0;N<S.length;N++){let I=S[N];I.enabled!==!1&&(I.render(A,E,y,T),I.needsSwap!==!1&&(y=E,E=E===o?c:o))}if(g!==A.outputColorSpace||b!==A.toneMapping){g=A.outputColorSpace,b=A.toneMapping,u.defines={},dt.getTransfer(g)===vt&&(u.defines.SRGB_TRANSFER="");let N=Jv[b];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,A.setRenderTarget(x),A.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var y0=new Vn,_0=new ms(1,1),v0=new oo(1),b0=new Ka,M0=new cc,S0=new ao,jm=[],Km=[],Qm=new Float32Array(16),e0=new Float32Array(9),t0=new Float32Array(4);function Ta(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=jm[s];if(r===void 0&&(r=new Float32Array(s),jm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rh(n,e){let t=Km[e];t===void 0&&(t=new Int32Array(e),Km[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Kv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function nb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;t0.set(i),n.uniformMatrix2fv(this.addr,!1,t0),hn(t,i)}}function ib(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;e0.set(i),n.uniformMatrix3fv(this.addr,!1,e0),hn(t,i)}}function sb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Qm.set(i),n.uniformMatrix4fv(this.addr,!1,Qm),hn(t,i)}}function rb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function cb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function Ch(n){return n.version===0&&(n.compareFunction=Md,n.needsUpdate=!0),n}function fb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ch(_0):r=y0,t.setTexture2D(e||r,s)}function pb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||M0,s)}function mb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ch(v0):r=S0,t.setTextureCube(e||r,s)}function gb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||b0,s)}function xb(n){switch(n){case 5126:return Kv;case 35664:return Qv;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ab;case 35668:case 35672:return ob;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return hb;case 36295:return ub;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}function yb(n,e){n.uniform1fv(this.addr,e)}function _b(n,e){let t=Ta(e,this.size,2);n.uniform2fv(this.addr,t)}function vb(n,e){let t=Ta(e,this.size,3);n.uniform3fv(this.addr,t)}function bb(n,e){let t=Ta(e,this.size,4);n.uniform4fv(this.addr,t)}function Mb(n,e){let t=Ta(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Sb(n,e){let t=Ta(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wb(n,e){let t=Ta(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Eb(n,e){n.uniform1iv(this.addr,e)}function Tb(n,e){n.uniform2iv(this.addr,e)}function Ab(n,e){n.uniform3iv(this.addr,e)}function Rb(n,e){n.uniform4iv(this.addr,e)}function Cb(n,e){n.uniform1uiv(this.addr,e)}function Pb(n,e){n.uniform2uiv(this.addr,e)}function Ib(n,e){n.uniform3uiv(this.addr,e)}function Lb(n,e){n.uniform4uiv(this.addr,e)}function Db(n,e,t){let i=this.cache,s=e.length,r=Rh(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ch(_0):a=y0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Nb(n,e,t){let i=this.cache,s=e.length,r=Rh(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||M0,r[a])}function Fb(n,e,t){let i=this.cache,s=e.length,r=Rh(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ch(v0):a=S0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ub(n,e,t){let i=this.cache,s=e.length,r=Rh(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||b0,r[a])}function Ob(n){switch(n){case 5126:return yb;case 35664:return _b;case 35665:return vb;case 35666:return bb;case 35674:return Mb;case 35675:return Sb;case 35676:return wb;case 5124:case 35670:return Eb;case 35667:case 35671:return Tb;case 35668:case 35672:return Ab;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Pb;case 36295:return Ib;case 36296:return Lb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Nb;case 35680:case 36300:case 36308:case 36293:return Fb;case 36289:case 36303:case 36311:case 36292:return Ub}}var Od=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=xb(t.type)}},Bd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ob(t.type)}},kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Fd=/(\w+)(\])?(\[|\.)?/g;function n0(n,e){n.seq.push(e),n.map[e.id]=e}function Bb(n,e,t){let i=n.name,s=i.length;for(Fd.lastIndex=0;;){let r=Fd.exec(i),a=Fd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){n0(t,l===void 0?new Od(o,n,e):new Bd(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new kd(o),n0(t,u)),t=u}}}var Ea=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Bb(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function i0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var kb=37297,Gb=0;function zb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var s0=new Ye;function Hb(n){dt._getMatrix(s0,dt.workingColorSpace,n);let e=`mat3( ${s0.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Za:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function r0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+zb(n.getShaderSource(e),o)}else return r}function Vb(n,e){let t=Hb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wb={[ad]:"Linear",[od]:"Reinhard",[ld]:"Cineon",[cd]:"ACESFilmic",[ud]:"AgX",[dd]:"Neutral",[hd]:"Custom"};function $b(n,e){let t=Wb[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Eh=new C;function Xb(){dt.getLuminanceCoefficients(Eh);let n=Eh.x.toFixed(4),e=Eh.y.toFixed(4),t=Eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function Yb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Oo(n){return n!==""}function a0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function o0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(n){return n.replace(Jb,jb)}function jb(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gd(t)}var Kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(n){return n.replace(Kb,Qb)}function Qb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function c0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var eM={[br]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function tM(n){return eM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nM={[Sa]:"ENVMAP_MODE_REFRACTION"};function iM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sM={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[vm]:"ENVMAP_BLENDING_MIX",[bm]:"ENVMAP_BLENDING_ADD"};function rM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sM[n.combine]||"ENVMAP_BLENDING_NONE"}function aM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=tM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iM(t),u=rM(t),d=qb(t),f=Yb(r),g=s.createProgram(),b,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oo).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oo).join(`
`),p.length>0&&(p+=`
`)):(b=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),p=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?it.tonemapping_pars_fragment:"",t.toneMapping!==qi?$b("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Vb("linearToOutputTexel",t.outputColorSpace),Xb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oo).join(`
`)),a=Gd(a),a=a0(a,t),a=o0(a,t),o=Gd(o),o=a0(o,t),o=o0(o,t),a=l0(a),o=l0(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+b+a,S=m+p+o,v=i0(s,s.VERTEX_SHADER,x),A=i0(s,s.FRAGMENT_SHADER,S);s.attachShader(g,v),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(I){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(v)||"",X=s.getShaderInfoLog(A)||"",L=F.trim(),W=O.trim(),Z=X.trim(),V=!0,re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,A);else{let Y=r0(s,v,"vertex"),te=r0(s,A,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+Y+`
`+te)}else L!==""?Ge("WebGLProgram: Program Info Log:",L):(W===""||Z==="")&&(re=!1);re&&(I.diagnostics={runnable:V,programLog:L,vertexShader:{log:W,prefix:b},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(v),s.deleteShader(A),y=new Ea(s,g),E=Zb(s,g)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,kb)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=A,this}var oM=0,zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hd(e),t.set(e,i)),i}},Hd=class{constructor(e){this.id=oM++,this.code=e,this.usedTimes=0}};function lM(n){return n===Hs||n===No||n===Fo}function cM(n,e,t,i,s,r){let a=new ca,o=new zd,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,E,N,I,F,O){let X=I.fog,L=F.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=e.get(y.envMap||W,Z),re=d[y.type],Y=i.precision;y.precision!==null&&(Y=i.getMaxPrecision(y.precision),Y!==y.precision&&Ge("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));let te=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ne=te!==void 0?te.length:0,Le=0;L.morphAttributes.position!==void 0&&(Le=1),L.morphAttributes.normal!==void 0&&(Le=2),L.morphAttributes.color!==void 0&&(Le=3);let je,K,Se,Re;if(re){let be=Zi[re];je=be.vertexShader,K=be.fragmentShader}else{je=y.vertexShader,K=y.fragmentShader;let be=o.getVertexShaderStage(y),Mt=o.getFragmentShaderStage(y);o.update(y,be,Mt),Se=be.id,Re=Mt.id}let ze=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Qe=F.isInstancedMesh===!0,jt=F.isBatchedMesh===!0,We=!!y.map,bt=!!y.matcap,St=!!V,ct=St&&V.isPMREMTexture===!0,Sn=!!y.aoMap,rn=!!y.lightMap,qn=!!y.bumpMap&&y.wireframe===!1,zt=!!y.normalMap,zi=!!y.displacementMap,pn=!!y.emissiveMap,li=!!y.metalnessMap,ci=!!y.roughnessMap,hi=y.anisotropy>0,U=y.clearcoat>0,ui=y.diffuseRoughness>0,Ft=y.dispersion>0,Ut=y.retroreflectivity>0,_e=y.iridescence>0,an=y.sheen>0,He=y.transmission>0,Ze=hi&&!!y.anisotropyMap,R=U&&!!y.clearcoatMap,M=U&&!!y.clearcoatNormalMap,G=U&&!!y.clearcoatRoughnessMap,ie=ui&&!!y.diffuseRoughnessMap,ee=_e&&!!y.iridescenceMap,he=_e&&!!y.iridescenceThicknessMap,ge=an&&!!y.sheenColorMap,J=an&&!!y.sheenRoughnessMap,j=!!y.specularMap,fe=!!y.specularColorMap,P=!!y.specularIntensityMap,Q=He&&!!y.transmissionMap,q=He&&!!y.thicknessMap,pe=!!y.gradientMap,le=!!y.alphaMap,ue=y.alphaTest>0,Ue=!!y.alphaHash,nt=!!y.extensions,ae=qi;y.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Be=ct?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,tt={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:je,fragmentShader:K,defines:y.defines,customVertexShaderID:Se,customFragmentShaderID:Re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:jt,batchingColor:jt&&F._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&F.instanceColor!==null,instancingMorph:Qe&&F.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:We,matcap:bt,envMap:St,envMapMode:St&&V.mapping,envMapPMREM:ct,envMapMaxLod:ct?Be.length-1:null,envMapSize:ct?Be[0].width:null,aoMap:Sn,lightMap:rn,bumpMap:qn,normalMap:zt,displacementMap:zi,emissiveMap:pn,normalMapObjectSpace:zt&&y.normalMapType===wm,normalMapTangentSpace:zt&&y.normalMapType===Mh,packedNormalMap:zt&&y.normalMapType===Mh&&lM(y.normalMap.format),metalnessMap:li,roughnessMap:ci,anisotropy:hi,anisotropyMap:Ze,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:ui,diffuseRoughnessMap:ie,dispersion:Ft,retroreflection:Ut,iridescence:_e,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:an,sheenColorMap:ge,sheenRoughnessMap:J,specularMap:j,specularColorMap:fe,specularIntensityMap:P,transmission:He,transmissionMap:Q,thicknessMap:q,gradientMap:pe,opaque:y.transparent===!1&&y.blending===Ma&&y.alphaToCoverage===!1,alphaMap:le,alphaTest:ue,alphaHash:Ue,combine:y.combine,mapUv:We&&f(y.map.channel),aoMapUv:Sn&&f(y.aoMap.channel),lightMapUv:rn&&f(y.lightMap.channel),bumpMapUv:qn&&f(y.bumpMap.channel),normalMapUv:zt&&f(y.normalMap.channel),displacementMapUv:zi&&f(y.displacementMap.channel),emissiveMapUv:pn&&f(y.emissiveMap.channel),metalnessMapUv:li&&f(y.metalnessMap.channel),roughnessMapUv:ci&&f(y.roughnessMap.channel),anisotropyMapUv:Ze&&f(y.anisotropyMap.channel),clearcoatMapUv:R&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:fe&&f(y.specularColorMap.channel),specularIntensityMapUv:P&&f(y.specularIntensityMap.channel),transmissionMapUv:Q&&f(y.transmissionMap.channel),thicknessMapUv:q&&f(y.thicknessMap.channel),alphaMapUv:le&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(zt||hi),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(We||le),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&zt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Le,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:We&&y.map.isVideoTexture===!0&&dt.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:pn&&y.emissiveMap.isVideoTexture===!0&&dt.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===$t,flipSided:y.side===En,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:nt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&y.extensions.multiDraw===!0||jt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function b(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)E.push(N),E.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(p(E,y),m(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function p(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function m(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let E=d[y.type],N;if(E){let I=Zi[E];N=Wm.clone(I.uniforms)}else N=y.uniforms;return N}function S(y,E){let N=h.get(E);return N!==void 0?++N.usedTimes:(N=new aM(n,E,y,s),l.push(N),h.set(E,N)),N}function v(y){if(--y.usedTimes===0){let E=l.indexOf(y);l[E]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:x,acquireProgram:S,releaseProgram:v,releaseShaderCache:A,programs:l,dispose:T}}function hM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function uM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function h0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function u0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,b,p,m){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:p,group:m},n[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=a(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=p,x.group=m),e++,x}function c(d,f,g,b,p,m,x){x.reversedDepth===!0&&(p=-p);let S=o(d,f,g,b,p,m);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(d,f,g,b,p,m){let x=o(d,f,g,b,p,m);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||uM),i.length>1&&i.sort(f||h0),s.length>1&&s.sort(f||h0)}function u(){for(let d=e,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function dM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new u0,n.set(i,[a])):s>=r.length?(a=new u0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function fM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new ke};break;case"SpotLight":t={position:new C,direction:new C,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function pM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var mM=0;function gM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function xM(n){let e=new fM,t=pM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);let s=new C,r=new rt,a=new rt;function o(l){let h=0,u=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,b=0,p=0,m=0,x=0,S=0,v=0,A=0,T=0,y=0,E=0,N=0,I=0;l.sort(gM);for(let O=0,X=l.length;O<X;O++){let L=l[O],W=L.color,Z=L.intensity,V=L.distance,re=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Hs?re=L.shadow.map.texture:re=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=W.r*Z,u+=W.g*Z,d+=W.b*Z;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],Z);I++}else if(L.isSunLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[g]=ne,i.sunShadowMap[g]=re;let Le=te.getViewportCount();for(let je=0;je<Le;je++)i.sunShadowMatrix[b+je]=te.getMatrix(je),i.sunShadowCascade[b+je]=te._cascadeData[je];b+=Le,g++}i.sun[f]=Y,f++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.directionalShadow[p]=ne,i.directionalShadowMap[p]=re,i.directionalShadowMatrix[p]=L.shadow.matrix,A++}i.directional[p]=Y,p++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(W).multiplyScalar(Z),Y.distance=V,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[x]=Y;let te=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,te.updateMatrices(L),L.castShadow&&N++),i.spotLightMatrix[x]=te.matrix,L.castShadow){let ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.spotShadow[x]=ne,i.spotShadowMap[x]=re,y++}x++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(W).multiplyScalar(Z),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=Y,S++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let te=L.shadow,ne=t.get(L);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,ne.shadowCameraNear=te.camera.near,ne.shadowCameraFar=te.camera.far,i.pointShadow[m]=ne,i.pointShadowMap[m]=re,i.pointShadowMatrix[m]=L.shadow.matrix,T++}i.point[m]=Y,m++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(Z),Y.groundColor.copy(L.groundColor).multiplyScalar(Z),i.hemi[v]=Y,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let F=i.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==m||F.spotLength!==x||F.rectAreaLength!==S||F.hemiLength!==v||F.numSunShadows!==g||F.numDirectionalShadows!==A||F.numPointShadows!==T||F.numSpotShadows!==y||F.numSpotMaps!==E||F.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=p,i.spot.length=x,i.rectArea.length=S,i.point.length=m,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-N,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=I,F.sunLength=f,F.directionalLength=p,F.pointLength=m,F.spotLength=x,F.rectAreaLength=S,F.hemiLength=v,F.numSunShadows=g,F.numDirectionalShadows=A,F.numPointShadows=T,F.numSpotShadows=y,F.numSpotMaps=E,F.numLightProbes=I,i.version=mM++)}function c(l,h){let u=0,d=0,f=0,g=0,b=0,p=0,m=h.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let v=l[x];if(v.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(v.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let A=i.rectArea[b];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:i}}function d0(n){let e=new xM(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function yM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new d0(n),e.set(s,[o])):r>=a.length?(o=new d0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var _M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vM=`uniform sampler2D shadow_pass;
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
}`,bM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],MM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],f0=new rt,Uo=new C,Ud=new C;function SM(n,e,t){let i=new Fs,s=new ye,r=new ye,a=new Ot,o=new bc,c=new Mc,l={},h=t.maxTextureSize,u={[zs]:En,[En]:zs,[$t]:$t},d=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:_M,fragmentShader:vM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ce(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=br;let m=this.type;this.render=function(T,y,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===tm&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=br);let N=n.getRenderTarget(),I=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Mr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=m!==this.type;X&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(W=>W.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,W=T.length;L<W;L++){let Z=T[L],V=Z.shadow;if(V===void 0){Ge("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let re=V.getFrameExtents();s.multiply(re),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,V.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||X===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ba){if(Z.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ni(s.x,s.y,{format:Hs,type:Ii,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new ms(s.x,s.y,xi),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=ps,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vn,V.map.depthTexture.magFilter=vn}else Z.isPointLight?(V.map=new Bo(s.x),V.map.depthTexture=new oo(s.x,Pi)):(V.map=new ni(s.x,s.y),V.map.depthTexture=new ms(s.x,s.y,Pi)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=ps,this.type===br?(V.map.depthTexture.compareFunction=Y?bd:vd,V.map.depthTexture.minFilter=Hn,V.map.depthTexture.magFilter=Hn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vn,V.map.depthTexture.magFilter=vn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let te=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,E);let ne=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let Le=0;Le<te;Le++){let je=V.getCamera(Le);if(Z.isPointLight){let K=V.camera,Se=V.matrix,Re=Z.distance||K.far;Re!==K.far&&(K.far=Re,K.updateProjectionMatrix()),Uo.setFromMatrixPosition(Z.matrixWorld),K.position.copy(Uo),Ud.copy(K.position),Ud.add(bM[Le]),K.up.copy(MM[Le]),K.lookAt(Ud),K.updateMatrixWorld(),Se.makeTranslation(-Uo.x,-Uo.y,-Uo.z),f0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(f0,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Le),n.clear();else{Le===0&&(n.setRenderTarget(V.map),n.clear());let K=V.getViewport(Le);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(a)}i=V.getFrustum(Le),v(y,E,je,Z,ne,this.type)}V.isPointLightShadow!==!0&&this.type===ba&&x(V,E),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(N,I,F)};function x(T,y){let E=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new ni(s.x,s.y,{format:Hs,type:Ii}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,E,d,b,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,E,f,b,null)}function S(T,y,E,N){let I=null,F=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)I=F;else if(I=E.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=I.uuid,X=y.uuid,L=l[O];L===void 0&&(L={},l[O]=L);let W=L[X];W===void 0&&(W=I.clone(),L[X]=W,y.addEventListener("dispose",A)),I=W}if(I.visible=y.visible,I.wireframe=y.wireframe,N===ba?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:u[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let O=n.properties.get(I);O.light=E}return I}function v(T,y,E,N,I,F){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===ba)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let L=e.update(T),W=T.material;if(Array.isArray(W)){let Z=L.groups;for(let V=0,re=Z.length;V<re;V++){let Y=Z[V],te=W[Y.materialIndex];if(te&&te.visible){let ne=S(T,te,N,F);T.onBeforeShadow(n,T,y,E,L,ne,Y),n.renderBufferDirect(E,null,L,ne,T,Y),T.onAfterShadow(n,T,y,E,L,ne,Y)}}}else if(W.visible){let Z=S(T,W,N,F);T.onBeforeShadow(n,T,y,E,L,Z,null),n.renderBufferDirect(E,null,L,Z,T,null),T.onAfterShadow(n,T,y,E,L,Z,null)}}let X=T.children;for(let L=0,W=X.length;L<W;L++)v(X[L],y,E,N,I,F)}function A(T){T.target.removeEventListener("dispose",A);for(let E in l){let N=l[E],I=T.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function wM(n,e){function t(){let P=!1,Q=new Ot,q=null,pe=new Ot(0,0,0,0);return{setMask:function(le){q!==le&&!P&&(n.colorMask(le,le,le,le),q=le)},setLocked:function(le){P=le},setClear:function(le,ue,Ue,nt,ae){ae===!0&&(le*=nt,ue*=nt,Ue*=nt),Q.set(le,ue,Ue,nt),pe.equals(Q)===!1&&(n.clearColor(le,ue,Ue,nt),pe.copy(Q))},reset:function(){P=!1,q=null,pe.set(-1,0,0,0)}}}function i(){let P=!1,Q=!1,q=null,pe=null,le=null;return{setReversed:function(ue){if(Q!==ue){let Ue=e.get("EXT_clip_control");ue?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Q=ue;let nt=le;le=null,this.setClear(nt)}},getReversed:function(){return Q},setTest:function(ue){ue?we(n.DEPTH_TEST):Qe(n.DEPTH_TEST)},setMask:function(ue){q!==ue&&!P&&(n.depthMask(ue),q=ue)},setFunc:function(ue){if(Q&&(ue=Nm[ue]),pe!==ue){switch(ue){case jl:n.depthFunc(n.NEVER);break;case Kl:n.depthFunc(n.ALWAYS);break;case Ql:n.depthFunc(n.LESS);break;case sa:n.depthFunc(n.LEQUAL);break;case ec:n.depthFunc(n.EQUAL);break;case tc:n.depthFunc(n.GEQUAL);break;case nc:n.depthFunc(n.GREATER);break;case ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=ue}},setLocked:function(ue){P=ue},setClear:function(ue){le!==ue&&(le=ue,Q&&(ue=1-ue),n.clearDepth(ue))},reset:function(){P=!1,q=null,pe=null,le=null,Q=!1}}}function s(){let P=!1,Q=null,q=null,pe=null,le=null,ue=null,Ue=null,nt=null,ae=null;return{setTest:function(Be){P||(Be?we(n.STENCIL_TEST):Qe(n.STENCIL_TEST))},setMask:function(Be){Q!==Be&&!P&&(n.stencilMask(Be),Q=Be)},setFunc:function(Be,tt,be){(q!==Be||pe!==tt||le!==be)&&(n.stencilFunc(Be,tt,be),q=Be,pe=tt,le=be)},setOp:function(Be,tt,be){(ue!==Be||Ue!==tt||nt!==be)&&(n.stencilOp(Be,tt,be),ue=Be,Ue=tt,nt=be)},setLocked:function(Be){P=Be},setClear:function(Be){ae!==Be&&(n.clearStencil(Be),ae=Be)},reset:function(){P=!1,Q=null,q=null,pe=null,le=null,ue=null,Ue=null,nt=null,ae=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],b=null,p=!1,m=null,x=null,S=null,v=null,A=null,T=null,y=null,E=new ke(0,0,0),N=0,I=!1,F=null,O=null,X=null,L=null,W=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,re=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=re>=2);let te=null,ne={},Le=n.getParameter(n.SCISSOR_BOX),je=n.getParameter(n.VIEWPORT),K=new Ot().fromArray(Le),Se=new Ot().fromArray(je);function Re(P,Q,q,pe){let le=new Uint8Array(4),ue=n.createTexture();n.bindTexture(P,ue),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<q;Ue++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(Q+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ue}let ze={};ze[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(n.DEPTH_TEST),a.setFunc(sa),qn(!1),zt(ed),we(n.CULL_FACE),Sn(Mr);function we(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Qe(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function jt(P,Q){return d[P]!==Q?(n.bindFramebuffer(P,Q),d[P]=Q,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Q),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function We(P,Q){let q=g,pe=!1;if(P){q=f.get(Q),q===void 0&&(q=[],f.set(Q,q));let le=P.textures;if(q.length!==le.length||q[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Ue=le.length;ue<Ue;ue++)q[ue]=n.COLOR_ATTACHMENT0+ue;q.length=le.length,pe=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,pe=!0);pe&&n.drawBuffers(q)}function bt(P){return b!==P?(n.useProgram(P),b=P,!0):!1}let St={[Sr]:n.FUNC_ADD,[im]:n.FUNC_SUBTRACT,[sm]:n.FUNC_REVERSE_SUBTRACT};St[rm]=n.MIN,St[am]=n.MAX;let ct={[om]:n.ZERO,[lm]:n.ONE,[cm]:n.SRC_COLOR,[sd]:n.SRC_ALPHA,[mm]:n.SRC_ALPHA_SATURATE,[fm]:n.DST_COLOR,[um]:n.DST_ALPHA,[hm]:n.ONE_MINUS_SRC_COLOR,[rd]:n.ONE_MINUS_SRC_ALPHA,[pm]:n.ONE_MINUS_DST_COLOR,[dm]:n.ONE_MINUS_DST_ALPHA,[gm]:n.CONSTANT_COLOR,[xm]:n.ONE_MINUS_CONSTANT_COLOR,[ym]:n.CONSTANT_ALPHA,[_m]:n.ONE_MINUS_CONSTANT_ALPHA};function Sn(P,Q,q,pe,le,ue,Ue,nt,ae,Be){if(P===Mr){p===!0&&(Qe(n.BLEND),p=!1);return}if(p===!1&&(we(n.BLEND),p=!0),P!==nm){if(P!==m||Be!==I){if((x!==Sr||A!==Sr)&&(n.blendEquation(n.FUNC_ADD),x=Sr,A=Sr),Be)switch(P){case Ma:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case td:n.blendFunc(n.ONE,n.ONE);break;case nd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case id:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",P);break}else switch(P){case Ma:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case td:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nd:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case id:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",P);break}S=null,v=null,T=null,y=null,E.set(0,0,0),N=0,m=P,I=Be}return}le=le||Q,ue=ue||q,Ue=Ue||pe,(Q!==x||le!==A)&&(n.blendEquationSeparate(St[Q],St[le]),x=Q,A=le),(q!==S||pe!==v||ue!==T||Ue!==y)&&(n.blendFuncSeparate(ct[q],ct[pe],ct[ue],ct[Ue]),S=q,v=pe,T=ue,y=Ue),(nt.equals(E)===!1||ae!==N)&&(n.blendColor(nt.r,nt.g,nt.b,ae),E.copy(nt),N=ae),m=P,I=!1}function rn(P,Q){P.side===$t?Qe(n.CULL_FACE):we(n.CULL_FACE);let q=P.side===En;Q&&(q=!q),qn(q),P.blending===Ma&&P.transparent===!1?Sn(Mr):Sn(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let pe=P.stencilWrite;o.setTest(pe),pe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),pn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):Qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function qn(P){F!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),F=P)}function zt(P){P!==Qp?(we(n.CULL_FACE),P!==O&&(P===ed?n.cullFace(n.BACK):P===em?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Qe(n.CULL_FACE),O=P}function zi(P){P!==X&&(V&&n.lineWidth(P),X=P)}function pn(P,Q,q){P?(we(n.POLYGON_OFFSET_FILL),(L!==Q||W!==q)&&(L=Q,W=q,a.getReversed()&&(Q=-Q,q=-q),n.polygonOffset(Q,q))):Qe(n.POLYGON_OFFSET_FILL)}function li(P){P?we(n.SCISSOR_TEST):Qe(n.SCISSOR_TEST)}function ci(P){P===void 0&&(P=n.TEXTURE0+Z-1),te!==P&&(n.activeTexture(P),te=P)}function hi(P,Q,q){q===void 0&&(te===null?q=n.TEXTURE0+Z-1:q=te);let pe=ne[q];pe===void 0&&(pe={type:void 0,texture:void 0},ne[q]=pe),(pe.type!==P||pe.texture!==Q)&&(te!==q&&(n.activeTexture(q),te=q),n.bindTexture(P,Q||ze[P]),pe.type=P,pe.texture=Q)}function U(){let P=ne[te];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ui(){try{n.compressedTexImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function Ft(){try{n.compressedTexImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function Ut(){try{n.texSubImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function _e(){try{n.texSubImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function an(){try{n.compressedTexSubImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function Ze(){try{n.texStorage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function R(){try{n.texStorage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function M(){try{n.texImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function G(){try{n.texImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function ie(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function ee(P,Q){u[P]!==Q&&(n.pixelStorei(P,Q),u[P]=Q)}function he(P){K.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function ge(P){Se.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Se.copy(P))}function J(P,Q){let q=l.get(Q);q===void 0&&(q=new WeakMap,l.set(Q,q));let pe=q.get(P);pe===void 0&&(pe=n.getUniformBlockIndex(Q,P.name),n.uniformBlockBinding(Q,pe,pe),q.set(P,pe))}function j(P,Q,q){let le=l.get(Q).get(P);c[le]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,q),c[le]=q)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,ne={},d={},c={},f=new WeakMap,g=[],b=null,p=!1,m=null,x=null,S=null,v=null,A=null,T=null,y=null,E=new ke(0,0,0),N=0,I=!1,F=null,O=null,X=null,L=null,W=null,K.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:Qe,bindFramebuffer:jt,drawBuffers:We,useProgram:bt,setBlending:Sn,setMaterial:rn,setFlipSided:qn,setCullFace:zt,setLineWidth:zi,setPolygonOffset:pn,setScissorTest:li,activeTexture:ci,bindTexture:hi,unbindTexture:U,compressedTexImage2D:ui,compressedTexImage3D:Ft,texImage2D:M,texImage3D:G,pixelStorei:ee,getParameter:ie,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:Ze,texStorage3D:R,texSubImage2D:Ut,texSubImage3D:_e,compressedTexSubImage2D:an,compressedTexSubImage3D:He,scissor:he,viewport:ge,reset:fe}}function EM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,b=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return p?new OffscreenCanvas(R,M):Ja("canvas")}function x(R,M,G){let ie=1,ee=Ze(R);if((ee.width>G||ee.height>G)&&(ie=G/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let he=Math.floor(ie*ee.width),ge=Math.floor(ie*ee.height);d===void 0&&(d=m(he,ge));let J=M?m(he,ge):d;return J.width=he,J.height=ge,J.getContext("2d").drawImage(R,0,0,he,ge),Ge("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+ge+")."),J}else return"data"in R&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function S(R){return R.generateMipmaps}function v(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,M,G,ie,ee,he=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;ie&&(ge=e.get("EXT_texture_norm16"),ge||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&ge&&(J=ge.R16_EXT),G===n.SHORT&&ge&&(J=ge.R16_SNORM_EXT)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),M===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&ge&&(J=ge.RG16_EXT),G===n.SHORT&&ge&&(J=ge.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_SHORT&&ge&&(J=ge.RGB16_EXT),G===n.SHORT&&ge&&(J=ge.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){let j=he?Za:dt.getTransfer(ee);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=j===vt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ge&&(J=ge.RGBA16_EXT),G===n.SHORT&&ge&&(J=ge.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(R,M){let G;return R?M===null||M===Pi||M===Er?G=n.DEPTH24_STENCIL8:M===xi?G=n.DEPTH32F_STENCIL8:M===wa&&(G=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Pi||M===Er?G=n.DEPTH_COMPONENT24:M===xi?G=n.DEPTH_COMPONENT32F:M===wa&&(G=n.DEPTH_COMPONENT16),G}function E(R,M){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==vn&&R.minFilter!==Hn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function N(R){let M=new WeakRef(R);i.get(R).__ref=M,g.add(M),b.register(R,M,M)}function I(R){let M=i.get(R).__ref;M!==void 0&&(g.delete(M),b.unregister(M))}function F(R){X(R.target)}function O(R){L(R.target)}function X(R){R.removeEventListener("dispose",F),I(R),Z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function L(R){R.removeEventListener("dispose",O),I(R),re(R)}function W(){for(let R of g){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):X(M))}g.clear(),u.clear()}function Z(R){let M=i.get(R);if(M.__webglInit===void 0)return;let G=R.source,ie=f.get(G);if(ie){let ee=ie[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&V(R),Object.keys(ie).length===0&&f.delete(G)}i.remove(R)}function V(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let G=R.source,ie=f.get(G);delete ie[M.__cacheKey],a.memory.textures--}function re(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&X(G),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let he=0;he<M.__webglFramebuffer[ee].length;he++)n.deleteFramebuffer(M.__webglFramebuffer[ee][he]);else n.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[ee]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ie=R.textures;for(let ee=0,he=ie.length;ee<he;ee++){let ge=i.get(ie[ee]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(R)}let Y=0;function te(){Y=0}function ne(){return Y}function Le(R){Y=R}function je(){let R=Y;return R>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function K(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Se(R,M){let G=i.get(R);if(R.isVideoTexture&&an(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let ie=R.image;if(ie===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{rn(G,R,M);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function Re(R,M){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){rn(G,R,M);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function ze(R,M){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){rn(G,R,M);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function we(R,M){let G=i.get(R);if(R.version>0&&G.__version!==R.version){qn(G,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let Qe={[ra]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[sc]:n.MIRRORED_REPEAT},jt={[vn]:n.NEAREST,[Mm]:n.NEAREST_MIPMAP_NEAREST,[Co]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[Bc]:n.LINEAR_MIPMAP_NEAREST,[xs]:n.LINEAR_MIPMAP_LINEAR},We={[Tm]:n.NEVER,[Md]:n.ALWAYS,[Am]:n.LESS,[vd]:n.LEQUAL,[Rm]:n.EQUAL,[bd]:n.GEQUAL,[Cm]:n.GREATER,[Pm]:n.NOTEQUAL};function bt(R,M){if(M.type===xi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Hn||M.magFilter===Bc||M.magFilter===Co||M.magFilter===xs||M.minFilter===Hn||M.minFilter===Bc||M.minFilter===Co||M.minFilter===xs)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Qe[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Qe[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Qe[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,jt[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,jt[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,We[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===vn||M.minFilter!==Co&&M.minFilter!==xs||M.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function St(R,M){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",F),N(M));let ie=M.source,ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));let he=K(M);if(he!==R.__cacheKey){ee[he]===void 0&&(ee[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[he].usedTimes++;let ge=ee[R.__cacheKey];ge!==void 0&&(ee[R.__cacheKey].usedTimes--,ge.usedTimes===0&&V(M)),R.__cacheKey=he,R.__webglTexture=ee[he].texture}return G}function ct(R,M,G){return Math.floor(Math.floor(R/G)/M)}function Sn(R,M,G,ie){let he=R.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,ie,M.data);else{he.sort((P,Q)=>P.start-Q.start);let ge=0;for(let P=1;P<he.length;P++){let Q=he[ge],q=he[P],pe=Q.start+Q.count,le=ct(q.start,M.width,4),ue=ct(Q.start,M.width,4);q.start<=pe+1&&le===ue&&ct(q.start+q.count-1,M.width,4)===le?Q.count=Math.max(Q.count,q.start+q.count-Q.start):(++ge,he[ge]=q)}he.length=ge+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let P=0,Q=he.length;P<Q;P++){let q=he[P],pe=Math.floor(q.start/4),le=Math.ceil(q.count/4),ue=pe%M.width,Ue=Math.floor(pe/M.width),nt=le,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(n.TEXTURE_2D,0,ue,Ue,nt,ae,G,ie,M.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function rn(R,M,G){let ie=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=n.TEXTURE_3D);let ee=St(R,M),he=M.source;t.bindTexture(ie,R.__webglTexture,n.TEXTURE0+G);let ge=i.get(he);if(he.version!==ge.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&M.image instanceof ImageBitmap)===!1){let ae=dt.getPrimaries(dt.workingColorSpace),Be=M.colorSpace===_s?null:dt.getPrimaries(M.colorSpace),tt=M.colorSpace===_s||ae===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let j=x(M.image,!1,s.maxTextureSize);j=He(M,j);let fe=r.convert(M.format,M.colorSpace),P=r.convert(M.type),Q=T(M.internalFormat,fe,P,M.normalized,M.colorSpace,M.isVideoTexture);bt(ie,M);let q,pe=M.mipmaps,le=M.isVideoTexture!==!0,ue=ge.__version===void 0||ee===!0,Ue=he.dataReady,nt=E(M,j);if(M.isDepthTexture)Q=y(M.format===ys,M.type),ue&&(le?t.texStorage2D(n.TEXTURE_2D,1,Q,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,Q,j.width,j.height,0,fe,P,null));else if(M.isDataTexture)if(pe.length>0){le&&ue&&t.texStorage2D(n.TEXTURE_2D,nt,Q,pe[0].width,pe[0].height);for(let ae=0,Be=pe.length;ae<Be;ae++)q=pe[ae],le?Ue&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,q.width,q.height,fe,P,q.data):t.texImage2D(n.TEXTURE_2D,ae,Q,q.width,q.height,0,fe,P,q.data);M.generateMipmaps=!1}else le?(ue&&t.texStorage2D(n.TEXTURE_2D,nt,Q,j.width,j.height),Ue&&Sn(M,j,fe,P)):t.texImage2D(n.TEXTURE_2D,0,Q,j.width,j.height,0,fe,P,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){le&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,Q,pe[0].width,pe[0].height,j.depth);for(let ae=0,Be=pe.length;ae<Be;ae++)if(q=pe[ae],M.format!==Li)if(fe!==null)if(le){if(Ue)if(M.layerUpdates.size>0){let tt=Cd(q.width,q.height,M.format,M.type);for(let be of M.layerUpdates){let Mt=q.data.subarray(be*tt/q.data.BYTES_PER_ELEMENT,(be+1)*tt/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,be,q.width,q.height,1,fe,Mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,q.width,q.height,j.depth,fe,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Q,q.width,q.height,j.depth,0,q.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,q.width,q.height,j.depth,fe,P,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Q,q.width,q.height,j.depth,0,fe,P,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{le&&ue&&t.texStorage2D(n.TEXTURE_2D,nt,Q,pe[0].width,pe[0].height);for(let ae=0,Be=pe.length;ae<Be;ae++)q=pe[ae],M.format!==Li?fe!==null?le?Ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,q.width,q.height,fe,q.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Q,q.width,q.height,0,q.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ue&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,q.width,q.height,fe,P,q.data):t.texImage2D(n.TEXTURE_2D,ae,Q,q.width,q.height,0,fe,P,q.data)}else if(M.isDataArrayTexture)if(le){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,Q,j.width,j.height,j.depth),Ue)if(M.layerUpdates.size>0){let ae=Cd(j.width,j.height,M.format,M.type);for(let Be of M.layerUpdates){let tt=j.data.subarray(Be*ae/j.data.BYTES_PER_ELEMENT,(Be+1)*ae/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Be,j.width,j.height,1,fe,P,tt)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,P,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,j.width,j.height,j.depth,0,fe,P,j.data);else if(M.isData3DTexture)le?(ue&&t.texStorage3D(n.TEXTURE_3D,nt,Q,j.width,j.height,j.depth),Ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,P,j.data)):t.texImage3D(n.TEXTURE_3D,0,Q,j.width,j.height,j.depth,0,fe,P,j.data);else if(M.isFramebufferTexture){if(ue)if(le)t.texStorage2D(n.TEXTURE_2D,nt,Q,j.width,j.height);else{let ae=j.width,Be=j.height;for(let tt=0;tt<nt;tt++)t.texImage2D(n.TEXTURE_2D,tt,Q,ae,Be,0,fe,P,null),ae>>=1,Be>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),j.parentNode!==ae){ae.appendChild(j),u.add(M),ae.onpaint=Be=>{let tt=Be.changedElements;for(let be of u)tt.includes(be.image)&&(be.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let tt=n.RGBA,be=n.RGBA,Mt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,tt,be,Mt,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(le&&ue){let ae=Ze(pe[0]);t.texStorage2D(n.TEXTURE_2D,nt,Q,ae.width,ae.height)}for(let ae=0,Be=pe.length;ae<Be;ae++)q=pe[ae],le?Ue&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,fe,P,q):t.texImage2D(n.TEXTURE_2D,ae,Q,fe,P,q);M.generateMipmaps=!1}else if(le){if(ue){let ae=Ze(j);t.texStorage2D(n.TEXTURE_2D,nt,Q,ae.width,ae.height)}Ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,P,j)}else t.texImage2D(n.TEXTURE_2D,0,Q,fe,P,j);S(M)&&M.mipmapsAutoUpdate===!0&&v(ie),ge.__version=he.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function qn(R,M,G){if(M.image.length!==6)return;let ie=St(R,M),ee=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let he=i.get(ee);if(ee.version!==he.__version||ie===!0){t.activeTexture(n.TEXTURE0+G);let ge=dt.getPrimaries(dt.workingColorSpace),J=M.colorSpace===_s?null:dt.getPrimaries(M.colorSpace),j=M.colorSpace===_s||ge===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let be=0;be<6;be++)!fe&&!P?Q[be]=x(M.image[be],!0,s.maxCubemapSize):Q[be]=P?M.image[be].image:M.image[be],Q[be]=He(M,Q[be]);let q=Q[0],pe=r.convert(M.format,M.colorSpace),le=r.convert(M.type),ue=T(M.internalFormat,pe,le,M.normalized,M.colorSpace),Ue=M.isVideoTexture!==!0,nt=he.__version===void 0||ie===!0,ae=ee.dataReady,Be=E(M,q);bt(n.TEXTURE_CUBE_MAP,M);let tt;if(M.isDepthTexture){if(ue=y(M.format===ys,M.type),nt)if(Ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,q.width,q.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ue,q.width,q.height,0,pe,le,null)}else if(fe){Ue&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ue,q.width,q.height);for(let be=0;be<6;be++){tt=Q[be].mipmaps;for(let Mt=0;Mt<tt.length;Mt++){let mn=tt[Mt];M.format!==Li?pe!==null?Ue?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,0,0,mn.width,mn.height,pe,mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,ue,mn.width,mn.height,0,mn.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,0,0,mn.width,mn.height,pe,le,mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt,ue,mn.width,mn.height,0,pe,le,mn.data)}}}else{if(tt=M.mipmaps,Ue&&nt){tt.length>0&&Be++;let be=Ze(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ue,be.width,be.height)}for(let be=0;be<6;be++)if(P){Ue?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Q[be].width,Q[be].height,pe,le,Q[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ue,Q[be].width,Q[be].height,0,pe,le,Q[be].data);for(let Mt=0;Mt<tt.length;Mt++){let Rs=tt[Mt].image[be].image;Ue?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,0,0,Rs.width,Rs.height,pe,le,Rs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,ue,Rs.width,Rs.height,0,pe,le,Rs.data)}}else{Ue?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,pe,le,Q[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ue,pe,le,Q[be]);for(let Mt=0;Mt<tt.length;Mt++){let mn=tt[Mt];Ue?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,0,0,pe,le,mn.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Mt+1,ue,pe,le,mn.image[be])}}}S(M)&&M.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),he.__version=ee.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function zt(R,M,G,ie,ee,he){let ge=r.convert(G.format,G.colorSpace),J=r.convert(G.type),j=T(G.internalFormat,ge,J,G.normalized,G.colorSpace),fe=i.get(M),P=i.get(G);if(P.__renderTarget=M,!fe.__hasExternalTextures){let Q=Math.max(1,M.width>>he),q=Math.max(1,M.height>>he);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,j,Q,q,M.depth,0,ge,J,null):t.texImage2D(ee,he,j,Q,q,0,ge,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),_e(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,P.__webglTexture,0,Ut(M)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,P.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function zi(R,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let ie=M.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,he=y(M.stencilBuffer,ee),ge=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(M),he,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(M),he,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,he,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,R)}else{let ie=M.textures;for(let ee=0;ee<ie.length;ee++){let he=ie[ee],ge=r.convert(he.format,he.colorSpace),J=r.convert(he.type),j=T(he.internalFormat,ge,J,he.normalized,he.colorSpace);_e(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut(M),j,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut(M),j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pn(R,M,G){let ie=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(M.depthTexture);ee.__renderTarget=M;let he=ie?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),ie?we(M.depthTexture,0):Se(M.depthTexture,0);let ge=ee.__webglTexture,J=Ut(M),j=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,fe=M.depthTexture.format===ys?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ps)_e(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,j,ge,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,fe,j,ge,0);else if(M.depthTexture.format===ys)_e(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,j,ge,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,fe,j,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function li(R){let M=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=ie}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let ie=0;ie<6;ie++)pn(M.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?pn(M.__webglFramebuffer[0],R,0):pn(M.__webglFramebuffer,R,0);else if(G){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=n.createRenderbuffer(),zi(M.__webglDepthbuffer[ie],R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),zi(M.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ci(R,M,G){let ie=i.get(R);M!==void 0&&zt(ie.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&li(R)}function hi(R){let M=R.texture,G=i.get(R),ie=i.get(M);R.addEventListener("dispose",O),N(R);let ee=R.textures,he=R.isWebGLCubeRenderTarget===!0,ge=ee.length>1;if(ge||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=M.version,a.memory.textures++),he){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let j=0;j<M.mipmaps.length;j++)G.__webglFramebuffer[J][j]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ge)for(let J=0,j=ee.length;J<j;J++){let fe=i.get(ee[J]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&_e(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let j=ee[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let fe=r.convert(j.format,j.colorSpace),P=r.convert(j.type),Q=T(j.internalFormat,fe,P,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),q=Ut(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,Q,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),zi(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),bt(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)zt(G.__webglFramebuffer[J][j],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else zt(G.__webglFramebuffer[J],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(M)?v(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let J=0,j=ee.length;J<j;J++){let fe=ee[J],P=i.get(fe),Q=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,P.__webglTexture),bt(Q,fe),zt(G.__webglFramebuffer,R,fe,n.COLOR_ATTACHMENT0+J,Q,0),S(fe)&&v(Q)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),bt(J,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)zt(G.__webglFramebuffer[j],R,M,n.COLOR_ATTACHMENT0,J,j);else zt(G.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,J,0);S(M)?v(J):M.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&li(R)}function U(R){let M=R.textures;for(let G=0,ie=M.length;G<ie;G++){let ee=M[G];if(S(ee)&&ee.mipmapsAutoUpdate===!0){let he=A(R),ge=i.get(ee).__webglTexture;t.bindTexture(he,ge),v(he),t.unbindTexture()}}}let ui=[];function Ft(R){if(R.samples>0){if(_e(R)===!1){let M=R.textures,G=R.width,ie=R.height,ee=n.COLOR_BUFFER_BIT,he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(R),J=M.length>1;if(J)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let P=i.get(M[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,G,ie,0,0,G,ie,ee,n.NEAREST),c===!0&&(ui.length=0,ui.push(n.COLOR_ATTACHMENT0+fe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ui.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ui))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let P=i.get(M[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ut(R){return Math.min(s.maxSamples,R.samples)}function _e(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function an(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function He(R,M){let G=R.colorSpace,ie=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Ya&&G!==_s&&(dt.getTransfer(G)===vt?(ie!==Li||ee!==Zn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",G)),M}function Ze(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=je,this.resetTextureUnits=te,this.getTextureUnits=ne,this.setTextureUnits=Le,this.setTexture2D=Se,this.setTexture2DArray=Re,this.setTexture3D=ze,this.setTextureCube=we,this.rebindTextures=ci,this.setupRenderTarget=hi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=li,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=_e,this.dispose=W}function TM(n,e){function t(i,s=_s){let r,a=dt.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===Gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pd)return n.BYTE;if(i===md)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===kc)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===Ii)return n.HALF_FLOAT;if(i===yd)return n.ALPHA;if(i===_d)return n.RGB;if(i===Li)return n.RGBA;if(i===ps)return n.DEPTH_COMPONENT;if(i===ys)return n.DEPTH_STENCIL;if(i===Hc)return n.RED;if(i===Vc)return n.RED_INTEGER;if(i===Hs)return n.RG;if(i===Wc)return n.RG_INTEGER;if(i===$c)return n.RGBA_INTEGER;if(i===Po||i===Io||i===Lo||i===Do)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xc||i===qc||i===Yc||i===Zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jc||i===jc||i===Kc||i===Qc||i===eh||i===No||i===th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jc||i===jc)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qc)return r.COMPRESSED_R11_EAC;if(i===eh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===No)return r.COMPRESSED_RG11_EAC;if(i===th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ih)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ah)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ch)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ph)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gh||i===xh||i===yh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===gh)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_h||i===vh||i===Fo||i===bh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var AM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RM=`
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

}`,Vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gi({vertexShader:AM,fragmentShader:RM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wd=class extends Wi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,b=typeof XRWebGLBinding!="undefined",p=new Vd,m={},x=t.getContextAttributes(),S=null,v=null,A=[],T=[],y=new ye,E=null,N=null,I=new Dn;I.viewport=new Ot;let F=new Dn;F.viewport=new Ot;let O=[I,F],X=new Dc,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Se=A[K];return Se===void 0&&(Se=new ha,A[K]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(K){let Se=A[K];return Se===void 0&&(Se=new ha,A[K]=Se),Se.getGripSpace()},this.getHand=function(K){let Se=A[K];return Se===void 0&&(Se=new ha,A[K]=Se),Se.getHandSpace()};function Z(K){let Se=T.indexOf(K.inputSource);if(Se===-1)return;let Re=A[Se];Re!==void 0&&(Re.update(K.inputSource,K.frame,l||a),Re.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",re);for(let K=0;K<A.length;K++){let Se=T[K];Se!==null&&(T[K]=null,A[K].disconnect(Se))}L=null,W=null,p.reset();for(let K in m)delete m[K];if(e.setRenderTarget(S),f=null,d=null,u=null,s=null,v=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(y.width,y.height,!1),N!==null){let K=N.camera;K.fov=N.fov,K.zoom=N.zoom,K.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",re),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,ze=null,we=null;x.depth&&(we=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=x.stencil?ys:ps,ze=x.stencil?Er:Pi);let Qe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ni(d.textureWidth,d.textureHeight,{format:Li,type:Zn,depthTexture:new ms(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ni(f.framebufferWidth,f.framebufferHeight,{format:Li,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function re(K){for(let Se=0;Se<K.removed.length;Se++){let Re=K.removed[Se],ze=T.indexOf(Re);ze>=0&&(T[ze]=null,A[ze].disconnect(Re))}for(let Se=0;Se<K.added.length;Se++){let Re=K.added[Se],ze=T.indexOf(Re);if(ze===-1){for(let Qe=0;Qe<A.length;Qe++)if(Qe>=T.length){T.push(Re),ze=Qe;break}else if(T[Qe]===null){T[Qe]=Re,ze=Qe;break}if(ze===-1)break}let we=A[ze];we&&we.connect(Re)}}function Y(K,Se){Se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Se=K.near,Re=K.far;p.texture!==null&&(p.depthNear>0&&(Se=p.depthNear),p.depthFar>0&&(Re=p.depthFar)),X.near=F.near=I.near=Se,X.far=F.far=I.far=Re,(L!==X.near||W!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),L=X.near,W=X.far),X.layers.mask=K.layers.mask|6,I.layers.mask=X.layers.mask&-5,F.layers.mask=X.layers.mask&-3;let ze=K.parent,we=X.cameras;Y(X,ze);for(let Qe=0;Qe<we.length;Qe++)Y(we[Qe],ze);X.projectionMatrix.copy(I.projectionMatrix),X.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&K.isPerspectiveCamera&&(N={camera:K,fov:K.fov,zoom:K.zoom}),te(K,X,ze)};function te(K,Se,Re){Re===null?K.matrix.copy(Se.matrixWorld):(K.matrix.copy(Re.matrixWorld),K.matrix.invert(),K.matrix.multiply(Se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Se.projectionMatrix),K.projectionMatrixInverse.copy(Se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ac*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(K){return m[K]};let ne=null;function Le(K,Se){if(h=Se.getViewerPose(l||a),g=Se,h!==null){let Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ze=!1;Re.length!==X.cameras.length&&(X.cameras.length=0,ze=!0);for(let We=0;We<Re.length;We++){let bt=Re[We],St=null;if(f!==null)St=f.getViewport(bt);else{let Sn=u.getViewSubImage(d,bt);St=Sn.viewport,We===0&&(e.setRenderTargetTextures(v,Sn.colorTexture,Sn.depthStencilTexture),e.setRenderTarget(v))}let ct=O[We];ct===void 0&&(ct=new Dn,ct.layers.enable(We),ct.viewport=new Ot,O[We]=ct),ct.matrix.fromArray(bt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(bt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(St.x,St.y,St.width,St.height),We===0&&(X.matrix.copy(ct.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ze===!0&&X.cameras.push(ct)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let We=u.getDepthInformation(Re[0]);We&&We.isValid&&We.texture&&p.init(We,s.renderState)}if(we&&we.includes("camera-access")&&b){e.state.unbindTexture(),u=i.getBinding();for(let We=0;We<Re.length;We++){let bt=Re[We].camera;if(bt){let St=m[bt];St||(St=new lo,m[bt]=St);let ct=u.getCameraImage(bt);St.sourceTexture=ct}}}}for(let Re=0;Re<A.length;Re++){let ze=T[Re],we=A[Re];ze!==null&&we!==void 0&&we.update(ze,Se,l||a)}ne&&ne(K,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),g=null}let je=new p0;je.setAnimationLoop(Le),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}},CM=new rt,w0=new Ye;w0.set(-1,0,0,0,1,0,0,0,1);function PM(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Td(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,S,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),b(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,x,S):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===En&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===En&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),S=x.envMap,v=x.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(CM.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(w0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function IM(n,e,t,i){let s={},r={};function a(x,S){let v=S.program;i.uniformBlockBinding(x,v,s[x.id])}function o(x,S){let v=s[x.id];v===void 0&&(g(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",p));let A=S.program;i.updateUBOMapping(x,A);let T=e.render.frame;r[x.id]!==T&&(l(x),r[x.id]=T)}function c(x){let S=n.createBuffer(),v=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],v=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,y=v.length;T<y;T++){let E=v[T];if(Array.isArray(E))for(let N=0,I=E.length;N<I;N++)h(E[N],T,N,A);else h(E,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,S,v,A){if(d(x,S,v,A)===!0){let T=x.__offset,y=x.value;if(Array.isArray(y)){let E=0;for(let N=0;N<y.length;N++){let I=y[N],F=b(I,!0);u(I,x.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,x.__data)}}function u(x,S,v){typeof x=="number"||typeof x=="boolean"?S[v]=x:x.isMatrix3?(S[v]=x.elements[0],S[v+1]=x.elements[1],S[v+2]=x.elements[2],S[v+3]=0,S[v+4]=x.elements[3],S[v+5]=x.elements[4],S[v+6]=x.elements[5],S[v+7]=0,S[v+8]=x.elements[6],S[v+9]=x.elements[7],S[v+10]=x.elements[8],S[v+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-v),v):x.toArray(S,v)}function d(x,S,v,A){let T=x.value,y=S+"_"+v;if(Array.isArray(T)){A[y]===void 0&&(A[y]=[]);let E=A[y],N=!1;for(let I=0;I<T.length;I++)f(T[I],E,I)===!0&&(N=!0);return N}return f(T,A,y)}function f(x,S,v){if(S[v]===void 0)return typeof x=="number"||typeof x=="boolean"?S[v]=x:ArrayBuffer.isView(x)?S[v]=x.slice():S[v]=x.clone(),!0;{let A=S[v];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return S[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){let S=x.uniforms,v=0,A=16;for(let y=0,E=S.length;y<E;y++){let N=Array.isArray(S[y])?S[y]:[S[y]];for(let I=0,F=N.length;I<F;I++){let O=N[I],X=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(S[y])||Array.isArray(O.value),W=v;for(let V=0,re=X.length;V<re;V++){let Y=X[V],te=b(Y,L),ne=v%A,Le=ne%te.boundary,je=ne+Le;v+=Le,je!==0&&A-je<te.storage&&(v+=A-je),V===0&&(W=v),v+=te.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((v-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let T=v%A;return T>0&&(v+=A-T),x.__size=v,x.__cache={},this}function b(x,S){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){let S=x.target;S.removeEventListener("dispose",p),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var LM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function DM(){return Yi===null&&(Yi=new so(LM,16,16,Hs,Ii),Yi.name="DFG_LUT",Yi.minFilter=Hn,Yi.magFilter=Hn,Yi.wrapS=Vi,Yi.wrapT=Vi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Ah=class{constructor(e={}){let{canvas:t=Im(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Zn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let b=f,p=new Set([$c,Wc,Vc]),m=new Set([Zn,Pi,wa,Er,Gc,zc]),x=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},A=null,T=null,y=[],E=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,O=null,X=null,L=null,W=null;this._outputColorSpace=yn;let Z=0,V=0,re=null,Y=-1,te=null,ne=new Ot,Le=new Ot,je=null,K=new ke(0),Se=0,Re=t.width,ze=t.height,we=1,Qe=null,jt=null,We=new Ot(0,0,Re,ze),bt=new Ot(0,0,Re,ze),St=!1,ct=new Fs,Sn=new hc,rn=!1,qn=!1,zt=new rt,zi=new C,pn=new Ot,li={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ci=!1;function hi(){return re===null?we:1}let U=i;function ui(w,D){return t.getContext(w,D)}let Ft,Ut,_e,an,He,Ze,R,M,G,ie,ee,he,ge,J,j,fe,P,Q,q,pe,le,ue,Ue;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",be,!1),U===null){let D="webgl2";if(U=ui(D,w),U===null)throw ui(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(w){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",be,!1),$e("WebGLRenderer: "+w.message),w}function nt(){Ft=new Wv(U),Ft.init(),le=new TM(U,Ft),Ut=new Dv(U,Ft,e,le),_e=new wM(U,Ft),Ut.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),X=U.createFramebuffer(),L=U.createFramebuffer(),W=U.createFramebuffer(),an=new qv(U),He=new hM,Ze=new EM(U,Ft,_e,He,Ut,le,an),R=new Vv(I),M=new Zx(U),ue=new Iv(U,M),G=new $v(U,M,an,ue),ie=new Zv(U,G,M,ue,an),Q=new Yv(U,Ut,Ze),j=new Nv(He),ee=new cM(I,R,Ft,Ut,ue,j),he=new PM(I,He),ge=new dM,J=new yM(Ft),P=new Pv(I,R,_e,ie,g,c),fe=new SM(I,ie,Ut),Ue=new IM(U,an,Ut,_e),q=new Lv(U,Ft,an),pe=new Xv(U,Ft,an),an.programs=ee.programs,I.capabilities=Ut,I.extensions=Ft,I.properties=He,I.renderLists=ge,I.shadowMap=fe,I.state=_e,I.info=an}b!==Zn&&(N=new jv(b,t.width,t.height,o,s,r));let ae=new Wd(I,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Ft.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ft.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(w){w!==void 0&&(we=w,this.setSize(Re,ze,!1))},this.getSize=function(w){return w.set(Re,ze)},this.setSize=function(w,D,H=!0){if(ae.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=w,ze=D,t.width=Math.floor(w*we),t.height=Math.floor(D*we),H===!0&&(t.style.width=w+"px",t.style.height=D+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(Re*we,ze*we).floor()},this.setDrawingBufferSize=function(w,D,H){Re=w,ze=D,we=H,t.width=Math.floor(w*H),t.height=Math.floor(D*H),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(b===Zn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ne)},this.getViewport=function(w){return w.copy(We)},this.setViewport=function(w,D,H,k){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,D,H,k),_e.viewport(ne.copy(We).multiplyScalar(hi()).round())},this.getScissor=function(w){return w.copy(bt)},this.setScissor=function(w,D,H,k){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,D,H,k),_e.scissor(Le.copy(bt).multiplyScalar(hi()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(w){_e.setScissorTest(St=w)},this.setOpaqueSort=function(w){Qe=w},this.setTransparentSort=function(w){jt=w},this.getClearColor=function(w){return w.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,H=!0){let k=0;if(w){let z=!1;if(re!==null){let xe=re.texture.format;z=p.has(xe)}if(z){let xe=re.texture.type,Ae=m.has(xe),me=P.getClearColor(),Ee=P.getClearAlpha(),De=me.r,Ke=me.g,ht=me.b;Ae?(x[0]=De,x[1]=Ke,x[2]=ht,x[3]=Ee,U.clearBufferuiv(U.COLOR,0,x)):(S[0]=De,S[1]=Ke,S[2]=ht,S[3]=Ee,U.clearBufferiv(U.COLOR,0,S))}else k|=U.COLOR_BUFFER_BIT}D&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P.dispose(),ge.dispose(),J.dispose(),Ze.dispose(),He.dispose(),R.dispose(),ie.dispose(),G.dispose(),ue.dispose(),Ue.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ep),ae.removeEventListener("sessionend",tp),cr.stop()};function Be(w){w.preventDefault(),ja("WebGLRenderer: Context Lost."),F=!0}function tt(){ja("WebGLRenderer: Context Restored."),F=!1;let w=an.autoReset,D=fe.enabled,H=fe.autoUpdate,k=fe.needsUpdate,z=fe.type;nt(),an.autoReset=w,fe.enabled=D,fe.autoUpdate=H,fe.needsUpdate=k,fe.type=z}function be(w){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Mt(w){let D=w.target;D.removeEventListener("dispose",Mt),mn(D)}function mn(w){Rs(w),He.remove(w)}function Rs(w){let D=He.get(w).programs;D!==void 0&&(D.forEach(function(H){ee.releaseProgram(H)}),w.isShaderMaterial&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,H,k,z,xe){D===null&&(D=li);let Ae=z.isMesh&&z.matrixWorld.determinantAffine()<0,me=Lg(w,D,H,k,z);_e.setMaterial(k,Ae);let Ee=H.index,De=1;if(k.wireframe===!0){if(Ee=G.getWireframeAttribute(H),Ee===void 0)return;De=2}let Ke=H.drawRange,ht=H.attributes.position,Ce=Ke.start*De,ut=(Ke.start+Ke.count)*De;xe!==null&&(Ce=Math.max(Ce,xe.start*De),ut=Math.min(ut,(xe.start+xe.count)*De)),Ee!==null?(Ce=Math.max(Ce,0),ut=Math.min(ut,Ee.count)):ht!=null&&(Ce=Math.max(Ce,0),ut=Math.min(ut,ht.count));let Kt=ut-Ce;if(Kt<0||Kt===1/0)return;ue.setup(z,k,me,H,Ee);let At,wt=q;if(Ee!==null&&(At=M.get(Ee),wt=pe,wt.setIndex(At)),z.isMesh)k.wireframe===!0?(_e.setLineWidth(k.wireframeLinewidth*hi()),wt.setMode(U.LINES)):wt.setMode(U.TRIANGLES);else if(z.isLine){let Cn=k.linewidth;Cn===void 0&&(Cn=1),_e.setLineWidth(Cn*hi()),z.isLineSegments?wt.setMode(U.LINES):z.isLineLoop?wt.setMode(U.LINE_LOOP):wt.setMode(U.LINE_STRIP)}else z.isPoints?wt.setMode(U.POINTS):z.isSprite&&wt.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))wt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Cn=z._multiDrawStarts,Pe=z._multiDrawCounts,Gn=z._multiDrawCount,xt=Ee?M.get(Ee).bytesPerElement:1,hr=He.get(k).currentProgram.getUniforms();for(let Pn=0;Pn<Gn;Pn++)hr.setValue(U,"_gl_DrawID",Pn),wt.render(Cn[Pn]/xt,Pe[Pn])}else if(z.isInstancedMesh)wt.renderInstances(Ce,Kt,z.count);else if(H.isInstancedBufferGeometry){let Cn=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Pe=Math.min(H.instanceCount,Cn);wt.renderInstances(Ce,Kt,Pe)}else wt.render(Ce,Kt)};function Qf(w,D,H,k){O!==null&&w.isNodeMaterial&&O.setObject(k,w),rn===!0&&j.setState(w,H,!1),w.transparent===!0&&w.side===$t&&w.forceSinglePass===!1?(w.side=En,w.needsUpdate=!0,La(w,D,k),w.side=zs,w.needsUpdate=!0,La(w,D,k),w.side=$t):La(w,D,k)}this.compile=function(w,D,H=null){H===null&&(H=w),O!==null&&O.renderStart(w,D,H),T=J.get(H),T.init(D),E.push(T),H.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),w!==H&&w.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),qn=this.localClippingEnabled,rn=j.init(this.clippingPlanes,qn),rn===!0&&j.setGlobalState(this.clippingPlanes,D),O!==null&&fe.render(T.state.shadowsArray,H,D);let k=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let xe=z.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){let me=xe[Ae];Qf(me,H,D,z),k.add(me)}else Qf(xe,H,D,z),k.add(xe)}),T=E.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(w,D,H=null){let k=this.compile(w,D,H);return new Promise(z=>{function xe(){if(k.forEach(function(Ae){let Ee=He.get(Ae).currentProgram;(Ee===void 0||Ee.isReady())&&k.delete(Ae)}),k.size===0){z(w);return}setTimeout(xe,10)}Ft.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let du=null;function Pg(w){du&&du(w)}function ep(){cr.stop()}function tp(){cr.start()}let cr=new p0;cr.setAnimationLoop(Pg),typeof self!="undefined"&&cr.setContext(self),this.setAnimationLoop=function(w){du=w,ae.setAnimationLoop(w),w===null?cr.stop():cr.start()},ae.addEventListener("sessionstart",ep),ae.addEventListener("sessionend",tp),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(w,D);let H=ae.enabled===!0&&ae.isPresenting===!0,k=N!==null&&(re===null||H)&&N.begin(I,re);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,D,re),T=J.get(w,E.length),T.init(D),T.state.textureUnits=Ze.getTextureUnits(),E.push(T),zt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Sn.setFromArrayCamera(D):ct.setFromProjectionMatrix(zt,fi,D.reversedDepth),qn=this.localClippingEnabled,rn=j.init(this.clippingPlanes,qn),A=ge.get(w,y.length),A.init(),y.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ae=I.xr.getDepthSensingMesh();Ae!==null&&fu(Ae,D,-1/0,I.sortObjects)}fu(w,D,0,I.sortObjects),A.finish(),O!==null&&O.updateLights(T.state.lightsArray),I.sortObjects===!0&&A.sort(Qe,jt),ci=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ci&&P.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),rn===!0&&j.beginShadows();let z=T.state.shadowsArray;if(fe.render(z,w,D),rn===!0&&j.endShadows(),(k&&N.hasRenderPass())===!1){let Ae=A.opaque,me=A.transmissive;if(T.setupLights(),D.isArrayCamera){let Ee=D.cameras;if(me.length>0)for(let De=0,Ke=Ee.length;De<Ke;De++){let ht=Ee[De];ip(Ae,me,w,ht)}ci&&P.render(w);for(let De=0,Ke=Ee.length;De<Ke;De++){let ht=Ee[De];np(A,w,ht,ht.viewport)}}else me.length>0&&ip(Ae,me,w,D),ci&&P.render(w),np(A,w,D)}re!==null&&V===0&&(Ze.updateMultisampleRenderTarget(re),Ze.updateRenderTargetMipmap(re)),k&&N.end(I),w.isScene===!0&&w.onAfterRender(I,w,D),ue.resetDefaultState(),Y=-1,te=null,E.pop(),E.length>0?(T=E[E.length-1],Ze.setTextureUnits(T.state.textureUnits),rn===!0&&j.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,O!==null&&O.renderEnd()};function fu(w,D,H,k){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Ae=D.isArrayCamera?Sn:ct;if(!w.frustumCulled||w.intersectsFrustum(Ae)){k&&pn.setFromMatrixPosition(w.matrixWorld).applyMatrix4(zt);let me=ie.update(w),Ee=w.material;Ee.visible&&A.push(w,me,Ee,H,pn.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let Ae=D.isArrayCamera?Sn:ct;if(!w.frustumCulled||w.intersectsFrustum(Ae)){let me=ie.update(w),Ee=w.material;if(k&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),pn.copy(w.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),pn.copy(me.boundingSphere.center)),pn.applyMatrix4(w.matrixWorld).applyMatrix4(zt)),Array.isArray(Ee)){let De=me.groups;for(let Ke=0,ht=De.length;Ke<ht;Ke++){let Ce=De[Ke],ut=Ee[Ce.materialIndex];ut&&ut.visible&&A.push(w,me,ut,H,pn.z,Ce,D)}}else Ee.visible&&A.push(w,me,Ee,H,pn.z,null,D)}}}let xe=w.children;for(let Ae=0,me=xe.length;Ae<me;Ae++)fu(xe[Ae],D,H,k)}function np(w,D,H,k){let{opaque:z,transmissive:xe,transparent:Ae}=w;T.setupLightsView(H),rn===!0&&j.setGlobalState(I.clippingPlanes,H),k&&_e.viewport(ne.copy(k)),z.length>0&&xl(z,D,H),xe.length>0&&xl(xe,D,H),Ae.length>0&&xl(Ae,D,H),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ip(w,D,H,k){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Ce=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new ni(1,1,{generateMipmaps:!0,type:Ce?Ii:Zn,minFilter:xs,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let xe=T.state.transmissionRenderTarget[k.id],Ae=k.viewport||ne;xe.setSize(Ae.z*I.transmissionResolutionScale,Ae.w*I.transmissionResolutionScale);let me=I.getRenderTarget(),Ee=I.getActiveCubeFace(),De=I.getActiveMipmapLevel();I.setRenderTarget(xe),I.getClearColor(K),Se=I.getClearAlpha(),Se<1&&I.setClearColor(16777215,.5),I.clear(),ci&&P.render(H);let Ke=I.toneMapping;I.toneMapping=qi;let ht=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),rn===!0&&j.setGlobalState(I.clippingPlanes,k),xl(w,H,k),Ze.updateMultisampleRenderTarget(xe),Ze.updateRenderTargetMipmap(xe),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let ut=0,Kt=D.length;ut<Kt;ut++){let At=D[ut],{object:wt,geometry:Cn,material:Pe,group:Gn}=At;if(Pe.side===$t&&wt.layers.test(k.layers)){let xt=Pe.side;Pe.side=En,Pe.needsUpdate=!0,sp(wt,H,k,Cn,Pe,Gn),Pe.side=xt,Pe.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ze.updateMultisampleRenderTarget(xe),Ze.updateRenderTargetMipmap(xe))}I.setRenderTarget(me,Ee,De),I.setClearColor(K,Se),ht!==void 0&&(k.viewport=ht),I.toneMapping=Ke}function xl(w,D,H){let k=D.isScene===!0?D.overrideMaterial:null;for(let z=0,xe=w.length;z<xe;z++){let Ae=w[z],{object:me,geometry:Ee,group:De}=Ae,Ke=Ae.material;Ke.allowOverride===!0&&k!==null&&(Ke=k),me.layers.test(H.layers)&&sp(me,D,H,Ee,Ke,De)}}function sp(w,D,H,k,z,xe){O!==null&&z.isNodeMaterial&&O.setObject(w,z),w.onBeforeRender(I,D,H,k,z,xe),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(I,D,H,k,w,xe),z.transparent===!0&&z.side===$t&&z.forceSinglePass===!1?(z.side=En,z.needsUpdate=!0,I.renderBufferDirect(H,D,k,z,w,xe),z.side=zs,z.needsUpdate=!0,I.renderBufferDirect(H,D,k,z,w,xe),z.side=$t):I.renderBufferDirect(H,D,k,z,w,xe),w.onAfterRender(I,D,H,k,z,xe)}function rp(w){let D=0;for(let H of w)H.texture!==null&&D++;return D}function La(w,D,H){D.isScene!==!0&&(D=li);let k=He.get(w),z=T.state.lights,xe=T.state.shadowsArray,Ae=z.state.version,me=ee.getParameters(w,z.state,xe,D,H,T.state.lightProbeGridArray),Ee=ee.getProgramCacheKey(me),De=k.programs;k.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let Ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;k.envMap=R.get(w.envMap||k.environment,Ke),k.envMapRotation=k.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,De===void 0&&(w.addEventListener("dispose",Mt),De=new Map,k.programs=De,k.programVariants=new Map);let ht=De.get(Ee);if(ht!==void 0){if(k.currentProgram===ht&&k.lightsStateVersion===Ae)return op(w,me),ht}else me.uniforms=ee.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,H,me),w.onBeforeCompile(me,I),ht=ee.acquireProgram(me,Ee),De.set(Ee,ht),k.uniforms=me.uniforms;let Ce=k.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ce.clippingPlanes=j.uniform),op(w,me),k.needsLights=Ng(w),k.lightsStateVersion=Ae,k.needsLights&&(Ce.ambientLightColor.value=z.state.ambient,Ce.lightProbe.value=z.state.probe,Ce.sunLights.value=z.state.sun,Ce.sunLightShadows.value=z.state.sunShadow,Ce.directionalLights.value=z.state.directional,Ce.directionalLightShadows.value=z.state.directionalShadow,Ce.spotLights.value=z.state.spot,Ce.spotLightShadows.value=z.state.spotShadow,Ce.rectAreaLights.value=z.state.rectArea,Ce.ltc_1.value=z.state.rectAreaLTC1,Ce.ltc_2.value=z.state.rectAreaLTC2,Ce.pointLights.value=z.state.point,Ce.pointLightShadows.value=z.state.pointShadow,Ce.hemisphereLights.value=z.state.hemi,Ce.sunShadowMatrix.value=z.state.sunShadowMatrix,Ce.sunShadowCascade.value=z.state.sunShadowCascade,Ce.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ce.spotLightMatrix.value=z.state.spotLightMatrix,Ce.spotLightMap.value=z.state.spotLightMap,Ce.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=rp(T.state.lightProbeGridArray),k.currentProgram=ht,k.uniformsList=null,ht}function Ig(w,D,H,k,z){let xe=He.get(w),Ae=xe.currentProgram.id+","+k+","+z,me=xe.programVariants.get(Ae);return me===void 0?(me=La(w,D,H),xe.programVariants.set(Ae,me)):(xe.currentProgram=me,xe.uniformsList=null,xe.outputColorSpace=k,xe.toneMapping=z),me}function ap(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=Ea.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function op(w,D){let H=He.get(w);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Lg(w,D,H,k,z){D.isScene!==!0&&(D=li),Ze.resetTextureUnits();let xe=D.fog,Ae=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,me=re===null?I.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:dt.workingColorSpace,Ee=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,De=R.get(k.envMap||Ae,Ee),Ke=k.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ht=!!H.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ce=!!H.morphAttributes.position,ut=!!H.morphAttributes.normal,Kt=!!H.morphAttributes.color,At=qi;k.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(At=I.toneMapping);let wt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Cn=wt!==void 0?wt.length:0,Pe=He.get(k),Gn=T.state.lights;if(rn===!0&&(qn===!0||w!==te)){let Ht=w===te&&k.id===Y;j.setState(k,w,Ht)}let xt=!1,hr=!1;k.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Gn.state.version||z.isBatchedMesh&&Pe.batching===!1||!z.isBatchedMesh&&Pe.batching===!0||z.isBatchedMesh&&Pe.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Pe.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Pe.instancing===!1||!z.isInstancedMesh&&Pe.instancing===!0||z.isSkinnedMesh&&Pe.skinning===!1||!z.isSkinnedMesh&&Pe.skinning===!0||z.isInstancedMesh&&Pe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Pe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Pe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Pe.instancingMorph===!1&&z.morphTexture!==null||Pe.envMap!==De||k.fog===!0&&Pe.fog!==xe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==j.numPlanes||Pe.numIntersection!==j.numIntersection)||Pe.vertexAlphas!==Ke||Pe.vertexTangents!==ht||Pe.morphTargets!==Ce||Pe.morphNormals!==ut||Pe.morphColors!==Kt||Pe.morphTargetsCount!==Cn||Pe.numLightProbeGrids!==rp(T.state.lightProbeGridArray)?xt=!0:(Pe.outputColorSpace!==me||Pe.toneMapping!==At)&&(hr=!0):(xt=!0,Pe.__version=k.version);let Pn=Pe.currentProgram;(xt===!0||hr===!0)&&(Pn=hr===!0?Ig(k,D,z,me,At):La(k,D,z),O&&k.isNodeMaterial&&O.onUpdateProgram(k,Pn,Pe));let yl=!1,Cs=!1,ur=!1,mt=Pn.getUniforms(),wn=Pe.uniforms;if(_e.useProgram(Pn.program)&&(yl=!0,Cs=!0,ur=!0),k.id!==Y&&(Y=k.id,Cs=!0),yl||te!==w){_e.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(U,"projectionMatrix",w.projectionMatrix),mt.setValue(U,"viewMatrix",w.matrixWorldInverse);let gn=mt.map.cameraPosition;gn!==void 0&&gn.setValue(U,zi.setFromMatrixPosition(w.matrixWorld)),Ut.logarithmicDepthBuffer&&mt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&mt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),te!==w&&(te=w,Cs=!0,ur=!0)}if(Pe.needsLights&&(Gn.state.sunShadowMap.length>0&&mt.setValue(U,"sunShadowMap",Gn.state.sunShadowMap,Ze),Gn.state.directionalShadowMap.length>0&&mt.setValue(U,"directionalShadowMap",Gn.state.directionalShadowMap,Ze),Gn.state.spotShadowMap.length>0&&mt.setValue(U,"spotShadowMap",Gn.state.spotShadowMap,Ze),Gn.state.pointShadowMap.length>0&&mt.setValue(U,"pointShadowMap",Gn.state.pointShadowMap,Ze)),z.isSkinnedMesh){mt.setOptional(U,z,"bindMatrix"),mt.setOptional(U,z,"bindMatrixInverse");let Ht=z.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),mt.setValue(U,"boneTexture",Ht.boneTexture,Ze))}z.isBatchedMesh&&(mt.setOptional(U,z,"batchingTexture"),mt.setValue(U,"batchingTexture",z._matricesTexture,Ze),mt.setOptional(U,z,"batchingIdTexture"),mt.setValue(U,"batchingIdTexture",z._indirectTexture,Ze),mt.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&mt.setValue(U,"batchingColorTexture",z._colorsTexture,Ze));let Si=H.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&Q.update(z,H,Pn),(Cs||Pe.receiveShadow!==z.receiveShadow)&&(Pe.receiveShadow=z.receiveShadow,mt.setValue(U,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(wn.envMapIntensity.value=D.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=DM()),Cs){if(mt.setValue(U,"toneMappingExposure",I.toneMappingExposure),Pe.needsLights&&Dg(wn,ur),xe&&k.fog===!0&&he.refreshFogUniforms(wn,xe),he.refreshMaterialUniforms(wn,k,we,ze,T.state.transmissionRenderTarget[w.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Ht=v,gn=0;for(let as of T.state.lightProbeGridArray)as.texture!==null&&(Ht.textures[gn]=as.texture,Ht.min[gn]=as.boundingBox.min,Ht.max[gn]=as.boundingBox.max,Ht.resolution[gn]=as.resolution,gn++);for(let as in Ht)Ht[as].length=gn;wn.probesSH.value=Ht.textures,wn.probesMin.value=Ht.min,wn.probesMax.value=Ht.max,wn.probesResolution.value=Ht.resolution}Ea.upload(U,ap(Pe),wn,Ze)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ea.upload(U,ap(Pe),wn,Ze),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&mt.setValue(U,"center",z.center),mt.setValue(U,"modelViewMatrix",z.modelViewMatrix),mt.setValue(U,"normalMatrix",z.normalMatrix),mt.setValue(U,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let Ht=k.uniformsGroups;for(let gn=0,as=Ht.length;gn<as;gn++){let cp=Ht[gn];Ue.update(cp,Pn),Ue.bind(cp,Pn)}}return Pn}function Dg(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Ng(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(w,D,H){let k=He.get(w);k.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),He.get(w.texture).__webglTexture=D,He.get(w.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:H,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let H=He.get(w);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,H=0){re=w,Z=D,V=H;let k=null,z=!1,xe=!1;if(w){let me=He.get(w);if(me.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(U.FRAMEBUFFER,me.__webglFramebuffer),ne.copy(w.viewport),Le.copy(w.scissor),je=w.scissorTest,_e.viewport(ne),_e.scissor(Le),_e.setScissorTest(je),Y=-1;return}else if(me.__webglFramebuffer===void 0)Ze.setupRenderTarget(w);else if(me.__hasExternalTextures)Ze.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ke=w.depthTexture;if(me.__boundDepthTexture!==Ke){if(Ke!==null&&He.has(Ke)&&(w.width!==Ke.image.width||w.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(w)}}let Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(xe=!0);let De=He.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(De[D])?k=De[D][H]:k=De[D],z=!0):w.samples>0&&Ze.useMultisampledRTT(w)===!1?k=He.get(w).__webglMultisampledFramebuffer:Array.isArray(De)?k=De[H]:k=De,ne.copy(w.viewport),Le.copy(w.scissor),je=w.scissorTest}else ne.copy(We).multiplyScalar(we).floor(),Le.copy(bt).multiplyScalar(we).floor(),je=St;if(H!==0&&(k=X),_e.bindFramebuffer(U.FRAMEBUFFER,k)&&_e.drawBuffers(w,k),_e.viewport(ne),_e.scissor(Le),_e.setScissorTest(je),z){let me=He.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,me.__webglTexture,H)}else if(xe){let me=D;for(let Ee=0;Ee<w.textures.length;Ee++){let De=He.get(w.textures[Ee]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ee,De.__webglTexture,H,me)}}else if(w!==null&&H!==0){let me=He.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,H)}Y=-1};function lp(w){let D=He.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=Ut.textureFormatReadable(w.format),D.__typeReadable=Ut.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,H,k,z,xe,Ae,me=0){if(!(w&&w.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ee=Ee[Ae],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){_e.bindFramebuffer(U.FRAMEBUFFER,Ee);try{let De=w.textures[me],Ke=De.format,ht=De.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);let Ce=lp(De);if(Ce.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-k&&H>=0&&H<=w.height-z&&U.readPixels(D,H,k,z,le.convert(Ke),le.convert(ht),xe)}finally{let De=re!==null?He.get(re).__webglFramebuffer:null;_e.bindFramebuffer(U.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(w,D,H,k,z,xe,Ae,me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ee=Ee[Ae],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(D>=0&&D<=w.width-k&&H>=0&&H<=w.height-z){_e.bindFramebuffer(U.FRAMEBUFFER,Ee);let De=w.textures[me],Ke=De.format,ht=De.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);let Ce=lp(De);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.bufferData(U.PIXEL_PACK_BUFFER,xe.byteLength,U.STREAM_READ),U.readPixels(D,H,k,z,le.convert(Ke),le.convert(ht),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Kt=re!==null?He.get(re).__webglFramebuffer:null;_e.bindFramebuffer(U.FRAMEBUFFER,Kt);let At=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Dm(U,At,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ut),U.deleteSync(At),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,H=0){let k=Math.pow(2,-H),z=Math.floor(w.image.width*k),xe=Math.floor(w.image.height*k),Ae=D!==null?D.x:0,me=D!==null?D.y:0;Ze.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,H,0,0,Ae,me,z,xe),_e.unbindTexture()},this.copyTextureToTexture=function(w,D,H=null,k=null,z=0,xe=0){let Ae,me,Ee,De,Ke,ht,Ce,ut,Kt,At=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(H!==null)Ae=H.max.x-H.min.x,me=H.max.y-H.min.y,Ee=H.isBox3?H.max.z-H.min.z:1,De=H.min.x,Ke=H.min.y,ht=H.isBox3?H.min.z:0;else{let mt=Math.pow(2,-z);Ae=Math.floor(At.width*mt),me=Math.floor(At.height*mt),w.isDataArrayTexture?Ee=At.depth:w.isData3DTexture?Ee=Math.floor(At.depth*mt):Ee=1,De=0,Ke=0,ht=0}k!==null?(Ce=k.x,ut=k.y,Kt=k.z):(Ce=0,ut=0,Kt=0);let wt=le.convert(D.format),Cn=le.convert(D.type),Pe;D.isData3DTexture?(Ze.setTexture3D(D,0),Pe=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ze.setTexture2DArray(D,0),Pe=U.TEXTURE_2D_ARRAY):(Ze.setTexture2D(D,0),Pe=U.TEXTURE_2D),_e.activeTexture(U.TEXTURE0),_e.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),_e.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),_e.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Gn=_e.getParameter(U.UNPACK_ROW_LENGTH),xt=_e.getParameter(U.UNPACK_IMAGE_HEIGHT),hr=_e.getParameter(U.UNPACK_SKIP_PIXELS),Pn=_e.getParameter(U.UNPACK_SKIP_ROWS),yl=_e.getParameter(U.UNPACK_SKIP_IMAGES);_e.pixelStorei(U.UNPACK_ROW_LENGTH,At.width),_e.pixelStorei(U.UNPACK_IMAGE_HEIGHT,At.height),_e.pixelStorei(U.UNPACK_SKIP_PIXELS,De),_e.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),_e.pixelStorei(U.UNPACK_SKIP_IMAGES,ht);let Cs=w.isDataArrayTexture||w.isData3DTexture,ur=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let mt=He.get(w),wn=He.get(D),Si=He.get(mt.__renderTarget),Ht=He.get(wn.__renderTarget);_e.bindFramebuffer(U.READ_FRAMEBUFFER,Si.__webglFramebuffer),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let gn=0;gn<Ee;gn++)Cs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(w).__webglTexture,z,ht+gn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.get(D).__webglTexture,xe,Kt+gn)),U.blitFramebuffer(De,Ke,De+Ae,Ke+me,Ce,ut,Ce+Ae,ut+me,U.DEPTH_BUFFER_BIT,U.NEAREST);_e.bindFramebuffer(U.READ_FRAMEBUFFER,null),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||He.has(w)){let mt=He.get(w),wn=He.get(D);_e.bindFramebuffer(U.READ_FRAMEBUFFER,L),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Si=0;Si<Ee;Si++)Cs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.__webglTexture,z,ht+Si):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,z),ur?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wn.__webglTexture,xe,Kt+Si):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wn.__webglTexture,xe),z!==0?U.blitFramebuffer(De,Ke,De+Ae,Ke+me,Ce,ut,Ce+Ae,ut+me,U.COLOR_BUFFER_BIT,U.NEAREST):ur?U.copyTexSubImage3D(Pe,xe,Ce,ut,Kt+Si,De,Ke,Ae,me):U.copyTexSubImage2D(Pe,xe,Ce,ut,De,Ke,Ae,me);_e.bindFramebuffer(U.READ_FRAMEBUFFER,null),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ur?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Pe,xe,Ce,ut,Kt,Ae,me,Ee,wt,Cn,At.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Pe,xe,Ce,ut,Kt,Ae,me,Ee,wt,At.data):U.texSubImage3D(Pe,xe,Ce,ut,Kt,Ae,me,Ee,wt,Cn,At):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xe,Ce,ut,Ae,me,wt,Cn,At.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xe,Ce,ut,At.width,At.height,wt,At.data):U.texSubImage2D(U.TEXTURE_2D,xe,Ce,ut,Ae,me,wt,Cn,At);_e.pixelStorei(U.UNPACK_ROW_LENGTH,Gn),_e.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt),_e.pixelStorei(U.UNPACK_SKIP_PIXELS,hr),_e.pixelStorei(U.UNPACK_SKIP_ROWS,Pn),_e.pixelStorei(U.UNPACK_SKIP_IMAGES,yl),xe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Pe),_e.unbindTexture()},this.initRenderTarget=function(w){He.get(w).__webglFramebuffer===void 0&&Ze.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ze.setTextureCube(w,0):w.isData3DTexture?Ze.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ze.setTexture2DArray(w,0):Ze.setTexture2D(w,0),_e.unbindTexture()},this.resetState=function(){Z=0,V=0,re=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var tu={};Ug(tu,{BOOM_CAP:()=>Kd,BOREWELLS:()=>Kh,CROPS:()=>Rr,DRILL_CAP:()=>jd,ECON:()=>un,ITEMS:()=>On,JOBS:()=>Xs,MACHINES:()=>kM,MONTHS:()=>Ar,MOS:()=>Ji,MSTAGE:()=>kh,NBR:()=>l1,PALM:()=>vs,PLOT_SIZE:()=>kt,PRODUCE:()=>Qh,R:()=>ve,S:()=>B,TMAX:()=>Jd,TOOLS:()=>GM,TRAILER_CAP:()=>Fh,advanceMinutes:()=>Wn,baharWindow:()=>O0,bunchWeight:()=>of,buy:()=>xf,canSowHere:()=>Zh,canalFlowing:()=>es,canalSeason:()=>Ko,cargoKg:()=>Ra,checkJobs:()=>eu,clamp:()=>bn,clamp01:()=>qs,cutFrac:()=>k0,dateOf:()=>Qi,day:()=>Ve,dayFromDate:()=>P0,et0Today:()=>Uh,etWeight:()=>ef,fertTile:()=>ff,fmtDate:()=>Jn,fmtMoney:()=>$s,fmtTime:()=>Nh,forecast:()=>Bh,getDose:()=>$o,harvestTile:()=>Jo,hire:()=>yf,hourF:()=>yi,inv:()=>ft,invAdd:()=>Mn,invTake:()=>Un,journal:()=>yt,ledger:()=>ji,lerp:()=>Dh,loadCargo:()=>pf,machineReady:()=>Pr,maxFruits:()=>Gh,migrate:()=>bf,month:()=>dn,mosAddWater:()=>Vh,mosCanHarvest:()=>Ys,mosCap:()=>rf,mosExpectedKg:()=>Hh,mosHarvest:()=>Wh,mosHasFruit:()=>Ki,mosStageLabel:()=>zh,newGame:()=>Mf,nutrientFactor:()=>tf,nutrientLabel:()=>Lr,palmAddWater:()=>Xh,palmBunchKg:()=>$h,palmCap:()=>af,palmHarvest:()=>qh,plotAddWater:()=>G0,plotWS:()=>B0,priceOf:()=>Nr,pumpLpm:()=>jo,pumpRunning:()=>Zs,rainThisHour:()=>Oh,repayLoan:()=>vf,rngSeed:()=>R0,seasonOf:()=>Cr,seedPerTile:()=>Yh,sell:()=>el,sellCargo:()=>gf,sellQuote:()=>Qo,setState:()=>Qd,sowTile:()=>Jh,sownFrac:()=>Dr,spend:()=>jn,sprayTile:()=>jh,sunTimes:()=>Zd,takeLoan:()=>_f,tempNow:()=>sf,tillTile:()=>Zo,tilledFrac:()=>bs,treeFertCarry:()=>lf,treeFertilize:()=>KM,treeSpray:()=>QM,treeSprayBoom:()=>hf,treeSprayCarry:()=>cf,ui:()=>Ir,unloadCargo:()=>mf,weedTile:()=>df});var bn=(n,e,t)=>n<e?e:n>t?t:n,qs=n=>bn(n,0,1),Dh=(n,e,t)=>n+(e-n)*t,T0=(n,e,t)=>{let i=qs((t-n)/(e-n));return i*i*(3-2*i)},A0=(n,e,t)=>Math.abs(e-n)<=t?e:n+Math.sign(e-n)*t;function R0(n){let t={s:(n^2654435769)>>>0||1};for(let i=0;i<4;i++)C0(t);return t.s}function C0(n){let e=n.s;return e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,n.s=e||1,n.s}var ve={v(){return(C0(B.rng)>>>8)/16777216},range(n,e){return n+(e-n)*ve.v()},int(n,e){return n+Math.floor(ve.v()*(e-n))},chance(n){return ve.v()<n},gauss(n,e){return n+(ve.v()+ve.v()+ve.v()+ve.v()-2)*e*1.732},exp(n){return-Math.log(1-ve.v()*.9999)*n}},Ar=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Yd=[31,28,31,30,31,30,31,31,30,31,30,31],NM=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],Ph=n=>n%4===0&&n%100!==0||n%400===0;function Qi(n){let e=2025,t=n;for(;;){let r=Ph(e)?366:365;if(t<r)break;t-=r,e++}let i=t,s=0;for(;;){let r=Yd[s]+(s===1&&Ph(e)?1:0);if(t<r)break;t-=r,s++}return{y:e,m:s,d:t+1,doy:i,dow:(n+2)%7}}function P0(n,e,t){let i=0;for(let s=2025;s<n;s++)i+=Ph(s)?366:365;for(let s=0;s<e;s++)i+=Yd[s]+(s===1&&Ph(n)?1:0);return i+t-1}function Cr(n){return n===11||n<=1?"Winter":n<=4?"Summer":n<=8?"Monsoon":"Post-monsoon"}function Zd(n){let e=12.05+.85*Math.cos((n-172)/365*Math.PI*2);return{rise:12.3-e/2,set:12.3+e/2}}var Ve=()=>Math.floor(B.min/1440),yi=()=>B.min%1440/60,dn=()=>Qi(Ve()).m;function Jn(n){let e=Qi(n);return`${NM[e.dow]} ${e.d} ${Ar[e.m]} ${e.y}`}function Nh(n){let e=Math.floor(n%1440),t=Math.floor(e/60),i=e%60;return`${t%12===0?12:t%12}:${String(i).padStart(2,"0")} ${t<12?"AM":"PM"}`}var Jd=[30.5,33.5,37,40,42,36.5,31.5,30.5,31,31,29.5,28.5],FM=[15.5,18,22,25.5,28,26,24,23.5,23,21,17.5,14.5],UM=[5,5,10,16,32,95,145,155,140,95,25,5],E0=[.6,.6,1.2,1.8,3.2,8,12,12.5,10,6,2,.6],OM=[55,45,38,35,40,63,76,79,76,68,62,58],BM=[4,5,6.3,7.4,8.4,6.5,4.6,4.3,4.4,4.2,3.8,3.6],Ji={kc:.65,canopy:16,years:8,rootL:260,n:.2,k:.14,p:.07,mi:.06,drought:.45,wlog:.8},vs={kc:.95,canopy:50,years:8,rootL:1500,n:.16,k:.22,p:.05,mi:.04,drought:.3,wlog:.3},Bt=(n,e,t,i,s,r,a,o,c=.02)=>({id:n,name:e,cat:t,unit:i,buy:s,sell:r,pack:a,desc:o,vol:c}),On=Object.fromEntries([Bt("mosambi_a","Mosambi Grade A","Produce","kg",0,42,1,"Large blemish-free fruit",.035),Bt("mosambi_b","Mosambi Grade B","Produce","kg",0,30,1,"Medium fruit",.035),Bt("mosambi_c","Mosambi Grade C","Produce","kg",0,16,1,"Small / juice grade",.035),Bt("ffb","Oil Palm FFB","Produce","kg",0,19.5,1,"Fresh fruit bunches",.004),Bt("ffb_low","Oil Palm FFB (over-ripe)","Produce","kg",0,15.5,1,"Over-ripe bunches",.004),Bt("paddy","Paddy","Produce","kg",0,23.7,1,"MSP procurement",.01),Bt("maize","Maize","Produce","kg",0,24,1,"Grain",.02),Bt("groundnut","Groundnut pods","Produce","kg",0,72,1,"Dry pods",.02),Bt("cotton","Cotton (kapas)","Produce","kg",0,77,1,"Seed cotton",.015),Bt("tomato","Tomato","Produce","kg",0,12,1,"Volatile price",.08),Bt("milk","Buffalo milk","Produce","L",0,48,1,"Sold to the dairy collection centre",.01),Bt("urea","Urea (46% N)","Fertilizer","kg",266.5/45,0,45,"45 kg bag \u2013 nitrogen"),Bt("dap","DAP (18-46-0)","Fertilizer","kg",1350/50,0,50,"50 kg bag \u2013 phosphorus"),Bt("mop","Potash (MOP)","Fertilizer","kg",1700/50,0,50,"50 kg bag \u2013 potassium"),Bt("micro","Micronutrient mix","Fertilizer","kg",95,0,5,"5 kg pack \u2013 Zn, B, Mg"),Bt("insecticide","Insecticide","Pesticide","L",1100,0,1,"Psylla, leaf miner, beetles"),Bt("fungicide","Fungicide (COC)","Pesticide","kg",780,0,1,"Canker, gummosis, bud rot"),Bt("seed_paddy","Paddy seed","Seed","kg",55,0,25,""),Bt("seed_maize","Maize hybrid seed","Seed","kg",380,0,4,""),Bt("seed_groundnut","Groundnut seed","Seed","kg",110,0,30,""),Bt("seed_cotton","Bt cotton seed","Seed","pkt",901,0,1,""),Bt("seed_tomato","Tomato seedlings","Seed","tray",380,0,1,""),Bt("diesel","Diesel","Fuel","L",97,0,1,"Tractor fuel"),Bt("groceries","Groceries (meals)","Household","meal",120,0,1,"Rice, dal, vegetables")].map(n=>[n.id,n])),Rr={paddy:{name:"Paddy",seed:"seed_paddy",seedPerAcre:25,days:130,yieldKg:2500,nNeed:1.2,months:[5,6,10,11],color:9421642},maize:{name:"Maize",seed:"seed_maize",seedPerAcre:8,days:110,yieldKg:2600,nNeed:1.3,months:[5,6,9,10,11],color:6989882},groundnut:{name:"Groundnut",seed:"seed_groundnut",seedPerAcre:60,days:110,yieldKg:900,nNeed:.5,months:[5,6,10,11,0],color:8172354},cotton:{name:"Cotton",seed:"seed_cotton",seedPerAcre:2,days:165,yieldKg:850,nNeed:1,months:[5,6],color:10275941},tomato:{name:"Tomato",seed:"seed_tomato",seedPerAcre:60,days:100,yieldKg:1e4,nNeed:1.1,months:[0,1,5,6,7,8,9,10,11],color:5606191}},Wo={palm:{name:"Oil palm borewell",cap:220,yieldLpm:[150,135,115,95,80,110,175,200,210,200,185,165]},mos:{name:"Mosambi borewell",cap:130,yieldLpm:[95,85,72,60,50,70,110,125,125,120,110,100]}},un={loanRate:.07,leaseRentPerAcre:15e3,wage:550,transportPerKg:.8,commission:.06,farmGate:.15,tillService:1800,pumpRepair:6500},kM={trailer:{name:"Tipping trailer (3 t)",price:85e3,rent:0,speed:8,fuel:.07,desc:"Haul produce to the village \u2013 no transport charge."},cultivator:{name:"9-tyne cultivator",price:42e3,rent:700,speed:3.2,fuel:.14,desc:"Breaks and ploughs the soil. Fast primary tillage."},rotavator:{name:"Rotavator 6 ft",price:112e3,rent:1400,speed:2.5,fuel:.17,desc:"Fine tilth: +5% yield on rotavated ground, kills weeds."},seeddrill:{name:"Seed drill 9-row",price:68e3,rent:1e3,speed:3.2,fuel:.1,desc:"Sows in neat rows. Fill the hopper with seed at the store."},sprayer:{name:"Boom sprayer 400 L",price:48e3,rent:800,speed:4,fuel:.08,desc:"Sprays fields and orchard rows. Fill at the store."},harvester:{name:"Tractor-mounted harvester",price:265e3,rent:3200,speed:2.2,fuel:.2,desc:"Cuts and threshes ripe field crops."}},GM={hands:{name:"Hands",icon:"\u270B"},hoe:{name:"Hoe (paara)",icon:"\u26CF\uFE0F",desc:"Dig and plough patches, weed basins"},sickle:{name:"Sickle (kodavali)",icon:"\u{1F319}",desc:"Harvest field crops, cut weeds"},can:{name:"Water can 15 L",icon:"\u{1FAA3}",cap:15,desc:"Fill at a tap, cistern or canal"},pole:{name:"Palm harvesting pole",icon:"\u{1F531}",desc:"Cut ripe oil palm bunches"},bag:{name:"Fertilizer bag",icon:"\u{1F45C}",cap:25,desc:"Fill at the input store"},seedbag:{name:"Seed bag",icon:"\u{1F331}",cap:30,desc:"Fill at the input store, broadcast by hand"},sprayer:{name:"Knapsack sprayer 16 L",icon:"\u{1F4A8}",cap:16,price:3200,desc:"Fill with pesticide at the store"}},Fh=3e3,jd=120,Kd=400,Pr=n=>n==="trailer"||!!B.machines[n]||B.rentals[n]===Ve(),kt=63.6,B=null,Ir={notify:()=>{},money:()=>{}};function Qd(n){B=n}function yt(n,e=0){B.journal.unshift({d:Ve(),t:Nh(B.min),text:n,level:e}),B.journal.length>200&&(B.journal.length=200),Ir.notify(n,e)}function ji(n,e,t){B.cash+=n,B.ledger.unshift({d:Ve(),a:Math.round(n),e,desc:t}),B.ledger.length>400&&(B.ledger.length=400);let i=Qi(Ve()),s=i.y*12+i.m,r=B.monthly[s]||(B.monthly[s]={rev:0,cost:0});n>=0?r.rev+=n:r.cost-=n;let a=B.byEnt[e]||(B.byEnt[e]={rev:0,cost:0});n>=0?a.rev+=n:a.cost-=n,Ir.money(n)}function jn(n,e,t){return B.cash<n?!1:(ji(-n,e,t),!0)}var ft=n=>B.inv[n]||0;function Mn(n,e){B.inv[n]=Math.max(0,ft(n)+e),B.inv[n]<1e-4&&delete B.inv[n]}function Un(n,e){return ft(n)+1e-6<e?!1:(Mn(n,-e),!0)}var Yo=n=>n/365,I0=(n,e)=>Math.max(2,n.canopy*T0(0,n.years,Yo(e))),L0=(n,e,t)=>n.rootL*(.5+.5*T0(0,n.years,Yo(e)))*(t==="black"?1.25:.8);function ef(n){if(n<6||n>18)return .004;let e=(n+.5-12.5)/3.4;return Math.exp(-e*e)*.122}function D0(n,e,t,i,s,r,a,o){let c=s*i*t*ef(r),l=n<.3?n/.3:1;return n-=c*l/e,a>0&&(n+=a*Math.max(9,t*1.6)/e),n>1&&(n-=(n-1)*(o==="red"?.45:o==="black"?.06:.15),n>1.35&&(n=1.35)),n<0?0:n}var tf=(n,e,t,i)=>qs((.35*n+.15*e+.3*t+.2*i)/55),Lr=n=>n>=70?"High":n>=45?"Adequate":n>=25?"Low":"Deficient";function $o(n,e,t){let i=bn(.4+Yo(t)*.15,.4,1.6);e&&(i*=2.6);let s={kg:0,n:0,p:0,k:0,mi:0};if(n==="urea")s.kg=.3*i,s.n=28;else if(n==="dap")s.kg=.25*i,s.p=28,s.n=7;else if(n==="mop")s.kg=.25*i*(e?1.4:1),s.k=30;else if(n==="micro")s.kg=.05*i,s.mi=35;else return null;return s.label=s.kg<1?`${Math.round(s.kg*1e3)} g`:`${s.kg.toFixed(1)} kg`,s}function Ih(n,e){let t=n.moisture>.25?1:.6;n.n=Math.min(100,n.n+e.n*t),n.p=Math.min(100,n.p+e.p*t),n.k=Math.min(100,n.k+e.k*t),n.mi=Math.min(100,n.mi+e.mi*t)}function nf(n){let{m:e,d:t}=Qi(n),i=B.drought>0,s=Yd[e],r=ve.chance(E0[e]/s*(i?.2:1)),a=r?bn(ve.exp(UM[e]/E0[e]),.5,160):0,o=r?ve.range(.6,1):bn(ve.range(0,.5)+(e>=5&&e<=8?.35:0),0,1),c=ve.gauss(0,1.4)+(i?1.5:0),l=Jd[e]+c-o*3-(r?2:0),h=FM[e]+c*.6,u=e>=3&&e<=8&&(a>45||r&&ve.chance(.12)),d=u?ve.range(40,75):ve.range(4,14),f=!1;(e===3||e===4)&&!r&&ve.chance(i?.35:.12)&&(f=!0,l=ve.range(44,46.5),o=.05);let g=u?"Thunderstorm":a>30?"Heavy rain":r?"Rain":f?"Heatwave":o>.65?"Overcast":o>.3?"Partly cloudy":"Clear";return{day:n,rain:a,cloud:o,tMax:l,tMin:h,wind:d,storm:u,heatwave:f,cond:g,hum:bn(OM[e]+(r?15:0),10,100)}}function Uh(){let n=B.weather,e=dn();return Math.max(.8,BM[e]*(1+(n.tMax-Jd[e])*.035)*(1-n.cloud*.35)*(1+(n.wind-8)*.01))}function Oh(n){let e=B.weather.rain;return e<=0?0:e>40?e/24:n>=14&&n<20?e/6:0}function Bh(n){let e=B.rng.s,t=[];for(let i=1;i<=n;i++)t.push(nf(Ve()+i));return B.rng.s=e,t}function sf(){let n=B.weather,e=yi(),t=(Math.cos((e-15)/24*Math.PI*2)+1)/2;return Dh(n.tMin,n.tMax,t)}var kh=["Resting","Flowering","Fruit set","Developing","Mature","Post-harvest"],[zo,Go,Ho,Aa,Ws,Xd]=[0,1,2,3,4,5],N0=20,F0=30,Xo=220,U0=40,zM=200,Gh=n=>Math.floor(800*qs((Yo(n)-2.5)/3.5)),qo=n=>240/(1+Math.exp(-(n-110)/30));function O0(n){return n<=59?"Ambe":n>=151&&n<=212?"Mrig":n>=257&&n<=304?"Hasta":null}var rf=n=>L0(Ji,n.age,"red"),HM=n=>n>1.02?.8:n>=.5?1:n/.5,Ki=n=>n.fruits>0&&n.stage>=Ho&&n.stage<=Ws,Ys=n=>n.fruits>0&&(n.stage===Ws||n.stage===Aa&&n.dsf>=zM);function zh(n){switch(n.stage){case zo:return n.rest>=21?"Rested \u2013 ready to flower":n.rest>0?`Resting (bahar stress ${n.rest} d)`:"Vegetative";case Ws:return n.sd>U0?"Over-mature \u2013 harvest now!":"Mature \u2013 ready to harvest";default:return kh[n.stage]}}function Hh(n){if(Ki(n)){let e=n.fw;return n.dsf<Xo&&(e+=(qo(Xo)-qo(n.dsf))*.8),n.fruits*e/1e3}return Gh(n.age)*.6*(n.health/100)*.21}function VM(n,e,t){for(let i of B.mos)i.moisture=D0(i.moisture,rf(i),I0(Ji,i.age),Ji.kc,e,n,t,"red")}function Vh(n,e){n.moisture=Math.min(1.3,n.moisture+e/rf(n)),n.wToday+=e}function WM(){let n=B.weather,e=Ve(),{doy:t,y:i}=Qi(e),s=Cr(dn()),r=O0(t),a=0;for(let l of B.mos)a+=l.psylla;a/=Math.max(1,B.mos.length);let o=0,c=0;for(let l of B.mos){l.age++,l.sd++,l.stage>=Go&&l.stage<=Ws&&l.dsf++;let h=HM(l.moisture),u=tf(l.n,l.p,l.k,l.mi),d=Ki(l)||l.stage===Go;if(l.stage===zo||l.stage===Xd){if(l.moisture<.3)l.rest++;else if(l.moisture>.55){let v=l.rest>=21&&r!=null;v&&(l.stage=Go,l.sd=0,l.dsf=0,l.bahar=`${r} ${i}`,l.fi=bn((l.rest-5)/25,.35,1)*(.5+.5*l.health/100)*(.6+.4*u),l.q=1,o++),l.rest=v?0:Math.max(0,l.rest-5),l.stage===Xd&&l.rest===0&&(l.stage=zo)}}switch(l.stage){case Go:if(n.tMax>38&&(l.fi*=.985),l.fi*=.99+.01*h,l.sd>=N0){let v=.35+.4*l.health/100+.15*qs(l.mi/60)-(1-h)*.25;l.fruits=Math.floor(Gh(l.age)*l.fi*bn(v,.1,.95)),l.fw=2,l.stage=Ho,l.sd=0}break;case Ho:case Aa:{let v=h*Math.sqrt(u)*Math.pow(l.health/100,.3);l.fw+=(qo(l.dsf)-qo(l.dsf-1))*(.4+.6*v);let A=(l.stage===Ho?.003:5e-4)+.015*(1-h)+l.gum*2e-4;n.storm&&(A+=.03);let T=l.fruits*A,y=Math.floor(T);ve.chance(T-y)&&y++,l.fruits=Math.max(0,l.fruits-y),l.stage===Ho&&l.sd>=F0&&(l.stage=Aa,l.sd=0),l.stage===Aa&&l.dsf>=Xo&&(l.stage=Ws,l.sd=0,c++),l.fruits===0&&(l.stage=zo,l.sd=0);break}case Ws:l.sd>U0&&(l.fruits=Math.max(0,l.fruits-Math.max(1,Math.floor(l.fruits*.025))),l.q=Math.max(.2,l.q-.012),l.fruits===0&&(l.stage=zo,l.sd=0)),n.storm&&(l.fruits=Math.max(0,l.fruits-Math.floor(l.fruits*.05)));break}Ki(l)&&(l.q-=l.psylla*4e-5+l.canker*8e-5,n.heatwave&&(l.q-=.006),l.q=bn(l.q,.15,1));let f=d?1.3:.8,g=1+l.weeds/150;l.n=Math.max(0,l.n-Ji.n*f*g),l.p=Math.max(0,l.p-Ji.p*f),l.k=Math.max(0,l.k-Ji.k*f*(l.stage===Aa?1.4:1)),l.mi=Math.max(0,l.mi-Ji.mi);let b=s==="Monsoon"?1.1:s==="Post-monsoon"?.6:s==="Winter"?.25:.15;l.weeds=Math.min(100,l.weeds+b*(l.moisture>.4?1.2:.6));let p=e<l.prot;if(l.psylla>0)l.psylla=Math.min(100,l.psylla+(p?-3:l.psylla*.05+.4));else if(!p){let v=.0015+(l.stage===Go?.012:0)+(s==="Monsoon"?.004:0)+a/4e3;ve.chance(v)&&(l.psylla=ve.range(3,10))}l.psylla<0&&(l.psylla=0),l.moisture>1.02?l.wet++:l.wet=0,l.wet>2?l.gum=Math.min(100,l.gum+1.5*Ji.wlog):l.gum>8&&!p&&(l.gum=Math.min(100,l.gum+.25)),n.rain>2&&!p&&ve.chance(s==="Monsoon"?.006:.002)&&(l.canker=Math.max(l.canker,ve.range(4,12))),l.canker>0&&(l.canker=Math.min(100,l.canker+(p?-2:n.rain>0?.6:.12))),l.canker<0&&(l.canker=0),p&&l.gum>0&&(l.gum=Math.max(0,l.gum-1.5));let m=!d,S=100*(.55+.45*(m?Math.max(h,.75):h))*(.6+.4*u)*(1-l.psylla/250)*(1-(l.gum+l.canker)/200)*(1-l.weeds/600);if(l.health=A0(l.health,S,S>l.health?1.2:2),l.moisture<.12){l.dry++;let v=(m?.25:1.5)*(1-Ji.drought)*(l.dry>30?3:1);n.heatwave&&(v*=2),l.health-=v}else l.dry=0;l.health=bn(l.health,5,100),l.wToday=0}o&&yt(`${o} mosambi trees burst into flower (bahar induced). Spray against psylla during the new flush.`,1),c&&yt(`${c} mosambi trees have mature fruit. Harvest within 40 days.`,1)}function Wh(n){if(!Ys(n))return null;let e=n.fw*(n.stage===Ws?1:.93),t=n.fruits*e/1e3,i=qs((e-160)/80)*qs((n.q-.55)/.4),s=bn((175-e)/70+(1-n.q)*.35,0,1-i),r=1-i-s;Mn("mosambi_a",t*i),Mn("mosambi_b",t*r),Mn("mosambi_c",t*s),n.yearKg+=t,B.stats.mosKg+=t;let a={fruits:n.fruits,kg:t,a:t*i,b:t*r,c:t*s};return n.fruits=0,n.fw=0,n.stage=Xd,n.sd=0,n.rest=0,n.dsf=0,a}var $M=150,XM=7,qM=20,YM=14,af=n=>L0(vs,n.age,"black"),of=n=>bn(3+(Yo(n)-2.5)*3.8,2.5,24),ZM=n=>n>1.1?.9:n>=.55?1:n/.55,$h=n=>n.nbw*(.6+.4*n.health/100);function JM(n,e,t){for(let i of B.palms)i.moisture=D0(i.moisture,af(i),I0(vs,i.age),vs.kc,e,n,t,"black")}function Xh(n,e){n.moisture=Math.min(1.3,n.moisture+e/af(n)),n.wToday+=e}function jM(){let n=B.weather,e=Ve(),t=Cr(dn()),i=Qi(e).doy===0,s=0,r=0;for(let a of B.palms){a.age++;let o=ZM(a.moisture),c=tf(a.n,a.p,a.k,a.mi);if(a.s90+=(1-o-a.s90)/90,--a.toInf<=0){a.toInf=YM+ve.int(-2,3);let d=.5*(1-.5*a.s90)*(.7+.3*a.health/100);ve.chance(d)&&a.bunches.push(0)}for(let d=a.bunches.length-1;d>=0;d--){if(a.bunches[d]++,a.bunches[d]<60&&o<.4&&ve.chance(.012)){a.bunches.splice(d,1),a.lost++;continue}a.bunches[d]>=$M&&(a.bunches.splice(d,1),a.ripe.push(0),r++)}for(let d=a.ripe.length-1;d>=0;d--)a.ripe[d]++,a.ripe[d]>qM&&(a.ripe.splice(d,1),a.lost++,s++);a.nbw=Dh(a.nbw,of(a.age)*(.75+.25*c),.02),a.n=Math.max(0,a.n-vs.n*(1+a.weeds/150)),a.p=Math.max(0,a.p-vs.p),a.k=Math.max(0,a.k-vs.k),a.mi=Math.max(0,a.mi-vs.mi);let l=t==="Monsoon"?1.2:t==="Post-monsoon"?.7:.3;a.weeds=Math.min(100,a.weeds+l*(a.moisture>.4?1.2:.6));let h=e<a.prot;a.beetle>0?a.beetle=Math.min(100,a.beetle+(h?-3:.5)):!h&&ve.chance(t==="Monsoon"?.002:8e-4)&&(a.beetle=ve.range(4,12)),a.beetle<0&&(a.beetle=0),n.rain>5&&!h&&ve.chance(.0012)&&(a.budRot=Math.max(a.budRot,ve.range(5,12))),a.budRot>0&&(a.budRot=Math.max(0,Math.min(100,a.budRot+(h?-2.5:n.rain>0?.7:.15)))),n.storm&&ve.chance(.12)&&(a.health-=ve.range(2,6));let u=100*(.5+.5*o)*(.6+.4*c)*(1-a.beetle/220)*(1-a.budRot/140)*(1-a.weeds/500);a.health=A0(a.health,u,u>a.health?1:1.8),a.moisture<.15?(a.dry++,a.health-=.8*(1-vs.drought)*(a.dry>20?2.5:1)*(n.heatwave?2:1)):a.dry=0,a.health=bn(a.health,5,100),a.wToday=0,i&&(a.yearKg=0)}s?yt(`${s} oil palm bunches rotted on the palm. Harvest every 10 days to avoid losses.`,3):r>25&&yt(`${r} oil palm bunches ripened today. Time for a harvest round.`,1)}function qh(n){if(!n.ripe.length)return null;let e=$h(n),t=0,i=0;for(let r of n.ripe)r<=XM?t+=e:i+=e*.9;let s=n.ripe.length;return n.ripe=[],Mn("ffb",t),Mn("ffb_low",i),n.yearKg+=t+i,B.stats.ffbKg+=t+i,{bunches:s,kg:t+i}}function KM(n,e,t){let i=$o(t,e,n.age);return i?Un(t,i.kg)?(Ih(n,i),`Applied ${i.label} ${On[t].name}.`):`Not enough ${On[t].name} in store (need ${i.label}). Buy at the fertilizer shop.`:"Not a fertilizer."}function lf(n,e){let t=B.carry.fert;if(!t.id||t.kg<=0)return"The fertilizer bag is empty \u2013 fill it at the input store.";let i=$o(t.id,e,n.age);return t.kg+1e-6<i.kg?`Not enough ${On[t.id].name} in the bag (need ${i.label}).`:(t.kg-=i.kg,Ih(n,i),`Applied ${i.label} ${On[t.id].name} around the basin. Bag: ${t.kg.toFixed(1)} kg left.`)}function cf(n,e){let t=B.carry.spray;return!t.chem||t.L<2?"The knapsack sprayer is empty \u2013 fill it at the input store.":(t.L-=2,e?t.chem==="insecticide"?n.beetle*=.1:n.budRot*=.3:t.chem==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Ve()+25),`Sprayed ${On[t.chem].name}. Protected for 25 days. Tank ${t.L.toFixed(0)} L left.`)}function hf(n,e,t){e?t==="insecticide"?n.beetle*=.1:n.budRot*=.3:t==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Ve()+25)}function QM(n,e,t){return Un(t,e?t==="insecticide"?.02:.04:t==="insecticide"?.015:.03)?(e?t==="insecticide"?n.beetle*=.1:n.budRot*=.3:t==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Ve()+25),`Sprayed ${On[t].name}. Protected for 25 days.`):`No ${On[t].name} in store.`}var qd=120;function e1(n){return n.stage!=="Growing"&&n.stage!=="Ready"?.25:Dh(.45,1.15,Math.min(1,n.growth*1.8))*(n.growth>.85?.8:1)}function B0(n){let e=n.crop==="paddy"?.85:.5;return n.moisture>1.05&&n.crop!=="paddy"?.75:n.moisture>=e?1:n.moisture/e}var Lh=n=>n.reduce((e,t)=>e+(t?1:0),0),bs=n=>Lh(n.soil.map(e=>e>0))/64,Dr=n=>Lh(n.sown)/64,k0=n=>{let e=Lh(n.sown);return e?Lh(n.sown.map((t,i)=>t&&n.cut[i]))/e:1},Yh=n=>n.seedPerAcre*1/64;function t1(n,e,t){for(let i of B.plots){let s=e*e1(i)*ef(n),r=i.moisture<.3?i.moisture/.3:1;i.moisture-=s*r/qd,i.moisture+=t/qd,i.moisture>1&&(i.moisture-=(i.moisture-1)*.12),i.moisture=bn(i.moisture,0,1.3)}}function G0(n,e){n.moisture=Math.min(1.3,n.moisture+e/(kt*kt)/qd)}function uf(n){n.soil.fill(0),n.sown.fill(!1),n.cut.fill(!1)}function n1(){let n=Cr(dn()),e=B.weather;for(let t of B.plots){let i=n==="Monsoon"?1.4:n==="Summer"?.2:.7;if(t.weeds=Math.min(100,t.weeds+i*(t.moisture>.35?1.2:.5)),t.stage==="Fallow"||t.stage==="Harvested")continue;if(t.stage==="Tilled"){t.weeds>60&&(t.stage="Fallow",uf(t),t.owner!=="nbr"&&yt(`${t.name}: weeds took over the ploughed ground. Till again before sowing.`,2));continue}let s=Rr[t.crop];if(!s)continue;let r=B0(t),a=qs(t.n/(45*s.nNeed));if(t.n=Math.max(0,t.n-.35*s.nNeed*(t.stage==="Growing"?1:.2)),t.owner==="nbr"){t.stage==="Growing"&&(t.growth=Math.min(1,t.growth+1/s.days),t.growth>=1&&(t.stage="Ready",t.ready=0));continue}if(t.pest>0?t.pest=Math.min(100,t.pest+.8):ve.chance(n==="Monsoon"?.02:.008)&&(t.pest=ve.range(4,10)),t.stage==="Growing"){t.growth=Math.min(1,t.growth+1/s.days);let o=((1-r)*.9+(1-a)*.55+t.weeds/100*.45+t.pest/100*.6)/s.days;e.storm&&t.growth>.6&&(o+=.02),t.yp=Math.max(.05,t.yp-o),t.health=bn(100*r*(.5+.5*a)*(1-t.weeds/250)*(1-t.pest/200),0,100),t.growth>=1&&(t.stage="Ready",t.ready=0,yt(`${t.name}: ${s.name} is ready for harvest.`,1))}else t.stage==="Ready"&&(t.ready++,t.ready>20&&(t.yp=Math.max(.05,t.yp-.012)))}}function Zo(n,e,t){return n.stage==="Growing"||n.stage==="Ready"?"crop":n.soil[e]>=t?"done":(n.soil[e]=t,n.weeds=Math.max(0,n.weeds*.955-.2),(n.stage==="Fallow"||n.stage==="Harvested")&&(n.stage="Tilled",n.crop="",n.sown.fill(!1),n.cut.fill(!1)),null)}function Zh(n,e,t){let i=Rr[t];return i?n.soil[e]<1?"Plough this patch first.":n.sown[e]?"Already sown.":n.stage==="Growing"&&(n.crop!==t||n.growth>.12)?`This plot already has ${Rr[n.crop].name}.`:n.stage==="Ready"?"Crop is ready \u2013 harvest first.":i.months.includes(dn())?null:`${i.name} can't be sown in ${Ar[dn()]} (sow in ${i.months.map(s=>Ar[s]).join(", ")}).`:"Choose a crop."}function Jh(n,e,t){n.stage!=="Growing"&&Object.assign(n,{stage:"Growing",crop:t,sown_d:Ve(),growth:0,yp:1,health:100,pest:0,ready:0,weeds:Math.min(n.weeds,15)}),n.sown[e]=!0,n.cut[e]=!1}function Jo(n,e){if(n.stage!=="Ready"||!n.sown[e]||n.cut[e])return-1;let t=Rr[n.crop];n.cut[e]=!0;let i=t.yieldKg*n.acres*n.yp*(n.soil[e]>=2?1.05:1)/64;return n.owner!=="nbr"&&(Mn(n.crop,i),B.stats.cropKg+=i),k0(n)>=1&&(n.owner!=="nbr"&&yt(`${n.name}: harvest complete.`,1),n.stage="Harvested",uf(n),n.growth=0),n.owner==="nbr"?0:i}function df(n){n.weeds=Math.max(0,n.weeds*.955-.15)}function ff(n,e){n.n=Math.min(100,n.n+e/45*40)}function jh(n){n.pest=Math.max(0,n.pest*.965-.05)}function Zs(n){let e=B.pumps[n],t=Math.floor(yi());return e.broken||!B.power&&!(B.upgrades.solar&&t>=9&&t<16)?!1:e.on?!0:e.auto&&(e.t0<=e.t1?t>=e.t0&&t<e.t1:t>=e.t0||t<e.t1)}var jo=n=>Math.min(Wo[n].cap,Wo[n].yieldLpm[dn()]),Kh=Wo;function i1(){for(let n of["palm","mos"]){let e=B.pumps[n];if(!Zs(n)){e.dead=0;continue}let t=jo(n)*60*.9;if(e.today+=t,e.hours+=1,n==="palm"){let i=B.palms.filter(r=>e.valves[r.zone]);if(!i.length){e.dead++,e.dead===1&&yt(`${Wo.palm.name} is running with every valve closed \u2013 the motor is overheating!`,3),e.dead>=3&&(e.broken=!0,e.on=!1,yt("The oil palm pump motor burnt out. Repair it at the pump house (\u20B96,500).",3));continue}let s=t/i.length;for(let r of i)Xh(r,s)}else{if(!e.valves[0]){e.dead++,e.dead===1&&yt(`${Wo.mos.name} is running with the valve closed \u2013 the motor is overheating!`,3),e.dead>=3&&(e.broken=!0,e.on=!1,yt("The mosambi pump motor burnt out. Repair it at the pump house (\u20B96,500).",3));continue}let i=t/B.mos.length;for(let s of B.mos)Vh(s,i)}e.dead=0}if(es()){let n=B.plots.filter(e=>e.gate);if(n.length){let e=36e3/n.length;for(let t of n)G0(t,e)}}}function es(){let n=dn();return n>=6&&n<=10||n<=2?Ve()%2===0:!1}function Ko(){let n=dn();return n>=6&&n<=10||n<=2}function Nr(n){return B.prices[n]||On[n].sell}function s1(n,e){return n.startsWith("mosambi")?[1.05,1.1,1.2,1.3,1.35,1.15,.95,.85,.8,.85,.9,1][e]:n==="tomato"?[.7,.6,.8,1.2,1.6,1.5,1.4,1.1,.9,.8,.7,.7][e]:1}function z0(){let n=dn();for(let e in On){let t=On[e];t.sell&&(B.pmul[e]=bn((B.pmul[e]||1)*(1+ve.gauss(0,t.vol))*.97+.03,.6,1.6),B.prices[e]=+(t.sell*s1(e,n)*B.pmul[e]).toFixed(2))}}var Ra=()=>Object.values(B.cargo).reduce((n,e)=>n+e,0),Qh=()=>Object.keys(On).filter(n=>On[n].sell);function pf(){let n=Fh-Ra(),e=0;for(let t of Qh()){let i=Math.min(n,ft(t));i<=0||(Mn(t,-i),B.cargo[t]=(B.cargo[t]||0)+i,n-=i,e+=i)}return e}function mf(){let n=0;for(let[e,t]of Object.entries(B.cargo))Mn(e,t),n+=t;return B.cargo={},n}function gf(n){let e=B.cargo[n]||0;return e<=0?null:(Mn(n,e),delete B.cargo[n],el(n,e,!0))}function Qo(n,e,t){let i=Nr(n)*e,s=n.startsWith("mosambi"),r=s&&t?i*un.commission:0,a=t?0:e*un.transportPerKg,o=t?0:i*un.farmGate;return{gross:i,comm:r,transport:a,gate:o,net:i-r-a-o}}function el(n,e,t){if(e=Math.min(e,ft(n)),e<=0)return null;let i=Qo(n,e,t);Mn(n,-e);let s=n.startsWith("mosambi")?"Mosambi":n.startsWith("ffb")?"Oil palm":n==="milk"?"Dairy":"Leased land";return ji(i.net,s,`Sold ${e.toFixed(0)} kg ${On[n].name}${t?"":" (farm-gate trader)"}`),B.stats.revenue+=i.net,i}function xf(n,e){let t=On[n],i=t.buy*t.pack*e,s=t.cat==="Household"?"Household":(t.cat==="Fuel","General");return jn(i,s,`Bought ${e} \xD7 ${t.pack} ${t.unit} ${t.name}`)?(Mn(n,t.pack*e),`Bought ${e*t.pack} ${t.unit} ${t.name}.`):`Not enough cash (need \u20B9${$s(i)}).`}function $s(n){let e=n<0;n=Math.round(Math.abs(n));let t=String(n);if(t.length<=3)return(e?"-":"")+t;let i=t.slice(-3),s=t.slice(0,-3);return s=s.replace(/\B(?=(\d{2})+(?!\d))/g,","),(e?"-":"")+s+","+i}var Xs={ffb:{name:"Harvest oil palm FFB",perWorker:70},mos_harvest:{name:"Harvest mosambi",perWorker:8},weed_mos:{name:"Weed mosambi basins",perWorker:35},weed_palm:{name:"Weed oil palm circles",perWorker:30},fert_mos:{name:"Fertilize mosambi (urea+MOP)",perWorker:60},fert_palm:{name:"Fertilize oil palm (urea+MOP)",perWorker:50},spray_mos:{name:"Spray mosambi (insecticide)",perWorker:60}};function yf(n,e,t){B.contracts.push({job:n,workers:e,days:t,done:0}),yt(`Hired ${e} workers for ${t} day(s): ${Xs[n].name}. They come at 8 AM.`,0)}function r1(){if(!B.contracts.length)return;let n=[];for(let e of B.contracts){let t=e.workers*un.wage;ji(-t,e.job.includes("mos")?"Mosambi":"Oil palm",`Wages: ${e.workers} \xD7 ${Xs[e.job].name}`);let i=e.workers*Xs[e.job].perWorker,s=0,r=0,a="";if(e.job==="ffb"){for(let o of B.palms){if(i<=0)break;if(o.ripe.length){let c=qh(o);r+=c.kg,s++,i--}}a=`${s} palms harvested, ${r.toFixed(0)} kg FFB to the store`}else if(e.job==="mos_harvest"){for(let o of B.mos){if(i<=0)break;if(Ys(o)){let c=Wh(o);r+=c.kg,s++,i--}}a=`${s} trees picked, ${r.toFixed(0)} kg fruit graded`}else if(e.job==="weed_mos"||e.job==="weed_palm"){let o=(e.job==="weed_mos"?B.mos:B.palms).slice().sort((c,l)=>l.weeds-c.weeds);for(let c of o){if(i<=0||c.weeds<5)break;c.weeds=0,s++,i--}a=`${s} basins weeded`}else if(e.job==="fert_mos"||e.job==="fert_palm"){let o=e.job==="fert_palm",c=(o?B.palms:B.mos).slice().sort((l,h)=>l.n+l.k-h.n-h.k);for(let l of c){if(i<=0)break;let h=$o("urea",o,l.age),u=$o("mop",o,l.age);if(ft("urea")<h.kg||ft("mop")<u.kg){a="ran out of urea/MOP \u2013 ";break}Un("urea",h.kg),Un("mop",u.kg),Ih(l,h),Ih(l,u),s++,i--}a+=`${s} trees fertilized`}else if(e.job==="spray_mos"){let o=B.mos.slice().sort((c,l)=>l.psylla-c.psylla);for(let c of o){if(i<=0)break;if(!Un("insecticide",.015)){a="ran out of insecticide \u2013 ";break}c.psylla*=.1,c.prot=Ve()+25,s++,i--}a+=`${s} trees sprayed`}yt(`Workers (${Xs[e.job].name}): ${a}. Wages \u20B9${$s(t)}.`,0),e.days--,e.done++,e.days>0&&n.push(e)}B.contracts=n}function a1(){let n=dn();if(B.drought>0&&B.drought--,(n===2||n===3)&&ve.chance(.004)&&(B.drought=30,yt("Weather office: a dry spell is expected for the next month. Borewell yields will fall.",2)),ve.chance(.02)&&(B.powerCut=ve.int(3,9),yt(`Transformer trip \u2013 no power for about ${B.powerCut} hours. Pumps cannot run.`,2)),!B.pumps.palm.broken&&ve.chance(.002)&&(B.pumps.palm.broken=!0,yt("The oil palm borewell pump has failed. Repair it at the pump house (\u20B96,500).",3)),ve.chance(.003)){let t=ve.chance(.5)?"mosambi_a":"tomato";B.pmul[t]=(B.pmul[t]||1)*1.3,yt(`Market news: ${On[t].name} prices jump after short arrivals.`,1)}let e=Qi(Ve());if(e.d===15&&(e.m===5||e.m===11)&&(ji(78e3,"General",`Rythu Bharosa ${e.m===5?"Vanakalam":"Yasangi"} support (13 acres)`),yt(`Rythu Bharosa: \u20B9${$s(78e3)} investment support credited by the Telangana government.`,1)),o1(),c1(),e.d===1){let t=B.loan*un.loanRate/12;if(B.loan>0&&(B.loan+=t,yt(`Bank: \u20B9${$s(t)} interest added to your KCC loan.`,0)),e.m===0||e.m===6){let i=un.leaseRentPerAcre*6/2;ji(-i,"Leased land","Half-yearly lease rent (6 acres)"),yt(`Paid \u20B9${$s(i)} half-yearly rent for the leased land.`,1)}}}function o1(){let n={milk:.5,mosambi_a:.992,mosambi_b:.992,mosambi_c:.99,tomato:.96,ffb_low:.97},e=0;for(let t of[B.inv,B.cargo]){for(let[i,s]of Object.entries(n))t[i]&&(t[i]*=s);if(t.ffb>1){let i=t.ffb*.35;t.ffb-=i,t.ffb_low=(t.ffb_low||0)+i,e+=i}}e>20&&yt(`${e.toFixed(0)} kg of stored FFB went over-ripe overnight. Oil palm bunches must reach the collection centre within a day.`,2)}var l1=["N1","N2"];function c1(){if(B.jobs=B.jobs.filter(n=>Ve()>n.due?(yt(`Job expired: ${n.title}. ${n.taken?"The farmer is disappointed.":""}`,n.taken?2:0),!1):!0),B.jobs.length<2&&ve.chance(.25)){let n=B.plots.filter(r=>r.owner==="nbr"&&!B.jobs.some(a=>a.plot===r.id));if(!n.length)return;let e=n[ve.int(0,n.length)],t=ve.chance(.45),i=["Ramulu","Yadaiah","Lakshmi","Venkatesh","Saroja","Mallesh"][ve.int(0,6)];uf(e),t?(Object.assign(e,{stage:"Ready",crop:"paddy",growth:1,yp:1,ready:0,weeds:15}),e.soil.fill(1),e.sown.fill(!0)):Object.assign(e,{stage:"Fallow",crop:"",growth:0,weeds:55});let s=Math.round((t?3800:2600)*ve.range(.9,1.25)/50)*50;B.jobs.push({id:`J${B.stats.days}`,plot:e.id,type:t?"harvest":"plough",who:i,reward:s,due:Ve()+ve.int(3,7),taken:!1,title:`${t?"Harvest paddy":"Plough"} ${i}'s field ${e.id}`}),yt(`Panchayat board: new job \u2013 ${B.jobs[B.jobs.length-1].title} for \u20B9${$s(s)}.`,0)}}function eu(){for(let n of B.jobs.slice()){if(!n.taken)continue;let e=B.plots.find(i=>i.id===n.plot);if(n.type==="plough"?bs(e)>=.9:e.stage==="Harvested")return ji(n.reward,"General",`Contract job: ${n.title}`),yt(`${n.who} paid you \u20B9${$s(n.reward)} for "${n.title}". Thank you!`,1),B.jobs=B.jobs.filter(i=>i!==n),B.stats.jobs=(B.stats.jobs||0)+1,n.type==="plough"&&(Object.assign(e,{stage:"Growing",crop:"maize",growth:.02,yp:1}),e.sown.fill(!0)),n}return null}function _f(n){B.loan+=n,ji(n,"General","KCC loan drawn")}function vf(n){return n=Math.min(n,B.loan,B.cash),n<=0?0:(B.loan-=n,B.cash-=n,B.ledger.unshift({d:Ve(),a:-Math.round(n),e:"General",desc:"Loan repayment"}),Ir.money(-n),n)}function Wn(n){for(;n>0;){let e=60-B.min%60,t=Math.min(n,e);B.min+=t,n-=t,B.min%60===0&&h1()}}function h1(){let n=Math.floor(B.min%1440/60);n===0&&u1(),B.powerCut>0?(B.powerCut--,B.power=B.powerCut===0,B.power&&yt("Power is back.",0)):B.power=!0;let e=Uh(),t=Oh(n);i1(),VM(n,e,t),JM(n,e,t),t1(n,e,t),n===17&&r1(),B.player.food=Math.max(0,B.player.food-2.2),B.player.food<1&&(B.player.energy=Math.max(0,B.player.energy-3))}function u1(){for(let n of["palm","mos"])B.pumps[n].today=0;B.weather=nf(Ve()),B.weather.storm?yt("Thunderstorm with strong winds today. Expect fruit drop and frond damage.",2):B.weather.heatwave?yt(`Heatwave: ${B.weather.tMax.toFixed(0)}\xB0C. Irrigate trees well.`,2):B.weather.rain>30&&yt(`Heavy rain expected (${B.weather.rain.toFixed(0)} mm). Close valves to avoid waterlogging.`,1),WM(),jM(),n1(),z0(),a1(),B.stats.days++}function Vo(n,e,t,i,s){return{id:n,name:e,owner:s,x:t,z:i,acres:1,stage:"Fallow",soil:new Array(64).fill(0),sown:new Array(64).fill(!1),cut:new Array(64).fill(!1),crop:"",sown_d:-1,growth:0,health:100,moisture:.35,n:45,weeds:40,pest:0,yp:1,ready:0,gate:!1}}function bf(n){if(n.v>=2)return n;for(let e of n.plots){let t=e.sown;e.soil||(e.soil=(e.tilled||new Array(64).fill(!1)).map(i=>i?2:0),e.sown=new Array(64).fill(e.stage==="Growing"||e.stage==="Ready"),e.cut=new Array(64).fill(!1),e.sown[0]&&e.soil.fill(Math.max(1,e.soil[0])),delete e.tilled),e.owner=e.owner||"me",e.sown_d=typeof t=="number"?t:e.sown_d}return n.plots.some(e=>e.id==="N1")||n.plots.push(Vo("N1","Neighbour field N1",-215,-48,"nbr"),Vo("N2","Neighbour field N2",-149.4,-48,"nbr")),Object.assign(n,{cargo:n.cargo||{},jobs:n.jobs||[],rentals:n.rentals||{},upgrades:n.upgrades||{}}),n.tools=n.tools||{hands:1,hoe:1,sickle:1,can:1,pole:1,bag:1,seedbag:1},n.carry=n.carry||{water:0,fert:{id:null,kg:0},seed:{crop:null,kg:0},spray:{chem:null,L:0}},n.custom=n.custom||{shirt:n.player.outfit||0,lower:0,towel:1,tractor:0,walls:0,sign:n.name},n.tractor.hopper=n.tractor.hopper||{crop:null,kg:0},n.tractor.boom=n.tractor.boom||{chem:null,L:0},n.v=2,n}function Mf(n,e=Date.now()&2147483647){B={v:2,name:n,min:P0(2026,0,5)*1440+360,rng:{s:R0(e)},cash:25e4,loan:3e5,inv:{urea:90,dap:50,mop:50,micro:5,insecticide:2,fungicide:1,diesel:40,groceries:14},prices:{},pmul:{},journal:[],ledger:[],monthly:{},byEnt:{},contracts:[],machines:{},drought:0,power:!0,powerCut:0,pumps:{palm:{on:!1,auto:!0,t0:6,t1:12,valves:[!0,!0],today:0,hours:0,dead:0,broken:!1},mos:{on:!1,auto:!0,t0:6,t1:8,valves:[!0],today:0,hours:0,dead:0,broken:!1}},player:{x:6,z:4,ry:Math.PI,energy:100,food:80,outfit:0},cargo:{},jobs:[],rentals:{},upgrades:{},tools:{hands:1,hoe:1,sickle:1,can:1,pole:1,bag:1,seedbag:1},carry:{water:0,fert:{id:null,kg:0},seed:{crop:null,kg:0},spray:{chem:null,L:0}},custom:{shirt:0,lower:0,towel:1,tractor:0,walls:0,sign:n},tractor:{x:21,z:-5,ry:0,fuel:30,hitch:null,lowered:!1,hopper:{crop:null,kg:0},boom:{chem:null,L:0}},stats:{mosKg:0,ffbKg:0,cropKg:0,revenue:0,days:0},mos:[],palms:[],plots:[]},B.weather=nf(Ve());let t=4*365;for(let i=0;i<15;i++)for(let s=0;s<20;s++){let r=t+ve.int(-40,40),a=bn(ve.gauss(82,7),55,98),o={id:`MOS-${String.fromCharCode(65+i)}${String(s+1).padStart(2,"0")}`,x:48+s*6+ve.range(-.25,.25),z:-42+i*6+ve.range(-.25,.25),age:r,health:a,moisture:ve.range(.45,.7),n:ve.range(40,60),p:ve.range(40,60),k:ve.range(40,60),mi:ve.range(35,55),weeds:ve.range(10,35),stage:Aa,sd:0,dsf:ve.int(185,222),rest:0,fi:ve.range(.6,.95),q:ve.range(.75,.95),fruits:0,fw:0,bahar:"Mrig 2025",psylla:ve.chance(.08)?ve.range(3,12):0,canker:0,gum:0,wet:0,dry:0,prot:0,wToday:0,yearKg:0};o.fruits=Math.floor(Gh(r)*o.fi*ve.range(.55,.8)*a/100),o.fw=qo(o.dsf)*ve.range(.85,1),o.dsf>=Xo?(o.stage=Ws,o.sd=o.dsf-Xo):o.sd=o.dsf-N0-F0,B.mos.push(o)}for(let i=0;i<23;i++)for(let s=0;s<25;s++){if(i===0&&s>=20)continue;let r={id:`OP-${String(i+1).padStart(2,"0")}-${String(s+1).padStart(2,"0")}`,x:-10+s*9+(i%2?4.5:0),z:60+i*7.8,zone:s<12?0:1,age:3*365+ve.int(-30,30),health:bn(ve.gauss(84,6),60,98),moisture:ve.range(.5,.8),n:ve.range(40,60),p:ve.range(40,60),k:ve.range(40,60),mi:ve.range(35,55),weeds:ve.range(10,40),bunches:[],ripe:[],toInf:ve.int(1,14),s90:0,nbw:0,beetle:0,budRot:0,dry:0,prot:0,lost:0,wToday:0,yearKg:0};r.nbw=of(r.age);let a=ve.int(3,7);for(let o=0;o<a;o++)r.bunches.push(ve.int(5,148));ve.chance(.25)&&r.ripe.push(ve.int(0,5)),B.palms.push(r)}for(let i=0;i<6;i++){let s=i%3,r=Math.floor(i/3);B.plots.push(Vo(`L${i+1}`,`Leased plot L${i+1}`,-215+s*(kt+2),-200+r*(kt+2),"me"))}return B.plots.push(Vo("N1","Neighbour field N1",-215,-48,"nbr"),Vo("N2","Neighbour field N2",-149.4,-48,"nbr")),B.plots[6].stage="Growing",B.plots[6].crop="maize",B.plots[6].growth=.3,B.plots[6].soil.fill(1),B.plots[6].sown.fill(!0),z0(),yt(`Welcome to ${n}! 10 acres oil palm, 3 acres mosambi and 6 acres leased canal land. KCC loan \u20B93,00,000.`,1),yt("Tip: the mosambi trees carry Mrig-bahar fruit that will mature this month. Harvest it and sell at the village fruit centre.",0),B}function Js(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Et;c.morphTargetsRelative=o;let l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=H0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let g=H0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function H0(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new _n(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let b=h.getComponent(d,g);o.setComponent(d+u,g,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var V0={},Ca=n=>V0[n]||(V0[n]=new Rt({color:n}));function Ks(n,e,t,i,s,r,a,o){let c=new ce(new ln(n,e,t),typeof i=="number"?Ca(i):i);return c.position.set(s,r,a),c.castShadow=!0,o.add(c),c}function js(n,e,t,i,s,r=8){let a=new ce(new Tt(n,e,t,r),Ca(i));return a.castShadow=!0,s.add(a),a}var nl=[16119285,2001125,4431943,16635957,9315498,15022389,16748288,35195],Pa=[["Dhoti",16447210],["Lungi (check)",3043248],["Trousers",4078134],["Lungi (green)",3836490]],tl=[["None",0],["White towel",16777215],["Red towel",12986408],["Green turban",3046706],["Saffron turban",16748288]],d1=[10251077,9067066,11566422,7227952];function Fr(n={}){var v,A,T;let e=new qe,t=new qe;e.add(t);let i=Ca((v=n.skin)!=null?v:d1[0]),s=new Rt({color:(A=n.shirt)!=null?A:nl[0]}),r=new Rt({color:(T=n.lower)!=null?T:Pa[0][1]}),a=Ks(.5,.62,.3,s,0,1.25,0,t),o=new ce(new Wt(.16,12,10),i);o.position.y=1.73,o.castShadow=!0,t.add(o);let c=new ce(new Wt(.165,12,8,0,Math.PI*2,0,Math.PI/2),Ca(1118481));c.position.y=1.75,t.add(c);let l=Ks(.12,.025,.02,1710618,0,1.68,.155,t);l.visible=!n.sari;let h=new Rt({color:n.towel||16777215}),u=new ce(new Ci(.15,.06,6,14),h);u.rotation.x=Math.PI/2,u.position.y=1.82,t.add(u);let d=Ks(.16,.05,.34,h,-.18,1.57,0,t),f=(y,E,N,I,F)=>{let O=new qe;return Ks(y,E,y,N,0,-E/2,0,O),O.position.set(I,F,0),t.add(O),O},g=[f(.17,.88,r,-.12,.92),f(.17,.88,r,.12,.92)],b=Ks(.52,.75,.34,r,0,.6,0,t),p=f(.12,.6,i,-.33,1.53),m=f(.12,.6,i,.33,1.53);if(n.sari){a.material=r,d.visible=!0,d.material=r;let y=new ce(new Wt(.08,8,6),Ca(1118481));y.position.set(0,1.72,-.16),t.add(y)}let x=new qe;x.position.set(0,-.58,.05),m.add(x);let S=new qe;return S.position.set(0,1.25,-.2),t.add(S),e.userData={body:t,legs:g,arms:[p,m],hand:x,back:S,shirtM:s,lowerM:r,towelM:h,turban:u,shoulder:d,skirt:b,tool:null,phase:Math.random()*6},nu(e,n),e}function nu(n,e){let t=n.userData;e.shirt!=null&&t.shirtM.color.set(e.shirt),e.lower!=null&&t.lowerM.color.set(e.lower);let i=e.towelIdx;i!=null?(t.turban.visible=i>=3,t.shoulder.visible=i===1||i===2,tl[i][1]&&t.towelM.color.set(tl[i][1])):e.towel!=null&&(t.turban.visible=!!e.towel&&!e.sari,e.towel&&t.towelM.color.set(e.towel),t.shoulder.visible=!!e.sari),e.lowerIdx!=null&&(t.skirt.visible=e.lowerIdx!==2,t.skirt.scale.y=e.lowerIdx===0?1:.85,t.skirt.position.y=e.lowerIdx===0?.6:.68)}function f1(n){let e=new qe;if(n==="hoe"){let t=js(.025,.025,1.2,9268811,e);t.position.y=-.1,Ks(.24,.03,.2,5593952,0,-.68,.08,e)}else if(n==="sickle"){js(.025,.025,.22,7162931,e).position.y=-.05;let t=new ce(new Ci(.13,.015,4,12,Math.PI*1.2),Ca(11581632));t.position.set(0,-.25,.1),t.rotation.y=Math.PI/2,e.add(t)}else if(n==="can"){js(.13,.15,.3,3046810,e,10).position.set(0,-.15,.05);let i=js(.015,.02,.35,3046810,e,6);i.position.set(0,-.08,.28),i.rotation.x=Math.PI/3}else if(n==="pole"){let t=js(.025,.03,4.2,13218698,e,6);t.position.y=1.6;let i=Ks(.03,.28,.14,11581632,0,3.72,.06,e);i.rotation.x=.6}else if(n==="bag"||n==="seedbag"){let t=Ks(.3,.38,.18,n==="bag"?15790312:13214570,0,-.2,.1,e)}else if(n==="sprayer"){let t=js(.012,.012,.8,3355443,e,5);t.rotation.x=Math.PI/2.4,t.position.set(0,-.1,.35)}else n==="basket"&&js(.22,.15,.2,11569232,e,10).position.set(0,-.2,.15);return e}function Di(n,e){let t=n.userData;if(t.toolId!==e&&(t.toolId=e,t.hand.clear(),t.back.clear(),!(!e||e==="hands")&&(t.hand.add(f1(e)),e==="sprayer"))){let i=js(.17,.17,.5,13840175,t.back,10);i.position.y=.05}}function Ms(n,e,t,i=1){let s=n.userData,[r,a]=s.legs,[o,c]=s.arms;if(s.body.rotation.set(0,0,0),s.body.position.y=0,e==="walk"||e==="run"){let u=(e==="run"?11:7)*i,d=Math.sin(t*u+s.phase)*(e==="run"?.8:.55);r.rotation.x=d,a.rotation.x=-d,o.rotation.x=-d*.8,c.rotation.x=s.toolId&&s.toolId!=="hands"?-.3:d*.8,s.body.position.y=Math.abs(Math.sin(t*u+s.phase))*.05;return}for(let u of[r,a,o,c])u.rotation.x*=.8,u.rotation.z*=.8;if(e==="idle"){c.rotation.x=s.toolId&&s.toolId!=="hands"?-.3:0;return}let l=Math.sin(t*6+s.phase),h=Math.cos(t*6+s.phase);switch(e){case"hoe":s.body.rotation.x=.35+l*.12,c.rotation.x=o.rotation.x=-1.6+l*1.2,r.rotation.x=.3,a.rotation.x=-.2;break;case"sickle":s.body.rotation.x=.85,r.rotation.x=.9,a.rotation.x=.9,s.body.position.y=-.3,c.rotation.x=-1.2,c.rotation.z=l*.8,o.rotation.x=-1.1;break;case"can":c.rotation.x=-.9,c.rotation.z=-.3+l*.1,s.body.rotation.x=.2;break;case"pole":c.rotation.x=-2.8+l*.15,o.rotation.x=-2.6+l*.15,s.body.rotation.x=-.15+h*.05;break;case"bag":case"seedbag":c.rotation.x=-.6+l*.6,c.rotation.z=-.4+h*.5,o.rotation.x=-.4;break;case"sprayer":c.rotation.x=-.9,c.rotation.z=l*.6,o.rotation.x=-.5+l*.3;break;case"pick":c.rotation.x=-2.2+l*.4,o.rotation.x=-2+h*.4;break;default:c.rotation.x=-1.2+l*.4,o.rotation.x=-1.2-l*.4,s.body.rotation.x=.4;break}}var _={anchors:{},roofs:[]},W0={},se=(n,e)=>e?new Rt({color:n,...e}):W0[n]||(W0[n]=new Rt({color:n})),_i=1;function pt(n,e=_.scene,t=!0,i=!0){return _i&&t&&(n.castShadow=!0),_i&&i&&(n.receiveShadow=!0),e.add(n),n}var $=(n,e,t,i,s,r,a,o)=>{let c=new ce(new ln(n,e,t),typeof i=="number"?se(i):i);return c.position.set(s,r,a),pt(c,o)};function Ct(n,e,t,i,s,r,a,o=10,c){let l=new ce(new Tt(n,e,t,o),typeof i=="number"?se(i):i);return l.position.set(s,r,a),pt(l,c)}function $n(n,e,t,i,s,r=.02,a){let o=new ce(new mi(n,e),typeof t=="number"?se(t):t);return o.rotation.x=-Math.PI/2,o.position.set(i,r,s),pt(o,a,!1,!0)}function rl(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var at=rl(1234);function en(n,e,t,i=1,s=!1){let r=document.createElement("canvas");r.width=n,r.height=e;let a=r.getContext("2d");t(a,n,e);let o=new _r(r);return o.colorSpace=yn,o.wrapS=o.wrapT=ra,o.repeat.set(i,i),o.anisotropy=4,s&&(o.premultiplyAlpha=!1),o}function Ss(n,e,t,i,s,r,a){n.fillStyle=i,n.fillRect(0,0,e,t);for(let o=0;o<r;o++){n.fillStyle=s[Math.floor(Math.random()*s.length)];let c=Math.random()*a+.5;n.globalAlpha=.25+Math.random()*.5,n.beginPath(),n.ellipse(Math.random()*e,Math.random()*t,c,c*(.4+Math.random()),Math.random()*3,0,7),n.fill()}n.globalAlpha=1}var Fe={};function p1(){Fe.ground=en(512,512,(t,i,s)=>{Ss(t,i,s,"#9b8a56",["#8a7a45","#a89660","#7d7a40","#b3a070","#6f7a3a","#8b6d45"],9e3,6)},140),Fe.black=en(256,256,(t,i,s)=>Ss(t,i,s,"#4a4036",["#3a322a","#55493c","#5d5a3a","#433a30"],5e3,4),40),Fe.red=en(256,256,(t,i,s)=>Ss(t,i,s,"#9a4f30",["#8a4026","#a85b38","#b06a45","#7a3c22","#8a7a45"],5e3,4),30),Fe.road=en(256,256,(t,i,s)=>Ss(t,i,s,"#58534d",["#4a4642","#64605a","#3e3a36"],4e3,2),1),Fe.murram=en(128,128,(t,i,s)=>Ss(t,i,s,"#a8764a",["#b8875a","#94643c","#c49a6c"],1500,3),1),Fe.furrow=en(128,128,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=8)t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(0,r,i,3),t.fillStyle="rgba(255,255,255,0.15)",t.fillRect(0,r+4,i,2);for(let r=0;r<700;r++)t.fillStyle=`rgba(0,0,0,${Math.random()*.2})`,t.fillRect(Math.random()*i,Math.random()*s,2,2)},1),Fe.grassTile=en(128,128,(t,i,s)=>{Ss(t,i,s,"#ffffff",["#c8d8a0","#e8e0b0","#b0c890","#f0ecd0"],900,3)},1),Fe.tyre=en(64,128,(t,i,s)=>{t.fillStyle="#1e1e1e",t.fillRect(0,0,i,s),t.fillStyle="#3a3a3a";for(let r=0;r<16;r++)t.save(),t.translate(i/2,r*8+4),t.rotate(r%2?.5:-.5),t.fillRect(-26,-2,26,4),t.restore()}),Fe.calendar=en(128,180,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s),t.fillStyle="#c62828",t.fillRect(0,0,i,56),t.fillStyle="#ffeb3b",t.beginPath(),t.arc(i/2,28,18,0,7),t.fill(),t.fillStyle="#333";for(let r=0;r<5;r++)for(let a=0;a<7;a++)t.fillRect(8+a*16.5,70+r*21,11,11);t.fillStyle="#c62828",t.fillRect(8,70,11,95)}),Fe.floor=en(256,256,(t,i,s)=>{let a=i/4;for(let o=0;o<4;o++)for(let c=0;c<4;c++){let l=(o+c)%2;Ss(t,0,0,l?"#b5563a":"#d9c7a4",[],0,0),t.fillStyle=l?"#b5563a":"#dccbaa",t.fillRect(o*a,c*a,a,a);for(let h=0;h<120;h++)t.fillStyle=l?"rgba(90,30,20,.18)":"rgba(120,100,70,.15)",t.fillRect(o*a+Math.random()*a,c*a+Math.random()*a,2,2)}t.strokeStyle="#7d6a55",t.lineWidth=2;for(let o=0;o<=4;o++)t.beginPath(),t.moveTo(o*a,0),t.lineTo(o*a,s),t.moveTo(0,o*a),t.lineTo(i,o*a),t.stroke()},6),Fe.plaster=en(128,128,(t,i,s)=>Ss(t,i,s,"#ffffff",["#f0ece4","#e4ddd2","#faf8f2"],600,5),1),Fe.tiles=en(128,128,(t,i,s)=>{t.fillStyle="#b5482c",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=16){t.fillStyle="#8a3220",t.fillRect(0,r+13,i,3);for(let a=r/16%2?0:8;a<i;a+=16)t.fillStyle="rgba(0,0,0,.25)",t.fillRect(a,r,2,13),t.fillStyle="rgba(255,190,150,.15)",t.fillRect(a+3,r+2,9,4)}},1),Fe.water=en(128,128,(t,i,s)=>{t.fillStyle="#3c7aa0",t.fillRect(0,0,i,s);for(let r=0;r<160;r++){t.strokeStyle=`rgba(200,230,255,${.1+Math.random()*.2})`,t.beginPath();let a=Math.random()*i,o=Math.random()*s;t.moveTo(a,o),t.quadraticCurveTo(a+6,o-2,a+12,o),t.stroke()}},1),Fe.leaf=en(128,128,(t,i,s)=>Ss(t,i,s,"#ffffff",["#c6dcb0","#8fb070","#a8c890","#dfe8c8","#7a9a60"],2500,4),2),Fe.trunk=en(64,128,(t,i,s)=>{t.fillStyle="#6b5a45",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=14)for(let a=r/14%2?0:8;a<i;a+=16)t.fillStyle="#4a3c2e",t.beginPath(),t.moveTo(a,r),t.lineTo(a+8,r+12),t.lineTo(a+16,r),t.fill(),t.fillStyle="#857058",t.fillRect(a+4,r+2,8,3)},1),Fe.frond=en(128,512,(t,i,s)=>{t.clearRect(0,0,i,s),t.strokeStyle="#d8e4b0",t.lineWidth=3,t.beginPath(),t.moveTo(i/2,0),t.lineTo(i/2,s),t.stroke();for(let r=10;r<s-6;r+=7)for(let a of[-1,1]){let o=(i/2-4)*(.55+.45*Math.sin(r/s*Math.PI));t.strokeStyle=`hsl(${88+Math.random()*16},${40+Math.random()*15}%,${62+Math.random()*14}%)`,t.lineWidth=3+Math.random()*1.5,t.beginPath(),t.moveTo(i/2,r),t.quadraticCurveTo(i/2+a*o*.5,r+4,i/2+a*o,r+14+Math.random()*6),t.stroke()}},1,!0),Fe.grassBlade=en(64,64,(t,i,s)=>{t.clearRect(0,0,i,s);for(let r=0;r<16;r++){let a=8+Math.random()*48;t.strokeStyle=`hsl(${55+Math.random()*35},${30+Math.random()*20}%,${55+Math.random()*25}%)`,t.lineWidth=2,t.beginPath(),t.moveTo(a,s),t.quadraticCurveTo(a+(Math.random()-.5)*10,s*.5,a+(Math.random()-.5)*22,4+Math.random()*20),t.stroke()}},1,!0),Fe.rangoli=en(256,256,(t,i,s)=>{t.clearRect(0,0,i,s),t.strokeStyle="#fff",t.fillStyle="#fff",t.lineWidth=4;let r=7,a=i/(r+1);for(let o=1;o<=r;o++)for(let c=1;c<=r;c++)t.beginPath(),t.arc(o*a,c*a,3,0,7),t.fill();for(let o=1;o<r;o++)for(let c=1;c<r;c++)(o+c)%2&&(t.beginPath(),t.ellipse((o+.5)*a,(c+.5)*a,a*.55,a*.3,Math.PI/4*(o%2*2+1),0,7),t.stroke());t.strokeStyle="#e53935",t.beginPath(),t.arc(i/2,s/2,i*.18,0,7),t.stroke(),t.strokeStyle="#fdd835",t.beginPath(),t.arc(i/2,s/2,i*.12,0,7),t.stroke(),t.strokeStyle="#43a047",t.beginPath(),t.arc(i/2,s/2,i*.42,0,7),t.stroke()},1,!0),Fe.cloud=en(128,64,(t,i,s)=>{for(let r=0;r<18;r++){let a=20+Math.random()*88,o=22+Math.random()*22,c=10+Math.random()*16,l=t.createRadialGradient(a,o,0,a,o,c);l.addColorStop(0,"rgba(255,255,255,0.9)"),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.fillRect(0,0,i,s)}},1,!0);let n=t=>en(64,128,(i,s,r)=>{i.clearRect(0,0,s,r),t(i,s,r)},1,!0),e=(t,i,s,r,a,o=2)=>{for(let c=0;c<r;c++){let l=6+Math.random()*52;t.strokeStyle=a(),t.lineWidth=o,t.beginPath(),t.moveTo(l,s),t.quadraticCurveTo(l,s*.4,l+(Math.random()-.5)*30,Math.random()*30),t.stroke()}};Fe.paddy=n((t,i,s)=>{e(t,i,s,26,()=>`hsl(${85+Math.random()*20},55%,${55+Math.random()*20}%)`);for(let r=0;r<6;r++){t.fillStyle="#efe2a0";let a=10+Math.random()*44;t.beginPath(),t.ellipse(a,16+Math.random()*14,3,9,.4,0,7),t.fill()}}),Fe.maize=n((t,i,s)=>{for(let r=0;r<3;r++){let a=14+r*18;t.strokeStyle="#b8d890",t.lineWidth=4,t.beginPath(),t.moveTo(a,s),t.lineTo(a,8),t.stroke();for(let o=30;o<s-10;o+=18)for(let c of[-1,1])t.strokeStyle="#c8e0a0",t.lineWidth=3,t.beginPath(),t.moveTo(a,o),t.quadraticCurveTo(a+c*14,o-8,a+c*22,o+10),t.stroke();t.fillStyle="#f0e6a0",t.fillRect(a-2,2,4,10)}}),Fe.groundnut=n((t,i,s)=>{for(let r=0;r<90;r++){t.fillStyle=`hsl(${95+Math.random()*20},45%,${55+Math.random()*20}%)`;let a=4+Math.random()*56,o=60+Math.random()*66;t.beginPath(),t.ellipse(a,o,4,3,Math.random()*3,0,7),t.fill()}for(let r=0;r<6;r++)t.fillStyle="#ffd54f",t.beginPath(),t.arc(8+Math.random()*48,64+Math.random()*40,2.5,0,7),t.fill()}),Fe.cotton=n((t,i,s)=>{t.strokeStyle="#8a7050",t.lineWidth=3,t.beginPath(),t.moveTo(32,s),t.lineTo(32,20),t.stroke();for(let r=0;r<70;r++)t.fillStyle=`hsl(${100+Math.random()*20},40%,${50+Math.random()*18}%)`,t.beginPath(),t.ellipse(8+Math.random()*48,12+Math.random()*100,5,4,Math.random()*3,0,7),t.fill();for(let r=0;r<14;r++)t.fillStyle="#fafafa",t.beginPath(),t.arc(8+Math.random()*48,14+Math.random()*90,4,0,7),t.fill()}),Fe.tomato=n((t,i,s)=>{for(let r=0;r<80;r++)t.fillStyle=`hsl(${100+Math.random()*25},45%,${42+Math.random()*18}%)`,t.beginPath(),t.ellipse(6+Math.random()*52,40+Math.random()*86,5,3,Math.random()*3,0,7),t.fill();for(let r=0;r<10;r++)t.fillStyle="#e53935",t.beginPath(),t.arc(8+Math.random()*48,60+Math.random()*56,4,0,7),t.fill()})}function ns(n,e,t,i,s={}){let r=document.createElement("canvas"),a=r.getContext("2d"),o=44,c=s.te;a.font=`bold ${o}px sans-serif`;let l=a.measureText(n).width;c&&(a.font=`bold ${o*.8}px "Noto Sans Telugu", sans-serif`,l=Math.max(l,a.measureText(c).width)),r.width=Math.ceil(l)+40,r.height=c?o*2+34:o+26,a.fillStyle=s.bg||"rgba(30,22,10,0.8)",a.beginPath(),a.roundRect(0,0,r.width,r.height,14),a.fill(),a.textBaseline="middle",a.textAlign="center",a.fillStyle=s.fg||"#ffe9a8",a.font=`bold ${o}px sans-serif`,a.fillText(n,r.width/2,o/2+14),c&&(a.font=`bold ${o*.8}px "Noto Sans Telugu", sans-serif`,a.fillStyle="#ffffff",a.fillText(c,r.width/2,o*1.5+18));let h=new _r(r);h.colorSpace=yn;let u=new da(new gr({map:h,depthWrite:!1,fog:!0})),d=s.scale||1;return u.scale.set(r.width/r.height*(c?2.6:1.6)*d,(c?2.6:1.6)*d,1),u.position.set(e,t,i),_.scene.add(u),u}function ru(n,e,t,i,s=0,r=4,a="#1565c0"){let o=document.createElement("canvas");o.width=512,o.height=200;let c=o.getContext("2d");c.fillStyle=a,c.fillRect(0,0,512,200),c.strokeStyle="#fff",c.lineWidth=8,c.strokeRect(8,8,496,184),c.fillStyle="#fff",c.textAlign="center",c.textBaseline="middle",c.font="bold 58px sans-serif",c.fillText(n,256,e?70:100,480),e&&(c.font='bold 50px "Noto Sans Telugu", sans-serif',c.fillStyle="#ffeb3b",c.fillText(e,256,145,480));let l=new _r(o);l.colorSpace=yn;let h=new qe,u=new ce(new ln(r,r*.39,.08),[se(7829367),se(7829367),se(7829367),se(7829367),new Rt({map:l}),se(5592405)]);u.position.y=2.2,pt(u,h);for(let d of[-r/2+.2,r/2-.2])Ct(.06,.06,2.2,5592405,d,1.1,-.05,6,h);return h.position.set(t,0,i),h.rotation.y=s,_.scene.add(h),{grp:h,canvas:o,tex:l,board:u}}function $0(n,e){_i=e;let t=new Ah({canvas:n,antialias:e>0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio,e>1?2:e>0?1.5:1)),t.setSize(window.innerWidth,window.innerHeight,!1),t.outputColorSpace=yn,_i&&(t.shadowMap.enabled=!0,t.shadowMap.type=br),_.renderer=t;let i=_.scene=new eo;if(i.fog=new Qa(13228256,90,e>0?560:340),_.camera=new Dn(55,window.innerWidth/window.innerHeight,.25,1500),_.hemi=new bo(14675967,9071168,1.1),i.add(_.hemi),_.sun=new To(16773590,1.8),i.add(_.sun),i.add(_.sun.target),_i){_.sun.castShadow=!0;let r=_.sun.shadow;r.mapSize.set(e>1?2048:1024,e>1?2048:1024);let a=e>1?55:40;Object.assign(r.camera,{left:-a,right:a,top:a,bottom:-a,near:10,far:400}),r.bias=-8e-4,r.normalBias=.04}p1(),m1(),$n(2400,2e3,se(16777215,{map:Fe.ground}),85,-20,0),$n(245,190,se(16777215,{map:Fe.black}),97,145,.03),$n(132,100,se(16777215,{map:Fe.red}),105,-.5,.03);let s=se(16777215,{map:Fe.murram});return s.map=Fe.murram.clone(),s.map.repeat.set(8,2),s.map.needsUpdate=!0,$n(64,15,s,2,-18.5,.04),g1(),x1(),_1(),w1(),b1(),E1(),T1(),A1(),R1(e),I1(),N1(),F1(),U1(),B1(),k1(),C1(e),ns("Oil Palm \u2013 10 acres",95,6,50,{te:"\u0C06\u0C2F\u0C3F\u0C32\u0C4D \u0C2A\u0C3E\u0C2E\u0C4D \u0C24\u0C4B\u0C1F",scale:.9}),ns("Mosambi \u2013 3 acres",105,6,-50,{te:"\u0C2C\u0C24\u0C4D\u0C24\u0C3E\u0C2F\u0C3F \u0C24\u0C4B\u0C1F",scale:.9}),ns("Leased land \u2013 6 acres",-118,6,-61,{te:"\u0C15\u0C4C\u0C32\u0C41 \u0C2D\u0C42\u0C2E\u0C3F",scale:.9}),_}function m1(){let n=new Wt(1300,24,12);_.skyMat=new gi({side:En,depthWrite:!1,fog:!1,uniforms:{top:{value:new ke(5214160)},hor:{value:new ke(13624046)},sunDir:{value:new C(0,1,0)},sunCol:{value:new ke(16773840)},glow:{value:1}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float glow; varying vec3 vP;
      void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55)); if (vP.y < 0.0) c = hor * 0.92;
        float d = max(dot(normalize(vP), normalize(sunDir)), 0.0); c += sunCol * (pow(d, 900.0) * 2.0 + pow(d, 12.0) * 0.35 * glow);
        gl_FragColor = vec4(c, 1.0); }`}),_.sky=new ce(n,_.skyMat),_.sky.renderOrder=-1,_.scene.add(_.sky);let e=700,t=new Et,i=new Float32Array(e*3);for(let a=0;a<e;a++){let o=Math.random()*Math.PI*2,c=Math.random()*1.3;i[a*3]=Math.cos(o)*Math.sin(c)*1200,i[a*3+1]=Math.cos(c)*1200,i[a*3+2]=Math.sin(o)*Math.sin(c)*1200}t.setAttribute("position",new _n(i,3)),_.stars=new yr(t,new Us({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),_.scene.add(_.stars),_.clouds=[];let s=new gr({map:Fe.cloud,transparent:!0,depthWrite:!1,fog:!1,opacity:.85});for(let a=0;a<26;a++){let o=new da(s.clone()),c=120+at()*160;o.scale.set(c,c*.45,1),o.position.set(-600+at()*1300,180+at()*120,-600+at()*1200),_.scene.add(o),_.clouds.push(o)}_.birds=new qe;let r=new Yn({color:2236962,side:$t});for(let a=0;a<9;a++){let o=new ce(new Et().setFromPoints([new C(-.6,.15,0),new C(0,0,.2),new C(.6,.15,0),new C(0,0,-.1)]).setIndex([0,1,3,1,2,3]),r);o.position.set(a%3*2.2-(a>5?1:0),Math.floor(a/3)*.6,-Math.floor(a/3)*1.6),_.birds.add(o)}_.scene.add(_.birds)}function g1(){let n=se(16777215,{map:Fe.road.clone()});n.map.repeat.set(120,1),n.map.needsUpdate=!0,$n(930,7,n,135,-64,.06);for(let i=-320;i<600;i+=12)$n(4,.25,15261896,i,-64,.07);$n(930,1.2,8219216,135,-68.1,.055),$n(930,1.2,8219216,135,-59.9,.055);let e=(i,s,r,a)=>{let o=se(16777215,{map:Fe.murram.clone()});o.map.repeat.set(Math.max(1,i/6),Math.max(1,s/6)),o.map.needsUpdate=!0,$n(i,s,o,r,a,.065)};e(5,310,-32,90),e(3,60,-14,-40),e(60,3,18,-14),e(3,52,45,-38),e(130,3,110,-48),e(3,46,172,-26),e(220,3,90,54),e(3,46,0,31),e(4,80,-118,-100),e(200,3,-118,-66);for(let i=0;i<26;i++)$(.25,9,.25,10395294,-320+i*36,4.5,-69),$(1.6,.15,.15,7829367,-320+i*36,8.6,-69);let t=[];for(let i=0;i<25;i++)for(let s of[-.7,.7])t.push(new C(-320+i*36+s,8.7,-69),new C(-320+(i+1)*36+s,8.7,-69));_.scene.add(new ro(new Et().setFromPoints(t),new pa({color:2236962})))}function x1(){_.canalTex=Fe.water.clone(),_.canalTex.repeat.set(40,1),_.canalTex.needsUpdate=!0,_.canalWater=$n(240,5,se(16777215,{map:_.canalTex,transparent:!0,opacity:.9}),-118,-207,.1);let n=se(11905686);for(let t of[-1,1]){let i=$(240,.15,2.2,n,-118,.25,-207+t*3.2);i.rotation.x=t*.35}$(240,.6,1.4,10127984,-118,.3,-202.2),$(240,.6,1.4,10127984,-118,.3,-211.8),ns("Canal (warabandi)",-40,3.5,-207,{te:"\u0C15\u0C3E\u0C32\u0C41\u0C35",scale:.7});let e=[];for(let t=-236;t<0;t+=14+at()*10)e.push([t,-214-at()*4]);for(let t=-60;t<30;t+=18)e.push([-236+at()*3,t]);for(let t=0;t<12;t++)e.push([-300+at()*60,-200+at()*180]);y1(e)}function y1(n){let e=new Tt(.22,.32,1,7);e.translate(0,.5,0);let t=[];for(let c=0;c<16;c++){let l=new Os(1.3,9,0,Math.PI*.9);l.rotateX(-.9+c%3*.4),l.translate(0,0,.9),l.rotateY(c/16*Math.PI*2),t.push(l)}let i=Js(t),s=new Yt(e,se(5128502),n.length),r=new Yt(i,se(5929530,{side:$t}),n.length),a=new rt,o=new Nn;n.forEach(([c,l],h)=>{let u=11+at()*6;a.compose(new C(c,0,l),o,new C(1,u,1)),s.setMatrixAt(h,a),a.compose(new C(c,u,l),o.setFromEuler(new ii(0,at()*6,0)),new C(1.2,1.2,1.2)),r.setMatrixAt(h,a)}),pt(s),pt(r,_.scene,!0,!1),s.computeBoundingSphere(),r.computeBoundingSphere()}var su=[15985366,16774084,14281970,16177360,14938326];function au(n,e,t,i,s,r,a={},o){_.roofs.push({x0:n,z0:e,x1:t,z1:i,y:s});let c=.3,l=(h,u,d,f,g=[])=>{let b=[h];for(let p of g.slice().sort((m,x)=>m-x))b.push(p-1.2,p+1.2);b.push(u);for(let p=0;p<b.length;p+=2){let m=b[p],x=b[p+1],S=x-m;if(S<=.05)continue;let v=(m+x)/2;f?$(S,s,c,r,v,s/2,d):$(c,s,S,r,d,s/2,v),o&&(f?$(S+.02,.6,c+.04,o,v,.3,d):$(c+.04,.6,S+.02,o,d,.3,v))}for(let p of g)f?$(2.4,.6,c,r,p,s-.3,d):$(c,.6,2.4,r,d,s-.3,p),f&&($(.15,s-.6,c+.08,3046706,p-1.2,(s-.6)/2,d),$(.15,s-.6,c+.08,3046706,p+1.2,(s-.6)/2,d))};l(n,t,e,!0,a.s),l(n,t,i,!0,a.n),l(e,i,n,!1,a.w),l(e,i,t,!1,a.e)}function il(n,e,t,i,s,r,a=0){let o=new qe,c=new Rt({map:Fe.tiles.clone()});c.map.repeat.set(n/2,e/2),c.map.needsUpdate=!0;let l=Math.hypot(e/2,t);for(let u of[-1,1]){let d=new ce(new ln(n,.12,l+.3),c);d.position.set(0,t/2,u*e/4),d.rotation.x=u*Math.atan2(t,e/2),pt(d,o)}let h=new ga([new ye(-e/2,0),new ye(e/2,0),new ye(0,t)]);for(let u of[-1,1]){let d=new ce(new _o(h),se(14273456,{side:$t}));d.rotation.y=Math.PI/2,d.position.x=u*n/2,o.add(d)}return o.position.set(i,s,r),o.rotation.y=a,_.scene.add(o),o}function _1(){var r;_.wallMat=new Rt({color:su[0],map:Fe.plaster});let n=se(10504746),e=se(13219738);$n(24,16,se(16777215,{map:Fe.floor}),0,0,.31),$(24.8,.3,16.8,12101776,0,.15,0),au(-12,-8,12,8,3.2,_.wallMat,{s:[0,-6],n:[0],w:[],e:[2]},n),$(.25,3.2,8,_.wallMat,-3,1.6,4),$(.25,3.2,6,_.wallMat,5,1.6,-5);for(let a of[-9,6,9]){$(1.4,1.1,.34,1784362,a,1.8,-8);for(let o=-2;o<=2;o++)$(.04,1.1,.36,3046706,a+o*.28,1.8,-8)}_.roof=new qe,_.scene.add(_.roof),$(25,.35,17,14274749,0,3.35,0,_.roof),$(25.4,.9,.2,14274749,0,3.9,8.6,_.roof),$(25.4,.9,.2,14274749,0,3.9,-8.6,_.roof),$(.2,.9,17,14274749,12.6,3.9,0,_.roof),$(.2,.9,17,14274749,-12.6,3.9,0,_.roof),Ct(.8,.8,1.4,2236962,8,4.3,5,12,_.roof),il(26,4,1.1,0,2.9,-10,0);for(let a of[-12,-6,0,6,12])Ct(.13,.15,2.9,7162931,a,1.45,-11.8,8),$(.4,.2,.4,7162931,a,2.85,-11.8);$(26,.3,4,11050120,0,.15,-10);let t=new qe;$(1.9,.08,.9,14270602,0,.5,0,t);for(let[a,o]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])$(.08,.5,.08,7162931,a,.25,o,t);t.position.set(-8,.3,-10.5),_.scene.add(t);for(let[a,o]of[[9,.45],[9.8,.35],[10.5,.4]]){let c=new ce(new Wt(o,12,8),se(10506797));c.scale.y=.85,c.position.set(a,.3+o*.8,-11),pt(c)}let i=$n(5,5,new Yn({map:Fe.rangoli,transparent:!0,depthWrite:!1}),0,-15.8,.07);i.receiveShadow=!1,v1(),Object.assign(_.anchors,{bed:{x:-9.5,z:5.5,name:"Bed",te:"\u0C2E\u0C02\u0C1A\u0C02"},stove:{x:9.5,z:6.5,name:"Kitchen",te:"\u0C35\u0C02\u0C1F\u0C17\u0C26\u0C3F"},wardrobe:{x:-9.5,z:1.9,name:"Wardrobe \u2013 clothes",te:"\u0C2C\u0C40\u0C30\u0C41\u0C35\u0C3E"},computer:{x:9.5,z:-2.8,name:"Farm office computer"},tap_house:{x:-10.5,z:-13,name:"Water tap (house)"}}),$(.3,1,.3,10395294,-10.5,.5,-13.5),$(.6,.1,.6,7829367,-10.5,.05,-13),$(1.2,1,1.2,14262374,0,.5,-19);let s=new ce(new Ri(.6),se(3112242));s.position.set(0,1.4,-19),pt(s),_.farmSign=ru(((r=B.custom)==null?void 0:r.sign)||B.name,"\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C15\u0C4D\u0C37\u0C47\u0C24\u0C4D\u0C30\u0C02",-26,-58,0,5,"#2e7d32")}function v1(){let n=new qe;_.scene.add(n),_.interior=n;let e=(x,S,v,A,T,y,E)=>$(x,S,v,A,T,y,E,n),t=(x,S,v,A,T,y,E,N=10)=>Ct(x,S,v,A,T,y,E,N,n),i=x=>new Yn({color:x}),s=.31;e(5.5,2.9,.2,_.wallMat,-9.25,s+1.45,0),e(1.5,2.9,.2,_.wallMat,-3.75,s+1.45,0),e(1,.5,.2,_.wallMat,-5,s+2.65,0);let r=e(1,2.3,.04,se(16777215,{map:Fe.rangoli,color:9315498}),-5,s+1.25,.05);r.scale.x=.9;for(let[x,S,v,A]of[[23.6,.05,0,-7.82],[23.6,.05,0,7.82],[.05,15.6,-11.82,0],[.05,15.6,11.82,0]])e(x,.9,S,10467237,v,s+.45,A);_.tubes=[];for(let[x,S,v]of[[1,7.75,0],[-8,7.75,0],[9,7.75,0],[8.5,-7.75,0],[-11.75,-4,1]]){let A=e(1.2,.07,.07,i(16776166),x,s+2.5,S);v&&(A.rotation.y=Math.PI/2),_.tubes.push(A)}_.houseLight=new wo(16769712,0,18,1.2),_.houseLight.position.set(1,2.7,1),_.scene.add(_.houseLight),_.fans=[];for(let[x,S]of[[1,-3.5],[1.5,4],[-7.5,4],[8.5,4.5],[8.5,-5]]){let v=new qe,A=new ce(new Tt(.02,.02,.35,6),se(7951688));A.position.y=.18,v.add(A);let T=new ce(new Tt(.12,.1,.1,10),se(9268835));v.add(T);for(let y=0;y<3;y++){let E=new ce(new ln(.55,.015,.11),se(10586239));E.position.x=.38;let N=new qe;N.rotation.y=y*Math.PI*2/3,N.add(E),v.add(N)}v.position.set(x,s+2.55,S),n.add(v),_.fans.push(v)}$n(3.2,2.2,se(16777215,{map:Fe.rangoli,color:12986408}),1.2,-4.8,s+.01,n);let a=new qe;$(.9,.45,2.6,7158570,0,.32,0,a),$(.25,.6,2.6,7158570,-.35,.75,0,a);for(let x of[-1.3,1.3])$(.9,.35,.2,5910304,0,.62,x,a);for(let x of[-.85,0,.85])$(.7,.14,.8,13935475,.05,.6,x,a);a.position.set(-1.6,s,-4.8),n.add(a),e(.9,.42,1.4,8079914,1.1,s+.21,-4.8),t(.1,.07,.12,11581632,1.1,s+.48,-4.6),t(.05,.05,.14,15094016,1.2,s+.49,-5.1,6);for(let[x,S]of[[2.2,-6.6],[2.2,-3]]){let v=new qe;$(.5,.05,.5,2001125,0,.45,0,v),$(.05,.5,.5,2001125,-.24,.72,0,v);for(let[A,T]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])$(.04,.45,.04,1402304,A,.22,T,v);v.position.set(x,s,S),v.rotation.y=Math.PI,n.add(v)}e(.5,.6,2.2,6111287,4.6,s+.3,-4.8),e(.08,.75,1.3,1118481,4.75,s+1.15,-4.8),_.tvScreen=e(.02,.66,1.2,i(1714746),4.7,s+1.15,-4.8),e(.2,.15,.2,2236962,4.6,s+.68,-4.1);let o=new qe;$(.6,.9,1.4,7162931,0,.45,0,o),$(.5,1.1,1.2,9268811,-.05,1.45,0,o),$(.1,1,1,16769154,-.05,1.45,0,o);let c=new ce(new pi(.55,.6,4),se(13934615));c.position.set(-.05,2.3,0),c.rotation.y=Math.PI/4,o.add(c);for(let[x,S]of[[-.3,16740419],[0,2001125],[.3,11225020]])$(.04,.4,.25,S,.25,1.5,x,o);let l=new ce(new Tt(.06,.1,.25,8),se(13934615));l.position.set(.15,1.04,-.45),o.add(l),_.deepam=new ce(new Wt(.04,6,6),i(16757504)),_.deepam.scale.y=1.8,_.deepam.position.set(.15,1.22,-.45),_.deepam.visible=!1,o.add(_.deepam);for(let x=0;x<9;x++){let S=new ce(new Wt(.05,6,5),se(x%2?16752640:16771899));S.position.set(.28,2-Math.abs(x-4)*.06,-.48+x*.12),o.add(S)}let h=new ce(new pi(.06,.1,8),se(13934615));h.position.set(.2,1,.45),o.add(h),o.position.set(-2.6,s,6.5),n.add(o),_.swing=new qe;let u=new ce(new ln(1.8,.08,.8),se(9263659));u.position.y=-2,_.swing.add(u);for(let x of[-.8,.8])for(let S of[-.3,.3]){let v=new ce(new Tt(.012,.012,2,4),se(10395294));v.position.set(x,-1,S),_.swing.add(v)}_.swing.position.set(2.2,s+2.85,4.2),n.add(_.swing),e(.6,.85,.03,se(16777215,{map:Fe.calendar}),3.5,s+1.8,7.8);for(let[x,S]of[[-.8,7162931],[.8,7162931]])e(.7,.55,.04,S,x,s+2,-7.8),e(.6,.45,.05,13154458,x,s+2,-7.79);t(.22,.22,.04,16777215,-1.5,s+2.3,7.8,16).rotation.x=Math.PI/2;let d=new qe;for(let[x,S]of[[-1.1,-1.5],[1.1,-1.5],[-1.1,1.5],[1.1,1.5]])$(.06,2.1,.06,7162931,x,1.05,S,d);let f=new ce(new ln(2.2,1.2,3),new Rt({color:16777215,transparent:!0,opacity:.18,depthWrite:!1,side:$t}));f.position.y=1.55,d.add(f);let g=new qe;$(2.2,.5,3,8079914,0,.3,0,g),$(2.1,.2,2.9,15196914,0,.65,0,g),$(2.1,.25,.6,16777215,0,.8,1.1,g),$(2.15,.06,1.8,12720219,0,.77,-.5,g),$(2.2,1,.12,6109726,0,.75,1.5,g),g.add(d),g.position.set(-9.5,s,5.5),n.add(g),e(.5,.55,.45,7162931,-7.9,s+.28,6.7),t(.08,.12,.3,16774112,-7.9,s+.7,6.7),e(1.3,2,.6,9082009,-9.5,s+1,.45),e(.03,1.8,.02,5594979,-9.5,s+1,.76),t(.02,.02,.15,13684944,-9.38,s+1,.8,6),e(.9,.5,.5,1402304,-11.4,s+.25,3),e(.92,.05,.52,13934615,-11.4,s+.5,3),e(.5,1.6,.4,9268811,-4,s+.8,7.5),e(.45,.6,.03,13625589,-4,s+1.25,7.29);let b=e(5,.02,.02,14540253,-7.5,s+2.2,2.6);for(let[x,S]of[[-9,15022389],[-8,4431943],[-6.6,16635957]])e(.7,.9,.02,S,x,s+1.75,2.6);e(5.8,.9,.7,6052956,9.1,s+.45,7.45),e(5.8,.05,.75,2960685,9.1,s+.92,7.45);let p=new qe;$(.9,.12,.5,2236962,0,0,0,p);for(let x of[-.25,.25]){let S=new ce(new Ci(.1,.02,4,12),se(8947848));S.rotation.x=Math.PI/2,S.position.set(x,.07,0),p.add(S)}p.position.set(9.5,s+1.01,7.35),n.add(p),t(.25,.25,.9,12986408,11.5,s+.45,6.6),t(.2,.17,.2,10395294,9.25,s+1.17,7.35),t(.17,.17,.14,3622735,9.75,s+1.14,7.35),e(.6,.15,.45,11583173,7.2,s+.9,7.4),e(3,.06,.4,7162931,9,s+1.7,7.65);for(let x=0;x<6;x++)t(.13,.12,.3,[11581632,13934615,11581632,10506797,11581632,16766287][x],7.8+x*.45,s+1.88,7.65);for(let x=0;x<7;x++){let S=t(.17,.17,.02,13621468,7.6+x*.4,s+2.25,7.75,14);S.rotation.x=Math.PI/2}e(.75,1.75,.7,15527921,5.6,s+.88,7.3),e(.04,.5,.04,10395294,5.9,s+1.2,6.93);for(let[x,S]of[[11.3,4.4],[11.3,5.2]]){let v=new ce(new Wt(.3,12,10),se(10506797));v.scale.y=1.1,v.position.set(x,s+.65,S),n.add(v),t(.32,.25,.3,7162931,x,s+.15,S)}t(.32,.36,.25,6381921,6.2,s+.13,4.6,14),t(.1,.1,.35,7697781,6.2,s+.4,4.6,8);for(let x=0;x<3;x++)e(.55,.32,.8,15261904,11.3,s+.16+x*.33,1.2-x*.05);e(1.6,.06,1,9263659,8.4,s+.76,3.4);for(let[x,S]of[[-.65,-.4],[.65,-.4],[-.65,.4],[.65,.4]])e(.06,.74,.06,7162931,8.4+x,s+.37,3.4+S);for(let[x,S,v]of[[7.2,3.4,Math.PI/2],[9.6,3.4,-Math.PI/2],[8.4,2.4,0],[8.4,4.4,Math.PI]]){let A=new qe;$(.45,.05,.45,9263659,0,.45,0,A),$(.45,.5,.05,9263659,0,.72,-.2,A);for(let[T,y]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])$(.04,.45,.04,7162931,T,.22,y,A);A.position.set(x,s,S),A.rotation.y=v,n.add(A)}for(let x of[8,8.8])t(.16,.14,.03,13621468,x,s+.81,3.4,14);e(1.6,.06,.8,8016690,9.5,s+.78,-2.3);for(let x of[-.75,.75])e(.06,.78,.75,7162931,9.5+x,s+.39,-2.3);e(.75,.5,.05,1119256,9.5,s+1.15,-2),_.pcScreen=e(.68,.42,.02,i(3046706),9.5,s+1.15,-2.03),e(.5,.03,.18,3355443,9.5,s+.82,-2.45);let m=new qe;$(.5,.06,.5,2503224,0,.48,0,m),$(.5,.6,.06,2503224,0,.8,-.23,m),Ct(.03,.03,.45,5592405,0,.23,0,6,m),m.position.set(9.5,s,-3.2),m.rotation.y=Math.PI,n.add(m),e(.45,1.9,1.6,7162931,11.5,s+.95,-5.5);for(let x=0;x<4;x++)for(let S=0;S<6;S++)e(.3,.32,.08,[12986408,1402304,3046706,16361509][(x+S)%4],11.4,s+.3+x*.45,-6.1+S*.22);e(.5,.45,.45,3622735,6,s+.23,-7.4),e(1.2,.8,.03,se(16777215,{map:Fe.calendar}),8.5,s+1.9,-7.8),Object.assign(_.anchors,{tv:{x:2.6,z:-4.8,name:"TV \u2013 news, weather & prices",te:"\u0C1F\u0C40\u0C35\u0C40"},pooja:{x:-1.7,z:6.5,name:"Pooja room \u2013 light the deepam",te:"\u0C26\u0C47\u0C35\u0C41\u0C21\u0C3F \u0C17\u0C26\u0C3F"},swing:{x:2.2,z:3.2,name:"Uyyala (swing) \u2013 rest a while",te:"\u0C09\u0C2F\u0C4D\u0C2F\u0C3E\u0C32"},fridge:{x:5.6,z:6.4,name:"Fridge \u2013 buttermilk",te:"\u0C2B\u0C4D\u0C30\u0C3F\u0C1C\u0C4D"}})}function b1(){let n=new qe,e=se(1710618);for(let h of[-.65,.65]){let u=new ce(new Ci(.3,.07,6,16),e);u.rotation.y=Math.PI/2,u.position.set(0,.37,h),n.add(u)}$(.22,.25,.9,12000284,0,.7,-.05,n),$(.25,.1,.6,2236962,0,.86,-.35,n),$(.3,.22,.32,12000284,0,.82,.25,n),$(.7,.04,.04,10395294,0,1.08,.55,n),$(.05,.45,.05,10395294,0,.82,.6,n),$(.18,.14,.1,16774557,0,.92,.7,n),n.position.set(7,0,-15),n.rotation.set(0,.4,.12),_.scene.add(n);for(let h of[12,19])Ct(.05,.05,2.2,7162931,h,1.1,-20,6);$(7,.02,.02,15658734,15.5,2.05,-20);for(let[h,u,d]of[[13,1.4,14162784],[14.8,1.6,35195],[16.6,.8,16777215],[18,1,16498733]]){let f=$(u,1.2,.02,se(d,{side:$t}),h,1.43,-20);f.rotation.y=.05}let t=new Rt({map:Fe.frond,alphaTest:.35,side:$t,color:10275941});for(let[h,u,d]of[[-15,-24,9],[15,-26,10],[32,-21,8.5],[-37,-7,9.5]]){let f=new ce(new Tt(.18,.28,d,8),se(9272168));f.position.set(h+.4,d/2,u),f.rotation.z=-.08,pt(f);let g=[];for(let p=0;p<14;p++){let m=Sf(3.6,.5-p%3*.25,1.4,.9);m.rotateY(p*2.39996),g.push(m)}let b=new ce(Js(g),t);b.position.set(h+.4-d*.08,d,u),pt(b,_.scene,!0,!1);for(let p=0;p<5;p++){let m=new ce(new Wt(.22,8,6),se(8172354));m.position.set(b.position.x+Math.cos(p*1.3)*.35,d-.3,u+Math.sin(p*1.3)*.35),pt(m)}}let i=new Rt({color:6732650,side:$t});for(let[h,u]of[[-15,11],[-13.5,12.5],[13,11.5],[-16,9.5]]){let d=new qe;Ct(.14,.18,1.8,9159498,0,.9,0,8,d);for(let f=0;f<7;f++){let g=new ce(new mi(.45,1.8),i);g.geometry.translate(0,.9,0),g.position.y=1.7,g.rotation.set(.9+f%2*.3,f*.9,0,"YXZ"),d.add(g)}d.position.set(h,0,u),d.rotation.y=h,_.scene.add(d)}for(let h of[-10,-8.4,-3.5,-2,2,3.5,8.4,10]){Ct(.2,.14,.32,10506797,h,.46,-11.95,10);for(let d=0;d<4;d++){let f=new ce(new Wt(.09,6,5),se(d%2?16748288:16763432));f.position.set(h+Math.cos(d*1.6)*.1,.72,-11.95+Math.sin(d*1.6)*.1),_.scene.add(f)}let u=new ce(new Ri(.17),se(3706428));u.position.set(h,.66,-11.95),_.scene.add(u)}for(let h=0;h<18;h++){let u=new ce(new Tt(.17,.17,.04,10),se(6113846));u.rotation.x=Math.PI/2,u.position.set(-26+h%9*.95,.7+Math.floor(h/9)*.6,-6.18),_.scene.add(u)}let s=new ce(new Wt(1.1,10,6,0,Math.PI*2,0,Math.PI/2),se(8172354));s.scale.y=.5,s.position.set(-30,0,-18),pt(s);for(let h of B.plots.filter(u=>u.owner!=="nbr").slice(0,3)){let u=new qe;Ct(.05,.05,2.4,7162931,0,1.2,0,6,u),$(1.5,.05,.05,7162931,0,1.75,0,u),$(.6,.7,.25,2001125,0,1.55,0,u);let d=new ce(new Wt(.22,10,8),se(16119285));d.position.y=2.15,u.add(d);let f=new ce(new pi(.35,.25,10),se(14267754));f.position.y=2.42,u.add(f);for(let g of[-.08,.08]){let b=new ce(new Wt(.03,6,4),se(1118481));b.position.set(g,2.2,.2),u.add(b)}u.position.set(h.x+kt-2.5,0,h.z+kt-2.5),_.scene.add(u)}_.hens=[];for(let h=0;h<6;h++){let u=new qe,d=[16119285,9259556,4073251][h%3],f=new ce(new Wt(.16,8,6),se(d));f.scale.set(.8,.9,1.2),f.position.y=.22,u.add(f);let g=new qe;g.position.set(0,.36,.15);let b=new ce(new Wt(.07,6,5),se(d));g.add(b);let p=new ce(new ln(.02,.06,.08),se(13840175));p.position.y=.07,g.add(p);let m=new ce(new pi(.025,.06,4),se(16757504));m.rotation.x=Math.PI/2,m.position.z=.08,g.add(m),u.add(g),u.position.set(-6+at()*12,0,-16-at()*6),u.userData={head:g,goal:null,wait:at()*3},_.scene.add(u),_.hens.push(u)}let r=new qe,a=se(12884588),o=new ce(new ln(.35,.3,.8),a);o.position.y=.2,r.add(o);let c=new ce(new ln(.28,.25,.3),a);c.position.set(0,.32,.5),r.add(c);for(let h of[-.1,.1]){let u=new ce(new pi(.05,.12,4),se(9268811));u.position.set(h,.5,.48),r.add(u)}let l=new ce(new Tt(.03,.02,.35,5),a);l.position.set(0,.35,-.45),l.rotation.x=-.8,r.add(l),r.userData.tail=l,r.position.set(-3.2,.3,-10.8),r.rotation.y=.6,_.scene.add(r),_.dog=r}function M1(n,e){if(_.hens){for(let t of _.hens){let i=t.userData;if(i.wait>0){i.wait-=n,i.head.rotation.x=Math.max(0,Math.sin(e*9+t.id))*1.1;continue}i.goal||(i.goal=[-7+Math.random()*14,-14-Math.random()*9]);let s=i.goal[0]-t.position.x,r=i.goal[1]-t.position.z,a=Math.hypot(s,r);if(a<.2){i.goal=null,i.wait=1+Math.random()*4;continue}t.position.x+=s/a*n*.9,t.position.z+=r/a*n*.9,t.rotation.y=Math.atan2(s,r),i.head.rotation.x=0,t.position.y=Math.abs(Math.sin(e*14))*.03}_.dog.userData.tail.rotation.z=Math.sin(e*6)*.5}}function S1(n,e,t){if(!_.fans)return;let i=t<.35,s=i||_.inside;for(let a of _.fans)a.rotation.y+=n*(_.inside?9:4);for(let a of _.tubes)a.material.color.setHex(s?16776166:10132112);_.houseLight.intensity=_.inside?i?2.2:1.3:i?1.2:0,_.deepam.visible=B.poojaDay===Ve()&&yi()<21,_.deepam.visible&&_.deepam.scale.set(1+Math.sin(e*13)*.15,1.8+Math.sin(e*17)*.3,1),_.tvScreen.material.color.setHSL(_.tvOn?.55+Math.sin(e*2.3)*.08:.6,_.tvOn?.5:.2,_.tvOn?.35+Math.sin(e*7)*.08:.08);let r=_.swing.userData;r.a=(r.a||0)*Math.exp(-n*.15),r.push&&(r.a=.35,r.push=!1),_.swing.rotation.x=Math.sin(e*2.2)*(r.a||0)+0}function X0(n){let{canvas:e,tex:t}=_.farmSign,i=e.getContext("2d");i.fillStyle="#2e7d32",i.fillRect(0,0,512,200),i.strokeStyle="#fff",i.lineWidth=8,i.strokeRect(8,8,496,184),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",i.font="bold 58px sans-serif",i.fillText(n,256,70,480),i.font='bold 50px "Noto Sans Telugu", sans-serif',i.fillStyle="#ffeb3b",i.fillText("\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C15\u0C4D\u0C37\u0C47\u0C24\u0C4D\u0C30\u0C02",256,145,480),t.needsUpdate=!0}function q0(n){_.wallMat.color.set(su[n%su.length])}var Y0=su;function w1(){for(let s of[16,28])for(let r of[-12,2])$(.3,4.2,.3,7829367,s,2.1,r);let n=se(9279907);$(13,.15,15,n,22,4.3,-5),_.roofs.push({x0:15.5,z0:-12.5,x1:28.5,z1:2.5,y:4.2}),$(12,.08,14,7827558,22,.08,-5),$(4,1.6,.4,6111287,26.5,.8,1.2),_.anchors.rack={x:26.5,z:-.6,name:"Implement rack",te:"\u0C2A\u0C28\u0C3F\u0C2E\u0C41\u0C1F\u0C4D\u0C32\u0C41"},Ct(.4,.4,1,1402304,17.2,.5,1,14),Ct(.4,.4,1,1402304,18.1,.5,1.1,14),_.anchors.diesel={x:17.6,z:-.2,name:"Diesel drums"},ns("Garage",22,5.6,-12,{scale:.6});let e=new Rt({color:15260864,map:Fe.plaster});au(-27,-6,-17,6,3,e,{e:[-3,3]},se(10504746)),il(12.5,11,1.6,-22,3,0,Math.PI/2),ns("Input store \xB7 Produce store",-22,6,0,{te:"\u0C17\u0C4B\u0C26\u0C3E\u0C2E\u0C41",scale:.6}),_.anchors.store={x:-15.6,z:0,name:"Stores (fill bags, load trailer)",te:"\u0C17\u0C4B\u0C26\u0C3E\u0C2E\u0C41"};for(let s=0;s<6;s++)$(.9,.35,.6,15790312,-25.5+s%3*1,.18+Math.floor(s/3)*.36,-4.5);_.ffbHeap=new ce(new gs(1.6,1),se(11878430)),_.ffbHeap.scale.y=.6,_.ffbHeap.position.set(-22,.5,3),pt(_.ffbHeap),_.fruitCrates=new qe;for(let s=0;s<8;s++){let r=$(.8,.45,.55,3046706,s%4*.85,.23+Math.floor(s/4)*.46,0,_.fruitCrates),a=$(.7,.1,.45,14205754,0,.25,0);r.add(a)}_.fruitCrates.position.set(-25,0,-1.8),_.scene.add(_.fruitCrates),_.grainBags=new qe;for(let s=0;s<10;s++)$(.8,.35,.5,14142664,s%5*.85,.18+Math.floor(s/5)*.36,0,_.grainBags);_.grainBags.position.set(-25.5,0,1),_.scene.add(_.grainBags),Ct(1.6,1.6,2.4,2236962,-6,7,-12,16);for(let[s,r]of[[-7,-13],[-5,-13],[-7,-11],[-5,-11]])$(.25,5.8,.25,10066329,s,2.9,r);il(10,6,1.2,-24,3,-20,0);for(let s of[-29,-19])for(let r of[-23,-17])Ct(.12,.12,3,7162931,s,1.5,r,6);_.cattle=[];for(let[s,r]of[[-26.5,15921128],[-24,2829099],[-21.5,13218970]]){let a=new qe;$(1.8,.95,.7,r,0,1.1,0,a),$(.45,.45,.42,r,1.1,1.45,0,a);for(let o of[-1,1]){let c=Ct(.03,.05,.35,14142664,1.15,1.8,o*.18,5,a);c.rotation.z=o*.4}for(let o of[-.7,.7])for(let c of[-.25,.25])$(.14,.65,.14,r,o,.32,c,a);a.position.set(s,0,-20),a.rotation.y=Math.PI/2,_.scene.add(a),_.cattle.push(a)}_.anchors.cattle={x:-24,z:-16.6,name:"Cattle shed",te:"\u0C2A\u0C36\u0C41\u0C35\u0C41\u0C32 \u0C2A\u0C3E\u0C15"};let t=new ce(new pi(2.6,4,12),se(14267754));t.position.set(-32,2,-21),pt(t);let i=new qe;$(1.4,.15,3,9268811,0,1,0,i);for(let s of[-1,1]){let r=new ce(new Ci(.7,.07,6,16),se(6111287));r.position.set(s*.8,.75,.2),r.rotation.y=Math.PI/2,pt(r,i),$(.08,.08,2.4,7162931,s*.6,.95,-2.3,i)}i.position.set(-31,0,-14),i.rotation.y=.5,_.scene.add(i);for(let s=0;s<6;s++){let r=new ce(new gs(1,1),se(10393228)),a=1+at()*2.4;r.scale.set(a,a*.7,a*1.1),r.position.set(-40+at()*10,a*.35,-30+at()*20),r.rotation.y=at()*3,pt(r)}}function E1(){_.pumpLamps={},_.cisterns={},_.streams={};let n=(e,t,i,s)=>{let r=new Rt({color:13139802,map:Fe.plaster});au(t-2.5,i-2,t+2.5,i+2,2.8,r,{s:[t]}),$(5.6,.2,4.6,8227474,t,2.9,i),$(1,1.2,.25,3622735,t-1.4,1.3,i-2.25),$(.3,.1,.1,15658734,t-1.4,1.1,i-2.42);let a=new ce(new Wt(.1,10,8),new Yn({color:3355443}));a.position.set(t-1.6,1.7,i-2.42),_.scene.add(a),_.pumpLamps[e]=a,$(.5,.4,.35,4545124,t+1.2,1.5,i-2.25),Ct(.15,.15,1.2,6253426,t+3,.6,i-1.2,10),$(1.6,.12,.12,6253426,t+3.6,1.2,i-1.2);let o=new ce(new Tt(1.4,1.4,1,16,1,!0),se(10395294,{side:$t}));o.position.set(t+4.5,.5,i),pt(o);let c=new ce(new Os(1.35,16),se(5214144));c.rotation.x=-Math.PI/2,c.position.set(t+4.5,.1,i),_.scene.add(c),_.cisterns[e]=c;let l=new ce(new Tt(.1,.16,1.1,8,1,!0),new Yn({color:12575999,transparent:!0,opacity:.7}));l.position.set(t+4.4,.65,i-1.1),l.visible=!1,_.scene.add(l),_.streams[e]=l,$(.6,1.1,.6,1402304,t+6.5,.55,i),ns(s,t,4.6,i,{te:"\u0C2E\u0C4B\u0C1F\u0C3E\u0C30\u0C4D \u0C30\u0C42\u0C2E\u0C4D",scale:.6}),_.anchors[`pump_${e}`]={x:t-1.4,z:i-3.2,name:s+" \u2013 starter"},_.anchors[`cistern_${e}`]={x:t+4.5,z:i-2.2,name:"Cistern (fill water can)"}};n("palm",190,60,"Oil palm pump house"),n("mos",172,-6,"Mosambi pump house"),$(1.2,1.6,1,6323595,160,3.2,-60),$(.3,4,.3,9276813,159.4,2,-60),$(.3,4,.3,9276813,160.6,2,-60)}function T1(){let n=[];for(let i=0;i<15;i++)n.push([105,-42+i*6+.6,118]);for(let i=0;i<23;i++)n.push([i===0?75:100,60+i*7.8+.9,i===0?180:226]);let e=new Yt(new Tt(.03,.03,1,4).rotateZ(Math.PI/2),se(1710618),n.length);n.forEach(([i,s,r],a)=>e.setMatrixAt(a,new rt().compose(new C(i,.06,s),new Nn,new C(r,1,1)))),_.scene.add(e),e.computeBoundingSphere(),$(.12,.12,92,3622735,45,.08,3),$(.12,.12,180,3622735,-13,.08,148),$(.12,.12,180,3622735,97,.08,148),$(130,.12,.12,3622735,110,.08,-48),$(.12,.12,108,3622735,172,.08,-2),$(.12,.12,4,3622735,190,.08,56),$(204,.12,.12,3622735,88,.08,56);let t=(i,s,r,a)=>{Ct(.08,.08,.6,3622735,s,.3,r,8);let o=new ce(new Ci(.22,.04,6,14),new Rt({color:13840175}));o.position.set(s,.65,r),o.rotation.x=Math.PI/2,pt(o),_.valveWheels=_.valveWheels||{},_.valveWheels[i]=o,_.anchors[i]={x:s,z:r-.9,name:a}};t("valve_palm0",-13,56,"Valve \u2013 oil palm west zone"),t("valve_palm1",97,56,"Valve \u2013 oil palm east zone"),t("valve_mos",45,-46,"Valve \u2013 mosambi drip main")}function ts(n,e,t,i,s,r,a,o,c,l="flat"){let h=new Rt({color:a,map:Fe.plaster});au(t-s/2,i-r/2,t+s/2,i+r/2,4,h,c>0?{s:[t]}:{n:[t]},se(9255460)),l==="tile"?il(s+.8,r+.8,1.8,t,4,i,0):($(s+.6,.3,r+.6,12432548,t,4.1,i),$(s+.6,.6,.15,12432548,t,4.5,i+(c>0?-r/2-.25:r/2+.25)));let u=$(s*.7,.08,1.6,c>0?2001125:15022389,t,3.2,i+(c>0?-r/2-.8:r/2+.8));u.rotation.x=c>0?.2:-.2,ru(n,e,t,i+(c>0?-r/2-2.4:r/2+2.4),c>0?0:Math.PI,Math.min(s,6.5),["#1565c0","#2e7d32","#6a1b9a","#c62828","#ef6c00"][Math.floor(Math.abs(t))%5]),_.anchors[o]={x:t,z:i+(c>0?-r/2-1.3:r/2+1.3),name:n,te:e}}function A1(){ts("Fruit Centre","\u0C2A\u0C02\u0C21\u0C4D\u0C32 \u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C46\u0C1F\u0C4D",345,-50,12,10,16045453,"fruit",1),ts("Oil Palm Centre","\u0C06\u0C2F\u0C3F\u0C32\u0C4D \u0C2A\u0C3E\u0C2E\u0C4D \u0C15\u0C47\u0C02\u0C26\u0C4D\u0C30\u0C02",368,-50,12,10,13166281,"opc",1),ts("Market Yard","\u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C46\u0C1F\u0C4D \u0C2F\u0C3E\u0C30\u0C4D\u0C21\u0C4D",392,-50,14,10,16769202,"yard",1,"tile"),ts("Fertilizer & Seeds","\u0C0E\u0C30\u0C41\u0C35\u0C41\u0C32 \u0C26\u0C41\u0C15\u0C3E\u0C23\u0C02",414,-50,10,9,11789820,"fert",1),ts("Rythu Vedika","\u0C30\u0C48\u0C24\u0C41 \u0C35\u0C47\u0C26\u0C3F\u0C15",436,-50,12,9,16774557,"vedika",1,"tile"),ts("Tractor Showroom","\u0C1F\u0C4D\u0C30\u0C3E\u0C15\u0C4D\u0C1F\u0C30\u0C4D \u0C37\u0C4B\u0C30\u0C42\u0C2E\u0C4D",345,-79,14,10,16764370,"dealer",-1),ts("Grameen Bank","\u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C40\u0C23 \u0C2C\u0C4D\u0C2F\u0C3E\u0C02\u0C15\u0C41",368,-79,11,9,13747433,"bank",-1),ts("Labour Adda","\u0C15\u0C42\u0C32\u0C40 \u0C05\u0C21\u0C4D\u0C21\u0C3E",390,-79,10,8,14142664,"labour",-1,"tile"),ts("Petrol Bunk","\u0C2A\u0C46\u0C1F\u0C4D\u0C30\u0C4B\u0C32\u0C4D \u0C2C\u0C02\u0C15\u0C4D",412,-79,10,8,16774557,"fuel",-1),ts("Kirana Store","\u0C15\u0C3F\u0C30\u0C3E\u0C23\u0C3E",432,-79,9,8,12968357,"kirana",-1,"tile");let n=se(12168600),e=se(9405553);for(let o of[-1,1])$(1.3,8,1.3,n,324,4,-64+o*5.2),$(1.7,.5,1.7,e,324,.25,-64+o*5.2),$(1.6,.4,1.6,e,324,7.2,-64+o*5.2);$(1.4,.8,12.6,n,324,8.4,-64),$(1.6,.35,13.2,e,324,8.95,-64);for(let o of[-1,1]){let c=new ce(new Wt(.5,8,6),n);c.scale.set(1,.7,1.4),c.position.set(324,9.6,-64+o*4),pt(c);let l=Ct(.12,.15,.8,n,324,10.1,-64+o*4.6,6);l.rotation.x=o*.4}let t=new ce(new pi(.8,1.6,4),n);t.position.set(324,10,-64),pt(t),ns("Welcome \u2013 Ramapuram",324,12,-64,{te:"\u0C30\u0C3E\u0C2E\u0C3E\u0C2A\u0C41\u0C30\u0C02 \u2013 \u0C38\u0C4D\u0C35\u0C3E\u0C17\u0C24\u0C02",scale:.8}),$(7,3.4,7,16117730,462,1.7,-46),$(7.4,.4,7.4,14172949,462,3.6,-46);for(let o=0;o<5;o++)$(5-o*.9,.9,5-o*.9,o%2?15771200:16171626,462,4.2+o*.9,-46);let i=new ce(new Wt(.4,10,8),se(16761095));i.position.set(462,8.9,-46),pt(i),Ct(.06,.06,9,12434877,457.5,4.5,-50.5,6);let s=new ce(new mi(1.6,1),se(16740096,{side:$t}));s.position.set(458.3,8.4,-50.5),_.scene.add(s),_.flag=s;for(let[o,c]of[[458,-52],[466,-52]]){let l=new qe;[15277667,16771899,10233776,16750592,5025616].forEach((h,u)=>{let d=new ce(new Tt(.6-u*.11,.7-u*.11,.25,14),se(h));d.position.y=.15+u*.25,pt(d,l)}),l.position.set(o,0,c),_.scene.add(l)}ns("Temple",462,11,-46,{te:"\u0C26\u0C47\u0C35\u0C3E\u0C32\u0C2F\u0C02",scale:.6}),$(4,2.6,3,16764092,450,1.3,-78),$(4.6,.15,4,15022389,450,2.8,-77.6);for(let o of[-1,1])$(2,.45,.5,7162931,450+o*1.4,.25,-75.5);ru("Chai","\u0C1F\u0C40 \u0C15\u0C4A\u0C1F\u0C4D\u0C1F\u0C41",450,-76,Math.PI,2.4,"#e65100"),_.anchors.chai={x:450,z:-75,name:"Tea stall",te:"\u0C1F\u0C40 \u0C15\u0C4A\u0C1F\u0C4D\u0C1F\u0C41"};let r=new ce(new Ri(7,1),se(4090668,{map:Fe.leaf}));r.scale.y=.6,r.position.set(478,8,-54),pt(r),Ct(.8,1.2,6,6111287,478,3,-54,10),Ct(4,4,.6,12432548,478,.3,-54,16),Ct(5,5,4,14737632,500,18,-95,16),$(10.2,.6,10.2,2001125,500,16,-95);for(let[o,c]of[[-3,-3],[3,-3],[-3,3],[3,3]])$(.5,16,.5,12434877,500+o,8,-95+c);ns("Mission Bhagiratha",500,22,-95,{te:"\u0C2E\u0C3F\u0C37\u0C28\u0C4D \u0C2D\u0C17\u0C40\u0C30\u0C25",scale:.7});let a=[16301008,11722715,16775620,14794471,16764092,14478792];for(let o=0;o<18;o++){let c=444+o%6*12,l=o<6?-28:o<12?-100:-118,h=new Rt({color:a[o%6],map:Fe.plaster});$(8,3.2,7,h,c,1.6,l),$(8.1,.6,7.1,9255460,c,.3,l),$(1.2,2.2,.2,3046706,c,1.1,l+(o<6?-3.55:3.55)),o%2?il(8.6,7.6,1.6,c,3.2,l,0):$(8.4,.3,7.4,10395294,c,3.3,l);let u=$n(3,3,new Yn({map:Fe.rangoli,transparent:!0,depthWrite:!1}),c,l+(o<6?-5.5:5.5),.07);u.receiveShadow=!1}}function R1(n){let e=new Ri(1,1),t=new Tt(.3,.45,1,6),i=[];for(let u=0;u<(n>0?220:110);u++){let d=-330+at()*900,f=-330+at()*620;d>-40&&d<225&&f>-60&&f<250||d>-240&&d<5&&f<-50&&f>-215||d>-220&&d<-80&&f>-52&&f<20||d>315&&d<520&&f>-130&&f<-20||d>-40&&d<35&&f>-35&&f<15||Math.abs(f+64)<9||Math.abs(f+207)<7||i.push([d,f,3+at()*4])}let s=se(16777215,{map:Fe.leaf}),r=new Yt(e,s,i.length*2),a=new Yt(t,se(6112562),i.length),o=new rt,c=new ke,l=new Nn;i.forEach(([u,d,f],g)=>{o.compose(new C(u,f*1.3,d),l,new C(f,f*.75,f)),r.setMatrixAt(g*2,o),o.compose(new C(u+f*.5,f*1.55,d-f*.3),l,new C(f*.7,f*.55,f*.7)),r.setMatrixAt(g*2+1,o),c.setHSL(.25+at()*.07,.42,.3+at()*.08),r.setColorAt(g*2,c),r.setColorAt(g*2+1,c),o.compose(new C(u,f*.5,d),l,new C(f*.45,f,f*.45)),a.setMatrixAt(g,o)}),pt(r),pt(a),r.computeBoundingSphere(),a.computeBoundingSphere();let h=new gs(1,1);for(let u=0;u<22;u++){let d=new ce(h,se(10393228)),f=2+at()*6;d.scale.set(f,f*.7,f),d.position.set(-300+at()*250,f*.4,260+at()*80),d.rotation.y=at()*3,pt(d)}for(let u=0;u<12;u++){let d=new ce(new pi(60+at()*60,30+at()*40,7),se(8027482));d.position.set(-500+u*130,10,480+at()*80),_.scene.add(d)}}function C1(n){if(n===0)return;let e=n>1?9e3:5e3,t=new mi(.9,.6);t.translate(0,.3,0);let i=t.clone().rotateY(Math.PI/2),s=Js([t,i]),r=new Yt(s,new Rt({map:Fe.grassBlade,alphaTest:.45,side:$t}),e),a=new rt,o=new ke,c=new Nn,l=0,h=(u,d)=>u>-14&&u<14&&d>-12&&d<10||Math.abs(d+64)<5||Math.abs(u+32)<3&&d>-64||u>-30&&u<34&&d>-26&&d<-11||u>-216&&u<-20&&d>-201&&d<-70||u>-216&&u<-84&&d>-49&&d<16;for(let u=0;u<e*3&&l<e;u++){let d=-260+at()*520,f=-230+at()*470;if(h(d,f))continue;let g=.6+at()*1.1;a.compose(new C(d,0,f),c.setFromEuler(new ii(0,at()*3,0)),new C(g,g*(.7+at()*.7),g)),r.setMatrixAt(l,a),o.setHSL(.14+at()*.1,.35+at()*.2,.45+at()*.15),r.setColorAt(l++,o)}r.count=l,_.scene.add(r),r.computeBoundingSphere()}var Gt=new rt,ai=new Nn,oi=new C,Ni=new C,Bn=new ke,sl=new ii,Z0=14;function P1(){let n=[],e=rl(5);for(let[i,s,r,a]of[[0,0,0,1],[.55,-.15,.3,.72],[-.5,-.1,-.35,.75],[.1,.45,-.2,.68],[-.3,-.2,.55,.62]]){let o=new Ri(a,1),c=o.attributes.position;for(let l=0;l<c.count;l++){let h=.85+e()*.3;c.setXYZ(l,c.getX(l)*h,c.getY(l)*h,c.getZ(l)*h)}o.translate(i,s,r),n.push(o)}let t=Js(n);return t.computeVertexNormals(),t}function I1(){let n=B.mos.length;_.mosCanopy=new Yt(P1(),se(16777215,{map:Fe.leaf}),n);let e=Js([new Tt(.08,.13,1,6).translate(0,.5,0),new Tt(.04,.07,.8,5).rotateZ(.6).translate(.22,1.1,0),new Tt(.04,.07,.8,5).rotateZ(-.6).translate(-.22,1.1,0)]);_.mosTrunk=new Yt(e,se(7162931),n),_.mosBasin=new Yt(new Os(1,14),se(16777215),n),_.mosFruit=new Yt(new Ri(.11,1),se(16777215),n*Z0),_.mosFlower=new Yt(new Ri(.07,0),new Yn({color:16777215}),n*10),pt(_.mosCanopy,_.scene,_i>0),pt(_.mosTrunk,_.scene,_i>1),_.scene.add(_.mosBasin,_.mosFruit,_.mosFlower),_.mosBasin.receiveShadow=!!_i,tr(!0)}function tr(n){let e=rl(11),t=0,i=0;B.mos.forEach((s,r)=>{let a=.8+Math.min(1.6,s.age/365/4)*.75,o=1;n&&(Gt.compose(oi.set(s.x,0,s.z),ai.setFromEuler(sl.set(0,r*1.7,0)),Ni.set(1,o,1)),_.mosTrunk.setMatrixAt(r,Gt),Gt.compose(oi.set(s.x,o+a*.75,s.z),ai.setFromEuler(sl.set(0,r*2.3,0)),Ni.set(a,a*.9,a)),_.mosCanopy.setMatrixAt(r,Gt),ai.setFromAxisAngle(oi.set(1,0,0),-Math.PI/2),Gt.compose(oi.set(s.x,.05,s.z),ai,Ni.set(1.4,1.4,1)),_.mosBasin.setMatrixAt(r,Gt));let c=s.health/100,l=s.moisture<.25;if(Bn.setRGB(.2+(1-c)*.5+(l?.1:0),.42+c*.18-(l?.06:0),.14+(1-c)*.05),_.mosCanopy.setColorAt(r,Bn),Bn.setRGB(s.moisture>.55?.33:.55,s.moisture>.55?.22:.33,s.moisture>.55?.14:.2).lerp(new ke(.35,.5,.2),Math.min(1,s.weeds/80)),_.mosBasin.setColorAt(r,Bn),Ki(s)){let h=Math.min(Z0,Math.ceil(s.fruits/45)),u=Ys(s);for(let d=0;d<h;d++){let f=e()*Math.PI*2,g=e()*1.1-.45,b=.6+Math.min(1,s.fw/220)*1;Gt.compose(oi.set(s.x+Math.cos(f)*a*Math.cos(g)*1.05,o+a*.75+Math.sin(g)*a*.85,s.z+Math.sin(f)*a*Math.cos(g)*1.05),ai.identity(),Ni.set(b,b,b)),_.mosFruit.setMatrixAt(t,Gt),_.mosFruit.setColorAt(t,Bn.set(u?14271798:7774254)),t++}}else if(s.stage===1)for(let h=0;h<10;h++){let u=e()*6.28,d=e();Gt.compose(oi.set(s.x+Math.cos(u)*a*1.02,o+a*.6+d*a*.7,s.z+Math.sin(u)*a*1.02),ai.identity(),Ni.set(1,1,1)),_.mosFlower.setMatrixAt(i++,Gt)}}),_.mosFruit.count=t,_.mosFlower.count=i;for(let s of[_.mosCanopy,_.mosBasin,_.mosFruit])s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0);if(_.mosTrunk.instanceMatrix.needsUpdate=!0,_.mosFlower.instanceMatrix.needsUpdate=!0,n)for(let s of[_.mosCanopy,_.mosTrunk,_.mosBasin])s.computeBoundingSphere();_.mosFruit.computeBoundingSphere(),_.mosFlower.computeBoundingSphere()}function Sf(n,e,t,i){let r=[],a=[],o=[],c=0,l=0;for(let u=0;u<=10;u++){let d=u/10,f=e-t*d*d,g=i*(.25+.75*Math.sin(Math.min(1,d*1.15)*Math.PI*.95));u&&(c+=Math.cos(f)*n/10,l+=Math.sin(f)*n/10);let b=g*.28;if(r.push(-g/2,l+b,c,0,l,c,g/2,l+b,c),a.push(0,d,.5,d,1,d),u){let p=(u-1)*3,m=u*3;o.push(p,m,p+1,m,m+1,p+1,p+1,m+1,p+2,m+1,m+2,p+2)}}let h=new Et;return h.setAttribute("position",new st(r,3)),h.setAttribute("uv",new st(a,2)),h.setIndex(o),h.computeVertexNormals(),h}function L1(){let n=[],e=rl(9),t=22;for(let i=0;i<t;i++){let s=i/t,r=1.25-s*1.35,a=3.4+(1-Math.abs(s-.45))*1.6,o=Sf(a,r,.9+s*.6,1.5);o.rotateY(i*2.39996+e()*.2),o.translate(0,.1+(1-s)*.5,0),n.push(o)}for(let i=0;i<3;i++){let s=Sf(1.6,1.45,.1,.4);s.rotateY(i*2.1),s.translate(0,.5,0),n.push(s)}return Js(n)}_.focus={value:new C};function D1(n){return n.onBeforeCompile=e=>{e.uniforms.uFocus=_.focus,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}function N1(){let n=B.palms.length,e=new Tt(.42,.55,1,9);e.translate(0,.5,0);let t=se(16777215,{map:Fe.trunk.clone()});t.map.repeat.set(2,1),t.map.needsUpdate=!0,_.palmTrunk=new Yt(e,t,n),_.palmCrown=new Yt(L1(),D1(new Rt({map:Fe.frond,alphaTest:.35,side:$t})),n);let i=new gs(.38,1),s=i.attributes.position;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)*1.25);_.palmBunch=new Yt(i,se(16777215),n*4),_.palmBasin=new Yt(new Os(2,14),se(16777215),n),_.palmStack=new Yt(new ln(6,.25,1.2),se(8022586),n),pt(_.palmTrunk,_.scene,_i>0),pt(_.palmCrown,_.scene,_i>1,!1),pt(_.palmBunch,_.scene,!1),_.scene.add(_.palmBasin,_.palmStack),_.palmBasin.receiveShadow=!!_i,nr(!0)}function nr(n){let e=0;B.palms.forEach((t,i)=>{let s=t.age/365,r=.5+Math.max(0,s-2)*.45,a=.75+Math.min(1.3,s/5.5),o=i*2654435761%360*Math.PI/180;n&&(Gt.compose(oi.set(t.x,0,t.z),ai.setFromEuler(sl.set(0,o,0)),Ni.set(1,r,1)),_.palmTrunk.setMatrixAt(i,Gt),Gt.compose(oi.set(t.x,r,t.z),ai.setFromEuler(sl.set((i%7-3)*.015,o,(i%5-2)*.015)),Ni.set(a,a,a)),_.palmCrown.setMatrixAt(i,Gt),ai.setFromAxisAngle(oi.set(1,0,0),-Math.PI/2),Gt.compose(oi.set(t.x,.05,t.z),ai,Ni.set(1,1,1)),_.palmBasin.setMatrixAt(i,Gt),Gt.compose(oi.set(t.x+4.5,.12,t.z+3.9),ai.identity(),Ni.set(.8,1,1)),_.palmStack.setMatrixAt(i,Gt));let c=t.health/100;Bn.setRGB(.32+(1-c)*.5,.52+c*.2,.24),_.palmCrown.setColorAt(i,Bn),Bn.setRGB(t.moisture>.55?.22:.38,t.moisture>.55?.18:.31,.14).lerp(new ke(.35,.5,.2),Math.min(1,t.weeds/80)),_.palmBasin.setColorAt(i,Bn),[...t.ripe.map(h=>h>7?2:1),...t.bunches.filter(h=>h>70).map(()=>0)].slice(0,4).forEach((h,u)=>{let d=o+u*1.6;Gt.compose(oi.set(t.x+Math.cos(d)*.6,r+.15,t.z+Math.sin(d)*.6),ai.identity(),Ni.set(1,1,1)),_.palmBunch.setMatrixAt(e,Gt),_.palmBunch.setColorAt(e,Bn.set(h===1?14698778:h===2?9054736:2825506)),e++})}),_.palmBunch.count=e;for(let t of[_.palmCrown,_.palmBasin,_.palmBunch])t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0);if(_.palmTrunk.instanceMatrix.needsUpdate=!0,_.palmStack.instanceMatrix.needsUpdate=!0,n)for(let t of[_.palmCrown,_.palmTrunk,_.palmBasin,_.palmStack])t.computeBoundingSphere();_.palmBunch.computeBoundingSphere()}var J0=9;function F1(){_.plotTiles=[],_.plotCrops=[],_.plotFlood=[],_.plotCropKey=[];let n=kt/8,e=(()=>{let t=new mi(1.6,1);t.translate(0,.5,0);let i=t.clone().rotateY(Math.PI/2),s=t.clone().rotateY(Math.PI/4);return Js([t,i,s])})();B.plots.forEach((t,i)=>{let s=new Yt(new mi(n*.99,n*.99).rotateX(-Math.PI/2),se(16777215,{map:Fe.furrow}),64);s.receiveShadow=!!_i;for(let o=0;o<64;o++){let c=o%8,l=Math.floor(o/8);Gt.makeTranslation(t.x+(c+.5)*n,.05,t.z+(l+.5)*n),s.setMatrixAt(o,Gt)}let r=new Yt(e,new Rt({map:Fe.paddy,alphaTest:.4,side:$t}),64*J0);_.scene.add(s,r),s.computeBoundingSphere(),_.plotTiles.push(s),_.plotCrops.push(r),_.plotCropKey.push("");let a=$n(kt,kt,se(6000565,{transparent:!0,opacity:.45}),t.x+kt/2,t.z+kt/2,.14);if(a.visible=!1,a.receiveShadow=!1,_.plotFlood.push(a),$(kt+2,.4,1,9271893,t.x+kt/2,.2,t.z-1),$(1,.4,kt+2,9271893,t.x-1,.2,t.z+kt/2),ru(t.id,t.owner==="nbr"?"\u0C2A\u0C4A\u0C30\u0C41\u0C17\u0C41 \u0C2A\u0C4A\u0C32\u0C02":"\u0C15\u0C4C\u0C32\u0C41 \u0C2A\u0C4A\u0C32\u0C02",t.x+4,t.z-2.5,0,2.6,t.owner==="nbr"?"#6d4c41":"#2e7d32"),t.owner!=="nbr"){let o=t.x+kt/2,c=t.z+1.5;$(1.4,1,.3,5533306,o,.5,c-2.8),_.anchors[`gate_${i}`]={x:o,z:c,name:`Canal gate ${t.id}`}}}),_.tileHL=new ce(new ya(n*.62,n*.7,4,1).rotateX(-Math.PI/2).rotateY(Math.PI/4),new Yn({color:16769126,transparent:!0,opacity:.8,depthWrite:!1})),_.tileHL.visible=!1,_.scene.add(_.tileHL),Fi()}function Fi(){let n=kt/8,e=rl(3);B.plots.forEach((t,i)=>{let s=_.plotTiles[i],r=_.plotCrops[i],a=0,o=Math.min(1,t.moisture),c=Rr[t.crop],l=t.crop||"";_.plotCropKey[i]!==l&&c&&(r.material.map=Fe[t.crop]||Fe.paddy,r.material.needsUpdate=!0,_.plotCropKey[i]=l);for(let h=0;h<64;h++){let u=t.soil[h],d=t.sown[h],f=t.cut[h];if(f?Bn.setRGB(.72,.62,.38):u>=2?Bn.setRGB(.42-o*.16,.3-o*.11,.2-o*.06):u===1?Bn.setRGB(.5-o*.16,.38-o*.11,.26-o*.06):Bn.setRGB(.62-o*.1,.58-o*.08,.36).lerp(new ke(.42,.55,.25),Math.min(1,t.weeds/90)),d&&!f&&Bn.multiplyScalar(.85),s.setColorAt(h,Bn),d&&!f&&c&&(t.stage==="Growing"||t.stage==="Ready")){let g=h%8,b=Math.floor(h/8),p=t.crop==="maize"?2.4:t.crop==="cotton"?1.4:t.crop==="paddy"?1:.6,m=.08+t.growth*p,x=new ke(1,1,1);t.stage==="Ready"&&(t.crop==="paddy"||t.crop==="maize")?x.setRGB(1.25,1.05,.55):t.growth>.8&&t.crop==="paddy"&&x.setRGB(1.15,1.08,.7),x.lerp(new ke(.9,.8,.5),(1-t.health/100)*.6);for(let S=0;S<J0;S++){let v=(S%3+.5)/3,A=(Math.floor(S/3)+.5)/3,T=(e()-.5)*.25;Gt.compose(oi.set(t.x+(g+v+T*.3)*n,.05,t.z+(b+A)*n),ai.setFromEuler(sl.set(0,e()*3,0)),Ni.set(n/3*1.05,m,n/3*1.05)),r.setMatrixAt(a,Gt),r.setColorAt(a++,x)}}}r.count=a,s.instanceColor.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),_.plotFlood[i].visible=t.moisture>1||t.gate&&es()&&t.owner!=="nbr"})}function ou(n,e){if(!n){_.tileHL.visible=!1;return}let t=kt/8;_.tileHL.visible=!0,_.tileHL.position.set(n.x+(e%8+.5)*t,.2,n.z+(Math.floor(e/8)+.5)*t)}var al=[12986408,1402304,3046706,15690752,4342338];function iu(n){let e=new qe,t=se(4545124),i=se(15690752),s=se(1402304);if(n==="cultivator"){$(2.2,.15,.4,t,0,.6,0,e);for(let r=0;r<9;r++){let a=$(.06,.6,.12,2503224,-1+r*.25,.3,r%2?.2:-.1,e);a.rotation.x=-.4}}else if(n==="rotavator")$(2.2,.6,.8,i,0,.5,0,e),$(.4,.5,.4,t,0,.95,.2,e);else if(n==="seeddrill"){$(2.4,.7,.7,s,0,1,0,e);for(let r=0;r<9;r++)$(.05,.7,.05,2503224,-1.1+r*.27,.35,.1,e);Ct(.3,.3,2.4,3622735,0,.3,-.35,10,e).rotation.z=Math.PI/2}else if(n==="sprayer"){Ct(.6,.6,1.2,16635957,0,1.1,0,14,e),$(6,.08,.08,t,0,1,-.6,e);for(let r=0;r<12;r++)$(.04,.2,.04,2503224,-2.8+r*.5,.88,-.6,e)}else if(n==="harvester"){$(2.8,.8,1.2,3046706,0,.6,0,e);let r=Ct(.35,.35,2.6,16635957,0,1,-.4,8,e);r.rotation.z=Math.PI/2,e.userData.reel=r,$(.4,1.6,.4,3046706,.9,1.6,.4,e)}else if(n==="trailer"){$(2,.8,3.2,s,0,1,0,e),$(.1,.1,1.5,2236962,0,.65,2.1,e);let r=Ct(.45,.45,2.3,2236962,0,.45,.2,12,e);r.rotation.z=Math.PI/2;let a=new ce(new gs(.9,0),se(11878430));a.scale.set(1,.5,1.4),a.position.y=1.45,a.visible=!1,e.add(a),e.userData.cargo=a}return e}function U1(){let n=new qe;_.tractorMat=new Rt({color:al[0]});let e=_.tractorMat,t=se(2236962);$(1.3,.95,2.4,e,0,1.15,.5,n),$(1.36,.25,.3,10395294,0,1,1.72,n),$(1.5,.25,1.2,e,0,1.6,-.9,n);for(let h of[-1,1]){let u=$(.55,.1,1.4,e,h*.95,1.65,-.95,n);u.rotation.z=h*.2}$(.9,.9,.12,se(10076896,{transparent:!0,opacity:.45}),0,2.25,-.3,n),$(1.6,.1,1.6,e,0,2.8,-.9,n);for(let h of[-.7,.7])for(let u of[-.2,-1.6])$(.07,1.2,.07,t,h,2.2,u,n);$(.6,.55,.6,se(4073251),0,1.95,-1.15,n),Ct(.04,.05,1.3,3355443,.45,2.1,1.2,6,n),n.userData.steer=[];let i=(h,u,d,f)=>{let g=f>0,b=g?new qe:n;g&&(b.position.set(d,h,f),n.add(b),n.userData.steer.push(b));let p=new ce(new Tt(h,h,u,16),se(16777215,{map:Fe.tyre}));p.rotation.z=Math.PI/2,g||p.position.set(d,h,f),pt(p,b);let m=new ce(new Tt(h*.5,h*.5,u+.02,10),se(16635957));return m.rotation.z=Math.PI/2,m.position.copy(p.position),pt(m,b),p};n.userData.wheels=[i(.85,.5,-.95,-1),i(.85,.5,.95,-1),i(.45,.3,-.72,1.4),i(.45,.3,.72,1.4)];let s=Fr({shirt:16119285});s.position.set(0,1.1,-1.1),s.userData.legs.forEach(h=>h.rotation.x=-1.4),s.visible=!1,n.add(s),n.userData.driver=s,n.userData.impl={};for(let h of["cultivator","rotavator","seeddrill","sprayer","trailer"]){let u=iu(h);u.position.set(0,0,h==="trailer"?-4.2:-2.5),u.visible=!1,n.add(u),n.userData.impl[h]=u}let r=iu("harvester");r.position.set(0,0,2.6),r.visible=!1,n.add(r),n.userData.impl.harvester=r,_.tractor=n,_.scene.add(n),_.parked={};let a=30;for(let h of["cultivator","rotavator","seeddrill","sprayer","harvester"]){let u=iu(h);u.position.set(a,0,-1),u.rotation.y=Math.PI/2,u.visible=!1,_.scene.add(u),_.parked[h]=u,a+=3.2}let o=iu("trailer");o.position.set(24,0,6),o.rotation.y=Math.PI/2,_.scene.add(o),_.parked.trailer=o;let c=60,l=new Et;l.setAttribute("position",new _n(new Float32Array(c*3),3)),_.dust=new yr(l,new Us({color:10914404,size:.5,transparent:!0,opacity:.55,depthWrite:!1})),_.dust.userData={life:new Float32Array(c),i:0},_.scene.add(_.dust)}function j0(n,e){let t=_.dust,i=t.geometry.attributes.position.array,s=t.userData,r=s.i++%s.life.length;i[r*3]=n+(Math.random()-.5)*2,i[r*3+1]=.3,i[r*3+2]=e+(Math.random()-.5)*2,s.life[r]=1}function O1(n){let e=_.dust,t=e.geometry.attributes.position.array,i=e.userData;for(let s=0;s<i.life.length;s++){if(i.life[s]<=0){t[s*3+1]=-50;continue}i.life[s]-=n*.7,t[s*3+1]+=n*1.2}e.geometry.attributes.position.needsUpdate=!0}function B1(){_.player=Fr({}),_.scene.add(_.player),_.ring=new ce(new ya(1.1,1.35,24).rotateX(-Math.PI/2),new Yn({color:16769126,transparent:!0,opacity:.85})),_.ring.visible=!1,_.scene.add(_.ring)}function k1(){let e=new Et,t=new Float32Array(2500*3);for(let i=0;i<2500;i++)t[i*3]=(Math.random()-.5)*80,t[i*3+1]=Math.random()*40,t[i*3+2]=(Math.random()-.5)*80;e.setAttribute("position",new _n(t,3)),_.rain=new yr(e,new Us({color:11191517,size:.12,transparent:!0,opacity:.7})),_.rain.visible=!1,_.scene.add(_.rain)}var Qs=n=>new ke(n),er={dayTop:Qs(4162508),dayHor:Qs(13623530),duskTop:Qs(3689082),duskHor:Qs(15900774),nightTop:Qs(396056),nightHor:Qs(1713728),rainTop:Qs(6122102),rainHor:Qs(10134700)};function wf(n,e,t,i){let{doy:s}=Qi(Ve()),r=Zd(s),a=yi(),o=Math.min(1,Math.max(0,(a-r.rise+.5)/1.2))*Math.min(1,Math.max(0,(r.set+.5-a)/1.2)),c=(a-r.rise)/(r.set-r.rise)*Math.PI,l=Math.cos(c),h=Math.sin(c);_.sun.position.set(e.x+l*120,Math.max(10,h*160),e.z-50),_.sun.target.position.set(e.x,0,e.z);let u=B.weather.cloud,d=Math.max(0,1-Math.abs(a-r.set)/1,1-Math.abs(a-r.rise)/1);_.sun.intensity=(.3+1.9*o)*(1-u*.5),_.sun.color.setRGB(1,.92-d*.25,.82-d*.4),_.hemi.intensity=.5+.8*o;let f=er.nightTop.clone().lerp(er.dayTop,o).lerp(er.duskTop,d*.6*o).lerp(er.rainTop,u*.7*o),g=er.nightHor.clone().lerp(er.dayHor,o).lerp(er.duskHor,d*.8*Math.max(o,.3)).lerp(er.rainHor,u*.6*o);_.skyMat.uniforms.top.value.copy(f),_.skyMat.uniforms.hor.value.copy(g),_.skyMat.uniforms.sunDir.value.set(l,h,-.3),_.skyMat.uniforms.glow.value=1-u*.7,_.scene.fog.color.copy(g);let b=i||e;_.sky.position.set(b.x,0,b.z),_.stars.position.copy(_.sky.position),_.stars.material.opacity=Math.max(0,1-o*3)*(1-u);let p=performance.now()/1e3;for(let m of _.clouds)m.position.x+=n*(3+B.weather.wind*.3),m.position.x>750&&(m.position.x=-650),m.material.opacity=(.35+u*.6)*(.25+o*.75),m.material.color.setScalar(.5+o*.5-u*.2);if(_.birds.visible=o>.5&&!t,_.birds.visible&&(_.birds.position.set(e.x+Math.cos(p*.05)*120,35+Math.sin(p*.3)*4,e.z+Math.sin(p*.05)*120),_.birds.rotation.y=-p*.05,_.birds.children.forEach((m,x)=>m.scale.y=.6+Math.sin(p*8+x)*.5)),_.rain.visible=t,t){_.rain.position.set(e.x,0,e.z);let m=_.rain.geometry.attributes.position.array;for(let x=1;x<m.length;x+=3)m[x]-=n*28,m[x]<0&&(m[x]+=40);_.rain.geometry.attributes.position.needsUpdate=!0}for(let m of["palm","mos"]){let x=Zs(m),S=B.pumps[m];_.pumpLamps[m].material.color.set(S.broken?16724016:x?3211104:5583667);let v=_.cisterns[m];v.position.y=x?.75+Math.sin(p*3)*.03:Math.max(.1,v.position.y-n*.05),_.streams[m].visible=x,x&&(_.streams[m].scale.x=1+Math.sin(p*20)*.1)}return _.valveWheels&&(_.valveWheels.valve_palm0.material.color.set(B.pumps.palm.valves[0]?3046706:13840175),_.valveWheels.valve_palm1.material.color.set(B.pumps.palm.valves[1]?3046706:13840175),_.valveWheels.valve_mos.material.color.set(B.pumps.mos.valves[0]?3046706:13840175)),_.canalWater.material.opacity=es()?.92:.3,es()&&(_.canalTex.offset.x-=n*.15),_.flag&&(_.flag.rotation.y=Math.sin(p*2)*.3),O1(n),S1(n,p,o),M1(n,p),_.tractor.userData.impl.harvester.visible&&(_.tractor.userData.impl.harvester.userData.reel.rotation.x+=n*4),_.sun.castShadow&&_.sun.shadow.camera.updateProjectionMatrix(),o}var oe=null,Ef,Es,Ts,Ur,_t={musicVol:.55,sfxVol:.8,on:!0,mood:"day",files:{},fileEl:null,started:!1},Rf=_t;function tg(n){var o,c,l;if(Object.assign(_t,{musicVol:(o=n.musicVol)!=null?o:.55,sfxVol:(c=n.sfxVol)!=null?c:.8,on:(l=n.music)!=null?l:!0}),oe)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;oe=new e,Ef=oe.createGain(),Ef.connect(oe.destination);let t=oe.createDynamicsCompressor();t.connect(Ef),Es=oe.createGain(),Es.connect(t),Ts=oe.createGain(),Ts.connect(t);let i=oe.createConvolver(),s=oe.sampleRate*1.6,r=oe.createBuffer(2,s,oe.sampleRate);for(let h=0;h<2;h++){let u=r.getChannelData(h);for(let d=0;d<s;d++)u[d]=(Math.random()*2-1)*Math.pow(1-d/s,3)}i.buffer=r,_t.rev=oe.createGain(),_t.rev.gain.value=.28,_t.rev.connect(i),i.connect(Es),Ur=oe.createBuffer(1,oe.sampleRate*2,oe.sampleRate);let a=Ur.getChannelData(0);for(let h=0;h<a.length;h++)a[h]=Math.random()*2-1;Cf(),G1(),setInterval(W1,90),Z1()}function ng(){oe&&oe.state!=="running"&&oe.resume()}function Cf(){oe&&(Es.gain.setTargetAtTime(_t.on?_t.musicVol*.9:0,oe.currentTime,.3),Ts.gain.setTargetAtTime(_t.sfxVol,oe.currentTime,.1),_t.fileEl&&(_t.fileEl.volume=_t.on?_t.musicVol:0))}function G1(){for(let n of["day","evening","night"]){let e=new Audio;e.preload="auto",e.loop=!0,e.src=`music/${n}.mp3`,e.addEventListener("canplaythrough",()=>{_t.files[n]=e},{once:!0}),e.addEventListener("error",()=>{},{once:!0})}}function ig(n){if(n===_t.mood&&_t.started)return;_t.mood=n,_t.started=!0,_t.fileEl&&(_t.fileEl.pause(),_t.fileEl=null);let e=_t.files[n];e&&(_t.fileEl=e,e.currentTime=0,e.volume=_t.on?_t.musicVol:0,e.play().catch(()=>{}))}var lu=146.83,z1=[0,2,4,7,9],H1=n=>lu*Math.pow(2,n/12),ol=0,Tf=0,ir=[],Af=0,ll=7,cl=null,V1={day:100,evening:84,night:64,festival:118};function W1(){if(!oe||oe.state!=="running"||!_t.on||_t.fileEl)return;let n=60/V1[_t.mood]/2;for(ol<oe.currentTime&&(ol=oe.currentTime+.05),cl||$1();ol<oe.currentTime+.3;)X1(Tf,ol,n),ol+=n,Tf=(Tf+1)%16}function $1(){cl=[];for(let[n,e]of[[lu/2,.05],[lu*.75,.03],[lu,.035]]){let t=oe.createOscillator(),i=oe.createBiquadFilter(),s=oe.createGain(),r=oe.createOscillator(),a=oe.createGain();t.type="sawtooth",t.frequency.value=n,i.type="lowpass",i.frequency.value=700,i.Q.value=3,r.frequency.value=.07+Math.random()*.05,a.gain.value=300,r.connect(a),a.connect(i.frequency),s.gain.value=e,t.connect(i),i.connect(s),s.connect(Es),s.connect(_t.rev),t.start(),r.start(),cl.push(s)}}function X1(n,e,t){let i=_t.mood,s=i==="night";if(cl&&n===0&&cl.forEach((a,o)=>a.gain.setTargetAtTime((s?.6:1)*[.05,.03,.035][o],e,1)),s)n===0&&K0(e,.35);else{let a=[0,3,6,8,11,14],o=[2,5,7,10,13,15];a.includes(n)&&K0(e,n===0||n===8?1:.7),o.includes(n)&&(i!=="evening"||n%4===2)&&Q0(e,.35+Math.random()*.2),i==="festival"&&n%2===1&&Q0(e,.2)}Af>=ir.length&&q1();let r=ir[Af++];r&&r.on&&Y1(e,H1(r.s+12),t*r.len*.95,s?.09:.13,r.glide)}function q1(){ir=[];let n=16,e=0,t=Math.random()<(_t.mood==="night"?.45:.2);for(;e<n;){let i=[1,1,2,2,3,4][Math.floor(Math.random()*6)];if(t&&e>8){ir.push({on:!1}),e++;continue}let s=[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)];ll=Math.max(-5,Math.min(14,ll+s));let r=Math.floor(ll/5),a=z1[(ll%5+5)%5]+r*12;ir.push({on:!0,s:a,len:i,glide:Math.random()<.25});for(let o=1;o<i;o++)ir.push(null);e+=i}ir=ir.slice(0,n),Af=0,Math.random()<.3&&(ll=7)}function Y1(n,e,t,i,s){let r=oe.createOscillator(),a=oe.createOscillator(),o=oe.createGain(),c=oe.createOscillator(),l=oe.createGain();r.type="sine",a.type="triangle",r.frequency.value=e,a.frequency.value=e*2,s&&(r.frequency.setValueAtTime(e*.94,n),r.frequency.exponentialRampToValueAtTime(e,n+.12)),c.frequency.value=5.2,l.gain.value=e*.012,c.connect(l),l.connect(r.frequency);let h=oe.createGain();h.gain.value=.12,a.connect(h),h.connect(o);let u=oe.createBufferSource(),d=oe.createBiquadFilter(),f=oe.createGain();u.buffer=Ur,d.type="bandpass",d.frequency.value=e*2,d.Q.value=2,f.gain.value=.05,u.connect(d),d.connect(f),f.connect(o),o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(i,n+.06),o.gain.setTargetAtTime(i*.8,n+.1,.2),o.gain.setTargetAtTime(0,n+t,.08),r.connect(o),o.connect(Es),o.connect(_t.rev);for(let g of[r,a,c,u])g.start(n),g.stop(n+t+.5)}function K0(n,e){let t=oe.createOscillator(),i=oe.createGain();t.frequency.setValueAtTime(140,n),t.frequency.exponentialRampToValueAtTime(52,n+.18),i.gain.setValueAtTime(.5*e,n),i.gain.exponentialRampToValueAtTime(.001,n+.35),t.connect(i),i.connect(Es),t.start(n),t.stop(n+.4);let s=oe.createBufferSource(),r=oe.createBiquadFilter(),a=oe.createGain();s.buffer=Ur,r.type="lowpass",r.frequency.value=900,a.gain.setValueAtTime(.18*e,n),a.gain.exponentialRampToValueAtTime(.001,n+.08),s.connect(r),r.connect(a),a.connect(Es),s.start(n,Math.random()),s.stop(n+.1)}function Q0(n,e){let t=oe.createBufferSource(),i=oe.createBiquadFilter(),s=oe.createGain();t.buffer=Ur,i.type="bandpass",i.frequency.value=2200+Math.random()*600,i.Q.value=1.4,s.gain.setValueAtTime(.35*e,n),s.gain.exponentialRampToValueAtTime(.001,n+.07),t.connect(i),i.connect(s),s.connect(Es),t.start(n,Math.random()),t.stop(n+.09)}function Ui(n,e,t,i,s="bandpass",r=oe.currentTime){let a=oe.createBufferSource(),o=oe.createBiquadFilter(),c=oe.createGain();a.buffer=Ur,o.type=s,o.frequency.value=n,o.Q.value=e,c.gain.setValueAtTime(i,r),c.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o),o.connect(c),c.connect(Ts),a.start(r,Math.random()),a.stop(r+t+.05)}function vi(n,e,t,i,s="sine",r=oe.currentTime){let a=oe.createOscillator(),o=oe.createGain();a.type=s,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+t),o.gain.setValueAtTime(i,r),o.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o),o.connect(Ts),a.start(r),a.stop(r+t+.05)}var Tn={step(n){oe&&Ui(n?500:900,.8,.07,.07)},hoe(){oe&&(vi(180,60,.15,.25,"triangle"),Ui(700,.7,.18,.25))},cut(){oe&&(Ui(3500,1.5,.14,.18,"highpass"),Ui(1500,1,.1,.1))},chop(){oe&&(vi(220,90,.1,.3,"square"),Ui(1200,1,.2,.2))},thud(){oe&&(vi(120,40,.3,.4),Ui(300,.7,.3,.2,"lowpass"))},pour(){if(oe)for(let n=0;n<6;n++)Ui(800+Math.random()*1500,3,.25,.08,"bandpass",oe.currentTime+n*.12)},spray(){oe&&Ui(5e3,.5,.6,.12,"highpass")},pick(){oe&&(vi(500,300,.06,.12,"triangle"),Ui(1500,2,.05,.08))},coin(){oe&&(vi(1320,1320,.12,.15,"square"),vi(1980,1980,.25,.12,"square",oe.currentTime+.08))},click(){oe&&vi(900,700,.04,.08,"triangle")},sow(){if(oe)for(let n=0;n<5;n++)Ui(4e3,2,.05,.06,"bandpass",oe.currentTime+n*.06)},switch(){oe&&(vi(300,280,.05,.3,"square"),Ui(2e3,1,.05,.2))},bad(){oe&&vi(300,180,.25,.15,"sawtooth")},moo(){if(!oe)return;let n=oe.currentTime,e=oe.createOscillator(),t=oe.createBiquadFilter(),i=oe.createGain();e.type="sawtooth",e.frequency.setValueAtTime(120,n),e.frequency.linearRampToValueAtTime(150,n+.4),e.frequency.linearRampToValueAtTime(100,n+1.2),t.type="lowpass",t.frequency.value=600,i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.12,n+.2),i.gain.linearRampToValueAtTime(0,n+1.3),e.connect(t),t.connect(i),i.connect(Ts),e.start(n),e.stop(n+1.4)}},ws={};function eg(n,e,t){let i=oe.createBufferSource();i.buffer=Ur,i.loop=!0;let s=oe.createBiquadFilter();s.type=e,s.frequency.value=n,s.Q.value=t||.7;let r=oe.createGain();return r.gain.value=0,i.connect(s),s.connect(r),r.connect(Ts),i.start(),{g:r,f:s}}function Z1(){let n=oe.createOscillator(),e=oe.createOscillator(),t=oe.createBiquadFilter(),i=oe.createGain(),s=oe.createOscillator(),r=oe.createGain();n.type="sawtooth",e.type="square",t.type="lowpass",t.frequency.value=380,i.gain.value=0,s.frequency.value=14,r.gain.value=.4,s.connect(r);let a=oe.createGain();a.gain.value=.6,r.connect(a.gain),n.connect(t),e.connect(t),t.connect(a),a.connect(i),i.connect(Ts),n.start(),e.start(),s.start(),ws.engine={o1:n,o2:e,g:i,am:s};let o=oe.createOscillator(),c=oe.createGain();o.type="sawtooth",o.frequency.value=100;let l=oe.createBiquadFilter();l.type="lowpass",l.frequency.value=300,c.gain.value=0,o.connect(l),l.connect(c),c.connect(Ts),o.start(),ws.pump={g:c},ws.rain=eg(1200,"lowpass"),ws.wind=eg(400,"lowpass")}function sg(n){if(!oe||!ws.engine)return;let e=oe.currentTime,t=ws.engine,i=n.engine?.35+Math.min(1,Math.abs(n.speed)/8)*.65+(n.load?.15:0):0;if(t.o1.frequency.setTargetAtTime(38+i*55,e,.2),t.o2.frequency.setTargetAtTime(38.6+i*55,e,.2),t.am.frequency.setTargetAtTime(9+i*16,e,.2),t.g.gain.setTargetAtTime(n.engine?.09+i*.08:0,e,.25),ws.pump.g.gain.setTargetAtTime(n.pump*.05,e,.4),ws.rain.g.gain.setTargetAtTime(n.rain?.22:0,e,1),ws.wind.g.gain.setTargetAtTime(.015+n.wind*.06,e,1),n.outdoors&&Math.random()<(n.day?.04:.08))if(n.day){let s=2200+Math.random()*1800,r=2+Math.floor(Math.random()*4);for(let a=0;a<r;a++)vi(s,s*(.7+Math.random()*.6),.08+Math.random()*.06,.03,"sine",e+a*.11)}else{for(let s=0;s<6;s++)vi(4300,4200,.025,.012,"sine",e+s*.045);Math.random()<.15&&vi(300,200,.12,.03,"sine",e+.4)}n.nearCattle&&Math.random()<.002&&Tn.moo()}var{ITEMS:Xe,CROPS:qt,TOOLS:rs,MACHINES:Jt,fmtMoney:et,clamp:Xn}=tu,Oe=n=>document.querySelector(n),Te=()=>B,dl=n=>`grameen_slot${n}`,Ne=Object.assign({quality:1,speed:1,ui:1,musicVol:.55,sfxVol:.8,music:!0,sfx:!0,sens:1,tctl:"wheel"},JSON.parse(localStorage.getItem("grameen_settings")||"{}")),Ia=()=>localStorage.setItem("grameen_settings",JSON.stringify(Ne)),Rn="menu",Nt=null,Gi=null,lt=!1,It=0,Je={yaw:0,pitch:.35,dist:8,mapX:60,mapZ:0,mapH:260},cu=0,Pf=0,Bf=-1,Dt=null,$f=null,lr="hands",kn=null,rg=0,ag=0,fn={id:null,x:0,y:0,ox:0,oy:0},Zt={id:null,x:0,y:0},Or={d:0},Xt={},As={villagers:[],workers:[],family:null};document.documentElement.style.setProperty("--ui",Ne.ui);var Xf=()=>({musicVol:Ne.musicVol,sfxVol:Ne.sfx?Ne.sfxVol:0,music:Ne.music,on:Ne.music});function dg(){Object.assign(Rf,Xf()),Cf(),Ia()}Object.assign(Rf,Xf());Ir.notify=(n,e)=>{Rn==="play"&&de(n,e)};Ir.money=n=>{if(Rn!=="play")return;let e=document.createElement("div");e.className="money "+(n>=0?"up":"down"),e.textContent=(n>=0?"+\u20B9":"\u2212\u20B9")+et(Math.abs(n)),Oe("#hud").appendChild(e),setTimeout(()=>e.remove(),1800),n>0&&Tn.coin()};var fg=()=>{tg(Xf()),ng()};window.addEventListener("pointerdown",fg,{capture:!0});window.addEventListener("keydown",fg,{capture:!0});hu();function If(n,e,t=0){if(n)Mf(e||"Grameen Farm");else{let i=localStorage.getItem(dl(t));if(!i)return de("No saved game in that slot.",2);Qd(bf(JSON.parse(i)))}Oe("#menu").classList.add("hidden"),sr=null,_.renderer?(tr(!0),nr(!0),Fi()):($0(Oe("#c"),Ne.quality),yS(),window.addEventListener("resize",J1),requestAnimationFrame(pg)),Rn="play",Nt=null,Gi=null,lt=!1,It=0,Je.yaw=0,kn=null,lr="hands",Oe("#panel").classList.add("hidden"),Oe("#dialog").classList.add("hidden"),Oe("#work").classList.add("hidden"),_.player.position.set(Te().player.x,.3,Te().player.z),_.player.rotation.y=Te().player.ry,Di(_.player,null),hl(),Bi(),Bf=Ve(),tr(!1),nr(!1),Fi(),rr(),qf(),Oe("#hud").classList.remove("hidden"),Oe("#controls").classList.remove("hidden"),Kn(),n&&nn("Welcome to GRAMEEN",`<p>You wake at 6:00 AM in your farmhouse near Mahabubnagar, Telangana. Everything here is done <b>with your own hands</b> or with your machines.</p>
    <ul><li><b>Move:</b> left thumb. <b>Look:</b> drag the right side. <b>Pinch</b> to zoom.</li>
    <li><b>Tools</b> (bottom bar): hoe, sickle, water can, palm pole, fertilizer bag, seed bag. Pick one, walk up to a tree or a field patch and press the green button \u2013 you will see yourself working.</li>
    <li>Fill the fertilizer and seed bags at the <b>store</b> (west of the house) and the water can at any tap, cistern or the canal.</li>
    <li>The <b>tractor</b> is at the garage. Hitch the trailer or an implement at the rack, lower it with the button and drive over a field.</li>
    <li><b>FARM</b> = your phone/office. <b>MAP</b> = quick travel.</li></ul>
    <p>First jobs: pick the <b>ripe mosambi</b> (east of the house), cut <b>orange palm bunches</b> with the pole (north), load them into the trailer and sell in the village. FFB spoils within a day!</p>`)}function hl(){let n=Te().custom,e={shirt:nl[n.shirt%nl.length],lower:Pa[n.lower%Pa.length][1],lowerIdx:n.lower%Pa.length,towelIdx:n.towel%tl.length};nu(_.player,e),nu(_.tractor.userData.driver,e),_.tractorMat.color.set(al[n.tractor%al.length]),q0(n.walls),X0(n.sign||Te().name)}function J1(){_.camera.aspect=innerWidth/innerHeight,_.camera.updateProjectionMatrix(),_.renderer.setSize(innerWidth,innerHeight,!1)}function hu(){Rn="menu",Oe("#drivepad").classList.add("hidden"),document.body.classList.remove("wheelpad"),Oe("#hud").classList.add("hidden"),Oe("#controls").classList.add("hidden"),Oe("#toolbar").classList.add("hidden"),Oe("#work").classList.add("hidden");let n=[0,1,2,3].map(e=>{let t=localStorage.getItem(dl(e));if(!t)return null;try{let i=JSON.parse(t);return{i:e,name:i.name,date:Jn(Math.floor(i.min/1440)),cash:i.cash}}catch{return null}}).filter(Boolean);Oe("#menu").classList.remove("hidden"),Oe("#menu").innerHTML=`<div class="title"><h1>GRAMEEN</h1><h2>The Farm Life Simulator</h2><p class="te">\u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C40\u0C23\u0C4D \u2013 \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C1C\u0C40\u0C35\u0C3F\u0C24\u0C02</p><p class="tag">Build Your Land. Grow Your Legacy.</p></div>
  <div class="menucard">
    ${n.length?`<h3>Continue</h3>${n.map(e=>`<button class="big" data-act="load:${e.i}">${e.i===0?"Autosave":"Slot "+e.i}: ${bi(e.name)}<small>${e.date} \xB7 \u20B9${et(e.cash)}</small></button>`).join("")}`:""}
    <h3>New farm</h3>
    <input id="farmname" maxlength="24" value="Grameen Farm" />
    <button class="big primary" data-act="new">Start new farm</button>
    <h3>Graphics</h3>
    <div class="row">${["Low","Medium","High"].map((e,t)=>`<button class="${Ne.quality===t?"on":""}" data-act="quality:${t}">${e}</button>`).join("")}</div>
    <h3>Music & sound</h3>
    <div class="row"><button class="${Ne.music?"on":""}" data-act="audio:music">\u{1F3B5} Music ${Ne.music?"ON":"OFF"}</button><button class="${Ne.sfx?"on":""}" data-act="audio:sfx">\u{1F50A} Sounds ${Ne.sfx?"ON":"OFF"}</button></div>
    <p class="small">Low = fastest, no shadows. High = shadows from every tree. Music: Telangana folk-style flute and dappu, played live.</p>
  </div>`}var j1=new Ro;function pg(){requestAnimationFrame(pg);let n=Math.min(.05,j1.getDelta()),e=performance.now()/1e3;if(Rn==="play"){let t=Nt||Gi;if(!t){if(cu+=n*Ne.speed,cu>=1){let a=Math.floor(cu);cu-=a,Wn(a),gg(a)}It===2?aS():lt?nS(n):eS(n,e),kn&&mS(n,e),pS()}_S(n,e),Pf+=n,Ve()!==Bf&&(Bf=Ve(),tr(!1),nr(!1),fl()),Pf>1.5&&(Pf=0,Fi(),tr(!1),nr(!1),rr(),qf(),Oi(),gl(),!t&&!kn&&ki()),It!==2&&rS(n);let i=It===2?{x:Je.mapX,z:Je.mapZ}:lt?_.tractor.position:_.player.position;_.focus&&(It===0?_.focus.value.set(i.x,lt?1.2:.4,i.z):_.focus.value.copy(_.camera.position));let s=Oh(Math.floor(yi()))>0,r=wf(n,i,s,_.camera.position);_.inside=or(_.player.position)&&!lt,_.roof.visible=!(_.inside&&It!==2),Gi||(_.tvOn=!1),K1(r,s)}else if(_.renderer){let t=e/25;_.camera.position.set(60+Math.cos(t)*150,55,40+Math.sin(t)*150),_.camera.lookAt(60,0,40),wf(n,{x:60,z:40},!1,_.camera.position)}_.renderer&&_.renderer.render(_.scene,_.camera)}var or=n=>n.x>-12&&n.x<12&&n.z>-8&&n.z<8;function K1(n,e){let t=yi(),i=dn();ig(t>=5&&t<17?i===9?"festival":"day":t>=17&&t<20.5?"evening":"night");let s=lt?_.tractor.position:_.player.position,r=0;for(let a of["palm","mos"])if(Zs(a)){let o=_.anchors[`pump_${a}`],c=Math.hypot(o.x-s.x,o.z-s.z);r=Math.max(r,Xn(1-c/40,0,1))}sg({engine:lt,speed:Math.abs(Pt),load:Te().tractor.lowered,pump:r,rain:e,wind:Xn(Te().weather.wind/60,0,1),day:n>.5,outdoors:!or(s),nearCattle:Math.hypot(s.x+24,s.z+20)<15})}function qf(){if(_.valveWheels)for(let[n,e]of Object.entries(_.valveWheels))e.material.color.set(uu(n)?3054906:13840175)}var Q1=[[-12.2,7.8,-1.2,8.2],[1.2,7.8,12.2,8.2],[-12.2,-8.2,-7.2,-7.8],[-4.8,-8.2,-1.2,-7.8],[1.2,-8.2,12.2,-7.8],[-12.2,-8.2,-11.8,8.2],[11.8,-8.2,12.2,.8],[11.8,3.2,12.2,8.2],[-27.2,-6.2,-16.8,-5.8],[-27.2,5.8,-16.8,6.2],[-27.2,-6.2,-26.8,6.2],[-12,-.1,-6.5,.1],[-4.5,-.1,-2.9,.1],[-3.12,0,-2.88,8],[4.88,-8,5.12,-2],[-10.6,4,-8.4,7],[-10.2,.1,-8.8,.8],[-2.1,-6.1,-1.1,-3.5],[4.3,-5.9,5,-3.7],[-2.9,5.8,-2.3,7.2],[5.2,6.9,12,8],[7.6,2.9,9.2,3.9],[10.9,.7,11.7,1.6],[8.7,-2.65,10.3,-1.9],[11.2,-6.4,11.8,-4.6]];function kf(n,e){for(let t of Q1)if(n>t[0]-.3&&n<t[2]+.3&&e>t[1]-.3&&e<t[3]+.3)return!0;return!1}function mg(){let n=fn.x,e=fn.y;return(Xt.KeyW||Xt.ArrowUp)&&(e=1),(Xt.KeyS||Xt.ArrowDown)&&(e=-1),(Xt.KeyA||Xt.ArrowLeft)&&(n=-1),(Xt.KeyD||Xt.ArrowRight)&&(n=1),[n,e]}function eS(n,e){let[t,i]=mg(),s=Math.min(1,Math.hypot(t,i)),r=_.player;if(kn&&s>.3&&(kn=null,Oe("#work").classList.add("hidden"),Di(r,lr),de("Stopped working.",0),ki()),!kn){if(s>.08){let a=s>.85||Xt.ShiftLeft,o=Te().player.energy<8,c=(a?6.5:3.2)*(o?.5:1)*s,l=Math.sin(Je.yaw),h=Math.cos(Je.yaw),u=-l*i+h*t,d=-h*i-l*t,f=Math.hypot(u,d)||1,g=r.position.x+u/f*c*n,b=r.position.z+d/f*c*n;kf(g,r.position.z)||(r.position.x=Xn(g,-340,620)),kf(r.position.x,b)||(r.position.z=Xn(b,-330,330));let m=Math.atan2(u,d)-r.rotation.y;m=Math.atan2(Math.sin(m),Math.cos(m)),r.rotation.y+=m*Math.min(1,n*12),rg+=n*(a?1.6:1),Ms(r,a?"run":"walk",rg),e-ag>(a?.28:.42)&&(ag=e,Tn.step(or(r.position)))}else Ms(r,"idle",e);r.position.y=or(r.position)?.3:0,Te().player.x=r.position.x,Te().player.z=r.position.z,Te().player.ry=r.rotation.y}}var Pt=0,gt={steer:0,gas:!1,brake:!1,cruise:!1,cruiseV:0,wheelId:null,a0:0,s0:0};function Gf(){let n=Rn==="play"&&lt&&It!==2&&Ne.tctl==="wheel";if(document.body.classList.toggle("wheelpad",n),Oe("#drivepad").classList.toggle("hidden",!n),!n)return;let e=Te().tractor,t=e.hitch&&e.hitch!=="trailer";Oe("#lowerbtn").classList.toggle("hidden",!t),Oe("#lowerbtn").classList.toggle("on",!!e.lowered),Oe("#lowerbtn").innerHTML=t?e.lowered?`\u2B06 Raise<small>${Jt[e.hitch].name.split(" ")[0]}</small>`:`\u2B07 Lower<small>${Jt[e.hitch].name.split(" ")[0]}</small>`:"",Oe("#cruisebtn").classList.toggle("on",gt.cruise)}function Lf(n){let e=Oe("#wheel").getBoundingClientRect();return Math.atan2(n.clientY-(e.top+e.height/2),n.clientX-(e.left+e.width/2))}function tS(){let n=Oe("#wheel");n.addEventListener("pointerdown",t=>{t.stopPropagation(),gt.wheelId=t.pointerId,gt.a0=Lf(t),gt.s0=gt.steer;try{n.setPointerCapture(t.pointerId)}catch{}}),n.addEventListener("pointermove",t=>{if(t.pointerId!==gt.wheelId)return;let i=Lf(t)-gt.a0;i=Math.atan2(Math.sin(i),Math.cos(i)),gt.steer=Xn(gt.s0+i/(Math.PI*.75),-1,1),Math.abs(i)>1.2&&(gt.a0=Lf(t),gt.s0=gt.steer)});let e=t=>{t.pointerId===gt.wheelId&&(gt.wheelId=null)};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e);for(let t of document.querySelectorAll("[data-pedal]")){let i=t.dataset.pedal,s=r=>{gt[i]=r,t.classList.toggle("on",r)};t.addEventListener("pointerdown",r=>{r.preventDefault(),s(!0);try{t.setPointerCapture(r.pointerId)}catch{}});for(let r of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(r,()=>s(!1))}}tS();location.hash==="#debug"&&(window.__g={G:tu,W:_,drv:gt,keys:Xt,runAction:n=>Yf(n)});function nS(n){let e=Te().tractor,[t,i]=mg(),s=e.lowered&&e.hitch?Jt[e.hitch].speed:e.hitch==="trailer"?7:8.5,r=Xt.KeyW||Xt.KeyS||Xt.KeyA||Xt.KeyD||Xt.ArrowUp||Xt.ArrowDown||Xt.ArrowLeft||Xt.ArrowRight;Ne.tctl==="wheel"&&!r?(gt.wheelId===null&&(gt.steer*=Math.exp(-n*2.5)),t=gt.steer,e.fuel<=0&&(gt.gas=!1,gt.cruise=!1),gt.brake?(gt.cruise=!1,Pt>.3?Pt=Math.max(0,Pt-n*7):Pt+=(-.45*s-Pt)*Math.min(1,n*1.2)):gt.gas?(Pt+=(s-Pt)*Math.min(1,n*.9),gt.cruise&&(gt.cruiseV=Pt)):gt.cruise?Pt+=(Math.min(gt.cruiseV,s)-Pt)*Math.min(1,n*1.5):Pt*=Math.exp(-n*.9)):(e.fuel<=0&&(i=0),Pt+=(i*s-Pt)*Math.min(1,n*(Math.abs(i)>.05?1.2:2.5)),Xt.Space&&(Pt*=.85)),e.ry-=Pt*Math.tan(t*.62)/2.4*n;for(let l of _.tractor.userData.steer)l.rotation.y=-t*.55;if(Ne.tctl==="wheel"){let l=Oe("#wheel");l&&(l.style.transform=`rotate(${t*135}deg)`)}let a=e.x+Math.sin(e.ry)*Pt*n,o=e.z+Math.cos(e.ry)*Pt*n;kf(a,o)?Pt=0:(e.x=Xn(a,-340,620),e.z=Xn(o,-330,330)),Bi();for(let l of _.tractor.userData.wheels)l.rotation.x+=Pt*n/.8;let c=_.tractor.userData.driver;Ms(c,"idle",0),c.userData.legs.forEach(l=>l.rotation.x=-1.4),c.userData.arms.forEach(l=>l.rotation.x=-1.1),_.player.position.set(e.x,-50,e.z),Te().player.x=e.x-Math.cos(e.ry)*2,Te().player.z=e.z+Math.sin(e.ry)*2,e.lowered&&e.hitch&&Math.abs(Pt)>.4&&sS()}function gg(n){if(!lt)return;let e=Te().tractor,t=(Math.abs(Pt)>.3?e.lowered&&e.hitch?Jt[e.hitch].fuel:.06:.015)*n,i=e.fuel;e.fuel=Math.max(0,e.fuel-t),e.fuel===0&&i>0&&de("Tractor is out of diesel! Refuel at the farm drums or the petrol bunk.",3)}function Bi(){let n=Te().tractor;_.tractor.position.set(n.x,0,n.z),_.tractor.rotation.y=n.ry;for(let[e,t]of Object.entries(_.tractor.userData.impl))t.visible=n.hitch===e,e!=="trailer"&&e!=="harvester"&&(t.position.y=n.lowered?-.2:.3);_.tractor.userData.driver.visible=lt;for(let[e,t]of Object.entries(_.parked))t.visible=n.hitch!==e&&Pr(e)}function iS(){let n=Te().tractor,e=n.hitch==="harvester"?-2.8:2.6;return{x:n.x-Math.sin(n.ry)*e,z:n.z-Math.cos(n.ry)*e}}function xg(n,e){for(let t of Te().plots){if(n<t.x||n>t.x+kt||e<t.z||e>t.z+kt)continue;let i=kt/8,s=Math.floor((n-t.x)/i),r=Math.floor((e-t.z)/i);return s<0||s>7||r<0||r>7?null:{p:t,k:r*8+s}}return null}var og=0;function sS(){let n=Te().tractor,e=n.hitch,t=iS(),i=performance.now(),s=(o,c=2)=>{i-og>4e3&&(og=i,de(o,c))};if(!Pr(e))return n.lowered=!1,Bi(),s(`The ${Jt[e].name} rental is over. Rent again at the showroom or buy it.`);let r=xg(t.x,t.z),a=!1;if(Math.random()<.5&&e!=="sprayer"&&j0(t.x,t.z),r){let{p:o,k:c}=r;if(e==="cultivator"||e==="rotavator"){let l=Zo(o,c,e==="rotavator"?2:1);l==="crop"?s(`${o.name} has a standing crop \u2013 raise the implement!`):l||(a=!0,bs(o)>=.8&&!o._told&&(o._told=!0,de(`${o.name}: ploughed \u2013 ready to sow.`,1)))}else if(e==="seeddrill"){let l=n.hopper;if(!l.crop||l.kg<=0)s("The seed drill hopper is empty \u2013 fill it at the store.");else{let h=Zh(o,c,l.crop),u=Yh(qt[l.crop]);!h&&l.kg+1e-6>=u?(l.kg-=u,Jh(o,c,l.crop),a=!0):h&&h!=="Already sown."&&s(h)}}else if(e==="sprayer"){let l=n.boom;!l.chem||l.L<6?s("The boom sprayer tank is empty \u2013 fill it at the store."):(o.stage==="Growing"||o.stage==="Ready")&&o.sown[c]&&(o._spr=o._spr||[],o._spr[c]!==Ve()&&(o._spr[c]=Ve(),l.L-=6,jh(o)))}else e==="harvester"&&(Jo(o,c)>=0?a=!0:o.stage==="Growing"&&s(`${o.name} is not ready yet (${sn(o.growth)} grown).`));if(a){Fi();let l=eu();l&&de(`Job done! ${l.who} paid \u20B9${et(l.reward)}.`,1)}}if(e==="sprayer"&&n.boom.chem&&n.boom.L>=3){for(let o of Sg(t.x,t.z,4.5))if(o.obj._boom!==Ve()&&(o.obj._boom=Ve(),n.boom.L-=3,hf(o.obj,o.kind==="palm",n.boom.chem),n.boom.L<3))break}}function rS(n){Xt.KeyQ&&(Je.yaw+=n*1.8),Xt.KeyZ&&(Je.yaw-=n*1.8);let e=lt?_.tractor.position:_.player.position;if(It===1){let l=lt?2.6:or(e)?2:1.7;_.camera.position.set(e.x,l,e.z),_.camera.lookAt(e.x-Math.sin(Je.yaw)*Math.cos(Je.pitch-.3),l-Math.sin(Je.pitch-.3),e.z-Math.cos(Je.yaw)*Math.cos(Je.pitch-.3)),_.player.visible=!1;return}if(_.player.visible=!lt,lt&&Zt.id===null){let l=Te().tractor.ry+Math.PI-Je.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),Je.yaw+=l*Math.min(1,n*1.5)}let t=(lt?1.7:1)*Je.dist*(or(e)?.75:1),i=(l,h)=>_.roofs.find(u=>l>u.x0-.4&&l<u.x1+.4&&h>u.z0-.4&&h<u.z1+.4),s=i(e.x,e.z),r=l=>[e.x+Math.sin(Je.yaw)*Math.cos(Je.pitch)*l,1.6+Math.sin(Je.pitch)*l,e.z+Math.cos(Je.yaw)*Math.cos(Je.pitch)*l],[a,o,c]=r(t);for(let l=0;l<12;l++){let h=i(a,c);if(!h||h===s||o>h.y+6)break;t*=.8,[a,o,c]=r(t)}if(s&&(o=Math.min(o,s.y-.5)),or(e)&&!lt){let l=Math.min(1,...[[a,e.x,-11.5,11.5],[c,e.z,-7.5,7.5]].map(([h,u,d,f])=>h<d?(d-u)/(h-u):h>f?(f-u)/(h-u):1));l<1&&(a=e.x+(a-e.x)*l,c=e.z+(c-e.z)*l,o=Math.min(o,2.6))}_.camera.position.lerp(new C(a,o,c),Math.min(1,n*8)),_.camera.lookAt(e.x,1.4,e.z)}function aS(){_.camera.position.set(Je.mapX,Je.mapH,Je.mapZ+Je.mapH*.25),_.camera.lookAt(Je.mapX,0,Je.mapZ),_.player.visible=!lt}window.addEventListener("keydown",n=>{if(Xt[n.code]=!0,Rn==="play"&&(n.code==="Escape"&&vg(),!(Nt||Gi))){if(n.code==="KeyE"&&Dt&&!kn){let e=Tg(Dt),t=e.find(i=>i.cls.includes("primary"))||e[0];t&&Yf(t.id)}if(n.code==="KeyF"&&zf(),n.code==="KeyR"&&lt&&Ag(),n.code==="KeyC"&&bg(),n.code==="KeyM"&&ml(),n.code==="Tab"&&(n.preventDefault(),Vf("overview")),/^Digit[1-9]$/.test(n.code)){let e=Eg(),t=+n.code.slice(5)-1;e[t]&&ul(e[t])}}});window.addEventListener("keyup",n=>{Xt[n.code]=!1});window.addEventListener("wheel",n=>{Rn!=="play"||Nt||Gi||(It===2?Je.mapH=Xn(Je.mapH*(1+n.deltaY*.001),40,600):Je.dist=Xn(Je.dist*(1+n.deltaY*.001),2.5,40))},{passive:!0});var pl=()=>Oe("#touch");function oS(n){if(Rn!=="play"||Nt||Gi)return;let e=n.clientX,t=n.clientY;It!==2&&e<innerWidth*.4&&fn.id===null&&!(lt&&Ne.tctl==="wheel")?(fn.id=n.pointerId,fn.ox=e,fn.oy=t,fn.x=fn.y=0,_g(e,t,0,0)):Zt.id===null?(Zt.id=n.pointerId,Zt.x=e,Zt.y=t,Zt.sx=e,Zt.sy=t,Zt.t=performance.now()):(Or.d=Math.hypot(e-Zt.x,t-Zt.y),Or.id=n.pointerId);try{pl().setPointerCapture(n.pointerId)}catch{}}function lS(n){if(n.pointerId===fn.id){let e=60*Ne.ui,t=(n.clientX-fn.ox)/e,i=(n.clientY-fn.oy)/e,s=Math.hypot(t,i);s>1&&(t/=s,i/=s),fn.x=t,fn.y=-i,_g(fn.ox,fn.oy,t*e,i*e)}else if(n.pointerId===Zt.id){let e=n.clientX-Zt.x,t=n.clientY-Zt.y;if(Zt.x=n.clientX,Zt.y=n.clientY,It===2){let i=Je.mapH/innerHeight*1.2;Je.mapX-=e*i,Je.mapZ-=t*i}else Je.yaw-=e*.006*Ne.sens,Je.pitch=Xn(Je.pitch+t*.004*Ne.sens,-.2,1.35)}else if(n.pointerId===Or.id){let e=Math.hypot(n.clientX-Zt.x,n.clientY-Zt.y),t=Or.d/Math.max(20,e);Or.d=e,It===2?Je.mapH=Xn(Je.mapH*t,40,600):Je.dist=Xn(Je.dist*t,2.5,40)}}function yg(n){n.pointerId===fn.id&&(fn.id=null,fn.x=fn.y=0,Oe("#joy").style.display="none"),n.pointerId===Zt.id&&(Zt.id=null,It===2&&Math.hypot(n.clientX-Zt.sx,n.clientY-Zt.sy)<8&&performance.now()-Zt.t<400&&hS(n.clientX,n.clientY)),n.pointerId===Or.id&&(Or.id=null)}function _g(n,e,t,i){let s=Oe("#joy");s.style.display="block",s.style.left=n+"px",s.style.top=e+"px",Oe("#knob").style.transform=`translate(${t}px,${i}px)`}pl().addEventListener("pointerdown",oS);pl().addEventListener("pointermove",lS);pl().addEventListener("pointerup",yg);pl().addEventListener("pointercancel",yg);document.addEventListener("click",n=>{let e=n.target.closest("[data-act]");!e||e.disabled||(n.preventDefault(),Tn.click(),Yf(e.dataset.act,e))});document.addEventListener("input",n=>{let e=n.target.dataset.set;e&&(Ne[e]=+n.target.value,dg())});window.grameenBack=vg;function vg(){return Rn!=="play"?!1:Gi?(Kf(),!0):Nt?(Wf(),!0):kn?(kn=null,Oe("#work").classList.add("hidden"),Di(_.player,lr),ki(),!0):It===2?(ml(),!0):!1}function ml(){if(It===2)It=0,$f=null,_.ring.visible=!1;else{It=2;let n=lt?_.tractor.position:_.player.position;Je.mapX=n.x,Je.mapZ=n.z,Je.mapH=230}Kn()}function bg(){if(It===2)return ml();It=It===0?1:0,Oi()}var lg=new Ao,cS=new ti(new C(0,1,0),0);function hS(n,e){lg.setFromCamera(new ye(n/innerWidth*2-1,-(e/innerHeight)*2+1),_.camera);let t=new C;if(!lg.ray.intersectPlane(cS,t))return;let i=wg(t.x,t.z,4.5);$f=i,i?(_.ring.visible=!0,_.ring.position.set(i.obj.x,.15,i.obj.z)):_.ring.visible=!1,ki()}var Mg=[["Farmhouse",2,-13],["Garage / tractor",23.5,-7.5],["Stores",-13,-3],["Cattle shed",-24,-19],["Mosambi orchard",50,-10],["Mosambi pump",172,-10],["Oil palm",0,52],["Oil palm pump",190,50],["Leased land",-30,-100],["Neighbour fields",-100,-56],["Village",345,-58,Math.PI/2],["Rythu Vedika",436,-58,Math.PI/2]];function uS(n){let[e,t,i,s=0]=Mg[n],r=lt?_.tractor.position:_.player.position,a=Math.hypot(t-r.x,i-r.z),o=Math.round(a/(lt?6:1.3)/60)+1;if(Wn(o),lt){let c=Te().tractor;c.x=t,c.z=i-4,s&&(c.ry=-Math.PI/2),Bi(),gg(o)}else _.player.position.set(t,0,i);Te().player.x=t,Te().player.z=i,Je.yaw=lt?Te().tractor.ry+Math.PI:s,ml(),de(`Travelled to ${e} (${o} min).`,0)}var sr=null;function dS(n){if(!sr){sr={};for(let e of Te().palms){let t=Math.round((e.z-60)/7.8);(sr[t]=sr[t]||[]).push(e)}}return[...sr[n-1]||[],...sr[n]||[],...sr[n+1]||[]]}function Sg(n,e,t){let i=[];for(let s of Te().mos)(s.x-n)**2+(s.z-e)**2<t*t&&i.push({kind:"mos",obj:s});for(let s of dS(Math.round((e-60)/7.8)))(s.x-n)**2+(s.z-e)**2<t*t&&i.push({kind:"palm",obj:s});return i}function wg(n,e,t){let i=null,s=t*t;for(let r of Sg(n,e,t)){let a=(r.obj.x-n)**2+(r.obj.z-e)**2;a<s&&(s=a,i=r)}return i}var fS=["fruit","opc","yard","fuel","rack","diesel","store","dealer","kirana"];function pS(){if(It===2){Dt=$f,ou(null);return}let n=lt?_.tractor.position:_.player.position,e=null,t=1e9,i=a=>{var o;return a?a.kind+(a.obj&&(a.obj.id||""))+((o=a.k)!=null?o:"")+(a.id||""):""};if(lt){for(let[c,l]of Object.entries(_.anchors)){let h=Math.hypot(l.x-n.x,l.z-n.z);h<11&&h<t&&fS.includes(c)&&(t=h,e={kind:"anchor",id:c,obj:l})}let a=e||{kind:"tractor"},o=i(a)!==i(Dt);Dt=a,_.ring.visible=!1,ou(null),o&&ki();return}for(let[a,o]of Object.entries(_.anchors)){let c=Math.hypot(o.x-n.x,o.z-n.z);c<2.6&&c<t&&(t=c,e={kind:"anchor",id:a,obj:o})}if(As.family){let a=As.family.position,o=Math.hypot(a.x-n.x,a.z-n.z);o<2.4&&o<t&&(t=o,e={kind:"family",obj:As.family})}let s=Math.hypot(_.tractor.position.x-n.x,_.tractor.position.z-n.z);if(s<3.5&&s<t&&(t=s,e={kind:"tractor",obj:_.tractor}),e||(e=wg(n.x,n.z,3.2)),!e){let a=xg(n.x,n.z);a&&(e={kind:"tile",obj:a.p,k:a.k})}let r=i(e)!==i(Dt);kn&&r||(Dt=e,Dt&&(Dt.kind==="mos"||Dt.kind==="palm")?(_.ring.visible=!0,_.ring.position.set(Dt.obj.x,.12,Dt.obj.z)):_.ring.visible=!1,ou(Dt&&Dt.kind==="tile"?Dt.obj:null,Dt&&Dt.k),r&&!kn&&ki())}var Eg=()=>Object.keys(rs).filter(n=>Te().tools[n]);function ul(n){lr=n,Di(_.player,n==="hands"?null:n),gl(),ki()}function ar(n){let e=Te().carry;return n==="can"?`${e.water.toFixed(0)} L`:n==="bag"?e.fert.id?`${e.fert.kg.toFixed(1)}kg ${Xe[e.fert.id].name.split(" ")[0]}`:"empty":n==="seedbag"?e.seed.crop?`${e.seed.kg.toFixed(1)} ${qt[e.seed.crop].name}`:"empty":n==="sprayer"?e.spray.chem?`${e.spray.L.toFixed(0)} L`:"empty":""}function gl(){Rn==="play"&&(Oe("#toolbar").classList.toggle("hidden",lt||It===2),Oe("#toolbar").innerHTML=Eg().map(n=>`<button class="tool ${lr===n?"on":""}" data-act="tool:${n}" title="${rs[n].name}"><span>${rs[n].icon}</span><small>${ar(n)||rs[n].name.split(" ")[0]}</small></button>`).join(""))}function tn(n,e,t,i,s,r,a){if(Te().player.energy<s){de("!You are too tired. Eat a meal, have chai or sleep.",2);return}t&&rs[t]&&t!=="hands"?Di(_.player,t):Di(_.player,null),kn={label:n,secs:e,t:0,anim:t,mins:i,energy:s,fn:r,sound:a,tick:0},Oe("#work").classList.remove("hidden"),Oe("#actions").innerHTML=""}function mS(n,e){let t=kn;if(t.t+=n,Dt&&(Dt.kind==="mos"||Dt.kind==="palm")){let i=Dt.obj.x-_.player.position.x,s=Dt.obj.z-_.player.position.z;_.player.rotation.y=Math.atan2(i,s)}if(Ms(_.player,t.anim||"hands",e),t.sound&&e-t.tick>.55&&(t.tick=e,Tn[t.sound]&&Tn[t.sound]()),Oe("#work").innerHTML=`<b>${t.label}</b><span class="bar wide"><i style="width:${Math.min(100,t.t/t.secs*100)}%"></i></span><small>move to stop</small>`,t.t>=t.secs){kn=null,Oe("#work").classList.add("hidden"),Te().player.energy=Math.max(0,Te().player.energy-t.energy),Wn(t.mins);let i=t.fn();i&&de(i,0);let s=eu();s&&de(`Job done! ${s.who} paid \u20B9${et(s.reward)}.`,1),Di(_.player,lr==="hands"?null:lr),tr(!1),nr(!1),Fi(),rr(),qf(),Kn()}}var Ie=(n,e,t="")=>({id:n,label:e,cls:t});function Tg(n){if(!n)return[];let e=Te(),t=e.carry,i=c=>!!e.tools[c],s=(c,l,h,u)=>Ie(c,`${rs[l]?rs[l].icon+" ":""}${h}`,(lr===l||u?"primary":"")+(i(l)||l==="hands"?"":" dim"));if(n.kind==="mos"||n.kind==="palm"){if(It===2)return[Ie("inspect","Details")];let c=n.obj,l=[];return n.kind==="mos"&&Ys(c)&&l.push(Ie("mharvest",`\u270B Pick fruit (${c.fruits})`,"primary")),n.kind==="palm"&&c.ripe.length&&l.push(s("pharvest","pole",`Cut ${c.ripe.length} ripe bunch${c.ripe.length>1?"es":""}`,!0)),l.push(s("pour","can",`Pour water (${t.water.toFixed(0)} L)`),s("weed","hoe","Weed the basin")),l.push(s("fert","bag",t.fert.id?`Apply ${Xe[t.fert.id].name.split(" ")[0]}`:"Fertilize (bag empty)")),i("sprayer")&&l.push(s("tspray","sprayer",t.spray.chem?`Spray ${Xe[t.spray.chem].name.split(" ")[0]}`:"Spray (tank empty)")),l.push(Ie("inspect","Details")),cg(l)}if(n.kind==="tile"){let c=n.obj,l=n.k,h=[],u=c.stage==="Growing"||c.stage==="Ready",d=c.owner!=="nbr";return!u&&c.soil[l]<1&&h.push(s("dig","hoe","Dig this patch")),c.soil[l]>=1&&!c.sown[l]&&c.stage!=="Ready"&&h.push(s("sowtile","seedbag",t.seed.crop?`Sow ${qt[t.seed.crop].name}`:"Sow (seed bag empty)")),c.stage==="Ready"&&c.sown[l]&&!c.cut[l]&&h.push(s("reap","sickle","Harvest this patch",!0)),c.stage==="Growing"&&(h.push(s("hoeweed","hoe","Hoe out weeds")),t.fert.id==="urea"&&h.push(s("topdress","bag","Top-dress urea")),i("sprayer")&&h.push(s("pspray","sprayer","Spray patch"))),h.push(s("fillcanal","can","Fill can from the channel")),d&&(!u&&bs(c)<.8&&h.push(Ie("hiretill",`Hire tilling \u20B9${et(un.tillService*c.acres)}`)),c.stage==="Ready"&&h.push(Ie("hireharvest",`Hire 6 for harvest \u20B9${et(6*un.wage)}`))),h.push(Ie("plotinfo",d?"Field details":"Whose field?")),cg(h)}if(n.kind==="family")return[Ie("talk","\u{1F4AC} Talk to Sujatha","primary"),Ie("askmeal","\u{1F35B} Ask for a meal")];if(n.kind==="tractor"){if(lt){let c=[Ie("exit","Get out")];return e.tractor.hitch&&e.tractor.hitch!=="trailer"&&Ne.tctl!=="wheel"&&c.unshift(Ie("lower",e.tractor.lowered?`Raise ${Jt[e.tractor.hitch].name.split(" ")[0]}`:`Lower ${Jt[e.tractor.hitch].name.split(" ")[0]} \u2013 start work`,"primary")),c}return[Ie("drive","\u{1F69C} Drive tractor","primary"),Ie("tinfo","Tractor info")]}let r=n.id,a=(c,l,h=14)=>Math.hypot(_.tractor.position.x-c,_.tractor.position.z-l)<h,o=c=>lt?[...c,Ie("exit","Get out"),...e.tractor.hitch&&e.tractor.hitch!=="trailer"&&Ne.tctl!=="wheel"?[Ie("lower",e.tractor.lowered?"Raise implement":"Lower implement")]:[]]:c;if(r==="bed")return[Ie("sleep","Sleep till 6 AM (save)","primary"),Ie("nap","Nap 2 hours")];if(r==="stove")return[Ie("cook","Cook a meal (1 groceries)","primary")];if(r==="wardrobe")return[Ie("dlg:wardrobe","Change clothes","primary")];if(r==="computer")return[Ie("panel:overview","Open farm office","primary")];if(r==="tv")return[Ie("tv","\u{1F4FA} Watch Rythu news (30 min)","primary")];if(r==="pooja")return[Ie("pooja",e.poojaDay===Ve()?"\u{1FA94} Deepam is lit":"\u{1FA94} Light the deepam","primary")];if(r==="swing")return[Ie("swing","\u{1F60C} Sit on the uyyala (30 min)","primary")];if(r==="fridge")return[Ie("fridge","\u{1F95B} Drink buttermilk","primary")];if(r==="tap_house"||r.startsWith("cistern_"))return[Ie("fillcan",`\u{1FAA3} Fill water can (${t.water.toFixed(0)}/15 L)`,"primary")];if(r==="cattle")return[Ie("milk",e.milked===Ve()?"Already milked today":"\u{1F95B} Milk the buffalo","primary"),Ie("feed","\u{1F33E} Feed fodder")];if(r==="store"){let c=[],l=e.tractor;return a(-15.6,0)&&l.hitch==="trailer"&&c.push(Ie("loadtrailer",`Load produce into trailer (${Ra().toFixed(0)}/${Fh} kg)`,"primary"),Ie("unloadtrailer","Unload trailer to store")),a(-15.6,0)&&l.hitch==="seeddrill"&&c.push(Ie("dlg:filldrill",`Fill seed drill (${l.hopper.kg.toFixed(0)} ${l.hopper.crop?qt[l.hopper.crop].name:""})`,"primary")),a(-15.6,0)&&l.hitch==="sprayer"&&c.push(Ie("dlg:fillboom",`Fill boom sprayer (${l.boom.L.toFixed(0)} L)`,"primary")),lt||(c.push(Ie("dlg:fillbag","\u{1F45C} Fill fertilizer bag",c.length?"":"primary"),Ie("dlg:fillseed","\u{1F331} Fill seed bag")),e.tools.sprayer&&c.push(Ie("dlg:fillspray","\u{1F4A8} Fill knapsack sprayer")),c.push(Ie("panel:store","Check stores"))),o(c)}if(r==="diesel")return o([Ie("refuel","Fill tractor from the drums","primary")]);if(r==="rack"){if(!a(26.5,-.6,13))return[Ie("noop","Bring the tractor here to hitch")];let c=[],l=e.tractor;l.hitch&&c.push(Ie("unhitch",`Unhitch ${Jt[l.hitch].name}`));for(let h of Object.keys(Jt))h!==l.hitch&&Pr(h)&&c.push(Ie(`hitch:${h}`,`Hitch ${Jt[h].name}`,"primary"));return c.length||c.push(Ie("noop","No implements \u2013 buy or rent at the showroom")),o(c)}if(r.startsWith("pump_")){let c=r.slice(5),l=e.pumps[c],h=[];return l.broken?h.push(Ie(`repair:${c}`,`Call mechanic \u20B9${et(un.pumpRepair)}`,"primary")):h.push(Ie(`pump:${c}`,l.on?"\u23F9 Press STOP":"\u25B6 Press START","primary")),h.push(Ie(`pumppanel:${c}`,"Timer settings\u2026")),h}if(r.startsWith("valve_"))return[Ie(`valve:${r}`,uu(r)?"Close the valve":"Open the valve","primary")];if(r.startsWith("gate_")){let c=e.plots[+r.slice(5)];return[Ie(`gate:${r.slice(5)}`,c.gate?"Close canal gate":"Open canal gate","primary"),Ie("fillcanal","\u{1FAA3} Fill water can from canal")]}return r==="fruit"?o([Ie("sellat:fruit","Sell mosambi\u2026","primary")]):r==="opc"?o([Ie("sellat:opc","Sell oil palm FFB\u2026","primary")]):r==="yard"?o([Ie("sellat:yard","Sell grain & crops\u2026","primary")]):r==="fert"?[Ie("shop:fert","Buy fertilizer, seed, pesticide, tools\u2026","primary")]:r==="kirana"?o([Ie("shop:kirana","Buy groceries\u2026","primary"),Ie("sellat:dairy","Sell milk (dairy point)")]):r==="fuel"?o([Ie("fuelup","Fill tractor tank","primary"),Ie("shop:fuel","Buy diesel for the farm drums\u2026")]):r==="dealer"?o([Ie("dealer","Machinery \u2013 buy or rent\u2026","primary"),Ie("dlg:paint","Paint the tractor\u2026")]):r==="bank"?[Ie("panel:finance","Bank: loans & accounts","primary")]:r==="labour"?[Ie("panel:labour","Hire workers\u2026","primary")]:r==="vedika"?[Ie("dlg:jobs","Job board (neighbour fields)","primary"),Ie("advice","Ask the agriculture officer")]:r==="chai"?[Ie("chai","\u2615 Have a chai \u20B915","primary")]:[]}function cg(n){return n.sort((e,t)=>(t.cls.includes("primary")?1:0)-(e.cls.includes("primary")?1:0))}function uu(n){let e=Te();return n==="valve_mos"?e.pumps.mos.valves[0]:e.pumps.palm.valves[+n.slice(-1)]}var is=n=>Te().tools[n]?!0:(de(`!You don't have a ${rs[n].name}. Buy one at the fertilizer shop.`,2),!1);function Yf(n){let[e,t]=n.split(/:(.*)/s),i=Te(),s=Dt;switch(e){case"new":{let r=(Oe("#farmname").value||"Grameen Farm").trim();If(!0,r);return}case"load":If(!1,"",+t);return;case"quality":Ne.quality=+t,Ia(),_.renderer&&de("Graphics quality applies after restarting the app.",0),Rn==="menu"?hu():An();return;case"noop":return;case"tool":ul(t);return;case"farm":Vf("overview");return;case"map":ml();return;case"cam":bg();return;case"speed":Ne.speed=+t,Ia(),Oi();return;case"panel":Vf(t);return;case"tab":Nt=t,An();return;case"close":Wf();return;case"closedlg":Kf();return;case"travel":uS(+t);return;case"drive":case"exit":zf();return;case"lower":Ag();return;case"tinfo":nn("Tractor \u2013 45 HP",wS());return;case"inspect":nn(s.kind==="mos"?`Mosambi ${s.obj.id}`:`Oil palm ${s.obj.id}`,SS(s));return;case"mharvest":tn(`Picking mosambi from ${s.obj.id}`,4,"pick",45,10,()=>{let r=Wh(s.obj);return r?`Picked ${r.fruits} fruit = ${r.kg.toFixed(1)} kg (A ${r.a.toFixed(0)} \xB7 B ${r.b.toFixed(0)} \xB7 C ${r.c.toFixed(0)} kg) \u2192 crates at the store.`:"Nothing to pick."},"pick");return;case"pharvest":if(!is("pole"))return;tn(`Cutting bunches on ${s.obj.id}`,4.5,"pole",15,7,()=>{let r=qh(s.obj);return Tn.thud(),r?`Cut ${r.bunches} bunch(es) = ${r.kg.toFixed(1)} kg FFB \u2192 produce store. Sell within a day!`:"No ripe bunches."},"chop");return;case"pour":if(!is("can"))return;if(i.carry.water<15)return de("!The can is empty. Fill it at a tap, cistern or the canal.",2);tn("Watering the basin",2.2,"can",8,2,()=>(i.carry.water-=15,s.kind==="mos"?Vh(s.obj,15):Xh(s.obj,15),`Poured 15 L. Soil water now ${sn(s.obj.moisture)}.`),"pour");return;case"weed":if(!is("hoe"))return;tn("Weeding the basin",3.2,"hoe",20,5,()=>{let r=s.obj.weeds;return s.obj.weeds=0,`Basin weeded (weeds ${r.toFixed(0)}% \u2192 0%).`},"hoe");return;case"fert":if(!is("bag"))return;if(!i.carry.fert.id||i.carry.fert.kg<=0)return de("!The fertilizer bag is empty \u2013 fill it at the store.",2);tn("Applying fertilizer in a ring",2.2,"bag",5,2,()=>lf(s.obj,s.kind==="palm"),"sow");return;case"tspray":if(!is("sprayer"))return;if(!i.carry.spray.chem)return de("!The knapsack sprayer is empty \u2013 fill it at the store.",2);tn("Spraying the tree",2.8,"sprayer",8,3,()=>cf(s.obj,s.kind==="palm"),"spray");return;case"dig":if(!is("hoe"))return;tn("Digging the patch with the hoe",3.5,"hoe",45,6,()=>(Zo(s.obj,s.k,1),`Patch dug (${sn(bs(s.obj))} of ${s.obj.id} ploughed). A tractor does this 30\xD7 faster.`),"hoe");return;case"hoeweed":if(!is("hoe"))return;tn("Hoeing out weeds",3,"hoe",30,5,()=>(df(s.obj),`Weeds in ${s.obj.id}: ${s.obj.weeds.toFixed(0)}%.`),"hoe");return;case"sowtile":{if(!is("seedbag"))return;let r=i.carry.seed;if(!r.crop)return de("!The seed bag is empty \u2013 fill it at the input store.",2);let a=Zh(s.obj,s.k,r.crop);if(a)return de("!"+a,2);let o=Yh(qt[r.crop]);if(r.kg+1e-6<o)return de(`!Not enough seed in the bag (need ${o.toFixed(2)}).`,2);tn(`Sowing ${qt[r.crop].name} by hand`,2.6,"seedbag",20,3,()=>(r.kg-=o,Jh(s.obj,s.k,r.crop),r.kg<.001&&(r.crop=null),`Sown. ${sn(Dr(s.obj))} of ${s.obj.id} sown.`),"sow");return}case"reap":if(!is("sickle"))return;tn("Cutting the crop with the sickle",3.8,"sickle",50,7,()=>{var o;let r=((o=qt[s.obj.crop])==null?void 0:o.name)||"",a=Jo(s.obj,s.k);return a>0?`Harvested ${a.toFixed(0)} kg ${r} \u2192 store.`:a===0?"Cut and stacked for the neighbour.":"Nothing to cut."},"cut");return;case"topdress":tn("Broadcasting urea",2,"bag",10,2,()=>i.carry.fert.kg<.703125?"!Bag is empty.":(i.carry.fert.kg-=.703125,ff(s.obj,.703125),`Top-dressed ${.703125.toFixed(1)} kg urea. Field N ${s.obj.n.toFixed(0)}.`),"sow");return;case"pspray":tn("Spraying the crop",2.5,"sprayer",15,3,()=>{let r=i.carry.spray;return!r.chem||r.L<4?"!Sprayer tank empty.":(r.L-=4,jh(s.obj),r.L<1&&(r.chem=null),`Sprayed. Pest pressure ${s.obj.pest.toFixed(0)}%.`)},"spray");return;case"plotinfo":nn(s.obj.name,MS(s.obj));return;case"hiretill":{let r=s.obj;if(!jn(un.tillService*r.acres,"Leased land",`Tilling service ${r.id}`))return de("!Not enough cash.",2);Wn(120);for(let a=0;a<64;a++)Zo(r,a,1);r._told=!0,Fi(),de(`A hired tractor ploughed ${r.name}. Ready to sow.`,1),ki();return}case"hireharvest":{let r=s.obj,a=6*un.wage;if(!jn(a,"Leased land",`Harvest labour ${r.id}`))return de("!Not enough cash for harvest wages.",2);Wn(240);let o=0;for(let c=0;c<64;c++){let l=Jo(r,c);l>0&&(o+=l)}Fi(),de(`The crew harvested ${o.toFixed(0)} kg \u2192 store.`,1),Kn();return}case"sleep":{let r=yi(),a=Math.round((r>=6?30-r:6-r)*60);Wn(a),i.player.energy=Math.min(100,40+a/60*9),tr(!1),nr(!1),Fi(),fl(),de(`Slept ${Math.round(a/60)} hours. Game saved. ${Jn(Ve())}.`,1),Kn();return}case"nap":Wn(120),i.player.energy=Math.min(100,i.player.energy+20),Kn(),de("Napped for 2 hours.",0);return;case"cook":if(ft("groceries")<1)return de("!No groceries. Buy some at the kirana store in the village.",2);tn("Cooking rice, dal and curry",3,"hands",40,0,()=>(Un("groceries",1),i.player.food=Math.min(100,i.player.food+55),i.player.energy=Math.min(100,i.player.energy+10),"Ate a hot meal. Food +55."));return;case"askmeal":if(!Un("groceries",1))return de('Sujatha: "There is nothing in the kitchen \u2013 please bring groceries from the kirana."',2);Wn(30),i.player.food=Math.min(100,i.player.food+60),i.player.energy=Math.min(100,i.player.energy+12),de("Sujatha served jonna rotte, pappu and pachi pulusu. Food +60.",1),Oi();return;case"talk":nn("Sujatha",`<p>${vS()}</p>`);return;case"fillcan":case"fillcanal":if(!is("can"))return;if(e==="fillcanal"&&s.kind==="tile"&&!(s.obj.gate&&es()))return de("!No water in the field channel \u2013 open the canal gate on a flowing day, or use a tap or cistern.",2);tn("Filling the water can",1.5,"can",3,0,()=>(i.carry.water=15,"Can full: 15 L."),"pour");return;case"milk":if(i.milked===Ve())return de("The buffalo was already milked today.",0);tn("Milking the buffalo",3.5,"hands",25,3,()=>{i.milked=Ve();let r=5+(i.fedDay>=Ve()-1?3:0);return Mn("milk",r),Tn.moo(),`Milked ${r} L. Sell it at the dairy point (kirana) \u2013 it sours in a day.`});return;case"feed":tn("Feeding fodder",2,"hands",10,2,()=>(i.fedDay=Ve(),"The cattle are fed. Well-fed buffalo give more milk."));return;case"refuel":{let r=60-i.tractor.fuel,a=Math.min(r,ft("diesel"));if(Math.hypot(_.tractor.position.x-17.6,_.tractor.position.z)>12)return de("!Park the tractor next to the drums first.",2);if(a<=0)return de(r<=0?"Tank is full.":"!No diesel in the drums.",2);Un("diesel",a),i.tractor.fuel+=a,de(`Filled ${a.toFixed(1)} L. Tank ${i.tractor.fuel.toFixed(0)} L.`,1),Oi();return}case"fuelup":{let r=60-i.tractor.fuel;if(Math.hypot(_.tractor.position.x-_.anchors.fuel.x,_.tractor.position.z-_.anchors.fuel.z)>14)return de("!Bring the tractor to the pump.",2);if(r<=0)return de("Tank is full.",0);if(!jn(r*Xe.diesel.buy,"General",`Diesel ${r.toFixed(0)} L (tractor)`))return de("!Not enough cash.",2);i.tractor.fuel=60,de(`Filled ${r.toFixed(1)} L diesel.`,1),Oi();return}case"hitch":i.tractor.hitch=t,i.tractor.lowered=!1,Bi(),Tn.thud(),de(`Hitched the ${Jt[t].name}. ${t==="trailer"?"Load produce at the store.":"Lower it with the green button when you are on the field."}`,1),Kn();return;case"unhitch":i.tractor.hitch=null,i.tractor.lowered=!1,Bi(),Tn.thud(),Kn();return;case"loadtrailer":{let r=pf();de(r>0?`Loaded ${r.toFixed(0)} kg into the trailer. Drive to the village to sell.`:"Nothing to load (or the trailer is full).",r>0?1:0),Wn(Math.ceil(r/100)*2),rr(),Kn();return}case"unloadtrailer":{let r=mf();de(`Unloaded ${r.toFixed(0)} kg into the store.`,0),rr(),Kn();return}case"pump":{let r=i.pumps[t];r.on=!r.on,Tn.switch(),r.on&&!i.power?de("Power cut \u2013 the motor will start when power returns.",2):de(r.on?"Motor started.":r.auto?`Motor stopped (the timer still runs ${r.t0}:00\u2013${r.t1}:00).`:"Motor stopped.",0),ki();return}case"repair":if(!jn(un.pumpRepair,t==="mos"?"Mosambi":"Oil palm","Pump motor rewinding"))return de("!Not enough cash.",2);Wn(180),i.pumps[t].broken=!1,de("The mechanic rewound the motor. Pump works again.",1),ki();return;case"pumppanel":nn(t==="mos"?"Mosambi pump \u2013 starter panel":"Oil palm pump \u2013 starter panel",Hf(t));return;case"pset":{let[r,a,o]=t.split("|"),c=i.pumps[r];a==="auto"?c.auto=!c.auto:c[a]=(c[a]+ +o+24)%24,ss(Hf(r));return}case"valve":tn("Turning the valve wheel",1.6,"hands",3,1,()=>{if(t==="valve_mos")i.pumps.mos.valves[0]=!i.pumps.mos.valves[0];else{let r=+t.slice(-1);i.pumps.palm.valves[r]=!i.pumps.palm.valves[r]}return uu(t)?"Valve opened \u2013 water flows to this block when the pump runs.":"Valve closed."});return;case"gate":tn("Lifting the canal gate",2,"hands",5,2,()=>{let r=i.plots[+t];return r.gate=!r.gate,Fi(),r.gate?Ko()?`${r.id} gate open. Water flows on your warabandi days.`:"Gate open, but the canal is closed this month.":`${r.id} gate closed.`});return;case"sellat":nn({fruit:"Fruit Centre",opc:"Oil Palm Collection Centre",yard:"Market Yard",dairy:"Dairy collection point"}[t],Ff(t));return;case"sellc":{let[r,a]=t.split("|"),o=gf(r);o&&de(`Sold from the trailer for \u20B9${et(o.net)} (no transport charge).`,1),ss(Ff(a)),rr();return}case"sells":{let[r,a]=t.split("|"),o=ft(r),c=el(r,o,!0);if(c){let l=o*un.transportPerKg;ji(-l,Xe[r].ent||"General","Auto-rickshaw transport"),de(`Sold ${o.toFixed(0)} ${Xe[r].unit} for \u20B9${et(c.net-l)} after \u20B9${et(l)} auto transport.`,1)}ss(Ff(a)),rr();return}case"sellgate":{let r=ft(t),a=el(t,r,!1);a&&de(`Trader paid \u20B9${et(a.net)} at the farm gate.`,1),An(),rr();return}case"shop":nn({kirana:"Kirana Store",fuel:"Petrol Bunk",fert:"Fertilizer, Seeds & Tools"}[t],Uf(t));return;case"buy":{let[r,a,o]=t.split("|");de(xf(r,+a),0),ss(Uf(o));return}case"buytool":{let r=rs[t];if(i.tools[t])return;if(!jn(r.price,"General",`Bought ${r.name}`))return de("!Not enough cash.",2);i.tools[t]=1,de(`Bought a ${r.name}. It is on your tool bar.`,1),ss(Uf("fert")),gl();return}case"dealer":nn("Tractor Showroom & Custom Hiring Centre",Of());return;case"buymach":{let r=Jt[t];if(i.machines[t])return;if(!jn(r.price,"General",`Bought ${r.name}`))return de(`!Need \u20B9${et(r.price)}. Take a loan at the bank.`,2);i.machines[t]=!0,Bi(),de(`${r.name} delivered to your implement rack at the garage.`,1),ss(Of());return}case"rentmach":{let r=Jt[t];if(Pr(t))return;if(!jn(r.rent,"General",`Rented ${r.name} for the day`))return de("!Not enough cash.",2);i.rentals[t]=Ve(),Bi(),de(`${r.name} rented until midnight \u2013 it is waiting at your implement rack.`,1),ss(Of());return}case"loan":_f(+t),An();return;case"repay":vf(+t),An();return;case"hire":{let r=Oe("#hjob").value,a=+Oe("#hn").value,o=+Oe("#hd").value;yf(r,a,o),An();return}case"takejob":{let r=i.jobs.find(a=>a.id===t);r&&(r.taken=!0,de(`Accepted: ${r.title}. Due ${Jn(r.due)}.`,1)),Gi&&ss(jf()),Nt&&An();return}case"advice":nn("Agriculture Extension Officer (AEO)",ES());return;case"chai":if(!jn(15,"Household","Chai"))return;Wn(15),i.player.energy=Math.min(100,i.player.energy+8),de(bS(),0),Oi();return;case"dlg":gS(t);return;case"fill":xS(t);return;case"wear":{let[r,a]=t.split("|");i.custom[r]=+a,hl(),Gi&&ss(Jf()),Nt&&An();return}case"paint":{let r=+t;if(i.custom.tractor===r)return;if(!jn(6e3,"General","Tractor repainting"))return de("!Painting costs \u20B96,000.",2);i.custom.tractor=r,hl(),de("The workshop repainted your tractor.",1),ss(Cg());return}case"housepaint":{if(i.custom.walls===+t)return;if(!jn(9e3,"Household","House painting"))return de("!Painting the house costs \u20B99,000.",2);i.custom.walls=+t,hl(),de("The painters finished \u2013 the house looks new!",1),An();return}case"signname":{let r=(Oe("#signin").value||i.name).trim().slice(0,24);i.custom.sign=r,hl(),de("New farm name board painted.",1),An();return}case"solar":if(i.upgrades.solar)return;if(!jn(185e3,"General","Solar pump panels (after PM-KUSUM subsidy)"))return de("!Need \u20B91,85,000 (after subsidy).",2);i.upgrades.solar=!0,de("Solar panels installed: your pumps run 9 AM\u20134 PM even in power cuts.",1),An();return;case"audio":t==="music"?Ne.music=!Ne.music:t==="sfx"?Ne.sfx=!Ne.sfx:(Ne.music&&Ne.sfx?Ne.music=!1:Ne.sfx?Ne.sfx=!1:Ne.music=Ne.sfx=!0,de(Ne.music?"Music and sounds on.":Ne.sfx?"Music off \u2013 sounds on.":"All sound off.",0)),dg(),Rn==="menu"?hu():(An(),Oi());return;case"tctl":Ne.tctl=Ne.tctl==="wheel"?"joy":"wheel",Ia(),Gf(),An(),de(Ne.tctl==="wheel"?"Tractor: steering wheel and pedals.":"Tractor: joystick.",0);return;case"cruise":gt.cruise=!gt.cruise,gt.cruiseV=Math.abs(Pt)>.5?Pt:Te().tractor.lowered&&Te().tractor.hitch?Jt[Te().tractor.hitch].speed:4,Gf();return;case"tv":_.tvOn=!0,Wn(30),i.player.energy=Math.min(100,i.player.energy+3),nn("T-News Telangana \xB7 Rythu programme",TS());return;case"pooja":if(i.poojaDay===Ve())return de("The deepam is already burning today.",0);tn("Lighting the deepam and praying",2.5,"hands",10,0,()=>(i.poojaDay=Ve(),i.player.energy=Math.min(100,i.player.energy+6),Tn.pick(),"You lit the deepam. A calm start \u2013 energy +6."));return;case"swing":_.swing.userData.push=!0,tn("Resting on the uyyala",3,"idle",30,0,()=>(i.player.energy=Math.min(100,i.player.energy+12),"Rested on the swing for half an hour. Energy +12."));return;case"fridge":ft("milk")>=.5?(Un("milk",.5),i.player.food=Math.min(100,i.player.food+12),i.player.energy=Math.min(100,i.player.energy+5),de("Cold majjiga (buttermilk) with curry leaves and ginger. Food +12.",1)):(i.player.energy=Math.min(100,i.player.energy+2),de("Only cold water \u2013 milk the buffalo for buttermilk.",0)),Wn(5),Oi();return;case"sens":Ne.sens=Xn(+(Ne.sens+ +t).toFixed(1),.4,2.5),Ia(),An();return;case"save":Rg(+t),An();return;case"loadslot":If(!1,"",+t);return;case"quit":fl(),Wf(),lt&&zf(),hu();return;case"uisize":Ne.ui=Xn(+(Ne.ui+ +t).toFixed(2),.7,1.5),Ia(),document.documentElement.style.setProperty("--ui",Ne.ui),An();return;case"help":nn("How to play",AS());return}}function zf(){let n=Te().tractor;if(Object.assign(gt,{steer:0,gas:!1,brake:!1,cruise:!1}),lt)lt=!1,Pt=0,n.lowered=!1,Bi(),_.player.position.set(n.x-Math.cos(n.ry)*2,0,n.z+Math.sin(n.ry)*2);else{if(Math.hypot(_.tractor.position.x-_.player.position.x,_.tractor.position.z-_.player.position.z)>4)return de("Walk up to the tractor first.",0);lt=!0,kn=null,Oe("#work").classList.add("hidden"),Je.yaw=n.ry+Math.PI,Bi(),Tn.switch()}Dt=null,Kn()}function Ag(){let n=Te().tractor;if(!n.hitch||n.hitch==="trailer")return de("No working implement hitched.",0);if(!n.lowered&&!Pr(n.hitch))return de("!The rental period is over. Rent it again at the showroom.",2);n.lowered=!n.lowered,Bi(),Tn.thud(),de(n.lowered?`${Jt[n.hitch].name} working \u2013 drive slowly over the field (max ${Math.round(Jt[n.hitch].speed*3.6)} km/h).`:"Implement raised.",0),Kn()}function gS(n){let e=Te(),t=e.carry;n==="fillbag"?nn("Fill fertilizer bag (25 kg)",`<p>Bag now: ${t.fert.id?`${t.fert.kg.toFixed(1)} kg ${Xe[t.fert.id].name}`:"empty"}. Choosing another fertilizer returns the rest to the store.</p>`+["urea","dap","mop","micro"].filter(i=>Xe[i]).map(i=>`<button class="wide" data-act="fill:bag|${i}">${Xe[i].name}<small>In store ${ft(i).toFixed(1)} kg \xB7 ${Xe[i].desc||""}</small></button>`).join("")):n==="fillseed"?nn("Fill seed bag",`<p>Bag now: ${t.seed.crop?`${t.seed.kg.toFixed(1)} ${Xe[qt[t.seed.crop].seed].unit} ${qt[t.seed.crop].name}`:"empty"}.</p>`+Object.entries(qt).map(([i,s])=>`<button class="wide ${s.months.includes(dn())?"":"dim"}" data-act="fill:seed|${i}">${s.name} \u2013 ${s.seedPerAcre} ${Xe[s.seed].unit}/acre<small>In store ${ft(s.seed).toFixed(1)} \xB7 sow in ${s.months.map(r=>Ar[r]).join(", ")} \xB7 ${s.days} days</small></button>`).join("")+'<p class="small">Buy seed at the Fertilizer & Seeds shop in the village.</p>'):n==="fillspray"?nn("Fill knapsack sprayer (16 L)",["insecticide","fungicide"].map(i=>`<button class="wide" data-act="fill:spray|${i}">${Xe[i].name}<small>${Xe[i].desc||""} \xB7 uses 0.25 ${Xe[i].unit} per tank \xB7 in store ${ft(i).toFixed(2)}</small></button>`).join("")):n==="filldrill"?nn("Fill seed drill hopper",Object.entries(qt).map(([i,s])=>`<button class="wide ${s.months.includes(dn())?"":"dim"}" data-act="fill:drill|${i}">${s.name}<small>In store ${ft(s.seed).toFixed(1)} ${Xe[s.seed].unit} \xB7 ${s.seedPerAcre}/acre</small></button>`).join("")):n==="fillboom"?nn("Fill boom sprayer (400 L)",["insecticide","fungicide"].map(i=>`<button class="wide" data-act="fill:boom|${i}">${Xe[i].name}<small>Uses 2 ${Xe[i].unit} per 400 L tank \xB7 in store ${ft(i).toFixed(2)}</small></button>`).join("")):n==="wardrobe"?nn("Wardrobe",Jf()):n==="paint"?nn("Workshop \u2013 tractor paint",Cg()):n==="jobs"&&nn("Rythu Vedika \u2013 job board",jf())}function xS(n){let[e,t]=n.split("|"),i=Te(),s=i.carry;if(e==="bag"){s.fert.id&&s.fert.id!==t&&(Mn(s.fert.id,s.fert.kg),s.fert={id:null,kg:0});let r=s.fert.id===t?s.fert.kg:0,a=Math.min(25-r,ft(t));if(a<=0)return de(r?"The bag is already full.":`!No ${Xe[t].name} in store \u2013 buy it in the village.`,2);Un(t,a),s.fert={id:t,kg:r+a},de(`Bag filled: ${s.fert.kg.toFixed(1)} kg ${Xe[t].name}.`,1),i.tools.bag&&ul("bag")}else if(e==="seed"){let r=qt[t].seed;s.seed.crop&&s.seed.crop!==t&&(Mn(qt[s.seed.crop].seed,s.seed.kg),s.seed={crop:null,kg:0});let a=s.seed.crop===t?s.seed.kg:0,o=Math.min(30-a,ft(r));if(o<=0)return de(a?"The seed bag is already full.":`!No ${Xe[r].name} in store \u2013 buy it in the village.`,2);Un(r,o),s.seed={crop:t,kg:a+o},de(`Seed bag: ${s.seed.kg.toFixed(1)} ${Xe[r].unit} ${qt[t].name}.`,1),i.tools.seedbag&&ul("seedbag")}else if(e==="spray"){if(!Un(t,.25))return de(`!Need 0.25 ${Xe[t].unit} of ${Xe[t].name} in store.`,2);s.spray={chem:t,L:16},de(`Sprayer filled with ${Xe[t].name} mix (16 L).`,1),ul("sprayer")}else if(e==="drill"){let r=i.tractor,a=qt[t].seed;r.hopper.crop&&r.hopper.crop!==t&&(Mn(qt[r.hopper.crop].seed,r.hopper.kg),r.hopper={crop:null,kg:0});let o=r.hopper.crop===t?r.hopper.kg:0,c=Math.min(jd-o,ft(a));if(c<=0)return de(`!No ${Xe[a].name} in store.`,2);Un(a,c),r.hopper={crop:t,kg:o+c},de(`Seed drill hopper: ${r.hopper.kg.toFixed(0)} ${Xe[a].unit} ${qt[t].name}.`,1)}else if(e==="boom"){if(!Un(t,2))return de(`!Need 2 ${Xe[t].unit} of ${Xe[t].name} in store.`,2);i.tractor.boom={chem:t,L:Kd},de(`Boom sprayer filled (400 L ${Xe[t].name} mix).`,1)}Tn.pour(),Kf(),gl()}function yS(){let n=Fr({shirt:12720219,lower:12720219,sari:!0,skin:9067066});n.position.set(8.5,.3,6.2),_.scene.add(n),As.family=n;let e=[16119285,2001125,16635957,9315498,4431943,16740419,7162945,2533018],t=[[350,-58],[372,-58],[392,-58],[414,-58],[436,-58],[345,-70],[368,-70],[450,-72],[462,-54],[478,-58],[390,-70]];for(let i=0;i<10;i++){let s=i%3===0,r=Fr({shirt:e[i%8],lower:s?e[(i+3)%8]:i%2?3043248:16447210,sari:s,towel:!s&&i%4===1?16777215:0,skin:[10251077,9067066,11566422][i%3]}),a=t[i%t.length];r.position.set(a[0],0,a[1]),Object.assign(r.userData,{goal:null,wait:Math.random()*4,spots:t}),_.scene.add(r),As.villagers.push(r)}for(let i=0;i<6;i++){let s=Fr({shirt:e[(i+2)%8],lower:i%2?3043248:16447210,sari:i%3===2,towel:i%3===2?0:16777215});s.visible=!1,_.scene.add(s),As.workers.push(s)}}function Df(n,e,t,i,s,r){let a=e-n.position.x,o=t-n.position.z,c=Math.hypot(a,o);if(c<.4)return!0;let l=Math.min(c,s*i);return n.position.x+=a/c*l,n.position.z+=o/c*l,n.rotation.y=Math.atan2(a,o),Ms(n,"walk",r,s/1.3),!1}var Nf=n=>n==="ffb"?"pole":n.startsWith("weed")?"hoe":n.startsWith("spray")?"sprayer":n.startsWith("fert")?"bag":"pick";function _S(n,e){if(Rn!=="play")return;let t=yi(),i=lt?_.tractor.position:_.player.position,s=As.family;if(s){let a=t>=6&&t<9||t>=18&&t<21,o=a?[8.5,5]:t>=21||t<6?[-7.5,4]:t<13?[-3,-15]:[-8,-11],c=Df(s,o[0],o[1],n,1.1,e);s.position.y=or(s.position)?.3:0;let l=!a&&t>=9&&t<13;c?(Di(s,l?"hoe":null),Ms(s,a?"hands":l?"hoe":"idle",e)):s.userData.toolId&&Di(s,null)}if(Math.hypot(i.x-400,i.z+64)<260)for(let a of As.villagers){let o=a.userData;if(o.wait>0){o.wait-=n,Ms(a,"idle",e);continue}if(!o.goal){let c=o.spots[Math.floor(Math.random()*o.spots.length)];o.goal=[c[0]+(Math.random()-.5)*6,c[1]+(Math.random()-.5)*4]}Df(a,o.goal[0],o.goal[1],n,1.2,e)&&(o.goal=null,o.wait=2+Math.random()*8)}let r=[];if(t>=8&&t<17)for(let a of Te().contracts)for(let o=0;o<a.workers&&r.length<6;o++)r.push(a.job);As.workers.forEach((a,o)=>{let c=r[o];a.visible=!!c;let l=a.userData;if(!c){l.tree=null,l.placed=!1;return}let h=c.includes("palm")||c==="ffb"?Te().palms:Te().mos;if((!l.tree||l.jobId!==c)&&(l.jobId=c,l.tree=h[Math.floor(Math.random()*h.length)],l.placed||(a.position.set(l.tree.x+3,0,l.tree.z-2),l.placed=!0),l.work=0,Di(a,Nf(c)==="pick"?null:Nf(c))),Df(a,l.tree.x+1.2,l.tree.z+1.2,n,1.4,e)&&(l.work+=n,a.rotation.y=Math.atan2(l.tree.x-a.position.x,l.tree.z-a.position.z),Ms(a,Nf(c),e),l.work>8)){let u=h.filter(d=>Math.abs(d.x-l.tree.x)<14&&Math.abs(d.z-l.tree.z)<14);l.tree=u[Math.floor(Math.random()*u.length)],l.work=0}})}function vS(){let n=Te(),e=[],t=n.mos.filter(r=>r.moisture<.3).length,i=n.palms.filter(r=>r.moisture<.3).length,s=n.palms.reduce((r,a)=>r+a.ripe.length,0);return n.player.food<35&&e.push("You have not eaten properly today. Sit, I will serve you something hot."),i>50&&e.push(`Ramulu said ${i} palms in the plantation look thirsty. Did the motor run today?`),t>40&&e.push(`The mosambi basins near the road are dry \u2013 ${t} trees. Check the valve.`),s>40&&e.push(`There are many orange bunches on the palms (${s}). The collection centre weighs FFB until 6 PM.`),ft("groceries")<3&&e.push("Rice and dal are almost finished. Please bring groceries from the kirana."),n.loan>35e4&&e.push("The bank loan keeps growing. Let us sell the fruit before prices fall."),dn()===9&&e.push("Bathukamma is coming! The girls are collecting tangedu and gunugu flowers."),n.milked!==Ve()&&e.push("The buffalo is waiting to be milked. The dairy point pays well for fresh milk."),e.push("Our elders always said: the land gives back what you give it.","Ask the officer at the Rythu Vedika before buying expensive pesticides.","The children want to ride in the tractor-trailer to the santha this week."),e[Math.floor(Math.random()*Math.min(e.length,3))]}function bS(){let n=["mosambi_a","ffb","maize","groundnut","cotton","tomato"].filter(s=>Xe[s]),e=n[Math.floor(Math.random()*n.length)],t=B.pmul&&B.pmul[e]||1,i=t>1.08?"going up nicely":t<.93?"very low \u2013 better wait":"steady";return`Chai-wallah: "${Xe[e].name} prices are ${i} this week \u2013 \u20B9${Nr(e).toFixed(1)} at the centre."`}function Rg(n){try{localStorage.setItem(dl(n),JSON.stringify(Te())),de(n===0?"Autosaved.":`Saved to slot ${n}.`,n===0?-1:1)}catch(e){de("Save failed: "+e.message,3)}}function fl(){Rn==="play"&&Rg(0)}window.grameenSave=fl;document.addEventListener("visibilitychange",()=>{document.hidden&&fl()});function bi(n){return String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}var sn=n=>`${Math.round(n*100)}%`;function Mi(n,e=100,t=""){return`<span class="bar ${t}"><i style="width:${Xn(n/e*100,0,100)}%"></i></span>`}function de(n,e=0){if(e<0)return;n=String(n),n.startsWith("!")&&(n=n.slice(1),e=Math.max(e,2),Tn.bad());let t=document.createElement("div");for(t.className="toast l"+e,t.textContent=n,Oe("#toasts").prepend(t);Oe("#toasts").children.length>4;)Oe("#toasts").lastChild.remove();setTimeout(()=>t.classList.add("fade"),4200),setTimeout(()=>t.remove(),5e3)}function Kn(){Oi(),ki(),gl(),Gf()}function Oi(){if(Rn!=="play")return;let n=Te(),e=n.weather,t=`<div class="clock">${Nh(n.min)}</div><div class="date">${Jn(Ve())} \xB7 ${Cr(dn())}</div>
   <div class="wx">${e.cond} \xB7 ${sf().toFixed(0)}\xB0C ${n.power?"":'\xB7 <b class="warn">Power cut</b>'}</div>`;if(lt){let i=n.tractor;t+=`<div class="wx">\u{1F69C} ${Math.abs(Pt*3.6).toFixed(0)} km/h \xB7 Diesel ${i.fuel.toFixed(1)} L${i.hitch?` \xB7 ${Jt[i.hitch].name.split(" ")[0]} ${i.hitch==="trailer"?"":i.lowered?'<b class="ok">WORKING</b>':"raised"}`:""}${i.hitch==="trailer"?` \xB7 load ${Ra().toFixed(0)} kg`:""}${i.hitch==="seeddrill"?` \xB7 seed ${i.hopper.kg.toFixed(0)}`:""}${i.hitch==="sprayer"?` \xB7 tank ${i.boom.L.toFixed(0)} L`:""}</div>`}Oe("#hud-left").innerHTML=t,Oe("#hud-mid").innerHTML=`<div class="cash">\u20B9${et(n.cash)}</div><div class="stats">Energy ${Mi(n.player.energy,100,n.player.energy<25?"low":"")} Food ${Mi(n.player.food,100,n.player.food<25?"low":"")}</div>`,Oe("#hud-right").innerHTML=`<div class="speed">${[1,5,20].map(i=>`<button class="${Ne.speed===i?"on":""}" data-act="speed:${i}">${i}\xD7</button>`).join("")}</div>
   <button data-act="audio:cycle" title="Music / sound">${Ne.music?"\u{1F50A}":Ne.sfx?"\u{1F509}":"\u{1F507}"}</button><button data-act="cam" title="Camera">${It===1?"\u{1F441}":"\u{1F3A5}"}</button><button data-act="map" class="${It===2?"on":""}">MAP</button><button class="farm" data-act="farm">FARM</button>`}function ki(){if(Rn!=="play")return;let n=Dt,e="";It===2?(e=`<div class="card"><b>Map</b><br><small>Drag to pan, pinch to zoom, tap a tree to inspect.</small><div class="places">${Mg.map((t,i)=>`<button data-act="travel:${i}">${t[0]}</button>`).join("")}</div></div>`,n&&(e+=hg(n))):n&&(e=hg(n)),Oe("#card").innerHTML=e,Oe("#actions").innerHTML=kn?"":Tg(n).map(t=>`<button class="act ${t.cls}" data-act="${t.id}">${t.label}</button>`).join("")}function hg(n){var e;if(n.kind==="mos"){let t=n.obj;return`<div class="card"><b>Mosambi ${t.id}</b> \xB7 ${(t.age/365).toFixed(1)} yrs<br>${zh(t)}${Ki(t)?` \xB7 ${t.fruits} fruit @ ${t.fw.toFixed(0)} g`:""}<br>Health ${Mi(t.health)} Water ${Mi(t.moisture,1,t.moisture<.3?"low":"blue")}<br>Weeds ${Mi(t.weeds,100,"low")}${t.psylla>10?' <b class="warn">Psylla</b>':""}${t.canker>10?' <b class="warn">Canker</b>':""}</div>`}if(n.kind==="palm"){let t=n.obj;return`<div class="card"><b>Oil palm ${t.id}</b> \xB7 ${(t.age/365).toFixed(1)} yrs<br>Ripe bunches: <b>${t.ripe.length}</b>${t.ripe.some(i=>i>7)?' <b class="warn">over-ripe</b>':""} \xB7 developing ${t.bunches.length}<br>Health ${Mi(t.health)} Water ${Mi(t.moisture,1,t.moisture<.3?"low":"blue")}<br>Weeds ${Mi(t.weeds,100,"low")}${t.beetle>10?' <b class="warn">Beetle</b>':""}</div>`}if(n.kind==="tile"){let t=n.obj,i=n.k,s=t.cut[i]?"Stubble (harvested)":t.sown[i]?t.stage==="Ready"?"Ripe \u2013 harvest":`${((e=qt[t.crop])==null?void 0:e.name)||"Crop"} ${sn(t.growth)}`:["Unploughed","Ploughed","Fine tilth (rotavated)"][t.soil[i]],r=Te().jobs.find(a=>a.plot===t.id);return`<div class="card"><b>${t.name}</b> \xB7 patch ${String.fromCharCode(65+i%8)}${Math.floor(i/8)+1}<br>This patch: <b>${s}</b><br>Ploughed ${sn(bs(t))} \xB7 sown ${sn(Dr(t))} \xB7 weeds ${t.weeds.toFixed(0)}%${r?`<br><b class="ok">Job: ${bi(r.title)} \u2013 \u20B9${et(r.reward)}${r.taken?"":" (accept at Rythu Vedika)"}</b>`:""}</div>`}if(n.kind==="tractor"){let t=Te().tractor;return`<div class="card"><b>Tractor</b> \xB7 Diesel ${t.fuel.toFixed(1)} L \xB7 ${t.hitch?Jt[t.hitch].name:"no implement"}</div>`}if(n.kind==="family"){let t=yi();return`<div class="card"><b>Sujatha</b> (your wife)<br><small>${t>=6&&t<9||t>=18&&t<21?"Cooking in the kitchen":"Working around the house"}</small></div>`}if(n.kind==="anchor"){let t=n.id,i=n.obj.te?`<br><span class="te">${n.obj.te}</span>`:"";if(t.startsWith("pump_")){let s=t.slice(5),r=Te().pumps[s];return`<div class="card"><b>${n.obj.name}</b><br>${r.broken?'<b class="warn">Motor burnt out</b>':Zs(s)?'<b class="ok">RUNNING</b>':"Stopped"} \xB7 borewell ${jo(s).toFixed(0)} L/min<br>Timer ${r.auto?`${r.t0}:00\u2013${r.t1}:00`:"off"} \xB7 today ${(r.today/1e3).toFixed(1)} kL</div>`}if(t.startsWith("valve_"))return`<div class="card"><b>${n.obj.name}</b><br>${uu(t)?'<b class="ok">OPEN</b>':'<b class="warn">CLOSED</b>'}</div>`;if(t.startsWith("gate_")){let s=Te().plots[+t.slice(5)];return`<div class="card"><b>${n.obj.name}</b><br>Gate ${s.gate?"OPEN":"closed"} \xB7 Canal ${Ko()?es()?"flowing today":"not your turn today":"closed this month"}</div>`}return t==="store"?`<div class="card"><b>${n.obj.name}</b>${i}<br><small>Bag: ${ar("bag")} \xB7 Seed: ${ar("seedbag")}${Te().tools.sprayer?" \xB7 Sprayer: "+ar("sprayer"):""}</small></div>`:t==="cattle"?`<div class="card"><b>${n.obj.name}</b>${i}<br><small>Milk in store: ${ft("milk").toFixed(0)} L \xB7 ${Te().milked===Ve()?"milked today":"not milked yet today"}</small></div>`:`<div class="card"><b>${n.obj.name}</b>${i}</div>`}return""}function MS(n){let e=qt[n.crop],t=Te().jobs.find(i=>i.plot===n.id);return n.owner==="nbr"?`<p>${bi(n.name)} belongs to a neighbour.</p>${t?`<p class="ok">Open job: <b>${bi(t.title)}</b> \u2013 \u20B9${et(t.reward)}, due ${Jn(t.due)}. ${t.taken?"You accepted it.":"Accept it at the Rythu Vedika job board."}</p>`:"<p>No work offered here now. Check the Rythu Vedika job board.</p>"}`:`<table><tr><td>Stage</td><td>${n.stage}${e?` \u2013 ${e.name} ${sn(n.growth)}`:""}</td></tr><tr><td>Ploughed / sown</td><td>${sn(bs(n))} / ${sn(Dr(n))}</td></tr><tr><td>Soil water</td><td>${Mi(n.moisture,1,"blue")} ${sn(n.moisture)}</td></tr><tr><td>Weeds / pests</td><td>${n.weeds.toFixed(0)}% / ${n.pest.toFixed(0)}%</td></tr><tr><td>Nitrogen</td><td>${n.n.toFixed(0)} (${Lr(n.n)})</td></tr><tr><td>Canal gate</td><td>${n.gate?"open":"closed"}</td></tr>${e?`<tr><td>Health / yield outlook</td><td>${n.health.toFixed(0)}% / ${sn(n.yp)}</td></tr><tr><td>Expected</td><td>${et(e.yieldKg*n.yp*Dr(n))} kg</td></tr>`:""}</table>
  <p class="small">Each field is 64 patches of 8\xD78 m. Plough every patch (hoe, cultivator or rotavator \u2013 rotavated patches yield 5% more), sow it (seed bag or seed drill), open the canal gate on the south bund, top-dress urea, hoe or spray, and cut it when ripe (sickle or harvester).</p>`}function ug(n){return`<table class="small"><tr><td>N</td><td>${n.n.toFixed(0)} ${Lr(n.n)}</td><td>P</td><td>${n.p.toFixed(0)} ${Lr(n.p)}</td></tr><tr><td>K</td><td>${n.k.toFixed(0)} ${Lr(n.k)}</td><td>Micro</td><td>${n.mi.toFixed(0)} ${Lr(n.mi)}</td></tr></table>`}function SS(n){let e=n.obj;return n.kind==="mos"?`<p><b>${zh(e)}</b>${e.bahar?` \xB7 bahar ${e.bahar}`:""}<br>Age ${(e.age/365).toFixed(1)} years \xB7 health ${e.health.toFixed(0)}%</p>
    <table><tr><td>Soil water</td><td>${sn(e.moisture)} ${Mi(e.moisture,1,"blue")}</td></tr><tr><td>Fruit</td><td>${e.fruits} @ ${e.fw.toFixed(0)} g \xB7 quality ${sn(e.q)}</td></tr><tr><td>Expected yield</td><td>${Hh(e).toFixed(0)} kg</td></tr>
    <tr><td>Psylla / canker / gummosis</td><td>${e.psylla.toFixed(0)} / ${e.canker.toFixed(0)} / ${e.gum.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${e.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${e.yearKg.toFixed(0)} kg</td></tr></table>${ug(e)}
    <p class="small"><b>Bahar:</b> close the mosambi valve until soil water stays under 30% for 21 days ("Rested"), then irrigate heavily in a window \u2013 Ambe (Jan\u2013Feb), Mrig (Jun\u2013Jul) or Hasta (Sep\u2013Oct). Fruit matures ~220 days after flowering.</p>`:`<p>Age ${(e.age/365).toFixed(1)} years \xB7 health ${e.health.toFixed(0)}%</p><table><tr><td>Soil water</td><td>${sn(e.moisture)} ${Mi(e.moisture,1,"blue")}</td></tr><tr><td>Ripe bunches</td><td>${e.ripe.length} (${$h(e).toFixed(1)} kg each)${e.ripe.some(t=>t>7)?' \u2013 <b class="warn">over-ripe</b>':""}</td></tr><tr><td>Developing bunches</td><td>${e.bunches.length}</td></tr><tr><td>Bunches lost</td><td>${e.lost}</td></tr><tr><td>Beetle / bud rot</td><td>${e.beetle.toFixed(0)} / ${e.budRot.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${e.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${e.yearKg.toFixed(0)} kg</td></tr></table>${ug(e)}<p class="small">A bunch ripens ~150 days after flowering (loose orange fruitlets) and rots 20 days later. Cut every 7\u201310 days with the pole and get FFB to the collection centre the same day.</p>`}function wS(){let n=Te().tractor;return`<p>Diesel <b>${n.fuel.toFixed(1)} L</b> / 60 L \xB7 Implement: <b>${n.hitch?Jt[n.hitch].name:"none"}</b></p><table>${Object.entries(Jt).map(([e,t])=>`<tr><td>${t.name}</td><td>${Te().machines[e]||e==="trailer"?"owned":Te().rentals[e]===Ve()?"rented today":"\u2014"}</td><td class="small">${t.desc}</td></tr>`).join("")}</table>
  ${n.hitch==="trailer"?`<p>Trailer load: ${Object.entries(Te().cargo).filter(([,e])=>e>0).map(([e,t])=>`${Xe[e].name} ${t.toFixed(0)} kg`).join(", ")||"empty"}</p>`:""}${n.hitch==="seeddrill"?`<p>Seed hopper: ${n.hopper.kg.toFixed(1)} ${n.hopper.crop?qt[n.hopper.crop].name:""}</p>`:""}${n.hitch==="sprayer"?`<p>Boom tank: ${n.boom.L.toFixed(0)} L ${n.boom.chem?Xe[n.boom.chem].name:""}</p>`:""}
  <p class="small">Hitch at the rack beside the garage. On a field press <b>Lower</b> and drive slowly: every 8\xD78 m patch you pass gets ploughed / sown / sprayed / harvested. The boom sprayer also treats orchard trees you drive past.</p>`}function Hf(n){let e=Te().pumps[n];return`<p>${Kh[n].name}: yield this month <b>${jo(n).toFixed(0)} L/min</b>. ${e.broken?'<b class="warn">Motor burnt out.</b>':Zs(n)?'<b class="ok">Running</b>':"Stopped"}${Te().power?"":' \xB7 <b class="warn">Power cut</b>'}</p>
   <table><tr><td>Daily timer</td><td><button data-act="pset:${n}|auto">${e.auto?"Enabled":"Disabled"}</button></td></tr>
   <tr><td>Start</td><td><button data-act="pset:${n}|t0|-1">\u2212</button> ${e.t0}:00 <button data-act="pset:${n}|t0|1">+</button></td></tr>
   <tr><td>Stop</td><td><button data-act="pset:${n}|t1|-1">\u2212</button> ${e.t1}:00 <button data-act="pset:${n}|t1|1">+</button></td></tr>
   <tr><td>Valves</td><td>${n==="palm"?`West ${e.valves[0]?"open":"closed"}, East ${e.valves[1]?"open":"closed"}`:e.valves[0]?"open":"closed"} <small>(turn them by hand at the red/green wheels in the field)</small></td></tr>
   <tr><td>Pumped today</td><td>${(e.today/1e3).toFixed(1)} kL</td></tr></table>
   <p class="small">Never run the pump with every valve closed \u2013 the motor overheats and burns out.</p>`}function Ff(n){let e=(n==="fruit"?["mosambi_a","mosambi_b","mosambi_c"]:n==="opc"?["ffb","ffb_low"]:n==="dairy"?["milk"]:["paddy","maize","groundnut","cotton","tomato"]).filter(r=>Xe[r]),t=Te().tractor,i=t.hitch==="trailer"&&(lt||Math.hypot(t.x-_.player.position.x,t.z-_.player.position.z)<30),s=e.map(r=>{let a=Te().cargo[r]||0,o=ft(r),c=Qo(r,1,!0),l=n==="dairy"?0:un.transportPerKg;return`<tr><td>${Xe[r].name}</td><td>\u20B9${Nr(r).toFixed(1)}</td>
    <td>${a>=1?`${a.toFixed(0)} ${Xe[r].unit} ${i?`<button class="primary" data-act="sellc:${r}|${n}">Sell \u20B9${et(c.net*a)}</button>`:"<small>trailer not here</small>"}`:"\u2013"}</td>
    <td>${o>=1?`${o.toFixed(0)} ${Xe[r].unit} <button data-act="sells:${r}|${n}">${n==="dairy"?"Sell":"Send by auto"} \u20B9${et(c.net*o-o*l)}</button>`:"\u2013"}</td></tr>`}).join("");return`<p class="small">Bring produce in your <b>tractor-trailer</b> (load it at the store) for full price. Produce still at the farm can be sent by auto-rickshaw for \u20B9${un.transportPerKg}/kg.</p>
   <table class="sell"><tr><th>Produce</th><th>Price</th><th>In trailer</th><th>At farm store</th></tr>${s}</table>`}function Uf(n){let e=n==="kirana"?["groceries"]:n==="fuel"?["diesel"]:Object.keys(Xe).filter(i=>["Fertilizer","Pesticide","Seed"].includes(Xe[i].cat)),t=n==="fert"?Object.entries(rs).filter(([,i])=>i.price).map(([i,s])=>`<tr><td>${s.icon} ${s.name}<br><small>${s.desc||""}</small></td><td>tool</td><td>\u20B9${et(s.price)}</td><td>${Te().tools[i]?"owned":""}</td><td>${Te().tools[i]?"":`<button data-act="buytool:${i}">Buy</button>`}</td></tr>`).join(""):"";return`<p>Cash: <b>\u20B9${et(Te().cash)}</b></p><table class="sell"><tr><th>Item</th><th>Pack</th><th>Price</th><th>Have</th><th></th></tr>${t}${e.map(i=>{let s=Xe[i],r=s.pack*s.buy,a=i==="groceries"?7:i==="diesel"?10:5;return`<tr><td>${s.name}<br><small>${s.desc||""}</small></td><td>${s.pack} ${s.unit}</td><td>\u20B9${et(r)}</td><td>${ft(i).toFixed(i==="insecticide"||i==="fungicide"?2:0)}</td><td><button data-act="buy:${i}|1|${n}">Buy 1</button><button data-act="buy:${i}|${a}|${n}">\xD7${a}</button></td></tr>`}).join("")}</table>`}function Of(){let n=Te();return`<p>Cash: <b>\u20B9${et(n.cash)}</b>. Buy machines, or rent them for a day from the Custom Hiring Centre (delivered to your rack until midnight).</p><table class="sell"><tr><th>Machine</th><th>Buy</th><th>Rent / day</th></tr>${Object.entries(Jt).filter(([e])=>e!=="trailer").map(([e,t])=>`<tr><td><b>${t.name}</b><br><small>${t.desc}</small></td><td>${n.machines[e]?"Owned":`<button data-act="buymach:${e}">\u20B9${et(t.price)}</button>`}</td><td>${n.machines[e]?"":n.rentals[e]===Ve()?"Rented today":`<button data-act="rentmach:${e}">\u20B9${et(t.rent)}</button>`}</td></tr>`).join("")}</table><p class="small">The Grameen Bank next door gives KCC loans at 7%.</p>`}var Zf=n=>"#"+n.toString(16).padStart(6,"0");function Jf(){let n=Te().custom;return`<p>Shirt</p><div class="row">${nl.map((e,t)=>`<button class="swatch ${n.shirt===t?"on":""}" style="background:${Zf(e)}" data-act="wear:shirt|${t}"></button>`).join("")}</div>
   <p>Lower</p><div class="row">${Pa.map((e,t)=>`<button class="${n.lower===t?"on":""}" data-act="wear:lower|${t}">${e[0]}</button>`).join("")}</div>
   <p>Head / towel</p><div class="row">${tl.map((e,t)=>`<button class="${n.towel===t?"on":""}" data-act="wear:towel|${t}">${e[0]}</button>`).join("")}</div>`}function Cg(){let n=Te().custom;return`<p>Repainting costs \u20B96,000.</p><div class="row">${al.map((e,t)=>`<button class="swatch big ${n.tractor===t?"on":""}" style="background:${Zf(e)}" data-act="paint:${t}"></button>`).join("")}</div>`}function jf(){let n=Te();return`<p>Neighbours post field work here. Do it with your own machines or by hand; you get paid when it is done.</p>${n.jobs.length?n.jobs.map(e=>`<div class="card"><b>${bi(e.title)}</b> \u2013 \u20B9${et(e.reward)}<br><small>${e.type==="plough"?"Plough at least 90% of the field":"Cut all the ripe paddy"} \xB7 due ${Jn(e.due)}</small> ${e.taken?'<b class="ok">Accepted</b>':`<button class="primary" data-act="takejob:${e.id}">Accept</button>`}</div>`).join(""):"<p>No jobs posted today. Check again tomorrow.</p>"}<p class="small">Fields N1 and N2 are west of the farm, north of the leased land. Jobs completed: ${n.stats.jobs||0}.</p>`}function ES(){let n=dn(),e=[];e.push(`<b>Season:</b> ${Cr(n)} (${["Yasangi (Rabi)","Yasangi (Rabi)","Yasangi harvest","Summer \u2013 irrigate trees","Summer \u2013 irrigate trees","Vanakalam (Kharif) sowing","Vanakalam sowing","Vanakalam","Vanakalam","Kharif harvest / Yasangi prep","Yasangi sowing","Yasangi"][n]}).`);let t=Object.entries(qt).filter(([,i])=>i.months.includes(n)).map(([,i])=>i.name);return e.push(`<b>Can be sown now:</b> ${t.join(", ")||"nothing \u2013 prepare land"}.`),e.push("<b>Mosambi:</b> 500 g N, 300 g P, 600 g K per tree per year in 2\u20133 splits. Spray imidacloprid at new flush against psylla."),e.push("<b>Oil palm:</b> harvest every 7\u201310 days; deliver FFB within 24 hours. Needs 150\u2013250 L water per palm per day in summer."),e.push("<b>Schemes:</b> Rythu Bharosa pays \u20B96,000/acre each season on 15 Jun and 15 Dec. Solar pumps under PM-KUSUM are subsidised (FARM \u25B8 Customize)."),e.map(i=>`<p>${i}</p>`).join("")}function TS(){let n=Bh(5),e=["mosambi_a","ffb","maize","paddy","groundnut","cotton","tomato","milk"].filter(i=>Xe[i]),t=["Agriculture officers advise soil testing before Vanakalam sowing \u2013 free at the Rythu Vedika.","Oil palm growers: deliver FFB within 24 hours of cutting to get the full TS Oilfed price.","Citrus psylla is active on new flush \u2013 inspect mosambi leaves and spray if needed.","Rythu Bharosa instalments are credited on 15 June and 15 December.","Drip irrigation saves up to 40% water \u2013 check your laterals for blocked emitters.","Farmers are advised to keep harvested paddy covered \u2013 rain is likely this week."];return`<div class="grid"><div><b>Weather (IMD Hyderabad)</b><br>${n.map(i=>`${Jn(i.day).slice(0,10)}: ${i.cond}, ${i.tMin.toFixed(0)}\u2013${i.tMax.toFixed(0)}\xB0C${i.rain>1?`, rain ${i.rain.toFixed(0)} mm`:""}`).join("<br>")}</div>
  <div><b>Market prices today</b><br>${e.map(i=>`${Xe[i].name}: \u20B9${Nr(i).toFixed(1)}/${Xe[i].unit}`).join("<br>")}</div></div>
  <p><b>Rythu news:</b> ${t[Ve()%t.length]}</p><p class="small">Watching took 30 minutes.</p>`}function AS(){return"<ul><li><b>Tools:</b> choose a tool on the bottom bar; actions that use it turn green. Fill bags at the store, the can at taps, cisterns or the canal.</li><li><b>Trees:</b> pick mosambi by hand, cut palm bunches with the pole, weed basins with the hoe, pour water, apply fertilizer, spray.</li><li><b>Irrigation:</b> start the motor at the pump house; open or close valves by hand at the wheels in the field (green = open); set daily timers on the starter panel.</li><li><b>Fields:</b> 64 patches each. Dig (hoe) or plough (cultivator/rotavator), sow (seed bag/drill), open the canal gate, top-dress, cut with the sickle or harvester.</li><li><b>Selling:</b> load the trailer at the store, drive to the village. FFB and milk spoil fast.</li><li><b>Jobs:</b> the Rythu Vedika board pays for ploughing or harvesting neighbours' fields.</li><li><b>You:</b> eat (stove, or ask Sujatha), sleep, have chai. Tired farmers move slowly.</li><li>1\xD7/5\xD7/20\xD7 speed up time. Keyboard: WASD, E act, F drive, R lower, M map, 1\u20139 tools.</li></ul>"}function nn(n,e){Gi={title:n},Oe("#dialog").innerHTML=`<div class="dlg"><div class="dh"><b>${bi(n)}</b><button data-act="closedlg">\u2715</button></div><div class="db">${e}</div></div>`,Oe("#dialog").classList.remove("hidden")}function ss(n){let e=Oe("#dialog .db");e&&(e.innerHTML=n),Oi()}function Kf(){Gi=null,Oe("#dialog").classList.add("hidden"),Kn()}function Vf(n){Nt=n,An(),Oe("#panel").classList.remove("hidden")}function Wf(){Nt=null,Oe("#panel").classList.add("hidden"),Kn()}var RS=[["overview","Overview"],["trees","Trees"],["fields","Fields"],["water","Water"],["store","Store"],["market","Market"],["labour","Labour"],["jobs","Jobs"],["finance","Finance"],["diary","Diary"],["custom","Customize"],["system","Settings"]];function An(){if(!Nt)return;let n=Te(),e="";if(Nt==="overview"){let t=Bh(5),i=n.palms.reduce((o,c)=>o+c.ripe.length,0),s=n.mos.filter(Ys).length,r=n.mos.filter(o=>o.moisture<.3).length,a=n.palms.filter(o=>o.moisture<.3).length;e=`<h3>${bi(n.name)} \xB7 ${Jn(Ve())}</h3>
    <div class="grid"><div><b>Today</b><br>${n.weather.cond}, ${n.weather.tMin.toFixed(0)}\u2013${n.weather.tMax.toFixed(0)}\xB0C, rain ${n.weather.rain.toFixed(0)} mm, ET\u2080 ${Uh().toFixed(1)} mm</div>
    <div><b>Forecast</b><br>${t.map(o=>`${Jn(o.day).slice(0,3)}: ${o.cond} ${o.tMax.toFixed(0)}\xB0`).join("<br>")}</div>
    <div><b>To do</b><br>${s?`${s} mosambi trees ready to pick<br>`:""}${i?`${i} ripe palm bunches<br>`:""}${r?`<span class="warn">${r} mosambi trees dry</span><br>`:""}${a?`<span class="warn">${a} palms dry</span><br>`:""}${n.plots.filter(o=>o.stage==="Ready"&&o.owner!=="nbr").length?"Field crop ready to harvest<br>":""}${ft("ffb")>1?`<span class="warn">${ft("ffb").toFixed(0)} kg FFB waiting \u2013 sell today</span><br>`:""}${n.milked!==Ve()?"Milk the buffalo<br>":""}${n.jobs.filter(o=>o.taken).map(o=>`Job: ${bi(o.title)}<br>`).join("")}${n.player.food<30?"You are hungry \u2013 eat<br>":""}</div>
    <div><b>Money</b><br>Cash \u20B9${et(n.cash)}<br>KCC loan \u20B9${et(n.loan)}<br>Net \u20B9${et(n.cash-n.loan)}</div></div>
    <p class="small">Produced so far: mosambi ${et(n.stats.mosKg)} kg \xB7 FFB ${et(n.stats.ffbKg)} kg \xB7 field crops ${et(n.stats.cropKg)} kg \xB7 sales \u20B9${et(n.stats.revenue)} \xB7 jobs ${n.stats.jobs||0}</p>
    <button data-act="help">How to play</button>`}else if(Nt==="trees"){let t=(s,r)=>s.reduce((a,o)=>a+r(o),0)/s.length,i=kh.map((s,r)=>`${s}: ${n.mos.filter(a=>a.stage===r).length}`).join(" \xB7 ");e=`<h3>Mosambi \u2013 300 trees</h3><p>Health ${t(n.mos,s=>s.health).toFixed(0)}% \xB7 soil water ${sn(t(n.mos,s=>s.moisture))} \xB7 ${i}<br>Fruit on trees: ${et(n.mos.reduce((s,r)=>s+(Ki(r)?r.fruits:0),0))} \xB7 expected ${et(n.mos.reduce((s,r)=>s+(Ki(r)?Hh(r):0),0))} kg<br>Psylla in ${n.mos.filter(s=>s.psylla>5).length} trees \xB7 canker ${n.mos.filter(s=>s.canker>5).length} \xB7 weedy basins ${n.mos.filter(s=>s.weeds>50).length}</p>
    <h3>Oil palm \u2013 ${n.palms.length} palms</h3><p>Health ${t(n.palms,s=>s.health).toFixed(0)}% \xB7 soil water ${sn(t(n.palms,s=>s.moisture))}<br>Ripe bunches ${n.palms.reduce((s,r)=>s+r.ripe.length,0)} \xB7 developing ${n.palms.reduce((s,r)=>s+r.bunches.length,0)} \xB7 lost ${n.palms.reduce((s,r)=>s+r.lost,0)}<br>Beetle in ${n.palms.filter(s=>s.beetle>5).length} palms \xB7 weedy circles ${n.palms.filter(s=>s.weeds>50).length}</p>`}else if(Nt==="fields")e=`<p>Canal: ${Ko()?es()?'<b class="ok">flowing today</b> (your warabandi turn)':"flowing on alternate days \u2013 not today":"closed this month"} \xB7 Lease rent \u20B9${et(un.leaseRentPerAcre*6)}/year, paid Jan & Jul.</p>${n.plots.filter(t=>t.owner!=="nbr").map(t=>`<div class="card"><b>${t.name}</b> \xB7 ${t.stage}${qt[t.crop]?` \u2013 ${qt[t.crop].name} ${sn(t.growth)}`:""}<br>Ploughed ${sn(bs(t))} \xB7 sown ${sn(Dr(t))} \xB7 water ${Mi(t.moisture,1,"blue")} weeds ${t.weeds.toFixed(0)}%</div>`).join("")}`;else if(Nt==="water")e=["palm","mos"].map(t=>`<h3>${Kh[t].name}</h3>${Hf(t)}`).join("")+`<p class="small">${n.upgrades.solar?"Solar panels: pumps also run 9 AM\u20134 PM during power cuts.":"Tip: solar panels (Customize) keep pumps running during power cuts."} Pumps are switched on and off at the pump houses themselves.</p>`;else if(Nt==="store"){let t={};for(let[i,s]of Object.entries(n.inv)){let r=Xe[i];!r||s<.005||(t[r.cat]=t[r.cat]||[]).push(`${r.name}: <b>${s.toFixed(s<10?2:0)} ${r.unit}</b>`)}e=Object.entries(t).map(([i,s])=>`<h3>${i}</h3><p>${s.join("<br>")}</p>`).join("")+`<h3>Carried</h3><p>Water can ${ar("can")} \xB7 Fertilizer bag ${ar("bag")} \xB7 Seed bag ${ar("seedbag")}${n.tools.sprayer?" \xB7 Sprayer "+ar("sprayer"):""}</p><h3>Trailer</h3><p>${Object.entries(n.cargo).filter(([,i])=>i>0).map(([i,s])=>`${Xe[i].name} ${s.toFixed(0)} kg`).join("<br>")||"empty"}</p>`}else if(Nt==="market")e=`<p>Today's prices at the village centres. Call a trader to collect from the farm gate (lower price plus transport) \u2013 or haul it yourself for full price.</p><table class="sell"><tr><th>Produce</th><th>Price</th><th>At farm</th><th></th></tr>${Qh().map(t=>{let i=ft(t);return`<tr><td>${Xe[t].name}</td><td>\u20B9${Nr(t).toFixed(1)}</td><td>${i.toFixed(0)}</td><td>${i>=1?`<button data-act="sellgate:${t}">Trader \u20B9${et(Qo(t,i,!1).net)}</button>`:""}</td></tr>`}).join("")}</table>`;else if(Nt==="labour")e=`<p>Daily wage \u20B9${un.wage}. Workers come at 8 AM and you can watch them in the orchard; wages are paid at 5 PM and results go to the diary.</p>
    <div class="row"><select id="hjob">${Object.entries(Xs).map(([t,i])=>`<option value="${t}">${i.name} (${i.perWorker}/worker/day)</option>`).join("")}</select>
    <select id="hn">${[2,4,6,8,10].map(t=>`<option>${t}</option>`).join("")}</select> workers <select id="hd">${[1,2,3,5,7].map(t=>`<option>${t}</option>`).join("")}</select> days <button class="primary" data-act="hire">Hire</button></div>
    <h3>Active contracts</h3>${n.contracts.length?n.contracts.map(t=>`<p>${Xs[t.job].name}: ${t.workers} workers, ${t.days} day(s) left</p>`).join(""):"<p>None.</p>"}`;else if(Nt==="jobs")e=jf();else if(Nt==="finance"){let t=Object.entries(n.monthly).sort((s,r)=>s[0]-r[0]).slice(-12),i=Math.max(1,...t.map(([,s])=>Math.max(s.rev,s.cost)));e=`<div class="grid"><div><b>Cash</b><br>\u20B9${et(n.cash)}</div><div><b>KCC loan (7%)</b><br>\u20B9${et(n.loan)}</div>
     <div><b>Bank</b><br><button data-act="loan:50000">Borrow \u20B950,000</button><button data-act="loan:200000">Borrow \u20B92,00,000</button><br><button data-act="repay:50000">Repay \u20B950,000</button><button data-act="repay:${Math.ceil(n.loan)}">Repay all</button></div></div>
     <h3>Profit by enterprise</h3><table><tr><th></th><th>Revenue</th><th>Costs</th><th>Profit</th></tr>${Object.entries(n.byEnt).map(([s,r])=>`<tr><td>${s}</td><td>\u20B9${et(r.rev)}</td><td>\u20B9${et(r.cost)}</td><td>\u20B9${et(r.rev-r.cost)}</td></tr>`).join("")}</table>
     <h3>Cash flow by month</h3><div class="chart">${t.map(([s,r])=>`<div class="col"><i class="rev" style="height:${r.rev/i*100}%"></i><i class="cost" style="height:${r.cost/i*100}%"></i><span>${Ar[s%12]}</span></div>`).join("")}</div>
     <h3>Ledger</h3><table class="small">${n.ledger.slice(0,40).map(s=>`<tr><td>${Jn(s.d).slice(4)}</td><td>${bi(s.desc)}</td><td class="${s.a<0?"neg":"pos"}">\u20B9${et(s.a)}</td></tr>`).join("")}</table>`}else if(Nt==="diary")e=n.journal.slice(0,80).map(t=>`<p class="j l${t.level}"><small>${Jn(t.d).slice(4)} ${t.t}</small><br>${bi(t.text)}</p>`).join("");else if(Nt==="custom")e=`<h3>You</h3><p>You can also change at the wardrobe in the bedroom.</p>${Jf()}
    <h3>Farmhouse colour (\u20B99,000)</h3><div class="row">${Y0.map((t,i)=>`<button class="swatch big ${n.custom.walls===i?"on":""}" style="background:${Zf(t)}" data-act="housepaint:${i}"></button>`).join("")}</div>
    <h3>Farm name board</h3><div class="row"><input id="signin" maxlength="24" value="${bi(n.custom.sign||n.name)}"><button data-act="signname">Paint board</button></div>
    <h3>Tractor colour</h3><p>Visit the workshop at the Tractor Showroom in the village (\u20B96,000).</p>
    <h3>Upgrades</h3><button class="wide" data-act="solar" ${n.upgrades.solar?"disabled":""}>\u2600\uFE0F Solar panels for both pumps \u2013 \u20B91,85,000 after PM-KUSUM subsidy<small>${n.upgrades.solar?"Installed":"Pumps keep running 9 AM\u20134 PM during power cuts"}</small></button>`;else if(Nt==="system"){let t=i=>{let s=localStorage.getItem(dl(i));if(!s)return"empty";try{let r=JSON.parse(s);return`${bi(r.name)} \u2013 ${Jn(Math.floor(r.min/1440))}`}catch{return"?"}};e=`<h3>Save / Load</h3>${[1,2,3].map(i=>`<div class="row">Slot ${i}: ${t(i)} <button data-act="save:${i}">Save</button>${localStorage.getItem(dl(i))?`<button data-act="loadslot:${i}">Load</button>`:""}</div>`).join("")}<div class="row">Autosave: ${t(0)} <button data-act="loadslot:0">Load</button></div>
    <h3>Music & sound</h3><div class="row"><button class="${Ne.music?"on":""}" data-act="audio:music">\u{1F3B5} Music ${Ne.music?"ON":"OFF"}</button> volume <input type="range" min="0" max="1" step="0.05" value="${Ne.musicVol}" data-set="musicVol"></div>
    <div class="row"><button class="${Ne.sfx?"on":""}" data-act="audio:sfx">\u{1F50A} Sounds ${Ne.sfx?"ON":"OFF"}</button> volume <input type="range" min="0" max="1" step="0.05" value="${Ne.sfxVol}" data-set="sfxVol"></div>
    <p class="small">The \u{1F50A} button at the top of the screen also switches music and sounds: all on \u2192 music off \u2192 everything off.</p>
    <p class="small">Your own songs: put day.mp3, evening.mp3 and night.mp3 in a "music" folder next to the game's index.html and they replace the generated folk tune.</p>
    <h3>Controls & display</h3><div class="row">Look sensitivity <button data-act="sens:-0.2">\u2212</button> ${Ne.sens.toFixed(1)} <button data-act="sens:0.2">+</button></div>
    <div class="row">Tractor controls <button data-act="tctl">${Ne.tctl==="wheel"?"Steering wheel + pedals":"Joystick"}</button></div>
    <div class="row">Interface size <button data-act="uisize:-0.1">\u2212</button> ${Math.round(Ne.ui*100)}% <button data-act="uisize:0.1">+</button></div>
    <div class="row">Graphics ${["Low","Medium","High"].map((i,s)=>`<button class="${Ne.quality===s?"on":""}" data-act="quality:${s}">${i}</button>`).join("")}</div>
    <div class="row"><button data-act="quit">Save & quit to menu</button></div>`}Oe("#panel").innerHTML=`<div class="ph"><div class="tabs">${RS.map(([t,i])=>`<button class="${Nt===t?"on":""}" data-act="tab:${t}">${i}</button>`).join("")}</div><button data-act="close">\u2715</button></div><div class="pb">${e}</div>`}function rr(){if(!_.ffbHeap)return;let n=ft("ffb")+ft("ffb_low");_.ffbHeap.visible=n>1,_.ffbHeap.scale.set(Math.min(2.5,.5+n/800),Math.min(1.5,.3+n/1500),Math.min(2.5,.5+n/800));let e=ft("mosambi_a")+ft("mosambi_b")+ft("mosambi_c");_.fruitCrates.children.forEach((r,a)=>r.visible=e>a*60);let t=["paddy","maize","groundnut","cotton","tomato"].reduce((r,a)=>r+ft(a),0);_.grainBags.children.forEach((r,a)=>r.visible=t>a*100);let i=_.tractor.userData.impl.trailer.userData.cargo,s=Ra();i.visible=s>1,i.scale.set(1,.3+Math.min(1.2,s/2e3),1.4)}})();
