(()=>{var s_=Object.defineProperty;var $c=(n,e)=>{for(var t in e)s_(n,t,{get:e[t],enumerable:!0})};var Sg=0,Qf=1,Tg=2;var ha=1,Eg=2,fo=3,wr=0,Dn=1,zt=2,Xs=0,po=1,Ol=2,ep=3,tp=4,Ag=5;var ua=100,Rg=101,Cg=102,Ig=103,Pg=104,Lg=200,Dg=201,Ng=202,Fg=203,np=204,ip=205,kg=206,Ug=207,Og=208,Bg=209,Gg=210,zg=211,Hg=212,Vg=213,$g=214,wh=0,Sh=1,Th=2,qa=3,Eh=4,Ah=5,Rh=6,Ch=7,au=0,Wg=1,Xg=2,Ms=0,Bl=1,Gl=2,zl=3,da=4,Hl=5,Vl=6,$l=7;var sp=300,fa=301,mo=302,ou=303,lu=304,Ya=1e3,ys=1001,Ih=1002,Xn=1003,qg=1004;var Wl=1005;var xi=1006,cu=1007;var qs=1008;var Si=1009,rp=1010,ap=1011,go=1012,hu=1013,ls=1014,ji=1015,Nn=1016,uu=1017,du=1018,pa=1020,op=35902,lp=35899,cp=1021,hp=1022,cs=1023,Vs=1026,Ys=1027,fu=1028,pu=1029,Sr=1030,mu=1031;var gu=1033,Xl=33776,ql=33777,Yl=33778,jl=33779,xu=35840,yu=35841,vu=35842,_u=35843,bu=36196,Mu=37492,wu=37496,Su=37488,Tu=37489,Kl=37490,Eu=37491,Au=37808,Ru=37809,Cu=37810,Iu=37811,Pu=37812,Lu=37813,Du=37814,Nu=37815,Fu=37816,ku=37817,Uu=37818,Ou=37819,Bu=37820,Gu=37821,zu=36492,Hu=36494,Vu=36495,$u=36283,Wu=36284,Zl=36285,Xu=36286;var rl=2300,Ph=2301,bh=2302,Gf=2303,zf=2400,Hf=2401,Vf=2402;var Yg=3200;var qu=0,jg=1,js="",Mn="srgb",al="srgb-linear",ol="linear",Lt="srgb";var Mh=7680;var Kg=519,Zg=512,Jg=513,Qg=514,up=515,ex=516,tx=517,dp=518,fp=519,pp=35044;var mp="300 es",Yi=2e3,ja=2001;function r_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function a_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ll(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nx(){let n=ll("canvas");return n.style.display="block",n}var F0={},Ka=null;function cl(...n){let e="THREE."+n.shift();Ka?Ka("log",e,...n):console.log(e,...n)}function ix(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=ix(n);let e="THREE."+n.shift();if(Ka)Ka("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=ix(n);let e="THREE."+n.shift();if(Ka)Ka("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function nl(...n){let e=n.join(" ");e in F0||(F0[e]=!0,Xe(...n))}function sx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var rx={[wh]:wh,[Th]:Rh,[Eh]:Eh,[qa]:Ah,[Sh]:Sh,[Rh]:Th,[Ch]:Ch,[Ah]:qa},vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ff=Math.PI/180,Lh=180/Math.PI;function Tr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]+"-"+ii[e&255]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[t&63|128]+ii[t>>8&255]+"-"+ii[t>>16&255]+ii[t>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function wt(n,e,t){return Math.max(e,Math.min(t,n))}function o_(n,e){return(n%e+e)%e}function pf(n,e,t){return(1-t)*n+t*e}function ax(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Yu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ox(n,e){if(e.constructor===Float32Array)return n;let t=Yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function lx(n,e){if(e.constructor===Float32Array)return n;let t=Yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var bp=class bp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bp.prototype.isVector2=!0;var he=bp,wn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],M=r[a+3];if(u!==M||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*M;m<0&&(d=-d,f=-f,p=-p,M=-M,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);g=Math.sin(g*y)/b,o=Math.sin(o*y)/b,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+M*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+M*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mp=class Mp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(k0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(k0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mf.copy(this).projectOnVector(e),this.sub(mf)}reflect(e){return this.sub(mf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mp.prototype.isVector3=!0;var I=Mp,mf=new I,k0=new wn,wp=class wp{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],M=s[0],m=s[3],g=s[6],y=s[1],b=s[4],_=s[7],E=s[2],A=s[5],v=s[8];return r[0]=a*M+o*y+l*E,r[3]=a*m+o*b+l*A,r[6]=a*g+o*_+l*v,r[1]=c*M+h*y+u*E,r[4]=c*m+h*b+u*A,r[7]=c*g+h*_+u*v,r[2]=d*M+f*y+p*E,r[5]=d*m+f*b+p*A,r[8]=d*g+f*_+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return e[0]=u*M,e[1]=(s*c-h*i)*M,e[2]=(o*i-s*a)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=f*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return nl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gf.makeScale(e,t)),this}rotate(e){return nl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gf.makeRotation(-e)),this}translate(e,t){return nl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wp.prototype.isMatrix3=!0;var rt=wp,gf=new rt,U0=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),O0=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l_(){let n={enabled:!0,workingColorSpace:al,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=Wa(s.r),s.g=Wa(s.g),s.b=Wa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===js?ol:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[al]:{primaries:e,whitePoint:i,transfer:ol,toXYZ:U0,fromXYZ:O0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:U0,fromXYZ:O0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}var bt=l_();function Hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Aa,Dh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Aa===void 0&&(Aa=ll("canvas")),Aa.width=e.width,Aa.height=e.height;let s=Aa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Aa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ll("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hs(t[i]/255)*255):t[i]=Hs(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c_=0,Za=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=Tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xf(s[a].image)):r.push(xf(s[a]))}else r=xf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function xf(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Dh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var h_=0,yf=new I,yi=class n extends vs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ys,s=ys,r=xi,a=qs,o=cs,l=Si,c=n.DEFAULT_ANISOTROPY,h=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=Tr(),this.name="",this.source=new Za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yf).x}get height(){return this.source.getSize(yf).y}get depth(){return this.source.getSize(yf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ya:e.x=e.x-Math.floor(e.x);break;case ys:e.x=e.x<0?0:1;break;case Ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ya:e.y=e.y-Math.floor(e.y);break;case ys:e.y=e.y<0?0:1;break;case Ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=sp;yi.DEFAULT_ANISOTROPY=1;var Sp=class Sp{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(f+1)/2,E=(g+1)/2,A=(h+d)/4,v=(u+M)/4,T=(p+m)/4;return b>_&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=v/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=v/r,s=T/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-M)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sp.prototype.isVector4=!0;var nn=Sp,Nh=class extends vs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Za(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Nh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},hl=class extends yi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fh=class extends yi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ru=class ru{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,p,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,M,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,M,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ru().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ra.setFromMatrixColumn(e,0).length(),r=1/Ra.setFromMatrixColumn(e,1).length(),a=1/Ra.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,M=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,M=c*u;t[0]=d+M*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,M=c*u;t[0]=d-M*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,M=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+M,t[1]=l*u,t[5]=M*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,M=o*c;t[0]=l*h,t[4]=M-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-M*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,M=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+M,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u_,e,d_)}lookAt(e,t,i){let s=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),dr.crossVectors(i,Ii),dr.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),dr.crossVectors(i,Ii)),dr.normalize(),Wc.crossVectors(Ii,dr),s[0]=dr.x,s[4]=Wc.x,s[8]=Ii.x,s[1]=dr.y,s[5]=Wc.y,s[9]=Ii.y,s[2]=dr.z,s[6]=Wc.z,s[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],M=i[6],m=i[10],g=i[14],y=i[3],b=i[7],_=i[11],E=i[15],A=s[0],v=s[4],T=s[8],L=s[12],C=s[1],k=s[5],O=s[9],V=s[13],N=s[2],W=s[6],j=s[10],$=s[14],le=s[3],q=s[7],ne=s[11],re=s[15];return r[0]=a*A+o*C+l*N+c*le,r[4]=a*v+o*k+l*W+c*q,r[8]=a*T+o*O+l*j+c*ne,r[12]=a*L+o*V+l*$+c*re,r[1]=h*A+u*C+d*N+f*le,r[5]=h*v+u*k+d*W+f*q,r[9]=h*T+u*O+d*j+f*ne,r[13]=h*L+u*V+d*$+f*re,r[2]=p*A+M*C+m*N+g*le,r[6]=p*v+M*k+m*W+g*q,r[10]=p*T+M*O+m*j+g*ne,r[14]=p*L+M*V+m*$+g*re,r[3]=y*A+b*C+_*N+E*le,r[7]=y*v+b*k+_*W+E*q,r[11]=y*T+b*O+_*j+E*ne,r[15]=y*L+b*V+_*$+E*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],M=e[7],m=e[11],g=e[15],y=l*f-c*d,b=o*f-c*u,_=o*d-l*u,E=a*f-c*h,A=a*d-l*h,v=a*u-o*h;return t*(M*y-m*b+g*_)-i*(p*y-m*E+g*A)+s*(p*b-M*E+g*v)-r*(p*_-M*A+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],M=e[13],m=e[14],g=e[15],y=t*o-i*a,b=t*l-s*a,_=t*c-r*a,E=i*l-s*o,A=i*c-r*o,v=s*c-r*l,T=h*M-u*p,L=h*m-d*p,C=h*g-f*p,k=u*m-d*M,O=u*g-f*M,V=d*g-f*m,N=y*V-b*O+_*k+E*C-A*L+v*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/N;return e[0]=(o*V-l*O+c*k)*W,e[1]=(s*O-i*V-r*k)*W,e[2]=(M*v-m*A+g*E)*W,e[3]=(d*A-u*v-f*E)*W,e[4]=(l*C-a*V-c*L)*W,e[5]=(t*V-s*C+r*L)*W,e[6]=(m*_-p*v-g*b)*W,e[7]=(h*v-d*_+f*b)*W,e[8]=(a*O-o*C+c*T)*W,e[9]=(i*C-t*O-r*T)*W,e[10]=(p*A-M*_+g*y)*W,e[11]=(u*_-h*A-f*y)*W,e[12]=(o*L-a*k-l*T)*W,e[13]=(t*k-i*L+s*T)*W,e[14]=(M*b-p*E-m*y)*W,e[15]=(h*E-u*b+d*y)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,M=a*h,m=a*u,g=o*u,y=l*c,b=l*h,_=l*u,E=i.x,A=i.y,v=i.z;return s[0]=(1-(M+g))*E,s[1]=(f+_)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(d+g))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(p+b)*v,s[9]=(m-y)*v,s[10]=(1-(d+M))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ra.set(s[0],s[1],s[2]).length(),o=Ra.set(s[4],s[5],s[6]).length(),l=Ra.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ss.copy(this);let c=1/a,h=1/o,u=1/l;return ss.elements[0]*=c,ss.elements[1]*=c,ss.elements[2]*=c,ss.elements[4]*=h,ss.elements[5]*=h,ss.elements[6]*=h,ss.elements[8]*=u,ss.elements[9]*=u,ss.elements[10]*=u,t.setFromRotationMatrix(ss),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Yi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,M;if(l)p=r/(a-r),M=a*r/(a-r);else if(o===Yi)p=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ja)p=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Yi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,M;if(l)p=1/(a-r),M=a/(a-r);else if(o===Yi)p=-2/(a-r),M=-(a+r)/(a-r);else if(o===ja)p=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ru.prototype.isMatrix4=!0;var ut=ru,Ra=new I,ss=new ut,u_=new I(0,0,0),d_=new I(1,1,1),dr=new I,Wc=new I,Ii=new I,B0=new ut,G0=new wn,ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return B0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(B0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return G0.setFromEuler(this),this.setFromQuaternion(G0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},f_=0,z0=new I,Ca=new wn,ks=new ut,Xc=new I,Wo=new I,p_=new I,m_=new wn,H0=new I(1,0,0),V0=new I(0,1,0),$0=new I(0,0,1),W0={type:"added"},g_={type:"removed"},Ia={type:"childadded",child:null},vf={type:"childremoved",child:null},xn=class n extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new ri,i=new wn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new rt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.multiply(Ca),this}rotateOnWorldAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.premultiply(Ca),this}rotateX(e){return this.rotateOnAxis(H0,e)}rotateY(e){return this.rotateOnAxis(V0,e)}rotateZ(e){return this.rotateOnAxis($0,e)}translateOnAxis(e,t){return z0.copy(e).applyQuaternion(this.quaternion),this.position.add(z0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(H0,e)}translateY(e){return this.translateOnAxis(V0,e)}translateZ(e){return this.translateOnAxis($0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ks.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xc.copy(e):Xc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ks.lookAt(Wo,Xc,this.up):ks.lookAt(Xc,Wo,this.up),this.quaternion.setFromRotationMatrix(ks),s&&(ks.extractRotation(s.matrixWorld),Ca.setFromRotationMatrix(ks),this.quaternion.premultiply(Ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(W0),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(g_),vf.child=e,this.dispatchEvent(vf),vf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ks.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ks.multiply(e.parent.matrixWorld)),e.applyMatrix4(ks),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(W0),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,p_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,m_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xn.DEFAULT_UP=new I(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},x_={type:"move"},Qa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,i),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},cx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},qc={h:0,s:0,l:0};function _f(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=bt.workingColorSpace){if(e=o_(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=_f(a,r,e+1/3),this.g=_f(a,r,e),this.b=_f(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Mn){function i(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let i=cx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}copyLinearToSRGB(e){return this.r=Wa(e.r),this.g=Wa(e.g),this.b=Wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return bt.workingToColorSpace(si.copy(this),e),Math.round(wt(si.r*255,0,255))*65536+Math.round(wt(si.g*255,0,255))*256+Math.round(wt(si.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(si.copy(this),t);let i=si.r,s=si.g,r=si.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(si.copy(this),t),e.r=si.r,e.g=si.g,e.b=si.b,e}getStyle(e=Mn){bt.workingToColorSpace(si.copy(this),e);let t=si.r,i=si.g,s=si.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+t,fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fr),e.getHSL(qc);let i=pf(fr.h,qc.h,t),s=pf(fr.s,qc.s,t),r=pf(fr.l,qc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Fe;Fe.NAMES=cx;var ul=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ta=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},rs=new I,Us=new I,bf=new I,Os=new I,Pa=new I,La=new I,X0=new I,Mf=new I,wf=new I,Sf=new I,Tf=new nn,Ef=new nn,Af=new nn,zs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),rs.subVectors(e,t),s.cross(rs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){rs.subVectors(s,t),Us.subVectors(i,t),bf.subVectors(e,t);let a=rs.dot(rs),o=rs.dot(Us),l=rs.dot(bf),c=Us.dot(Us),h=Us.dot(bf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Os)===null?!1:Os.x>=0&&Os.y>=0&&Os.x+Os.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Os.x),l.addScaledVector(a,Os.y),l.addScaledVector(o,Os.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Tf.setScalar(0),Ef.setScalar(0),Af.setScalar(0),Tf.fromBufferAttribute(e,t),Ef.fromBufferAttribute(e,i),Af.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Tf,r.x),a.addScaledVector(Ef,r.y),a.addScaledVector(Af,r.z),a}static isFrontFacing(e,t,i,s){return rs.subVectors(i,t),Us.subVectors(e,t),rs.cross(Us).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rs.subVectors(this.c,this.b),Us.subVectors(this.a,this.b),rs.cross(Us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Pa.subVectors(s,i),La.subVectors(r,i),Mf.subVectors(e,i);let l=Pa.dot(Mf),c=La.dot(Mf);if(l<=0&&c<=0)return t.copy(i);wf.subVectors(e,s);let h=Pa.dot(wf),u=La.dot(wf);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Pa,a);Sf.subVectors(e,r);let f=Pa.dot(Sf),p=La.dot(Sf);if(p>=0&&f<=p)return t.copy(r);let M=f*c-l*p;if(M<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(La,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return X0.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(X0,o);let g=1/(m+M+d);return a=M*g,o=d*g,t.copy(i).addScaledVector(Pa,a).addScaledVector(La,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_s=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(as.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(as.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=as.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,as):as.fromBufferAttribute(r,a),as.applyMatrix4(e.matrixWorld),this.expandByPoint(as);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yc.copy(i.boundingBox)),Yc.applyMatrix4(e.matrixWorld),this.union(Yc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,as),as.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),jc.subVectors(this.max,Xo),Da.subVectors(e.a,Xo),Na.subVectors(e.b,Xo),Fa.subVectors(e.c,Xo),pr.subVectors(Na,Da),mr.subVectors(Fa,Na),Zr.subVectors(Da,Fa);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Zr.z,Zr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Zr.z,0,-Zr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Zr.y,Zr.x,0];return!Rf(t,Da,Na,Fa,jc)||(t=[1,0,0,0,1,0,0,0,1],!Rf(t,Da,Na,Fa,jc))?!1:(Kc.crossVectors(pr,mr),t=[Kc.x,Kc.y,Kc.z],Rf(t,Da,Na,Fa,jc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,as).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(as).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bs=[new I,new I,new I,new I,new I,new I,new I,new I],as=new I,Yc=new _s,Da=new I,Na=new I,Fa=new I,pr=new I,mr=new I,Zr=new I,Xo=new I,jc=new I,Kc=new I,Jr=new I;function Rf(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Jr.fromArray(n,r);let o=s.x*Math.abs(Jr.x)+s.y*Math.abs(Jr.y)+s.z*Math.abs(Jr.z),l=e.dot(Jr),c=t.dot(Jr),h=i.dot(Jr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bn=new I,Zc=new he,y_=0,Pn=class extends vs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pp,this.updateRanges=[],this.gpuType=ji,this.version=0,this._normalizationScale=e!==void 0?Yu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zc.fromBufferAttribute(this,t),Zc.applyMatrix3(e),this.setXY(t,Zc.x,Zc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ox(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lx(e,this.array)}};var dl=class extends Pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fl=class extends Pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tt=class extends Pn{constructor(e,t,i){super(new Float32Array(e),t,i)}},v_=new _s,qo=new I,Cf=new I,bs=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):v_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);let t=qo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(Cf)),this.expandByPoint(qo.copy(e.center).sub(Cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},__=0,qi=new ut,If=new xn,ka=new I,Pi=new _s,Yo=new _s,$n=new I,Dt=class n extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(r_(e)?fl:dl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qi.makeRotationFromQuaternion(e),this.applyMatrix4(qi),this}rotateX(e){return qi.makeRotationX(e),this.applyMatrix4(qi),this}rotateY(e){return qi.makeRotationY(e),this.applyMatrix4(qi),this}rotateZ(e){return qi.makeRotationZ(e),this.applyMatrix4(qi),this}translate(e,t,i){return qi.makeTranslation(e,t,i),this.applyMatrix4(qi),this}scale(e,t,i){return qi.makeScale(e,t,i),this.applyMatrix4(qi),this}lookAt(e){return If.lookAt(e),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ka).negate(),this.translate(ka.x,ka.y,ka.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?($n.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint($n),$n.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint($n)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Yo.setFromBufferAttribute(o),this.morphTargetsRelative?($n.addVectors(Pi.min,Yo.min),Pi.expandByPoint($n),$n.addVectors(Pi.max,Yo.max),Pi.expandByPoint($n)):(Pi.expandByPoint(Yo.min),Pi.expandByPoint(Yo.max))}Pi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)$n.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared($n));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$n.fromBufferAttribute(o,c),l&&(ka.fromBufferAttribute(e,c),$n.add(ka)),s=Math.max(s,i.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new I,l[L]=new I;let h=new I,u=new I,d=new I,f=new he,p=new he,M=new he,m=new I,g=new I;function y(L,C,k){c[L]=c[C]=c[k]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,k),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,C),M.fromBufferAttribute(r,k),u.sub(h),d.sub(h),p.sub(f),M.sub(f);let O=1/(p.x*M.y-M.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(M.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-M.x).multiplyScalar(O),o[L].add(m),o[C].add(m),o[k].add(m),l[L].add(g),l[C].add(g),l[k].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,C=b.length;L<C;++L){let k=b[L],O=k.start,V=k.count;for(let N=O,W=O+V;N<W;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new I,E=new I,A=new I,v=new I;function T(L){A.fromBufferAttribute(s,L),v.copy(A);let C=o[L];_.copy(C),_.sub(A.multiplyScalar(A.dot(C))).normalize(),E.crossVectors(v,C);let O=E.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,O)}for(let L=0,C=i.count;L<C;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),M=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Pn(d,h,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pp,this.updateRanges=[],this.version=0,this.uuid=Tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=q0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=q0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function q0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Tr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var gi=new I,eo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Yu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.applyMatrix4(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.applyNormalMatrix(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gi.fromBufferAttribute(this,t),gi.transformDirection(e),this.setXYZ(t,gi.x,gi.y,gi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){cl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){cl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ox(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lx(e,this.data.array)}},Pf=new I,b_=new I,M_=new rt,Li=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Pf.subVectors(i,t).cross(b_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Pf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||M_.getNormalMatrix(e),s=this.coplanarPoint(Pf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},w_=0,os=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w_++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=po,this.side=wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=np,this.blendDst=ip,this.blendEquation=ua,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mh,this.stencilZFail=Mh,this.stencilZPass=Mh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Li().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new he().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},na=class extends os{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ua,jo=new I,Oa=new I,Ba=new I,Ga=new he,Ko=new he,hx=new ut,Jc=new I,Zo=new I,Qc=new I,Y0=new he,Lf=new he,j0=new he,to=class extends xn{constructor(e=new na){if(super(),this.isSprite=!0,this.type="Sprite",Ua===void 0){Ua=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pl(t,5);Ua.setIndex([0,1,2,0,2,3]),Ua.setAttribute("position",new eo(i,3,0,!1)),Ua.setAttribute("uv",new eo(i,2,3,!1))}this.geometry=Ua,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oa.setFromMatrixScale(this.matrixWorld),hx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ba.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oa.multiplyScalar(-Ba.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;eh(Jc.set(-.5,-.5,0),Ba,a,Oa,s,r),eh(Zo.set(.5,-.5,0),Ba,a,Oa,s,r),eh(Qc.set(.5,.5,0),Ba,a,Oa,s,r),Y0.set(0,0),Lf.set(1,0),j0.set(1,1);let o=e.ray.intersectTriangle(Jc,Zo,Qc,!1,jo);if(o===null&&(eh(Zo.set(-.5,.5,0),Ba,a,Oa,s,r),Lf.set(0,1),o=e.ray.intersectTriangle(Jc,Qc,Zo,!1,jo),o===null))return;let l=e.ray.origin.distanceTo(jo);l<e.near||l>e.far||t.push({distance:l,point:jo.clone(),uv:zs.getInterpolation(jo,Jc,Zo,Qc,Y0,Lf,j0,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function eh(n,e,t,i,s,r){Ga.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ko.x=r*Ga.x-s*Ga.y,Ko.y=s*Ga.x+r*Ga.y):Ko.copy(Ga),n.copy(e),n.x+=Ko.x,n.y+=Ko.y,n.applyMatrix4(hx)}var Gs=new I,Df=new I,th=new I,nh=new I,ia=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gs.copy(this.origin).addScaledVector(this.direction,t),Gs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Df.copy(e).add(t).multiplyScalar(.5),th.copy(t).sub(e).normalize(),nh.copy(this.origin).sub(Df);let r=e.distanceTo(t)*.5,a=-this.direction.dot(th),o=nh.dot(this.direction),l=-nh.dot(th),c=nh.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let M=1/h;u*=M,d*=M,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Df).addScaledVector(th,d),f}intersectSphere(e,t){if(e.radius<0)return null;Gs.subVectors(e.center,this.origin);let i=Gs.dot(this.direction),s=Gs.dot(Gs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,M=t.y-a.y,m=t.z-a.z,g=i.x-a.x,y=i.y-a.y,b=i.z-a.z,_=Math.abs(l),E=Math.abs(c),A=Math.abs(h),v,T,L,C,k,O,V,N,W,j,$,le;if(_>=E&&_>=A?(L=l,O=u,W=p,le=g,l>=0?(v=c,T=h,C=d,k=f,V=M,N=m,j=y,$=b):(v=h,T=c,C=f,k=d,V=m,N=M,j=b,$=y)):E>=A?(L=c,O=d,W=M,le=y,c>=0?(v=h,T=l,C=f,k=u,V=m,N=p,j=b,$=g):(v=l,T=h,C=u,k=f,V=p,N=m,j=g,$=b)):(L=h,O=f,W=m,le=b,h>=0?(v=l,T=c,C=u,k=d,V=p,N=M,j=g,$=y):(v=c,T=l,C=d,k=u,V=M,N=p,j=y,$=g)),L===0)return null;let q=v/L,ne=T/L,re=1/L,Oe=C-q*O,it=k-ne*O,J=V-q*W,Se=N-ne*W,Pe=j-q*le,Ve=$-ne*le,Te=Pe*Se-Ve*J,st=Oe*Ve-it*Pe,Ke=J*it-Se*Oe;if(s){if(Te<0||st<0||Ke<0)return null}else if((Te<0||st<0||Ke<0)&&(Te>0||st>0||Ke>0))return null;let ve=Te+st+Ke;if(ve===0)return null;let Qe=re*(Te*O+st*W+Ke*le);return(ve>0?Qe<0:Qe>0)?null:this.at(Qe/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},K0=new ut,Qr=new ia,ih=new bs,Z0=new I,sh=new I,rh=new I,ah=new I,Nf=new I,oh=new I,J0=new I,lh=new I,ie=class extends xn{constructor(e=new Dt,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){oh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Nf.fromBufferAttribute(u,e),a?oh.addScaledVector(Nf,h):oh.addScaledVector(Nf.sub(t),h))}t.add(oh)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ih.copy(i.boundingSphere),ih.applyMatrix4(r),Qr.copy(e.ray).recast(e.near),!(ih.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(ih,Z0)===null||Qr.origin.distanceToSquared(Z0)>(e.far-e.near)**2))&&(K0.copy(r).invert(),Qr.copy(e.ray).applyMatrix4(K0),!(i.boundingBox!==null&&Qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,M=d.length;p<M;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,E=b;_<E;_+=3){let A=o.getX(_),v=o.getX(_+1),T=o.getX(_+2);s=ch(this,g,e,i,c,h,u,A,v,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=p,g=M;m<g;m+=3){let y=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);s=ch(this,a,e,i,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,M=d.length;p<M;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,E=b;_<E;_+=3){let A=_,v=_+1,T=_+2;s=ch(this,g,e,i,c,h,u,A,v,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=p,g=M;m<g;m+=3){let y=m,b=m+1,_=m+2;s=ch(this,a,e,i,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function S_(n,e,t,i,s,r,a,o){let l;if(e.side===Dn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===wr,o),l===null)return null;lh.copy(o),lh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(lh);return c<t.near||c>t.far?null:{distance:c,point:lh.clone(),object:n}}function ch(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,sh),n.getVertexPosition(l,rh),n.getVertexPosition(c,ah);let h=S_(n,e,t,i,sh,rh,ah,J0);if(h){let u=new I;zs.getBarycoord(J0,sh,rh,ah,u),s&&(h.uv=zs.getInterpolatedAttribute(s,o,l,c,u,new he)),r&&(h.uv1=zs.getInterpolatedAttribute(r,o,l,c,u,new he)),a&&(h.normal=zs.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};zs.getNormal(sh,rh,ah,d.normal),h.face=d,h.barycoord=u}return h}var ml=class extends yi{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Xn,h=Xn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var no=class extends Pn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},za=new ut,Q0=new ut,hh=[],eg=new _s,T_=new ut,Jo=new ie,Qo=new bs,qt=class extends ie{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new no(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,T_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _s),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,za),eg.copy(e.boundingBox).applyMatrix4(za),this.boundingBox.union(eg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,za),Qo.copy(e.boundingSphere).applyMatrix4(za),this.boundingSphere.union(Qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),e.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,za),Q0.multiplyMatrices(i,za),Jo.matrixWorld=Q0,Jo.raycast(e,hh);for(let a=0,o=hh.length;a<o;a++){let l=hh[a];l.instanceId=r,l.object=this,t.push(l)}hh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new no(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ml(new Float32Array(s*this.count),s,this.count,fu,ji));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ea=new bs,E_=new he(.5,.5),uh=new I,xr=class{constructor(e=new Li,t=new Li,i=new Li,s=new Li,r=new Li,a=new Li){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],M=r[9],m=r[10],g=r[11],y=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,g-p,E-y).normalize(),s[1].setComponents(c+a,f+h,g+p,E+y).normalize(),s[2].setComponents(c+o,f+u,g+M,E+b).normalize(),s[3].setComponents(c-o,f-u,g-M,E-b).normalize(),i)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,g-m,E-_).normalize();else if(s[4].setComponents(c-l,f-d,g-m,E-_).normalize(),t===Yi)s[5].setComponents(c+l,f+d,g+m,E+_).normalize();else if(t===ja)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ea.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ea.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ea)}intersectsSprite(e){ea.center.set(0,0,0);let t=E_.distanceTo(e.center);return ea.radius=.7071067811865476+t,ea.applyMatrix4(e.matrixWorld),this.intersectsSphere(ea)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(uh.x=s.normal.x>0?e.max.x:e.min.x,uh.y=s.normal.y>0?e.max.y:e.min.y,uh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(uh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tg=new ut,kh=class n{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new xr),i[s].setFromProjectionMatrix(tg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new xr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var io=class extends os{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uh=new I,Oh=new I,ng=new ut,el=new ia,dh=new bs,Ff=new I,ig=new I,Bh=class extends xn{constructor(e=new Dt,t=new io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Uh.fromBufferAttribute(t,s-1),Oh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Uh.distanceTo(Oh);e.setAttribute("lineDistance",new tt(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dh.copy(i.boundingSphere),dh.applyMatrix4(s),dh.radius+=r,e.ray.intersectsSphere(dh)===!1)return;ng.copy(s).invert(),el.copy(e.ray).applyMatrix4(ng);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let M=f,m=p-1;M<m;M+=c){let g=h.getX(M),y=h.getX(M+1),b=fh(this,e,el,l,g,y,M);b&&t.push(b)}if(this.isLineLoop){let M=h.getX(p-1),m=h.getX(f),g=fh(this,e,el,l,M,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let M=f,m=p-1;M<m;M+=c){let g=fh(this,e,el,l,M,M+1,M);g&&t.push(g)}if(this.isLineLoop){let M=fh(this,e,el,l,p-1,f,p-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fh(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Uh.fromBufferAttribute(o,s),Oh.fromBufferAttribute(o,r),t.distanceSqToSegment(Uh,Oh,Ff,ig)>i)return;Ff.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ff);if(!(c<e.near||c>e.far))return{distance:c,point:ig.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var sg=new I,rg=new I,gl=class extends Bh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)sg.fromBufferAttribute(t,s),rg.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+sg.distanceTo(rg);e.setAttribute("lineDistance",new tt(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yr=class extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ag=new ut,$f=new ia,ph=new bs,mh=new I,sa=class extends xn{constructor(e=new Dt,t=new yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ph.copy(i.boundingSphere),ph.applyMatrix4(s),ph.radius+=r,e.ray.intersectsSphere(ph)===!1)return;ag.copy(s).invert(),$f.copy(e.ray).applyMatrix4(ag);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,M=f;p<M;p++){let m=c.getX(p);mh.fromBufferAttribute(u,m),og(mh,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,M=f;p<M;p++)mh.fromBufferAttribute(u,p),og(mh,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function og(n,e,t,i,s,r,a){let o=$f.distanceSqToPoint(n);if(o<t){let l=new I;$f.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var xl=class extends yi{constructor(e=[],t=fa,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ra=class extends yi{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $s=class extends yi{constructor(e,t,i=ls,s,r,a,o=Xn,l=Xn,c,h=Vs,u=1){if(h!==Vs&&h!==Ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yl=class extends $s{constructor(e,t=ls,i=fa,s,r,a=Xn,o=Xn,l,c=Vs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vl=class extends yi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ut=class n extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function p(M,m,g,y,b,_,E,A,v,T,L){let C=_/v,k=E/T,O=_/2,V=E/2,N=A/2,W=v+1,j=T+1,$=0,le=0,q=new I;for(let ne=0;ne<j;ne++){let re=ne*k-V;for(let Oe=0;Oe<W;Oe++){let it=Oe*C-O;q[M]=it*y,q[m]=re*b,q[g]=N,c.push(q.x,q.y,q.z),q[M]=0,q[m]=0,q[g]=A>0?1:-1,h.push(q.x,q.y,q.z),u.push(Oe/v),u.push(1-ne/T),$+=1}}for(let ne=0;ne<T;ne++)for(let re=0;re<v;re++){let Oe=d+re+W*ne,it=d+re+W*(ne+1),J=d+(re+1)+W*(ne+1),Se=d+(re+1)+W*ne;l.push(Oe,it,Se),l.push(it,J,Se),le+=6}o.addGroup(f,le,L),f+=le,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},_l=class n extends Dt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=i*2+r,M=s+1,m=new I,g=new I;for(let y=0;y<=p;y++){let b=0,_=0,E=0,A=0;if(y<=i){let L=y/i,C=L*Math.PI/2;_=-h-e*Math.cos(C),E=e*Math.sin(C),A=-e*Math.cos(C),b=L*u}else if(y<=i+r){let L=(y-i)/r;_=-h+L*t,E=e,A=0,b=u+L*d}else{let L=(y-i-r)/i,C=L*Math.PI/2;_=h+e*Math.sin(C),E=e*Math.cos(C),A=e*Math.sin(C),b=u+d+L*u}let v=Math.max(0,Math.min(1,b/f)),T=0;y===0?T=.5/s:y===p&&(T=-.5/s);for(let L=0;L<=s;L++){let C=L/s,k=C*Math.PI*2,O=Math.sin(k),V=Math.cos(k);g.x=-E*V,g.y=_,g.z=E*O,o.push(g.x,g.y,g.z),m.set(-E*V,A,E*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+T,v)}if(y>0){let L=(y-1)*M;for(let C=0;C<s;C++){let k=L+C,O=L+C+1,V=y*M+C,N=y*M+C+1;a.push(k,O,V),a.push(O,N,V)}}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},vr=class n extends Dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nt=class n extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,M=[],m=i/2,g=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function y(){let _=new I,E=new I,A=0,v=(t-e)/i;for(let T=0;T<=r;T++){let L=[],C=T/r,k=C*(t-e)+e;for(let O=0;O<=s;O++){let V=O/s,N=V*l+o,W=Math.sin(N),j=Math.cos(N);E.x=k*W,E.y=-C*i+m,E.z=k*j,u.push(E.x,E.y,E.z),_.set(W,v,j).normalize(),d.push(_.x,_.y,_.z),f.push(V,1-C),L.push(p++)}M.push(L)}for(let T=0;T<s;T++)for(let L=0;L<r;L++){let C=M[L][T],k=M[L+1][T],O=M[L+1][T+1],V=M[L][T+1];(e>0||L!==0)&&(h.push(C,k,V),A+=3),(t>0||L!==r-1)&&(h.push(k,O,V),A+=3)}c.addGroup(g,A,0),g+=A}function b(_){let E=p,A=new he,v=new I,T=0,L=_===!0?e:t,C=_===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let k=p;for(let O=0;O<=s;O++){let N=O/s*l+o,W=Math.cos(N),j=Math.sin(N);v.x=L*j,v.y=m*C,v.z=L*W,u.push(v.x,v.y,v.z),d.push(0,C,0),A.x=W*.5+.5,A.y=j*.5*C+.5,f.push(A.x,A.y),p++}for(let O=0;O<s;O++){let V=E+O,N=k+O;_===!0?h.push(N,N+1,V):h.push(N+1,N,V),T+=3}c.addGroup(g,T,_===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ln=class n extends nt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},so=class n extends Dt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new I,_=new I,E=new I;for(let A=0;A<t.length;A+=3)f(t[A+0],b),f(t[A+1],_),f(t[A+2],E),l(b,_,E,y)}function l(y,b,_,E){let A=E+1,v=[];for(let T=0;T<=A;T++){v[T]=[];let L=y.clone().lerp(_,T/A),C=b.clone().lerp(_,T/A),k=A-T;for(let O=0;O<=k;O++)O===0&&T===A?v[T][O]=L:v[T][O]=L.clone().lerp(C,O/k)}for(let T=0;T<A;T++)for(let L=0;L<2*(A-T)-1;L++){let C=Math.floor(L/2);L%2===0?(d(v[T][C+1]),d(v[T+1][C]),d(v[T][C])):(d(v[T][C+1]),d(v[T+1][C+1]),d(v[T+1][C]))}}function c(y){let b=new I;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new I;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(_,1-E)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],_=a[y+2],E=a[y+4],A=Math.max(b,_,E),v=Math.min(b,_,E);A>.9&&v<.1&&(b<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,b){let _=y*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function p(){let y=new I,b=new I,_=new I,E=new I,A=new he,v=new he,T=new he;for(let L=0,C=0;L<r.length;L+=9,C+=6){y.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),_.set(r[L+6],r[L+7],r[L+8]),A.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),T.set(a[C+4],a[C+5]),E.copy(y).add(b).add(_).divideScalar(3);let k=m(E);M(A,C+0,y,k),M(v,C+2,b,k),M(T,C+4,_,k)}}function M(y,b,_,E){E<0&&y.x===1&&(a[b]=y.x-1),_.x===0&&_.z===0&&(a[b]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Ws=class n extends so{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new he:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],a=[],o=new I,l=new ut;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(wt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(wt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ro=class extends Di{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gh=class extends ro{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gp(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var lg=new I,cg=new I,kf=new gp,Uf=new gp,Of=new gp,zh=class extends Di{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(cg.subVectors(s[0],s[1]).add(s[0]),c=cg);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(lg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=lg),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),p<1e-4&&(p=M),m<1e-4&&(m=M),kf.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,M,m),Uf.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,M,m),Of.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,M,m)}else this.curveType==="catmullrom"&&(kf.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Uf.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Of.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(kf.calc(l),Uf.calc(l),Of.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hg(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function A_(n,e){let t=1-n;return t*t*e}function R_(n,e){return 2*(1-n)*n*e}function C_(n,e){return n*n*e}function il(n,e,t,i){return A_(n,e)+R_(n,t)+C_(n,i)}function I_(n,e){let t=1-n;return t*t*t*e}function P_(n,e){let t=1-n;return 3*t*t*n*e}function L_(n,e){return 3*(1-n)*n*n*e}function D_(n,e){return n*n*n*e}function sl(n,e,t,i,s){return I_(n,e)+P_(n,t)+L_(n,i)+D_(n,s)}var bl=class extends Di{constructor(e=new he,t=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(sl(e,s.x,r.x,a.x,o.x),sl(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hh=class extends Di{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(sl(e,s.x,r.x,a.x,o.x),sl(e,s.y,r.y,a.y,o.y),sl(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ml=class extends Di{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vh=class extends Di{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends Di{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(il(e,s.x,r.x,a.x),il(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$h=class extends Di{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(il(e,s.x,r.x,a.x),il(e,s.y,r.y,a.y),il(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends Di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(hg(o,l.x,c.x,h.x,u.x),hg(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},ug=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:zh,CubicBezierCurve:bl,CubicBezierCurve3:Hh,EllipseCurve:ro,LineCurve:Ml,LineCurve3:Vh,QuadraticBezierCurve:wl,QuadraticBezierCurve3:$h,SplineCurve:Sl}),Wh=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ug[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ug[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Tl=class extends Wh{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ml(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new wl(this.currentPoint.clone(),new he(e,t),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new bl(this.currentPoint.clone(),new he(e,t),new he(i,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Sl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ro(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ao=class extends Tl{constructor(e){super(e),this.uuid=Tr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Tl().fromJSON(s))}return this}};function N_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ux(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=B_(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return El(r,a,t,o,l,c,0),a}function ux(n,e,t,i,s){let r;if(s===K_(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=dg(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=dg(a/i|0,n[a],n[a+1],r);return r&&oo(r,r.next)&&(Rl(r),r=r.next),r}function aa(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(oo(t,t.next)||ln(t.prev,t,t.next)===0)){if(Rl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function El(n,e,t,i,s,r,a){if(!n)return;!a&&r&&$_(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?k_(n,i,s,r):F_(n)){e.push(l.i,n.i,c.i),Rl(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=U_(aa(n),e),El(n,e,t,i,s,r,2)):a===2&&O_(n,e,t,i,s,r):El(aa(n),e,t,i,s,r,1);break}}}function F_(n){let e=n.prev,t=n,i=n.next;if(ln(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&tl(s,o,r,l,a,c,p.x,p.y)&&ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function k_(n,e,t,i){let s=n.prev,r=n,a=n.next;if(ln(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),M=Math.max(o,l,c),m=Math.max(h,u,d),g=Wf(f,p,e,t,i),y=Wf(M,m,e,t,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=g&&_&&_.z<=y;){if(b.x>=f&&b.x<=M&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&tl(o,h,l,u,c,d,b.x,b.y)&&ln(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=M&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&tl(o,h,l,u,c,d,_.x,_.y)&&ln(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=M&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&tl(o,h,l,u,c,d,b.x,b.y)&&ln(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=M&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&tl(o,h,l,u,c,d,_.x,_.y)&&ln(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function U_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!oo(i,s)&&fx(i,t,t.next,s)&&Al(i,s)&&Al(s,i)&&(e.push(i.i,t.i,s.i),Rl(t),Rl(t.next),t=n=s),t=t.next}while(t!==n);return aa(t)}function O_(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&q_(a,o)){let l=px(a,o);a=aa(a,a.next),l=aa(l,l.next),El(a,e,t,i,s,r,0),El(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function B_(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=ux(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(X_(c))}s.sort(G_);for(let r=0;r<s.length;r++)t=z_(s[r],t);return t}function G_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function z_(n,e){let t=H_(n,e);if(!t)return e;let i=px(t,n);return aa(i,i.next),aa(t,t.next)}function H_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(oo(n,t))return t;do{if(oo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&dx(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Al(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&V_(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function V_(n,e){return ln(n.prev,n,e.prev)<0&&ln(e.next,n,n.next)<0}function $_(n,e,t,i){let s=n;do s.z===0&&(s.z=Wf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,W_(s)}function W_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Wf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function X_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function dx(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function tl(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&dx(n,e,t,i,s,r,a,o)}function q_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Y_(n,e)&&(Al(n,e)&&Al(e,n)&&j_(n,e)&&(ln(n.prev,n,e.prev)||ln(n,e.prev,e))||oo(n,e)&&ln(n.prev,n,n.next)>0&&ln(e.prev,e,e.next)>0)}function ln(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function oo(n,e){return n.x===e.x&&n.y===e.y}function fx(n,e,t,i){let s=xh(ln(n,e,t)),r=xh(ln(n,e,i)),a=xh(ln(t,i,n)),o=xh(ln(t,i,e));return!!(s!==r&&a!==o||s===0&&gh(n,t,e)||r===0&&gh(n,i,e)||a===0&&gh(t,n,i)||o===0&&gh(t,e,i))}function gh(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function xh(n){return n>0?1:n<0?-1:0}function Y_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&fx(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Al(n,e){return ln(n.prev,n,n.next)<0?ln(n,e,n.next)>=0&&ln(n,n.prev,e)>=0:ln(n,e,n.prev)<0||ln(n,n.next,e)<0}function j_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function px(n,e){let t=Xf(n.i,n.x,n.y),i=Xf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function dg(n,e,t,i){let s=Xf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Rl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var qf=class{static triangulate(e,t,i=2){return N_(e,t,i)}},Xa=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];fg(e),pg(i,e);let a=e.length;t.forEach(fg);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,pg(i,t[l]);let o=qf.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function fg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function pg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Kn=class n extends so{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Cl=class n extends so{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},wi=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],M=[],m=[];for(let g=0;g<h;g++){let y=g*d-a;for(let b=0;b<c;b++){let _=b*u-r;p.push(_,-y,0),M.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let b=y+c*g,_=y+c*(g+1),E=y+1+c*(g+1),A=y+1+c*g;f.push(b,_,A),f.push(_,E,A)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},lo=class n extends Dt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new I,p=new he;for(let M=0;M<=s;M++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let M=0;M<s;M++){let m=M*(i+1);for(let g=0;g<i;g++){let y=g+m,b=y,_=y+i+1,E=y+i+2,A=y+1;o.push(b,_,A),o.push(_,E,A)}}this.setIndex(o),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Il=class n extends Dt{constructor(e=new ao([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Xa.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Xa.isClockWise(y)===!0&&(p[m]=y.reverse())}let M=Xa.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=M.length;m<g;m++){let y=M[m],b=y[0]+u,_=y[1]+u,E=y[2]+u;i.push(b,_,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Z_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Z_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var lt=class n extends Dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],M=[],m=[];for(let g=0;g<=i;g++){let y=[],b=g/i,_=a+b*o,E=e*Math.cos(_),A=Math.sqrt(e*e-E*E),v=0;g===0&&a===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let L=T/t,C=s+L*r;u.x=-A*Math.cos(C),u.y=E,u.z=A*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),m.push(L+v,1-b),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let b=h[g][y+1],_=h[g][y],E=h[g+1][y],A=h[g+1][y+1];(g!==0||a>0)&&f.push(b,_,A),(g!==i-1||l<Math.PI)&&f.push(_,E,A)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vi=class n extends Dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,p=new I;for(let M=0;M<=i;M++){let m=a+M/i*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(M/i)}}for(let M=1;M<=i;M++)for(let m=1;m<=s;m++){let g=(s+1)*M+m-1,y=(s+1)*(M-1)+m-1,b=(s+1)*(M-1)+m,_=(s+1)*M+m;l.push(g,y,_),l.push(y,b,_)}this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ma(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(mg(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(mg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ai(n){let e={};for(let t=0;t<n.length;t++){let i=ma(n[t]);for(let s in i)e[s]=i[s]}return e}function mg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function J_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Ks={clone:ma,merge:ai},Q_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q_,this.fragmentShader=e1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ma(e.uniforms),this.uniformsGroups=J_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[i].value=new he().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},co=class extends Sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Et=class extends os{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=au,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xh=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qh=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ha(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function yh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _r=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yh=class extends _r{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zf,endingEnd:zf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hf:r=e,o=2*t-i;break;case Vf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hf:a=e,l=2*i-t;break;case Vf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),M=p*p,m=M*p,g=-d*m+2*d*M-d*p,y=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*M+.5*p,_=f*m-f*M;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+y*a[c+E]+b*a[l+E]+_*a[u+E];return r}},jh=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Kh=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zh=class extends _r{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),M=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let M=a[c+p],m=a[l+p],g=f*d+p*2,y=u[g],b=u[g+1],_=e*d+p*2,E=h[_],A=h[_+1],v=n1(i,t,y,E,s);r[p]=mx(v,M,b,A,m)}return r}};function mx(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function t1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function n1(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=mx(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=t1(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ni=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),yh(e.settings)&&(i.settings={inTangents:Ha(e.settings.inTangents,Array),outTangents:Ha(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rl:t=this.InterpolantFactoryMethodDiscrete;break;case Ph:t=this.InterpolantFactoryMethodLinear;break;case bh:t=this.InterpolantFactoryMethodSmooth;break;case Gf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rl;case this.InterpolantFactoryMethodLinear:return Ph;case this.InterpolantFactoryMethodSmooth:return bh;case this.InterpolantFactoryMethodBezier:return Gf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;yh(this.settings)&&(gg(this.settings.inTangents,e),gg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;yh(this.settings)&&(xg(this.settings.inTangents,e),xg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&a_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===bh,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let M=t[u+p];if(M!==t[d+p]||M!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,yh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function xg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Ph;var br=class extends Ni{constructor(e,t,i){super(e,t,i)}};br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=rl;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var Jh=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}};Jh.prototype.ValueTypeName="color";var Qh=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}};Qh.prototype.ValueTypeName="number";var eu=class extends _r{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new eu(this.times,this.values,this.getValueSize(),e)}};Pl.prototype.ValueTypeName="quaternion";Pl.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends Ni{constructor(e,t,i){super(e,t,i)}};Mr.prototype.ValueTypeName="string";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=rl;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}};tu.prototype.ValueTypeName="vector";var nu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gx=new nu,iu=class{constructor(e){this.manager=e!==void 0?e:gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};iu.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},oa=class extends ho{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bf=new ut,yg=new I,vg=new I,Ll=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yg.setFromMatrixPosition(e.matrixWorld),t.position.copy(yg),vg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Bf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Bf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ja||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Bf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vh=new I,_h=new wn,xs=new I,Dl=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vh,_h,xs),xs.x===1&&xs.y===1&&xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vh,_h,xs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(vh,_h,xs),xs.x===1&&xs.y===1&&xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vh,_h,xs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gr=new I,_g=new he,bg=new he,Wn=class extends Dl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ff*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lh*2*Math.atan(Math.tan(ff*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,_g,bg),t.subVectors(bg,_g)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ff*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yf=class extends Ll{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}},Nl=class extends ho{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Yf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},la=class extends Dl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jf=class extends Ll{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new jf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Va=-90,$a=1,uo=class extends xn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(Va,$a,e,t);s.layers=this.layers,this.add(s);let r=new Wn(Va,$a,e,t);r.layers=this.layers,this.add(r);let a=new Wn(Va,$a,e,t);a.layers=this.layers,this.add(a);let o=new Wn(Va,$a,e,t);o.layers=this.layers,this.add(o);let l=new Wn(Va,$a,e,t);l.layers=this.layers,this.add(l);let c=new Wn(Va,$a,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},su=class extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Fl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=i1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function i1(){this._document.hidden===!1&&this.reset()}var yp="\\[\\]\\.:\\/",s1=new RegExp("["+yp+"]","g"),vp="[^"+yp+"]",r1="[^"+yp.replace("\\.","")+"]",a1=/((?:WC+[\/:])*)/.source.replace("WC",vp),o1=/(WCOD+)?/.source.replace("WCOD",r1),l1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vp),c1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vp),h1=new RegExp("^"+a1+o1+l1+c1+"$"),u1=["material","materials","bones","map"],Kf=class{constructor(e,t,i){let s=i||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(s1,"")}static parseTrackName(e){let t=h1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);u1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=Kf;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k2=new Float32Array(1);var Mg=new ut,kl=class{constructor(e,t,i=0,s=1/0){this.ray=new ia(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mg),this}intersectObject(e,t=!0,i=[]){return Zf(e,this,i,t),i.sort(wg),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Zf(e[s],this,i,t);return i.sort(wg),i}};function wg(n,e){return n.distance-e.distance}function Zf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Zf(r[a],e,t,!0)}}var Ul=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Xe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Tp=class Tp{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Tp.prototype.isMatrix2=!0;var Jf=Tp;function _p(n,e,t,i){let s=d1(i);switch(t){case cp:return n*e;case fu:return n*e/s.components*s.byteLength;case pu:return n*e/s.components*s.byteLength;case Sr:return n*e*2/s.components*s.byteLength;case mu:return n*e*2/s.components*s.byteLength;case hp:return n*e*3/s.components*s.byteLength;case cs:return n*e*4/s.components*s.byteLength;case gu:return n*e*4/s.components*s.byteLength;case Xl:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yl:case jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yu:case _u:return Math.max(n,16)*Math.max(e,8)/4;case xu:case vu:return Math.max(n,8)*Math.max(e,8)/2;case bu:case Mu:case Su:case Tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wu:case Kl:case Eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ou:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zu:case Hu:case Vu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $u:case Wu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zl:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d1(n){switch(n){case Si:case rp:return{byteLength:1,components:1};case go:case ap:case Nn:return{byteLength:2,components:1};case uu:case du:return{byteLength:2,components:4};case ls:case hu:case ji:return{byteLength:4,components:1};case op:case lp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ox(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function y1(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],M=u[f];M.start<=p.start+p.count+1?p.count=Math.max(p.count,M.start+M.count-p.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let M=u[f];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var v1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_1=`#ifdef USE_ALPHAHASH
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
#endif`,b1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T1=`#ifdef USE_AOMAP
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
#endif`,E1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A1=`#ifdef USE_BATCHING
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
#endif`,R1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L1=`#ifdef USE_IRIDESCENCE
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
#endif`,D1=`#ifdef USE_BUMPMAP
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
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H1=`#define PI 3.141592653589793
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
} // validated`,V1=`vec3 transformedNormal = objectNormal;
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
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",j1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eb=`#ifdef USE_ENVMAP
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
#endif`,tb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ib=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rb=`#ifdef USE_GRADIENTMAP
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
}`,ab=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ob=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hb=`#ifdef USE_ENVMAP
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
#endif`,ub=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mb=`PhysicalMaterial material;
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
#endif`,gb=`uniform sampler2D dfgLUT;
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
}`,xb=`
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
#endif`,yb=`#if defined( RE_IndirectDiffuse )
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
#endif`,vb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_b=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ab=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rb=`#if defined( USE_POINTS_UV )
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
#endif`,Cb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ib=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nb=`#ifdef USE_MORPHTARGETS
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
#endif`,Fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ub=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zb=`#ifdef USE_NORMALMAP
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
#endif`,Hb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$b=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iM=`float getShadowMask() {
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
}`,sM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rM=`#ifdef USE_SKINNING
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
#endif`,aM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oM=`#ifdef USE_SKINNING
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
#endif`,lM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dM=`#ifdef USE_TRANSMISSION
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
#endif`,fM=`#ifdef USE_TRANSMISSION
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vM=`uniform sampler2D t2D;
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bM=`uniform float backgroundBlurriness;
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
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SM=`#include <common>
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
}`,TM=`#if DEPTH_PACKING == 3200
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
}`,EM=`#define DISTANCE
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
}`,AM=`#define DISTANCE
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
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`uniform float scale;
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
}`,PM=`uniform vec3 diffuse;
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
}`,LM=`#include <common>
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
}`,DM=`uniform vec3 diffuse;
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
}`,NM=`#define LAMBERT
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
}`,FM=`#define LAMBERT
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
}`,kM=`#define MATCAP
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
}`,UM=`#define MATCAP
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
}`,OM=`#define NORMAL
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
}`,BM=`#define NORMAL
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
}`,GM=`#define PHONG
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
}`,zM=`#define PHONG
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
}`,HM=`#define STANDARD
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
}`,VM=`#define STANDARD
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
}`,$M=`#define TOON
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
}`,WM=`#define TOON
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
}`,XM=`uniform float size;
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
}`,qM=`uniform vec3 diffuse;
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
}`,YM=`#include <common>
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
}`,jM=`uniform vec3 color;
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
}`,KM=`uniform float rotation;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:v1,alphahash_pars_fragment:_1,alphamap_fragment:b1,alphamap_pars_fragment:M1,alphatest_fragment:w1,alphatest_pars_fragment:S1,aomap_fragment:T1,aomap_pars_fragment:E1,batching_pars_vertex:A1,batching_vertex:R1,begin_vertex:C1,beginnormal_vertex:I1,bsdfs:P1,iridescence_fragment:L1,bumpmap_pars_fragment:D1,clipping_planes_fragment:N1,clipping_planes_pars_fragment:F1,clipping_planes_pars_vertex:k1,clipping_planes_vertex:U1,color_fragment:O1,color_pars_fragment:B1,color_pars_vertex:G1,color_vertex:z1,common:H1,defaultnormal_vertex:V1,displacementmap_pars_vertex:$1,displacementmap_vertex:W1,emissivemap_fragment:X1,emissivemap_pars_fragment:q1,colorspace_fragment:Y1,colorspace_pars_fragment:j1,envmap_fragment:K1,envmap_common_pars_fragment:Z1,envmap_pars_fragment:J1,envmap_pars_vertex:Q1,envmap_physical_pars_fragment:hb,envmap_vertex:eb,fog_vertex:tb,fog_pars_vertex:nb,fog_fragment:ib,fog_pars_fragment:sb,gradientmap_pars_fragment:rb,lightmap_pars_fragment:ab,lights_lambert_fragment:ob,lights_lambert_pars_fragment:lb,lights_pars_begin:cb,lights_toon_fragment:ub,lights_toon_pars_fragment:db,lights_phong_fragment:fb,lights_phong_pars_fragment:pb,lights_physical_fragment:mb,lights_physical_pars_fragment:gb,lights_fragment_begin:xb,lights_fragment_maps:yb,lights_fragment_end:vb,lightprobes_pars_fragment:_b,logdepthbuf_fragment:bb,logdepthbuf_pars_fragment:Mb,logdepthbuf_pars_vertex:wb,logdepthbuf_vertex:Sb,map_fragment:Tb,map_pars_fragment:Eb,map_particle_fragment:Ab,map_particle_pars_fragment:Rb,metalnessmap_fragment:Cb,metalnessmap_pars_fragment:Ib,morphinstance_vertex:Pb,morphcolor_vertex:Lb,morphnormal_vertex:Db,morphtarget_pars_vertex:Nb,morphtarget_vertex:Fb,normal_fragment_begin:kb,normal_fragment_maps:Ub,normal_pars_fragment:Ob,normal_pars_vertex:Bb,normal_vertex:Gb,normalmap_pars_fragment:zb,clearcoat_normal_fragment_begin:Hb,clearcoat_normal_fragment_maps:Vb,clearcoat_pars_fragment:$b,iridescence_pars_fragment:Wb,opaque_fragment:Xb,packing:qb,premultiplied_alpha_fragment:Yb,project_vertex:jb,dithering_fragment:Kb,dithering_pars_fragment:Zb,roughnessmap_fragment:Jb,roughnessmap_pars_fragment:Qb,shadowmap_pars_fragment:eM,shadowmap_pars_vertex:tM,shadowmap_vertex:nM,shadowmask_pars_fragment:iM,skinbase_vertex:sM,skinning_pars_vertex:rM,skinning_vertex:aM,skinnormal_vertex:oM,specularmap_fragment:lM,specularmap_pars_fragment:cM,tonemapping_fragment:hM,tonemapping_pars_fragment:uM,transmission_fragment:dM,transmission_pars_fragment:fM,uv_pars_fragment:pM,uv_pars_vertex:mM,uv_vertex:gM,worldpos_vertex:xM,background_vert:yM,background_frag:vM,backgroundCube_vert:_M,backgroundCube_frag:bM,cube_vert:MM,cube_frag:wM,depth_vert:SM,depth_frag:TM,distance_vert:EM,distance_frag:AM,equirect_vert:RM,equirect_frag:CM,linedashed_vert:IM,linedashed_frag:PM,meshbasic_vert:LM,meshbasic_frag:DM,meshlambert_vert:NM,meshlambert_frag:FM,meshmatcap_vert:kM,meshmatcap_frag:UM,meshnormal_vert:OM,meshnormal_frag:BM,meshphong_vert:GM,meshphong_frag:zM,meshphysical_vert:HM,meshphysical_frag:VM,meshtoon_vert:$M,meshtoon_frag:WM,points_vert:XM,points_frag:qM,shadow_vert:YM,shadow_frag:jM,sprite_vert:KM,sprite_frag:ZM},Ae={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ss={basic:{uniforms:ai([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:ai([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:ai([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:ai([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:ai([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:ai([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:ai([Ae.points,Ae.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:ai([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:ai([Ae.common,Ae.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:ai([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:ai([Ae.sprite,Ae.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:ai([Ae.common,Ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:ai([Ae.lights,Ae.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ss.physical={uniforms:ai([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var ju={r:0,b:0,g:0},JM=new ut,Bx=new rt;Bx.set(-1,0,0,0,1,0,0,0,1);function QM(n,e,t,i,s,r){let a=new Fe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let _=y.backgroundBlurriness>0;b=e.get(b,_)}return b}function p(y){let b=!1,_=f(y);_===null?m(a,o):_&&_.isColor&&(m(_,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(y,b){let _=f(b);_&&_.isCubeTexture?(c===void 0&&(c=new ie(new Ut(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:ma(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(JM.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bx),c.material.toneMapped=bt.getTransfer(_.colorSpace)!==Lt,(h!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ie(new wi(2,2),new Sn({name:"BackgroundMaterial",uniforms:ma(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=bt.getTransfer(_.colorSpace)!==Lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(ju,xp(n)),t.buffers.color.setClear(ju.r,ju.g,ju.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:M,dispose:g}}function ew(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(k,O,V,N,W){let j=!1,$=u(k,N,V,O);r!==$&&(r=$,c(r.object)),j=f(k,N,V,W),j&&p(k,N,V,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,_(k,O,V,N),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function h(k){return n.deleteVertexArray(k)}function u(k,O,V,N){let W=N.wireframe===!0,j=i[O.id];j===void 0&&(j={},i[O.id]=j);let $=k.isInstancedMesh===!0?k.id:0,le=j[$];le===void 0&&(le={},j[$]=le);let q=le[V.id];q===void 0&&(q={},le[V.id]=q);let ne=q[W];return ne===void 0&&(ne=d(l()),q[W]=ne),ne}function d(k){let O=[],V=[],N=[];for(let W=0;W<t;W++)O[W]=0,V[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:N,object:k,attributes:{},index:null}}function f(k,O,V,N){let W=r.attributes,j=O.attributes,$=0,le=V.getAttributes();for(let q in le)if(le[q].location>=0){let re=W[q],Oe=j[q];if(Oe===void 0&&(q==="instanceMatrix"&&k.instanceMatrix&&(Oe=k.instanceMatrix),q==="instanceColor"&&k.instanceColor&&(Oe=k.instanceColor)),re===void 0||re.attribute!==Oe||Oe&&re.data!==Oe.data)return!0;$++}return r.attributesNum!==$||r.index!==N}function p(k,O,V,N){let W={},j=O.attributes,$=0,le=V.getAttributes();for(let q in le)if(le[q].location>=0){let re=j[q];re===void 0&&(q==="instanceMatrix"&&k.instanceMatrix&&(re=k.instanceMatrix),q==="instanceColor"&&k.instanceColor&&(re=k.instanceColor));let Oe={};Oe.attribute=re,re&&re.data&&(Oe.data=re.data),W[q]=Oe,$++}r.attributes=W,r.attributesNum=$,r.index=N}function M(){let k=r.newAttributes;for(let O=0,V=k.length;O<V;O++)k[O]=0}function m(k){g(k,0)}function g(k,O){let V=r.newAttributes,N=r.enabledAttributes,W=r.attributeDivisors;V[k]=1,N[k]===0&&(n.enableVertexAttribArray(k),N[k]=1),W[k]!==O&&(n.vertexAttribDivisor(k,O),W[k]=O)}function y(){let k=r.newAttributes,O=r.enabledAttributes;for(let V=0,N=O.length;V<N;V++)O[V]!==k[V]&&(n.disableVertexAttribArray(V),O[V]=0)}function b(k,O,V,N,W,j,$){$===!0?n.vertexAttribIPointer(k,O,V,W,j):n.vertexAttribPointer(k,O,V,N,W,j)}function _(k,O,V,N){M();let W=N.attributes,j=V.getAttributes(),$=O.defaultAttributeValues;for(let le in j){let q=j[le];if(q.location>=0){let ne=W[le];if(ne===void 0&&(le==="instanceMatrix"&&k.instanceMatrix&&(ne=k.instanceMatrix),le==="instanceColor"&&k.instanceColor&&(ne=k.instanceColor)),ne!==void 0){let re=ne.normalized,Oe=ne.itemSize,it=e.get(ne);if(it===void 0)continue;let J=it.buffer,Se=it.type,Pe=it.bytesPerElement,Ve=Se===n.INT||Se===n.UNSIGNED_INT||ne.gpuType===hu;if(ne.isInterleavedBufferAttribute){let Te=ne.data,st=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,Ke=ne.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve,Te.meshPerAttribute);k.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let ve=0;ve<q.locationSize;ve++)m(q.location+ve);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ve=0;ve<q.locationSize;ve++)b(q.location+ve,Oe/q.locationSize,Se,re,st*Pe,(Ke+Oe/q.locationSize*ve)*Pe,Ve)}else{if(ne.isInstancedBufferAttribute){for(let Te=0;Te<q.locationSize;Te++)g(q.location+Te,ne.meshPerAttribute);k.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Te=0;Te<q.locationSize;Te++)m(q.location+Te);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Te=0;Te<q.locationSize;Te++)b(q.location+Te,Oe/q.locationSize,Se,re,Oe*Pe,Oe/q.locationSize*Te*Pe,Ve)}}else if($!==void 0){let re=$[le];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(q.location,re);break;case 3:n.vertexAttrib3fv(q.location,re);break;case 4:n.vertexAttrib4fv(q.location,re);break;default:n.vertexAttrib1fv(q.location,re)}}}}y()}function E(){L();for(let k in i){let O=i[k];for(let V in O){let N=O[V];for(let W in N){let j=N[W];for(let $ in j)h(j[$].object),delete j[$];delete N[W]}}delete i[k]}}function A(k){if(i[k.id]===void 0)return;let O=i[k.id];for(let V in O){let N=O[V];for(let W in N){let j=N[W];for(let $ in j)h(j[$].object),delete j[$];delete N[W]}}delete i[k.id]}function v(k){for(let O in i){let V=i[O];for(let N in V){let W=V[N];if(W[k.id]===void 0)continue;let j=W[k.id];for(let $ in j)h(j[$].object),delete j[$];delete W[k.id]}}}function T(k){for(let O in i){let V=i[O],N=k.isInstancedMesh===!0?k.id:0,W=V[N];if(W!==void 0){for(let j in W){let $=W[j];for(let le in $)h($[le].object),delete $[le];delete W[j]}delete V[N],Object.keys(V).length===0&&delete i[O]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:m,disableUnusedAttributes:y}}function tw(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nw(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==cs&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Si&&v!==ji&&!T&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:E,samples:A}}function iw(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Li,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,b=y*4,_=g.clippingState||null;l.value=_,_=h(p,d,b,f);for(let E=0;E!==b;++E)_[E]=t[E];g.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=l.value,p!==!0||m===null){let g=f+M*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,_=f;b!==M;++b,_+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}var ec=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new xl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ut(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:ma(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:Xs});r.uniforms.tEquirect.value=t;let a=new ie(s,r),o=t.minFilter;return t.minFilter===qs&&(t.minFilter=xi),new uo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},xx=256,sw=3,rw=20,Gx=256,zx=16,aw=3,ow=new I,lw=new Fe,Zu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new uo(1,10,null),this._boxMesh=new ie(new Ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=ow}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(lw));let m=new uo(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_x(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xx,ax(e))}_fromTexture(e,t){e.mapping===fa||e.mapping===mo?this._setSize(e.image.length===0?xx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=yx(e,!1,!1),i=Math.log2(e)-sw;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yx(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fa||e.mapping===mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=_x()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cw(),this._integrationMaterial=hw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zx);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-aw)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Gx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uw());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function yx(n,e,t){return new ec(n,{minFilter:qs,generateMipmaps:e,type:Nn,colorSpace:al,depthBuffer:t})}function tc(n,e,t){return new Sn({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Dn,blending:Xs,depthTest:!1,depthWrite:!1})}function cw(){return tc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gx}u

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
	`)}function hw(){return tc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zx}},`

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
	`)}function uw(){return tc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rw}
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
	`)}function vx(){return tc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _x(){return tc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dw(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ou||f===lu)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let M=new ec(p.height);return M.fromEquirectangularTexture(n,d),e.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ou||f===lu,M=f===fa||f===mo;if(p||M){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Zu(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||M&&y&&l(y)?(i===null&&(i=new Zu(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===ou?d.mapping=fa:f===lu&&(d.mapping=mo),d}function l(d){let f=0,p=6;for(let M=0;M<p;M++)d[M]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function fw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&nl("WebGLRenderer: "+i+" extension not supported."),s}}}function pw(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let M=r.get(p);M&&(e.remove(M),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(p){let M=p.attributes;for(let m in M)e.update(M[m],n.ARRAY_BUFFER)}function u(p){let M=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=M!==null?M.array.length:m.array.length/3-1,b=m.count>=65535?fl:dl,_=new b(Math.ceil(y/3)*6,1),E=_.array;if(M!==null){let v=M.array;g=M.version;for(let T=0,L=0;T<y;T+=3){let C=v[T+0],k=v[T+1],O=v[T+2];E[L++]=C,E[L++]=k,E[L++]=k,E[L++]=O,E[L++]=O,E[L++]=C}}else{g=m.version;for(let v=0,T=0;v<y;v+=3){let L=v+0,C=v+1,k=v+2;E[T++]=L,E[T++]=C,E[T++]=C,E[T++]=k,E[T++]=k,E[T++]=L}}_.version=g;let A=r.get(p);A&&e.remove(A),r.set(p,_)}function d(p){let M=r.get(p);if(M){let m=p.index;m!==null&&M.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let M=s[p].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function mw(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let M=0;for(let m=0;m<f;m++)M+=d[m];t.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function xw(n,e,t){let i=new WeakMap,s=new nn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),M===!0&&(b=3);let _=o.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*E*4*u),v=new hl(A,_,E,u);v.type=ji,v.needsUpdate=!0;let T=b*4;for(let C=0;C<u;C++){let k=m[C],O=g[C],V=y[C],N=_*E*4*C;for(let W=0;W<k.count;W++){let j=W*T;f===!0&&(s.fromBufferAttribute(k,W),A[N+j+0]=s.x,A[N+j+1]=s.y,A[N+j+2]=s.z,A[N+j+3]=0),p===!0&&(s.fromBufferAttribute(O,W),A[N+j+4]=s.x,A[N+j+5]=s.y,A[N+j+6]=s.z,A[N+j+7]=0),M===!0&&(s.fromBufferAttribute(V,W),A[N+j+8]=s.x,A[N+j+9]=s.y,A[N+j+10]=s.z,A[N+j+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new he(_,E)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function yw(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var vw={[Bl]:"LINEAR_TONE_MAPPING",[Gl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[da]:"ACES_FILMIC_TONE_MAPPING",[Vl]:"AGX_TONE_MAPPING",[$l]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function _w(n,e,t,i,s,r){let a=new gn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Dt;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ie(h,u),f=new la(-1,1,1,-1,0,1),p=null,M=null,m=!1,g,y=null,b=[],_=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let v=0;v<b.length;v++){let T=b[v];T.setSize&&T.setSize(E,A)}},this.setEffects=function(E){b=E,_=b.length>0&&b[0].isRenderPass===!0;let A=a.width,v=a.height;b.length>0&&o===null&&(o=new gn(A,v,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(A,v,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&b.some(L=>L.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new $s(A,v),r===!0&&(c.format=Ys,c.type=pa)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let L=0;L<b.length;L++){let C=b[L];C.setSize&&C.setSize(A,v),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,A){if(m||E.toneMapping===Ms&&b.length===0)return!1;if(y=A,A!==null){let v=A.width,T=A.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return _===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Ms,!0},this.hasRenderPass=function(){return _},this.end=function(E,A){E.toneMapping=g,m=!0;let v=a,T=o;for(let L=0;L<b.length;L++){let C=b[L];C.enabled!==!1&&(C.render(E,T,v,A),C.needsSwap!==!1&&(v=T,T=T===o?l:o))}if(p!==E.outputColorSpace||M!==E.toneMapping){p=E.outputColorSpace,M=E.toneMapping,u.defines={},bt.getTransfer(p)===Lt&&(u.defines.SRGB_TRANSFER="");let L=vw[M];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(y),E.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Hx=new yi,Vx=new $s(1,1),$x=new yl(1),Wx=new hl,Xx=new Fh,qx=new xl,bx=[],Mx=[],wx=new Float32Array(16),Sx=new Float32Array(9),Tx=new Float32Array(4);function vo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bx[s];if(r===void 0&&(r=new Float32Array(s),bx[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ju(n,e){let t=Mx[e];t===void 0&&(t=new Int32Array(e),Mx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function bw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2fv(this.addr,e),kn(t,e)}}function ww(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;n.uniform3fv(this.addr,e),kn(t,e)}}function Sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4fv(this.addr,e),kn(t,e)}}function Tw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kn(t,e)}else{if(Fn(t,i))return;Tx.set(i),n.uniformMatrix2fv(this.addr,!1,Tx),kn(t,i)}}function Ew(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kn(t,e)}else{if(Fn(t,i))return;Sx.set(i),n.uniformMatrix3fv(this.addr,!1,Sx),kn(t,i)}}function Aw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kn(t,e)}else{if(Fn(t,i))return;wx.set(i),n.uniformMatrix4fv(this.addr,!1,wx),kn(t,i)}}function Rw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2iv(this.addr,e),kn(t,e)}}function Iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3iv(this.addr,e),kn(t,e)}}function Pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4iv(this.addr,e),kn(t,e)}}function Lw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2uiv(this.addr,e),kn(t,e)}}function Nw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3uiv(this.addr,e),kn(t,e)}}function Fw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4uiv(this.addr,e),kn(t,e)}}function Qu(n){return n.version===0&&(n.compareFunction=fp,n.needsUpdate=!0),n}function kw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Qu(Vx):r=Hx,t.setTexture2D(e||r,s)}function Uw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Xx,s)}function Ow(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Qu($x):r=qx,t.setTextureCube(e||r,s)}function Bw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wx,s)}function Gw(n){switch(n){case 5126:return bw;case 35664:return Mw;case 35665:return ww;case 35666:return Sw;case 35674:return Tw;case 35675:return Ew;case 35676:return Aw;case 5124:case 35670:return Rw;case 35667:case 35671:return Cw;case 35668:case 35672:return Iw;case 35669:case 35673:return Pw;case 5125:return Lw;case 36294:return Dw;case 36295:return Nw;case 36296:return Fw;case 35678:case 36198:case 36298:case 36306:case 35682:return kw;case 35679:case 36299:case 36307:return Uw;case 35680:case 36300:case 36308:case 36293:return Ow;case 36289:case 36303:case 36311:case 36292:return Bw}}function zw(n,e){n.uniform1fv(this.addr,e)}function Hw(n,e){let t=vo(e,this.size,2);n.uniform2fv(this.addr,t)}function Vw(n,e){let t=vo(e,this.size,3);n.uniform3fv(this.addr,t)}function $w(n,e){let t=vo(e,this.size,4);n.uniform4fv(this.addr,t)}function Ww(n,e){let t=vo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xw(n,e){let t=vo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qw(n,e){let t=vo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Yw(n,e){n.uniform1iv(this.addr,e)}function jw(n,e){n.uniform2iv(this.addr,e)}function Kw(n,e){n.uniform3iv(this.addr,e)}function Zw(n,e){n.uniform4iv(this.addr,e)}function Jw(n,e){n.uniform1uiv(this.addr,e)}function Qw(n,e){n.uniform2uiv(this.addr,e)}function eS(n,e){n.uniform3uiv(this.addr,e)}function tS(n,e){n.uniform4uiv(this.addr,e)}function nS(n,e,t){let i=this.cache,s=e.length,r=Ju(t,s);Fn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Qu(Vx):a=Hx;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function iS(n,e,t){let i=this.cache,s=e.length,r=Ju(t,s);Fn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xx,r[a])}function sS(n,e,t){let i=this.cache,s=e.length,r=Ju(t,s);Fn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Qu($x):a=qx;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function rS(n,e,t){let i=this.cache,s=e.length,r=Ju(t,s);Fn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wx,r[a])}function aS(n){switch(n){case 5126:return zw;case 35664:return Hw;case 35665:return Vw;case 35666:return $w;case 35674:return Ww;case 35675:return Xw;case 35676:return qw;case 5124:case 35670:return Yw;case 35667:case 35671:return jw;case 35668:case 35672:return Kw;case 35669:case 35673:return Zw;case 5125:return Jw;case 36294:return Qw;case 36295:return eS;case 36296:return tS;case 35678:case 36198:case 36298:case 36306:case 35682:return nS;case 35679:case 36299:case 36307:return iS;case 35680:case 36300:case 36308:case 36293:return sS;case 36289:case 36303:case 36311:case 36292:return rS}}var Rp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gw(t.type)}},Cp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aS(t.type)}},Ip=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ep=/(\w+)(\])?(\[|\.)?/g;function Ex(n,e){n.seq.push(e),n.map[e.id]=e}function oS(n,e,t){let i=n.name,s=i.length;for(Ep.lastIndex=0;;){let r=Ep.exec(i),a=Ep.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ex(t,c===void 0?new Rp(o,n,e):new Cp(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Ip(o),Ex(t,u)),t=u}}}var xo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);oS(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Ax(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var lS=37297,cS=0;function hS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Rx=new rt;function uS(n){bt._getMatrix(Rx,bt.workingColorSpace,n);let e=`mat3( ${Rx.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case ol:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hS(n.getShaderSource(e),o)}else return r}function dS(n,e){let t=uS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fS={[Bl]:"Linear",[Gl]:"Reinhard",[zl]:"Cineon",[da]:"ACESFilmic",[Vl]:"AgX",[$l]:"Neutral",[Hl]:"Custom"};function pS(n,e){let t=fS[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ku=new I;function mS(){bt.getLuminanceCoefficients(Ku);let n=Ku.x.toFixed(4),e=Ku.y.toFixed(4),t=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ql).join(`
`)}function xS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ql(n){return n!==""}function Ix(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Px(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pp(n){return n.replace(vS,_S)}function _S(n,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pp(t)}var bS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lx(n){return n.replace(bS,MS)}function MS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var wS={[ha]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};function SS(n){return wS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TS={[mo]:"ENVMAP_MODE_REFRACTION"};function ES(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":TS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var AS={[au]:"ENVMAP_BLENDING_MULTIPLY",[Wg]:"ENVMAP_BLENDING_MIX",[Xg]:"ENVMAP_BLENDING_ADD"};function RS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":AS[n.combine]||"ENVMAP_BLENDING_NONE"}function CS(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=SS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ES(t),u=RS(t),d=gS(t),f=xS(r),p=s.createProgram(),M,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ql).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ql).join(`
`),m.length>0&&(m+=`
`)):(M=[Dx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ql).join(`
`),m=[Dx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?mt.tonemapping_pars_fragment:"",t.toneMapping!==Ms?pS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,dS("linearToOutputTexel",t.outputColorSpace),mS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ql).join(`
`)),a=Pp(a),a=Ix(a,t),a=Px(a,t),o=Pp(o),o=Ix(o,t),o=Px(o,t),a=Lx(a),o=Lx(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===mp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+M+a,b=g+m+o,_=Ax(s,s.VERTEX_SHADER,y),E=Ax(s,s.FRAGMENT_SHADER,b);s.attachShader(p,_),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(C){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(_)||"",V=s.getShaderInfoLog(E)||"",N=k.trim(),W=O.trim(),j=V.trim(),$=!0,le=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,E);else{let q=Cx(s,_,"vertex"),ne=Cx(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+q+`
`+ne)}else N!==""?Xe("WebGLProgram: Program Info Log:",N):(W===""||j==="")&&(le=!1);le&&(C.diagnostics={runnable:$,programLog:N,vertexShader:{log:W,prefix:M},fragmentShader:{log:j,prefix:m}})}s.deleteShader(_),s.deleteShader(E),v=new xo(s,p),T=yS(s,p)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,lS)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var IS=0,Lp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dp(e),t.set(e,i)),i}},Dp=class{constructor(e){this.id=IS++,this.code=e,this.usedTimes=0}};function PS(n){return n===Sr||n===Kl||n===Zl}function LS(n,e,t,i,s,r){let a=new Ja,o=new Lp,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,T,L,C,k,O){let V=C.fog,N=k.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,$=e.get(v.envMap||W,j),le=d[v.type],q=i.precision;v.precision!==null&&(q=i.getMaxPrecision(v.precision),q!==v.precision&&Xe("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let ne=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,re=ne!==void 0?ne.length:0,Oe=0;N.morphAttributes.position!==void 0&&(Oe=1),N.morphAttributes.normal!==void 0&&(Oe=2),N.morphAttributes.color!==void 0&&(Oe=3);let it,J,Se,Pe;if(le){let Ee=Ss[le];it=Ee.vertexShader,J=Ee.fragmentShader}else{it=v.vertexShader,J=v.fragmentShader;let Ee=o.getVertexShaderStage(v),Gt=o.getFragmentShaderStage(v);o.update(v,Ee,Gt),Se=Ee.id,Pe=Gt.id}let Ve=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),st=k.isInstancedMesh===!0,Ke=k.isBatchedMesh===!0,ve=!!v.map,Qe=!!v.matcap,_t=!!$,at=_t&&$.isPMREMTexture===!0,Jt=!!v.aoMap,Qt=!!v.lightMap,Mi=!!v.bumpMap&&v.wireframe===!1,an=!!v.normalMap,gs=!!v.displacementMap,zn=!!v.emissiveMap,Vi=!!v.metalnessMap,$i=!!v.roughnessMap,Wi=v.anisotropy>0,U=v.clearcoat>0,Xi=v.diffuseRoughness>0,en=v.dispersion>0,tn=v.retroreflectivity>0,we=v.iridescence>0,In=v.sheen>0,je=v.transmission>0,ot=Wi&&!!v.anisotropyMap,R=U&&!!v.clearcoatMap,w=U&&!!v.clearcoatNormalMap,G=U&&!!v.clearcoatRoughnessMap,ce=Xi&&!!v.diffuseRoughnessMap,te=we&&!!v.iridescenceMap,pe=we&&!!v.iridescenceThicknessMap,_e=In&&!!v.sheenColorMap,Z=In&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ge=!!v.specularColorMap,D=!!v.specularIntensityMap,ee=je&&!!v.transmissionMap,Y=je&&!!v.thicknessMap,xe=!!v.gradientMap,fe=!!v.alphaMap,me=v.alphaTest>0,He=!!v.alphaHash,pt=!!v.extensions,ue=Ms;v.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(ue=n.toneMapping);let $e=at?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,dt={shaderID:le,shaderType:v.type,shaderName:v.name,vertexShader:it,fragmentShader:J,defines:v.defines,customVertexShaderID:Se,customFragmentShaderID:Pe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Ke,batchingColor:Ke&&k._colorsTexture!==null,instancing:st,instancingColor:st&&k.instanceColor!==null,instancingMorph:st&&k.morphTexture!==null,outputColorSpace:Ve===null?n.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ve,matcap:Qe,envMap:_t,envMapMode:_t&&$.mapping,envMapPMREM:at,envMapMaxLod:at?$e.length-1:null,envMapSize:at?$e[0].width:null,aoMap:Jt,lightMap:Qt,bumpMap:Mi,normalMap:an,displacementMap:gs,emissiveMap:zn,normalMapObjectSpace:an&&v.normalMapType===jg,normalMapTangentSpace:an&&v.normalMapType===qu,packedNormalMap:an&&v.normalMapType===qu&&PS(v.normalMap.format),metalnessMap:Vi,roughnessMap:$i,anisotropy:Wi,anisotropyMap:ot,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Xi,diffuseRoughnessMap:ce,dispersion:en,retroreflection:tn,iridescence:we,iridescenceMap:te,iridescenceThicknessMap:pe,sheen:In,sheenColorMap:_e,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:ge,specularIntensityMap:D,transmission:je,transmissionMap:ee,thicknessMap:Y,gradientMap:xe,opaque:v.transparent===!1&&v.blending===po&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:me,alphaHash:He,combine:v.combine,mapUv:ve&&f(v.map.channel),aoMapUv:Jt&&f(v.aoMap.channel),lightMapUv:Qt&&f(v.lightMap.channel),bumpMapUv:Mi&&f(v.bumpMap.channel),normalMapUv:an&&f(v.normalMap.channel),displacementMapUv:gs&&f(v.displacementMap.channel),emissiveMapUv:zn&&f(v.emissiveMap.channel),metalnessMapUv:Vi&&f(v.metalnessMap.channel),roughnessMapUv:$i&&f(v.roughnessMap.channel),anisotropyMapUv:ot&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:ge&&f(v.specularColorMap.channel),specularIntensityMapUv:D&&f(v.specularIntensityMap.channel),transmissionMapUv:ee&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:fe&&f(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(an||Wi),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(ve||fe),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&an===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Oe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:O.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:ve&&v.map.isVideoTexture===!0&&bt.getTransfer(v.map.colorSpace)===Lt,decodeVideoTextureEmissive:zn&&v.emissiveMap.isVideoTexture===!0&&bt.getTransfer(v.emissiveMap.colorSpace)===Lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===zt,flipSided:v.side===Dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:pt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&v.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function M(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)T.push(L),T.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(T,v),g(T,v),T.push(n.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function g(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let T=d[v.type],L;if(T){let C=Ss[T];L=Ks.clone(C.uniforms)}else L=v.uniforms;return L}function b(v,T){let L=h.get(T);return L!==void 0?++L.usedTimes:(L=new CS(n,T,v,s),c.push(L),h.set(T,L)),L}function _(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:y,acquireProgram:b,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:A}}function DS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function NS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Nx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,M,m,g){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:m,group:g},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=M,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function l(d,f,p,M,m,g,y){y.reversedDepth===!0&&(m=-m);let b=o(d,f,p,M,m,g);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(d,f,p,M,m,g){let y=o(d,f,p,M,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||NS),i.length>1&&i.sort(f||Nx),s.length>1&&s.sort(f||Nx)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function FS(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Fx,n.set(i,[a])):s>=r.length?(a=new Fx,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function kS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Fe};break;case"SpotLight":t={position:new I,direction:new I,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function US(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var OS=0;function BS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function GS(n){let e=new kS,t=US(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new ut,a=new ut;function o(c){let h=0,u=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,p=0,M=0,m=0,g=0,y=0,b=0,_=0,E=0,A=0,v=0,T=0,L=0,C=0;c.sort(BS);for(let O=0,V=c.length;O<V;O++){let N=c[O],W=N.color,j=N.intensity,$=N.distance,le=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Sr?le=N.shadow.map.texture:le=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=W.r*j,u+=W.g*j,d+=W.b*j;else if(N.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(N.sh.coefficients[q],j);C++}else if(N.isSunLight){let q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ne=N.shadow,re=t.get(N);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[p]=re,i.sunShadowMap[p]=le;let Oe=ne.getViewportCount();for(let it=0;it<Oe;it++)i.sunShadowMatrix[M+it]=ne.getMatrix(it),i.sunShadowCascade[M+it]=ne._cascadeData[it];M+=Oe,p++}i.sun[f]=q,f++}else if(N.isDirectionalLight){let q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ne=N.shadow,re=t.get(N);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,i.directionalShadow[m]=re,i.directionalShadowMap[m]=le,i.directionalShadowMatrix[m]=N.shadow.matrix,E++}i.directional[m]=q,m++}else if(N.isSpotLight){let q=e.get(N);q.position.setFromMatrixPosition(N.matrixWorld),q.color.copy(W).multiplyScalar(j),q.distance=$,q.coneCos=Math.cos(N.angle),q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),q.decay=N.decay,i.spot[y]=q;let ne=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,ne.updateMatrices(N),N.castShadow&&L++),i.spotLightMatrix[y]=ne.matrix,N.castShadow){let re=t.get(N);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,i.spotShadow[y]=re,i.spotShadowMap[y]=le,v++}y++}else if(N.isRectAreaLight){let q=e.get(N);q.color.copy(W).multiplyScalar(j),q.halfWidth.set(N.width*.5,0,0),q.halfHeight.set(0,N.height*.5,0),i.rectArea[b]=q,b++}else if(N.isPointLight){let q=e.get(N);if(q.color.copy(N.color).multiplyScalar(N.intensity),q.distance=N.distance,q.decay=N.decay,N.castShadow){let ne=N.shadow,re=t.get(N);re.shadowIntensity=ne.intensity,re.shadowBias=ne.bias,re.shadowNormalBias=ne.normalBias,re.shadowRadius=ne.radius,re.shadowMapSize=ne.mapSize,re.shadowCameraNear=ne.camera.near,re.shadowCameraFar=ne.camera.far,i.pointShadow[g]=re,i.pointShadowMap[g]=le,i.pointShadowMatrix[g]=N.shadow.matrix,A++}i.point[g]=q,g++}else if(N.isHemisphereLight){let q=e.get(N);q.skyColor.copy(N.color).multiplyScalar(j),q.groundColor.copy(N.groundColor).multiplyScalar(j),i.hemi[_]=q,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let k=i.hash;(k.sunLength!==f||k.directionalLength!==m||k.pointLength!==g||k.spotLength!==y||k.rectAreaLength!==b||k.hemiLength!==_||k.numSunShadows!==p||k.numDirectionalShadows!==E||k.numPointShadows!==A||k.numSpotShadows!==v||k.numSpotMaps!==T||k.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=b,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-L,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,k.sunLength=f,k.directionalLength=m,k.pointLength=g,k.spotLength=y,k.rectAreaLength=b,k.hemiLength=_,k.numSunShadows=p,k.numDirectionalShadows=E,k.numPointShadows=A,k.numSpotShadows=v,k.numSpotMaps=T,k.numLightProbes=C,i.version=OS++)}function l(c,h){let u=0,d=0,f=0,p=0,M=0,m=0,g=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let _=c[y];if(_.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(_.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=i.rectArea[M];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(_.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function kx(n){let e=new GS(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zS(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new kx(n),e.set(s,[o])):r>=a.length?(o=new kx(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var HS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VS=`uniform sampler2D shadow_pass;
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
}`,$S=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],WS=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ux=new ut,Jl=new I,Ap=new I;function XS(n,e,t){let i=new xr,s=new he,r=new he,a=new nn,o=new Xh,l=new qh,c={},h=t.maxTextureSize,u={[wr]:Dn,[Dn]:wr,[zt]:zt},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:HS,fragmentShader:VS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Dt;p.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ie(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let g=this.type;this.render=function(A,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Eg&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let L=n.getRenderTarget(),C=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Xs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=g!==this.type;V&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(W=>W.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,W=A.length;N<W;N++){let j=A[N],$=j.shadow;if($===void 0){Xe("WebGLShadowMap:",j,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let le=$.getFrameExtents();s.multiply(le),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,$.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=q,$.map===null||V===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===fo){if(j.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new gn(s.x,s.y,{format:Sr,type:Nn,minFilter:xi,magFilter:xi,generateMipmaps:!1}),$.map.texture.name=j.name+".shadowMap",$.map.depthTexture=new $s(s.x,s.y,ji),$.map.depthTexture.name=j.name+".shadowMapDepth",$.map.depthTexture.format=Vs,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Xn,$.map.depthTexture.magFilter=Xn}else j.isPointLight?($.map=new ec(s.x),$.map.depthTexture=new yl(s.x,ls)):($.map=new gn(s.x,s.y),$.map.depthTexture=new $s(s.x,s.y,ls)),$.map.depthTexture.name=j.name+".shadowMap",$.map.depthTexture.format=Vs,this.type===ha?($.map.depthTexture.compareFunction=q?dp:up,$.map.depthTexture.minFilter=xi,$.map.depthTexture.magFilter=xi):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Xn,$.map.depthTexture.magFilter=Xn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ne=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();j.isPointLight!==!0&&$.updateMatrices(j,T);let re=($.camera.layers.mask&4294967294)!==0?$.camera.layers:T.layers;for(let Oe=0;Oe<ne;Oe++){let it=$.getCamera(Oe);if(j.isPointLight){let J=$.camera,Se=$.matrix,Pe=j.distance||J.far;Pe!==J.far&&(J.far=Pe,J.updateProjectionMatrix()),Jl.setFromMatrixPosition(j.matrixWorld),J.position.copy(Jl),Ap.copy(J.position),Ap.add($S[Oe]),J.up.copy(WS[Oe]),J.lookAt(Ap),J.updateMatrixWorld(),Se.makeTranslation(-Jl.x,-Jl.y,-Jl.z),Ux.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Ux,J.coordinateSystem,J.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Oe),n.clear();else{Oe===0&&(n.setRenderTarget($.map),n.clear());let J=$.getViewport(Oe);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}i=$.getFrustum(Oe),_(v,T,it,j,re,this.type)}$.isPointLightShadow!==!0&&this.type===fo&&y($,T),$.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(L,C,k)};function y(A,v){let T=e.update(M);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new gn(s.x,s.y,{format:Sr,type:Nn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(v,null,T,d,M,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(v,null,T,f,M,null)}function b(A,v,T,L){let C=null,k=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(k!==void 0)C=k;else if(C=T.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=C.uuid,V=v.uuid,N=c[O];N===void 0&&(N={},c[O]=N);let W=N[V];W===void 0&&(W=C.clone(),N[V]=W,v.addEventListener("dispose",E)),C=W}if(C.visible=v.visible,C.wireframe=v.wireframe,L===fo?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=n.properties.get(C);O.light=T}return C}function _(A,v,T,L,C,k){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&k===fo)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let N=e.update(A),W=A.material;if(Array.isArray(W)){let j=N.groups;for(let $=0,le=j.length;$<le;$++){let q=j[$],ne=W[q.materialIndex];if(ne&&ne.visible){let re=b(A,ne,L,k);A.onBeforeShadow(n,A,v,T,N,re,q),n.renderBufferDirect(T,null,N,re,A,q),A.onAfterShadow(n,A,v,T,N,re,q)}}}else if(W.visible){let j=b(A,W,L,k);A.onBeforeShadow(n,A,v,T,N,j,null),n.renderBufferDirect(T,null,N,j,A,null),A.onAfterShadow(n,A,v,T,N,j,null)}}let V=A.children;for(let N=0,W=V.length;N<W;N++)_(V[N],v,T,L,C,k)}function E(A){A.target.removeEventListener("dispose",E);for(let T in c){let L=c[T],C=A.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function qS(n,e){function t(){let D=!1,ee=new nn,Y=null,xe=new nn(0,0,0,0);return{setMask:function(fe){Y!==fe&&!D&&(n.colorMask(fe,fe,fe,fe),Y=fe)},setLocked:function(fe){D=fe},setClear:function(fe,me,He,pt,ue){ue===!0&&(fe*=pt,me*=pt,He*=pt),ee.set(fe,me,He,pt),xe.equals(ee)===!1&&(n.clearColor(fe,me,He,pt),xe.copy(ee))},reset:function(){D=!1,Y=null,xe.set(-1,0,0,0)}}}function i(){let D=!1,ee=!1,Y=null,xe=null,fe=null;return{setReversed:function(me){if(ee!==me){let He=e.get("EXT_clip_control");me?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ee=me;let pt=fe;fe=null,this.setClear(pt)}},getReversed:function(){return ee},setTest:function(me){me?Te(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(me){Y!==me&&!D&&(n.depthMask(me),Y=me)},setFunc:function(me){if(ee&&(me=rx[me]),xe!==me){switch(me){case wh:n.depthFunc(n.NEVER);break;case Sh:n.depthFunc(n.ALWAYS);break;case Th:n.depthFunc(n.LESS);break;case qa:n.depthFunc(n.LEQUAL);break;case Eh:n.depthFunc(n.EQUAL);break;case Ah:n.depthFunc(n.GEQUAL);break;case Rh:n.depthFunc(n.GREATER);break;case Ch:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=me}},setLocked:function(me){D=me},setClear:function(me){fe!==me&&(fe=me,ee&&(me=1-me),n.clearDepth(me))},reset:function(){D=!1,Y=null,xe=null,fe=null,ee=!1}}}function s(){let D=!1,ee=null,Y=null,xe=null,fe=null,me=null,He=null,pt=null,ue=null;return{setTest:function($e){D||($e?Te(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function($e){ee!==$e&&!D&&(n.stencilMask($e),ee=$e)},setFunc:function($e,dt,Ee){(Y!==$e||xe!==dt||fe!==Ee)&&(n.stencilFunc($e,dt,Ee),Y=$e,xe=dt,fe=Ee)},setOp:function($e,dt,Ee){(me!==$e||He!==dt||pt!==Ee)&&(n.stencilOp($e,dt,Ee),me=$e,He=dt,pt=Ee)},setLocked:function($e){D=$e},setClear:function($e){ue!==$e&&(n.clearStencil($e),ue=$e)},reset:function(){D=!1,ee=null,Y=null,xe=null,fe=null,me=null,He=null,pt=null,ue=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],M=null,m=!1,g=null,y=null,b=null,_=null,E=null,A=null,v=null,T=new Fe(0,0,0),L=0,C=!1,k=null,O=null,V=null,N=null,W=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,le=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=le>=1):q.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=le>=2);let ne=null,re={},Oe=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),J=new nn().fromArray(Oe),Se=new nn().fromArray(it);function Pe(D,ee,Y,xe){let fe=new Uint8Array(4),me=n.createTexture();n.bindTexture(D,me),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<Y;He++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(ee+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return me}let Ve={};Ve[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ve[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ve[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(n.DEPTH_TEST),a.setFunc(qa),Mi(!1),an(Qf),Te(n.CULL_FACE),Jt(Xs);function Te(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function st(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ke(D,ee){return d[D]!==ee?(n.bindFramebuffer(D,ee),d[D]=ee,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ee),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function ve(D,ee){let Y=p,xe=!1;if(D){Y=f.get(ee),Y===void 0&&(Y=[],f.set(ee,Y));let fe=D.textures;if(Y.length!==fe.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let me=0,He=fe.length;me<He;me++)Y[me]=n.COLOR_ATTACHMENT0+me;Y.length=fe.length,xe=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,xe=!0);xe&&n.drawBuffers(Y)}function Qe(D){return M!==D?(n.useProgram(D),M=D,!0):!1}let _t={[ua]:n.FUNC_ADD,[Rg]:n.FUNC_SUBTRACT,[Cg]:n.FUNC_REVERSE_SUBTRACT};_t[Ig]=n.MIN,_t[Pg]=n.MAX;let at={[Lg]:n.ZERO,[Dg]:n.ONE,[Ng]:n.SRC_COLOR,[np]:n.SRC_ALPHA,[Gg]:n.SRC_ALPHA_SATURATE,[Og]:n.DST_COLOR,[kg]:n.DST_ALPHA,[Fg]:n.ONE_MINUS_SRC_COLOR,[ip]:n.ONE_MINUS_SRC_ALPHA,[Bg]:n.ONE_MINUS_DST_COLOR,[Ug]:n.ONE_MINUS_DST_ALPHA,[zg]:n.CONSTANT_COLOR,[Hg]:n.ONE_MINUS_CONSTANT_COLOR,[Vg]:n.CONSTANT_ALPHA,[$g]:n.ONE_MINUS_CONSTANT_ALPHA};function Jt(D,ee,Y,xe,fe,me,He,pt,ue,$e){if(D===Xs){m===!0&&(st(n.BLEND),m=!1);return}if(m===!1&&(Te(n.BLEND),m=!0),D!==Ag){if(D!==g||$e!==C){if((y!==ua||E!==ua)&&(n.blendEquation(n.FUNC_ADD),y=ua,E=ua),$e)switch(D){case po:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ol:n.blendFunc(n.ONE,n.ONE);break;case ep:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",D);break}else switch(D){case po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ol:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ep:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tp:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",D);break}b=null,_=null,A=null,v=null,T.set(0,0,0),L=0,g=D,C=$e}return}fe=fe||ee,me=me||Y,He=He||xe,(ee!==y||fe!==E)&&(n.blendEquationSeparate(_t[ee],_t[fe]),y=ee,E=fe),(Y!==b||xe!==_||me!==A||He!==v)&&(n.blendFuncSeparate(at[Y],at[xe],at[me],at[He]),b=Y,_=xe,A=me,v=He),(pt.equals(T)===!1||ue!==L)&&(n.blendColor(pt.r,pt.g,pt.b,ue),T.copy(pt),L=ue),g=D,C=!1}function Qt(D,ee){D.side===zt?st(n.CULL_FACE):Te(n.CULL_FACE);let Y=D.side===Dn;ee&&(Y=!Y),Mi(Y),D.blending===po&&D.transparent===!1?Jt(Xs):Jt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let xe=D.stencilWrite;o.setTest(xe),xe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),zn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mi(D){k!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),k=D)}function an(D){D!==Sg?(Te(n.CULL_FACE),D!==O&&(D===Qf?n.cullFace(n.BACK):D===Tg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),O=D}function gs(D){D!==V&&($&&n.lineWidth(D),V=D)}function zn(D,ee,Y){D?(Te(n.POLYGON_OFFSET_FILL),(N!==ee||W!==Y)&&(N=ee,W=Y,a.getReversed()&&(ee=-ee,Y=-Y),n.polygonOffset(ee,Y))):st(n.POLYGON_OFFSET_FILL)}function Vi(D){D?Te(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function $i(D){D===void 0&&(D=n.TEXTURE0+j-1),ne!==D&&(n.activeTexture(D),ne=D)}function Wi(D,ee,Y){Y===void 0&&(ne===null?Y=n.TEXTURE0+j-1:Y=ne);let xe=re[Y];xe===void 0&&(xe={type:void 0,texture:void 0},re[Y]=xe),(xe.type!==D||xe.texture!==ee)&&(ne!==Y&&(n.activeTexture(Y),ne=Y),n.bindTexture(D,ee||Ve[D]),xe.type=D,xe.texture=ee)}function U(){let D=re[ne];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Xi(){try{n.compressedTexImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function en(){try{n.compressedTexImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function tn(){try{n.texSubImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function we(){try{n.texSubImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function In(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function ot(){try{n.texStorage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function R(){try{n.texStorage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function w(){try{n.texImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function G(){try{n.texImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function ce(D){return u[D]!==void 0?u[D]:n.getParameter(D)}function te(D,ee){u[D]!==ee&&(n.pixelStorei(D,ee),u[D]=ee)}function pe(D){J.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function _e(D){Se.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Se.copy(D))}function Z(D,ee){let Y=c.get(ee);Y===void 0&&(Y=new WeakMap,c.set(ee,Y));let xe=Y.get(D);xe===void 0&&(xe=n.getUniformBlockIndex(ee,D.name),n.uniformBlockBinding(ee,xe,xe),Y.set(D,xe))}function Q(D,ee,Y){let fe=c.get(ee).get(D);l[fe]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,Y),l[fe]=Y)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},ne=null,re={},d={},l={},f=new WeakMap,p=[],M=null,m=!1,g=null,y=null,b=null,_=null,E=null,A=null,v=null,T=new Fe(0,0,0),L=0,C=!1,k=null,O=null,V=null,N=null,W=null,J.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:st,bindFramebuffer:Ke,drawBuffers:ve,useProgram:Qe,setBlending:Jt,setMaterial:Qt,setFlipSided:Mi,setCullFace:an,setLineWidth:gs,setPolygonOffset:zn,setScissorTest:Vi,activeTexture:$i,bindTexture:Wi,unbindTexture:U,compressedTexImage2D:Xi,compressedTexImage3D:en,texImage2D:w,texImage3D:G,pixelStorei:te,getParameter:ce,updateUBOMapping:Z,uniformBlockBinding:Q,texStorage2D:ot,texStorage3D:R,texSubImage2D:tn,texSubImage3D:we,compressedTexSubImage2D:In,compressedTexSubImage3D:je,scissor:pe,viewport:_e,reset:ge}}function YS(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,M=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):ll("canvas")}function y(R,w,G){let ce=1,te=ot(R);if((te.width>G||te.height>G)&&(ce=G/Math.max(te.width,te.height)),ce<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let pe=Math.floor(ce*te.width),_e=Math.floor(ce*te.height);d===void 0&&(d=g(pe,_e));let Z=w?g(pe,_e):d;return Z.width=pe,Z.height=_e,Z.getContext("2d").drawImage(R,0,0,pe,_e),Xe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+pe+"x"+_e+")."),Z}else return"data"in R&&Xe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function b(R){return R.generateMipmaps}function _(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(R,w,G,ce,te,pe=!1){if(R!==null){if(n[R]!==void 0)return n[R];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _e;ce&&(_e=e.get("EXT_texture_norm16"),_e||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8),G===n.UNSIGNED_SHORT&&_e&&(Z=_e.R16_EXT),G===n.SHORT&&_e&&(Z=_e.R16_SNORM_EXT)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),w===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8),G===n.UNSIGNED_SHORT&&_e&&(Z=_e.RG16_EXT),G===n.SHORT&&_e&&(Z=_e.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_SHORT&&_e&&(Z=_e.RGB16_EXT),G===n.SHORT&&_e&&(Z=_e.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),w===n.RGBA){let Q=pe?ol:bt.getTransfer(te);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=Q===Lt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&_e&&(Z=_e.RGBA16_EXT),G===n.SHORT&&_e&&(Z=_e.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(R,w){let G;return R?w===null||w===ls||w===pa?G=n.DEPTH24_STENCIL8:w===ji?G=n.DEPTH32F_STENCIL8:w===go&&(G=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ls||w===pa?G=n.DEPTH_COMPONENT24:w===ji?G=n.DEPTH_COMPONENT32F:w===go&&(G=n.DEPTH_COMPONENT16),G}function T(R,w){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Xn&&R.minFilter!==xi?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function L(R){let w=new WeakRef(R);i.get(R).__ref=w,p.add(w),M.register(R,w,w)}function C(R){let w=i.get(R).__ref;w!==void 0&&(p.delete(w),M.unregister(w))}function k(R){V(R.target)}function O(R){N(R.target)}function V(R){R.removeEventListener("dispose",k),C(R),j(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function N(R){R.removeEventListener("dispose",O),C(R),le(R)}function W(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):V(w))}p.clear(),u.clear()}function j(R){let w=i.get(R);if(w.__webglInit===void 0)return;let G=R.source,ce=f.get(G);if(ce){let te=ce[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&$(R),Object.keys(ce).length===0&&f.delete(G)}i.remove(R)}function $(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let G=R.source,ce=f.get(G);delete ce[w.__cacheKey],a.memory.textures--}function le(R){let w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&V(G),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let pe=0;pe<w.__webglFramebuffer[te].length;pe++)n.deleteFramebuffer(w.__webglFramebuffer[te][pe]);else n.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)n.deleteFramebuffer(w.__webglFramebuffer[te]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ce=R.textures;for(let te=0,pe=ce.length;te<pe;te++){let _e=i.get(ce[te]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(ce[te])}i.remove(R)}let q=0;function ne(){q=0}function re(){return q}function Oe(R){q=R}function it(){let R=q;return R>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function J(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function Se(R,w){let G=i.get(R);if(R.isVideoTexture&&In(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let ce=R.image;if(ce===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(G,R,w);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function Pe(R,w){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Qt(G,R,w);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function Ve(R,w){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Qt(G,R,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function Te(R,w){let G=i.get(R);if(R.version>0&&G.__version!==R.version){Mi(G,R,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}let st={[Ya]:n.REPEAT,[ys]:n.CLAMP_TO_EDGE,[Ih]:n.MIRRORED_REPEAT},Ke={[Xn]:n.NEAREST,[qg]:n.NEAREST_MIPMAP_NEAREST,[Wl]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[cu]:n.LINEAR_MIPMAP_NEAREST,[qs]:n.LINEAR_MIPMAP_LINEAR},ve={[Zg]:n.NEVER,[fp]:n.ALWAYS,[Jg]:n.LESS,[up]:n.LEQUAL,[Qg]:n.EQUAL,[dp]:n.GEQUAL,[ex]:n.GREATER,[tx]:n.NOTEQUAL};function Qe(R,w){if(w.type===ji&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===xi||w.magFilter===cu||w.magFilter===Wl||w.magFilter===qs||w.minFilter===xi||w.minFilter===cu||w.minFilter===Wl||w.minFilter===qs)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,st[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,st[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,st[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ke[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ke[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ve[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Xn||w.minFilter!==Wl&&w.minFilter!==qs||w.type===ji&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function _t(R,w){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",k),L(w));let ce=w.source,te=f.get(ce);te===void 0&&(te={},f.set(ce,te));let pe=J(w);if(pe!==R.__cacheKey){te[pe]===void 0&&(te[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),te[pe].usedTimes++;let _e=te[R.__cacheKey];_e!==void 0&&(te[R.__cacheKey].usedTimes--,_e.usedTimes===0&&$(w)),R.__cacheKey=pe,R.__webglTexture=te[pe].texture}return G}function at(R,w,G){return Math.floor(Math.floor(R/G)/w)}function Jt(R,w,G,ce){let pe=R.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,ce,w.data);else{pe.sort((D,ee)=>D.start-ee.start);let _e=0;for(let D=1;D<pe.length;D++){let ee=pe[_e],Y=pe[D],xe=ee.start+ee.count,fe=at(Y.start,w.width,4),me=at(ee.start,w.width,4);Y.start<=xe+1&&fe===me&&at(Y.start+Y.count-1,w.width,4)===fe?ee.count=Math.max(ee.count,Y.start+Y.count-ee.start):(++_e,pe[_e]=Y)}pe.length=_e+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let D=0,ee=pe.length;D<ee;D++){let Y=pe[D],xe=Math.floor(Y.start/4),fe=Math.ceil(Y.count/4),me=xe%w.width,He=Math.floor(xe/w.width),pt=fe,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,He),t.texSubImage2D(n.TEXTURE_2D,0,me,He,pt,ue,G,ce,w.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function Qt(R,w,G){let ce=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=n.TEXTURE_3D);let te=_t(R,w),pe=w.source;t.bindTexture(ce,R.__webglTexture,n.TEXTURE0+G);let _e=i.get(pe);if(pe.version!==_e.__version||te===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&w.image instanceof ImageBitmap)===!1){let ue=bt.getPrimaries(bt.workingColorSpace),$e=w.colorSpace===js?null:bt.getPrimaries(w.colorSpace),dt=w.colorSpace===js||ue===$e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=y(w.image,!1,s.maxTextureSize);Q=je(w,Q);let ge=r.convert(w.format,w.colorSpace),D=r.convert(w.type),ee=A(w.internalFormat,ge,D,w.normalized,w.colorSpace,w.isVideoTexture);Qe(ce,w);let Y,xe=w.mipmaps,fe=w.isVideoTexture!==!0,me=_e.__version===void 0||te===!0,He=pe.dataReady,pt=T(w,Q);if(w.isDepthTexture)ee=v(w.format===Ys,w.type),me&&(fe?t.texStorage2D(n.TEXTURE_2D,1,ee,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,ee,Q.width,Q.height,0,ge,D,null));else if(w.isDataTexture)if(xe.length>0){fe&&me&&t.texStorage2D(n.TEXTURE_2D,pt,ee,xe[0].width,xe[0].height);for(let ue=0,$e=xe.length;ue<$e;ue++)Y=xe[ue],fe?He&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Y.width,Y.height,ge,D,Y.data):t.texImage2D(n.TEXTURE_2D,ue,ee,Y.width,Y.height,0,ge,D,Y.data);w.generateMipmaps=!1}else fe?(me&&t.texStorage2D(n.TEXTURE_2D,pt,ee,Q.width,Q.height),He&&Jt(w,Q,ge,D)):t.texImage2D(n.TEXTURE_2D,0,ee,Q.width,Q.height,0,ge,D,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){fe&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pt,ee,xe[0].width,xe[0].height,Q.depth);for(let ue=0,$e=xe.length;ue<$e;ue++)if(Y=xe[ue],w.format!==cs)if(ge!==null)if(fe){if(He)if(w.layerUpdates.size>0){let dt=_p(Y.width,Y.height,w.format,w.type);for(let Ee of w.layerUpdates){let Gt=Y.data.subarray(Ee*dt/Y.data.BYTES_PER_ELEMENT,(Ee+1)*dt/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Ee,Y.width,Y.height,1,ge,Gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Y.width,Y.height,Q.depth,ge,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,ee,Y.width,Y.height,Q.depth,0,Y.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?He&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Y.width,Y.height,Q.depth,ge,D,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,ee,Y.width,Y.height,Q.depth,0,ge,D,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{fe&&me&&t.texStorage2D(n.TEXTURE_2D,pt,ee,xe[0].width,xe[0].height);for(let ue=0,$e=xe.length;ue<$e;ue++)Y=xe[ue],w.format!==cs?ge!==null?fe?He&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Y.width,Y.height,ge,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,ee,Y.width,Y.height,0,Y.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?He&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Y.width,Y.height,ge,D,Y.data):t.texImage2D(n.TEXTURE_2D,ue,ee,Y.width,Y.height,0,ge,D,Y.data)}else if(w.isDataArrayTexture)if(fe){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pt,ee,Q.width,Q.height,Q.depth),He)if(w.layerUpdates.size>0){let ue=_p(Q.width,Q.height,w.format,w.type);for(let $e of w.layerUpdates){let dt=Q.data.subarray($e*ue/Q.data.BYTES_PER_ELEMENT,($e+1)*ue/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$e,Q.width,Q.height,1,ge,D,dt)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,D,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,Q.width,Q.height,Q.depth,0,ge,D,Q.data);else if(w.isData3DTexture)fe?(me&&t.texStorage3D(n.TEXTURE_3D,pt,ee,Q.width,Q.height,Q.depth),He&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,D,Q.data)):t.texImage3D(n.TEXTURE_3D,0,ee,Q.width,Q.height,Q.depth,0,ge,D,Q.data);else if(w.isFramebufferTexture){if(me)if(fe)t.texStorage2D(n.TEXTURE_2D,pt,ee,Q.width,Q.height);else{let ue=Q.width,$e=Q.height;for(let dt=0;dt<pt;dt++)t.texImage2D(n.TEXTURE_2D,dt,ee,ue,$e,0,ge,D,null),ue>>=1,$e>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let ue=n.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),Q.parentNode!==ue){ue.appendChild(Q),u.add(w),ue.onpaint=$e=>{let dt=$e.changedElements;for(let Ee of u)dt.includes(Ee.image)&&(Ee.needsUpdate=!0)},ue.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let dt=n.RGBA,Ee=n.RGBA,Gt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,dt,Ee,Gt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(fe&&me){let ue=ot(xe[0]);t.texStorage2D(n.TEXTURE_2D,pt,ee,ue.width,ue.height)}for(let ue=0,$e=xe.length;ue<$e;ue++)Y=xe[ue],fe?He&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ge,D,Y):t.texImage2D(n.TEXTURE_2D,ue,ee,ge,D,Y);w.generateMipmaps=!1}else if(fe){if(me){let ue=ot(Q);t.texStorage2D(n.TEXTURE_2D,pt,ee,ue.width,ue.height)}He&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,D,Q)}else t.texImage2D(n.TEXTURE_2D,0,ee,ge,D,Q);b(w)&&w.mipmapsAutoUpdate===!0&&_(ce),_e.__version=pe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Mi(R,w,G){if(w.image.length!==6)return;let ce=_t(R,w),te=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let pe=i.get(te);if(te.version!==pe.__version||ce===!0){t.activeTexture(n.TEXTURE0+G);let _e=bt.getPrimaries(bt.workingColorSpace),Z=w.colorSpace===js?null:bt.getPrimaries(w.colorSpace),Q=w.colorSpace===js||_e===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,ee=[];for(let Ee=0;Ee<6;Ee++)!ge&&!D?ee[Ee]=y(w.image[Ee],!0,s.maxCubemapSize):ee[Ee]=D?w.image[Ee].image:w.image[Ee],ee[Ee]=je(w,ee[Ee]);let Y=ee[0],xe=r.convert(w.format,w.colorSpace),fe=r.convert(w.type),me=A(w.internalFormat,xe,fe,w.normalized,w.colorSpace),He=w.isVideoTexture!==!0,pt=pe.__version===void 0||ce===!0,ue=te.dataReady,$e=T(w,Y);Qe(n.TEXTURE_CUBE_MAP,w);let dt;if(w.isDepthTexture){if(me=v(w.format===Ys,w.type),pt)if(He)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,Y.width,Y.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,me,Y.width,Y.height,0,xe,fe,null)}else if(ge){He&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,me,Y.width,Y.height);for(let Ee=0;Ee<6;Ee++){dt=ee[Ee].mipmaps;for(let Gt=0;Gt<dt.length;Gt++){let Hn=dt[Gt];w.format!==cs?xe!==null?He?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Gt,0,0,Hn.width,Hn.height,xe,Hn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Gt,me,Hn.width,Hn.height,0,Hn.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Gt,0,0,Hn.width,Hn.height,xe,fe,Hn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Gt,me,Hn.width,Hn.height,0,xe,fe,Hn.data)}}}else{if(dt=w.mipmaps,He&&pt){dt.length>0&&$e++;let Ee=ot(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,me,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(D){He?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ee[Ee].width,ee[Ee].height,xe,fe,ee[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,me,ee[Ee].width,ee[Ee].height,0,xe,fe,ee[Ee].data);for(let Gt=0;Gt<dt.length;Gt++){let hr=dt[Gt].image[Ee].image;He?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Gt+1,0,0,hr.width,hr.height,xe,fe,hr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Gt+1,me,hr.width,hr.height,0,xe,fe,hr.data)}}else{He?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,xe,fe,ee[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,me,xe,fe,ee[Ee]);for(let Gt=0;Gt<dt.length;Gt++){let Hn=dt[Gt];He?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Gt+1,0,0,xe,fe,Hn.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Gt+1,me,xe,fe,Hn.image[Ee])}}}b(w)&&w.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),pe.__version=te.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function an(R,w,G,ce,te,pe){let _e=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),Q=A(G.internalFormat,_e,Z,G.normalized,G.colorSpace),ge=i.get(w),D=i.get(G);if(D.__renderTarget=w,!ge.__hasExternalTextures){let ee=Math.max(1,w.width>>pe),Y=Math.max(1,w.height>>pe);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,pe,Q,ee,Y,w.depth,0,_e,Z,null):t.texImage2D(te,pe,Q,ee,Y,0,_e,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),we(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,te,D.__webglTexture,0,tn(w)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,te,D.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function gs(R,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let ce=w.depthTexture,te=ce&&ce.isDepthTexture?ce.type:null,pe=v(w.stencilBuffer,te),_e=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tn(w),pe,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,tn(w),pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,R)}else{let ce=w.textures;for(let te=0;te<ce.length;te++){let pe=ce[te],_e=r.convert(pe.format,pe.colorSpace),Z=r.convert(pe.type),Q=A(pe.internalFormat,_e,Z,pe.normalized,pe.colorSpace);we(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tn(w),Q,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,tn(w),Q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Q,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zn(R,w,G){let ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(w.depthTexture);te.__renderTarget=w;let pe=ce?w.depthTexture.image[0]:w.depthTexture.image;(!te.__webglTexture||pe.width!==w.width||pe.height!==w.height)&&(pe.width=w.width,pe.height=w.height,w.depthTexture.needsUpdate=!0),ce?Te(w.depthTexture,0):Se(w.depthTexture,0);let _e=te.__webglTexture,Z=tn(w),Q=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ge=w.depthTexture.format===Ys?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Vs)we(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,_e,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,_e,0);else if(w.depthTexture.format===Ys)we(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,_e,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vi(R){let w=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ce=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",te)};ce.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=ce}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ce=0;ce<6;ce++)zn(w.__webglFramebuffer[ce],R,ce);else R.texture.mipmaps.length>0?zn(w.__webglFramebuffer[0],R,0):zn(w.__webglFramebuffer,R,0);else if(G){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=n.createRenderbuffer(),gs(w.__webglDepthbuffer[ce],R,!1);else{let te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,pe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),gs(w.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $i(R,w,G){let ce=i.get(R);w!==void 0&&an(ce.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Vi(R)}function Wi(R){let w=R.texture,G=i.get(R),ce=i.get(w);R.addEventListener("dispose",O),L(R);let te=R.textures,pe=R.isWebGLCubeRenderTarget===!0,_e=te.length>1;if(_e||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=w.version,a.memory.textures++),pe){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let Q=0;Q<w.mipmaps.length;Q++)G.__webglFramebuffer[Z][Q]=n.createFramebuffer()}else G.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)G.__webglFramebuffer[Z]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(_e)for(let Z=0,Q=te.length;Z<Q;Z++){let ge=i.get(te[Z]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&we(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){let Q=te[Z];G.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let ge=r.convert(Q.format,Q.colorSpace),D=r.convert(Q.type),ee=A(Q.internalFormat,ge,D,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),Y=tn(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,ee,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),gs(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)an(G.__webglFramebuffer[Z][Q],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else an(G.__webglFramebuffer[Z],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(w)?_(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let Z=0,Q=te.length;Z<Q;Z++){let ge=te[Z],D=i.get(ge),ee=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,D.__webglTexture),Qe(ee,ge),an(G.__webglFramebuffer,R,ge,n.COLOR_ATTACHMENT0+Z,ee,0),b(ge)&&_(ee)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ce.__webglTexture),Qe(Z,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)an(G.__webglFramebuffer[Q],R,w,n.COLOR_ATTACHMENT0,Z,Q);else an(G.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,Z,0);b(w)?_(Z):w.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Vi(R)}function U(R){let w=R.textures;for(let G=0,ce=w.length;G<ce;G++){let te=w[G];if(b(te)&&te.mipmapsAutoUpdate===!0){let pe=E(R),_e=i.get(te).__webglTexture;t.bindTexture(pe,_e),_(pe),t.unbindTexture()}}}let Xi=[];function en(R){if(R.samples>0){if(we(R)===!1){let w=R.textures,G=R.width,ce=R.height,te=n.COLOR_BUFFER_BIT,pe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(R),Z=w.length>1;if(Z)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let D=i.get(w[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,G,ce,0,0,G,ce,te,n.NEAREST),l===!0&&(Xi.length=0,Xi.push(n.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xi.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let D=i.get(w[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function tn(R){return Math.min(s.maxSamples,R.samples)}function we(R){let w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function In(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function je(R,w){let G=R.colorSpace,ce=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==al&&G!==js&&(bt.getTransfer(G)===Lt?(ce!==cs||te!==Si)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",G)),w}function ot(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=ne,this.getTextureUnits=re,this.setTextureUnits=Oe,this.setTexture2D=Se,this.setTexture2DArray=Pe,this.setTexture3D=Ve,this.setTextureCube=Te,this.rebindTextures=$i,this.setupRenderTarget=Wi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=Vi,this.setupFrameBufferTexture=an,this.useMultisampledRTT=we,this.dispose=W}function jS(n,e){function t(i,s=js){let r,a=bt.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===uu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===du)return n.UNSIGNED_SHORT_5_5_5_1;if(i===op)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rp)return n.BYTE;if(i===ap)return n.SHORT;if(i===go)return n.UNSIGNED_SHORT;if(i===hu)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===ji)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===cp)return n.ALPHA;if(i===hp)return n.RGB;if(i===cs)return n.RGBA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Ys)return n.DEPTH_STENCIL;if(i===fu)return n.RED;if(i===pu)return n.RED_INTEGER;if(i===Sr)return n.RG;if(i===mu)return n.RG_INTEGER;if(i===gu)return n.RGBA_INTEGER;if(i===Xl||i===ql||i===Yl||i===jl)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ql)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xu||i===yu||i===vu||i===_u)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_u)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bu||i===Mu||i===wu||i===Su||i===Tu||i===Kl||i===Eu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bu||i===Mu)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Su)return r.COMPRESSED_R11_EAC;if(i===Tu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Kl)return r.COMPRESSED_RG11_EAC;if(i===Eu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Au||i===Ru||i===Cu||i===Iu||i===Pu||i===Lu||i===Du||i===Nu||i===Fu||i===ku||i===Uu||i===Ou||i===Bu||i===Gu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Au)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ru)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Iu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Du)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ku)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ou)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zu||i===Hu||i===Vu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zu)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$u||i===Wu||i===Zl||i===Xu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$u)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var KS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZS=`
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

}`,Np=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new vl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Sn({vertexShader:KS,fragmentShader:ZS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ie(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fp=class extends vs{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,M=typeof XRWebGLBinding!="undefined",m=new Np,g={},y=t.getContextAttributes(),b=null,_=null,E=[],A=[],v=new he,T=null,L=null,C=new Wn;C.viewport=new nn;let k=new Wn;k.viewport=new nn;let O=[C,k],V=new su,N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Se=E[J];return Se===void 0&&(Se=new Qa,E[J]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(J){let Se=E[J];return Se===void 0&&(Se=new Qa,E[J]=Se),Se.getGripSpace()},this.getHand=function(J){let Se=E[J];return Se===void 0&&(Se=new Qa,E[J]=Se),Se.getHandSpace()};function j(J){let Se=A.indexOf(J.inputSource);if(Se===-1)return;let Pe=E[Se];Pe!==void 0&&(Pe.update(J.inputSource,J.frame,c||a),Pe.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",le);for(let J=0;J<E.length;J++){let Se=A[J];Se!==null&&(A[J]=null,E[J].disconnect(Se))}N=null,W=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(b),f=null,d=null,u=null,s=null,_=null,it.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(v.width,v.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",$),s.addEventListener("inputsourceschange",le),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ve=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=y.stencil?Ys:Vs,Ve=y.stencil?pa:ls);let st={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(st),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new gn(d.textureWidth,d.textureHeight,{format:cs,type:Si,depthTexture:new $s(d.textureWidth,d.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new gn(f.framebufferWidth,f.framebufferHeight,{format:cs,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(J){for(let Se=0;Se<J.removed.length;Se++){let Pe=J.removed[Se],Ve=A.indexOf(Pe);Ve>=0&&(A[Ve]=null,E[Ve].disconnect(Pe))}for(let Se=0;Se<J.added.length;Se++){let Pe=J.added[Se],Ve=A.indexOf(Pe);if(Ve===-1){for(let st=0;st<E.length;st++)if(st>=A.length){A.push(Pe),Ve=st;break}else if(A[st]===null){A[st]=Pe,Ve=st;break}if(Ve===-1)break}let Te=E[Ve];Te&&Te.connect(Pe)}}function q(J,Se){Se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Se=J.near,Pe=J.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),V.near=k.near=C.near=Se,V.far=k.far=C.far=Pe,(N!==V.near||W!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,W=V.far),V.layers.mask=J.layers.mask|6,C.layers.mask=V.layers.mask&-5,k.layers.mask=V.layers.mask&-3;let Ve=J.parent,Te=V.cameras;q(V,Ve);for(let st=0;st<Te.length;st++)q(Te[st],Ve);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),ne(J,V,Ve)};function ne(J,Se,Pe){Pe===null?J.matrix.copy(Se.matrixWorld):(J.matrix.copy(Pe.matrixWorld),J.matrix.invert(),J.matrix.multiply(Se.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Se.projectionMatrix),J.projectionMatrixInverse.copy(Se.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Lh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(J){return g[J]};let re=null;function Oe(J,Se){if(h=Se.getViewerPose(c||a),p=Se,h!==null){let Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ve=!1;Pe.length!==V.cameras.length&&(V.cameras.length=0,Ve=!0);for(let ve=0;ve<Pe.length;ve++){let Qe=Pe[ve],_t=null;if(f!==null)_t=f.getViewport(Qe);else{let Jt=u.getViewSubImage(d,Qe);_t=Jt.viewport,ve===0&&(e.setRenderTargetTextures(_,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(_))}let at=O[ve];at===void 0&&(at=new Wn,at.layers.enable(ve),at.viewport=new nn,O[ve]=at),at.matrix.fromArray(Qe.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Qe.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(_t.x,_t.y,_t.width,_t.height),ve===0&&(V.matrix.copy(at.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ve===!0&&V.cameras.push(at)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=i.getBinding();let ve=u.getDepthInformation(Pe[0]);ve&&ve.isValid&&ve.texture&&m.init(ve,s.renderState)}if(Te&&Te.includes("camera-access")&&M){e.state.unbindTexture(),u=i.getBinding();for(let ve=0;ve<Pe.length;ve++){let Qe=Pe[ve].camera;if(Qe){let _t=g[Qe];_t||(_t=new vl,g[Qe]=_t);let at=u.getCameraImage(Qe);_t.sourceTexture=at}}}}for(let Pe=0;Pe<E.length;Pe++){let Ve=A[Pe],Te=E[Pe];Ve!==null&&Te!==void 0&&Te.update(Ve,Se,c||a)}re&&re(J,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),p=null}let it=new Ox;it.setAnimationLoop(Oe),this.setAnimationLoop=function(J){re=J},this.dispose=function(){}}},JS=new ut,Yx=new rt;Yx.set(-1,0,0,0,1,0,0,0,1);function QS(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,xp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,b,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),b=y.envMap,_=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(JS.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eT(n,e,t,i){let s={},r={};function a(y,b){let _=b.program;i.uniformBlockBinding(y,_,s[y.id])}function o(y,b){let _=s[y.id];_===void 0&&(p(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let E=b.program;i.updateUBOMapping(y,E);let A=e.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){let b=n.createBuffer(),_=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],_=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,v=_.length;A<v;A++){let T=_[A];if(Array.isArray(T))for(let L=0,C=T.length;L<C;L++)h(T[L],A,L,E);else h(T,A,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,b,_,E){if(d(y,b,_,E)===!0){let A=y.__offset,v=y.value;if(Array.isArray(v)){let T=0;for(let L=0;L<v.length;L++){let C=v[L],k=M(C,!0);u(C,y.__data,T),T+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,y.__data)}}function u(y,b,_){typeof y=="number"||typeof y=="boolean"?b[_]=y:y.isMatrix3?(b[_]=y.elements[0],b[_+1]=y.elements[1],b[_+2]=y.elements[2],b[_+3]=0,b[_+4]=y.elements[3],b[_+5]=y.elements[4],b[_+6]=y.elements[5],b[_+7]=0,b[_+8]=y.elements[6],b[_+9]=y.elements[7],b[_+10]=y.elements[8],b[_+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-_),_):y.toArray(b,_)}function d(y,b,_,E){let A=y.value,v=b+"_"+_;if(Array.isArray(A)){E[v]===void 0&&(E[v]=[]);let T=E[v],L=!1;for(let C=0;C<A.length;C++)f(A[C],T,C)===!0&&(L=!0);return L}return f(A,E,v)}function f(y,b,_){if(b[_]===void 0)return typeof y=="number"||typeof y=="boolean"?b[_]=y:ArrayBuffer.isView(y)?b[_]=y.slice():b[_]=y.clone(),!0;{let E=b[_];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return b[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let b=y.uniforms,_=0,E=16;for(let v=0,T=b.length;v<T;v++){let L=Array.isArray(b[v])?b[v]:[b[v]];for(let C=0,k=L.length;C<k;C++){let O=L[C],V=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(b[v])||Array.isArray(O.value),W=_;for(let $=0,le=V.length;$<le;$++){let q=V[$],ne=M(q,N),re=_%E,Oe=re%ne.boundary,it=re+Oe;_+=Oe,it!==0&&E-it<ne.storage&&(_+=E-it),$===0&&(W=_),_+=ne.storage}let j=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new j((_-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let A=_%E;return A>0&&(_+=E-A),y.__size=_,y.__cache={},this}function M(y,b){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let b=y.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var tT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;function nT(){return ws===null&&(ws=new ml(tT,16,16,Sr,Nn),ws.name="DFG_LUT",ws.minFilter=xi,ws.magFilter=xi,ws.wrapS=ys,ws.wrapT=ys,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var yo=class{constructor(e={}){let{canvas:t=nx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Si}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let M=f,m=new Set([gu,mu,pu]),g=new Set([Si,ls,go,pa,uu,du]),y=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,A=null,v=[],T=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,k=!1,O=null,V=null,N=null,W=null;this._outputColorSpace=Mn;let j=0,$=0,le=null,q=-1,ne=null,re=new nn,Oe=new nn,it=null,J=new Fe(0),Se=0,Pe=t.width,Ve=t.height,Te=1,st=null,Ke=null,ve=new nn(0,0,Pe,Ve),Qe=new nn(0,0,Pe,Ve),_t=!1,at=new xr,Jt=new kh,Qt=!1,Mi=!1,an=new ut,gs=new I,zn=new nn,Vi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$i=!1;function Wi(){return le===null?Te:1}let U=i;function Xi(S,F){return t.getContext(S,F)}let en,tn,we,In,je,ot,R,w,G,ce,te,pe,_e,Z,Q,ge,D,ee,Y,xe,fe,me,He;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),U===null){let F="webgl2";if(U=Xi(F,S),U===null)throw Xi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(S){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ze("WebGLRenderer: "+S.message),S}function pt(){en=new fw(U),en.init(),fe=new jS(U,en),tn=new nw(U,en,e,fe),we=new qS(U,en),tn.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),V=U.createFramebuffer(),N=U.createFramebuffer(),W=U.createFramebuffer(),In=new gw(U),je=new DS,ot=new YS(U,en,we,je,tn,fe,In),R=new dw(C),w=new y1(U),me=new ew(U,w),G=new pw(U,w,In,me),ce=new yw(U,G,w,me,In),ee=new xw(U,tn,ot),Q=new iw(je),te=new LS(C,R,en,tn,me,Q),pe=new QS(C,je),_e=new FS,Z=new zS(en),D=new QM(C,R,we,ce,p,l),ge=new XS(C,ce,tn),He=new eT(U,In,tn,we),Y=new tw(U,en,In),xe=new mw(U,en,In),In.programs=te.programs,C.capabilities=tn,C.extensions=en,C.properties=je,C.renderLists=_e,C.shadowMap=ge,C.state=we,C.info=In}M!==Si&&(L=new _w(M,t.width,t.height,o,s,r));let ue=new Fp(C,U);this.xr=ue,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=en.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=en.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(S){S!==void 0&&(Te=S,this.setSize(Pe,Ve,!1))},this.getSize=function(S){return S.set(Pe,Ve)},this.setSize=function(S,F,H=!0){if(ue.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=S,Ve=F,t.width=Math.floor(S*Te),t.height=Math.floor(F*Te),H===!0&&(t.style.width=S+"px",t.style.height=F+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(Pe*Te,Ve*Te).floor()},this.setDrawingBufferSize=function(S,F,H){Pe=S,Ve=F,Te=H,t.width=Math.floor(S*H),t.height=Math.floor(F*H),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(M===Si){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(re)},this.getViewport=function(S){return S.copy(ve)},this.setViewport=function(S,F,H,B){S.isVector4?ve.set(S.x,S.y,S.z,S.w):ve.set(S,F,H,B),we.viewport(re.copy(ve).multiplyScalar(Wi()).round())},this.getScissor=function(S){return S.copy(Qe)},this.setScissor=function(S,F,H,B){S.isVector4?Qe.set(S.x,S.y,S.z,S.w):Qe.set(S,F,H,B),we.scissor(Oe.copy(Qe).multiplyScalar(Wi()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(S){we.setScissorTest(_t=S)},this.setOpaqueSort=function(S){st=S},this.setTransparentSort=function(S){Ke=S},this.getClearColor=function(S){return S.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,H=!0){let B=0;if(S){let z=!1;if(le!==null){let be=le.texture.format;z=m.has(be)}if(z){let be=le.texture.type,Ne=g.has(be),ye=D.getClearColor(),Ce=D.getClearAlpha(),Ge=ye.r,ht=ye.g,St=ye.b;Ne?(y[0]=Ge,y[1]=ht,y[2]=St,y[3]=Ce,U.clearBufferuiv(U.COLOR,0,y)):(b[0]=Ge,b[1]=ht,b[2]=St,b[3]=Ce,U.clearBufferiv(U.COLOR,0,b))}else B|=U.COLOR_BUFFER_BIT}F&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),D.dispose(),_e.dispose(),Z.dispose(),ot.dispose(),je.dispose(),R.dispose(),ce.dispose(),G.dispose(),me.dispose(),He.dispose(),te.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",T0),ue.removeEventListener("sessionend",E0),Yr.stop()};function $e(S){S.preventDefault(),cl("WebGLRenderer: Context Lost."),k=!0}function dt(){cl("WebGLRenderer: Context Restored."),k=!1;let S=In.autoReset,F=ge.enabled,H=ge.autoUpdate,B=ge.needsUpdate,z=ge.type;pt(),In.autoReset=S,ge.enabled=F,ge.autoUpdate=H,ge.needsUpdate=B,ge.type=z}function Ee(S){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Gt(S){let F=S.target;F.removeEventListener("dispose",Gt),Hn(F)}function Hn(S){hr(S),je.remove(S)}function hr(S){let F=je.get(S).programs;F!==void 0&&(F.forEach(function(H){te.releaseProgram(H)}),S.isShaderMaterial&&te.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,H,B,z,be){F===null&&(F=Vi);let Ne=z.isMesh&&z.matrixWorld.determinantAffine()<0,ye=t_(S,F,H,B,z);we.setMaterial(B,Ne);let Ce=H.index,Ge=1;if(B.wireframe===!0){if(Ce=G.getWireframeAttribute(H),Ce===void 0)return;Ge=2}let ht=H.drawRange,St=H.attributes.position,ke=ht.start*Ge,Tt=(ht.start+ht.count)*Ge;be!==null&&(ke=Math.max(ke,be.start*Ge),Tt=Math.min(Tt,(be.start+be.count)*Ge)),Ce!==null?(ke=Math.max(ke,0),Tt=Math.min(Tt,Ce.count)):St!=null&&(ke=Math.max(ke,0),Tt=Math.min(Tt,St.count));let _n=Tt-ke;if(_n<0||_n===1/0)return;me.setup(z,B,ye,H,Ce);let Xt,$t=Y;if(Ce!==null&&(Xt=w.get(Ce),$t=xe,$t.setIndex(Xt)),z.isMesh)B.wireframe===!0?(we.setLineWidth(B.wireframeLinewidth*Wi()),$t.setMode(U.LINES)):$t.setMode(U.TRIANGLES);else if(z.isLine){let ti=B.linewidth;ti===void 0&&(ti=1),we.setLineWidth(ti*Wi()),z.isLineSegments?$t.setMode(U.LINES):z.isLineLoop?$t.setMode(U.LINE_LOOP):$t.setMode(U.LINE_STRIP)}else z.isPoints?$t.setMode(U.POINTS):z.isSprite&&$t.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(en.get("WEBGL_multi_draw"))$t.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let ti=z._multiDrawStarts,Ue=z._multiDrawCounts,mi=z._multiDrawCount,kt=Ce?w.get(Ce).bytesPerElement:1,jr=je.get(B).currentProgram.getUniforms();for(let ni=0;ni<mi;ni++)jr.setValue(U,"_gl_DrawID",ni),$t.render(ti[ni]/kt,Ue[ni])}else if(z.isInstancedMesh)$t.renderInstances(ke,_n,z.count);else if(H.isInstancedBufferGeometry){let ti=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ue=Math.min(H.instanceCount,ti);$t.renderInstances(ke,_n,Ue)}else $t.render(ke,_n)};function S0(S,F,H,B){O!==null&&S.isNodeMaterial&&O.setObject(B,S),Qt===!0&&Q.setState(S,H,!1),S.transparent===!0&&S.side===zt&&S.forceSinglePass===!1?(S.side=Dn,S.needsUpdate=!0,$o(S,F,B),S.side=wr,S.needsUpdate=!0,$o(S,F,B),S.side=zt):$o(S,F,B)}this.compile=function(S,F,H=null){H===null&&(H=S),O!==null&&O.renderStart(S,F,H),A=Z.get(H),A.init(F),T.push(A),H.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),S!==H&&S.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),Mi=this.localClippingEnabled,Qt=Q.init(this.clippingPlanes,Mi),Qt===!0&&Q.setGlobalState(this.clippingPlanes,F),O!==null&&ge.render(A.state.shadowsArray,H,F);let B=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let be=z.material;if(be)if(Array.isArray(be))for(let Ne=0;Ne<be.length;Ne++){let ye=be[Ne];S0(ye,H,F,z),B.add(ye)}else S0(be,H,F,z),B.add(be)}),A=T.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(S,F,H=null){let B=this.compile(S,F,H);return new Promise(z=>{function be(){if(B.forEach(function(Ne){let Ce=je.get(Ne).currentProgram;(Ce===void 0||Ce.isReady())&&B.delete(Ne)}),B.size===0){z(S);return}setTimeout(be,10)}en.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let uf=null;function Qv(S){uf&&uf(S)}function T0(){Yr.stop()}function E0(){Yr.start()}let Yr=new Ox;Yr.setAnimationLoop(Qv),typeof self!="undefined"&&Yr.setContext(self),this.setAnimationLoop=function(S){uf=S,ue.setAnimationLoop(S),S===null?Yr.stop():Yr.start()},ue.addEventListener("sessionstart",T0),ue.addEventListener("sessionend",E0),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;O!==null&&O.renderStart(S,F);let H=ue.enabled===!0&&ue.isPresenting===!0,B=L!==null&&(le===null||H)&&L.begin(C,le);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(F),F=ue.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,F,le),A=Z.get(S,T.length),A.init(F),A.state.textureUnits=ot.getTextureUnits(),T.push(A),an.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Jt.setFromArrayCamera(F):at.setFromProjectionMatrix(an,Yi,F.reversedDepth),Mi=this.localClippingEnabled,Qt=Q.init(this.clippingPlanes,Mi),E=_e.get(S,v.length),E.init(),v.push(E),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ne=C.xr.getDepthSensingMesh();Ne!==null&&df(Ne,F,-1/0,C.sortObjects)}df(S,F,0,C.sortObjects),E.finish(),O!==null&&O.updateLights(A.state.lightsArray),C.sortObjects===!0&&E.sort(st,Ke),$i=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,$i&&D.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),Qt===!0&&Q.beginShadows();let z=A.state.shadowsArray;if(ge.render(z,S,F),Qt===!0&&Q.endShadows(),(B&&L.hasRenderPass())===!1){let Ne=E.opaque,ye=E.transmissive;if(A.setupLights(),F.isArrayCamera){let Ce=F.cameras;if(ye.length>0)for(let Ge=0,ht=Ce.length;Ge<ht;Ge++){let St=Ce[Ge];R0(Ne,ye,S,St)}$i&&D.render(S);for(let Ge=0,ht=Ce.length;Ge<ht;Ge++){let St=Ce[Ge];A0(E,S,St,St.viewport)}}else ye.length>0&&R0(Ne,ye,S,F),$i&&D.render(S),A0(E,S,F)}le!==null&&$===0&&(ot.updateMultisampleRenderTarget(le),ot.updateRenderTargetMipmap(le)),B&&L.end(C),S.isScene===!0&&S.onAfterRender(C,S,F),me.resetDefaultState(),q=-1,ne=null,T.pop(),T.length>0?(A=T[T.length-1],ot.setTextureUnits(A.state.textureUnits),Qt===!0&&Q.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,O!==null&&O.renderEnd()};function df(S,F,H,B){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let Ne=F.isArrayCamera?Jt:at;if(!S.frustumCulled||S.intersectsFrustum(Ne)){B&&zn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(an);let ye=ce.update(S),Ce=S.material;Ce.visible&&E.push(S,ye,Ce,H,zn.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let Ne=F.isArrayCamera?Jt:at;if(!S.frustumCulled||S.intersectsFrustum(Ne)){let ye=ce.update(S),Ce=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),zn.copy(S.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),zn.copy(ye.boundingSphere.center)),zn.applyMatrix4(S.matrixWorld).applyMatrix4(an)),Array.isArray(Ce)){let Ge=ye.groups;for(let ht=0,St=Ge.length;ht<St;ht++){let ke=Ge[ht],Tt=Ce[ke.materialIndex];Tt&&Tt.visible&&E.push(S,ye,Tt,H,zn.z,ke,F)}}else Ce.visible&&E.push(S,ye,Ce,H,zn.z,null,F)}}}let be=S.children;for(let Ne=0,ye=be.length;Ne<ye;Ne++)df(be[Ne],F,H,B)}function A0(S,F,H,B){let{opaque:z,transmissive:be,transparent:Ne}=S;A.setupLightsView(H),Qt===!0&&Q.setGlobalState(C.clippingPlanes,H),B&&we.viewport(re.copy(B)),z.length>0&&Hc(z,F,H),be.length>0&&Hc(be,F,H),Ne.length>0&&Hc(Ne,F,H),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function R0(S,F,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[B.id]===void 0){let ke=en.has("EXT_color_buffer_half_float")||en.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[B.id]=new gn(1,1,{generateMipmaps:!0,type:ke?Nn:Si,minFilter:qs,samples:Math.max(4,tn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let be=A.state.transmissionRenderTarget[B.id],Ne=B.viewport||re;be.setSize(Ne.z*C.transmissionResolutionScale,Ne.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),Ce=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(be),C.getClearColor(J),Se=C.getClearAlpha(),Se<1&&C.setClearColor(16777215,.5),C.clear(),$i&&D.render(H);let ht=C.toneMapping;C.toneMapping=Ms;let St=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),A.setupLightsView(B),Qt===!0&&Q.setGlobalState(C.clippingPlanes,B),Hc(S,H,B),ot.updateMultisampleRenderTarget(be),ot.updateRenderTargetMipmap(be),en.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Tt=0,_n=F.length;Tt<_n;Tt++){let Xt=F[Tt],{object:$t,geometry:ti,material:Ue,group:mi}=Xt;if(Ue.side===zt&&$t.layers.test(B.layers)){let kt=Ue.side;Ue.side=Dn,Ue.needsUpdate=!0,C0($t,H,B,ti,Ue,mi),Ue.side=kt,Ue.needsUpdate=!0,ke=!0}}ke===!0&&(ot.updateMultisampleRenderTarget(be),ot.updateRenderTargetMipmap(be))}C.setRenderTarget(ye,Ce,Ge),C.setClearColor(J,Se),St!==void 0&&(B.viewport=St),C.toneMapping=ht}function Hc(S,F,H){let B=F.isScene===!0?F.overrideMaterial:null;for(let z=0,be=S.length;z<be;z++){let Ne=S[z],{object:ye,geometry:Ce,group:Ge}=Ne,ht=Ne.material;ht.allowOverride===!0&&B!==null&&(ht=B),ye.layers.test(H.layers)&&C0(ye,F,H,Ce,ht,Ge)}}function C0(S,F,H,B,z,be){O!==null&&z.isNodeMaterial&&O.setObject(S,z),S.onBeforeRender(C,F,H,B,z,be),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(C,F,H,B,S,be),z.transparent===!0&&z.side===zt&&z.forceSinglePass===!1?(z.side=Dn,z.needsUpdate=!0,C.renderBufferDirect(H,F,B,z,S,be),z.side=wr,z.needsUpdate=!0,C.renderBufferDirect(H,F,B,z,S,be),z.side=zt):C.renderBufferDirect(H,F,B,z,S,be),S.onAfterRender(C,F,H,B,z,be)}function I0(S){let F=0;for(let H of S)H.texture!==null&&F++;return F}function $o(S,F,H){F.isScene!==!0&&(F=Vi);let B=je.get(S),z=A.state.lights,be=A.state.shadowsArray,Ne=z.state.version,ye=te.getParameters(S,z.state,be,F,H,A.state.lightProbeGridArray),Ce=te.getProgramCacheKey(ye),Ge=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,B.fog=F.fog;let ht=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=R.get(S.envMap||B.environment,ht),B.envMapRotation=B.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Ge===void 0&&(S.addEventListener("dispose",Gt),Ge=new Map,B.programs=Ge,B.programVariants=new Map);let St=Ge.get(Ce);if(St!==void 0){if(B.currentProgram===St&&B.lightsStateVersion===Ne)return L0(S,ye),St}else ye.uniforms=te.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,H,ye),S.onBeforeCompile(ye,C),St=te.acquireProgram(ye,Ce),Ge.set(Ce,St),B.uniforms=ye.uniforms;let ke=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ke.clippingPlanes=Q.uniform),L0(S,ye),B.needsLights=i_(S),B.lightsStateVersion=Ne,B.needsLights&&(ke.ambientLightColor.value=z.state.ambient,ke.lightProbe.value=z.state.probe,ke.sunLights.value=z.state.sun,ke.sunLightShadows.value=z.state.sunShadow,ke.directionalLights.value=z.state.directional,ke.directionalLightShadows.value=z.state.directionalShadow,ke.spotLights.value=z.state.spot,ke.spotLightShadows.value=z.state.spotShadow,ke.rectAreaLights.value=z.state.rectArea,ke.ltc_1.value=z.state.rectAreaLTC1,ke.ltc_2.value=z.state.rectAreaLTC2,ke.pointLights.value=z.state.point,ke.pointLightShadows.value=z.state.pointShadow,ke.hemisphereLights.value=z.state.hemi,ke.sunShadowMatrix.value=z.state.sunShadowMatrix,ke.sunShadowCascade.value=z.state.sunShadowCascade,ke.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ke.spotLightMatrix.value=z.state.spotLightMatrix,ke.spotLightMap.value=z.state.spotLightMap,ke.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=I0(A.state.lightProbeGridArray),B.currentProgram=St,B.uniformsList=null,St}function e_(S,F,H,B,z){let be=je.get(S),Ne=be.currentProgram.id+","+B+","+z,ye=be.programVariants.get(Ne);return ye===void 0?(ye=$o(S,F,H),be.programVariants.set(Ne,ye)):(be.currentProgram=ye,be.uniformsList=null,be.outputColorSpace=B,be.toneMapping=z),ye}function P0(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=xo.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function L0(S,F){let H=je.get(S);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function t_(S,F,H,B,z){F.isScene!==!0&&(F=Vi),ot.resetTextureUnits();let be=F.fog,Ne=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?F.environment:null,ye=le===null?C.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:bt.workingColorSpace,Ce=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ge=R.get(B.envMap||Ne,Ce),ht=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,St=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),ke=!!H.morphAttributes.position,Tt=!!H.morphAttributes.normal,_n=!!H.morphAttributes.color,Xt=Ms;B.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Xt=C.toneMapping);let $t=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ti=$t!==void 0?$t.length:0,Ue=je.get(B),mi=A.state.lights;if(Qt===!0&&(Mi===!0||S!==ne)){let on=S===ne&&B.id===q;Q.setState(B,S,on)}let kt=!1,jr=!1;B.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==mi.state.version||z.isBatchedMesh&&Ue.batching===!1||!z.isBatchedMesh&&Ue.batching===!0||z.isBatchedMesh&&Ue.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ue.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ue.instancing===!1||!z.isInstancedMesh&&Ue.instancing===!0||z.isSkinnedMesh&&Ue.skinning===!1||!z.isSkinnedMesh&&Ue.skinning===!0||z.isInstancedMesh&&Ue.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ue.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ue.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ue.instancingMorph===!1&&z.morphTexture!==null||Ue.envMap!==Ge||B.fog===!0&&Ue.fog!==be||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Q.numPlanes||Ue.numIntersection!==Q.numIntersection)||Ue.vertexAlphas!==ht||Ue.vertexTangents!==St||Ue.morphTargets!==ke||Ue.morphNormals!==Tt||Ue.morphColors!==_n||Ue.morphTargetsCount!==ti||Ue.numLightProbeGrids!==I0(A.state.lightProbeGridArray)?kt=!0:(Ue.outputColorSpace!==ye||Ue.toneMapping!==Xt)&&(jr=!0):(kt=!0,Ue.__version=B.version);let ni=Ue.currentProgram;(kt===!0||jr===!0)&&(ni=jr===!0?e_(B,F,z,ye,Xt):$o(B,F,z),O&&B.isNodeMaterial&&O.onUpdateProgram(B,ni,Ue));let Vc=!1,ur=!1,Kr=!1,Ct=ni.getUniforms(),jn=Ue.uniforms;if(we.useProgram(ni.program)&&(Vc=!0,ur=!0,Kr=!0),B.id!==q&&(q=B.id,ur=!0),Vc||ne!==S){we.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ct.setValue(U,"projectionMatrix",S.projectionMatrix),Ct.setValue(U,"viewMatrix",S.matrixWorldInverse);let Vn=Ct.map.cameraPosition;Vn!==void 0&&Vn.setValue(U,gs.setFromMatrixPosition(S.matrixWorld)),tn.logarithmicDepthBuffer&&Ct.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Ct.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),ne!==S&&(ne=S,ur=!0,Kr=!0)}if(Ue.needsLights&&(mi.state.sunShadowMap.length>0&&Ct.setValue(U,"sunShadowMap",mi.state.sunShadowMap,ot),mi.state.directionalShadowMap.length>0&&Ct.setValue(U,"directionalShadowMap",mi.state.directionalShadowMap,ot),mi.state.spotShadowMap.length>0&&Ct.setValue(U,"spotShadowMap",mi.state.spotShadowMap,ot),mi.state.pointShadowMap.length>0&&Ct.setValue(U,"pointShadowMap",mi.state.pointShadowMap,ot)),z.isSkinnedMesh){Ct.setOptional(U,z,"bindMatrix"),Ct.setOptional(U,z,"bindMatrixInverse");let on=z.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ct.setValue(U,"boneTexture",on.boneTexture,ot))}z.isBatchedMesh&&(Ct.setOptional(U,z,"batchingTexture"),Ct.setValue(U,"batchingTexture",z._matricesTexture,ot),Ct.setOptional(U,z,"batchingIdTexture"),Ct.setValue(U,"batchingIdTexture",z._indirectTexture,ot),Ct.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&Ct.setValue(U,"batchingColorTexture",z._colorsTexture,ot));let is=H.morphAttributes;if((is.position!==void 0||is.normal!==void 0||is.color!==void 0)&&ee.update(z,H,ni),(ur||Ue.receiveShadow!==z.receiveShadow)&&(Ue.receiveShadow=z.receiveShadow,Ct.setValue(U,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&F.environment!==null&&(jn.envMapIntensity.value=F.environmentIntensity),jn.dfgLUT!==void 0&&(jn.dfgLUT.value=nT()),ur){if(Ct.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&n_(jn,Kr),be&&B.fog===!0&&pe.refreshFogUniforms(jn,be),pe.refreshMaterialUniforms(jn,B,Te,Ve,A.state.transmissionRenderTarget[S.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let on=_,Vn=0;for(let Fs of A.state.lightProbeGridArray)Fs.texture!==null&&(on.textures[Vn]=Fs.texture,on.min[Vn]=Fs.boundingBox.min,on.max[Vn]=Fs.boundingBox.max,on.resolution[Vn]=Fs.resolution,Vn++);for(let Fs in on)on[Fs].length=Vn;jn.probesSH.value=on.textures,jn.probesMin.value=on.min,jn.probesMax.value=on.max,jn.probesResolution.value=on.resolution}xo.upload(U,P0(Ue),jn,ot)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(xo.upload(U,P0(Ue),jn,ot),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Ct.setValue(U,"center",z.center),Ct.setValue(U,"modelViewMatrix",z.modelViewMatrix),Ct.setValue(U,"normalMatrix",z.normalMatrix),Ct.setValue(U,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let on=B.uniformsGroups;for(let Vn=0,Fs=on.length;Vn<Fs;Vn++){let N0=on[Vn];He.update(N0,ni),He.bind(N0,ni)}}return ni}function n_(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function i_(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(S,F,H){let B=je.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),je.get(S.texture).__webglTexture=F,je.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let H=je.get(S);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,H=0){le=S,j=F,$=H;let B=null,z=!1,be=!1;if(S){let ye=je.get(S);if(ye.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(U.FRAMEBUFFER,ye.__webglFramebuffer),re.copy(S.viewport),Oe.copy(S.scissor),it=S.scissorTest,we.viewport(re),we.scissor(Oe),we.setScissorTest(it),q=-1;return}else if(ye.__webglFramebuffer===void 0)ot.setupRenderTarget(S);else if(ye.__hasExternalTextures)ot.rebindTextures(S,je.get(S.texture).__webglTexture,je.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ht=S.depthTexture;if(ye.__boundDepthTexture!==ht){if(ht!==null&&je.has(ht)&&(S.width!==ht.image.width||S.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(S)}}let Ce=S.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(be=!0);let Ge=je.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ge[F])?B=Ge[F][H]:B=Ge[F],z=!0):S.samples>0&&ot.useMultisampledRTT(S)===!1?B=je.get(S).__webglMultisampledFramebuffer:Array.isArray(Ge)?B=Ge[H]:B=Ge,re.copy(S.viewport),Oe.copy(S.scissor),it=S.scissorTest}else re.copy(ve).multiplyScalar(Te).floor(),Oe.copy(Qe).multiplyScalar(Te).floor(),it=_t;if(H!==0&&(B=V),we.bindFramebuffer(U.FRAMEBUFFER,B)&&we.drawBuffers(S,B),we.viewport(re),we.scissor(Oe),we.setScissorTest(it),z){let ye=je.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,H)}else if(be){let ye=F;for(let Ce=0;Ce<S.textures.length;Ce++){let Ge=je.get(S.textures[Ce]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ce,Ge.__webglTexture,H,ye)}}else if(S!==null&&H!==0){let ye=je.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ye.__webglTexture,H)}q=-1};function D0(S){let F=je.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=tn.textureFormatReadable(S.format),F.__typeReadable=tn.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,H,B,z,be,Ne,ye=0){if(!(S&&S.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=je.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ce=Ce[Ne],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){we.bindFramebuffer(U.FRAMEBUFFER,Ce);try{let Ge=S.textures[ye],ht=Ge.format,St=Ge.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ye);let ke=D0(Ge);if(ke.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-B&&H>=0&&H<=S.height-z&&U.readPixels(F,H,B,z,fe.convert(ht),fe.convert(St),be)}finally{let Ge=le!==null?je.get(le).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(S,F,H,B,z,be,Ne,ye=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=je.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ce=Ce[Ne],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(F>=0&&F<=S.width-B&&H>=0&&H<=S.height-z){we.bindFramebuffer(U.FRAMEBUFFER,Ce);let Ge=S.textures[ye],ht=Ge.format,St=Ge.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ye);let ke=D0(Ge);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Tt),U.bufferData(U.PIXEL_PACK_BUFFER,be.byteLength,U.STREAM_READ),U.readPixels(F,H,B,z,fe.convert(ht),fe.convert(St),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let _n=le!==null?je.get(le).__webglFramebuffer:null;we.bindFramebuffer(U.FRAMEBUFFER,_n);let Xt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await sx(U,Xt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Tt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,be),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Tt),U.deleteSync(Xt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,H=0){let B=Math.pow(2,-H),z=Math.floor(S.image.width*B),be=Math.floor(S.image.height*B),Ne=F!==null?F.x:0,ye=F!==null?F.y:0;ot.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,H,0,0,Ne,ye,z,be),we.unbindTexture()},this.copyTextureToTexture=function(S,F,H=null,B=null,z=0,be=0){let Ne,ye,Ce,Ge,ht,St,ke,Tt,_n,Xt=S.isCompressedTexture?S.mipmaps[be]:S.image;if(H!==null)Ne=H.max.x-H.min.x,ye=H.max.y-H.min.y,Ce=H.isBox3?H.max.z-H.min.z:1,Ge=H.min.x,ht=H.min.y,St=H.isBox3?H.min.z:0;else{let Ct=Math.pow(2,-z);Ne=Math.floor(Xt.width*Ct),ye=Math.floor(Xt.height*Ct),S.isDataArrayTexture?Ce=Xt.depth:S.isData3DTexture?Ce=Math.floor(Xt.depth*Ct):Ce=1,Ge=0,ht=0,St=0}B!==null?(ke=B.x,Tt=B.y,_n=B.z):(ke=0,Tt=0,_n=0);let $t=fe.convert(F.format),ti=fe.convert(F.type),Ue;F.isData3DTexture?(ot.setTexture3D(F,0),Ue=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ot.setTexture2DArray(F,0),Ue=U.TEXTURE_2D_ARRAY):(ot.setTexture2D(F,0),Ue=U.TEXTURE_2D),we.activeTexture(U.TEXTURE0),we.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),we.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),we.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let mi=we.getParameter(U.UNPACK_ROW_LENGTH),kt=we.getParameter(U.UNPACK_IMAGE_HEIGHT),jr=we.getParameter(U.UNPACK_SKIP_PIXELS),ni=we.getParameter(U.UNPACK_SKIP_ROWS),Vc=we.getParameter(U.UNPACK_SKIP_IMAGES);we.pixelStorei(U.UNPACK_ROW_LENGTH,Xt.width),we.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Xt.height),we.pixelStorei(U.UNPACK_SKIP_PIXELS,Ge),we.pixelStorei(U.UNPACK_SKIP_ROWS,ht),we.pixelStorei(U.UNPACK_SKIP_IMAGES,St);let ur=S.isDataArrayTexture||S.isData3DTexture,Kr=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let Ct=je.get(S),jn=je.get(F),is=je.get(Ct.__renderTarget),on=je.get(jn.__renderTarget);we.bindFramebuffer(U.READ_FRAMEBUFFER,is.__webglFramebuffer),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let Vn=0;Vn<Ce;Vn++)ur&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.get(S).__webglTexture,z,St+Vn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.get(F).__webglTexture,be,_n+Vn)),U.blitFramebuffer(Ge,ht,Ge+Ne,ht+ye,ke,Tt,ke+Ne,Tt+ye,U.DEPTH_BUFFER_BIT,U.NEAREST);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||je.has(S)){let Ct=je.get(S),jn=je.get(F);we.bindFramebuffer(U.READ_FRAMEBUFFER,N),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let is=0;is<Ce;is++)ur?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.__webglTexture,z,St+is):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ct.__webglTexture,z),Kr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,jn.__webglTexture,be,_n+is):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,jn.__webglTexture,be),z!==0?U.blitFramebuffer(Ge,ht,Ge+Ne,ht+ye,ke,Tt,ke+Ne,Tt+ye,U.COLOR_BUFFER_BIT,U.NEAREST):Kr?U.copyTexSubImage3D(Ue,be,ke,Tt,_n+is,Ge,ht,Ne,ye):U.copyTexSubImage2D(Ue,be,ke,Tt,Ge,ht,Ne,ye);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Kr?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Ue,be,ke,Tt,_n,Ne,ye,Ce,$t,ti,Xt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ue,be,ke,Tt,_n,Ne,ye,Ce,$t,Xt.data):U.texSubImage3D(Ue,be,ke,Tt,_n,Ne,ye,Ce,$t,ti,Xt):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,be,ke,Tt,Ne,ye,$t,ti,Xt.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,be,ke,Tt,Xt.width,Xt.height,$t,Xt.data):U.texSubImage2D(U.TEXTURE_2D,be,ke,Tt,Ne,ye,$t,ti,Xt);we.pixelStorei(U.UNPACK_ROW_LENGTH,mi),we.pixelStorei(U.UNPACK_IMAGE_HEIGHT,kt),we.pixelStorei(U.UNPACK_SKIP_PIXELS,jr),we.pixelStorei(U.UNPACK_SKIP_ROWS,ni),we.pixelStorei(U.UNPACK_SKIP_IMAGES,Vc),be===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Ue),we.unbindTexture()},this.initRenderTarget=function(S){je.get(S).__webglFramebuffer===void 0&&ot.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ot.setTextureCube(S,0):S.isData3DTexture?ot.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ot.setTexture2DArray(S,0):ot.setTexture2D(S,0),we.unbindTexture()},this.resetState=function(){j=0,$=0,le=null,we.reset(),me.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var ba={};$c(ba,{BOOM_CAP:()=>Vp,BOREWELLS:()=>bd,CROPS:()=>ga,DRILL_CAP:()=>Hp,ECON:()=>Wt,ITEMS:()=>ci,JOBS:()=>Ki,KARTE:()=>py,MACHINES:()=>lT,MONTHS:()=>Rr,MOS:()=>Ts,MSTAGE:()=>cd,NBR:()=>LT,PALM:()=>Zs,PLOT_SIZE:()=>Yt,PRODUCE:()=>Md,R:()=>Me,S:()=>P,TMAX:()=>zp,TOOLS:()=>cT,TRAILER_CAP:()=>rd,advanceMinutes:()=>Jn,baharWindow:()=>ly,bathukamma:()=>gc,bunchWeight:()=>Zp,buy:()=>cm,canSowHere:()=>yd,canalFlowing:()=>As,canalSeason:()=>mc,cargoKg:()=>_a,checkJobs:()=>Sd,clamp:()=>Un,clamp01:()=>Ar,cropSeason:()=>sm,cutFrac:()=>hy,dateOf:()=>li,day:()=>Ie,dayFromDate:()=>Bp,et0Today:()=>ad,etWeight:()=>Wp,fertTile:()=>im,fmtDate:()=>_i,fmtMoney:()=>Tn,fmtTime:()=>sd,forecast:()=>ld,getDose:()=>lc,harvestTile:()=>fc,hire:()=>wd,hourF:()=>qn,inv:()=>At,invAdd:()=>cn,invTake:()=>oi,journal:()=>Mt,karte:()=>rm,ledger:()=>Zn,lerp:()=>id,loadCargo:()=>am,machineReady:()=>xa,maxFruits:()=>hd,migrate:()=>hm,mods:()=>Fi,month:()=>mn,mosAddWater:()=>dd,mosCanHarvest:()=>Es,mosCap:()=>jp,mosExpectedKg:()=>Mo,mosHarvest:()=>fd,mosHasFruit:()=>Zi,mosStageLabel:()=>ud,mspNow:()=>dy,newGame:()=>um,nutrientFactor:()=>Xp,nutrientLabel:()=>va,palmAddWater:()=>md,palmBunchKg:()=>pd,palmCap:()=>Kp,palmHarvest:()=>gd,plotAddWater:()=>uy,plotWS:()=>cy,priceOf:()=>Js,pumpLpm:()=>pc,pumpRunning:()=>Ir,rainThisHour:()=>od,repayLoan:()=>wo,rngSeed:()=>ey,seasonOf:()=>bo,seedPerTile:()=>xd,sell:()=>yc,sellCargo:()=>lm,sellQuote:()=>xc,setState:()=>$p,sowTile:()=>vd,sownFrac:()=>Cr,spend:()=>Ti,sprayTile:()=>_d,sunTimes:()=>Gp,takeLoan:()=>Td,tempNow:()=>Yp,tillTile:()=>dc,tilledFrac:()=>hs,treeFertCarry:()=>Jp,treeFertilize:()=>bT,treeSpray:()=>MT,treeSprayBoom:()=>em,treeSprayCarry:()=>Qp,ui:()=>ya,unloadCargo:()=>om,weedTile:()=>nm});var Un=(n,e,t)=>n<e?e:n>t?t:n,Ar=n=>Un(n,0,1),id=(n,e,t)=>n+(e-n)*t,Jx=(n,e,t)=>{let i=Ar((t-n)/(e-n));return i*i*(3-2*i)},Qx=(n,e,t)=>Math.abs(e-n)<=t?e:n+Math.sign(e-n)*t;function ey(n){let t={s:(n^2654435769)>>>0||1};for(let i=0;i<4;i++)ty(t);return t.s}function ty(n){let e=n.s;return e^=e<<13,e>>>=0,e^=e>>>17,e^=e<<5,e>>>=0,n.s=e||1,n.s}var Me={v(){return(ty(P.rng)>>>8)/16777216},range(n,e){return n+(e-n)*Me.v()},int(n,e){return n+Math.floor(Me.v()*(e-n))},chance(n){return Me.v()<n},gauss(n,e){return n+(Me.v()+Me.v()+Me.v()+Me.v()-2)*e*1.732},exp(n){return-Math.log(1-Me.v()*.9999)*n}},Rr=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Op=[31,28,31,30,31,30,31,31,30,31,30,31],iT=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],ed=n=>n%4===0&&n%100!==0||n%400===0;function li(n){let e=2025,t=n;for(;;){let r=ed(e)?366:365;if(t<r)break;t-=r,e++}let i=t,s=0;for(;;){let r=Op[s]+(s===1&&ed(e)?1:0);if(t<r)break;t-=r,s++}return{y:e,m:s,d:t+1,doy:i,dow:(n+2)%7}}function Bp(n,e,t){let i=0;for(let s=2025;s<n;s++)i+=ed(s)?366:365;for(let s=0;s<e;s++)i+=Op[s]+(s===1&&ed(n)?1:0);return i+t-1}function bo(n){return n===11||n<=1?"Winter":n<=4?"Summer":n<=8?"Monsoon":"Post-monsoon"}function Gp(n){let e=12.05+.85*Math.cos((n-172)/365*Math.PI*2);return{rise:12.3-e/2,set:12.3+e/2}}var Ie=()=>Math.floor(P.min/1440),qn=()=>P.min%1440/60,mn=()=>li(Ie()).m;function _i(n){let e=li(n);return`${iT[e.dow]} ${e.d} ${Rr[e.m]} ${e.y}`}function sd(n){let e=Math.floor(n%1440),t=Math.floor(e/60),i=e%60;return`${t%12===0?12:t%12}:${String(i).padStart(2,"0")} ${t<12?"AM":"PM"}`}var zp=[30.5,33.5,37,40,42,36.5,31.5,30.5,31,31,29.5,28.5],sT=[15.5,18,22,25.5,28,26,24,23.5,23,21,17.5,14.5],rT=[5,5,10,16,32,95,145,155,140,95,25,5],jx=[.6,.6,1.2,1.8,3.2,8,12,12.5,10,6,2,.6],aT=[55,45,38,35,40,63,76,79,76,68,62,58],oT=[4,5,6.3,7.4,8.4,6.5,4.6,4.3,4.4,4.2,3.8,3.6],Ts={kc:.65,canopy:16,years:8,rootL:260,n:.2,k:.14,p:.07,mi:.06,drought:.45,wlog:.8},Zs={kc:.95,canopy:50,years:8,rootL:1500,n:.16,k:.22,p:.05,mi:.04,drought:.3,wlog:.3},sn=(n,e,t,i,s,r,a,o,l=.02)=>({id:n,name:e,cat:t,unit:i,buy:s,sell:r,pack:a,desc:o,vol:l}),ci=Object.fromEntries([sn("mosambi_a","Mosambi Grade A","Produce","kg",0,30,1,"Large blemish-free fruit",.035),sn("mosambi_b","Mosambi Grade B","Produce","kg",0,20,1,"Medium fruit",.035),sn("mosambi_c","Mosambi Grade C","Produce","kg",0,10,1,"Small / juice grade",.035),sn("ffb","Oil Palm FFB","Produce","kg",0,21.5,1,"Fresh fruit bunches",.004),sn("ffb_low","Oil Palm FFB (over-ripe)","Produce","kg",0,17.2,1,"Over-ripe bunches",.004),sn("paddy","Paddy (Sanna, BPT-5204)","Produce","kg",0,28.89,1,"MSP (Grade A) + \u20B9500/qtl Sanna bonus at the PACS centre",.004),sn("maize","Maize","Produce","kg",0,24,1,"Grain",.02),sn("groundnut","Groundnut pods","Produce","kg",0,72.63,1,"Dry pods, MSP crop",.02),sn("cotton","Cotton (kapas)","Produce","kg",0,77.1,1,"CCI buys at MSP (medium staple)",.015),sn("tomato","Tomato","Produce","kg",0,12,1,"Volatile price",.08),sn("milk","Buffalo milk","Produce","L",0,48,1,"Sold to the dairy collection centre",.01),sn("urea","Urea (46% N)","Fertilizer","kg",266.5/45,0,45,"45 kg bag \u2013 nitrogen"),sn("dap","DAP (18-46-0)","Fertilizer","kg",1350/50,0,50,"50 kg bag \u2013 phosphorus"),sn("mop","Potash (MOP)","Fertilizer","kg",1700/50,0,50,"50 kg bag \u2013 potassium"),sn("micro","Micronutrient mix","Fertilizer","kg",95,0,5,"5 kg pack \u2013 Zn, B, Mg"),sn("insecticide","Insecticide","Pesticide","L",1100,0,1,"Psylla, leaf miner, beetles"),sn("fungicide","Fungicide (COC)","Pesticide","kg",780,0,1,"Canker, gummosis, bud rot"),sn("seed_paddy","Paddy seed","Seed","kg",55,0,25,""),sn("seed_maize","Maize hybrid seed","Seed","kg",380,0,4,""),sn("seed_groundnut","Groundnut seed","Seed","kg",110,0,30,""),sn("seed_cotton","Bt cotton seed","Seed","pkt",901,0,1,""),sn("seed_tomato","Tomato seedlings","Seed","tray",380,0,1,""),sn("diesel","Diesel","Fuel","L",97,0,1,"Tractor fuel"),sn("groceries","Groceries (meals)","Household","meal",120,0,1,"Rice, dal, vegetables")].map(n=>[n.id,n])),ga={paddy:{name:"Paddy",seed:"seed_paddy",seedPerAcre:25,days:130,yieldKg:2500,nNeed:1.2,months:[5,6,10,11],color:9421642},maize:{name:"Maize",seed:"seed_maize",seedPerAcre:8,days:110,yieldKg:2600,nNeed:1.3,months:[5,6,9,10,11],color:6989882},groundnut:{name:"Groundnut",seed:"seed_groundnut",seedPerAcre:60,days:110,yieldKg:900,nNeed:.5,months:[5,6,10,11,0],color:8172354},cotton:{name:"Cotton",seed:"seed_cotton",seedPerAcre:2,days:165,yieldKg:850,nNeed:1,months:[5,6],color:10275941},tomato:{name:"Tomato",seed:"seed_tomato",seedPerAcre:60,days:100,yieldKg:1e4,nNeed:1.1,months:[0,1,5,6,7,8,9,10,11],color:5606191}},oc={palm:{name:"Oil palm borewell",cap:220,yieldLpm:[150,135,115,95,80,110,175,200,210,200,185,165]},mos:{name:"Mosambi borewell",cap:130,yieldLpm:[95,85,72,60,50,70,110,125,125,120,110,100]}},Wt={loanRate:.07,leaseRentPerAcre:15e3,wage:550,transportPerKg:.8,commission:.06,hamali:.25,farmGate:.15,tillService:1800,pumpRepair:6500},lT={trailer:{name:"Tipping trailer (3 t)",price:85e3,rent:0,speed:8,fuel:.07,desc:"Haul produce to the village \u2013 no transport charge."},cultivator:{name:"9-tyne cultivator",price:42e3,rent:700,speed:3.2,fuel:.14,desc:"Breaks and ploughs the soil. Fast primary tillage."},rotavator:{name:"Rotavator 6 ft",price:112e3,rent:1400,speed:2.5,fuel:.17,desc:"Fine tilth: +5% yield on rotavated ground, kills weeds."},seeddrill:{name:"Seed drill 9-row",price:68e3,rent:1e3,speed:3.2,fuel:.1,desc:"Sows in neat rows. Fill the hopper with seed at the store."},sprayer:{name:"Boom sprayer 400 L",price:48e3,rent:800,speed:4,fuel:.08,desc:"Sprays fields and orchard rows. Fill at the store."},harvester:{name:"Tractor-mounted harvester",price:265e3,rent:3200,speed:2.2,fuel:.2,desc:"Cuts and threshes ripe field crops."}},cT={hands:{name:"Hands",icon:"\u270B"},hoe:{name:"Hoe (paara)",icon:"\u26CF\uFE0F",desc:"Dig and plough patches, weed basins"},sickle:{name:"Sickle (kodavali)",icon:"\u{1F319}",desc:"Harvest field crops, cut weeds"},can:{name:"Water can 15 L",icon:"\u{1FAA3}",cap:15,desc:"Fill at a tap, cistern or canal"},pole:{name:"Palm harvesting pole",icon:"\u{1F531}",desc:"Cut ripe oil palm bunches"},bag:{name:"Fertilizer bag",icon:"\u{1F45C}",cap:25,desc:"Fill at the input store"},seedbag:{name:"Seed bag",icon:"\u{1F331}",cap:30,desc:"Fill at the input store, broadcast by hand"},sprayer:{name:"Knapsack sprayer 16 L",icon:"\u{1F4A8}",cap:16,price:3200,desc:"Fill with pesticide at the store"}},rd=3e3,Hp=120,Vp=400,xa=n=>n==="trailer"||!!P.machines[n]||P.rentals[n]===Ie(),Yt=63.6,P=null,ya={notify:()=>{},money:()=>{}},Fi={bonus:()=>0};function $p(n){P=n}function Mt(n,e=0){P.journal.unshift({d:Ie(),t:sd(P.min),text:n,level:e}),P.journal.length>200&&(P.journal.length=200),ya.notify(n,e)}function Zn(n,e,t){P.cash+=n,P.ledger.unshift({d:Ie(),a:Math.round(n),e,desc:t}),P.ledger.length>400&&(P.ledger.length=400);let i=li(Ie()),s=i.y*12+i.m,r=P.monthly[s]||(P.monthly[s]={rev:0,cost:0});n>=0?r.rev+=n:r.cost-=n;let a=P.byEnt[e]||(P.byEnt[e]={rev:0,cost:0});n>=0?a.rev+=n:a.cost-=n,ya.money(n)}function Ti(n,e,t){return P.cash<n?!1:(Zn(-n,e,t),!0)}var At=n=>P.inv[n]||0;function cn(n,e){P.inv[n]=Math.max(0,At(n)+e),P.inv[n]<1e-4&&delete P.inv[n]}function oi(n,e){return At(n)+1e-6<e?!1:(cn(n,-e),!0)}var uc=n=>n/365,ny=(n,e)=>Math.max(2,n.canopy*Jx(0,n.years,uc(e))),iy=(n,e,t)=>n.rootL*(.5+.5*Jx(0,n.years,uc(e)))*(t==="black"?1.25:.8);function Wp(n){if(n<6||n>18)return .004;let e=(n+.5-12.5)/3.4;return Math.exp(-e*e)*.122}function sy(n,e,t,i,s,r,a,o){let l=s*i*t*Wp(r),c=n<.3?n/.3:1;return n-=l*c/e,a>0&&(n+=a*Math.max(9,t*1.6)/e),n>1&&(n-=(n-1)*(o==="red"?.45:o==="black"?.06:.15),n>1.35&&(n=1.35)),n<0?0:n}var Xp=(n,e,t,i)=>Ar((.35*n+.15*e+.3*t+.2*i)/55),va=n=>n>=70?"High":n>=45?"Adequate":n>=25?"Low":"Deficient";function lc(n,e,t){let i=Un(.4+uc(t)*.15,.4,1.6);e&&(i*=2.6);let s={kg:0,n:0,p:0,k:0,mi:0};if(n==="urea")s.kg=.3*i,s.n=28;else if(n==="dap")s.kg=.25*i,s.p=28,s.n=7;else if(n==="mop")s.kg=.25*i*(e?1.4:1),s.k=30;else if(n==="micro")s.kg=.05*i,s.mi=35;else return null;return s.label=s.kg<1?`${Math.round(s.kg*1e3)} g`:`${s.kg.toFixed(1)} kg`,s}function td(n,e){let t=n.moisture>.25?1:.6;n.n=Math.min(100,n.n+e.n*t),n.p=Math.min(100,n.p+e.p*t),n.k=Math.min(100,n.k+e.k*t),n.mi=Math.min(100,n.mi+e.mi*t)}function qp(n){let{m:e,d:t}=li(n),i=P.drought>0,s=Op[e],r=Me.chance(jx[e]/s*(i?.2:1)),a=r?Un(Me.exp(rT[e]/jx[e]),.5,160):0,o=r?Me.range(.6,1):Un(Me.range(0,.5)+(e>=5&&e<=8?.35:0),0,1),l=Me.gauss(0,1.4)+(i?1.5:0),c=zp[e]+l-o*3-(r?2:0),h=sT[e]+l*.6,u=e>=3&&e<=8&&(a>45||r&&Me.chance(.12)),d=u?Me.range(40,75):Me.range(4,14),f=!1;(e===3||e===4)&&!r&&Me.chance(i?.35:.12)&&(f=!0,c=Me.range(44,46.5),o=.05);let p=u?"Thunderstorm":a>30?"Heavy rain":r?"Rain":f?"Heatwave":o>.65?"Overcast":o>.3?"Partly cloudy":"Clear";return{day:n,rain:a,cloud:o,tMax:c,tMin:h,wind:d,storm:u,heatwave:f,cond:p,hum:Un(aT[e]+(r?15:0),10,100)}}function ad(){let n=P.weather,e=mn();return Math.max(.8,oT[e]*(1+(n.tMax-zp[e])*.035)*(1-n.cloud*.35)*(1+(n.wind-8)*.01))}function od(n){let e=P.weather.rain;return e<=0?0:e>40?e/24:n>=14&&n<20?e/6:0}function ld(n){let e=P.rng.s,t=[];for(let i=1;i<=n;i++)t.push(qp(Ie()+i));return P.rng.s=e,t}function Yp(){let n=P.weather,e=qn(),t=(Math.cos((e-15)/24*Math.PI*2)+1)/2;return id(n.tMin,n.tMax,t)}var cd=["Resting","Flowering","Fruit set","Developing","Mature","Post-harvest"],[sc,ic,rc,_o,Er,kp]=[0,1,2,3,4,5],ry=20,ay=30,cc=220,oy=40,hT=200,hd=n=>Math.floor(800*Ar((uc(n)-2.5)/3.5)),hc=n=>240/(1+Math.exp(-(n-110)/30));function ly(n){return n<=59?"Ambe":n>=151&&n<=212?"Mrig":n>=257&&n<=304?"Hasta":null}var jp=n=>iy(Ts,n.age,"red"),uT=n=>n>1.02?.8:n>=.5?1:n/.5,Zi=n=>n.fruits>0&&n.stage>=rc&&n.stage<=Er,Es=n=>n.fruits>0&&(n.stage===Er||n.stage===_o&&n.dsf>=hT);function ud(n){switch(n.stage){case sc:return n.rest>=21?"Rested \u2013 ready to flower":n.rest>0?`Resting (bahar stress ${n.rest} d)`:"Vegetative";case Er:return n.sd>oy?"Over-mature \u2013 harvest now!":"Mature \u2013 ready to harvest";default:return cd[n.stage]}}function Mo(n){if(Zi(n)){let e=n.fw;return n.dsf<cc&&(e+=(hc(cc)-hc(n.dsf))*.8),n.fruits*e/1e3}return hd(n.age)*.6*(n.health/100)*.21}function dT(n,e,t){for(let i of P.mos)i.moisture=sy(i.moisture,jp(i),ny(Ts,i.age),Ts.kc,e,n,t,"red")}function dd(n,e){n.moisture=Math.min(1.3,n.moisture+e/jp(n)),n.wToday+=e}function fT(){let n=P.weather,e=Ie(),{doy:t,y:i}=li(e),s=bo(mn()),r=ly(t),a=0;for(let c of P.mos)a+=c.psylla;a/=Math.max(1,P.mos.length);let o=0,l=0;for(let c of P.mos){c.age++,c.sd++,c.stage>=ic&&c.stage<=Er&&c.dsf++;let h=uT(c.moisture),u=Xp(c.n,c.p,c.k,c.mi),d=Zi(c)||c.stage===ic;if(c.stage===sc||c.stage===kp){if(c.moisture<.3)c.rest++;else if(c.moisture>.55){let _=c.rest>=21&&r!=null;_&&(c.stage=ic,c.sd=0,c.dsf=0,c.bahar=`${r} ${i}`,c.fi=Un((c.rest-5)/25,.35,1)*(.5+.5*c.health/100)*(.6+.4*u),c.q=1,o++),c.rest=_?0:Math.max(0,c.rest-5),c.stage===kp&&c.rest===0&&(c.stage=sc)}}switch(c.stage){case ic:if(n.tMax>38&&(c.fi*=.985),c.fi*=.99+.01*h,c.sd>=ry){let _=.35+.4*c.health/100+.15*Ar(c.mi/60)-(1-h)*.25;c.fruits=Math.floor(hd(c.age)*c.fi*Un(_,.1,.95)),c.fw=2,c.stage=rc,c.sd=0}break;case rc:case _o:{let _=h*Math.sqrt(u)*Math.pow(c.health/100,.3);c.fw+=(hc(c.dsf)-hc(c.dsf-1))*(.4+.6*_);let E=(c.stage===rc?.003:5e-4)+.015*(1-h)+c.gum*2e-4;n.storm&&(E+=.03);let A=c.fruits*E,v=Math.floor(A);Me.chance(A-v)&&v++,c.fruits=Math.max(0,c.fruits-v),c.stage===rc&&c.sd>=ay&&(c.stage=_o,c.sd=0),c.stage===_o&&c.dsf>=cc&&(c.stage=Er,c.sd=0,l++),c.fruits===0&&(c.stage=sc,c.sd=0);break}case Er:c.sd>oy&&(c.fruits=Math.max(0,c.fruits-Math.max(1,Math.floor(c.fruits*.025))),c.q=Math.max(.2,c.q-.012),c.fruits===0&&(c.stage=sc,c.sd=0)),n.storm&&(c.fruits=Math.max(0,c.fruits-Math.floor(c.fruits*.05)));break}Zi(c)&&(c.q-=c.psylla*4e-5+c.canker*8e-5,n.heatwave&&(c.q-=.006),c.q=Un(c.q,.15,1));let f=d?1.3:.8,p=1+c.weeds/150;c.n=Math.max(0,c.n-Ts.n*f*p),c.p=Math.max(0,c.p-Ts.p*f),c.k=Math.max(0,c.k-Ts.k*f*(c.stage===_o?1.4:1)),c.mi=Math.max(0,c.mi-Ts.mi);let M=s==="Monsoon"?1.1:s==="Post-monsoon"?.6:s==="Winter"?.25:.15;c.weeds=Math.min(100,c.weeds+M*(c.moisture>.4?1.2:.6));let m=e<c.prot;if(c.psylla>0)c.psylla=Math.min(100,c.psylla+(m?-3:c.psylla*.05+.4));else if(!m){let _=.0015+(c.stage===ic?.012:0)+(s==="Monsoon"?.004:0)+a/4e3;Me.chance(_)&&(c.psylla=Me.range(3,10))}c.psylla<0&&(c.psylla=0),c.moisture>1.02?c.wet++:c.wet=0,c.wet>2?c.gum=Math.min(100,c.gum+1.5*Ts.wlog):c.gum>8&&!m&&(c.gum=Math.min(100,c.gum+.25)),n.rain>2&&!m&&Me.chance(s==="Monsoon"?.006:.002)&&(c.canker=Math.max(c.canker,Me.range(4,12))),c.canker>0&&(c.canker=Math.min(100,c.canker+(m?-2:n.rain>0?.6:.12))),c.canker<0&&(c.canker=0),m&&c.gum>0&&(c.gum=Math.max(0,c.gum-1.5));let g=!d,b=100*(.55+.45*(g?Math.max(h,.75):h))*(.6+.4*u)*(1-c.psylla/250)*(1-(c.gum+c.canker)/200)*(1-c.weeds/600);if(c.health=Qx(c.health,b,b>c.health?1.2:2),c.moisture<.12){c.dry++;let _=(g?.25:1.5)*(1-Ts.drought)*(c.dry>30?3:1);n.heatwave&&(_*=2),c.health-=_}else c.dry=0;c.health=Un(c.health,5,100),c.wToday=0}o&&Mt(`${o} mosambi trees burst into flower (bahar induced). Spray against psylla during the new flush.`,1),l&&Mt(`${l} mosambi trees have mature fruit. Harvest within 40 days.`,1)}function fd(n){if(!Es(n))return null;let e=n.fw*(n.stage===Er?1:.93),t=n.fruits*e/1e3,i=Math.min(1,Ar((e-160)/80)*Ar((n.q-.55)/.4)+Fi.bonus("gradeA")),s=Un((175-e)/70+(1-n.q)*.35,0,1-i),r=1-i-s;cn("mosambi_a",t*i),cn("mosambi_b",t*r),cn("mosambi_c",t*s),n.yearKg+=t,P.stats.mosKg+=t;let a={fruits:n.fruits,kg:t,a:t*i,b:t*r,c:t*s};return n.fruits=0,n.fw=0,n.stage=kp,n.sd=0,n.rest=0,n.dsf=0,a}var pT=150,mT=7,gT=20,xT=14,Kp=n=>iy(Zs,n.age,"black"),Zp=n=>Un(3+(uc(n)-2.5)*2.6,2.5,24),yT=n=>n>1.1?.9:n>=.55?1:n/.55,pd=n=>n.nbw*(.6+.4*n.health/100);function vT(n,e,t){for(let i of P.palms)i.moisture=sy(i.moisture,Kp(i),ny(Zs,i.age),Zs.kc,e,n,t,"black")}function md(n,e){n.moisture=Math.min(1.3,n.moisture+e/Kp(n)),n.wToday+=e}function _T(){let n=P.weather,e=Ie(),t=bo(mn()),i=li(e).doy===0,s=0,r=0;for(let a of P.palms){a.age++;let o=yT(a.moisture),l=Xp(a.n,a.p,a.k,a.mi);if(a.s90+=(1-o-a.s90)/90,--a.toInf<=0){a.toInf=xT+Me.int(-2,3);let d=.5*(1-.5*a.s90)*(.7+.3*a.health/100);Me.chance(d)&&a.bunches.push(0)}for(let d=a.bunches.length-1;d>=0;d--){if(a.bunches[d]++,a.bunches[d]<60&&o<.4&&Me.chance(.012)){a.bunches.splice(d,1),a.lost++;continue}a.bunches[d]>=pT&&(a.bunches.splice(d,1),a.ripe.push(0),r++)}for(let d=a.ripe.length-1;d>=0;d--)a.ripe[d]++,a.ripe[d]>gT&&(a.ripe.splice(d,1),a.lost++,s++);a.nbw=id(a.nbw,Zp(a.age)*(.75+.25*l),.02),a.n=Math.max(0,a.n-Zs.n*(1+a.weeds/150)),a.p=Math.max(0,a.p-Zs.p),a.k=Math.max(0,a.k-Zs.k),a.mi=Math.max(0,a.mi-Zs.mi);let c=t==="Monsoon"?1.2:t==="Post-monsoon"?.7:.3;a.weeds=Math.min(100,a.weeds+c*(a.moisture>.4?1.2:.6));let h=e<a.prot;a.beetle>0?a.beetle=Math.min(100,a.beetle+(h?-3:.5)):!h&&Me.chance(t==="Monsoon"?.002:8e-4)&&(a.beetle=Me.range(4,12)),a.beetle<0&&(a.beetle=0),n.rain>5&&!h&&Me.chance(.0012)&&(a.budRot=Math.max(a.budRot,Me.range(5,12))),a.budRot>0&&(a.budRot=Math.max(0,Math.min(100,a.budRot+(h?-2.5:n.rain>0?.7:.15)))),n.storm&&Me.chance(.12)&&(a.health-=Me.range(2,6));let u=100*(.5+.5*o)*(.6+.4*l)*(1-a.beetle/220)*(1-a.budRot/140)*(1-a.weeds/500);a.health=Qx(a.health,u,u>a.health?1:1.8),a.moisture<.15?(a.dry++,a.health-=.8*(1-Zs.drought)*(a.dry>20?2.5:1)*(n.heatwave?2:1)):a.dry=0,a.health=Un(a.health,5,100),a.wToday=0,i&&(a.yearKg=0)}s?Mt(`${s} oil palm bunches rotted on the palm. Harvest every 10 days to avoid losses.`,3):r>25&&Mt(`${r} oil palm bunches ripened today. Time for a harvest round.`,1)}function gd(n){if(!n.ripe.length)return null;let e=pd(n),t=0,i=0;for(let a of n.ripe)a<=mT?t+=e:i+=e*.9;let s=1+Fi.bonus("ffbKg");t*=s,i*=s;let r=n.ripe.length;return n.ripe=[],cn("ffb",t),cn("ffb_low",i),n.yearKg+=t+i,P.stats.ffbKg+=t+i,{bunches:r,kg:t+i}}function bT(n,e,t){let i=lc(t,e,n.age);return i?oi(t,i.kg)?(td(n,i),`Applied ${i.label} ${ci[t].name}.`):`Not enough ${ci[t].name} in store (need ${i.label}). Buy at the fertilizer shop.`:"Not a fertilizer."}function Jp(n,e){let t=P.carry.fert;if(!t.id||t.kg<=0)return"The fertilizer bag is empty \u2013 fill it at the input store.";let i=lc(t.id,e,n.age);return t.kg+1e-6<i.kg?`Not enough ${ci[t.id].name} in the bag (need ${i.label}).`:(t.kg-=i.kg,td(n,i),`Applied ${i.label} ${ci[t.id].name} around the basin. Bag: ${t.kg.toFixed(1)} kg left.`)}function Qp(n,e){let t=P.carry.spray;return!t.chem||t.L<2?"The knapsack sprayer is empty \u2013 fill it at the input store.":(t.L-=2,e?t.chem==="insecticide"?n.beetle*=.1:n.budRot*=.3:t.chem==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Ie()+25),`Sprayed ${ci[t.chem].name}. Protected for 25 days. Tank ${t.L.toFixed(0)} L left.`)}function em(n,e,t){e?t==="insecticide"?n.beetle*=.1:n.budRot*=.3:t==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Ie()+25)}function MT(n,e,t){return oi(t,e?t==="insecticide"?.02:.04:t==="insecticide"?.015:.03)?(e?t==="insecticide"?n.beetle*=.1:n.budRot*=.3:t==="insecticide"?n.psylla*=.1:(n.canker*=.3,n.gum*=.6),n.prot=Math.max(n.prot,Ie()+25),`Sprayed ${ci[t].name}. Protected for 25 days.`):`No ${ci[t].name} in store.`}var Up=120;function wT(n){return n.stage!=="Growing"&&n.stage!=="Ready"?.25:id(.45,1.15,Math.min(1,n.growth*1.8))*(n.growth>.85?.8:1)}function cy(n){let e=n.crop==="paddy"?.85:.5;return n.moisture>1.05&&n.crop!=="paddy"?.75:n.moisture>=e?1:n.moisture/e}var nd=n=>n.reduce((e,t)=>e+(t?1:0),0),hs=n=>nd(n.soil.map(e=>e>0))/64,Cr=n=>nd(n.sown)/64,hy=n=>{let e=nd(n.sown);return e?nd(n.sown.map((t,i)=>t&&n.cut[i]))/e:1},xd=n=>n.seedPerAcre*1/64;function ST(n,e,t){for(let i of P.plots){let s=e*wT(i)*Wp(n),r=i.moisture<.3?i.moisture/.3:1;i.moisture-=s*r/Up,i.moisture+=t/Up,i.moisture>1&&(i.moisture-=(i.moisture-1)*.12),i.moisture=Un(i.moisture,0,1.3)}}function uy(n,e){n.moisture=Math.min(1.3,n.moisture+e/(Yt*Yt)/Up)}function tm(n){n.soil.fill(0),n.sown.fill(!1),n.cut.fill(!1)}function TT(){let n=bo(mn()),e=P.weather;for(let t of P.plots){let i=n==="Monsoon"?1.4:n==="Summer"?.2:.7;if(t.weeds=Math.min(100,t.weeds+i*(t.moisture>.35?1.2:.5)),t.stage==="Fallow"||t.stage==="Harvested")continue;if(t.stage==="Tilled"){t.weeds>60&&(t.stage="Fallow",tm(t),t.owner!=="nbr"&&Mt(`${t.name}: weeds took over the ploughed ground. Till again before sowing.`,2));continue}let s=ga[t.crop];if(!s)continue;let r=cy(t),a=Ar(t.n/(45*s.nNeed));if(t.n=Math.max(0,t.n-.35*s.nNeed*(t.stage==="Growing"?1:.2)),t.owner==="nbr"){t.stage==="Growing"&&(t.growth=Math.min(1,t.growth+1/s.days),t.growth>=1&&(t.stage="Ready",t.ready=0));continue}if(t.pest>0?t.pest=Math.min(100,t.pest+.8):Me.chance(n==="Monsoon"?.02:.008)&&(t.pest=Me.range(4,10)),t.stage==="Growing"){t.growth=Math.min(1,t.growth+1/s.days);let o=((1-r)*.9+(1-a)*.55+t.weeds/100*.45+t.pest/100*.6)/s.days;e.storm&&t.growth>.6&&(o+=.02),t.yp=Math.max(.05,t.yp-o),t.health=Un(100*r*(.5+.5*a)*(1-t.weeds/250)*(1-t.pest/200),0,100),t.growth>=1&&(t.stage="Ready",t.ready=0,Mt(`${t.name}: ${s.name} is ready for harvest.`,1))}else t.stage==="Ready"&&(t.ready++,t.ready>20&&(t.yp=Math.max(.05,t.yp-.012)))}}function dc(n,e,t){return n.stage==="Growing"||n.stage==="Ready"?"crop":n.soil[e]>=t?"done":(n.soil[e]=t,n.weeds=Math.max(0,n.weeds*.955-.2),(n.stage==="Fallow"||n.stage==="Harvested")&&(n.stage="Tilled",n.crop="",n.sown.fill(!1),n.cut.fill(!1)),null)}function yd(n,e,t){let i=ga[t];return i?n.soil[e]<1?"Plough this patch first.":n.sown[e]?"Already sown.":n.stage==="Growing"&&(n.crop!==t||n.growth>.12)?`This plot already has ${ga[n.crop].name}.`:n.stage==="Ready"?"Crop is ready \u2013 harvest first.":i.months.includes(mn())?null:`${i.name} can't be sown in ${Rr[mn()]} (sow in ${i.months.map(s=>Rr[s]).join(", ")}).`:"Choose a crop."}function vd(n,e,t){n.stage!=="Growing"&&Object.assign(n,{stage:"Growing",crop:t,sown_d:Ie(),growth:0,yp:1,health:100,pest:0,ready:0,weeds:Math.min(n.weeds,15)}),n.sown[e]=!0,n.cut[e]=!1}function fc(n,e){if(n.stage!=="Ready"||!n.sown[e]||n.cut[e])return-1;let t=ga[n.crop];n.cut[e]=!0;let i=t.yieldKg*n.acres*n.yp*(n.soil[e]>=2?1.05:1)*(n.owner==="nbr"?1:1+Fi.bonus("fieldYield"))/64;return n.owner!=="nbr"&&(cn(n.crop,i),P.stats.cropKg+=i),hy(n)>=1&&(n.owner!=="nbr"&&Mt(`${n.name}: harvest complete.`,1),n.stage="Harvested",tm(n),n.growth=0),n.owner==="nbr"?0:i}function nm(n){n.weeds=Math.max(0,n.weeds*.955-.15)}function im(n,e){n.n=Math.min(100,n.n+e/45*40)}function _d(n){n.pest=Math.max(0,n.pest*.965-.05)}function Ir(n){let e=P.pumps[n],t=Math.floor(qn());return e.broken||!P.power&&!(P.upgrades.solar&&t>=9&&t<16)?!1:e.on?!0:e.auto&&(e.t0<=e.t1?t>=e.t0&&t<e.t1:t>=e.t0||t<e.t1)}var pc=n=>Math.min(oc[n].cap*((P.bwMult||{})[n]||1),oc[n].yieldLpm[mn()]*((P.bwMult||{})[n]||1)),bd=oc;function ET(){for(let n of["palm","mos"]){let e=P.pumps[n];if(!Ir(n)){e.dead=0;continue}let t=pc(n)*60*.9;if(e.today+=t,e.hours+=1,n==="palm"){let i=P.palms.filter(r=>e.valves[r.zone]);if(!i.length){e.dead++,e.dead===1&&Mt(`${oc.palm.name} is running with every valve closed \u2013 the motor is overheating!`,3),e.dead>=3&&(e.broken=!0,e.on=!1,Mt("The oil palm pump motor burnt out. Repair it at the pump house (\u20B96,500).",3));continue}let s=t/i.length;for(let r of i)md(r,s)}else{if(!e.valves[0]){e.dead++,e.dead===1&&Mt(`${oc.mos.name} is running with the valve closed \u2013 the motor is overheating!`,3),e.dead>=3&&(e.broken=!0,e.on=!1,Mt("The mosambi pump motor burnt out. Repair it at the pump house (\u20B96,500).",3));continue}let i=t/P.mos.length;for(let s of P.mos)dd(s,i)}e.dead=0}if(As()){let n=P.plots.filter(e=>e.gate);if(n.length){let e=36e3/n.length;for(let t of n)uy(t,e)}}}function As(){let n=mn();return n>=6&&n<=10||n<=2?Ie()%2===0:!1}function mc(){let n=mn();return n>=6&&n<=10||n<=2}function Js(n){return P.prices[n]||ci[n].sell}function AT(n,e){return n.startsWith("mosambi")?[.85,.9,1,1.1,1.3,1.5,1.2,.9,.8,.8,.85,.9][e]:n==="tomato"?[.7,.6,.8,1.2,1.6,1.5,1.4,1.1,.9,.8,.7,.7][e]:1}var Kx=[{from:[2025,9],paddy:28.89,maize:24,groundnut:72.63,cotton:77.1},{from:[2026,9],paddy:29.61,maize:24.1,groundnut:75.17,cotton:82.67}];function dy(n=Ie()){let e=li(n),t=e.y*12+e.m;return Kx.filter(i=>t>=i.from[0]*12+i.from[1]).pop()||Kx[0]}var RT={2026:[9,10],2027:[8,30],2028:[8,18]};function gc(n=Ie()){let e=li(n),t=RT[e.y]||[9,10],i=n-Bp(e.y,t[0],t[1]);return i>=0&&i<9?i+1:0}function fy(){var e;let n=mn();for(let t in ci){let i=ci[t];if(!i.sell)continue;let s=(e=dy()[t])!=null?e:i.sell;P.pmul[t]=Un((P.pmul[t]||1)*(1+Me.gauss(0,i.vol))*.97+.03,.6,1.6),P.prices[t]=+(s*AT(t,n)*P.pmul[t]).toFixed(2)}if(!P.ffbNotice||P.ffbNotice.m!==n){let t=P.ffbNotice?P.ffbNotice.t:21500,i=Math.round(Un(t+(22800-t)*.15+t*Me.gauss(0,.025),18500,25500)/10)*10,s=+Me.range(18.3,19.1).toFixed(1);P.ffbNotice={m:n,t:i,oer:s},Mt(`Oil palm price for ${Rr[n]} notified: \u20B9${Tn(i)} per tonne of FFB (OER ${s}%). Over-ripe and under-ripe bunches are paid less.`,1)}P.prices.ffb=+(P.ffbNotice.t/1e3).toFixed(2),P.prices.ffb_low=+(P.ffbNotice.t*.8/1e3).toFixed(2)}function sm(n=mn()){return n>=5&&n<=9?"Vanakalam":n>=10||n<=2?"Yasangi":"Endakalam"}var py=["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Arudra","Punarvasu","Pushyami","Ashlesha","Makha","Pubba","Uttara","Hasta","Chitta","Swati","Vishakha","Anuradha","Jyeshta","Moola","Purvashada","Uttarashada","Shravana","Dhanishta","Shatabhisha","Purvabhadra","Uttarabhadra","Revati"];function rm(n=Ie()){let e=li(n).doy;return py[Math.floor(((e-104)%365+365)%365/(365.25/27))%27]}var _a=()=>Object.values(P.cargo).reduce((n,e)=>n+e,0),Md=()=>Object.keys(ci).filter(n=>ci[n].sell);function am(){let n=rd-_a(),e=0;for(let t of Md()){let i=Math.min(n,At(t));i<=0||(cn(t,-i),P.cargo[t]=(P.cargo[t]||0)+i,n-=i,e+=i)}return e}function om(){let n=0;for(let[e,t]of Object.entries(P.cargo))cn(e,t),n+=t;return P.cargo={},n}function lm(n){let e=P.cargo[n]||0;return e<=0?null:(cn(n,e),delete P.cargo[n],yc(n,e,!0))}function xc(n,e,t){let i=Js(n)*e*(1+Fi.bonus("price")),s=n.startsWith("mosambi"),r=s&&t?i*Wt.commission*(1-Fi.bonus("commCut")):0,a=t?0:e*Wt.transportPerKg,o=t?0:i*Wt.farmGate,l=t&&n!=="milk"&&!n.startsWith("ffb")?e*Wt.hamali:0;return{gross:i,comm:r,transport:a,gate:o,hamali:l,net:i-r-a-o-l}}function yc(n,e,t){if(e=Math.min(e,At(n)),e<=0)return null;let i=xc(n,e,t);cn(n,-e);let s=n.startsWith("mosambi")?"Mosambi":n.startsWith("ffb")?"Oil palm":n==="milk"?"Dairy":"Leased land";return Zn(i.net,s,`Sold ${e.toFixed(0)} kg ${ci[n].name}${t?"":" (farm-gate trader)"}`),P.stats.revenue+=i.net,i}function cm(n,e){let t=ci[n],i=t.buy*t.pack*e,s=t.cat==="Household"?"Household":(t.cat==="Fuel","General");return Ti(i,s,`Bought ${e} \xD7 ${t.pack} ${t.unit} ${t.name}`)?(cn(n,t.pack*e),`Bought ${e*t.pack} ${t.unit} ${t.name}.`):`Not enough cash (need \u20B9${Tn(i)}).`}function Tn(n){let e=n<0;n=Math.round(Math.abs(n));let t=String(n);if(t.length<=3)return(e?"-":"")+t;let i=t.slice(-3),s=t.slice(0,-3);return s=s.replace(/\B(?=(\d{2})+(?!\d))/g,","),(e?"-":"")+s+","+i}var Ki={ffb:{name:"Harvest oil palm FFB",perWorker:70},mos_harvest:{name:"Harvest mosambi",perWorker:8},weed_mos:{name:"Weed mosambi basins",perWorker:35},weed_palm:{name:"Weed oil palm circles",perWorker:30},fert_mos:{name:"Fertilize mosambi (urea+MOP)",perWorker:60},fert_palm:{name:"Fertilize oil palm (urea+MOP)",perWorker:50},spray_mos:{name:"Spray mosambi (insecticide)",perWorker:60}};function wd(n,e,t){P.contracts.push({job:n,workers:e,days:t,done:0}),Mt(`Hired ${e} workers for ${t} day(s): ${Ki[n].name}. They come at 8 AM.`,0)}function CT(){if(!P.contracts.length)return;let n=[];for(let e of P.contracts){let t=e.workers*Wt.wage,i=0;e.ramulu&&P.ramAdvance>0&&(i=Math.min(t,P.ramAdvance),P.ramAdvance-=i),t-i>0&&Zn(-(t-i),e.job.includes("mos")?"Mosambi":"Oil palm",`Wages: ${e.ramulu?"Ramulu":e.workers+" \xD7"} ${Ki[e.job].name}`),i&&Mt(`\u20B9${Tn(i)} of Ramulu's wage went towards his advance (\u20B9${Tn(P.ramAdvance)} left).`,0);let s=Math.round(e.workers*Ki[e.job].perWorker*(e.ramulu&&P.ramLoyal?1.25:1)),r=0,a=0,o="";if(e.job==="ffb"){for(let l of P.palms){if(s<=0)break;if(l.ripe.length){let c=gd(l);a+=c.kg,r++,s--}}o=`${r} palms harvested, ${a.toFixed(0)} kg FFB to the store`}else if(e.job==="mos_harvest"){for(let l of P.mos){if(s<=0)break;if(Es(l)){let c=fd(l);a+=c.kg,r++,s--}}o=`${r} trees picked, ${a.toFixed(0)} kg fruit graded`}else if(e.job==="weed_mos"||e.job==="weed_palm"){let l=(e.job==="weed_mos"?P.mos:P.palms).slice().sort((c,h)=>h.weeds-c.weeds);for(let c of l){if(s<=0||c.weeds<5)break;c.weeds=0,r++,s--}o=`${r} basins weeded`}else if(e.job==="fert_mos"||e.job==="fert_palm"){let l=e.job==="fert_palm",c=(l?P.palms:P.mos).slice().sort((h,u)=>h.n+h.k-u.n-u.k);for(let h of c){if(s<=0)break;let u=lc("urea",l,h.age),d=lc("mop",l,h.age);if(At("urea")<u.kg||At("mop")<d.kg){o="ran out of urea/MOP \u2013 ";break}oi("urea",u.kg),oi("mop",d.kg),td(h,u),td(h,d),r++,s--}o+=`${r} trees fertilized`}else if(e.job==="spray_mos"){let l=P.mos.slice().sort((c,h)=>h.psylla-c.psylla);for(let c of l){if(s<=0)break;if(!oi("insecticide",.015)){o="ran out of insecticide \u2013 ";break}c.psylla*=.1,c.prot=Ie()+25,r++,s--}o+=`${r} trees sprayed`}Mt(`Workers (${Ki[e.job].name}): ${o}. Wages \u20B9${Tn(t)}.`,0),e.days--,e.done++,e.days>0&&n.push(e)}P.contracts=n}function IT(){let n=mn(),e=li(Ie());if(P.drought>0&&P.drought--,(n===2||n===3)&&Me.chance(.004)&&(P.drought=30,Mt("Weather office: a dry spell is expected for the next month. Borewell yields will fall.",2)),Me.chance(.02)&&(P.powerCut=Me.int(3,9),Mt(`Transformer trip \u2013 no power for about ${P.powerCut} hours. Pumps cannot run.`,2)),!P.pumps.palm.broken&&Me.chance(.002)&&(P.pumps.palm.broken=!0,Mt("The oil palm borewell pump has failed. Repair it at the pump house (\u20B96,500).",3)),e.y===2026&&e.m===9&&e.d===1&&Mt("New MSP season: paddy (Grade A) \u20B92,461, maize \u20B92,410, groundnut \u20B97,517, cotton \u20B98,267 a quintal.",1),Me.chance(.003)){let i=Me.chance(.5)?"mosambi_a":"tomato";P.pmul[i]=(P.pmul[i]||1)*1.3,Mt(`Market news: ${ci[i].name} prices jump after short arrivals.`,1)}let t=li(Ie());if((t.d===5&&t.m===6||t.d===25&&t.m===2)&&(Zn(78e3,"General",`Rythu Bharosa ${t.m===6?"Vanakalam":"Yasangi"} support (13 acres)`),Mt(`Rythu Bharosa: \u20B9${Tn(78e3)} investment support credited by the Telangana government.`,1)),t.d===2&&(t.m===3||t.m===7||t.m===11)&&(Zn(2e3,"General","PM-KISAN instalment"),Mt("PM-KISAN: \u20B92,000 instalment credited to your bank account.",1)),t.d===1&&Zx[t.m]&&Mt(`Rythu Vedika advisory: ${Zx[t.m]}`,0),PT(),DT(),t.d===1){if(t.m===3){let s=P.yrInt||0,r=P.yrPaid||0;if(s>0&&r>=s){let a=s*3/7;P.loan=Math.max(0,P.loan-a),Mt(`KCC Prompt Repayment Incentive: \u20B9${Tn(a)} interest waived \u2013 your effective rate was 4%.`,1)}else s>0&&Mt("KCC: you repaid less than the year's interest, so you lost the 3% prompt repayment incentive. Repay on time next year.",2);P.yrInt=0,P.yrPaid=0}let i=P.loan*Wt.loanRate/12;if(P.loan>0&&(P.loan+=i,P.yrInt=(P.yrInt||0)+i,Mt(`Bank: \u20B9${Tn(i)} interest added to your KCC loan (7% a year).`,0)),t.m===0||t.m===6){let s=Wt.leaseRentPerAcre*6/2;Zn(-s,"Leased land","Half-yearly lease rent (6 acres)"),Mt(`Paid \u20B9${Tn(s)} half-yearly rent for the leased land.`,1)}}}function PT(){let n={milk:.5,mosambi_a:.992,mosambi_b:.992,mosambi_c:.99,tomato:.96,ffb_low:.97},e=0;for(let t of[P.inv,P.cargo]){for(let[i,s]of Object.entries(n))t[i]&&(t[i]*=s);if(t.ffb>1){let i=t.ffb*.35;t.ffb-=i,t.ffb_low=(t.ffb_low||0)+i,e+=i}}e>20&&Mt(`${e.toFixed(0)} kg of stored FFB went over-ripe overnight. Oil palm bunches must reach the collection centre within a day.`,2)}var Zx={0:"Mosambi Ambe bahar: keep a light water stress till end of January, then irrigate to bring on flowering.",1:"Citrus psylla attack on the new flush. Spray imidacloprid or neem oil when tender leaves curl.",2:"Oil palm: summer is here. Do not let basins dry \u2013 bunch failure shows up 2 years later. Mulch with cut fronds.",3:"Heat above 40\xB0C. Irrigate at night or dawn, whitewash young trunks, give cattle water three times a day.",4:"Deep summer ploughing kills pupae of pests. Get soil tested at the Rythu Vedika before Vanakalam.",5:"Mrigashira karte: first rains. Sow cotton and maize after 60 mm of rain. Apply DAP at sowing.",6:"Citrus canker spreads with rain splash. Spray copper oxychloride on mosambi; drain standing water.",7:"Oil palm: check crowns for rhinoceros beetle holes. Top-dress urea on paddy at tillering.",8:"Hasta bahar for mosambi. Watch for fruit drop after heavy rain; apply potash.",9:"Paddy harvest season. PACS and IKP centres open for MSP procurement \u2013 keep moisture below 17%.",10:"Yasangi sowing: groundnut and maize. Give mosambi its post-monsoon NPK dose.",11:"Winter: Ganoderma butt rot in old palms shows as unopened spears. Report to the oil palm field officer."},LT=["N1","N2"];function DT(){if(P.jobs=P.jobs.filter(n=>Ie()>n.due?(Mt(`Job expired: ${n.title}. ${n.taken?"The farmer is disappointed.":""}`,n.taken?2:0),!1):!0),P.jobs.length<2&&Me.chance(.25)){let n=P.plots.filter(r=>r.owner==="nbr"&&!P.jobs.some(a=>a.plot===r.id));if(!n.length)return;let e=n[Me.int(0,n.length)],t=Me.chance(.45),i=["Ramulu","Yadaiah","Lakshmi","Venkatesh","Saroja","Mallesh"][Me.int(0,6)];tm(e),t?(Object.assign(e,{stage:"Ready",crop:"paddy",growth:1,yp:1,ready:0,weeds:15}),e.soil.fill(1),e.sown.fill(!0)):Object.assign(e,{stage:"Fallow",crop:"",growth:0,weeds:55});let s=Math.round((t?3800:2600)*Me.range(.9,1.25)/50)*50;P.jobs.push({id:`J${P.stats.days}`,plot:e.id,type:t?"harvest":"plough",who:i,reward:s,due:Ie()+Me.int(3,7),taken:!1,title:`${t?"Harvest paddy":"Plough"} ${i}'s field ${e.id}`}),Mt(`Panchayat board: new job \u2013 ${P.jobs[P.jobs.length-1].title} for \u20B9${Tn(s)}.`,0)}}function Sd(){for(let n of P.jobs.slice()){if(!n.taken)continue;let e=P.plots.find(i=>i.id===n.plot);if(n.type==="plough"?hs(e)>=.9:e.stage==="Harvested")return Zn(n.reward,"General",`Contract job: ${n.title}`),Mt(`${n.who} paid you \u20B9${Tn(n.reward)} for "${n.title}". Thank you!`,1),P.jobs=P.jobs.filter(i=>i!==n),P.stats.jobs=(P.stats.jobs||0)+1,n.type==="plough"&&(Object.assign(e,{stage:"Growing",crop:"maize",growth:.02,yp:1}),e.sown.fill(!0)),n}return null}function Td(n){P.loan+=n,Zn(n,"General","KCC loan drawn")}function wo(n){return n=Math.min(n,P.loan,P.cash),n<=0?0:(P.loan-=n,P.cash-=n,P.yrPaid=(P.yrPaid||0)+n,P.ledger.unshift({d:Ie(),a:-Math.round(n),e:"General",desc:"Loan repayment"}),ya.money(-n),n)}function Jn(n){for(;n>0;){let e=60-P.min%60,t=Math.min(n,e);P.min+=t,n-=t,P.min%60===0&&NT()}}function NT(){let n=Math.floor(P.min%1440/60);n===0&&FT(),P.powerCut>0?(P.powerCut--,P.power=P.powerCut===0,P.power&&Mt("Power is back.",0)):P.power=!0;let e=ad(),t=od(n);ET(),dT(n,e,t),vT(n,e,t),ST(n,e,t),n===17&&CT(),P.player.food=Math.max(0,P.player.food-2.2),P.player.food<1&&(P.player.energy=Math.max(0,P.player.energy-3))}function FT(){for(let n of["palm","mos"])P.pumps[n].today=0;P.weather=qp(Ie()),P.weather.storm?Mt("Thunderstorm with strong winds today. Expect fruit drop and frond damage.",2):P.weather.heatwave?Mt(`Heatwave: ${P.weather.tMax.toFixed(0)}\xB0C. Irrigate trees well.`,2):P.weather.rain>30&&Mt(`Heavy rain expected (${P.weather.rain.toFixed(0)} mm). Close valves to avoid waterlogging.`,1),fT(),_T(),TT(),fy(),IT(),P.stats.days++}function ac(n,e,t,i,s){return{id:n,name:e,owner:s,x:t,z:i,acres:1,stage:"Fallow",soil:new Array(64).fill(0),sown:new Array(64).fill(!1),cut:new Array(64).fill(!1),crop:"",sown_d:-1,growth:0,health:100,moisture:.35,n:45,weeds:40,pest:0,yp:1,ready:0,gate:!1}}function hm(n){if(n.v>=2)return n;for(let e of n.plots){let t=e.sown;e.soil||(e.soil=(e.tilled||new Array(64).fill(!1)).map(i=>i?2:0),e.sown=new Array(64).fill(e.stage==="Growing"||e.stage==="Ready"),e.cut=new Array(64).fill(!1),e.sown[0]&&e.soil.fill(Math.max(1,e.soil[0])),delete e.tilled),e.owner=e.owner||"me",e.sown_d=typeof t=="number"?t:e.sown_d}return n.plots.some(e=>e.id==="N1")||n.plots.push(ac("N1","Neighbour field N1",-215,-48,"nbr"),ac("N2","Neighbour field N2",-149.4,-48,"nbr")),Object.assign(n,{cargo:n.cargo||{},jobs:n.jobs||[],rentals:n.rentals||{},upgrades:n.upgrades||{}}),n.tools=n.tools||{hands:1,hoe:1,sickle:1,can:1,pole:1,bag:1,seedbag:1},n.carry=n.carry||{water:0,fert:{id:null,kg:0},seed:{crop:null,kg:0},spray:{chem:null,L:0}},n.custom=n.custom||{shirt:n.player.outfit||0,lower:0,towel:1,tractor:0,walls:0,sign:n.name},n.tractor.hopper=n.tractor.hopper||{crop:null,kg:0},n.tractor.boom=n.tractor.boom||{chem:null,L:0},n.v=2,n}function um(n,e=Date.now()&2147483647){P={v:2,name:n,min:Bp(2026,0,5)*1440+360,rng:{s:ey(e)},cash:25e4,loan:3e5,inv:{urea:90,dap:50,mop:50,micro:5,insecticide:2,fungicide:1,diesel:40,groceries:14},prices:{},pmul:{},journal:[],ledger:[],monthly:{},byEnt:{},contracts:[],machines:{},drought:0,power:!0,powerCut:0,pumps:{palm:{on:!1,auto:!0,t0:6,t1:12,valves:[!0,!0],today:0,hours:0,dead:0,broken:!1},mos:{on:!1,auto:!0,t0:6,t1:8,valves:[!0],today:0,hours:0,dead:0,broken:!1}},player:{x:6,z:4,ry:Math.PI,energy:100,food:80,outfit:0},cargo:{},jobs:[],rentals:{},upgrades:{},tools:{hands:1,hoe:1,sickle:1,can:1,pole:1,bag:1,seedbag:1},carry:{water:0,fert:{id:null,kg:0},seed:{crop:null,kg:0},spray:{chem:null,L:0}},custom:{shirt:0,lower:0,towel:1,tractor:0,walls:0,sign:n},tractor:{x:21,z:-5,ry:0,fuel:30,hitch:null,lowered:!1,hopper:{crop:null,kg:0},boom:{chem:null,L:0}},stats:{mosKg:0,ffbKg:0,cropKg:0,revenue:0,days:0},mos:[],palms:[],plots:[]},P.weather=qp(Ie());let t=4*365;for(let i=0;i<15;i++)for(let s=0;s<20;s++){let r=t+Me.int(-40,40),a=Un(Me.gauss(82,7),55,98),o={id:`MOS-${String.fromCharCode(65+i)}${String(s+1).padStart(2,"0")}`,x:48+s*6+Me.range(-.25,.25),z:-42+i*6+Me.range(-.25,.25),age:r,health:a,moisture:Me.range(.45,.7),n:Me.range(40,60),p:Me.range(40,60),k:Me.range(40,60),mi:Me.range(35,55),weeds:Me.range(10,35),stage:_o,sd:0,dsf:Me.int(185,222),rest:0,fi:Me.range(.6,.95),q:Me.range(.75,.95),fruits:0,fw:0,bahar:"Mrig 2025",psylla:Me.chance(.08)?Me.range(3,12):0,canker:0,gum:0,wet:0,dry:0,prot:0,wToday:0,yearKg:0};o.fruits=Math.floor(hd(r)*o.fi*Me.range(.55,.8)*a/100),o.fw=hc(o.dsf)*Me.range(.85,1),o.dsf>=cc?(o.stage=Er,o.sd=o.dsf-cc):o.sd=o.dsf-ry-ay,P.mos.push(o)}for(let i=0;i<23;i++)for(let s=0;s<25;s++){if(i===0&&s>=20)continue;let r={id:`OP-${String(i+1).padStart(2,"0")}-${String(s+1).padStart(2,"0")}`,x:-10+s*9+(i%2?4.5:0),z:60+i*7.8,zone:s<12?0:1,age:3*365+Me.int(-30,30),health:Un(Me.gauss(84,6),60,98),moisture:Me.range(.5,.8),n:Me.range(40,60),p:Me.range(40,60),k:Me.range(40,60),mi:Me.range(35,55),weeds:Me.range(10,40),bunches:[],ripe:[],toInf:Me.int(1,14),s90:0,nbw:0,beetle:0,budRot:0,dry:0,prot:0,lost:0,wToday:0,yearKg:0};r.nbw=Zp(r.age);let a=Me.int(3,7);for(let o=0;o<a;o++)r.bunches.push(Me.int(5,148));Me.chance(.25)&&r.ripe.push(Me.int(0,5)),P.palms.push(r)}for(let i=0;i<6;i++){let s=i%3,r=Math.floor(i/3);P.plots.push(ac(`L${i+1}`,`Leased plot L${i+1}`,-215+s*(Yt+2),-200+r*(Yt+2),"me"))}return P.plots.push(ac("N1","Neighbour field N1",-215,-48,"nbr"),ac("N2","Neighbour field N2",-149.4,-48,"nbr")),P.plots[6].stage="Growing",P.plots[6].crop="maize",P.plots[6].growth=.3,P.plots[6].soil.fill(1),P.plots[6].sown.fill(!0),fy(),Mt(`Welcome to ${n}! 10 acres oil palm, 3 acres mosambi and 6 acres leased canal land. KCC loan \u20B93,00,000.`,1),Mt("Tip: the mosambi trees carry Mrig-bahar fruit that will mature this month. Harvest it and sell at the village fruit centre.",0),P}function Pr(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Dt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=my(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let M=0;M<a[h].length;++M)f.push(a[h][M][d]);let p=my(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function my(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Pn(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let M=h.getComponent(d,p);o.setComponent(d+u,p,M)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var gy={},En=n=>gy[n]||(gy[n]=new Et({color:n}));function dm(n,e,t,i,s,r,a,o){let l=new ie(new Ut(n,e,t),typeof i=="number"?En(i):i);return l.position.set(s,r,a),l.castShadow=!0,o.add(l),l}function Lr(n,e,t,i,s,r=8){let a=new ie(new nt(n,e,t,r),En(i));return a.castShadow=!0,s.add(a),a}var Eo=[16119285,2001125,4431943,16635957,9315498,15022389,16748288,35195],Ao=[["Dhoti",16447210],["Lungi (check)",3043248],["Trousers",4078134],["Lungi (green)",3836490]],_c=[["None",0],["White towel",16777215],["Red towel",12986408],["Green turban",3046706],["Saffron turban",16748288]],kT=[10251077,9067066,11566422,7227952],So=.45,To=.45,fm=.97;function Ji(n={}){var Se,Pe,Ve,Te,st;let e=new qe,t=new qe;e.add(t);let i=n.kid||null,s=i==="girl",r=!!n.sari,a=(Se=n.build)!=null?Se:1,o=En((Pe=n.skin)!=null?Pe:kT[0]),l=En(n.age==="old"?11578534:1315088),c=En(1709072),h=new Et({color:(Ve=n.shirt)!=null?Ve:Eo[0]}),u=new Et({color:(Te=n.lower)!=null?Te:Ao[0][1]}),d=new Et({color:n.towel||16777215}),f=(Ke,ve,Qe,_t,at,Jt)=>{let Qt=new ie(Ke,ve);return Qt.position.set(Qe,_t,at),Qt.castShadow=!0,Jt.add(Qt),Qt},p=(Ke,ve,Qe,_t)=>{let at=new qe;return at.position.set(Ke,ve,Qe),_t.add(at),at},M=p(0,fm,0,t),m=p(0,-fm,0,M),g=f(new nt(.25*a,.232*a,.6,14),h,0,1.25,0,m);if(g.scale.z=.62,f(new lt(.21*a,12,8),u,0,.96,0,t).scale.set(1,.5,.58),f(new lt(.25*a,12,6,0,Math.PI*2,0,Math.PI/2),h,0,1.53,0,m).scale.set(1,.32,.62),!r){f(new vi(.085,.025,4,10,Math.PI*1.4),h,0,1.58,.03,m).rotation.set(Math.PI/2,0,Math.PI*.8);for(let ve=0;ve<4;ve++)f(new lt(.012,4,3),En(15658734),0,1.48-ve*.12,.165*a,m);f(new Ut(.11,.1,.012),h,-.11,1.42,.158*a,m)}f(new nt(.06,.07,.12,8),o,0,1.6,0,m);let y=p(0,i?1.66:1.7,0,m),b=p(0,i?.14:.06,0,y);i&&b.scale.setScalar(1.72),f(new lt(.135,16,12),o,0,0,0,b).scale.set(.92,1.1,1),f(new lt(i?.1:.095,10,8),o,0,i?-.055:-.07,.03,b).scale.set(i?1.12:1,.9,1);for(let Ke of[-1,1])f(new lt(.03,6,5),o,Ke*.125,-.005,0,b).scale.set(.5,1,.8);f(new Ln(.022,i?.04:.06,5),o,0,-.02,.135,b).rotation.x=Math.PI/2.2;let _=p(0,.025,0,b),E=i?1.45:1,A=[];for(let Ke of[-1,1]){f(new lt(.02*E,8,6),En(16052714),Ke*.047,0,.116,_).scale.set(1.15,i?1.05:.8,.6),f(new lt(.0115*E,6,5),c,Ke*.046,0,.1165+.0105*E,_);let ve=f(new Ut(.05,.011,.012),l,Ke*.047,.036+.014*E,.12,_);ve.rotation.z=-Ke*.15,A.push(ve)}let v=f(new vi(i?.028:.026,.006,4,10,Math.PI),En(7158570),0,-.056,.122,b);v.rotation.z=Math.PI,v.scale.y=.5;let T=f(new lt(.142,16,10,0,Math.PI*2,0,Math.PI*(r||s?.6:.5)),l,0,.012,-.012,b);T.scale.set(.96,1.1,1.04),T.rotation.x=r||s?-.62:-.34;let L=null,C=[];if(r){let Ke=p(0,-.03,-.13,b);f(new nt(.03,.015,.55,6),l,0,-.27,0,Ke),C.push(Ke);for(let ve=0;ve<5;ve++)f(new lt(.03,6,4),En(ve%2?16777215:16757504),Math.sin(ve)*.05,.03-ve*.012,-.145,b);f(new lt(.011,6,4),En(12986408),0,.068,.13,b)}else if(s){for(let Ke of[-1,1]){let ve=p(Ke*.115,-.02,-.05,b);C.push(ve),f(new nt(.026,.02,.2,6),l,Ke*.01,-.1,0,ve);for(let Qe of[-1,1])f(new lt(.024,6,4),En(14162784),Ke*.01+Qe*.022,-.2,0,ve).scale.set(1.2,.8,.5)}f(new lt(.009,6,4),En(12986408),0,.07,.13,b)}else if(i)for(let Ke=0;Ke<3;Ke++)f(new Ln(.025,.07,5),l,(Ke-1)*.035,.155,.02,b).rotation.set(.5,0,(1-Ke)*.4);else L=f(new Ut(.08,.02,.02),l,0,-.043,.128,b),n.age==="old"&&f(new lt(.06,8,6),l,0,-.1,.06,b).scale.set(1.3,.8,.7);let k=f(new vi(.13,.055,6,16),d,0,.08,0,b);k.rotation.x=Math.PI/2,k.scale.set(1,1.1,1);let O=p(0,0,0,m);f(new Ut(.15,.04,.36),d,-.15,1.6,0,O),f(new Ut(.13,.32,.03),d,-.16,1.43,.17,O),f(new Ut(.13,.36,.03),d,-.16,1.41,-.17,O);let V=[],N=[],W=[],j=[-1,1].map(Ke=>{let ve=p(Ke*.1,fm,0,t);f(new nt(.088,.066,So,8),u,0,-So/2,0,ve);let Qe=p(0,-So,0,ve);V.push(Qe),f(new lt(.064,8,6),n.lowerIdx===2?u:o,0,0,0,Qe),W.push(Qe.children[0],f(new nt(.06,.045,To,8),n.lowerIdx===2?u:o,0,-To/2,0,Qe));let _t=p(0,-To,0,Qe);return N.push(_t),f(new Ut(.1,.03,.25),En(5125166),0,-.055,.05,_t),f(new Ut(.08,.05,.19),o,0,-.018,.05,_t),ve}),$=[],le=[-1,1].map(Ke=>{var _t,at;let ve=p(Ke*.3*a,1.5,0,m);f(new lt(.07,8,6),r?En((_t=n.blouse)!=null?_t:16761095):h,0,0,0,ve),f(new nt(.07,.066,.2,8),r?En((at=n.blouse)!=null?at:16761095):h,0,-.1,0,ve),f(new nt(.05,.046,.12,8),o,0,-.24,0,ve);let Qe=p(0,-.29,0,ve);if($.push(Qe),f(new lt(.047,8,6),o,0,0,0,Qe),f(new nt(.046,.037,.27,8),o,0,-.13,0,Qe),f(new lt(.048,8,6),o,0,-.29,.005,Qe).scale.set(.75,1.15,.6),f(new lt(.018,6,4),o,-Ke*.035,-.275,.02,Qe).scale.y=1.7,r)for(let Jt=0;Jt<3;Jt++)f(new vi(.043,.008,4,10),En([12986408,3046706,16761095][Jt]),0,-.2-Jt*.02,0,Qe).rotation.x=Math.PI/2;return ve}),q=p(0,.99,0,t),ne=r?.8:s?.42:.78;f(new nt(.205,r?.3:s?.34:.26,ne,14,1,!0).translate(0,-ne/2,0),u,0,0,0,q),u.side=zt,r&&(g.material=u,f(new nt(.255,.23,.2,12),En((st=n.blouse)!=null?st:16761095),0,1.45,0,m).scale.z=.64,f(new Ut(.2,.75,.03),u,.02,1.25,.17,m).rotation.z=.55,f(new Ut(.22,.9,.03),u,-.12,1.15,-.17,m).rotation.z=-.2,f(new vi(.3,.018,4,22),En(13934615),0,-ne,0,q).rotation.x=Math.PI/2);let re=p(0,-.29,.03,$[1]),Oe=p(0,1.25,-.2,m),it=p(-.2,1,.16,m),J=i?.66:1;return e.scale.setScalar(J),e.userData={skinM:o,body:t,spine:M,head:y,eyes:_,mouth:v,sway:C,legs:j,shins:V,feet:N,arms:le,elbows:$,hand:re,back:Oe,side:it,shirtM:h,lowerM:u,towelM:d,turban:k,shoulder:O,skirt:q,shinMeshes:W,sari:r,kid:i,girl:s,mous:L,scale:J,tool:null,phase:Math.random()*6,pose:null,from:null,blend:1,state:null,last:0,blink:1+Math.random()*3},Rs(e,n.kid?{...n,towelIdx:0,lowerIdx:s?4:5}:n),e}function Rs(n,e){let t=n.userData;e.shirt!=null&&t.shirtM.color.set(e.shirt),e.lower!=null&&t.lowerM.color.set(e.lower);let i=t.kid?0:e.towelIdx;i!=null?(t.turban.visible=i>=3,t.shoulder.visible=i===1||i===2,_c[i][1]&&t.towelM.color.set(_c[i][1])):e.towel!=null?(t.turban.visible=!!e.towel&&!e.sari,e.towel&&t.towelM.color.set(e.towel),t.shoulder.visible=!!e.towel&&!e.sari&&!t.turban.visible):(t.turban.visible=!1,t.shoulder.visible=!1);let s=t.kid?t.girl?4:5:e.lowerIdx;if(s!=null){t.skirt.visible=s!==2&&s!==5,t.skirtLen=s===1||s===3?.66:1,t.skirt.scale.y=t.skirtLen;for(let r of t.shinMeshes)r.material=s===2?t.lowerM:t.skinM}else t.skirtLen=1}function xy(n){let e=new qe;if(n==="hoe"){let t=Lr(.025,.025,1.2,9268811,e);t.position.y=-.1;let i=dm(.24,.03,.22,5593952,0,-.68,.1,e);i.rotation.x=.35}else if(n==="sickle"){Lr(.025,.025,.22,7162931,e).position.y=-.05;let t=new ie(new vi(.13,.015,4,12,Math.PI*1.2),En(11581632));t.position.set(0,-.25,.1),t.rotation.y=Math.PI/2,e.add(t)}else if(n==="can"){Lr(.13,.15,.3,3046810,e,10).position.set(0,-.15,.05);let i=Lr(.015,.02,.35,3046810,e,6);i.position.set(0,-.08,.28),i.rotation.x=Math.PI/3}else if(n==="pole"){let t=Lr(.022,.028,3.1,13218698,e,6);t.position.y=-1;let i=dm(.03,.3,.13,11581632,0,-2.6,.08,e);i.rotation.x=-.5}else if(n==="bag"||n==="seedbag"){let t=dm(.3,.38,.18,n==="bag"?15790312:13214570,0,-.2,.1,e)}else if(n==="sprayer"){let t=Lr(.012,.012,.8,3355443,e,5);t.rotation.x=.3,t.position.set(0,-.38,-.1)}else n==="basket"&&Lr(.22,.15,.2,11569232,e,10).position.set(0,-.2,.15);return e}function hi(n,e){let t=n.userData;if(t.toolId!==e&&(t.toolId=e,t.hand.clear(),t.back.clear(),t.side.clear(),!(!e||e==="hands"))){if(e==="bag"||e==="seedbag"){t.side.add(xy(e));return}if(t.hand.add(xy(e)),e==="sprayer"){let i=Lr(.17,.17,.5,13840175,t.back,10);i.position.y=.05}}}var by=["bx","by","bz","hx","hy","hz","lsx","lsz","le","rsx","rsz","re","lh","lk","rh","rk","lz","rz","y","tl","sm","sit","yaw"],UT=Object.fromEntries(by.map(n=>[n,0])),It=(n,e,t)=>n+(e-n)*t,Ma=n=>n*n*(3-2*n);function vc(n){return n<.42?It(.15,-1,Ma(n/.42)):n<.5?-1-Math.sin((n-.42)/.08*Math.PI)*.08:n<.62?It(-1,1,((n-.5)/.12)**2):n<.72?1-Math.sin((n-.62)/.1*Math.PI)*.12:It(1,.15,Ma((n-.72)/.28))}var yy=.62,vy={hoe:1.15,sickle:.95,pole:1.25,bag:1.1,seedbag:1.1,pick:1,sprayer:1.6,can:2.4,hands:.9,milk:.8,turn:1.1,feed:1.2},Qs={idle(n,e,t){let i=Math.sin(e*1.6+t.phase),s=Math.sin(e*.37+t.phase)+Math.sin(e*.83+t.phase*2)*.5,r=Math.sin(e*.55+t.phase);n.bx=.02+i*.012,n.bz=r*.025,n.hy=s*.3,n.hx=-.02+i*.015,n.hz=r*-.03,n.lsz=-.1-i*.012,n.rsz=.1+i*.012,n.le=n.re=-.22,n.lsx=.05+i*.02,n.rsx=t.holds?-.12:.05-i*.02,t.holds&&(n.re=-.5),n.lh=-.03,n.lk=.06,n.rh=.03,n.rk=.05,n.lz=-.04,n.rz=.04,n.sm=.3,t.kid&&(n.y=Math.max(0,Math.sin(e*2.3+t.phase))*.018,n.bz*=2,n.lsz-=.1,n.rsz+=.1,n.sm=.6)},walk(n,e,t,i){_y(n,e*7.2*i/(t.kid?.8:1),t,.5,.75,.42,.04)},run(n,e,t,i){_y(n,e*10.6*i/(t.kid?.85:1),t,.85,1.35,.8,.2),n.le=n.re=-1.35,t.holds&&(n.rsx=Math.max(-.7,Math.min(.2,n.rsx))),n.y+=.03},hoe(n,e){let t=vc(e),i=(1-t)/2;n.bx=It(.72,.02,i),n.by=It(-.08,.18,i),n.rsx=It(-.75,-2.55,i),n.lsx=It(-.95,-2.35,i),n.re=It(-.15,-.95,i),n.le=It(-.25,-.9,i),n.rsz=-.22,n.lsz=.34,n.lh=-.45,n.lk=It(.62,.3,i),n.rh=.28,n.rk=It(.4,.12,i),n.hx=It(-.25,-.05,i),n.tl=It(.1,-.35,i)},sickle(n,e){let t=vc(e);n.bx=1,n.by=t*-.28,n.lh=-.95,n.lk=1.25,n.rh=-.45,n.rk=1,n.lz=-.12,n.rz=.12,n.lsx=-1.45,n.le=-.35,n.lsz=.1,n.rsx=-1.25,n.rsz=It(.75,-.35,(t+1)/2),n.re=-.45,n.hx=-.45,n.tl=.5},can(n,e,t){let i=Ma(Math.min(1,e*5))*Ma(Math.min(1,(1-e)*6));n.bx=.3*i+.05,n.by=Math.sin(t*1.1)*.28*i,n.rsx=-.95*i-.1,n.re=-.55,n.lsx=-.75*i,n.le=-.9*i-.2,n.lsz=.35*i,n.rsz=-.12,n.tl=1.35*i+.3,n.lh=-.2,n.lk=.3,n.rh=.12,n.rk=.15,n.hx=.25*i},pole(n,e){let t=vc(e),i=(1-t)/2;n.bx=It(.12,-.16,i),n.rsx=It(-2.35,-2.95,i),n.lsx=It(-1.9,-2.6,i),n.re=It(-.75,-.1,i),n.le=It(-1,-.35,i),n.rsz=-.12,n.lsz=.3,n.hx=-.5,n.lh=-.35,n.lk=It(.55,.12,i),n.rh=.25,n.rk=It(.35,.08,i),n.y=i>.95?.015:0,n.tl=It(.1,.32,i)},bag(n,e,t){let i=vc(e);n.by=i*.42,n.bx=.12,n.rsx=It(-.35,-1.35,(i+1)/2),n.rsz=It(-.55,.65,(i+1)/2),n.re=It(-1.25,-.15,(i+1)/2),n.lsx=-.45,n.le=-1.15,n.lsz=.2,n.lh=-.25+i*.08,n.lk=.25,n.rh=.2,n.rk=.15,n.hy=i*.25,n.hx=.12},sprayer(n,e,t){n.bx=.08,n.by=Math.sin(e*6.283)*.4,n.rsx=-.95,n.re=-.55,n.rsz=-.05,n.lsx=-.15,n.le=-1.25+Math.sin(t*7)*.3,n.lsz=-.15,n.lh=-.15,n.lk=.2,n.rh=.12,n.rk=.12,n.tl=-.2},pick(n,e){let t=e<.5,i=t?e*2:e*2-1,s=Math.sin(Math.min(1,i*1.25)*Math.PI),r=s,a=1-s,o=[-2.7*r-.7*a,-.3*r-1.3*a],l=[-1,-1.25];[n.rsx,n.re]=t?o:l,[n.lsx,n.le]=t?l:o,n.bx=-.1*r+.12*a,n.by=(t?-1:1)*.22*r,n.hx=-.42*r+.1,n.hy=(t?.2:-.2)*r,n.y=r*.02,n.lh=-.1,n.lk=.15*a+.03,n.rh=.1,n.rk=.15*a+.03,n.sm=.5},hands(n,e,t){let i=Math.sin(e*6.283);n.bx=.38,n.rsx=-.85+i*.2,n.lsx=-.85-i*.2,n.re=-.85-i*.25,n.le=-.85+i*.25,n.rsz=-.2,n.lsz=.2,n.lh=-.12,n.lk=.2,n.rh=.08,n.rk=.12,n.hx=.12},milk(n,e){let t=Math.sin(e*6.283);n.bx=.45,n.lh=n.rh=-1.75,n.lk=n.rk=2.25,n.lz=-.35,n.rz=.35,n.rsx=-.95,n.lsx=-.95,n.re=-.5-Math.max(0,t)*.35,n.le=-.5-Math.max(0,-t)*.35,n.rsz=-.12,n.lsz=.12,n.hx=-.1,n.hz=.12,n.sit=1},turn(n,e){let t=Math.sin(e*6.283),i=Math.cos(e*6.283);n.bx=.55+i*.05,n.rsx=-1.1+t*.3,n.lsx=-1.1-t*.3,n.rsz=-.1+i*.25,n.lsz=.1+i*.25,n.re=n.le=-.4,n.lh=-.6,n.lk=.75,n.rh=-.1,n.rk=.4,n.by=t*.12,n.hx=-.1},feed(n,e){let t=vc(e),i=(1-t)/2;n.bx=It(.35,.95,i),n.rsx=It(-1.5,-.95,i),n.lsx=It(-1.5,-.95,i),n.re=n.le=It(-.15,-.5,i),n.rsz=-.25,n.lsz=.25,n.lh=-.35,n.lk=.6*i+.15,n.rh=.1,n.rk=.45*i+.1,n.hx=-.25},drive(n,e,t,i=0){n.lh=n.rh=-1.35,n.lk=n.rk=1.15,n.lz=-.14,n.rz=.14,n.lsx=-1.15-i*.35,n.rsx=-1.15+i*.35,n.le=n.re=-.55,n.lsz=.08,n.rsz=-.08,n.by=-i*.18,n.hy=-i*.5,n.bx=.05+Math.sin(e*19)*.006,n.y=Math.sin(e*23)*.004,n.sit=2},sit(n,e,t){n.lh=n.rh=-1.5,n.lk=1.45+Math.sin(e*2.2)*.25,n.rk=1.45-Math.sin(e*2.2)*.25,n.lsx=n.rsx=.1,n.lsz=-.3,n.rsz=.3,n.le=n.re=-.3,n.hy=Math.sin(e*.5)*.3,n.sm=.8,n.sit=2},cheer(n,e,t,i,s){let r=s*.75%1,a=r<.22?Ma(r/.22):r<.32?1-Ma((r-.22)/.1):0,o=r>.3&&r<.78?Math.sin((r-.3)/.48*Math.PI):0,l=r>=.78?Math.sin((r-.78)/.22*Math.PI)*.6:0,c=a+l;n.y=o*.42,n.lh=n.rh=-.6*c-.25*o,n.lk=n.rk=1.15*c+.6*o,n.bx=.35*c-.12*o,n.lsx=n.rsx=It(-2.6,.7,c),n.lsz=It(-.45,-.2,c),n.rsz=-n.lsz,n.le=n.re=-.15-.4*c,n.hx=-.2*o,n.sm=1},wave(n,e,t,i,s){Qs.idle(n,e,t),n.rsx=-.3,n.rsz=2.5,n.re=0,n.tl=0,n.rsz+=Math.sin(s*11)*.22,n.bz=-.07,n.hz=.12,n.hy=0,n.sm=1},clap(n,e,t,i,s){let r=Math.abs(Math.sin(s*9));n.rsx=n.lsx=-1.15,n.re=n.le=-.75,n.rsz=-.28+r*.35,n.lsz=.28-r*.35,n.lk=n.rk=.12+r*.12,n.lh=n.rh=-.07-r*.05,n.hz=Math.sin(s*4.5)*.12,n.sm=1,n.bx=.05},pet(n,e,t,i,s){let r=Math.sin(s*6);n.bx=.55,n.lh=-.75,n.lk=1.15,n.rh=-.25,n.rk=.95,n.rsx=-1.25+r*.12,n.rsz=r*.25,n.re=-.35,n.lsx=-.45,n.le=-.8,n.hx=-.15,n.sm=1},point(n,e,t){Qs.idle(n,e,t),n.rsx=-1.55,n.re=0,n.rsz=0,n.hy=0,n.sm=.8},talk(n,e,t){Qs.idle(n,e,t);let i=Math.sin(e*3.1+t.phase),s=Math.sin(e*2.3);n.rsx=-.45+i*.2,n.re=-1.25+s*.3,n.lsx=-.25-s*.15,n.le=-.9-i*.25,n.hy=0,n.hx=Math.sin(e*2.7)*.07,n.hz=s*.05}};Qs.seedbag=Qs.bag;function _y(n,e,t,i,s,r,a){let o=Math.sin(e+t.phase),l=Math.cos(e+t.phase);n.lh=o*i-.06,n.rh=-o*i-.06,n.lk=.1+Math.max(0,-l)*s,n.rk=.1+Math.max(0,l)*s,n.lsx=-o*r,n.rsx=t.holds?-.25+o*r*.25:o*r,n.le=-.3-Math.max(0,o)*.3,n.re=t.holds?-.7:-.3-Math.max(0,-o)*.3,n.lsz=-.08,n.rsz=.08,n.bx=a,n.by=o*.1,n.bz=l*.025,n.hy=-o*.07,n.hx=-a*.6,n.sm=t.kid?.7:.2,t.kid&&(n.y=Math.abs(l)*.05,n.hz=o*.06)}function Cs(n,e,t=1.6){n.userData.emote={name:e,t0:performance.now()/1e3,until:performance.now()/1e3+t}}function ui(n,e,t,i=1,s={}){var h;let r=n.userData,a=performance.now()/1e3,o=Math.min(.1,a-r.last||.016);r.last=a,r.holds=!!(r.toolId&&!["hands","bag","seedbag"].includes(r.toolId)),r.emote&&(a>r.emote.until||e==="walk"||e==="run"?r.emote=null:e==="idle"&&(e=r.emote.name));let l=Object.assign(r.next||(r.next={}),UT),c=!1;if(e==="drive")Qs.drive(l,t,r,s.steer||0);else if(vy[e]){let u=s.p;u==null&&(u=(t/vy[e]+r.phase)%1),Qs[e](l,u,t,r);let d=(h=r.lp)!=null?h:u;c=u>=yy&&d<yy,r.lp=u}else(Qs[e]||Qs.idle)(l,t,r,i,r.emote?a-r.emote.t0:t);if(r.state!==e&&(r.state=e,r.pose&&(r.from=Object.assign(r.from||{},r.pose),r.blend=0)),r.pose||(r.pose={}),r.blend<1){r.blend=Math.min(1,r.blend+o/.24);let u=Ma(r.blend);for(let d of by)r.pose[d]=It(r.from[d],l[d],u)}else Object.assign(r.pose,l);return OT(r,r.pose,o,t),c}function OT(n,e,t,i){n.spine.rotation.set(e.bx,e.by,e.bz),n.head.rotation.set(e.hx,e.hy,e.hz),n.arms[0].rotation.set(e.lsx,0,e.lsz),n.arms[1].rotation.set(e.rsx,0,e.rsz),n.elbows[0].rotation.x=e.le,n.elbows[1].rotation.x=e.re,n.hand.rotation.x=e.tl,n.legs[0].rotation.set(e.lh,0,e.lz),n.legs[1].rotation.set(e.rh,0,e.rz),n.shins[0].rotation.x=e.lk,n.shins[1].rotation.x=e.rk,n.feet[0].rotation.x=-(e.lh+e.lk)*.85,n.feet[1].rotation.x=-(e.rh+e.rk)*.85;let r=Math.max(So*Math.cos(e.lh)+To*Math.cos(e.lh+e.lk),So*Math.cos(e.rh)+To*Math.cos(e.rh+e.rk))-(So+To),a=e.sit>1?Math.min(1,e.sit-1):0;n.body.position.y=r*(1-a)+e.y;let o=Math.max(0,-(e.lh+e.rh)/2);n.skirt.scale.y=n.skirtLen*Math.max(.32,1-o*.5),n.skirt.scale.z=.74+Math.min(.8,Math.abs(e.lh-e.rh)*.45+o*.3),n.swx=It(n.swx||0,(e.lh+e.rh)*.22,Math.min(1,t*8)),n.skirt.rotation.x=n.swx;for(let l of n.sway)l.rotation.x=.1-e.bx*.7+Math.sin(i*7)*Math.min(.2,Math.abs(e.lh)*.25),l.rotation.z=e.by*.8;n.blink-=t,n.blink<0&&(n.blink=2+Math.random()*3.5),n.eyes.scale.y=n.blink<.13?.12:1-e.sm*.12,n.mouth.scale.set(1+e.sm*.45,.35+e.sm*1.1,1)}function My(){let n=new qe,e=12946258,t=(h,u,d,f,p,M=n)=>{let m=new ie(h,En(u));return m.position.set(d,f,p),m.castShadow=!0,M.add(m),m},i=new qe;n.add(i);let s=t(new _l(.12,.34,4,10),e,0,.42,0,i);s.rotation.x=Math.PI/2,t(new lt(.115,8,6),15984338,0,.38,.17,i);let r=new qe;r.position.set(0,.58,.3),i.add(r),t(new lt(.11,12,8),e,0,0,0,r),t(new Ut(.08,.065,.13),15984338,0,-.03,.12,r),t(new lt(.02,6,5),1709072,0,-.005,.19,r);for(let h of[-1,1]){t(new lt(.017,6,5),1709072,h*.045,.03,.095,r);let u=t(new Ln(.045,.11,5),9067056,h*.075,.1,-.01,r);u.rotation.z=-h*.35}let a=t(new Ut(.03,.05,.012),15037320,0,-.08,.17,r),o=new qe;o.position.set(0,.5,-.26),i.add(o);let l=t(new nt(.014,.026,.24,6),e,0,.1,-.05,o);l.rotation.x=-.5;let c=[[-.075,.18],[.075,.18],[-.075,-.18],[.075,-.18]].map(([h,u])=>{let d=new qe;return d.position.set(h,.36,u),i.add(d),t(new nt(.028,.022,.34,6),e,0,-.17,0,d),d});return n.userData={body:i,head:r,tail:o,legs:c,tongue:a},n}function Ed(n,e,t){let i=n.userData,s=e==="run"||e==="walk",r=t*(e==="run"?15:10),a=e==="happy";i.legs.forEach((o,l)=>{o.rotation.x=s?Math.sin(r+(l===0||l===3?0:Math.PI))*(e==="run"?.85:.55):e==="sit"&&l>1?-1.1:0}),i.body.rotation.x=e==="sit"?-.42:0,i.body.position.y=e==="sit"?-.07:s?Math.abs(Math.sin(r))*.035:a?Math.abs(Math.sin(t*9))*.09:0,i.tail.rotation.z=Math.sin(t*(a?22:11))*(a?.9:.5),i.head.rotation.set(e==="sit"?.3:0,Math.sin(t*.7)*.35,a?Math.sin(t*5)*.25:0),i.tongue.scale.y=1+Math.sin(t*12)*.25}var Ro={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ki=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},BT=new la(-1,1,1,-1,0,1),pm=class extends Dt{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}},GT=new pm,Dr=class{constructor(e){this._mesh=new ie(GT,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,BT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Co=class extends ki{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ks.clone(e.uniforms),this.material=new Sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Dr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var bc=class extends ki{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ad=class extends ki{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Rd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new he);this._width=i.width,this._height=i.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Co(Ro),this.copyPass.material.blending=Xs,this.timer=new Fl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}bc!==void 0&&(a instanceof bc?i=!0:a instanceof Ad&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Cd=class extends ki{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Fe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var wy={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Io=class n extends ki{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new Fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:Nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new gn(r,a,{type:Nn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new gn(r,a,{type:Nn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=wy;this.highPassUniforms=Ks.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Sn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new he(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ks.clone(Ro.uniforms),this.blendMaterial=new Sn({uniforms:this.copyUniforms,vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader,premultipliedAlpha:!0,blending:Ol,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Fe,this._oldClearAlpha=1,this._basic=new pn,this._fsQuad=new Dr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Sn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Io.BlurDirectionX=new he(1,0);Io.BlurDirectionY=new he(0,1);var Mc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Id=class extends ki{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ks.clone(Mc.uniforms),this.material=new co({name:Mc.name,uniforms:this.uniforms,vertexShader:Mc.vertexShader,fragmentShader:Mc.fragmentShader}),this._fsQuad=new Dr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},bt.getTransfer(this._outputColorSpace)===Lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===da?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$l?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Hl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var x={anchors:{},roofs:[]},Sy={},oe=(n,e)=>e?new Et({color:n,...e}):Sy[n]||(Sy[n]=new Et({color:n})),Qi=1;function yt(n,e=x.scene,t=!0,i=!0){return Qi&&t&&(n.castShadow=!0),Qi&&i&&(n.receiveShadow=!0),e.add(n),n}var X=(n,e,t,i,s,r,a,o)=>{let l=new ie(new Ut(n,e,t),typeof i=="number"?oe(i):i);return l.position.set(s,r,a),yt(l,o)};function jt(n,e,t,i,s,r,a,o=10,l){let c=new ie(new nt(n,e,t,o),typeof i=="number"?oe(i):i);return c.position.set(s,r,a),yt(c,l)}function Ei(n,e,t,i,s,r=.02,a){let o=new ie(new wi(n,e),typeof t=="number"?oe(t):t);return o.rotation.x=-Math.PI/2,o.position.set(i,r,s),yt(o,a,!1,!0)}function Po(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ct=Po(1234);function An(n,e,t,i=1,s=!1){let r=document.createElement("canvas");r.width=n,r.height=e;let a=r.getContext("2d");t(a,n,e);let o=new ra(r);return o.colorSpace=Mn,o.wrapS=o.wrapT=Ya,o.repeat.set(i,i),o.anisotropy=4,s&&(o.premultiplyAlpha=!1),o}function er(n,e,t,i,s,r,a){n.fillStyle=i,n.fillRect(0,0,e,t);for(let o=0;o<r;o++){n.fillStyle=s[Math.floor(Math.random()*s.length)];let l=Math.random()*a+.5;n.globalAlpha=.25+Math.random()*.5,n.beginPath(),n.ellipse(Math.random()*e,Math.random()*t,l,l*(.4+Math.random()),Math.random()*3,0,7),n.fill()}n.globalAlpha=1}var ze={};function zT(){ze.ground=An(512,512,(t,i,s)=>{er(t,i,s,"#9b8a56",["#8a7a45","#a89660","#7d7a40","#b3a070","#6f7a3a","#8b6d45"],9e3,6)},140),ze.black=An(256,256,(t,i,s)=>er(t,i,s,"#4a4036",["#3a322a","#55493c","#5d5a3a","#433a30"],5e3,4),40),ze.red=An(256,256,(t,i,s)=>er(t,i,s,"#9a4f30",["#8a4026","#a85b38","#b06a45","#7a3c22","#8a7a45"],5e3,4),30),ze.road=An(256,256,(t,i,s)=>er(t,i,s,"#58534d",["#4a4642","#64605a","#3e3a36"],4e3,2),1),ze.murram=An(128,128,(t,i,s)=>er(t,i,s,"#a8764a",["#b8875a","#94643c","#c49a6c"],1500,3),1),ze.furrow=An(128,128,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=8)t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(0,r,i,3),t.fillStyle="rgba(255,255,255,0.15)",t.fillRect(0,r+4,i,2);for(let r=0;r<700;r++)t.fillStyle=`rgba(0,0,0,${Math.random()*.2})`,t.fillRect(Math.random()*i,Math.random()*s,2,2)},1),ze.grassTile=An(128,128,(t,i,s)=>{er(t,i,s,"#ffffff",["#c8d8a0","#e8e0b0","#b0c890","#f0ecd0"],900,3)},1),ze.tyre=An(64,128,(t,i,s)=>{t.fillStyle="#1e1e1e",t.fillRect(0,0,i,s),t.fillStyle="#3a3a3a";for(let r=0;r<16;r++)t.save(),t.translate(i/2,r*8+4),t.rotate(r%2?.5:-.5),t.fillRect(-26,-2,26,4),t.restore()}),ze.calendar=An(128,180,(t,i,s)=>{t.fillStyle="#fff",t.fillRect(0,0,i,s),t.fillStyle="#c62828",t.fillRect(0,0,i,56),t.fillStyle="#ffeb3b",t.beginPath(),t.arc(i/2,28,18,0,7),t.fill(),t.fillStyle="#333";for(let r=0;r<5;r++)for(let a=0;a<7;a++)t.fillRect(8+a*16.5,70+r*21,11,11);t.fillStyle="#c62828",t.fillRect(8,70,11,95)}),ze.floor=An(256,256,(t,i,s)=>{let a=i/4;for(let o=0;o<4;o++)for(let l=0;l<4;l++){let c=(o+l)%2;er(t,0,0,c?"#b5563a":"#d9c7a4",[],0,0),t.fillStyle=c?"#b5563a":"#dccbaa",t.fillRect(o*a,l*a,a,a);for(let h=0;h<120;h++)t.fillStyle=c?"rgba(90,30,20,.18)":"rgba(120,100,70,.15)",t.fillRect(o*a+Math.random()*a,l*a+Math.random()*a,2,2)}t.strokeStyle="#7d6a55",t.lineWidth=2;for(let o=0;o<=4;o++)t.beginPath(),t.moveTo(o*a,0),t.lineTo(o*a,s),t.moveTo(0,o*a),t.lineTo(i,o*a),t.stroke()},6),ze.plaster=An(128,128,(t,i,s)=>er(t,i,s,"#ffffff",["#f0ece4","#e4ddd2","#faf8f2"],600,5),1),ze.tiles=An(128,128,(t,i,s)=>{t.fillStyle="#b5482c",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=16){t.fillStyle="#8a3220",t.fillRect(0,r+13,i,3);for(let a=r/16%2?0:8;a<i;a+=16)t.fillStyle="rgba(0,0,0,.25)",t.fillRect(a,r,2,13),t.fillStyle="rgba(255,190,150,.15)",t.fillRect(a+3,r+2,9,4)}},1),ze.water=An(128,128,(t,i,s)=>{t.fillStyle="#3c7aa0",t.fillRect(0,0,i,s);for(let r=0;r<160;r++){t.strokeStyle=`rgba(200,230,255,${.1+Math.random()*.2})`,t.beginPath();let a=Math.random()*i,o=Math.random()*s;t.moveTo(a,o),t.quadraticCurveTo(a+6,o-2,a+12,o),t.stroke()}},1),ze.leaf=An(128,128,(t,i,s)=>er(t,i,s,"#ffffff",["#c6dcb0","#8fb070","#a8c890","#dfe8c8","#7a9a60"],2500,4),2),ze.trunk=An(64,128,(t,i,s)=>{t.fillStyle="#6b5a45",t.fillRect(0,0,i,s);for(let r=0;r<s;r+=14)for(let a=r/14%2?0:8;a<i;a+=16)t.fillStyle="#4a3c2e",t.beginPath(),t.moveTo(a,r),t.lineTo(a+8,r+12),t.lineTo(a+16,r),t.fill(),t.fillStyle="#857058",t.fillRect(a+4,r+2,8,3)},1),ze.frond=An(128,512,(t,i,s)=>{t.clearRect(0,0,i,s),t.strokeStyle="#d8e4b0",t.lineWidth=3,t.beginPath(),t.moveTo(i/2,0),t.lineTo(i/2,s),t.stroke();for(let r=10;r<s-6;r+=7)for(let a of[-1,1]){let o=(i/2-4)*(.55+.45*Math.sin(r/s*Math.PI));t.strokeStyle=`hsl(${88+Math.random()*16},${40+Math.random()*15}%,${62+Math.random()*14}%)`,t.lineWidth=3+Math.random()*1.5,t.beginPath(),t.moveTo(i/2,r),t.quadraticCurveTo(i/2+a*o*.5,r+4,i/2+a*o,r+14+Math.random()*6),t.stroke()}},1,!0),ze.grassBlade=An(64,64,(t,i,s)=>{t.clearRect(0,0,i,s);for(let r=0;r<16;r++){let a=8+Math.random()*48;t.strokeStyle=`hsl(${55+Math.random()*35},${30+Math.random()*20}%,${55+Math.random()*25}%)`,t.lineWidth=2,t.beginPath(),t.moveTo(a,s),t.quadraticCurveTo(a+(Math.random()-.5)*10,s*.5,a+(Math.random()-.5)*22,4+Math.random()*20),t.stroke()}},1,!0),ze.rangoli=An(256,256,(t,i,s)=>{t.clearRect(0,0,i,s),t.strokeStyle="#fff",t.fillStyle="#fff",t.lineWidth=4;let r=7,a=i/(r+1);for(let o=1;o<=r;o++)for(let l=1;l<=r;l++)t.beginPath(),t.arc(o*a,l*a,3,0,7),t.fill();for(let o=1;o<r;o++)for(let l=1;l<r;l++)(o+l)%2&&(t.beginPath(),t.ellipse((o+.5)*a,(l+.5)*a,a*.55,a*.3,Math.PI/4*(o%2*2+1),0,7),t.stroke());t.strokeStyle="#e53935",t.beginPath(),t.arc(i/2,s/2,i*.18,0,7),t.stroke(),t.strokeStyle="#fdd835",t.beginPath(),t.arc(i/2,s/2,i*.12,0,7),t.stroke(),t.strokeStyle="#43a047",t.beginPath(),t.arc(i/2,s/2,i*.42,0,7),t.stroke()},1,!0),ze.cloud=An(128,64,(t,i,s)=>{for(let r=0;r<18;r++){let a=20+Math.random()*88,o=22+Math.random()*22,l=10+Math.random()*16,c=t.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,"rgba(255,255,255,0.9)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(0,0,i,s)}},1,!0);let n=t=>An(64,128,(i,s,r)=>{i.clearRect(0,0,s,r),t(i,s,r)},1,!0),e=(t,i,s,r,a,o=2)=>{for(let l=0;l<r;l++){let c=6+Math.random()*52;t.strokeStyle=a(),t.lineWidth=o,t.beginPath(),t.moveTo(c,s),t.quadraticCurveTo(c,s*.4,c+(Math.random()-.5)*30,Math.random()*30),t.stroke()}};ze.paddy=n((t,i,s)=>{e(t,i,s,26,()=>`hsl(${85+Math.random()*20},55%,${55+Math.random()*20}%)`);for(let r=0;r<6;r++){t.fillStyle="#efe2a0";let a=10+Math.random()*44;t.beginPath(),t.ellipse(a,16+Math.random()*14,3,9,.4,0,7),t.fill()}}),ze.maize=n((t,i,s)=>{for(let r=0;r<3;r++){let a=14+r*18;t.strokeStyle="#b8d890",t.lineWidth=4,t.beginPath(),t.moveTo(a,s),t.lineTo(a,8),t.stroke();for(let o=30;o<s-10;o+=18)for(let l of[-1,1])t.strokeStyle="#c8e0a0",t.lineWidth=3,t.beginPath(),t.moveTo(a,o),t.quadraticCurveTo(a+l*14,o-8,a+l*22,o+10),t.stroke();t.fillStyle="#f0e6a0",t.fillRect(a-2,2,4,10)}}),ze.groundnut=n((t,i,s)=>{for(let r=0;r<90;r++){t.fillStyle=`hsl(${95+Math.random()*20},45%,${55+Math.random()*20}%)`;let a=4+Math.random()*56,o=60+Math.random()*66;t.beginPath(),t.ellipse(a,o,4,3,Math.random()*3,0,7),t.fill()}for(let r=0;r<6;r++)t.fillStyle="#ffd54f",t.beginPath(),t.arc(8+Math.random()*48,64+Math.random()*40,2.5,0,7),t.fill()}),ze.cotton=n((t,i,s)=>{t.strokeStyle="#8a7050",t.lineWidth=3,t.beginPath(),t.moveTo(32,s),t.lineTo(32,20),t.stroke();for(let r=0;r<70;r++)t.fillStyle=`hsl(${100+Math.random()*20},40%,${50+Math.random()*18}%)`,t.beginPath(),t.ellipse(8+Math.random()*48,12+Math.random()*100,5,4,Math.random()*3,0,7),t.fill();for(let r=0;r<14;r++)t.fillStyle="#fafafa",t.beginPath(),t.arc(8+Math.random()*48,14+Math.random()*90,4,0,7),t.fill()}),ze.tomato=n((t,i,s)=>{for(let r=0;r<80;r++)t.fillStyle=`hsl(${100+Math.random()*25},45%,${42+Math.random()*18}%)`,t.beginPath(),t.ellipse(6+Math.random()*52,40+Math.random()*86,5,3,Math.random()*3,0,7),t.fill();for(let r=0;r<10;r++)t.fillStyle="#e53935",t.beginPath(),t.arc(8+Math.random()*48,60+Math.random()*56,4,0,7),t.fill()})}function Ps(n,e,t,i,s={}){let r=document.createElement("canvas"),a=r.getContext("2d"),o=44,l=s.te;a.font=`bold ${o}px sans-serif`;let c=a.measureText(n).width;l&&(a.font=`bold ${o*.8}px "Noto Sans Telugu", sans-serif`,c=Math.max(c,a.measureText(l).width)),r.width=Math.ceil(c)+40,r.height=l?o*2+34:o+26,a.fillStyle=s.bg||"rgba(30,22,10,0.8)",a.beginPath(),a.roundRect(0,0,r.width,r.height,14),a.fill(),a.textBaseline="middle",a.textAlign="center",a.fillStyle=s.fg||"#ffe9a8",a.font=`bold ${o}px sans-serif`,a.fillText(n,r.width/2,o/2+14),l&&(a.font=`bold ${o*.8}px "Noto Sans Telugu", sans-serif`,a.fillStyle="#ffffff",a.fillText(l,r.width/2,o*1.5+18));let h=new ra(r);h.colorSpace=Mn;let u=new to(new na({map:h,depthWrite:!1,fog:!0})),d=s.scale||1;return u.scale.set(r.width/r.height*(l?2.6:1.6)*d,(l?2.6:1.6)*d,1),u.position.set(e,t,i),x.scene.add(u),u}function Nd(n,e,t,i,s=0,r=4,a="#1565c0"){let o=document.createElement("canvas");o.width=512,o.height=200;let l=o.getContext("2d");l.fillStyle=a,l.fillRect(0,0,512,200),l.strokeStyle="#fff",l.lineWidth=8,l.strokeRect(8,8,496,184),l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle",l.font="bold 58px sans-serif",l.fillText(n,256,e?70:100,480),e&&(l.font='bold 50px "Noto Sans Telugu", sans-serif',l.fillStyle="#ffeb3b",l.fillText(e,256,145,480));let c=new ra(o);c.colorSpace=Mn;let h=new qe,u=new ie(new Ut(r,r*.39,.08),[oe(7829367),oe(7829367),oe(7829367),oe(7829367),new Et({map:c}),oe(5592405)]);u.position.y=2.2,yt(u,h);for(let d of[-r/2+.2,r/2-.2])jt(.06,.06,2.2,5592405,d,1.1,-.05,6,h);return h.position.set(t,0,i),h.rotation.y=s,x.scene.add(h),{grp:h,canvas:o,tex:c,board:u}}function Ty(n,e){Qi=e;let t=new yo({canvas:n,antialias:e>0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio,e>1?2:e>0?1.5:1)),t.setSize(window.innerWidth,window.innerHeight,!1),t.outputColorSpace=Mn,t.toneMapping=da,t.toneMappingExposure=1.18,Qi&&(t.shadowMap.enabled=!0,t.shadowMap.type=ha),x.renderer=t,x.quality=e;let i=x.scene=new ta;if(i.fog=new ul(13228256,70,e>0?640:380),x.camera=new Wn(55,window.innerWidth/window.innerHeight,.25,1500),x.hemi=new oa(14675967,9071168,1.1),i.add(x.hemi),x.sun=new ca(16773590,1.8),i.add(x.sun),i.add(x.sun.target),Qi){x.sun.castShadow=!0;let r=x.sun.shadow;r.mapSize.set(2048,2048),r.radius=e>1?3:2;let a=e>1?55:40;Object.assign(r.camera,{left:-a,right:a,top:a,bottom:-a,near:10,far:400}),r.bias=-8e-4,r.normalBias=.04}zT(),qT(),HT(e),e>1&&$T();{let r=new wi(2400,2e3,160,130),a=r.attributes.position,o=new Float32Array(a.count*3);for(let c=0;c<a.count;c++){let h=a.getX(c),u=a.getY(c),d=Ld(h*.012,u*.012),f=Ld(h*.05+7,u*.05-3),p=Math.min(1,Math.max(0,d*1.6-.25));o[c*3]=.86+p*.22+f*.06,o[c*3+1]=.9+p*.08-f*.04,o[c*3+2]=.8-p*.1}r.setAttribute("color",new Pn(o,3));let l=new ie(r,oe(16777215,{map:ze.ground,vertexColors:!0}));l.rotation.x=-Math.PI/2,l.position.set(85,0,-20),yt(l,x.scene,!1,!0)}Ei(245,190,oe(16777215,{map:ze.black}),97,145,.03),Ei(132,100,oe(16777215,{map:ze.red}),105,-.5,.03);let s=oe(16777215,{map:ze.murram});return s.map=ze.murram.clone(),s.map.repeat.set(8,2),s.map.needsUpdate=!0,Ei(64,15,s,2,-18.5,.04),YT(),jT(),ZT(),nE(),QT(),WT(),iE(),sE(),rE(),aE(e),cE(),uE(),dE(),fE(),mE(),gE(),oE(e),Ps("Oil Palm \u2013 10 acres",95,6,50,{te:"\u0C06\u0C2F\u0C3F\u0C32\u0C4D \u0C2A\u0C3E\u0C2E\u0C4D \u0C24\u0C4B\u0C1F",scale:.9}),Ps("Mosambi \u2013 3 acres",105,6,-50,{te:"\u0C2C\u0C24\u0C4D\u0C24\u0C3E\u0C2F\u0C3F \u0C24\u0C4B\u0C1F",scale:.9}),Ps("Leased land \u2013 6 acres",-118,6,-61,{te:"\u0C15\u0C4C\u0C32\u0C41 \u0C2D\u0C42\u0C2E\u0C3F",scale:.9}),x}function wc(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=(c,h)=>{let u=Math.sin(c*127.1+h*311.7)*43758.5453;return u-Math.floor(u)},o=s*s*(3-2*s),l=r*r*(3-2*r);return(a(t,i)*(1-o)+a(t+1,i)*o)*(1-l)+(a(t,i+1)*(1-o)+a(t+1,i+1)*o)*l}function Ld(n,e){return wc(n,e)*.55+wc(n*2.1,e*2.1)*.3+wc(n*4.3,e*4.3)*.15}function HT(n){let i=new nt(1050,1050,1,160,1,!0),s=i.attributes.position;for(let b=0;b<s.count;b++)if(s.getY(b)>0){let _=Math.atan2(s.getZ(b),s.getX(b));s.setY(b,18+Ld(_*3+10,1.7)*95+wc(_*14,3)*18)}else s.setY(b,-5);i.computeVertexNormals(),x.ridgeMat=new pn({color:9082272,fog:!1,side:Dn}),x.ridge=new ie(i,x.ridgeMat),x.ridge.renderOrder=-.5,x.scene.add(x.ridge);let r=new nt(1050*.82,1050*.82,1,160,1,!0),a=r.attributes.position;for(let b=0;b<a.count;b++)if(a.getY(b)>0){let _=Math.atan2(a.getZ(b),a.getX(b));a.setY(b,6+Math.max(0,Ld(_*5-4,9.3)-.35)*120)}else a.setY(b,-5);x.ridge2Mat=new pn({color:7305842,fog:!1,side:Dn}),x.ridge2=new ie(r,x.ridge2Mat),x.ridge2.renderOrder=-.4,x.scene.add(x.ridge2);let o=new Kn(1,2),l=o.attributes.position;for(let b=0;b<l.count;b++){let _=l.getX(b),E=l.getY(b),A=l.getZ(b),v=1+(wc(_*2+5,A*2+E)-.5)*.28;l.setXYZ(b,_*v,E*v*.82,A*v)}o.computeVertexNormals();let c=[],h=Po(77),u=n>0?34:18;for(let b=0;b<u;b++){let _=h()*Math.PI*2,E=420+h()*230;c.push([85+Math.cos(_)*E,-20+Math.sin(_)*E,1.4+h()*1.6])}for(let[b,_]of[[-300,120],[-280,-280],[260,-260],[560,60],[600,-220],[-60,330],[300,330]])c.push([b,_,.8+h()*.6]);let d=c.length*9,f=new qt(o,new Et({color:16777215}),d),p=new ut,M=new Fe,m=new wn,g=new ri,y=0;for(let[b,_,E]of c){let A=5+Math.floor(h()*5),v=0;for(let T=0;T<A&&y<d;T++){let L=(T<3?6+h()*7:3+h()*5)*E,C=(h()-.5)*14*E,k=(h()-.5)*14*E,O=T<3?L*.55:v+L*.6;T>=3?v=O+L*.4:v=Math.max(v,L*1.1),p.compose(new I(b+(T>=3?C*.3:C),O,_+(T>=3?k*.3:k)),m.setFromEuler(g.set(h()*.5,h()*6,h()*.5)),new I(L*(.9+h()*.4),L,L*(.9+h()*.3))),f.setMatrixAt(y,p),M.setHSL(.06+h()*.04,.1+h()*.08,.5+h()*.14),f.setColorAt(y++,M)}}f.count=y,yt(f,x.scene,!0,!0),f.computeBoundingSphere()}var VT={uniforms:{tDiffuse:{value:null},warmth:{value:.04},sat:{value:1.1},contrast:{value:1.06}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float warmth, sat, contrast; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.2126,0.7152,0.0722));
      vec3 col = mix(vec3(l), c.rgb, sat); col = (col - 0.18) * contrast + 0.18; col += vec3(warmth, warmth*0.4, -warmth*0.6) * l;
      gl_FragColor = vec4(max(col, 0.0), c.a); }`};function $T(){let n=x.renderer,e=n.getDrawingBufferSize(new he),t=new gn(e.x,e.y,{type:Nn,samples:4}),i=new Rd(n,t);i.addPass(new Cd(x.scene,x.camera)),x.bloom=new Io(new he(e.x/2,e.y/2),.22,.6,.92),i.addPass(x.bloom),x.grade=new Co(VT),i.addPass(x.grade),i.addPass(new Id),x.composer=i}function Ey(){x.composer?x.composer.render():x.renderer.render(x.scene,x.camera)}function Ay(n,e){x.camera.aspect=n/e,x.camera.updateProjectionMatrix(),x.renderer.setSize(n,e,!1),x.composer&&(x.composer.setPixelRatio(x.renderer.getPixelRatio()),x.composer.setSize(n,e))}function WT(){x.egrets=[];let n=oe(16250350),e=oe(14721056),t=oe(3355443),i=[[-22,-22],[-18,-24],[-27,-21],[-110,-30],[-104,-36],[-160,-95],[-150,-100],[-60,-120]];for(let[r,a]of i){let o=new qe,l=new ie(new lt(.16,8,6),n);l.scale.set(1,.8,1.7),l.position.y=.42,yt(l,o);let c=new ie(new nt(.035,.05,.26,5),n);c.position.set(0,.6,.18),c.rotation.x=.5,yt(c,o,!1);let h=new ie(new lt(.06,6,5),n);h.position.set(0,.72,.26),yt(h,o,!1);let u=new ie(new Ln(.018,.14,4),e);u.rotation.x=Math.PI/2,u.position.set(0,.71,.36),o.add(u);for(let d of[-.05,.05]){let f=new ie(new nt(.01,.01,.32,3),t);f.position.set(d,.16,0),o.add(f)}o.position.set(r,0,a),o.rotation.y=ct()*6,o.userData={hx:r,hz:a,t:ct()*10,head:h,neck:c},x.scene.add(o),x.egrets.push(o)}x.butterflies=[];let s=new wi(.12,.09);s.translate(.06,0,0);for(let r=0;r<10;r++){let a=[16757504,16777215,5227511,16740419,16773494][r%5],o=new pn({color:a,side:zt}),l=new qe,c=new ie(s,o),h=new ie(s,o);h.rotation.y=Math.PI,l.add(c,h);let u=r<5?[4+ct()*10,6+ct()*6]:[70+ct()*40,-60+ct()*30];l.userData={home:u,ph:ct()*10,l:c,r:h},x.scene.add(l),x.butterflies.push(l)}}function XT(n,e){for(let t of x.egrets){let i=t.userData;i.t+=n;let s=Math.floor(i.t/3)%3;s===0&&(t.rotation.y+=Math.sin(i.t*.7)*n*.6,t.position.x+=Math.sin(t.rotation.y)*n*.35,t.position.z+=Math.cos(t.rotation.y)*n*.35,t.position.y=Math.abs(Math.sin(i.t*9))*.02);let r=t.position.x-i.hx,a=t.position.z-i.hz;r*r+a*a>30&&(t.rotation.y=Math.atan2(-r,-a)),i.neck.rotation.x=s===1?1.4+Math.sin(i.t*6)*.3:.5,i.head.position.set(0,s===1?.5:.72,s===1?.34:.26)}for(let t of x.butterflies){let i=t.userData,s=e*.6+i.ph;t.position.set(i.home[0]+Math.sin(s)*3+Math.sin(s*2.3)*1.2,.8+Math.sin(s*1.7)*.5,i.home[1]+Math.cos(s*.8)*3),t.rotation.y=-s;let r=Math.sin(e*22+i.ph)*1.1;i.l.rotation.z=r,i.r.rotation.z=-r}}function qT(){let n=new lt(1300,24,12);x.skyMat=new Sn({side:Dn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Fe(5214160)},hor:{value:new Fe(13624046)},sunDir:{value:new I(0,1,0)},sunCol:{value:new Fe(16773840)},glow:{value:1}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float glow; varying vec3 vP;
      void main(){ float h = max(vP.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55)); if (vP.y < 0.0) c = hor * 0.92;
        float d = max(dot(normalize(vP), normalize(sunDir)), 0.0); c += sunCol * (pow(d, 900.0) * 2.0 + pow(d, 12.0) * 0.35 * glow);
        gl_FragColor = vec4(c, 1.0); }`}),x.sky=new ie(n,x.skyMat),x.sky.renderOrder=-1,x.scene.add(x.sky);let e=700,t=new Dt,i=new Float32Array(e*3);for(let a=0;a<e;a++){let o=Math.random()*Math.PI*2,l=Math.random()*1.3;i[a*3]=Math.cos(o)*Math.sin(l)*1200,i[a*3+1]=Math.cos(l)*1200,i[a*3+2]=Math.sin(o)*Math.sin(l)*1200}t.setAttribute("position",new Pn(i,3)),x.stars=new sa(t,new yr({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),x.scene.add(x.stars),x.clouds=[];let s=new na({map:ze.cloud,transparent:!0,depthWrite:!1,fog:!1,opacity:.85});for(let a=0;a<26;a++){let o=new to(s.clone()),l=120+ct()*160;o.scale.set(l,l*.45,1),o.position.set(-600+ct()*1300,180+ct()*120,-600+ct()*1200),x.scene.add(o),x.clouds.push(o)}x.birds=new qe;let r=new pn({color:2236962,side:zt});for(let a=0;a<9;a++){let o=new ie(new Dt().setFromPoints([new I(-.6,.15,0),new I(0,0,.2),new I(.6,.15,0),new I(0,0,-.1)]).setIndex([0,1,3,1,2,3]),r);o.position.set(a%3*2.2-(a>5?1:0),Math.floor(a/3)*.6,-Math.floor(a/3)*1.6),x.birds.add(o)}x.scene.add(x.birds)}function YT(){let n=oe(16777215,{map:ze.road.clone()});n.map.repeat.set(120,1),n.map.needsUpdate=!0,Ei(930,7,n,135,-64,.06);for(let i=-320;i<600;i+=12)Ei(4,.25,15261896,i,-64,.07);Ei(930,1.2,8219216,135,-68.1,.055),Ei(930,1.2,8219216,135,-59.9,.055);let e=(i,s,r,a)=>{let o=oe(16777215,{map:ze.murram.clone()});o.map.repeat.set(Math.max(1,i/6),Math.max(1,s/6)),o.map.needsUpdate=!0,Ei(i,s,o,r,a,.065)};e(5,310,-32,90),e(3,60,-14,-40),e(60,3,18,-14),e(3,52,45,-38),e(130,3,110,-48),e(3,46,172,-26),e(220,3,90,54),e(3,46,0,31),e(4,80,-118,-100),e(200,3,-118,-66);for(let i=0;i<26;i++)X(.25,9,.25,10395294,-320+i*36,4.5,-69),X(1.6,.15,.15,7829367,-320+i*36,8.6,-69);let t=[];for(let i=0;i<25;i++)for(let s of[-.7,.7])t.push(new I(-320+i*36+s,8.7,-69),new I(-320+(i+1)*36+s,8.7,-69));x.scene.add(new gl(new Dt().setFromPoints(t),new io({color:2236962})))}function jT(){x.canalTex=ze.water.clone(),x.canalTex.repeat.set(40,1),x.canalTex.needsUpdate=!0,x.canalWater=Ei(240,5,oe(16777215,{map:x.canalTex,transparent:!0,opacity:.9}),-118,-207,.1);let n=oe(11905686);for(let t of[-1,1]){let i=X(240,.15,2.2,n,-118,.25,-207+t*3.2);i.rotation.x=t*.35}X(240,.6,1.4,10127984,-118,.3,-202.2),X(240,.6,1.4,10127984,-118,.3,-211.8),Ps("Canal (warabandi)",-40,3.5,-207,{te:"\u0C15\u0C3E\u0C32\u0C41\u0C35",scale:.7});let e=[];for(let t=-236;t<0;t+=14+ct()*10)e.push([t,-214-ct()*4]);for(let t=-60;t<30;t+=18)e.push([-236+ct()*3,t]);for(let t=0;t<12;t++)e.push([-300+ct()*60,-200+ct()*180]);KT(e)}function KT(n){let e=new nt(.22,.32,1,7);e.translate(0,.5,0);let t=[];for(let l=0;l<16;l++){let c=new vr(1.3,9,0,Math.PI*.9);c.rotateX(-.9+l%3*.4),c.translate(0,0,.9),c.rotateY(l/16*Math.PI*2),t.push(c)}let i=Pr(t),s=new qt(e,oe(5128502),n.length),r=new qt(i,oe(5929530,{side:zt}),n.length),a=new ut,o=new wn;n.forEach(([l,c],h)=>{let u=11+ct()*6;a.compose(new I(l,0,c),o,new I(1,u,1)),s.setMatrixAt(h,a),a.compose(new I(l,u,c),o.setFromEuler(new ri(0,ct()*6,0)),new I(1.2,1.2,1.2)),r.setMatrixAt(h,a)}),yt(s),yt(r,x.scene,!0,!1),s.computeBoundingSphere(),r.computeBoundingSphere()}var Dd=[15985366,16774084,14281970,16177360,14938326];function Fd(n,e,t,i,s,r,a={},o){x.roofs.push({x0:n,z0:e,x1:t,z1:i,y:s});let l=.3,c=(h,u,d,f,p=[])=>{let M=[h];for(let m of p.slice().sort((g,y)=>g-y))M.push(m-1.2,m+1.2);M.push(u);for(let m=0;m<M.length;m+=2){let g=M[m],y=M[m+1],b=y-g;if(b<=.05)continue;let _=(g+y)/2;f?X(b,s,l,r,_,s/2,d):X(l,s,b,r,d,s/2,_),o&&(f?X(b+.02,.6,l+.04,o,_,.3,d):X(l+.04,.6,b+.02,o,d,.3,_))}for(let m of p)f?X(2.4,.6,l,r,m,s-.3,d):X(l,.6,2.4,r,d,s-.3,m),f&&(X(.15,s-.6,l+.08,3046706,m-1.2,(s-.6)/2,d),X(.15,s-.6,l+.08,3046706,m+1.2,(s-.6)/2,d))};c(n,t,e,!0,a.s),c(n,t,i,!0,a.n),c(e,i,n,!1,a.w),c(e,i,t,!1,a.e)}function Sc(n,e,t,i,s,r,a=0){let o=new qe,l=new Et({map:ze.tiles.clone()});l.map.repeat.set(n/2,e/2),l.map.needsUpdate=!0;let c=Math.hypot(e/2,t);for(let u of[-1,1]){let d=new ie(new Ut(n,.12,c+.3),l);d.position.set(0,t/2,u*e/4),d.rotation.x=u*Math.atan2(t,e/2),yt(d,o)}let h=new ao([new he(-e/2,0),new he(e/2,0),new he(0,t)]);for(let u of[-1,1]){let d=new ie(new Il(h),oe(14273456,{side:zt}));d.rotation.y=Math.PI/2,d.position.x=u*n/2,o.add(d)}return o.position.set(i,s,r),o.rotation.y=a,x.scene.add(o),o}function ZT(){var r;x.wallMat=new Et({color:Dd[0],map:ze.plaster});let n=oe(10504746),e=oe(13219738);Ei(24,16,oe(16777215,{map:ze.floor}),0,0,.31),X(24.8,.3,16.8,12101776,0,.15,0),Fd(-12,-8,12,8,3.2,x.wallMat,{s:[0,-6],n:[0],w:[],e:[2]},n),X(.25,3.2,8,x.wallMat,-3,1.6,4),X(.25,3.2,6,x.wallMat,5,1.6,-5);for(let a of[-9,6,9]){X(1.4,1.1,.34,1784362,a,1.8,-8);for(let o=-2;o<=2;o++)X(.04,1.1,.36,3046706,a+o*.28,1.8,-8)}x.roof=new qe,x.scene.add(x.roof),X(25,.35,17,14274749,0,3.35,0,x.roof),X(25.4,.9,.2,14274749,0,3.9,8.6,x.roof),X(25.4,.9,.2,14274749,0,3.9,-8.6,x.roof),X(.2,.9,17,14274749,12.6,3.9,0,x.roof),X(.2,.9,17,14274749,-12.6,3.9,0,x.roof),jt(.8,.8,1.4,2236962,8,4.3,5,12,x.roof),Sc(26,4,1.1,0,2.9,-10,0);for(let a of[-12,-6,0,6,12])jt(.13,.15,2.9,7162931,a,1.45,-11.8,8),X(.4,.2,.4,7162931,a,2.85,-11.8);X(26,.3,4,11050120,0,.15,-10);let t=new qe;X(1.9,.08,.9,14270602,0,.5,0,t);for(let[a,o]of[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]])X(.08,.5,.08,7162931,a,.25,o,t);t.position.set(-8,.3,-10.5),x.scene.add(t);for(let[a,o]of[[9,.45],[9.8,.35],[10.5,.4]]){let l=new ie(new lt(o,12,8),oe(10506797));l.scale.y=.85,l.position.set(a,.3+o*.8,-11),yt(l)}let i=Ei(5,5,new pn({map:ze.rangoli,transparent:!0,depthWrite:!1}),0,-15.8,.07);i.receiveShadow=!1,JT(),Object.assign(x.anchors,{bed:{x:-9.5,z:5.5,name:"Bed",te:"\u0C2E\u0C02\u0C1A\u0C02"},stove:{x:9.5,z:6.5,name:"Kitchen",te:"\u0C35\u0C02\u0C1F\u0C17\u0C26\u0C3F"},wardrobe:{x:-9.5,z:1.9,name:"Wardrobe \u2013 clothes",te:"\u0C2C\u0C40\u0C30\u0C41\u0C35\u0C3E"},computer:{x:9.5,z:-2.8,name:"Farm office computer"},tap_house:{x:-10.5,z:-13,name:"Water tap (house)"}}),X(.3,1,.3,10395294,-10.5,.5,-13.5),X(.6,.1,.6,7829367,-10.5,.05,-13),X(1.2,1,1.2,14262374,0,.5,-19);let s=new ie(new Kn(.6),oe(3112242));s.position.set(0,1.4,-19),yt(s),x.farmSign=Nd(((r=P.custom)==null?void 0:r.sign)||P.name,"\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C15\u0C4D\u0C37\u0C47\u0C24\u0C4D\u0C30\u0C02",-26,-58,0,5,"#2e7d32")}function JT(){let n=new qe;x.scene.add(n),x.interior=n;let e=(y,b,_,E,A,v,T)=>X(y,b,_,E,A,v,T,n),t=(y,b,_,E,A,v,T,L=10)=>jt(y,b,_,E,A,v,T,L,n),i=y=>new pn({color:y}),s=.31;e(5.5,2.9,.2,x.wallMat,-9.25,s+1.45,0),e(1.5,2.9,.2,x.wallMat,-3.75,s+1.45,0),e(1,.5,.2,x.wallMat,-5,s+2.65,0);let r=e(1,2.3,.04,oe(16777215,{map:ze.rangoli,color:9315498}),-5,s+1.25,.05);r.scale.x=.9;for(let[y,b,_,E]of[[23.6,.05,0,-7.82],[23.6,.05,0,7.82],[.05,15.6,-11.82,0],[.05,15.6,11.82,0]])e(y,.9,b,10467237,_,s+.45,E);x.tubes=[];for(let[y,b,_]of[[1,7.75,0],[-8,7.75,0],[9,7.75,0],[8.5,-7.75,0],[-11.75,-4,1]]){let E=e(1.2,.07,.07,i(16776166),y,s+2.5,b);_&&(E.rotation.y=Math.PI/2),x.tubes.push(E)}x.houseLight=new Nl(16769712,0,18,1.2),x.houseLight.position.set(1,2.7,1),x.scene.add(x.houseLight),x.fans=[];for(let[y,b]of[[1,-3.5],[1.5,4],[-7.5,4],[8.5,4.5],[8.5,-5]]){let _=new qe,E=new ie(new nt(.02,.02,.35,6),oe(7951688));E.position.y=.18,_.add(E);let A=new ie(new nt(.12,.1,.1,10),oe(9268835));_.add(A);for(let v=0;v<3;v++){let T=new ie(new Ut(.55,.015,.11),oe(10586239));T.position.x=.38;let L=new qe;L.rotation.y=v*Math.PI*2/3,L.add(T),_.add(L)}_.position.set(y,s+2.55,b),n.add(_),x.fans.push(_)}Ei(3.2,2.2,oe(16777215,{map:ze.rangoli,color:12986408}),1.2,-4.8,s+.01,n);let a=new qe;X(.9,.45,2.6,7158570,0,.32,0,a),X(.25,.6,2.6,7158570,-.35,.75,0,a);for(let y of[-1.3,1.3])X(.9,.35,.2,5910304,0,.62,y,a);for(let y of[-.85,0,.85])X(.7,.14,.8,13935475,.05,.6,y,a);a.position.set(-1.6,s,-4.8),n.add(a),e(.9,.42,1.4,8079914,1.1,s+.21,-4.8),t(.1,.07,.12,11581632,1.1,s+.48,-4.6),t(.05,.05,.14,15094016,1.2,s+.49,-5.1,6);for(let[y,b]of[[2.2,-6.6],[2.2,-3]]){let _=new qe;X(.5,.05,.5,2001125,0,.45,0,_),X(.05,.5,.5,2001125,-.24,.72,0,_);for(let[E,A]of[[-.22,-.22],[.22,-.22],[-.22,.22],[.22,.22]])X(.04,.45,.04,1402304,E,.22,A,_);_.position.set(y,s,b),_.rotation.y=Math.PI,n.add(_)}e(.5,.6,2.2,6111287,4.6,s+.3,-4.8),e(.08,.75,1.3,1118481,4.75,s+1.15,-4.8),x.tvScreen=e(.02,.66,1.2,i(1714746),4.7,s+1.15,-4.8),e(.2,.15,.2,2236962,4.6,s+.68,-4.1);let o=new qe;X(.6,.9,1.4,7162931,0,.45,0,o),X(.5,1.1,1.2,9268811,-.05,1.45,0,o),X(.1,1,1,16769154,-.05,1.45,0,o);let l=new ie(new Ln(.55,.6,4),oe(13934615));l.position.set(-.05,2.3,0),l.rotation.y=Math.PI/4,o.add(l);for(let[y,b]of[[-.3,16740419],[0,2001125],[.3,11225020]])X(.04,.4,.25,b,.25,1.5,y,o);let c=new ie(new nt(.06,.1,.25,8),oe(13934615));c.position.set(.15,1.04,-.45),o.add(c),x.deepam=new ie(new lt(.04,6,6),i(16757504)),x.deepam.scale.y=1.8,x.deepam.position.set(.15,1.22,-.45),x.deepam.visible=!1,o.add(x.deepam);for(let y=0;y<9;y++){let b=new ie(new lt(.05,6,5),oe(y%2?16752640:16771899));b.position.set(.28,2-Math.abs(y-4)*.06,-.48+y*.12),o.add(b)}let h=new ie(new Ln(.06,.1,8),oe(13934615));h.position.set(.2,1,.45),o.add(h),o.position.set(-2.6,s,6.5),n.add(o),x.swing=new qe;let u=new ie(new Ut(1.8,.08,.8),oe(9263659));u.position.y=-2,x.swing.add(u);for(let y of[-.8,.8])for(let b of[-.3,.3]){let _=new ie(new nt(.012,.012,2,4),oe(10395294));_.position.set(y,-1,b),x.swing.add(_)}x.swing.position.set(2.2,s+2.85,4.2),n.add(x.swing),e(.6,.85,.03,oe(16777215,{map:ze.calendar}),3.5,s+1.8,7.8);for(let[y,b]of[[-.8,7162931],[.8,7162931]])e(.7,.55,.04,b,y,s+2,-7.8),e(.6,.45,.05,13154458,y,s+2,-7.79);t(.22,.22,.04,16777215,-1.5,s+2.3,7.8,16).rotation.x=Math.PI/2;let d=new qe;for(let[y,b]of[[-1.1,-1.5],[1.1,-1.5],[-1.1,1.5],[1.1,1.5]])X(.06,2.1,.06,7162931,y,1.05,b,d);let f=new ie(new Ut(2.2,1.2,3),new Et({color:16777215,transparent:!0,opacity:.18,depthWrite:!1,side:zt}));f.position.y=1.55,d.add(f);let p=new qe;X(2.2,.5,3,8079914,0,.3,0,p),X(2.1,.2,2.9,15196914,0,.65,0,p),X(2.1,.25,.6,16777215,0,.8,1.1,p),X(2.15,.06,1.8,12720219,0,.77,-.5,p),X(2.2,1,.12,6109726,0,.75,1.5,p),p.add(d),p.position.set(-9.5,s,5.5),n.add(p),e(.5,.55,.45,7162931,-7.9,s+.28,6.7),t(.08,.12,.3,16774112,-7.9,s+.7,6.7),e(1.3,2,.6,9082009,-9.5,s+1,.45),e(.03,1.8,.02,5594979,-9.5,s+1,.76),t(.02,.02,.15,13684944,-9.38,s+1,.8,6),e(.9,.5,.5,1402304,-11.4,s+.25,3),e(.92,.05,.52,13934615,-11.4,s+.5,3),e(.5,1.6,.4,9268811,-4,s+.8,7.5),e(.45,.6,.03,13625589,-4,s+1.25,7.29);let M=e(5,.02,.02,14540253,-7.5,s+2.2,2.6);for(let[y,b]of[[-9,15022389],[-8,4431943],[-6.6,16635957]])e(.7,.9,.02,b,y,s+1.75,2.6);e(5.8,.9,.7,6052956,9.1,s+.45,7.45),e(5.8,.05,.75,2960685,9.1,s+.92,7.45);let m=new qe;X(.9,.12,.5,2236962,0,0,0,m);for(let y of[-.25,.25]){let b=new ie(new vi(.1,.02,4,12),oe(8947848));b.rotation.x=Math.PI/2,b.position.set(y,.07,0),m.add(b)}m.position.set(9.5,s+1.01,7.35),n.add(m),t(.25,.25,.9,12986408,11.5,s+.45,6.6),t(.2,.17,.2,10395294,9.25,s+1.17,7.35),t(.17,.17,.14,3622735,9.75,s+1.14,7.35),e(.6,.15,.45,11583173,7.2,s+.9,7.4),e(3,.06,.4,7162931,9,s+1.7,7.65);for(let y=0;y<6;y++)t(.13,.12,.3,[11581632,13934615,11581632,10506797,11581632,16766287][y],7.8+y*.45,s+1.88,7.65);for(let y=0;y<7;y++){let b=t(.17,.17,.02,13621468,7.6+y*.4,s+2.25,7.75,14);b.rotation.x=Math.PI/2}e(.75,1.75,.7,15527921,5.6,s+.88,7.3),e(.04,.5,.04,10395294,5.9,s+1.2,6.93);for(let[y,b]of[[11.3,4.4],[11.3,5.2]]){let _=new ie(new lt(.3,12,10),oe(10506797));_.scale.y=1.1,_.position.set(y,s+.65,b),n.add(_),t(.32,.25,.3,7162931,y,s+.15,b)}t(.32,.36,.25,6381921,6.2,s+.13,4.6,14),t(.1,.1,.35,7697781,6.2,s+.4,4.6,8);for(let y=0;y<3;y++)e(.55,.32,.8,15261904,11.3,s+.16+y*.33,1.2-y*.05);e(1.6,.06,1,9263659,8.4,s+.76,3.4);for(let[y,b]of[[-.65,-.4],[.65,-.4],[-.65,.4],[.65,.4]])e(.06,.74,.06,7162931,8.4+y,s+.37,3.4+b);for(let[y,b,_]of[[7.2,3.4,Math.PI/2],[9.6,3.4,-Math.PI/2],[8.4,2.4,0],[8.4,4.4,Math.PI]]){let E=new qe;X(.45,.05,.45,9263659,0,.45,0,E),X(.45,.5,.05,9263659,0,.72,-.2,E);for(let[A,v]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])X(.04,.45,.04,7162931,A,.22,v,E);E.position.set(y,s,b),E.rotation.y=_,n.add(E)}for(let y of[8,8.8])t(.16,.14,.03,13621468,y,s+.81,3.4,14);e(1.6,.06,.8,8016690,9.5,s+.78,-2.3);for(let y of[-.75,.75])e(.06,.78,.75,7162931,9.5+y,s+.39,-2.3);e(.75,.5,.05,1119256,9.5,s+1.15,-2),x.pcScreen=e(.68,.42,.02,i(3046706),9.5,s+1.15,-2.03),e(.5,.03,.18,3355443,9.5,s+.82,-2.45);let g=new qe;X(.5,.06,.5,2503224,0,.48,0,g),X(.5,.6,.06,2503224,0,.8,-.23,g),jt(.03,.03,.45,5592405,0,.23,0,6,g),g.position.set(9.5,s,-3.2),g.rotation.y=Math.PI,n.add(g),e(.45,1.9,1.6,7162931,11.5,s+.95,-5.5);for(let y=0;y<4;y++)for(let b=0;b<6;b++)e(.3,.32,.08,[12986408,1402304,3046706,16361509][(y+b)%4],11.4,s+.3+y*.45,-6.1+b*.22);e(.5,.45,.45,3622735,6,s+.23,-7.4),e(1.2,.8,.03,oe(16777215,{map:ze.calendar}),8.5,s+1.9,-7.8),Object.assign(x.anchors,{tv:{x:2.6,z:-4.8,name:"TV \u2013 news, weather & prices",te:"\u0C1F\u0C40\u0C35\u0C40"},pooja:{x:-1.7,z:6.5,name:"Pooja room \u2013 light the deepam",te:"\u0C26\u0C47\u0C35\u0C41\u0C21\u0C3F \u0C17\u0C26\u0C3F"},swing:{x:2.2,z:3.2,name:"Uyyala (swing) \u2013 rest a while",te:"\u0C09\u0C2F\u0C4D\u0C2F\u0C3E\u0C32"},fridge:{x:5.6,z:6.4,name:"Fridge \u2013 buttermilk",te:"\u0C2B\u0C4D\u0C30\u0C3F\u0C1C\u0C4D"}})}function QT(){let n=new qe,e=oe(1710618);for(let h of[-.65,.65]){let u=new ie(new vi(.3,.07,6,16),e);u.rotation.y=Math.PI/2,u.position.set(0,.37,h),n.add(u)}X(.22,.25,.9,12000284,0,.7,-.05,n),X(.25,.1,.6,2236962,0,.86,-.35,n),X(.3,.22,.32,12000284,0,.82,.25,n),X(.7,.04,.04,10395294,0,1.08,.55,n),X(.05,.45,.05,10395294,0,.82,.6,n),X(.18,.14,.1,16774557,0,.92,.7,n),n.position.set(7,0,-15),n.rotation.set(0,.4,.12),x.scene.add(n);for(let h of[12,19])jt(.05,.05,2.2,7162931,h,1.1,-20,6);X(7,.02,.02,15658734,15.5,2.05,-20);for(let[h,u,d]of[[13,1.4,14162784],[14.8,1.6,35195],[16.6,.8,16777215],[18,1,16498733]]){let f=X(u,1.2,.02,oe(d,{side:zt}),h,1.43,-20);f.rotation.y=.05}let t=new Et({map:ze.frond,alphaTest:.35,side:zt,color:10275941});for(let[h,u,d]of[[-15,-24,9],[15,-26,10],[32,-21,8.5],[-37,-7,9.5]]){let f=new ie(new nt(.18,.28,d,8),oe(9272168));f.position.set(h+.4,d/2,u),f.rotation.z=-.08,yt(f);let p=[];for(let m=0;m<14;m++){let g=mm(3.6,.5-m%3*.25,1.4,.9);g.rotateY(m*2.39996),p.push(g)}let M=new ie(Pr(p),t);M.position.set(h+.4-d*.08,d,u),yt(M,x.scene,!0,!1);for(let m=0;m<5;m++){let g=new ie(new lt(.22,8,6),oe(8172354));g.position.set(M.position.x+Math.cos(m*1.3)*.35,d-.3,u+Math.sin(m*1.3)*.35),yt(g)}}let i=new Et({color:6732650,side:zt});for(let[h,u]of[[-15,11],[-13.5,12.5],[13,11.5],[-16,9.5]]){let d=new qe;jt(.14,.18,1.8,9159498,0,.9,0,8,d);for(let f=0;f<7;f++){let p=new ie(new wi(.45,1.8),i);p.geometry.translate(0,.9,0),p.position.y=1.7,p.rotation.set(.9+f%2*.3,f*.9,0,"YXZ"),d.add(p)}d.position.set(h,0,u),d.rotation.y=h,x.scene.add(d)}for(let h of[-10,-8.4,-3.5,-2,2,3.5,8.4,10]){jt(.2,.14,.32,10506797,h,.46,-11.95,10);for(let d=0;d<4;d++){let f=new ie(new lt(.09,6,5),oe(d%2?16748288:16763432));f.position.set(h+Math.cos(d*1.6)*.1,.72,-11.95+Math.sin(d*1.6)*.1),x.scene.add(f)}let u=new ie(new Kn(.17),oe(3706428));u.position.set(h,.66,-11.95),x.scene.add(u)}for(let h=0;h<18;h++){let u=new ie(new nt(.17,.17,.04,10),oe(6113846));u.rotation.x=Math.PI/2,u.position.set(-26+h%9*.95,.7+Math.floor(h/9)*.6,-6.18),x.scene.add(u)}let s=new ie(new lt(1.1,10,6,0,Math.PI*2,0,Math.PI/2),oe(8172354));s.scale.y=.5,s.position.set(-30,0,-18),yt(s);for(let h of P.plots.filter(u=>u.owner!=="nbr").slice(0,3)){let u=new qe;jt(.05,.05,2.4,7162931,0,1.2,0,6,u),X(1.5,.05,.05,7162931,0,1.75,0,u),X(.6,.7,.25,2001125,0,1.55,0,u);let d=new ie(new lt(.22,10,8),oe(16119285));d.position.y=2.15,u.add(d);let f=new ie(new Ln(.35,.25,10),oe(14267754));f.position.y=2.42,u.add(f);for(let p of[-.08,.08]){let M=new ie(new lt(.03,6,4),oe(1118481));M.position.set(p,2.2,.2),u.add(M)}u.position.set(h.x+Yt-2.5,0,h.z+Yt-2.5),x.scene.add(u)}x.hens=[];for(let h=0;h<6;h++){let u=new qe,d=[16119285,9259556,4073251][h%3],f=new ie(new lt(.16,8,6),oe(d));f.scale.set(.8,.9,1.2),f.position.y=.22,u.add(f);let p=new qe;p.position.set(0,.36,.15);let M=new ie(new lt(.07,6,5),oe(d));p.add(M);let m=new ie(new Ut(.02,.06,.08),oe(13840175));m.position.y=.07,p.add(m);let g=new ie(new Ln(.025,.06,4),oe(16757504));g.rotation.x=Math.PI/2,g.position.z=.08,p.add(g),u.add(p),u.position.set(-6+ct()*12,0,-16-ct()*6),u.userData={head:p,goal:null,wait:ct()*3},x.scene.add(u),x.hens.push(u)}let r=new qe,a=oe(12884588),o=new ie(new Ut(.35,.3,.8),a);o.position.y=.2,r.add(o);let l=new ie(new Ut(.28,.25,.3),a);l.position.set(0,.32,.5),r.add(l);for(let h of[-.1,.1]){let u=new ie(new Ln(.05,.12,4),oe(9268811));u.position.set(h,.5,.48),r.add(u)}let c=new ie(new nt(.03,.02,.35,5),a);c.position.set(0,.35,-.45),c.rotation.x=-.8,r.add(c),r.userData.tail=c,r.position.set(-3.2,.3,-10.8),r.rotation.y=.6,x.scene.add(r),x.dog=r}function eE(n,e){if(x.egrets&&XT(n,e),!!x.hens){for(let t of x.hens){let i=t.userData;if(i.wait>0){i.wait-=n,i.head.rotation.x=Math.max(0,Math.sin(e*9+t.id))*1.1;continue}i.goal||(i.goal=[-7+Math.random()*14,-14-Math.random()*9]);let s=i.goal[0]-t.position.x,r=i.goal[1]-t.position.z,a=Math.hypot(s,r);if(a<.2){i.goal=null,i.wait=1+Math.random()*4;continue}t.position.x+=s/a*n*.9,t.position.z+=r/a*n*.9,t.rotation.y=Math.atan2(s,r),i.head.rotation.x=0,t.position.y=Math.abs(Math.sin(e*14))*.03}x.dog.userData.tail.rotation.z=Math.sin(e*6)*.5}}function tE(n,e,t){if(!x.fans)return;let i=t<.35,s=i||x.inside;for(let a of x.fans)a.rotation.y+=n*(x.inside?9:4);for(let a of x.tubes)a.material.color.setHex(s?16776166:10132112);x.houseLight.intensity=x.inside?i?2.2:1.3:i?1.2:0,x.deepam.visible=P.poojaDay===Ie()&&qn()<21,x.deepam.visible&&x.deepam.scale.set(1+Math.sin(e*13)*.15,1.8+Math.sin(e*17)*.3,1),x.tvScreen.material.color.setHSL(x.tvOn?.55+Math.sin(e*2.3)*.08:.6,x.tvOn?.5:.2,x.tvOn?.35+Math.sin(e*7)*.08:.08);let r=x.swing.userData;r.a=(r.a||0)*Math.exp(-n*.15),r.push&&(r.a=.35,r.push=!1),x.swing.rotation.x=Math.sin(e*2.2)*(r.a||0)+0}function Ry(n){let{canvas:e,tex:t}=x.farmSign,i=e.getContext("2d");i.fillStyle="#2e7d32",i.fillRect(0,0,512,200),i.strokeStyle="#fff",i.lineWidth=8,i.strokeRect(8,8,496,184),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",i.font="bold 58px sans-serif",i.fillText(n,256,70,480),i.font='bold 50px "Noto Sans Telugu", sans-serif',i.fillStyle="#ffeb3b",i.fillText("\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C15\u0C4D\u0C37\u0C47\u0C24\u0C4D\u0C30\u0C02",256,145,480),t.needsUpdate=!0}function Cy(n){x.wallMat.color.set(Dd[n%Dd.length])}var Iy=Dd;function nE(){for(let s of[16,28])for(let r of[-12,2])X(.3,4.2,.3,7829367,s,2.1,r);let n=oe(9279907);X(13,.15,15,n,22,4.3,-5),x.roofs.push({x0:15.5,z0:-12.5,x1:28.5,z1:2.5,y:4.2}),X(12,.08,14,7827558,22,.08,-5),X(4,1.6,.4,6111287,26.5,.8,1.2),x.anchors.rack={x:26.5,z:-.6,name:"Implement rack",te:"\u0C2A\u0C28\u0C3F\u0C2E\u0C41\u0C1F\u0C4D\u0C32\u0C41"},jt(.4,.4,1,1402304,17.2,.5,1,14),jt(.4,.4,1,1402304,18.1,.5,1.1,14),x.anchors.diesel={x:17.6,z:-.2,name:"Diesel drums"},Ps("Garage",22,5.6,-12,{scale:.6});let e=new Et({color:15260864,map:ze.plaster});Fd(-27,-6,-17,6,3,e,{e:[-3,3]},oe(10504746)),Sc(12.5,11,1.6,-22,3,0,Math.PI/2),Ps("Input store \xB7 Produce store",-22,6,0,{te:"\u0C17\u0C4B\u0C26\u0C3E\u0C2E\u0C41",scale:.6}),x.anchors.store={x:-15.6,z:0,name:"Stores (fill bags, load trailer)",te:"\u0C17\u0C4B\u0C26\u0C3E\u0C2E\u0C41"};for(let s=0;s<6;s++)X(.9,.35,.6,15790312,-25.5+s%3*1,.18+Math.floor(s/3)*.36,-4.5);x.ffbHeap=new ie(new Ws(1.6,1),oe(11878430)),x.ffbHeap.scale.y=.6,x.ffbHeap.position.set(-22,.5,3),yt(x.ffbHeap),x.fruitCrates=new qe;for(let s=0;s<8;s++){let r=X(.8,.45,.55,3046706,s%4*.85,.23+Math.floor(s/4)*.46,0,x.fruitCrates),a=X(.7,.1,.45,14205754,0,.25,0);r.add(a)}x.fruitCrates.position.set(-25,0,-1.8),x.scene.add(x.fruitCrates),x.grainBags=new qe;for(let s=0;s<10;s++)X(.8,.35,.5,14142664,s%5*.85,.18+Math.floor(s/5)*.36,0,x.grainBags);x.grainBags.position.set(-25.5,0,1),x.scene.add(x.grainBags),jt(1.6,1.6,2.4,2236962,-6,7,-12,16);for(let[s,r]of[[-7,-13],[-5,-13],[-7,-11],[-5,-11]])X(.25,5.8,.25,10066329,s,2.9,r);Sc(10,6,1.2,-24,3,-20,0);for(let s of[-29,-19])for(let r of[-23,-17])jt(.12,.12,3,7162931,s,1.5,r,6);x.cattle=[];for(let[s,r]of[[-26.5,15921128],[-24,2829099],[-21.5,13218970]]){let a=new qe;X(1.8,.95,.7,r,0,1.1,0,a),X(.45,.45,.42,r,1.1,1.45,0,a);for(let o of[-1,1]){let l=jt(.03,.05,.35,14142664,1.15,1.8,o*.18,5,a);l.rotation.z=o*.4}for(let o of[-.7,.7])for(let l of[-.25,.25])X(.14,.65,.14,r,o,.32,l,a);a.position.set(s,0,-20),a.rotation.y=Math.PI/2,x.scene.add(a),x.cattle.push(a)}x.anchors.cattle={x:-24,z:-16.6,name:"Cattle shed",te:"\u0C2A\u0C36\u0C41\u0C35\u0C41\u0C32 \u0C2A\u0C3E\u0C15"};let t=new ie(new Ln(2.6,4,12),oe(14267754));t.position.set(-32,2,-21),yt(t);let i=new qe;X(1.4,.15,3,9268811,0,1,0,i);for(let s of[-1,1]){let r=new ie(new vi(.7,.07,6,16),oe(6111287));r.position.set(s*.8,.75,.2),r.rotation.y=Math.PI/2,yt(r,i),X(.08,.08,2.4,7162931,s*.6,.95,-2.3,i)}i.position.set(-31,0,-14),i.rotation.y=.5,x.scene.add(i);for(let s=0;s<6;s++){let r=new ie(new Ws(1,1),oe(10393228)),a=1+ct()*2.4;r.scale.set(a,a*.7,a*1.1),r.position.set(-40+ct()*10,a*.35,-30+ct()*20),r.rotation.y=ct()*3,yt(r)}}function iE(){x.pumpLamps={},x.cisterns={},x.streams={};let n=(e,t,i,s)=>{let r=new Et({color:13139802,map:ze.plaster});Fd(t-2.5,i-2,t+2.5,i+2,2.8,r,{s:[t]}),X(5.6,.2,4.6,8227474,t,2.9,i),X(1,1.2,.25,3622735,t-1.4,1.3,i-2.25),X(.3,.1,.1,15658734,t-1.4,1.1,i-2.42);let a=new ie(new lt(.1,10,8),new pn({color:3355443}));a.position.set(t-1.6,1.7,i-2.42),x.scene.add(a),x.pumpLamps[e]=a,X(.5,.4,.35,4545124,t+1.2,1.5,i-2.25),jt(.15,.15,1.2,6253426,t+3,.6,i-1.2,10),X(1.6,.12,.12,6253426,t+3.6,1.2,i-1.2);let o=new ie(new nt(1.4,1.4,1,16,1,!0),oe(10395294,{side:zt}));o.position.set(t+4.5,.5,i),yt(o);let l=new ie(new vr(1.35,16),oe(5214144));l.rotation.x=-Math.PI/2,l.position.set(t+4.5,.1,i),x.scene.add(l),x.cisterns[e]=l;let c=new ie(new nt(.1,.16,1.1,8,1,!0),new pn({color:12575999,transparent:!0,opacity:.7}));c.position.set(t+4.4,.65,i-1.1),c.visible=!1,x.scene.add(c),x.streams[e]=c,X(.6,1.1,.6,1402304,t+6.5,.55,i),Ps(s,t,4.6,i,{te:"\u0C2E\u0C4B\u0C1F\u0C3E\u0C30\u0C4D \u0C30\u0C42\u0C2E\u0C4D",scale:.6}),x.anchors[`pump_${e}`]={x:t-1.4,z:i-3.2,name:s+" \u2013 starter"},x.anchors[`cistern_${e}`]={x:t+4.5,z:i-2.2,name:"Cistern (fill water can)"}};n("palm",190,60,"Oil palm pump house"),n("mos",172,-6,"Mosambi pump house"),X(1.2,1.6,1,6323595,160,3.2,-60),X(.3,4,.3,9276813,159.4,2,-60),X(.3,4,.3,9276813,160.6,2,-60)}function sE(){let n=[];for(let i=0;i<15;i++)n.push([105,-42+i*6+.6,118]);for(let i=0;i<23;i++)n.push([i===0?75:100,60+i*7.8+.9,i===0?180:226]);let e=new qt(new nt(.03,.03,1,4).rotateZ(Math.PI/2),oe(1710618),n.length);n.forEach(([i,s,r],a)=>e.setMatrixAt(a,new ut().compose(new I(i,.06,s),new wn,new I(r,1,1)))),x.scene.add(e),e.computeBoundingSphere(),X(.12,.12,92,3622735,45,.08,3),X(.12,.12,180,3622735,-13,.08,148),X(.12,.12,180,3622735,97,.08,148),X(130,.12,.12,3622735,110,.08,-48),X(.12,.12,108,3622735,172,.08,-2),X(.12,.12,4,3622735,190,.08,56),X(204,.12,.12,3622735,88,.08,56);let t=(i,s,r,a)=>{jt(.08,.08,.6,3622735,s,.3,r,8);let o=new ie(new vi(.22,.04,6,14),new Et({color:13840175}));o.position.set(s,.65,r),o.rotation.x=Math.PI/2,yt(o),x.valveWheels=x.valveWheels||{},x.valveWheels[i]=o,x.anchors[i]={x:s,z:r-.9,name:a}};t("valve_palm0",-13,56,"Valve \u2013 oil palm west zone"),t("valve_palm1",97,56,"Valve \u2013 oil palm east zone"),t("valve_mos",45,-46,"Valve \u2013 mosambi drip main")}function Is(n,e,t,i,s,r,a,o,l,c="flat"){let h=new Et({color:a,map:ze.plaster});Fd(t-s/2,i-r/2,t+s/2,i+r/2,4,h,l>0?{s:[t]}:{n:[t]},oe(9255460)),c==="tile"?Sc(s+.8,r+.8,1.8,t,4,i,0):(X(s+.6,.3,r+.6,12432548,t,4.1,i),X(s+.6,.6,.15,12432548,t,4.5,i+(l>0?-r/2-.25:r/2+.25)));let u=X(s*.7,.08,1.6,l>0?2001125:15022389,t,3.2,i+(l>0?-r/2-.8:r/2+.8));u.rotation.x=l>0?.2:-.2,Nd(n,e,t,i+(l>0?-r/2-2.4:r/2+2.4),l>0?0:Math.PI,Math.min(s,6.5),["#1565c0","#2e7d32","#6a1b9a","#c62828","#ef6c00"][Math.floor(Math.abs(t))%5]),x.anchors[o]={x:t,z:i+(l>0?-r/2-1.3:r/2+1.3),name:n,te:e}}function rE(){Is("Fruit Centre","\u0C2A\u0C02\u0C21\u0C4D\u0C32 \u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C46\u0C1F\u0C4D",345,-50,12,10,16045453,"fruit",1),Is("Oil Palm Centre","\u0C06\u0C2F\u0C3F\u0C32\u0C4D \u0C2A\u0C3E\u0C2E\u0C4D \u0C15\u0C47\u0C02\u0C26\u0C4D\u0C30\u0C02",368,-50,12,10,13166281,"opc",1),Is("Market Yard","\u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C46\u0C1F\u0C4D \u0C2F\u0C3E\u0C30\u0C4D\u0C21\u0C4D",392,-50,14,10,16769202,"yard",1,"tile"),Is("Fertilizer & Seeds","\u0C0E\u0C30\u0C41\u0C35\u0C41\u0C32 \u0C26\u0C41\u0C15\u0C3E\u0C23\u0C02",414,-50,10,9,11789820,"fert",1),Is("Rythu Vedika","\u0C30\u0C48\u0C24\u0C41 \u0C35\u0C47\u0C26\u0C3F\u0C15",436,-50,12,9,16774557,"vedika",1,"tile"),Is("Tractor Showroom","\u0C1F\u0C4D\u0C30\u0C3E\u0C15\u0C4D\u0C1F\u0C30\u0C4D \u0C37\u0C4B\u0C30\u0C42\u0C2E\u0C4D",345,-79,14,10,16764370,"dealer",-1),Is("Grameen Bank","\u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C40\u0C23 \u0C2C\u0C4D\u0C2F\u0C3E\u0C02\u0C15\u0C41",368,-79,11,9,13747433,"bank",-1),Is("Labour Adda","\u0C15\u0C42\u0C32\u0C40 \u0C05\u0C21\u0C4D\u0C21\u0C3E",390,-79,10,8,14142664,"labour",-1,"tile"),Is("Petrol Bunk","\u0C2A\u0C46\u0C1F\u0C4D\u0C30\u0C4B\u0C32\u0C4D \u0C2C\u0C02\u0C15\u0C4D",412,-79,10,8,16774557,"fuel",-1),Is("Kirana Store","\u0C15\u0C3F\u0C30\u0C3E\u0C23\u0C3E",432,-79,9,8,12968357,"kirana",-1,"tile");let n=oe(12168600),e=oe(9405553);for(let o of[-1,1])X(1.3,8,1.3,n,324,4,-64+o*5.2),X(1.7,.5,1.7,e,324,.25,-64+o*5.2),X(1.6,.4,1.6,e,324,7.2,-64+o*5.2);X(1.4,.8,12.6,n,324,8.4,-64),X(1.6,.35,13.2,e,324,8.95,-64);for(let o of[-1,1]){let l=new ie(new lt(.5,8,6),n);l.scale.set(1,.7,1.4),l.position.set(324,9.6,-64+o*4),yt(l);let c=jt(.12,.15,.8,n,324,10.1,-64+o*4.6,6);c.rotation.x=o*.4}let t=new ie(new Ln(.8,1.6,4),n);t.position.set(324,10,-64),yt(t),Ps("Welcome \u2013 Ramapuram",324,12,-64,{te:"\u0C30\u0C3E\u0C2E\u0C3E\u0C2A\u0C41\u0C30\u0C02 \u2013 \u0C38\u0C4D\u0C35\u0C3E\u0C17\u0C24\u0C02",scale:.8}),X(7,3.4,7,16117730,462,1.7,-46),X(7.4,.4,7.4,14172949,462,3.6,-46);for(let o=0;o<5;o++)X(5-o*.9,.9,5-o*.9,o%2?15771200:16171626,462,4.2+o*.9,-46);let i=new ie(new lt(.4,10,8),oe(16761095));i.position.set(462,8.9,-46),yt(i),jt(.06,.06,9,12434877,457.5,4.5,-50.5,6);let s=new ie(new wi(1.6,1),oe(16740096,{side:zt}));s.position.set(458.3,8.4,-50.5),x.scene.add(s),x.flag=s;for(let[o,l]of[[458,-52],[466,-52]]){let c=new qe;[15277667,16771899,10233776,16750592,5025616].forEach((h,u)=>{let d=new ie(new nt(.6-u*.11,.7-u*.11,.25,14),oe(h));d.position.y=.15+u*.25,yt(d,c)}),c.position.set(o,0,l),x.scene.add(c)}Ps("Temple",462,11,-46,{te:"\u0C26\u0C47\u0C35\u0C3E\u0C32\u0C2F\u0C02",scale:.6}),X(4,2.6,3,16764092,450,1.3,-78),X(4.6,.15,4,15022389,450,2.8,-77.6);for(let o of[-1,1])X(2,.45,.5,7162931,450+o*1.4,.25,-75.5);Nd("Chai","\u0C1F\u0C40 \u0C15\u0C4A\u0C1F\u0C4D\u0C1F\u0C41",450,-76,Math.PI,2.4,"#e65100"),x.anchors.chai={x:450,z:-75,name:"Tea stall",te:"\u0C1F\u0C40 \u0C15\u0C4A\u0C1F\u0C4D\u0C1F\u0C41"};let r=new ie(new Kn(7,1),oe(4090668,{map:ze.leaf}));r.scale.y=.6,r.position.set(478,8,-54),yt(r),jt(.8,1.2,6,6111287,478,3,-54,10),jt(4,4,.6,12432548,478,.3,-54,16),jt(5,5,4,14737632,500,18,-95,16),X(10.2,.6,10.2,2001125,500,16,-95);for(let[o,l]of[[-3,-3],[3,-3],[-3,3],[3,3]])X(.5,16,.5,12434877,500+o,8,-95+l);Ps("Mission Bhagiratha",500,22,-95,{te:"\u0C2E\u0C3F\u0C37\u0C28\u0C4D \u0C2D\u0C17\u0C40\u0C30\u0C25",scale:.7});let a=[16301008,11722715,16775620,14794471,16764092,14478792];for(let o=0;o<18;o++){let l=444+o%6*12,c=o<6?-28:o<12?-100:-118,h=new Et({color:a[o%6],map:ze.plaster});X(8,3.2,7,h,l,1.6,c),X(8.1,.6,7.1,9255460,l,.3,c),X(1.2,2.2,.2,3046706,l,1.1,c+(o<6?-3.55:3.55)),o%2?Sc(8.6,7.6,1.6,l,3.2,c,0):X(8.4,.3,7.4,10395294,l,3.3,c);let u=Ei(3,3,new pn({map:ze.rangoli,transparent:!0,depthWrite:!1}),l,c+(o<6?-5.5:5.5),.07);u.receiveShadow=!1}}function aE(n){let e=new Kn(1,1),t=new nt(.3,.45,1,6),i=[];for(let u=0;u<(n>0?220:110);u++){let d=-330+ct()*900,f=-330+ct()*620;d>-40&&d<225&&f>-60&&f<250||d>-240&&d<5&&f<-50&&f>-215||d>-220&&d<-80&&f>-52&&f<20||d>315&&d<520&&f>-130&&f<-20||d>-40&&d<35&&f>-35&&f<15||Math.abs(f+64)<9||Math.abs(f+207)<7||i.push([d,f,3+ct()*4])}let s=oe(16777215,{map:ze.leaf}),r=new qt(e,s,i.length*2),a=new qt(t,oe(6112562),i.length),o=new ut,l=new Fe,c=new wn;i.forEach(([u,d,f],p)=>{o.compose(new I(u,f*1.3,d),c,new I(f,f*.75,f)),r.setMatrixAt(p*2,o),o.compose(new I(u+f*.5,f*1.55,d-f*.3),c,new I(f*.7,f*.55,f*.7)),r.setMatrixAt(p*2+1,o),l.setHSL(.25+ct()*.07,.42,.3+ct()*.08),r.setColorAt(p*2,l),r.setColorAt(p*2+1,l),o.compose(new I(u,f*.5,d),c,new I(f*.45,f,f*.45)),a.setMatrixAt(p,o)}),yt(r),yt(a),r.computeBoundingSphere(),a.computeBoundingSphere();let h=new Ws(1,1);for(let u=0;u<22;u++){let d=new ie(h,oe(10393228)),f=2+ct()*6;d.scale.set(f,f*.7,f),d.position.set(-300+ct()*250,f*.4,260+ct()*80),d.rotation.y=ct()*3,yt(d)}for(let u=0;u<12;u++){let d=new ie(new Ln(60+ct()*60,30+ct()*40,7),oe(8027482));d.position.set(-500+u*130,10,480+ct()*80),x.scene.add(d)}}function oE(n){if(n===0)return;let e=n>1?9e3:5e3,t=new wi(.9,.6);t.translate(0,.3,0);let i=t.clone().rotateY(Math.PI/2),s=Pr([t,i]),r=new qt(s,new Et({map:ze.grassBlade,alphaTest:.45,side:zt}),e),a=new ut,o=new Fe,l=new wn,c=0,h=(u,d)=>u>-14&&u<14&&d>-12&&d<10||Math.abs(d+64)<5||Math.abs(u+32)<3&&d>-64||u>-30&&u<34&&d>-26&&d<-11||u>-216&&u<-20&&d>-201&&d<-70||u>-216&&u<-84&&d>-49&&d<16;for(let u=0;u<e*3&&c<e;u++){let d=-260+ct()*520,f=-230+ct()*470;if(h(d,f))continue;let p=.6+ct()*1.1;a.compose(new I(d,0,f),l.setFromEuler(new ri(0,ct()*3,0)),new I(p,p*(.7+ct()*.7),p)),r.setMatrixAt(c,a),o.setHSL(.14+ct()*.1,.35+ct()*.2,.45+ct()*.15),r.setColorAt(c++,o)}r.count=c,x.scene.add(r),r.computeBoundingSphere()}var rn=new ut,Ui=new wn,Oi=new I,us=new I,Qn=new Fe,Tc=new ri,Py=14;function lE(){let n=[],e=Po(5);for(let[i,s,r,a]of[[0,0,0,1],[.55,-.15,.3,.72],[-.5,-.1,-.35,.75],[.1,.45,-.2,.68],[-.3,-.2,.55,.62]]){let o=new Kn(a,1),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=.85+e()*.3;l.setXYZ(c,l.getX(c)*h,l.getY(c)*h,l.getZ(c)*h)}o.translate(i,s,r),n.push(o)}let t=Pr(n);return t.computeVertexNormals(),t}function cE(){let n=P.mos.length;x.mosCanopy=new qt(lE(),gm(new Et({map:ze.leaf,side:zt})),n);let e=Pr([new nt(.08,.13,1,6).translate(0,.5,0),new nt(.04,.07,.8,5).rotateZ(.6).translate(.22,1.1,0),new nt(.04,.07,.8,5).rotateZ(-.6).translate(-.22,1.1,0)]);x.mosTrunk=new qt(e,oe(7162931),n),x.mosBasin=new qt(new vr(1,14),oe(16777215),n),x.mosFruit=new qt(new Kn(.11,1),gm(new Et({color:16777215})),n*Py),x.mosFlower=new qt(new Kn(.07,0),new pn({color:16777215}),n*10),yt(x.mosCanopy,x.scene,Qi>0),yt(x.mosTrunk,x.scene,Qi>1),x.scene.add(x.mosBasin,x.mosFruit,x.mosFlower),x.mosBasin.receiveShadow=!!Qi,Nr(!0)}function Nr(n){let e=Po(11),t=0,i=0;P.mos.forEach((s,r)=>{let a=.8+Math.min(1.6,s.age/365/4)*.75,o=1;n&&(rn.compose(Oi.set(s.x,0,s.z),Ui.setFromEuler(Tc.set(0,r*1.7,0)),us.set(1,o,1)),x.mosTrunk.setMatrixAt(r,rn),rn.compose(Oi.set(s.x,o+a*.75,s.z),Ui.setFromEuler(Tc.set(0,r*2.3,0)),us.set(a,a*.9,a)),x.mosCanopy.setMatrixAt(r,rn),Ui.setFromAxisAngle(Oi.set(1,0,0),-Math.PI/2),rn.compose(Oi.set(s.x,.05,s.z),Ui,us.set(1.4,1.4,1)),x.mosBasin.setMatrixAt(r,rn));let l=s.health/100,c=s.moisture<.25;if(Qn.setRGB(.2+(1-l)*.5+(c?.1:0),.42+l*.18-(c?.06:0),.14+(1-l)*.05),x.mosCanopy.setColorAt(r,Qn),Qn.setRGB(s.moisture>.55?.33:.55,s.moisture>.55?.22:.33,s.moisture>.55?.14:.2).lerp(new Fe(.35,.5,.2),Math.min(1,s.weeds/80)),x.mosBasin.setColorAt(r,Qn),Zi(s)){let h=Math.min(Py,Math.ceil(s.fruits/45)),u=Es(s);for(let d=0;d<h;d++){let f=e()*Math.PI*2,p=e()*1.1-.45,M=.6+Math.min(1,s.fw/220)*1;rn.compose(Oi.set(s.x+Math.cos(f)*a*Math.cos(p)*1.05,o+a*.75+Math.sin(p)*a*.85,s.z+Math.sin(f)*a*Math.cos(p)*1.05),Ui.identity(),us.set(M,M,M)),x.mosFruit.setMatrixAt(t,rn),x.mosFruit.setColorAt(t,Qn.set(u?14271798:7774254)),t++}}else if(s.stage===1)for(let h=0;h<10;h++){let u=e()*6.28,d=e();rn.compose(Oi.set(s.x+Math.cos(u)*a*1.02,o+a*.6+d*a*.7,s.z+Math.sin(u)*a*1.02),Ui.identity(),us.set(1,1,1)),x.mosFlower.setMatrixAt(i++,rn)}}),x.mosFruit.count=t,x.mosFlower.count=i;for(let s of[x.mosCanopy,x.mosBasin,x.mosFruit])s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0);if(x.mosTrunk.instanceMatrix.needsUpdate=!0,x.mosFlower.instanceMatrix.needsUpdate=!0,n)for(let s of[x.mosCanopy,x.mosTrunk,x.mosBasin])s.computeBoundingSphere();x.mosFruit.computeBoundingSphere(),x.mosFlower.computeBoundingSphere()}function mm(n,e,t,i){let r=[],a=[],o=[],l=0,c=0;for(let u=0;u<=10;u++){let d=u/10,f=e-t*d*d,p=i*(.25+.75*Math.sin(Math.min(1,d*1.15)*Math.PI*.95));u&&(l+=Math.cos(f)*n/10,c+=Math.sin(f)*n/10);let M=p*.28;if(r.push(-p/2,c+M,l,0,c,l,p/2,c+M,l),a.push(0,d,.5,d,1,d),u){let m=(u-1)*3,g=u*3;o.push(m,g,m+1,g,g+1,m+1,m+1,g+1,m+2,g+1,g+2,m+2)}}let h=new Dt;return h.setAttribute("position",new tt(r,3)),h.setAttribute("uv",new tt(a,2)),h.setIndex(o),h.computeVertexNormals(),h}function hE(){let n=[],e=Po(9),t=22;for(let i=0;i<t;i++){let s=i/t,r=1.25-s*1.35,a=3.4+(1-Math.abs(s-.45))*1.6,o=mm(a,r,.9+s*.6,1.5);o.rotateY(i*2.39996+e()*.2),o.translate(0,.1+(1-s)*.5,0),n.push(o)}for(let i=0;i<3;i++){let s=mm(1.6,1.45,.1,.4);s.rotateY(i*2.1),s.translate(0,.5,0),n.push(s)}return Pr(n)}x.focus={value:new I};function gm(n){return n.onBeforeCompile=e=>{e.uniforms.uFocus=x.focus,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},n}function uE(){let n=P.palms.length,e=new nt(.42,.55,1,9);e.translate(0,.5,0);let t=oe(16777215,{map:ze.trunk.clone()});t.map.repeat.set(2,1),t.map.needsUpdate=!0,x.palmTrunk=new qt(e,t,n),x.palmCrown=new qt(hE(),gm(new Et({map:ze.frond,alphaTest:.35,side:zt})),n);let i=new Ws(.38,1),s=i.attributes.position;for(let r=0;r<s.count;r++)s.setY(r,s.getY(r)*1.25);x.palmBunch=new qt(i,oe(16777215),n*4),x.palmBasin=new qt(new vr(2,14),oe(16777215),n),x.palmStack=new qt(new Ut(6,.25,1.2),oe(8022586),n),yt(x.palmTrunk,x.scene,Qi>0),yt(x.palmCrown,x.scene,Qi>1,!1),yt(x.palmBunch,x.scene,!1),x.scene.add(x.palmBasin,x.palmStack),x.palmBasin.receiveShadow=!!Qi,Fr(!0)}function Fr(n){let e=0;P.palms.forEach((t,i)=>{let s=t.age/365,r=.5+Math.max(0,s-2)*.45,a=.75+Math.min(1.3,s/5.5),o=i*2654435761%360*Math.PI/180;n&&(rn.compose(Oi.set(t.x,0,t.z),Ui.setFromEuler(Tc.set(0,o,0)),us.set(1,r,1)),x.palmTrunk.setMatrixAt(i,rn),rn.compose(Oi.set(t.x,r,t.z),Ui.setFromEuler(Tc.set((i%7-3)*.015,o,(i%5-2)*.015)),us.set(a,a,a)),x.palmCrown.setMatrixAt(i,rn),Ui.setFromAxisAngle(Oi.set(1,0,0),-Math.PI/2),rn.compose(Oi.set(t.x,.05,t.z),Ui,us.set(1,1,1)),x.palmBasin.setMatrixAt(i,rn),rn.compose(Oi.set(t.x+4.5,.12,t.z+3.9),Ui.identity(),us.set(.8,1,1)),x.palmStack.setMatrixAt(i,rn));let l=t.health/100;Qn.setRGB(.32+(1-l)*.5,.52+l*.2,.24),x.palmCrown.setColorAt(i,Qn),Qn.setRGB(t.moisture>.55?.22:.38,t.moisture>.55?.18:.31,.14).lerp(new Fe(.35,.5,.2),Math.min(1,t.weeds/80)),x.palmBasin.setColorAt(i,Qn),[...t.ripe.map(h=>h>7?2:1),...t.bunches.filter(h=>h>70).map(()=>0)].slice(0,4).forEach((h,u)=>{let d=o+u*1.6;rn.compose(Oi.set(t.x+Math.cos(d)*.6,r+.15,t.z+Math.sin(d)*.6),Ui.identity(),us.set(1,1,1)),x.palmBunch.setMatrixAt(e,rn),x.palmBunch.setColorAt(e,Qn.set(h===1?14698778:h===2?9054736:2825506)),e++})}),x.palmBunch.count=e;for(let t of[x.palmCrown,x.palmBasin,x.palmBunch])t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0);if(x.palmTrunk.instanceMatrix.needsUpdate=!0,x.palmStack.instanceMatrix.needsUpdate=!0,n)for(let t of[x.palmCrown,x.palmTrunk,x.palmBasin,x.palmStack])t.computeBoundingSphere();x.palmBunch.computeBoundingSphere()}var Ly=9;function dE(){x.plotTiles=[],x.plotCrops=[],x.plotFlood=[],x.plotCropKey=[];let n=Yt/8,e=(()=>{let t=new wi(1.6,1);t.translate(0,.5,0);let i=t.clone().rotateY(Math.PI/2),s=t.clone().rotateY(Math.PI/4);return Pr([t,i,s])})();P.plots.forEach((t,i)=>{let s=new qt(new wi(n*.99,n*.99).rotateX(-Math.PI/2),oe(16777215,{map:ze.furrow}),64);s.receiveShadow=!!Qi;for(let o=0;o<64;o++){let l=o%8,c=Math.floor(o/8);rn.makeTranslation(t.x+(l+.5)*n,.05,t.z+(c+.5)*n),s.setMatrixAt(o,rn)}let r=new qt(e,new Et({map:ze.paddy,alphaTest:.4,side:zt}),64*Ly);x.scene.add(s,r),s.computeBoundingSphere(),x.plotTiles.push(s),x.plotCrops.push(r),x.plotCropKey.push("");let a=Ei(Yt,Yt,oe(6000565,{transparent:!0,opacity:.45}),t.x+Yt/2,t.z+Yt/2,.14);if(a.visible=!1,a.receiveShadow=!1,x.plotFlood.push(a),X(Yt+2,.4,1,9271893,t.x+Yt/2,.2,t.z-1),X(1,.4,Yt+2,9271893,t.x-1,.2,t.z+Yt/2),Nd(t.id,t.owner==="nbr"?"\u0C2A\u0C4A\u0C30\u0C41\u0C17\u0C41 \u0C2A\u0C4A\u0C32\u0C02":"\u0C15\u0C4C\u0C32\u0C41 \u0C2A\u0C4A\u0C32\u0C02",t.x+4,t.z-2.5,0,2.6,t.owner==="nbr"?"#6d4c41":"#2e7d32"),t.owner!=="nbr"){let o=t.x+Yt/2,l=t.z+1.5;X(1.4,1,.3,5533306,o,.5,l-2.8),x.anchors[`gate_${i}`]={x:o,z:l,name:`Canal gate ${t.id}`}}}),x.tileHL=new ie(new lo(n*.62,n*.7,4,1).rotateX(-Math.PI/2).rotateY(Math.PI/4),new pn({color:16769126,transparent:!0,opacity:.8,depthWrite:!1})),x.tileHL.visible=!1,x.scene.add(x.tileHL),ds()}function ds(){let n=Yt/8,e=Po(3);P.plots.forEach((t,i)=>{let s=x.plotTiles[i],r=x.plotCrops[i],a=0,o=Math.min(1,t.moisture),l=ga[t.crop],c=t.crop||"";x.plotCropKey[i]!==c&&l&&(r.material.map=ze[t.crop]||ze.paddy,r.material.needsUpdate=!0,x.plotCropKey[i]=c);for(let h=0;h<64;h++){let u=t.soil[h],d=t.sown[h],f=t.cut[h];if(f?Qn.setRGB(.72,.62,.38):u>=2?Qn.setRGB(.5-o*.16,.37-o*.11,.26-o*.06):u===1?Qn.setRGB(.58-o*.16,.45-o*.11,.32-o*.06):Qn.setRGB(.64-o*.12,.54-o*.1,.38-o*.05).lerp(new Fe(.5,.58,.3),Math.min(1,t.weeds/110)).multiplyScalar(.94+h*7919%13/100),d&&!f&&Qn.multiplyScalar(.85),Qn.convertSRGBToLinear(),s.setColorAt(h,Qn),d&&!f&&l&&(t.stage==="Growing"||t.stage==="Ready")){let p=h%8,M=Math.floor(h/8),m=t.crop==="maize"?2.4:t.crop==="cotton"?1.4:t.crop==="paddy"?1:.6,g=.08+t.growth*m,y=new Fe(1,1,1);t.stage==="Ready"&&(t.crop==="paddy"||t.crop==="maize")?y.setRGB(1.25,1.05,.55):t.growth>.8&&t.crop==="paddy"&&y.setRGB(1.15,1.08,.7),y.lerp(new Fe(.9,.8,.5),(1-t.health/100)*.6);for(let b=0;b<Ly;b++){let _=(b%3+.5)/3,E=(Math.floor(b/3)+.5)/3,A=(e()-.5)*.25;rn.compose(Oi.set(t.x+(p+_+A*.3)*n,.05,t.z+(M+E)*n),Ui.setFromEuler(Tc.set(0,e()*3,0)),us.set(n/3*1.05,g,n/3*1.05)),r.setMatrixAt(a,rn),r.setColorAt(a++,y)}}}r.count=a,s.instanceColor.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),x.plotFlood[i].visible=t.moisture>1||t.gate&&As()&&t.owner!=="nbr"})}function kd(n,e){if(!n){x.tileHL.visible=!1;return}let t=Yt/8;x.tileHL.visible=!0,x.tileHL.position.set(n.x+(e%8+.5)*t,.2,n.z+(Math.floor(e/8)+.5)*t)}var Lo=[12986408,1402304,3046706,15690752,4342338];function Pd(n){let e=new qe,t=oe(4545124),i=oe(15690752),s=oe(1402304);if(n==="cultivator"){X(2.2,.15,.4,t,0,.6,0,e);for(let r=0;r<9;r++){let a=X(.06,.6,.12,2503224,-1+r*.25,.3,r%2?.2:-.1,e);a.rotation.x=-.4}}else if(n==="rotavator")X(2.2,.6,.8,i,0,.5,0,e),X(.4,.5,.4,t,0,.95,.2,e);else if(n==="seeddrill"){X(2.4,.7,.7,s,0,1,0,e);for(let r=0;r<9;r++)X(.05,.7,.05,2503224,-1.1+r*.27,.35,.1,e);jt(.3,.3,2.4,3622735,0,.3,-.35,10,e).rotation.z=Math.PI/2}else if(n==="sprayer"){jt(.6,.6,1.2,16635957,0,1.1,0,14,e),X(6,.08,.08,t,0,1,-.6,e);for(let r=0;r<12;r++)X(.04,.2,.04,2503224,-2.8+r*.5,.88,-.6,e)}else if(n==="harvester"){X(2.8,.8,1.2,3046706,0,.6,0,e);let r=jt(.35,.35,2.6,16635957,0,1,-.4,8,e);r.rotation.z=Math.PI/2,e.userData.reel=r,X(.4,1.6,.4,3046706,.9,1.6,.4,e)}else if(n==="trailer"){X(2,.8,3.2,s,0,1,0,e),X(.1,.1,1.5,2236962,0,.65,2.1,e);let r=jt(.45,.45,2.3,2236962,0,.45,.2,12,e);r.rotation.z=Math.PI/2;let a=new ie(new Ws(.9,0),oe(11878430));a.scale.set(1,.5,1.4),a.position.y=1.45,a.visible=!1,e.add(a),e.userData.cargo=a}return e}function fE(){let n=new qe;x.tractorMat=new Et({color:Lo[0]});let e=x.tractorMat,t=oe(2236962);X(1.3,.95,2.4,e,0,1.15,.5,n),X(1.36,.25,.3,10395294,0,1,1.72,n),X(1.5,.25,1.2,e,0,1.6,-.9,n);for(let h of[-1,1]){let u=X(.55,.1,1.4,e,h*.95,1.65,-.95,n);u.rotation.z=h*.2}X(.9,.9,.12,oe(10076896,{transparent:!0,opacity:.45}),0,2.25,-.3,n),X(1.6,.1,1.6,e,0,2.8,-.9,n);for(let h of[-.7,.7])for(let u of[-.2,-1.6])X(.07,1.2,.07,t,h,2.2,u,n);X(.6,.55,.6,oe(4073251),0,1.95,-1.15,n),jt(.04,.05,1.3,3355443,.45,2.1,1.2,6,n),n.userData.steer=[];let i=(h,u,d,f)=>{let p=f>0,M=p?new qe:n;p&&(M.position.set(d,h,f),n.add(M),n.userData.steer.push(M));let m=new ie(new nt(h,h,u,16),oe(16777215,{map:ze.tyre}));m.rotation.z=Math.PI/2,p||m.position.set(d,h,f),yt(m,M);let g=new ie(new nt(h*.5,h*.5,u+.02,10),oe(16635957));return g.rotation.z=Math.PI/2,g.position.copy(m.position),yt(g,M),m};n.userData.wheels=[i(.85,.5,-.95,-1),i(.85,.5,.95,-1),i(.45,.3,-.72,1.4),i(.45,.3,.72,1.4)];let s=Ji({shirt:16119285});s.position.set(0,1.1,-1.1),s.visible=!1,n.add(s),n.userData.driver=s,n.userData.impl={};for(let h of["cultivator","rotavator","seeddrill","sprayer","trailer"]){let u=Pd(h);u.position.set(0,0,h==="trailer"?-4.2:-2.5),u.visible=!1,n.add(u),n.userData.impl[h]=u}let r=Pd("harvester");r.position.set(0,0,2.6),r.visible=!1,n.add(r),n.userData.impl.harvester=r,x.tractor=n,x.scene.add(n),x.parked={};let a=30;for(let h of["cultivator","rotavator","seeddrill","sprayer","harvester"]){let u=Pd(h);u.position.set(a,0,-1),u.rotation.y=Math.PI/2,u.visible=!1,x.scene.add(u),x.parked[h]=u,a+=3.2}let o=Pd("trailer");o.position.set(24,0,6),o.rotation.y=Math.PI/2,x.scene.add(o),x.parked.trailer=o;let l=60,c=new Dt;c.setAttribute("position",new Pn(new Float32Array(l*3),3)),x.dust=new sa(c,new yr({color:10914404,size:.5,transparent:!0,opacity:.55,depthWrite:!1})),x.dust.userData={life:new Float32Array(l),i:0},x.scene.add(x.dust)}function Dy(n,e){let t=x.dust,i=t.geometry.attributes.position.array,s=t.userData,r=s.i++%s.life.length;i[r*3]=n+(Math.random()-.5)*2,i[r*3+1]=.3,i[r*3+2]=e+(Math.random()-.5)*2,s.life[r]=1}function pE(n){let e=x.dust,t=e.geometry.attributes.position.array,i=e.userData;for(let s=0;s<i.life.length;s++){if(i.life[s]<=0){t[s*3+1]=-50;continue}i.life[s]-=n*.7,t[s*3+1]+=n*1.2}e.geometry.attributes.position.needsUpdate=!0}function mE(){x.player=Ji({}),x.scene.add(x.player),x.ring=new ie(new lo(1.1,1.35,24).rotateX(-Math.PI/2),new pn({color:16769126,transparent:!0,opacity:.85})),x.ring.visible=!1,x.scene.add(x.ring)}function gE(){let e=new Dt,t=new Float32Array(2500*3);for(let i=0;i<2500;i++)t[i*3]=(Math.random()-.5)*80,t[i*3+1]=Math.random()*40,t[i*3+2]=(Math.random()-.5)*80;e.setAttribute("position",new Pn(t,3)),x.rain=new sa(e,new yr({color:11191517,size:.12,transparent:!0,opacity:.7})),x.rain.visible=!1,x.scene.add(x.rain)}var tr=n=>new Fe(n),nr={dayTop:tr(4162508),dayHor:tr(13623530),duskTop:tr(3689082),duskHor:tr(15900774),nightTop:tr(396056),nightHor:tr(1713728),rainTop:tr(6122102),rainHor:tr(10134700),ridge:tr(5200453)};function xm(n,e,t,i){let{doy:s}=li(Ie()),r=Gp(s),a=qn(),o=Math.min(1,Math.max(0,(a-r.rise+.5)/1.2))*Math.min(1,Math.max(0,(r.set+.5-a)/1.2)),l=(a-r.rise)/(r.set-r.rise)*Math.PI,c=Math.cos(l),h=Math.sin(l);x.sun.position.set(e.x+c*120,Math.max(10,h*160),e.z-50),x.sun.target.position.set(e.x,0,e.z);let u=P.weather.cloud,d=Math.max(0,1-Math.abs(a-r.set)/1,1-Math.abs(a-r.rise)/1);x.sun.intensity=(.3+1.9*o)*(1-u*.5),x.sun.color.setRGB(1,.92-d*.25,.82-d*.4),x.hemi.intensity=.5+.8*o;let f=nr.nightTop.clone().lerp(nr.dayTop,o).lerp(nr.duskTop,d*.6*o).lerp(nr.rainTop,u*.7*o),p=nr.nightHor.clone().lerp(nr.dayHor,o).lerp(nr.duskHor,d*.8*Math.max(o,.3)).lerp(nr.rainHor,u*.6*o);x.skyMat.uniforms.top.value.copy(f),x.skyMat.uniforms.hor.value.copy(p),x.skyMat.uniforms.sunDir.value.set(c,h,-.3),x.skyMat.uniforms.glow.value=1-u*.7,x.scene.fog.color.copy(p),x.ridge&&(x.ridgeMat.color.copy(p).lerp(f,.25).multiplyScalar(.82+.1*o),x.ridge2Mat.color.copy(p).lerp(nr.ridge,.35*(.3+.7*o)).multiplyScalar(.78+.12*o),x.ridge.position.set((i||e).x,0,(i||e).z),x.ridge2.position.copy(x.ridge.position));let M=i||e;x.sky.position.set(M.x,0,M.z),x.stars.position.copy(x.sky.position),x.stars.material.opacity=Math.max(0,1-o*3)*(1-u);let m=performance.now()/1e3;for(let g of x.clouds)g.position.x+=n*(3+P.weather.wind*.3),g.position.x>750&&(g.position.x=-650),g.material.opacity=(.35+u*.6)*(.25+o*.75),g.material.color.setScalar(.5+o*.5-u*.2);if(x.birds.visible=o>.5&&!t,x.birds.visible&&(x.birds.position.set(e.x+Math.cos(m*.05)*120,35+Math.sin(m*.3)*4,e.z+Math.sin(m*.05)*120),x.birds.rotation.y=-m*.05,x.birds.children.forEach((g,y)=>g.scale.y=.6+Math.sin(m*8+y)*.5)),x.rain.visible=t,t){x.rain.position.set(e.x,0,e.z);let g=x.rain.geometry.attributes.position.array;for(let y=1;y<g.length;y+=3)g[y]-=n*28,g[y]<0&&(g[y]+=40);x.rain.geometry.attributes.position.needsUpdate=!0}for(let g of["palm","mos"]){let y=Ir(g),b=P.pumps[g];x.pumpLamps[g].material.color.set(b.broken?16724016:y?3211104:5583667);let _=x.cisterns[g];_.position.y=y?.75+Math.sin(m*3)*.03:Math.max(.1,_.position.y-n*.05),x.streams[g].visible=y,y&&(x.streams[g].scale.x=1+Math.sin(m*20)*.1)}return x.valveWheels&&(x.valveWheels.valve_palm0.material.color.set(P.pumps.palm.valves[0]?3046706:13840175),x.valveWheels.valve_palm1.material.color.set(P.pumps.palm.valves[1]?3046706:13840175),x.valveWheels.valve_mos.material.color.set(P.pumps.mos.valves[0]?3046706:13840175)),x.canalWater.material.opacity=As()?.92:.3,As()&&(x.canalTex.offset.x-=n*.15),x.flag&&(x.flag.rotation.y=Math.sin(m*2)*.3),pE(n),tE(n,m,o),eE(n,m),x.tractor.userData.impl.harvester.visible&&(x.tractor.userData.impl.harvester.userData.reel.rotation.x+=n*4),x.sun.castShadow&&x.sun.shadow.camera.updateProjectionMatrix(),o}var _m=260,Bi=new xn,ky=new Fe,Ny=new ut,No=new I,ym=new wn,vm=new I,Fy=new ri,es=null,bm=[],Ud=0,Od=[],Bd=[],Ur=null,Or=null,wa={a:0};function zd(n){wa.a=Math.min(.5,wa.a+n)}function Uy(){es=new qt(new Kn(1,0),new Et({color:16777215}),_m),es.frustumCulled=!1,es.castShadow=!1,Bi.scale.setScalar(0),Bi.updateMatrix();for(let s=0;s<_m;s++)bm.push({life:0}),es.setMatrixAt(s,Bi.matrix),es.setColorAt(s,ky.set(16777215));x.scene.add(es);let n=new Dt;n.setAttribute("position",new tt([0,0,.42,-.34,0,-.2,0,0,-.02,.34,0,-.2],3)),n.setIndex([0,2,1,0,3,2]),n.computeVertexNormals(),Ur=new qt(n,new pn({color:16766282,side:zt,transparent:!0,opacity:.9,depthWrite:!1}),7),Ur.frustumCulled=!1,x.scene.add(Ur),Or=new qe;let e=new pn({color:16763176}),t=new ie(new Ln(.34,.7,4),e);t.rotation.x=Math.PI;let i=new ie(new Cl(.2),e);i.position.y=.62,Or.add(t,i),x.scene.add(Or),Or.visible=Ur.visible=!1}function kr(n){let e=bm[Ud];e.i=Ud,Ud=(Ud+1)%_m,Object.assign(e,{g:9.8,drag:.4,spin:Math.random()*6,flat:1,bounce:.25},n),e.max=e.life,es.setColorAt(e.i,ky.set(e.c)),es.instanceColor.needsUpdate=!0}var We=(n,e)=>n+Math.random()*(e-n),Do=n=>n[Math.floor(Math.random()*n.length)];function bi(n,e,t,i,s=14,r=0){if(es)for(let a=0;a<s;a++){let o=Math.random()*6.283,l=Math.random();n==="dirt"?kr({x:e,y:t,z:i,vx:Math.cos(o)*We(.4,1.8),vy:We(1.6,3.6),vz:Math.sin(o)*We(.4,1.8),life:We(.45,.8),s:We(.025,.075),c:Do([7031339,9069112,5519391])}):n==="leaf"?kr({x:e+Math.cos(o)*l*1.2,y:t+We(-.3,.6),z:i+Math.sin(o)*l*1.2,vx:We(-.7,.7),vy:We(-.2,1.1),vz:We(-.7,.7),g:1.5,drag:1.6,life:We(1,1.9),s:We(.05,.09),flat:.18,sway:1,bounce:0,c:Do([6134581,8172354,4160810])}):n==="water"?kr({x:e,y:t,z:i,vx:Math.sin(r)*We(.6,1.5)+We(-.25,.25),vy:We(.1,.9),vz:Math.cos(r)*We(.6,1.5)+We(-.25,.25),life:We(.4,.7),s:We(.02,.045),bounce:.35,c:Do([8376575,12117759,5223400])}):n==="mist"?kr({x:e,y:t,z:i,vx:Math.sin(r)*We(1.2,2.6)+We(-.5,.5),vy:We(-.1,.8),vz:Math.cos(r)*We(1.2,2.6)+We(-.5,.5),g:.6,drag:2.2,life:We(.5,.9),s:We(.02,.05),bounce:0,c:15267583}):n==="seed"?kr({x:e,y:t,z:i,vx:Math.sin(r)*We(1.2,3.2)+We(-.6,.6),vy:We(.8,1.9),vz:Math.cos(r)*We(1.2,3.2)+We(-.6,.6),life:We(.6,.9),s:We(.018,.03),c:Do([15981994,16777215,14268530])}):n==="straw"?kr({x:e,y:t,z:i,vx:We(-1.4,1.4),vy:We(1,2.6),vz:We(-1.4,1.4),g:5,drag:1,life:We(.6,1),s:We(.04,.1),flat:.15,c:Do([14927205,13215296,10205258])}):n==="confetti"?kr({x:e,y:t,z:i,vx:Math.cos(o)*We(.8,3.4),vy:We(3.5,6.8),vz:Math.sin(o)*We(.8,3.4),g:5.5,drag:1.1,life:We(1.4,2.4),s:We(.04,.075),flat:.2,sway:1.4,bounce:0,c:Do([16732754,16766784,6942894,4244735,14696699,16748800])}):n==="dust"&&kr({x:e,y:t,z:i,vx:Math.cos(o)*We(.2,.7),vy:We(.2,.7),vz:Math.sin(o)*We(.2,.7),g:-.1,drag:2.5,life:We(.3,.55),s:We(.03,.08),c:13217414})}}var Oy={fruit:[new Kn(.1,1),15124530],bunch:[new Kn(.3,1),14242332],loose:[new Kn(.05,0),14705694]},Gd={};function By(n,e,t,i=.55,s=.9,r){let[a,o]=Oy[n],l=new ie(a,Gd[n]||(Gd[n]=new Et({color:o})));l.castShadow=!0,l.position.copy(e),x.scene.add(l),Od.push({mesh:l,from:e.clone(),to:t.clone(),t:0,secs:i,height:s,done:r,mode:"arc"})}function Mm(n,e,t){let[i,s]=Oy[n],r=new ie(i,Gd[n]||(Gd[n]=new Et({color:s})));r.castShadow=!0,r.position.copy(e),x.scene.add(r),Od.push({mesh:r,vy:0,vx:We(-.6,.6),vz:We(-.6,.6),t:0,secs:2.2,mode:"fall",r:n==="bunch"?.26:.05,done:t,hits:0})}function wm(n,e,t=.12){let i=n==="mos"?x.mosCanopy:x.palmCrown;if(!i||e<0)return;let s=Bd.find(r=>r.mesh===i&&r.idx===e);s||(s={mesh:i,idx:e,base:new ut},i.getMatrixAt(e,s.base),Bd.push(s)),s.t=0,s.amt=t*(n==="mos"?1:.45),s.a=Math.random()*6.283}function Sm(n,e){if(!es)return;let t=!1;for(let i of bm){if(i.life<=0)continue;t=!0,i.life-=n;let s=Math.exp(-i.drag*n);i.vx*=s,i.vz*=s,i.sway?(i.vy=Math.max(i.vy-i.g*n,-1.1),i.x+=Math.sin(e*6+i.spin)*i.sway*n*.5):i.vy-=i.g*n,i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n,i.y<.05&&i.vy<0&&(i.y=.05,i.vy*=-i.bounce,i.vx*=.5,i.vz*=.5);let r=i.life<=0?0:i.s*Math.min(1,i.life/i.max*2.5);Bi.position.set(i.x,i.y,i.z),Bi.rotation.set(i.spin+e*4,i.spin*2+e*3,i.spin),Bi.scale.set(r,r*i.flat,r),Bi.updateMatrix(),es.setMatrixAt(i.i,Bi.matrix)}t&&(es.instanceMatrix.needsUpdate=!0),Od=Od.filter(i=>{i.t+=n;let s=i.mesh;if(s.rotation.x+=n*5,s.rotation.z+=n*3,i.mode==="arc"){let a=Math.min(1,i.t/i.secs);return s.position.lerpVectors(i.from,i.to,a),s.position.y+=Math.sin(a*Math.PI)*i.height,a>.8&&s.scale.setScalar(1-(a-.8)*3),a>=1?(x.scene.remove(s),i.done&&i.done(),!1):!0}i.vy-=12*n,s.position.x+=i.vx*n,s.position.z+=i.vz*n,s.position.y+=i.vy*n,s.position.y<i.r&&i.vy<0&&(s.position.y=i.r,i.hits++||(bi("dirt",s.position.x,.1,s.position.z,i.r>.1?12:3),i.done&&i.done(s.position)),i.vy*=-.38,i.vx*=.6,i.vz*=.6);let r=i.secs-i.t;return r<.25&&s.scale.setScalar(Math.max(0,r*4)),r<=0?(x.scene.remove(s),!1):!0}),Bd=Bd.filter(i=>{i.t+=n;let s=Math.exp(-i.t*3.2),r=Math.sin(i.t*17)*i.amt*s,a=i.t>1.6;return i.base.decompose(No,ym,vm),a||(Fy.set(Math.cos(i.a)*r,0,Math.sin(i.a)*r),ym.premultiply(new wn().setFromEuler(Fy)),vm.y*=1+Math.sin(i.t*21)*.35*i.amt*s),Ny.compose(No,ym,vm),i.mesh.setMatrixAt(i.idx,a?i.base:Ny),i.mesh.instanceMatrix.needsUpdate=!0,!a}),wa.a*=Math.exp(-n*7)}function Tm(n,e,t){if(!Ur)return;let i=!!e;if(Ur.visible=Or.visible=i,!i)return;let s=e.x-n.x,r=e.z-n.z,a=Math.hypot(s,r),o=Math.atan2(s,r);Or.position.set(e.x,(e.y||2.6)+Math.sin(t*3.4)*.22,e.z),Or.rotation.y=t*1.8;let l=Math.max(1,Math.min(9,a/28));Or.scale.setScalar(l);for(let c=0;c<7;c++){let h=1.3+(c+t*1.4%1)*.95,u=h>a-1.2?0:Math.sin(Math.min(1,(h-1.3)/6.6)*Math.PI);Bi.position.set(n.x+s/(a||1)*h,(e.base||0)+.14,n.z+r/(a||1)*h),Bi.rotation.set(0,o,0),Bi.scale.setScalar(Math.max(.001,u*.95)),Bi.updateMatrix(),Ur.setMatrixAt(c,Bi.matrix)}Ur.instanceMatrix.needsUpdate=!0}function Em(n,e,t){return No.set(n,e,t).project(x.camera),{x:(No.x*.5+.5)*innerWidth,y:(-No.y*.5+.5)*innerHeight,ok:No.z<1}}function Am(n,e,t,i=0){let s=document.querySelector(t);if(!s||!e)return;let r=s.getBoundingClientRect(),a=document.createElement("div");a.className="fly",a.textContent=n,document.body.appendChild(a);let o=r.left+r.width/2,l=r.top+r.height/2,c=(e.x+o)/2+We(-60,60),h=Math.min(e.y,l)-We(20,90),u=a.animate([{transform:`translate(${e.x}px,${e.y}px) scale(.4)`,opacity:0},{transform:`translate(${e.x}px,${e.y-24}px) scale(1.35)`,opacity:1,offset:.2},{transform:`translate(${c}px,${h}px) scale(1.1)`,opacity:1,offset:.6},{transform:`translate(${o}px,${l}px) scale(.5)`,opacity:.8}],{duration:850,delay:i,easing:"cubic-bezier(.4,0,.3,1)",fill:"backwards"});u.onfinish=()=>{a.remove(),Rm(s)}}function Rm(n){n&&n.animate([{transform:"scale(1)"},{transform:"scale(1.18)"},{transform:"scale(.96)"},{transform:"scale(1)"}],{duration:320})}function Cm(n,e=5,t="\u2764\uFE0F"){for(let i=0;i<e;i++){let s=document.createElement("div");s.className="fly",s.textContent=t,document.body.appendChild(s);let r=n.x+We(-34,34);s.animate([{transform:`translate(${r}px,${n.y}px) scale(.3)`,opacity:0},{transform:`translate(${r+We(-14,14)}px,${n.y-40}px) scale(1.2)`,opacity:1,offset:.3},{transform:`translate(${r+We(-26,26)}px,${n.y-120}px) scale(.9)`,opacity:0}],{duration:1300,delay:i*130,fill:"backwards"}).onfinish=()=>s.remove()}}function Im(n,e,t,i,s=700){let r=performance.now(),a=o=>{if(!n.isConnected)return;let l=Math.min(1,(o-r)/s),c=1-(1-l)**3;n.textContent=i(e+(t-e)*c),l<1&&requestAnimationFrame(a)};requestAnimationFrame(a)}var km={};$c(km,{GAME_OF:()=>Pm,active:()=>_E,key:()=>Fm,press:()=>Fo,release:()=>Dm,start:()=>Lm,stop:()=>Sa,update:()=>Nm});var $d=n=>document.querySelector(n),Pm={pick:"pick",pole:"swing",hoe:"swing",sickle:"swing",feed:"swing",can:"hold",sprayer:"hold",bag:"rhythm",seedbag:"rhythm",milk:"rhythm",turn:"rhythm"},yE={pick:"Tap the ripe yellow fruit. Leave the green ones!",swing:"Tap when the marker is in the green",hold:"Hold to pour \u2013 let go in the green band",rhythm:"Tap left, right, left, right!"},vE={pick:"Tap the yellow fruit!",swing:"Tap on GREEN!",hold:"Hold\u2026 and let go on GREEN!",rhythm:"Left! Right! Left! Right!"},K=null,_E=()=>K;function Lm(n,e,t,i,s){K={kind:n,cb:s,t:0,easy:i,score:0,max:0,done:!1,stroke:-1,held:!1,fill:0,side:0,n:0,combo:0};let r=$d("#mini");r.classList.remove("hidden"),r.className=`mg-${n}`;let a=`<div class="mg-head"><span class="mg-ic">${t}</span><div><b>${e}</b><small>${(i?vE:yE)[n]}</small></div><button class="mg-x" data-mg="x" aria-label="Stop">\u2715</button></div>`;if(n==="pick"){K.total=i?6:9,K.green=i?2:4,K.max=K.total;let o=[],l=Array.from({length:K.total+K.green},(c,h)=>h>=K.total).sort(()=>Math.random()-.5);for(let c=0;c<l.length;c++){let h,u,d=0;do{let f=Math.random()*6.283,p=Math.sqrt(Math.random());h=50+Math.cos(f)*p*41,u=50+Math.sin(f)*p*36}while(d++<60&&o.some(f=>Math.hypot((f[0]-h)*1.7,f[1]-u)<22));o.push([h,u])}r.innerHTML=a+`<div class="mg-tree">${l.map((c,h)=>`<button class="mg-fruit ${c?"green":""}" data-mg="f${h}" style="left:${o[h][0]}%;top:${o[h][1]}%;animation-delay:${h*.035}s"><i></i></button>`).join("")}</div>`}else n==="swing"?(K.need=3,K.max=3,K.w=i?.36:.22,K.c=.5,K.speed=i?.62:.95,r.innerHTML=a+`<div class="mg-track"><i class="zone" style="left:${(K.c-K.w/2)*100}%;width:${K.w*100}%"></i><i class="mark"></i></div><div class="mg-pips">${"<i></i>".repeat(3)}</div><button class="mg-big" data-mg="tap">${t}<small>TAP</small></button>`):n==="hold"?(K.max=1,K.lo=i?.6:.72,K.hi=i?.97:.92,r.innerHTML=a+`<div class="mg-tank"><i class="water"></i><i class="band" style="bottom:${K.lo*100}%;height:${(K.hi-K.lo)*100}%"></i></div><button class="mg-big" data-mg="hold">${t}<small>HOLD</small></button>`):(K.need=i?8:12,K.max=K.need,r.innerHTML=a+`<div class="mg-lr"><button class="mg-side next" data-mg="L">\u{1F448}</button><div class="mg-ring"><b>0</b><small>/ ${K.need}</small></div><button class="mg-side" data-mg="R">\u{1F449}</button></div>`)}function Hd(n,e,t){let i=document.createElement("div");i.className=`mg-say ${e}`,i.textContent=n,(t||$d("#mini")).appendChild(i),setTimeout(()=>i.remove(),700)}var Gy=["Super!","Bagundi!","Shabash!","Perfect!"];function Vd(n){if(K.done)return;K.done=!0;let e=n>.84?3:n>.5?2:1,t=K.cb,i=K,s=$d("#mini"),r=document.createElement("div");r.className="mg-stars",r.innerHTML=[1,2,3].map(a=>`<i class="${a<=e?"on":""}" style="animation-delay:${a*.12}s">\u2605</i>`).join(""),s.appendChild(r),setTimeout(()=>{K===i&&Sa(),t.onDone(e)},650)}function Sa(){K=null;let n=$d("#mini");n.classList.add("hidden"),n.innerHTML=""}function Fo(n,e){if(!(!K||K.done)){if(n==="x"){let t=K.cb;Sa(),t.onCancel();return}if(K.kind==="pick"&&n[0]==="f"){if(e.classList.contains("got"))return;if(e.classList.contains("green")){e.classList.remove("no"),e.offsetWidth,e.classList.add("no"),K.score-=.5,Hd(K.easy?"Not ripe yet!":"Unripe","miss"),K.cb.onStroke(0,e);return}e.classList.add("got"),K.n++,K.score++,K.cb.onStroke(2,e),K.n>=K.total&&Vd(K.score/K.max)}else if(K.kind==="swing"){if(K.stroke>=0)return;let t=Math.abs(K.pos-K.c),i=t<=K.w/2,s=t<=K.w/5;K.score+=s?1:i?.8:.3,K.stroke=0,K.q=s?2:i?1:0;let r=document.querySelectorAll(".mg-pips i")[K.n++];r&&(r.className=["ok","good","perf"][K.q]),Hd(s?Gy[Math.floor(Math.random()*4)]:i?"Good!":K.easy?"Nice try!":"Glancing cut",s?"perf":i?"good":"miss")}else if(K.kind==="hold")K.held=!0;else if(n==="L"||n==="R"){n==="L"==(K.side===0)?(K.score++,K.n++,K.side^=1,K.cb.onStroke(1,e)):(K.score-=.35,Hd("Other hand!","miss"));let i=document.querySelector(".mg-ring");i&&(i.querySelector("b").textContent=K.n,i.style.setProperty("--p",K.n/K.need),i.animate([{transform:"scale(1)"},{transform:"scale(1.12)"},{transform:"scale(1)"}],160)),document.querySelectorAll(".mg-side").forEach((s,r)=>s.classList.toggle("next",r===K.side)),K.n>=K.need&&Vd(K.score/K.max)}}}function Dm(){if(!K||K.done||K.kind!=="hold"||!K.held||(K.held=!1,K.fill<.12))return;let n=K.fill;Vd(n>=K.lo&&n<=K.hi?1:n>K.lo-.2?.7:.4),Hd(n>=K.lo&&n<=K.hi?Gy[Math.floor(Math.random()*4)]:n<K.lo?"A little short":"A bit too much",n>=K.lo&&n<=K.hi?"perf":"miss")}function Nm(n){if(!K)return null;if(K.t+=n,K.kind==="swing"){if(K.stroke>=0){let t=K.stroke;return K.stroke+=n*1.7,t<.2&&K.stroke>=.2&&K.cb.onStroke(K.q),K.stroke>=.62&&(K.stroke=-1,K.t=0,K.n>=K.need&&Vd(K.score/K.max)),Math.min(.999,.42+Math.max(0,K.stroke))}if(K.done)return .9;K.pos=.5-.5*Math.cos(K.t*K.speed*Math.PI*1.35+.4);let e=document.querySelector(".mark");return e&&(e.style.left=K.pos*100+"%"),Math.min(.42,.05+K.t*.8)}if(K.kind==="hold"){if(K.held&&!K.done){K.fill=Math.min(1,K.fill+n*(K.easy?.4:.55));let e=document.querySelector(".water");e&&(e.style.height=K.fill*100+"%"),K.cb.onPour&&K.cb.onPour(),K.fill>=1&&Dm()}return K.held?.5:K.done?.95:.06}return null}document.addEventListener("pointerdown",n=>{let e=n.target.closest("[data-mg]");e&&(n.preventDefault(),n.stopPropagation(),Fo(e.dataset.mg,e))},!0);for(let n of["pointerup","pointercancel","blur"])window.addEventListener(n,Dm);function Fm(n){if(!K)return!1;if(K.kind==="swing"&&(n==="Space"||n==="KeyE"))Fo("tap");else if(K.kind==="hold"&&(n==="Space"||n==="KeyE"))Fo("hold");else if(K.kind==="rhythm"&&(n==="ArrowLeft"||n==="ArrowRight"))Fo(n==="ArrowLeft"?"L":"R",null);else if(n==="Escape")Fo("x");else return!1;return!0}var Gm={};$c(Gm,{STICKERS:()=>Ec,count:()=>Bm,got:()=>Xd,note:()=>Um,progress:()=>Om});var Ec=[{id:"fruit",icon:"\u{1F34A}",name:"Fruit friend",how:"Pick fruit from 3 mosambi trees",ev:"pick_mos",n:3},{id:"orchard",icon:"\u{1F9FA}",name:"Full baskets",how:"Pick 25 mosambi trees",ev:"pick_mos",n:25},{id:"palm",icon:"\u{1F334}",name:"Palm team",how:"Cut 10 palm bunches",ev:"cut_ffb",n:10},{id:"rain",icon:"\u{1F4A7}",name:"Little rain cloud",how:"Water 10 trees by hand",ev:"water_tree",n:10},{id:"weed",icon:"\u{1F33F}",name:"Tidy garden",how:"Weed 8 tree basins",ev:"weed",n:8},{id:"seed",icon:"\u{1F331}",name:"Seed sleeper",how:"Sow 20 field patches",ev:"sow",n:20},{id:"grain",icon:"\u{1F33E}",name:"Golden harvest",how:"Harvest 20 field patches",ev:"reap",n:20},{id:"milk",icon:"\u{1F95B}",name:"Milk moustache",how:"Milk the buffalo 3 times",ev:"milk",n:3},{id:"dog",icon:"\u{1F436}",name:"Best friend",how:"Pet Raju the dog",ev:"pet_dog",n:1},{id:"cow",icon:"\u{1F403}",name:"Gentle hands",how:"Pet the cattle 3 times",ev:"pet_cow",n:3},{id:"lamp",icon:"\u{1FA94}",name:"Morning light",how:"Light the lamp on 5 days",ev:"pooja",n:5},{id:"shop",icon:"\u{1FA99}",name:"Market day",how:"Sell something in the village",ev:"sell_any",n:1},{id:"help",icon:"\u{1F91D}",name:"Good neighbour",how:"Finish a job for a neighbour",ev:"job_done",n:1},{id:"star",icon:"\u2B50",name:"Star worker",how:"Get 3 stars 10 times",ev:"stars3",n:10},{id:"hop",icon:"\u{1F438}",name:"Frog legs",how:"Jump 30 times",ev:"hop",n:30},{id:"day",icon:"\u2600\uFE0F",name:"Whole day done",how:"Finish all of today's jobs",ev:"chores",n:1}],Wd=()=>P.stick||(P.stick={c:{},got:{}});function Um(n,e=1){let t=Wd();t.c[n]=(t.c[n]||0)+e;let i=Ec.filter(s=>s.ev===n&&!t.got[s.id]&&t.c[n]>=s.n);for(let s of i)t.got[s.id]=Ie()+1;return i}var Xd=n=>!!Wd().got[n],Om=n=>Math.min(n.n,Wd().c[n.ev]||0),Bm=()=>Object.keys(Wd().got).length;var qd=n=>document.querySelector(n),hn={who:"ravi",kidName:"",farm:"Grameen Farm",shirt:0,tractor:0,step:0},Hm=[],zy=[],On=null,Hy=["Chinnu","Bunny","Ammulu","Pandu","Chitti","Sunny","Laddu","Bujji"],Vy=["Pacchani Polam","Bangaru Thota","Matti Bidda Farm","Sri Lakshmi Farms","Palamuru Green","Vennela Farm","Mosambi Mane","Appa's Farm"],bE=n=>"#"+n.toString(16).padStart(6,"0"),zm=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ME=[["ravi","\u{1F9D1}\u{1F3FD}\u200D\u{1F33E}","Ravi","The full farm: money, bank, machines"],["boy","\u{1F466}\u{1F3FD}","Little farmer","Big buttons, short words, no worries"],["girl","\u{1F467}\u{1F3FD}","Little farmer","Big buttons, short words, no worries"]];function $y(n,e){Hm=n,zy=e,hn.step=0,Xy()}function Wy(){let n=hn,e=n.who!=="ravi",t=`<div class="dots">${[0,1,2].map(a=>`<i class="${a===n.step?"on":""}"></i>`).join("")}</div>`,i=`<div class="su-nav"><button data-act="${n.step?"su:step|-1":"menu"}">\u25C0 Back</button>${t}${n.step<2?'<button class="primary jumbo" data-act="su:step|1">Next \u25B6</button>':'<button class="primary jumbo" data-act="new">Start! \u{1F331}</button>'}</div>`,s=(a,o)=>`<div class="su-chips">${a.map(l=>`<button class="${n[o]===l?"on":""}" data-act="su:${o}|${zm(l)}">${zm(l)}</button>`).join("")}</div>`;if(n.step===0)return`<h2>Who are you?</h2><div class="su-who">${ME.map(([a,o,l,c])=>`<button class="${n.who===a?"on":""}" data-act="su:who|${a}"><span>${o}</span><b>${l}</b><small>${c}</small></button>`).join("")}</div>${i}`;if(n.step===1)return`<h2>${e?"What is your name?":"Name your farm"}</h2><div class="su-name"><input id="suname" data-su="${e?"kidName":"farm"}" maxlength="${e?14:24}" placeholder="${e?"Your nickname":"Farm name"}" value="${zm(e?n.kidName:n.farm)}" autocomplete="off"><button data-act="su:dice|${e?"kidName":"farm"}" class="dice" aria-label="Surprise me">\u{1F3B2}</button></div>${s(e?Hy:Vy,e?"kidName":"farm")}${e?'<p class="small">A nickname is best. It stays on this phone.</p>':""}${i}`;let r=(a,o)=>`<div class="row">${a.map((l,c)=>`<button class="swatch big ${n[o]===c?"on":""}" style="background:${bE(l)}" data-act="su:${o}|${c}" aria-label="colour ${c+1}"></button>`).join("")}</div>`;return`<h2>Pick your colours</h2><h3>\u{1F455} Shirt</h3>${r(Hm,"shirt")}<h3>\u{1F69C} Tractor</h3>${r(zy,"tractor")}${i}`}function Xy(){qd("#menu").innerHTML=`<div class="su-stage"><canvas id="pv"></canvas><div class="su-label"></div></div><div class="menucard setup">${Wy()}</div>`,wE(),Vm()}function Vm(){let n=qd(".su-label");n&&(n.textContent=hn.who==="ravi"?hn.farm:hn.kidName||"Hello!")}function qy(n){let e=n.dataset.su;e&&(hn[e]=n.value,Vm())}function Yy(n){let e=n.indexOf("|"),t=n.slice(0,e),i=n.slice(e+1),s="wave";if(t==="step")hn.step+=+i,s=+i>0?"cheer":"wave",hn.who!=="ravi"&&hn.step===2&&!hn.kidName&&(hn.kidName="Chinnu");else if(t==="dice"){let r=i==="farm"?Vy:Hy,a;do a=r[Math.floor(Math.random()*r.length)];while(a===hn[i]);hn[i]=a,s="cheer"}else hn[t]=t==="shirt"||t==="tractor"?+i:i;t==="step"?Xy():(qd(".setup").innerHTML=Wy(),Vm(),jy()),On&&Cs(On.man,s,1.3)}function wE(){Yd();let n=qd("#pv");if(!n)return;let e;try{e=new yo({canvas:n,alpha:!0,antialias:!0})}catch{return}let t=n.clientWidth||260,i=n.clientHeight||300;e.setPixelRatio(Math.min(2,devicePixelRatio)),e.setSize(t,i,!1),e.outputColorSpace=Mn;let s=new ta,r=new Wn(32,t/i,.1,50);s.add(new oa(16774364,9071168,2.2));let a=new ca(16773590,2.6);a.position.set(2,4,4),s.add(a);let o=new ie(new nt(.95,1.1,.16,28),new Et({color:8016946})),l=new ie(new nt(.96,.96,.05,28),new Et({color:7319100}));o.position.y=-.16,l.position.y=-.09,s.add(o,l),On={r:e,sc:s,cam:r,man:null,who:null},jy(),Cs(On.man,"wave",2);let c=On,h=()=>{if(On!==c)return;let u=performance.now()/1e3;ui(c.man,"idle",u),c.man.rotation.y=Math.sin(u*.6)*.45;let d=c.who!=="ravi";c.cam.position.set(0,d?1.05:1.35,d?3.9:4.9),c.cam.lookAt(0,d?.68:.98,0),c.r.render(c.sc,c.cam),requestAnimationFrame(h)};h()}function jy(){On&&(On.who!==hn.who&&(On.man&&On.sc.remove(On.man),On.man=Ji(hn.who==="ravi"?{lower:16447210,lowerIdx:0,towelIdx:1}:{kid:hn.who,lower:2051742}),On.sc.add(On.man),On.who=hn.who),Rs(On.man,{shirt:Hm[hn.shirt]}))}function Yd(){if(!On)return;let n=On;On=null,n.r.dispose(),n.r.forceContextLoss()}var jm={};$c(jm,{CAST:()=>Rc,CHAPTERS:()=>Cc,SIDE:()=>ef,castOf:()=>qm,chapter:()=>zr,check:()=>Bo,daily:()=>Oo,ev:()=>gt,goalProgress:()=>Hr,goalText:()=>Uo,initStory:()=>Ym,introOf:()=>Qd,isKid:()=>ir,ramuluUnlocked:()=>tf,storyState:()=>Gi});var Br={thota:{name:"Orchard care",te:"\u0C24\u0C4B\u0C1F \u0C2A\u0C28\u0C3F",icon:"\u{1F34A}",desc:"Picking, basin weeding, watering and feeding trees.",perk:n=>`Tree work ${Ls(jd(n))} faster \xB7 +${Ls(.025*(n-1))} Grade A mosambi`},gela:{name:"Palm harvesting",te:"\u0C17\u0C46\u0C32 \u0C15\u0C4B\u0C24",icon:"\u{1F334}",desc:"Cutting oil palm bunches cleanly with the pole and collecting loose fruit.",perk:n=>`Cutting ${Ls(jd(n))} faster \xB7 +${Ls(.015*(n-1))} FFB weight (loose fruit)`},polam:{name:"Field craft",te:"\u0C2A\u0C4A\u0C32\u0C02 \u0C2A\u0C28\u0C3F",icon:"\u{1F33E}",desc:"Digging, sowing, top-dressing and sickle harvest.",perk:n=>`Field work ${Ls(jd(n))} faster \xB7 +${Ls(.02*(n-1))} crop yield`},tractor:{name:"Tractor driving",te:"\u0C1F\u0C4D\u0C30\u0C3E\u0C15\u0C4D\u0C1F\u0C30\u0C4D",icon:"\u{1F69C}",desc:"Ploughing, drilling and spraying with implements.",perk:n=>`${Ls(.04*(n-1))} less diesel per hour`},pashu:{name:"Animal care",te:"\u0C2A\u0C36\u0C41 \u0C2A\u0C4B\u0C37\u0C23",icon:"\u{1F403}",desc:"Milking and feeding the buffalo.",perk:n=>`+${Math.floor((n-1)/2)} L milk a day \xB7 milking ${Ls(jd(n))} faster`},vyaparam:{name:"Trade & bargaining",te:"\u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3E\u0C30\u0C02",icon:"\u2696\uFE0F",desc:"Selling at the centres and dealing with traders.",perk:n=>`+${Ls(.006*(n-1))} better price \xB7 commission cut ${Ls(.05*(n-1))}`}},Ls=n=>`${Math.round(n*100)}%`,jd=n=>.035*(n-1),SE={pick_mos:["thota",14],water_tree:["thota",6],weed:["thota",6],fert_tree:["thota",8],cut_ffb:["gela",5],dig:["polam",8],sow:["polam",3],reap:["polam",4],plough:["tractor",1.2],milk:["pashu",20],feed:["pashu",8],sell_any:["vyaparam",18],chai:["vyaparam",4]},$m=n=>40*(n-1)*(n-1)+60*(n-1),Ac=10,Ky={toast:()=>{}};function Zy(n){Ky=n,Fi.bonus=TE}function Jy(){let n=P;return n.skills||(n.skills=Object.fromEntries(Object.keys(Br).map(e=>[e,0]))),n.skills}var Kd=n=>Jy()[n]||0;function Gr(n){let e=Kd(n),t=1;for(;t<Ac&&e>=$m(t+1);)t++;return t}function Qy(n){let e=Gr(n);if(e>=Ac)return{l:e,frac:1,need:0};let t=$m(e),i=$m(e+1);return{l:e,frac:(Kd(n)-t)/(i-t),need:Math.ceil(i-Kd(n))}}function ev(n,e=1){let t=SE[n];if(!t)return;let[i,s]=t,r=Gr(i);Jy()[i]=Kd(i)+s*e;let a=Gr(i);a>r&&Ky.toast(`\u2B50 ${Br[i].name} reached level ${a}! ${Br[i].perk(a)}`,1)}function TE(n){let e=t=>Gr(t)-1;switch(n){case"gradeA":return .025*e("thota");case"ffbKg":return .015*e("gela");case"fieldYield":return .02*e("polam");case"fuel":return .04*e("tractor");case"milkL":return Math.floor(e("pashu")/2);case"price":return .006*e("vyaparam");case"commCut":return .05*e("vyaparam");default:return 0}}function tv(n,e=""){return/buffalo|fodder/i.test(e)?"pashu":n==="pole"?"gela":n==="pick"||n==="can"||/tree|basin/i.test(e)&&n!=="hands"?"thota":["hoe","sickle","seedbag","bag","sprayer"].includes(n)?"polam":null}function nv(n){if(!n)return{t:1,e:1};let e=Gr(n)-1;return{t:1-.035*e,e:1-.04*e}}function iv(){let n=Object.keys(Br).reduce((i,s)=>i+Gr(s),0),e=[[9,"Kotha Rythu","New farmer"],[15,"Rythu","Farmer"],[24,"Anubhava Rythu","Experienced farmer"],[40,"Pedda Rythu","Master farmer"],[61,"Rythu Ratna","Jewel of farmers"]],t=e.find(i=>n<i[0])||e[e.length-1];return{total:n,te:t[1],en:t[2]}}var Rc={narrator:{name:"Story",role:"",icon:"\u{1F4DC}",color:"#8d6e63"},ravi:{name:"Ravi (you)",role:"",icon:"\u{1F9D1}\u{1F3FD}\u200D\u{1F33E}",color:"#f9a825"},sujatha:{name:"Sujatha",role:"your wife",icon:"\u{1F469}\u{1F3FD}",color:"#c2185b"},ramulu:{name:"Ramulu",role:"farmhand \xB7 worked 30 years with your father",icon:"\u{1F474}\u{1F3FD}",color:"#6d4c41"},swapna:{name:"Swapna madam",role:"Agriculture Extension Officer",icon:"\u{1F469}\u{1F3FD}\u200D\u{1F4BC}",color:"#2e7d32"},mallesh:{name:"Mallesh",role:"neighbour farmer",icon:"\u{1F468}\u{1F3FD}\u200D\u{1F33E}",color:"#1565c0"},rao:{name:"Rao garu",role:"Grameen Bank manager",icon:"\u{1F468}\u{1F3FD}\u200D\u{1F4BC}",color:"#37474f"},yadagiri:{name:"Yadagiri",role:"fruit trader (beram contractor)",icon:"\u{1F9D4}\u{1F3FD}",color:"#ef6c00"},kiran:{name:"Kiran",role:"old team lead, Hitec City (on the phone)",icon:"\u{1F4F1}",color:"#5e35b1"},sathaiah:{name:"Sathaiah",role:"borewell driller",icon:"\u{1F477}\u{1F3FD}",color:"#00838f"}},vt=(n,e)=>({who:n,text:e}),Cc=[{id:"home",title:"Homecoming",te:"\u0C07\u0C02\u0C1F\u0C3F\u0C15\u0C3F \u0C24\u0C3F\u0C30\u0C3F\u0C17\u0C3F",intro:[vt("narrator","After eight years in an IT office in Hyderabad, Ravi has come home to the village near Mahabubnagar. His father Narsimha passed away last month. He left 10 acres of oil palm, 3 acres of mosambi, a canal field on lease and a \u20B93,00,000 Kisan Credit Card loan at the Grameen Bank."),vt("narrator","The bank wants the loan regularised before March. The palms were planted under the National Mission on Edible Oils and are finally bearing. Everyone in the village is watching to see whether the software engineer will last one summer."),vt("sujatha","Three generations lived on this land, Ravi. Appa wanted to see the palms bear fruit. Let us light the deepam for him first."),vt("ramulu","Chinna babu, welcome home. The palms have orange bunches and the mosambi is ripe. Come to the cattle shed. I will show you everything your father showed me.")],goals:[{id:"pooja",ev:"pooja",need:1,text:"Light the deepam in the pooja room"},{id:"ramulu",ev:"talk_ramulu",need:1,text:"Talk to Ramulu near the cattle shed"},{id:"mos",ev:"pick_mos",need:3,text:"Pick fruit from 3 ripe mosambi trees"},{id:"ffb",ev:"cut_ffb",need:5,text:"Cut 5 ripe palm bunches with the pole"}],outro:[vt("ramulu","Your hands remember, babu! Your father would be smiling. From now on you can give me a job every morning. Just find me at the shed.")],reward:{msg:"Ramulu now takes daily jobs from you."}},{id:"market",title:"To the Market",te:"\u0C38\u0C02\u0C24\u0C15\u0C41",intro:[vt("mallesh","Ravi! Good to see you back. Cut bunches lose oil every hour \u2013 the free fatty acid goes up and the mill pays less. Take them to the Oil Palm Collection Centre the same day. They weigh you on the weighbridge, grade the ripeness and pay the price the government notifies each month."),vt("ramulu","Hitch the trailer at the rack beside the garage, then back it up to the store and load. The village is east along the main road.")],goals:[{id:"load",ev:"load_trailer",need:1,text:"Hitch the trailer and load produce at the store"},{id:"ffb",ev:"sell_ffb",need:1,text:"Sell FFB at the Oil Palm Collection Centre"},{id:"mos",ev:"sell_mos",need:1,text:"Sell mosambi at the Fruit Centre"},{id:"chai",ev:"chai",need:1,text:"Have a chai at the tea stall and hear the village news"}],outro:[vt("mallesh","Ha! First sale, first chai. Now you are a real farmer. Next comes the hard part: water.")],reward:{cash:0,items:{groceries:6},msg:"Mallesh's wife sent 6 bags of groceries home with you."}},{id:"water",title:"Water is Life",te:"\u0C28\u0C40\u0C30\u0C47 \u0C2A\u0C4D\u0C30\u0C3E\u0C23\u0C02",intro:[vt("ramulu","In this black soil a palm drinks 200 litres a day in summer. Your father ran the motors at dawn, when the power comes. Start the pump at the pump house and open the valve wheels in the field. Green means open."),vt("ramulu","Some trees at the edge never get enough. Carry water to them in the can. And babu, give me a job. Old hands are no good idle.")],goals:[{id:"pump",ev:"pump_on",need:1,text:"Start a borewell pump at a pump house"},{id:"valve",ev:"valve",need:1,text:"Turn a valve wheel by hand in the field"},{id:"water",ev:"water_tree",need:3,text:"Water 3 trees with the water can"},{id:"assign",ev:"assign_ramulu",need:1,text:"Give Ramulu a job for the day"}],outro:[vt("sujatha","The palms look happier already. Swapna madam from the Rythu Vedika asked about you. She helps every farmer in the mandal.")],reward:{msg:"The village now talks about the new young farmer."}},{id:"learn",title:"Learning the Land",te:"\u0C2D\u0C42\u0C2E\u0C3F\u0C28\u0C3F \u0C28\u0C47\u0C30\u0C4D\u0C1A\u0C41\u0C15\u0C4B\u0C35\u0C21\u0C02",intro:[vt("swapna","Namaskaram Ravi garu. Narsimha garu was a careful farmer. Mosambi needs nitrogen and potash in splits, and oil palm is hungry for potash. Come to the Rythu Vedika, and I will tell you what this season needs."),vt("swapna","And please \u2013 no more blind urea. Your last Soil Health Card says organic carbon is low and zinc is deficient. Fertilizer should follow the card, not the neighbour.")],goals:[{id:"advice",ev:"advice",need:1,text:"Ask Swapna madam for advice at the Rythu Vedika"},{id:"buy",ev:"buy_input",need:1,text:"Buy fertilizer or seed at the fertilizer shop"},{id:"fert",ev:"fert_tree",need:5,text:"Fill the fertilizer bag and feed 5 trees"},{id:"milk",ev:"milk",need:1,text:"Milk the buffalo (or ask Sujatha to)"}],outro:[vt("swapna","Very good. Now the leased canal land. Vanakalam or Yasangi, a field sown on time in the right karte gives double. If you have no tractor implement, the Custom Hiring Centre rents them by the day.")],reward:{items:{urea:50},msg:"Swapna madam arranged a 50 kg urea bag under the soil-health scheme."}},{id:"ground",title:"Breaking Ground",te:"\u0C26\u0C41\u0C15\u0C4D\u0C15\u0C3F \u0C26\u0C41\u0C28\u0C4D\u0C28\u0C21\u0C02",intro:[vt("ramulu","In my time we ploughed with bullocks from dawn to dusk. Today you sit on 45 horsepower! Rent a cultivator, lower it on the field and drive in straight lines. Turn at the end of each strip.")],goals:[{id:"dig",ev:"dig",need:2,text:"Dig 2 field patches by hand with the hoe"},{id:"rent",ev:"rent_mach",need:1,text:"Rent or buy an implement at the tractor showroom"},{id:"plough",ev:"plough",need:40,text:"Plough 40 field patches with the tractor"},{id:"sow",ev:"sow",need:20,text:"Sow 20 patches (seed bag or seed drill)"}],outro:[vt("mallesh","I saw your furrows from the road, straight as a ruler! Listen, my own tractor has broken down. Can you help me?")],reward:{cash:5e3,msg:"Agri department incentive for timely sowing: \u20B95,000."}},{id:"help",title:"A Helping Hand",te:"\u0C1A\u0C47\u0C2F\u0C42\u0C24",intro:[vt("mallesh","The Rythu Vedika has a job board. Neighbours post ploughing and harvest work there and pay well. Take one of mine. Helping each other is how a village survives.")],goals:[{id:"take",ev:"take_job",need:1,text:"Accept a job on the Rythu Vedika job board"},{id:"done",ev:"job_done",need:1,text:"Finish the neighbour's field job"}],outro:[vt("rao","Ravi garu, people in the bank speak well of you. Your KCC loan is still open, though. Show me a good harvest and we will talk about clearing it.")],reward:{msg:"Your reputation in the village grows."}},{id:"harvest",title:"Harvest Season",te:"\u0C2A\u0C02\u0C1F \u0C15\u0C3E\u0C32\u0C02",intro:[vt("sujatha","When the crop is ready, every day in the field counts. Cut it with the sickle or rent the harvester, then sell at the Market Yard. Paddy goes to the PACS centre at MSP \u2013 and fine Sanna rice gets the \u20B9500 bonus. Bathukamma will be sweeter this year.")],goals:[{id:"reap",ev:"reap",need:20,text:"Harvest 20 field patches"},{id:"sell",ev:"sell_crop",need:1,text:"Sell a field crop at the Market Yard"},{id:"rev",test:n=>n.stats.revenue>=3e5,text:"Reach \u20B93,00,000 in total sales",prog:n=>`\u20B9${Tn(n.stats.revenue)}`}],outro:[vt("rao","The numbers look healthy. Clear the loan, Ravi garu, and the Collector's office will hear about you. And remember: pay the interest before 31 March each year and the 3% prompt repayment incentive brings your rate down to 4%.")],reward:{cash:0,msg:"The bank offers a lower interest rate for good repayment."}},{id:"free",title:"Debt Free",te:"\u0C30\u0C41\u0C23 \u0C35\u0C3F\u0C2E\u0C41\u0C15\u0C4D\u0C24\u0C3F",intro:[vt("sujatha","Appa carried that loan for years. Let us close it and stand on our own feet.")],goals:[{id:"loan",test:n=>n.loan<=0,text:"Repay the whole KCC loan at the Grameen Bank",prog:n=>`\u20B9${Tn(n.loan)} left`},{id:"save",test:n=>n.cash>=5e5,text:"Save \u20B95,00,000 cash",prog:n=>`\u20B9${Tn(n.cash)}`}],outro:[vt("swapna","Ravi garu! The District Collector has chosen you for the Uttama Rythu award: Best Farmer of the mandal!"),vt("sujatha","Appa's land is free and green again. This is only the beginning."),vt("narrator","Main story complete. The farm is yours to grow: buy every machine, master the bahar, and keep the palms heavy with fruit.")],reward:{cash:5e4,msg:"Uttama Rythu award: \u20B950,000 and a shawl from the Collector."}}],ir=()=>!!(P.who&&P.who!=="ravi"),Xm={home:{in:[["sujatha","Good morning, {n}! This is Thatha's farm. Now it is our farm!"],["ravi","Follow the yellow arrows on the ground. They always show you what is next!"]],out:"Shabash, {n}! You picked fruit like a real farmer!",goals:{pooja:"Light the lamp with Amma",ramulu:"Say hello to Ramulu thatha",mos:"Pick juicy mosambi",ffb:"Help Nanna cut palm fruit"}},market:{in:[["ravi","Let us sell our fruit in the village! I will drive, and you tell me where to go."]],out:"We sold our fruit! Count the money with me!",goals:{load:"Load the trailer with Nanna",ffb:"Sell the palm fruit",mos:"Sell the mosambi",chai:"Stop at the tea stall"}},water:{in:[["ramulu","Trees get thirsty, just like you! Shall we give them a drink?"]],out:"Look, the leaves are dancing! The trees say thank you.",goals:{pump:"Nanna starts the motor",valve:"Turn the water wheel",water:"Water the thirsty trees",assign:"Give Ramulu thatha a job"}},learn:{in:[["swapna","Hello, {n}! Plants eat food from the soil. Come and learn with me!"]],out:"You know so much about plants now!",goals:{advice:"Visit Swapna madam",buy:"Buy plant food",fert:"Feed the trees",milk:"Milk the buffalo"}},ground:{in:[["ramulu","Seeds sleep in soft soil. Let us make them a bed!"]],out:"So many seeds! Soon they will wake up and grow.",goals:{dig:"Dig soft beds",rent:"Get a plough",plough:"Plough with Nanna",sow:"Throw the seeds"}},help:{in:[["mallesh","My tractor is sick, {n}! Can you and Nanna help me?"]],out:"Helping friends is the best job of all.",goals:{take:"Say yes to a job",done:"Finish the job"}},harvest:{in:[["sujatha","The crop is golden! It is harvest time!"]],out:"That is our food, {n}. We grew it!",goals:{reap:"Harvest with Nanna",sell:"Sell the crop",rev:"Fill the big money pot"}},free:{in:[["ravi","We borrowed money from the bank. Let us give it all back!"]],out:"Every rupee is paid back. This farm is yours too, {n}!",goals:{loan:"Pay back the bank",save:"Save lots of coins"}}},av=n=>n.replace(/\{n\}/g,P.kidName||"Chinnu");function Qd(n){let e=ir()&&Xm[n.id];return e?e.in.map(([t,i])=>vt(t,av(i))):n.intro}function Uo(n,e=zr()){let t=ir()&&e&&Xm[e.id];return t&&t.goals[n.id]||n.text}function qm(n){var t;let e=Rc[n]||Rc.narrator;return ir()?{...e,name:{ravi:"Nanna",sujatha:"Amma",ramulu:"Ramulu thatha",mallesh:"Mallesh mama"}[n]||e.name,role:(t={ravi:"your father",sujatha:"your mother"}[n])!=null?t:""}:e}var Jd=()=>P.mos.filter(n=>Zi(n)),Zd=()=>Math.round(Jd().reduce((n,e)=>n+Mo(e),0)*Js("mosambi_b")*.72/100)*100,ko=(n,e,t)=>P.cash<n?!1:(Zn(-n,e,t),!0),ef=[{id:"beram",title:"The Standing Crop",te:"\u0C24\u0C4B\u0C1F \u0C2C\u0C47\u0C30\u0C02",when:n=>n.story.ch>=2&&Jd().length>=60&&Zd()>4e4,lines:()=>[vt("yadagiri",`Namaste Ravi garu. I buy mosambi gardens standing, like I did with your father. ${Jd().length} trees have fruit. I will pay \u20B9${Tn(Zd())} cash today \u2013 my labour picks, my lorry, my risk.`),vt("ramulu","Babu, his rate is low, but the money comes today and no fruit will drop in a storm. If we pick and sell at the Batasingaram fruit market ourselves, we earn more \u2013 if the price holds.")],choices:[{label:()=>`Sell the standing crop (\u20B9${Tn(Zd())})`,fx:()=>{let n=Zd();for(let e of Jd())e.fruits=0,e.fw=0,e.stage=5,e.sd=0,e.rest=0,e.dsf=0;return Zn(n,"Mosambi","Standing crop sold to trader (thota beram)"),P.stats.revenue+=n,{who:"yadagiri",text:"A fair deal! My boys come tomorrow at dawn. Your money is safe with you now."}}},{label:"Refuse \u2013 we will pick and sell ourselves",fx:()=>({who:"ramulu",text:"Good. Then we pick by the grade \u2013 big fruit in one crate, small in another. Batasingaram pays for Grade A."})}]},{id:"divya",title:"Ramulu's Granddaughter",te:"\u0C26\u0C3F\u0C35\u0C4D\u0C2F \u0C1A\u0C26\u0C41\u0C35\u0C41",when:n=>n.story.ch>=3&&n.cash>4e4,lines:()=>[vt("ramulu","Babu\u2026 I have never asked your family for anything. My granddaughter Divya got a B.Sc. Agriculture seat at Jayashankar Agricultural University in Rajendranagar. The first fees are \u20B915,000. I am short."),vt("sujatha","She topped the mandal in Intermediate, Ravi. One day she will be an agriculture officer like Swapna madam.")],choices:[{label:"Give it as a gift \u2013 she is family",fx:()=>ko(15e3,"Household","Gift: Divya's college fees")?(P.ramLoyal=!0,{who:"ramulu",text:"Babu\u2026 your father's heart, your father's hands. I will work like a young man again \u2013 watch me."}):{who:"narrator",text:"You do not have \u20B915,000 in hand right now."}},{label:"Lend \u20B915,000 against his wages",fx:()=>ko(15e3,"Labour","Advance to Ramulu (fees)")?(P.ramAdvance=15e3,{who:"ramulu",text:"Thank you, babu. Cut it from my daily wage until it is paid. I will not forget this."}):{who:"narrator",text:"You do not have \u20B915,000 in hand right now."}},{label:"Sorry, not this month",fx:()=>({who:"ramulu",text:"I understand, babu. The harvest comes first. I will ask the self-help group."})}]},{id:"kiran",title:"Hyderabad Calling",te:"\u0C39\u0C48\u0C26\u0C30\u0C3E\u0C2C\u0C3E\u0C26\u0C4D \u0C2A\u0C3F\u0C32\u0C41\u0C2A\u0C41",when:n=>n.story.ch>=2&&n.stats.days>=12,lines:()=>[vt("kiran","Ravi! The client is screaming and nobody knows the old payment module like you. Do a weekend sprint for us \u2013 \u20B940,000. Just two days, bro. And honestly, come back. A senior role is open."),vt("sujatha","It is your decision. But two days away now means the palm bunches wait.")],choices:[{label:"Take the weekend job (\u20B940,000, 2 days away)",fx:()=>(Zn(4e4,"General","Freelance software work"),Jn(2*1440),P.player.energy=Math.max(10,P.player.energy-35),{who:"narrator",text:"Two long days in a Hitec City office later, Ravi is back \u2013 richer and exhausted. Some palm bunches went over-ripe while he was away."})},{label:"Decline \u2013 the farm needs me now",fx:()=>(P.player.energy=Math.min(100,P.player.energy+10),{who:"sujatha",text:"Appa would be proud. The palms do not wait for weekends."})}]},{id:"soilcard",title:"The Soil Health Card",te:"\u0C2D\u0C42\u0C38\u0C3E\u0C30 \u0C15\u0C3E\u0C30\u0C4D\u0C21\u0C41",when:n=>n.story.ch>=4,lines:()=>[vt("swapna","Ravi garu, your soil test results are back. Red chalka soil under the mosambi, pH 7.6, organic carbon low, potash medium, zinc deficient. A bearing orchard still takes out a lot of potash, so: 2 bags of MOP and zinc sulphate before the next bahar."),vt("swapna","Under the soil-health scheme the micronutrients come at 50% subsidy. Shall I write the indent?")],choices:[{label:"Follow the card (\u20B92,450 after subsidy)",fx:()=>ko(2450,"Mosambi","Soil Health Card inputs (subsidised)")?(cn("mop",100),cn("micro",10),{who:"swapna",text:"Indent written: 100 kg MOP and 10 kg micronutrient mix will be at your store. Feed by the card, and the fruit size will show it."}):{who:"narrator",text:"Not enough cash right now."}},{label:"Not now",fx:()=>({who:"swapna",text:"The card is in your file at the Rythu Vedika whenever you need it."})}]},{id:"borewell",title:"The Falling Borewell",te:"\u0C2C\u0C4B\u0C30\u0C41 \u0C2C\u0C3E\u0C35\u0C3F",when:n=>n.story.ch>=3&&(mn()===3||mn()===4||n.drought>0),lines:()=>[vt("ramulu","Babu, the palm borewell gives half of what it gave in January. The water table drops every summer. Sathaiah the driller is here."),vt("sathaiah","I can flush it with compressor air and take it from 300 to 450 feet. \u20B945,000, and you get about 25% more water every month. Or put drip lines on the mosambi \u2013 the government pays 90% under the micro-irrigation scheme; your share is \u20B918,000, and each litre goes straight to the roots.")],choices:[{label:"Deepen the oil palm borewell (\u20B945,000)",fx:()=>ko(45e3,"Oil palm","Borewell flushing and deepening")?(P.bwMult=Object.assign({},P.bwMult,{palm:1.25}),{who:"sathaiah",text:"Done \u2013 clean water at 410 feet. The motor will thank you."}):{who:"narrator",text:"Not enough cash right now."}},{label:"Drip on mosambi, 90% subsidy (\u20B918,000)",fx:()=>ko(18e3,"Mosambi","Drip irrigation (farmer share, 90% subsidy)")?(P.bwMult=Object.assign({},P.bwMult,{mos:1.4}),{who:"swapna",text:"Drip installed and geo-tagged. The same borewell now waters the orchard as if it gave 40% more."}):{who:"narrator",text:"Not enough cash right now."}},{label:"Manage with what we have",fx:()=>({who:"ramulu",text:"Then we run the motor at night and water the weakest trees by hand."})}]},{id:"bathukamma",title:"Bathukamma",te:"\u0C2C\u0C24\u0C41\u0C15\u0C2E\u0C4D\u0C2E",when:()=>gc()>0,kid:!0,lines:()=>[vt("sujatha","Ravi, Bathukamma starts! The women are stacking tangedu and gunugu flowers in the temple square. This is our first one back home. Shall we do it properly this year?")],choices:[{label:"Buy flowers and new clothes (\u20B93,500)",fx:()=>ko(3500,"Household","Bathukamma festival")?(P.player.energy=100,P.player.food=100,{who:"sujatha",text:"Look at it \u2013 nine layers of flowers! Your mother is singing again. (Energy and food full.)"}):{who:"narrator",text:"Not enough cash right now."}},{label:"Keep it simple this year",fx:()=>({who:"sujatha",text:"Fine \u2013 I will pick tangedu from the field bunds myself. It is the bhakti that counts."})}]},{id:"pri",title:"Before 31 March",te:"\u0C2C\u0C4D\u0C2F\u0C3E\u0C02\u0C15\u0C41",when:n=>mn()===2&&n.loan>0&&(n.yrInt||0)>(n.yrPaid||0)&&n.cash>(n.yrInt||0),lines:()=>[vt("rao",`Ravi garu, a friendly reminder. This year's KCC interest is \u20B9${Tn(P.yrInt||0)}. Pay at least that before 31 March and the Centre refunds 3% \u2013 your rate becomes 4%. Miss it, and you pay the full 7%.`)],choices:[{label:()=>`Pay the interest now (\u20B9${Tn(Math.max(0,(P.yrInt||0)-(P.yrPaid||0)))})`,fx:()=>(wo(Math.max(0,(P.yrInt||0)-(P.yrPaid||0))),{who:"rao",text:"Received. Your account stays standard, and the incentive will be credited in April."})},{label:"I will come later",fx:()=>({who:"rao",text:"The bank closes the year on 31 March. Do not be late, Ravi garu."})}]}],EE=[{id:"pooja",ev:"pooja",need:1,text:"Light the deepam"},{id:"milk",ev:"milk",need:1,text:"Milk the buffalo"},{id:"eat",ev:"eat",need:1,text:"Eat a proper meal"},{id:"ffb",ev:"cut_ffb",need:6,text:"Cut 6 palm bunches"},{id:"water",ev:"water_tree",need:2,text:"Water 2 trees by hand"},{id:"weed",ev:"weed",need:2,text:"Weed 2 tree basins"},{id:"sell",ev:"sell_any",need:1,text:"Sell produce in the village"},{id:"assign",ev:"assign_ramulu",need:1,text:"Give Ramulu a job"},{id:"mos",ev:"pick_mos",need:2,text:"Pick 2 mosambi trees"}],fs={say:()=>{},toast:()=>{},changed:()=>{},event:()=>{}};function Ym(n){Object.assign(fs,n)}function Gi(){let n=P;return n.story||(n.story={ch:0,c:{},introSeen:-1,finished:!1,daily:null}),n.story}var zr=()=>{let n=Gi();return n.finished?null:Cc[n.ch]};function Wm(n,e){return n.test?n.test(P):(e.c[n.id]||0)>=n.need}function Hr(n){let e=Gi();if(n.test)return{done:n.test(P),label:n.prog?n.prog(P):""};let t=Math.min(n.need,e.c[n.id]||0);return{done:t>=n.need,label:n.need>1?`${t}/${n.need}`:""}}function Oo(){let n=Gi(),e=Ie();if(!n.daily||n.daily.day!==e){let t=EE.filter(r=>r.id!=="assign"||n.ch>=1),i=[],s=e*7919;for(;i.length<3;){s=s*48271%2147483647;let r=t[s%t.length];i.includes(r)||i.push(r)}n.daily={day:e,list:i.map(r=>({id:r.id,ev:r.ev,need:r.need,text:r.text,n:0})),claimed:!1}}return n.daily}function gt(n,e=1,t=!0){t&&ev(n,e),fs.event(n,e,t);let i=Gi(),s=zr();if(s)for(let a of s.goals)a.ev===n&&!Wm(a,i)&&(i.c[a.id]=(i.c[a.id]||0)+e,Wm(a,i)&&(fs.toast(`\u2714 ${Uo(a,s)}`,1),fs.event("goal",1,!0)));let r=Oo();for(let a of r.list)a.ev===n&&a.n<a.need&&(a.n=Math.min(a.need,a.n+e),a.n>=a.need&&fs.toast(`\u2714 Chore done: ${a.text}`,1));!r.claimed&&r.list.every(a=>a.n>=a.need)&&(r.claimed=!0,P.player.energy=Math.min(100,P.player.energy+15),Zn(1e3,"General","Daily chores bonus"),fs.toast(ir()?"All of today's jobs done! Amma is so proud of you!":"All of today's chores done! Sujatha is proud: +15 energy, \u20B91,000 saved from the household budget.",1),fs.event("chores",1,!0)),Bo(),fs.changed()}function Bo(){let n=Gi(),e=zr();if(!e){rv(n);return}if(n.introSeen<n.ch){n.introSeen=n.ch,fs.say(Qd(e),`Chapter ${n.ch+1} \xB7 ${e.title}`,e.te);return}if(e.goals.every(t=>Wm(t,n))){let t=e.reward||{};if(t.cash&&Zn(t.cash,"General",`Story reward: ${e.title}`),t.items)for(let[i,s]of Object.entries(t.items))cn(i,s);n.ch++,n.c={},n.ch>=Cc.length&&(n.finished=!0),fs.say(ir()?[vt("ravi",av((Xm[e.id]||{}).out||"Shabash!"))]:[...e.outro,vt("narrator",`Chapter complete: ${e.title}. ${t.msg||""}`)],`Chapter ${n.ch} complete`,e.te,!0);return}rv(n)}function rv(n){if(n.side=n.side||{},n.sideDay===Ie()||qn()<7||qn()>20)return;let e=ef.find(t=>!n.side[t.id]&&(!ir()||t.kid)&&t.when(P));e&&(n.side[e.id]=Ie(),n.sideDay=Ie(),fs.say(e.lines(),e.title,e.te,!1,e.choices.map(t=>({label:typeof t.label=="function"?t.label():t.label,fx:t.fx}))))}var tf=()=>Gi().ch>=1||Gi().finished;var ae=null,Km,rr,ar,Ta,Ot={musicVol:.55,sfxVol:.8,on:!0,mood:"day",files:{},fileEl:null,started:!1},Qm=Ot;function hv(n){var o,l,c;if(Object.assign(Ot,{musicVol:(o=n.musicVol)!=null?o:.55,sfxVol:(l=n.sfxVol)!=null?l:.8,on:(c=n.music)!=null?c:!0}),ae)return;let e=window.AudioContext||window.webkitAudioContext;if(!e)return;ae=new e,Km=ae.createGain(),Km.connect(ae.destination);let t=ae.createDynamicsCompressor();t.connect(Km),rr=ae.createGain(),rr.connect(t),ar=ae.createGain(),ar.connect(t);let i=ae.createConvolver(),s=ae.sampleRate*1.6,r=ae.createBuffer(2,s,ae.sampleRate);for(let h=0;h<2;h++){let u=r.getChannelData(h);for(let d=0;d<s;d++)u[d]=(Math.random()*2-1)*Math.pow(1-d/s,3)}i.buffer=r,Ot.rev=ae.createGain(),Ot.rev.gain.value=.28,Ot.rev.connect(i),i.connect(rr),Ta=ae.createBuffer(1,ae.sampleRate*2,ae.sampleRate);let a=Ta.getChannelData(0);for(let h=0;h<a.length;h++)a[h]=Math.random()*2-1;e0(),AE(),setInterval(PE,90),kE()}function uv(){ae&&ae.state!=="running"&&ae.resume()}function e0(){ae&&(rr.gain.setTargetAtTime(Ot.on?Ot.musicVol*.9:0,ae.currentTime,.3),ar.gain.setTargetAtTime(Ot.sfxVol,ae.currentTime,.1),Ot.fileEl&&(Ot.fileEl.volume=Ot.on?Ot.musicVol:0))}function AE(){for(let n of["day","evening","night"]){let e=new Audio;e.preload="auto",e.loop=!0,e.src=`music/${n}.mp3`,e.addEventListener("canplaythrough",()=>{Ot.files[n]=e},{once:!0}),e.addEventListener("error",()=>{},{once:!0})}}function dv(n){if(n===Ot.mood&&Ot.started)return;Ot.mood=n,Ot.started=!0,Ot.fileEl&&(Ot.fileEl.pause(),Ot.fileEl=null);let e=Ot.files[n];e&&(Ot.fileEl=e,e.currentTime=0,e.volume=Ot.on?Ot.musicVol:0,e.play().catch(()=>{}))}var nf=146.83,RE=[0,2,4,7,9],CE=n=>nf*Math.pow(2,n/12),Ic=0,Zm=0,Vr=[],Jm=0,Pc=7,Lc=null,IE={day:100,evening:84,night:64,festival:118};function PE(){if(!ae||ae.state!=="running"||!Ot.on||Ot.fileEl)return;let n=60/IE[Ot.mood]/2;for(Ic<ae.currentTime&&(Ic=ae.currentTime+.05),Lc||LE();Ic<ae.currentTime+.3;)DE(Zm,Ic,n),Ic+=n,Zm=(Zm+1)%16}function LE(){Lc=[];for(let[n,e]of[[nf/2,.05],[nf*.75,.03],[nf,.035]]){let t=ae.createOscillator(),i=ae.createBiquadFilter(),s=ae.createGain(),r=ae.createOscillator(),a=ae.createGain();t.type="sawtooth",t.frequency.value=n,i.type="lowpass",i.frequency.value=700,i.Q.value=3,r.frequency.value=.07+Math.random()*.05,a.gain.value=300,r.connect(a),a.connect(i.frequency),s.gain.value=e,t.connect(i),i.connect(s),s.connect(rr),s.connect(Ot.rev),t.start(),r.start(),Lc.push(s)}}function DE(n,e,t){let i=Ot.mood,s=i==="night";if(Lc&&n===0&&Lc.forEach((a,o)=>a.gain.setTargetAtTime((s?.6:1)*[.05,.03,.035][o],e,1)),s)n===0&&ov(e,.35);else{let a=[0,3,6,8,11,14],o=[2,5,7,10,13,15];a.includes(n)&&ov(e,n===0||n===8?1:.7),o.includes(n)&&(i!=="evening"||n%4===2)&&lv(e,.35+Math.random()*.2),i==="festival"&&n%2===1&&lv(e,.2)}Jm>=Vr.length&&NE();let r=Vr[Jm++];r&&r.on&&FE(e,CE(r.s+12),t*r.len*.95,s?.09:.13,r.glide)}function NE(){Vr=[];let n=16,e=0,t=Math.random()<(Ot.mood==="night"?.45:.2);for(;e<n;){let i=[1,1,2,2,3,4][Math.floor(Math.random()*6)];if(t&&e>8){Vr.push({on:!1}),e++;continue}let s=[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)];Pc=Math.max(-5,Math.min(14,Pc+s));let r=Math.floor(Pc/5),a=RE[(Pc%5+5)%5]+r*12;Vr.push({on:!0,s:a,len:i,glide:Math.random()<.25});for(let o=1;o<i;o++)Vr.push(null);e+=i}Vr=Vr.slice(0,n),Jm=0,Math.random()<.3&&(Pc=7)}function FE(n,e,t,i,s){let r=ae.createOscillator(),a=ae.createOscillator(),o=ae.createGain(),l=ae.createOscillator(),c=ae.createGain();r.type="sine",a.type="triangle",r.frequency.value=e,a.frequency.value=e*2,s&&(r.frequency.setValueAtTime(e*.94,n),r.frequency.exponentialRampToValueAtTime(e,n+.12)),l.frequency.value=5.2,c.gain.value=e*.012,l.connect(c),c.connect(r.frequency);let h=ae.createGain();h.gain.value=.12,a.connect(h),h.connect(o);let u=ae.createBufferSource(),d=ae.createBiquadFilter(),f=ae.createGain();u.buffer=Ta,d.type="bandpass",d.frequency.value=e*2,d.Q.value=2,f.gain.value=.05,u.connect(d),d.connect(f),f.connect(o),o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(i,n+.06),o.gain.setTargetAtTime(i*.8,n+.1,.2),o.gain.setTargetAtTime(0,n+t,.08),r.connect(o),o.connect(rr),o.connect(Ot.rev);for(let p of[r,a,l,u])p.start(n),p.stop(n+t+.5)}function ov(n,e){let t=ae.createOscillator(),i=ae.createGain();t.frequency.setValueAtTime(140,n),t.frequency.exponentialRampToValueAtTime(52,n+.18),i.gain.setValueAtTime(.5*e,n),i.gain.exponentialRampToValueAtTime(.001,n+.35),t.connect(i),i.connect(rr),t.start(n),t.stop(n+.4);let s=ae.createBufferSource(),r=ae.createBiquadFilter(),a=ae.createGain();s.buffer=Ta,r.type="lowpass",r.frequency.value=900,a.gain.setValueAtTime(.18*e,n),a.gain.exponentialRampToValueAtTime(.001,n+.08),s.connect(r),r.connect(a),a.connect(rr),s.start(n,Math.random()),s.stop(n+.1)}function lv(n,e){let t=ae.createBufferSource(),i=ae.createBiquadFilter(),s=ae.createGain();t.buffer=Ta,i.type="bandpass",i.frequency.value=2200+Math.random()*600,i.Q.value=1.4,s.gain.setValueAtTime(.35*e,n),s.gain.exponentialRampToValueAtTime(.001,n+.07),t.connect(i),i.connect(s),s.connect(rr),t.start(n,Math.random()),t.stop(n+.09)}function zi(n,e,t,i,s="bandpass",r=ae.currentTime){let a=ae.createBufferSource(),o=ae.createBiquadFilter(),l=ae.createGain();a.buffer=Ta,o.type=s,o.frequency.value=n,o.Q.value=e,l.gain.setValueAtTime(i,r),l.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o),o.connect(l),l.connect(ar),a.start(r,Math.random()),a.stop(r+t+.05)}function ei(n,e,t,i,s="sine",r=ae.currentTime){let a=ae.createOscillator(),o=ae.createGain();a.type=s,a.frequency.setValueAtTime(n,r),a.frequency.exponentialRampToValueAtTime(e,r+t),o.gain.setValueAtTime(i,r),o.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o),o.connect(ar),a.start(r),a.stop(r+t+.05)}var ft={step(n){ae&&zi(n?500:900,.8,.07,.07)},hoe(){ae&&(ei(180,60,.15,.25,"triangle"),zi(700,.7,.18,.25))},cut(){ae&&(zi(3500,1.5,.14,.18,"highpass"),zi(1500,1,.1,.1))},chop(){ae&&(ei(220,90,.1,.3,"square"),zi(1200,1,.2,.2))},thud(){ae&&(ei(120,40,.3,.4),zi(300,.7,.3,.2,"lowpass"))},pour(){if(ae)for(let n=0;n<6;n++)zi(800+Math.random()*1500,3,.25,.08,"bandpass",ae.currentTime+n*.12)},spray(){ae&&zi(5e3,.5,.6,.12,"highpass")},pick(){ae&&(ei(500,300,.06,.12,"triangle"),zi(1500,2,.05,.08))},coin(){ae&&(ei(1320,1320,.12,.15,"square"),ei(1980,1980,.25,.12,"square",ae.currentTime+.08))},click(){ae&&ei(900,700,.04,.08,"triangle")},sow(){if(ae)for(let n=0;n<5;n++)zi(4e3,2,.05,.06,"bandpass",ae.currentTime+n*.06)},switch(){ae&&(ei(300,280,.05,.3,"square"),zi(2e3,1,.05,.2))},pop(){ae&&ei(420,900,.09,.14,"sine")},hop(){ae&&ei(260,620,.16,.12,"sine")},win(){ae&&[0,4,7,12].forEach((n,e)=>ei(523*2**(n/12),523*2**(n/12),.22,.1,"triangle",ae.currentTime+e*.085))},talk(){if(!ae)return;let n=190+Math.random()*120;ei(n,n*.9,.05,.03,"triangle")},squirt(){ae&&zi(2600,1.2,.16,.12,"highpass")},bark(){if(ae)for(let n of[0,.22])ei(420,180,.11,.22,"sawtooth",ae.currentTime+n),zi(900,1,.08,.12,"bandpass",ae.currentTime+n)},bad(){ae&&ei(300,180,.25,.15,"sawtooth")},moo(){if(!ae)return;let n=ae.currentTime,e=ae.createOscillator(),t=ae.createBiquadFilter(),i=ae.createGain();e.type="sawtooth",e.frequency.setValueAtTime(120,n),e.frequency.linearRampToValueAtTime(150,n+.4),e.frequency.linearRampToValueAtTime(100,n+1.2),t.type="lowpass",t.frequency.value=600,i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.12,n+.2),i.gain.linearRampToValueAtTime(0,n+1.3),e.connect(t),t.connect(i),i.connect(ar),e.start(n),e.stop(n+1.4)}},sr={};function cv(n,e,t){let i=ae.createBufferSource();i.buffer=Ta,i.loop=!0;let s=ae.createBiquadFilter();s.type=e,s.frequency.value=n,s.Q.value=t||.7;let r=ae.createGain();return r.gain.value=0,i.connect(s),s.connect(r),r.connect(ar),i.start(),{g:r,f:s}}function kE(){let n=ae.createOscillator(),e=ae.createOscillator(),t=ae.createBiquadFilter(),i=ae.createGain(),s=ae.createOscillator(),r=ae.createGain();n.type="sawtooth",e.type="square",t.type="lowpass",t.frequency.value=380,i.gain.value=0,s.frequency.value=14,r.gain.value=.4,s.connect(r);let a=ae.createGain();a.gain.value=.6,r.connect(a.gain),n.connect(t),e.connect(t),t.connect(a),a.connect(i),i.connect(ar),n.start(),e.start(),s.start(),sr.engine={o1:n,o2:e,g:i,am:s};let o=ae.createOscillator(),l=ae.createGain();o.type="sawtooth",o.frequency.value=100;let c=ae.createBiquadFilter();c.type="lowpass",c.frequency.value=300,l.gain.value=0,o.connect(c),c.connect(l),l.connect(ar),o.start(),sr.pump={g:l},sr.rain=cv(1200,"lowpass"),sr.wind=cv(400,"lowpass")}function fv(n){if(!ae||!sr.engine)return;let e=ae.currentTime,t=sr.engine,i=n.engine?.35+Math.min(1,Math.abs(n.speed)/8)*.65+(n.load?.15:0):0;if(t.o1.frequency.setTargetAtTime(38+i*55,e,.2),t.o2.frequency.setTargetAtTime(38.6+i*55,e,.2),t.am.frequency.setTargetAtTime(9+i*16,e,.2),t.g.gain.setTargetAtTime(n.engine?.09+i*.08:0,e,.25),sr.pump.g.gain.setTargetAtTime(n.pump*.05,e,.4),sr.rain.g.gain.setTargetAtTime(n.rain?.22:0,e,1),sr.wind.g.gain.setTargetAtTime(.015+n.wind*.06,e,1),n.outdoors&&Math.random()<(n.day?.04:.08))if(n.day){let s=2200+Math.random()*1800,r=2+Math.floor(Math.random()*4);for(let a=0;a<r;a++)ei(s,s*(.7+Math.random()*.6),.08+Math.random()*.06,.03,"sine",e+a*.11)}else{for(let s=0;s<6;s++)ei(4300,4200,.025,.012,"sine",e+s*.045);Math.random()<.15&&ei(300,200,.12,.03,"sine",e+.4)}n.nearCattle&&Math.random()<.002&&ft.moo()}var{ITEMS:et,CROPS:fn,TOOLS:ns,MACHINES:vn,fmtMoney:Ye,clamp:fi}=ba,De=n=>document.querySelector(n),se=()=>P,Uc=n=>`grameen_slot${n}`,Re=Object.assign({quality:1,speed:1,ui:1,musicVol:.55,sfxVol:.8,music:!0,sfx:!0,sens:1,tctl:"wheel",mini:!0,guide:!0},JSON.parse(localStorage.getItem("grameen_settings")||"{}")),or=()=>localStorage.setItem("grameen_settings",JSON.stringify(Re)),af=null,Yn="menu",Nt=null,pi=null,Je=!1,Vt=0,Be={yaw:0,pitch:.35,dist:8,mapX:60,mapZ:0,mapH:260},sf=0,rf=0,l0=-1,Ht=null,m0=null,cr="hands",xt=null,pv=0,mv=0,Gn={id:null,x:0,y:0,ox:0,oy:0},un={id:null,x:0,y:0},Ea={d:0},dn={},Rt={villagers:[],workers:[],family:null,ramulu:null,nanna:null,dog:null},Pt=()=>ir(),Ai={v:0,y:0},of={until:0};document.documentElement.style.setProperty("--ui",Re.ui);var g0=()=>({musicVol:Re.musicVol,sfxVol:Re.sfx?Re.sfxVol:0,music:Re.music,on:Re.music});function Cv(){Object.assign(Qm,g0()),e0(),or()}Object.assign(Qm,g0());ya.notify=(n,e)=>{Yn==="play"&&de(n,e)};ya.money=n=>{if(Yn!=="play")return;if(n>0)for(let t=0;t<Math.min(6,2+Math.log10(n));t++)Am("\u{1FA99}",{x:innerWidth/2+(Math.random()-.5)*160,y:innerHeight*.55},"#hud-mid .cash",t*70);let e=document.createElement("div");e.className="money "+(n>=0?"up":"down"),e.textContent=(n>=0?"+\u20B9":"\u2212\u20B9")+Ye(Math.abs(n)),De("#hud").appendChild(e),setTimeout(()=>e.remove(),1800),n>0&&ft.coin()};var Iv=()=>{hv(g0()),uv()};window.addEventListener("pointerdown",Iv,{capture:!0});window.addEventListener("keydown",Iv,{capture:!0});Zy({toast:(n,e)=>{de(n,e),ft.coin()}});Ym({say:(n,e,t,i,s)=>kc(n,e,t,i,s),toast:(n,e)=>de(n,e),changed:()=>Ri(),event:UE});Nc();function UE(n,e,t){if(t){for(let i of Um(n,e))setTimeout(()=>Pv(i),60);n==="goal"&&x.player&&!Je&&(Cs(x.player,"cheer",1.35),bi("confetti",x.player.position.x,1.6,x.player.position.z,40),ft.win(),Rt.dog&&(Rt.dog.userData.happy=2.5))}}function Pv(n){if(document.querySelector(".receipt:not(.out),.sticker-pop")){setTimeout(()=>Pv(n),700);return}ft.win();let e=document.createElement("div");e.className="sticker-pop",e.innerHTML=`<span>${n.icon}</span><div><small>New sticker!</small><b>${n.name}</b></div>`,document.body.appendChild(e),setTimeout(()=>e.classList.add("out"),2600),setTimeout(()=>e.remove(),3100)}function t0(n,e,t=0,i=null){if(n){if(um(e||"Grameen Farm"),i){let s=se();s.who=i.who,s.kidName=i.kidName,s.custom.shirt=i.shirt,s.custom.tractor=i.tractor}}else{let s=localStorage.getItem(Uc(t));if(!s)return de("No saved game in that slot.",2);$p(hm(JSON.parse(s)))}De("#menu").classList.add("hidden"),Yd(),$r=null,x.renderer?(Nr(!0),Fr(!0),ds()):(Ty(De("#c"),Re.quality),Uy(),f2(),window.addEventListener("resize",BE),requestAnimationFrame(Dv)),Yn="play",Nt=null,pi=null,Je=!1,Vt=0,Be.yaw=0,xt=null,cr="hands",De("#panel").classList.add("hidden"),De("#dialog").classList.add("hidden"),De("#work").classList.add("hidden"),OE(),x.player.position.set(se().player.x,.3,se().player.z),Rt.dog&&Rt.dog.position.set(se().player.x+1.5,0,se().player.z+1.5),x.player.rotation.y=se().player.ry,hi(x.player,null),Dc(),ms(),lr=null,l0=Ie(),Nr(!1),Fr(!1),ds(),Xr(),x0(),De("#hud").classList.remove("hidden"),De("#controls").classList.remove("hidden"),Ci(),Gi(),Oo(),n&&(af=()=>Lv()),setTimeout(()=>Bo(),400)}var n0=[["\u{1F44D}","Left thumb walks","Right thumb looks around. Pinch to come closer.","move"],["\u{1F7E1}","Follow the yellow arrows","They lead to your next job.","guide"],["\u{1F7E2}","Press the green button","It shows what you can do right here.","act"],["\u{1F3AF}","Do the work yourself","Tap, hold and swing. Good timing earns three stars!","play"],["\u{1F436}","Raju comes along","Pet him, jump about, collect stickers. Have fun!","dog"]];function Lv(n=0){let[e,t,i,s]=n0[n],r=n===n0.length-1;pi={title:"tour"},De("#dialog").innerHTML=`<div class="tour"><div class="tour-pic ${s}"><span>${e}</span><i></i></div><h2>${t}</h2><p>${i}</p><div class="dots">${n0.map((a,o)=>`<i class="${o===n?"on":""}"></i>`).join("")}</div><button class="primary jumbo" data-act="${r?"closedlg":"tour:"+(n+1)}">${r?"Let's play! \u25B6":"Next \u25B6"}</button></div>`,De("#dialog").classList.remove("hidden")}function OE(){let n=se().who||"ravi";document.body.classList.toggle("kid",Pt()),x.player.userData.who!==n&&(x.scene.remove(x.player),x.player=Ji(n==="ravi"?{}:{kid:n,shirt:16777215,lower:2051742,skin:10251077}),x.player.userData.who=n,x.scene.add(x.player))}function Dc(){let n=se().custom,e={shirt:Eo[n.shirt%Eo.length],lower:Ao[n.lower%Ao.length][1],lowerIdx:n.lower%Ao.length,towelIdx:n.towel%_c.length};Pt()?(Rs(x.player,{shirt:e.shirt}),Rs(x.tractor.userData.driver,{...e,shirt:2001125}),Rs(Rt.nanna,{...e,shirt:2001125})):(Rs(x.player,e),Rs(x.tractor.userData.driver,e)),x.tractorMat.color.set(Lo[n.tractor%Lo.length]),Cy(n.walls),Ry(n.sign||se().name)}function BE(){Ay(innerWidth,innerHeight)}function Nc(){Yd(),Sa(),x.renderer&&Tm(null,null,0),document.body.classList.remove("kid"),Yn="menu",De("#drivepad").classList.add("hidden"),document.body.classList.remove("wheelpad"),De("#hud").classList.add("hidden"),De("#controls").classList.add("hidden"),De("#toolbar").classList.add("hidden"),De("#work").classList.add("hidden");let n=[0,1,2,3].map(e=>{let t=localStorage.getItem(Uc(e));if(!t)return null;try{let i=JSON.parse(t);return{i:e,name:i.name,date:_i(Math.floor(i.min/1440)),cash:i.cash}}catch{return null}}).filter(Boolean);De("#menu").classList.remove("hidden"),De("#menu").innerHTML=`<div class="title"><h1>GRAMEEN</h1><h2>The Farm Life Simulator</h2><p class="te">\u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C40\u0C23\u0C4D \u2013 \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C1C\u0C40\u0C35\u0C3F\u0C24\u0C02</p><p class="tag">Build Your Land. Grow Your Legacy.</p><p class="blurb"><b>Matti Bidda \u2013 Son of the Soil.</b> Ravi left his IT job in Hyderabad and came home. Appa's 13 acres, a leased canal field, a \u20B93 lakh loan, old Ramulu by the shed and Amma's blessings. Can you make the land pay again?</p></div>
  <div class="menucard">
    ${n.length?`<h3>Continue</h3>${n.map(e=>`<button class="big" data-act="load:${e.i}">${e.i===0?"Autosave":"Slot "+e.i}: ${Kt(e.name)}<small>${e.date} \xB7 \u20B9${Ye(e.cash)}</small></button>`).join("")}`:""}
    <button class="big primary jumbo" data-act="setup">\u{1F331} New farm</button>
    <h3>Graphics</h3>
    <div class="row">${["Low","Medium","High"].map((e,t)=>`<button class="${Re.quality===t?"on":""}" data-act="quality:${t}">${e}</button>`).join("")}</div>
    <h3>Music & sound</h3>
    <div class="row"><button class="${Re.music?"on":""}" data-act="audio:music">\u{1F3B5} Music ${Re.music?"ON":"OFF"}</button><button class="${Re.sfx?"on":""}" data-act="audio:sfx">\u{1F50A} Sounds ${Re.sfx?"ON":"OFF"}</button></div>
    <p class="small">Low = fastest, no shadows. High = shadows from every tree. Music: Telangana folk-style flute and dappu, played live.</p>
  </div>`}var GE=new Ul;function Dv(){requestAnimationFrame(Dv);let n=Math.min(.05,GE.getDelta()),e=performance.now()/1e3;if(Yn==="play"){let t=Nt||pi;if(!t){if(sf+=n*Re.speed,sf>=1){let a=Math.floor(sf);sf-=a,Jn(a),kv(a)}Vt===2?e2():Je?KE(n):VE(n,e),xt&&c2(n,e),l2(),Pt()&&(se().player.energy=Math.max(35,se().player.energy),se().player.food=Math.max(35,se().player.food))}$E(n,e),XE(n,e),Sm(n,e),YE(e),p2(n,e),rf+=n,Ie()!==l0&&(l0=Ie(),Nr(!1),Fr(!1),Oc()),rf>1.5&&!pi&&!Nt&&!xt&&Bo(),rf>1.5&&(rf=0,ds(),Nr(!1),Fr(!1),Xr(),x0(),Ri(),zc(),!t&&!xt&&ts()),Vt!==2&&QE(n);let i=Vt===2?{x:Be.mapX,z:Be.mapZ}:Je?x.tractor.position:x.player.position;x.focus&&(Vt===0?x.focus.value.set(i.x,Je?1.2:.4,i.z):x.focus.value.copy(x.camera.position));let s=od(Math.floor(qn()))>0,r=xm(n,i,s,x.camera.position);x.inside=ps(x.player.position)&&!Je,x.roof.visible=!(x.inside&&Vt!==2),pi||(x.tvOn=!1),zE(r,s)}else if(x.renderer){Sm(n,e);let t=e/25;x.camera.position.set(60+Math.cos(t)*150,55,40+Math.sin(t)*150),x.camera.lookAt(60,0,40),xm(n,{x:60,z:40},!1,x.camera.position)}x.renderer&&Ey()}var ps=n=>n.x>-12&&n.x<12&&n.z>-8&&n.z<8;function zE(n,e){let t=qn();dv(t>=5&&t<17?gc()?"festival":"day":t>=17&&t<20.5?"evening":"night");let i=Je?x.tractor.position:x.player.position,s=0;for(let r of["palm","mos"])if(Ir(r)){let a=x.anchors[`pump_${r}`],o=Math.hypot(a.x-i.x,a.z-i.z);s=Math.max(s,fi(1-o/40,0,1))}fv({engine:Je,speed:Math.abs(Bt),load:se().tractor.lowered,pump:s,rain:e,wind:fi(se().weather.wind/60,0,1),day:n>.5,outdoors:!ps(i),nearCattle:Math.hypot(i.x+24,i.z+20)<15})}function x0(){if(x.valveWheels)for(let[n,e]of Object.entries(x.valveWheels))e.material.color.set(hf(n)?3054906:13840175)}var HE=[[-12.2,7.8,-1.2,8.2],[1.2,7.8,12.2,8.2],[-12.2,-8.2,-7.2,-7.8],[-4.8,-8.2,-1.2,-7.8],[1.2,-8.2,12.2,-7.8],[-12.2,-8.2,-11.8,8.2],[11.8,-8.2,12.2,.8],[11.8,3.2,12.2,8.2],[-27.2,-6.2,-16.8,-5.8],[-27.2,5.8,-16.8,6.2],[-27.2,-6.2,-26.8,6.2],[-12,-.1,-6.5,.1],[-4.5,-.1,-2.9,.1],[-3.12,0,-2.88,8],[4.88,-8,5.12,-2],[-10.6,4,-8.4,7],[-10.2,.1,-8.8,.8],[-2.1,-6.1,-1.1,-3.5],[4.3,-5.9,5,-3.7],[-2.9,5.8,-2.3,7.2],[5.2,6.9,12,8],[7.6,2.9,9.2,3.9],[10.9,.7,11.7,1.6],[8.7,-2.65,10.3,-1.9],[11.2,-6.4,11.8,-4.6]];function cf(n,e){for(let t of HE)if(n>t[0]-.3&&n<t[2]+.3&&e>t[1]-.3&&e<t[3]+.3)return!0;return!1}function Nv(){let n=Gn.x,e=Gn.y;return(dn.KeyW||dn.ArrowUp)&&(e=1),(dn.KeyS||dn.ArrowDown)&&(e=-1),(dn.KeyA||dn.ArrowLeft)&&(n=-1),(dn.KeyD||dn.ArrowRight)&&(n=1),[n,e]}function VE(n,e){let[t,i]=Nv(),s=Math.min(1,Math.hypot(t,i)),r=x.player;if(xt&&s>.3&&(Sa(),xt=null,De("#work").classList.add("hidden"),hi(r,cr),de("Stopped working.",0),ts()),(Ai.v||Ai.y>0)&&(Ai.v-=17*n,Ai.y+=Ai.v*n,Ai.y<=0&&(Ai.y=0,Ai.v=0,bi("dust",r.position.x,.1,r.position.z,8),ft.step(!1))),!xt){if(s>.08){let a=s>.85||dn.ShiftLeft,o=!Pt()&&se().player.energy<8,l=(a?6.5:3.2)*(o?.5:1)*s,c=Math.sin(Be.yaw),h=Math.cos(Be.yaw),u=-c*i+h*t,d=-h*i-c*t,f=Math.hypot(u,d)||1,p=r.position.x+u/f*l*n,M=r.position.z+d/f*l*n;cf(p,r.position.z)||(r.position.x=fi(p,-340,620)),cf(r.position.x,M)||(r.position.z=fi(M,-330,330));let g=Math.atan2(u,d)-r.rotation.y;g=Math.atan2(Math.sin(g),Math.cos(g)),r.rotation.y+=g*Math.min(1,n*12),pv+=n,Be.run=a,ui(r,a?"run":"walk",pv,.75+s*.25),e-mv>(a?.28:.42)&&(mv=e,ft.step(ps(r.position)),a&&!ps(r.position)&&bi("dust",r.position.x,.06,r.position.z,3))}else Be.run=!1,ui(r,"idle",e);r.position.y=(ps(r.position)?.3:0)+Ai.y,se().player.x=r.position.x,se().player.z=r.position.z,se().player.ry=r.rotation.y}}function Fv(){Yn!=="play"||Nt||pi||Je||xt||Ai.y>0||Vt===2||(Ai.v=5.4,Ai.y=.01,ft.hop(),gt("hop"))}function $E(n,e){let t=Rt.dog;if(!t)return;let i=t.userData,s=Je?{x:se().tractor.x-3,z:se().tractor.z-4}:x.player.position,r=s.x-t.position.x,a=s.z-t.position.z,o=Math.hypot(r,a);if(o>45){t.position.set(s.x-5,0,s.z-5);return}if(i.happy>0){i.happy-=n,Ed(t,"happy",e);return}if(i.chase=i.chase?o>2:o>3.4,i.chase){let l=Math.min(8.8,1.2+o*1.15);t.position.x+=r/o*l*n,t.position.z+=a/o*l*n;let c=Math.atan2(r,a)-t.rotation.y;t.rotation.y+=Math.atan2(Math.sin(c),Math.cos(c))*Math.min(1,n*9),i.still=0,Ed(t,l>3.5?"run":"walk",e)}else i.still=(i.still||0)+n,Ed(t,i.still>3?"sit":"idle",e);t.position.y=ps(t.position)?.3:0}var gv={pole:"Nanna cuts with the sharp pole. You tell him when!",sickle:"Nanna holds the sharp sickle. You tell him when!",sprayer:"Nanna sprays the medicine. Stay back and never touch it!"};function WE(n){let e=Rt.nanna,t=x.player;e.visible=!0,of.until=1/0,hi(e,n);let i=t.rotation.y;e.position.set(t.position.x+Math.sin(i)*.2,0,t.position.z+Math.cos(i)*.2),t.position.x-=Math.sin(i)*1.7-Math.cos(i)*1,t.position.z-=Math.cos(i)*1.7+Math.sin(i)*1}function XE(n,e){let t=Rt.nanna;if(!t||!t.visible)return;let i=performance.now()/1e3;if(!(xt&&xt.adult)){if(of.until===1/0&&(of.until=i+1.6,hi(t,null),Cs(t,"wave",1.5)),i>of.until){t.visible=!1;return}ui(t,"idle",e)}}var xv=(n,e)=>{let t=null,i=1e9;for(let s of n){let r=(s.x-e.x)**2+(s.z-e.z)**2;r<i&&(i=r,t=s)}return t},Go=null,yv=0;function qE(){let n=se(),e=Je?x.tractor.position:x.player.position,t=x.anchors,i=(h,u)=>t[h]&&{x:t[h].x,z:t[h].z,y:u||2.7},s=zr(),r=s&&s.goals.find(h=>!Hr(h).done&&h.ev)||Oo().list.find(h=>h.n<h.need);if(!r)return null;let a=(h,u)=>{let d=xv(h,e);return d&&{x:d.x,z:d.z,y:u}},o=()=>n.carry.water>=15?a(s&&s.id==="water"?n.mos:n.mos.filter(h=>h.moisture<.6),3.4)||a(n.mos,3.4):a([t.tap_house,t.cistern_mos,t.cistern_palm].filter(Boolean),2.4),l=h=>{let u=n.plots.filter(h),d=xv(u.map(f=>({x:f.x+Yt/2,z:f.z+Yt/2})),e);return d&&{...d,y:3}},c=h=>_a()>1||At("ffb")+At("mosambi_a")<1?i(h,4):n.tractor.hitch==="trailer"?i("store"):Je?i("rack"):{x:x.tractor.position.x,z:x.tractor.position.z,y:3.6};switch(r.ev){case"pooja":return{...i("pooja",2.5),base:.3};case"eat":return{...i("stove",2.5),base:.3};case"talk_ramulu":case"assign_ramulu":{let h=Rt.ramulu.position;return{x:h.x,z:h.z,y:2.6}}case"pick_mos":return a(n.mos.filter(Es),3.4);case"cut_ffb":return a(n.palms.filter(h=>h.ripe.length),3.6);case"load_trailer":return n.tractor.hitch==="trailer"?i("store"):Je?i("rack"):{x:x.tractor.position.x,z:x.tractor.position.z,y:3.6};case"sell_ffb":return c("opc");case"sell_mos":case"sell_any":return c("fruit");case"sell_crop":return c("yard");case"chai":return i("chai",3.5);case"pump_on":return a([t.pump_mos,t.pump_palm],3);case"valve":return a(Object.keys(t).filter(h=>h.startsWith("valve_")).map(h=>t[h]),2.2);case"water_tree":return o();case"weed":return a(n.mos.filter(h=>h.weeds>5),3.4);case"fert_tree":return n.carry.fert.kg>0?a(n.mos,3.4):i("store");case"advice":case"take_job":return i("vedika",4);case"buy_input":return i("fert",4);case"rent_mach":return i("dealer",4);case"milk":return i("cattle");case"dig":case"plough":return l(h=>h.owner!=="nbr"&&hs(h)<.95&&h.stage!=="Growing"&&h.stage!=="Ready");case"sow":return l(h=>h.owner!=="nbr"&&hs(h)>0&&Cr(h)<1&&h.stage!=="Ready");case"reap":return l(h=>h.owner!=="nbr"&&h.stage==="Ready");case"job_done":{let h=n.jobs.find(u=>u.taken);return h?l(u=>u.id===h.plot):i("vedika",4)}default:return null}}function YE(n){n-yv>.4&&(yv=n,Go=Re.guide&&Vt!==2?qE():null);let e=Je?x.tractor.position:x.player.position,t=Go&&Math.hypot(Go.x-e.x,Go.z-e.z)<2.2;Tm({x:e.x,z:e.z},Go&&!t&&!xt&&!pi?Go:null,n)}var Bt=0,Ft={steer:0,gas:!1,brake:!1,cruise:!1,cruiseV:0,wheelId:null,a0:0,s0:0};function c0(){let n=Yn==="play"&&Je&&Vt!==2&&Re.tctl==="wheel";if(document.body.classList.toggle("wheelpad",n),De("#drivepad").classList.toggle("hidden",!n),!n)return;let e=se().tractor,t=e.hitch&&e.hitch!=="trailer";De("#lowerbtn").classList.toggle("hidden",!t),De("#lowerbtn").classList.toggle("on",!!e.lowered),De("#lowerbtn").innerHTML=t?e.lowered?`\u2B06 Raise<small>${vn[e.hitch].name.split(" ")[0]}</small>`:`\u2B07 Lower<small>${vn[e.hitch].name.split(" ")[0]}</small>`:"",De("#cruisebtn").classList.toggle("on",Ft.cruise)}function i0(n){let e=De("#wheel").getBoundingClientRect();return Math.atan2(n.clientY-(e.top+e.height/2),n.clientX-(e.left+e.width/2))}function jE(){let n=De("#wheel");n.addEventListener("pointerdown",t=>{t.stopPropagation(),Ft.wheelId=t.pointerId,Ft.a0=i0(t),Ft.s0=Ft.steer;try{n.setPointerCapture(t.pointerId)}catch{}}),n.addEventListener("pointermove",t=>{if(t.pointerId!==Ft.wheelId)return;let i=i0(t)-Ft.a0;i=Math.atan2(Math.sin(i),Math.cos(i)),Ft.steer=fi(Ft.s0+i/(Math.PI*.75),-1,1),Math.abs(i)>1.2&&(Ft.a0=i0(t),Ft.s0=Ft.steer)});let e=t=>{t.pointerId===Ft.wheelId&&(Ft.wheelId=null)};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e);for(let t of document.querySelectorAll("[data-pedal]")){let i=t.dataset.pedal,s=r=>{Ft[i]=r,t.classList.toggle("on",r)};t.addEventListener("pointerdown",r=>{r.preventDefault(),s(!0);try{t.setPointerCapture(r.pointerId)}catch{}});for(let r of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(r,()=>s(!1))}}jE();location.hash==="#debug"&&(window.__g={G:ba,W:x,drv:Ft,keys:dn,runAction:n=>_0(n),people:Rt,ST:jm,cam:Be,MG:km,SB:Gm,settings:Re});function KE(n){let e=se().tractor,[t,i]=Nv(),s=e.lowered&&e.hitch?vn[e.hitch].speed:e.hitch==="trailer"?7:8.5,r=dn.KeyW||dn.KeyS||dn.KeyA||dn.KeyD||dn.ArrowUp||dn.ArrowDown||dn.ArrowLeft||dn.ArrowRight;Re.tctl==="wheel"&&!r?(Ft.wheelId===null&&(Ft.steer*=Math.exp(-n*2.5)),t=Ft.steer,e.fuel<=0&&(Ft.gas=!1,Ft.cruise=!1),Ft.brake?(Ft.cruise=!1,Bt>.3?Bt=Math.max(0,Bt-n*7):Bt+=(-.45*s-Bt)*Math.min(1,n*1.2)):Ft.gas?(Bt+=(s-Bt)*Math.min(1,n*.9),Ft.cruise&&(Ft.cruiseV=Bt)):Ft.cruise?Bt+=(Math.min(Ft.cruiseV,s)-Bt)*Math.min(1,n*1.5):Bt*=Math.exp(-n*.9)):(e.fuel<=0&&(i=0),Bt+=(i*s-Bt)*Math.min(1,n*(Math.abs(i)>.05?1.2:2.5)),dn.Space&&(Bt*=.85)),e.ry-=Bt*Math.tan(t*.62)/2.4*n;for(let c of x.tractor.userData.steer)c.rotation.y=-t*.55;if(Re.tctl==="wheel"){let c=De("#wheel");c&&(c.style.transform=`rotate(${t*135}deg)`)}let a=e.x+Math.sin(e.ry)*Bt*n,o=e.z+Math.cos(e.ry)*Bt*n;cf(a,o)?Bt=0:(e.x=fi(a,-340,620),e.z=fi(o,-330,330)),ms();for(let c of x.tractor.userData.wheels)c.rotation.x+=Bt*n/.8;let l=x.tractor.userData.driver;ui(l,"drive",performance.now()/1e3,1,{steer:t}),Math.abs(Bt)>2&&Math.random()<.25&&!cf(e.x,e.z)&&bi("dust",e.x-Math.sin(e.ry)*1.4+(Math.random()<.5?.9:-.9),.1,e.z-Math.cos(e.ry)*1.4,2),e.lowered&&e.hitch&&(wa.a=Math.max(wa.a,Math.min(.05,Math.abs(Bt)*.012))),x.player.position.set(e.x,-50,e.z),se().player.x=e.x-Math.cos(e.ry)*2,se().player.z=e.z+Math.sin(e.ry)*2,e.lowered&&e.hitch&&Math.abs(Bt)>.4&&JE()}function kv(n){if(!Je)return;let e=se().tractor,t=(Math.abs(Bt)>.3?e.lowered&&e.hitch?vn[e.hitch].fuel:.06:.015)*n*(1-Fi.bonus("fuel")),i=e.fuel;e.fuel=Math.max(0,e.fuel-t),e.fuel===0&&i>0&&de("Tractor is out of diesel! Refuel at the farm drums or the petrol bunk.",3)}function ms(){let n=se().tractor;x.tractor.position.set(n.x,0,n.z),x.tractor.rotation.y=n.ry;for(let[e,t]of Object.entries(x.tractor.userData.impl))t.visible=n.hitch===e,e!=="trailer"&&e!=="harvester"&&(t.position.y=n.lowered?-.2:.3);x.tractor.userData.driver.visible=Je;for(let[e,t]of Object.entries(x.parked))t.visible=n.hitch!==e&&xa(e)}function ZE(){let n=se().tractor,e=n.hitch==="harvester"?-2.8:2.6;return{x:n.x-Math.sin(n.ry)*e,z:n.z-Math.cos(n.ry)*e}}function Uv(n,e){for(let t of se().plots){if(n<t.x||n>t.x+Yt||e<t.z||e>t.z+Yt)continue;let i=Yt/8,s=Math.floor((n-t.x)/i),r=Math.floor((e-t.z)/i);return s<0||s>7||r<0||r>7?null:{p:t,k:r*8+s}}return null}var vv=0;function JE(){let n=se().tractor,e=n.hitch,t=ZE(),i=performance.now(),s=(o,l=2)=>{i-vv>4e3&&(vv=i,de(o,l))};if(!xa(e))return n.lowered=!1,ms(),s(`The ${vn[e].name} rental is over. Rent again at the showroom or buy it.`);let r=Uv(t.x,t.z),a=!1;if(Math.random()<.5&&e!=="sprayer"&&Dy(t.x,t.z),r){let{p:o,k:l}=r;if(e==="cultivator"||e==="rotavator"){let c=dc(o,l,e==="rotavator"?2:1);c==="crop"?s(`${o.name} has a standing crop \u2013 raise the implement!`):c||(a=!0,gt("plough"),hs(o)>=.8&&!o._told&&(o._told=!0,de(`${o.name}: ploughed \u2013 ready to sow.`,1)))}else if(e==="seeddrill"){let c=n.hopper;if(!c.crop||c.kg<=0)s("The seed drill hopper is empty \u2013 fill it at the store.");else{let h=yd(o,l,c.crop),u=xd(fn[c.crop]);!h&&c.kg+1e-6>=u?(c.kg-=u,vd(o,l,c.crop),a=!0,gt("sow")):h&&h!=="Already sown."&&s(h)}}else if(e==="sprayer"){let c=n.boom;!c.chem||c.L<6?s("The boom sprayer tank is empty \u2013 fill it at the store."):(o.stage==="Growing"||o.stage==="Ready")&&o.sown[l]&&(o._spr=o._spr||[],o._spr[l]!==Ie()&&(o._spr[l]=Ie(),c.L-=6,_d(o)))}else e==="harvester"&&(fc(o,l)>=0?(a=!0,gt("reap")):o.stage==="Growing"&&s(`${o.name} is not ready yet (${Cn(o.growth)} grown).`));if(a){ds();let c=Sd();c&&(gt("job_done"),de(`Job done! ${c.who} paid \u20B9${Ye(c.reward)}.`,1))}}if(e==="sprayer"&&n.boom.chem&&n.boom.L>=3){for(let o of y0(t.x,t.z,4.5))if(o.obj._boom!==Ie()&&(o.obj._boom=Ie(),n.boom.L-=3,em(o.obj,o.kind==="palm",n.boom.chem),n.boom.L<3))break}}var _v=new I;function QE(n){var m,g;dn.KeyQ&&(Be.yaw+=n*1.8),dn.KeyZ&&(Be.yaw-=n*1.8);let e=Je?x.tractor.position:x.player.position;if(Vt===1){let y=Je?2.6:(ps(e)?.3:0)+(Pt()?1.15:1.7)+Ai.y;x.camera.position.set(e.x,y,e.z),x.camera.lookAt(e.x-Math.sin(Be.yaw)*Math.cos(Be.pitch-.3),y-Math.sin(Be.pitch-.3),e.z-Math.cos(Be.yaw)*Math.cos(Be.pitch-.3)),x.player.visible=!1;return}if(x.player.visible=!Je,Je&&un.id===null){let y=se().tractor.ry+Math.PI-Be.yaw;y=Math.atan2(Math.sin(y),Math.cos(y)),Be.yaw+=y*Math.min(1,n*1.5)}Be.zoom=((m=Be.zoom)!=null?m:1)+((xt?.72:1)-((g=Be.zoom)!=null?g:1))*(1-Math.exp(-n*3));let t=(Je?1.7:Pt()?.78:1)*Be.dist*Be.zoom*(ps(e)?.75:1),i=(y,b)=>x.roofs.find(_=>y>_.x0-.4&&y<_.x1+.4&&b>_.z0-.4&&b<_.z1+.4),s=i(e.x,e.z),r=y=>[e.x+Math.sin(Be.yaw)*Math.cos(Be.pitch)*y,1.6+Math.sin(Be.pitch)*y,e.z+Math.cos(Be.yaw)*Math.cos(Be.pitch)*y],[a,o,l]=r(t);for(let y=0;y<12;y++){let b=i(a,l);if(!b||b===s||o>b.y+6)break;t*=.8,[a,o,l]=r(t)}if(s&&(o=Math.min(o,s.y-.5)),ps(e)&&!Je){let y=Math.min(1,...[[a,e.x,-11.5,11.5],[l,e.z,-7.5,7.5]].map(([b,_,E,A])=>b<E?(E-_)/(b-_):b>A?(A-_)/(b-_):1));y<1&&(a=e.x+(a-e.x)*y,l=e.z+(l-e.z)*y,o=Math.min(o,2.6))}if(xt&&un.id===null&&xt.tree){if(xt.view==null){let b=xt.tree.obj,_=Math.atan2(e.x-b.x,e.z-b.z);xt.view=_;let E=-1e9;for(let A of[.75,-.75,1.2,-1.2,.3,-.3]){let v=e.x+Math.sin(_+A)*t,T=e.z+Math.cos(_+A)*t,L=-Math.abs(A)*.3;for(let C of y0(v,T,4))C.obj!==b&&(L-=4-Math.hypot(C.obj.x-v,C.obj.z-T));L>E&&(E=L,xt.view=_+A)}}let y=xt.view-Be.yaw;Be.yaw+=Math.atan2(Math.sin(y),Math.cos(y))*(1-Math.exp(-n*3.5)),Be.pitch+=(.3-Be.pitch)*(1-Math.exp(-n*2))}let c=1-Math.exp(-n*9),h=1-Math.exp(-n*12),u=Je?Bt:0,d=Pt()&&!Je?1:1.4;x.camera.position.lerp(_v.set(a,o,l),c),(!Be.look||Be.look.distanceTo(e)>30)&&(Be.look=new I(e.x,d,e.z),x.camera.position.set(a,o,l)),Be.look.lerp(_v.set(e.x+Math.sin(se().tractor.ry)*u*.25,d+Ai.y*.4+(ps(e)?.2:0),e.z+Math.cos(se().tractor.ry)*u*.25),h);let f=wa.a,p=performance.now()/1e3;f>.002&&(x.camera.position.x+=Math.sin(p*61)*f*.35,x.camera.position.y+=Math.sin(p*53+1)*f*.35),x.camera.lookAt(Be.look);let M=55+(Be.run&&!Je?4:0)+(Je?Math.min(6,Math.abs(Bt)*.6):0)-(xt?4:0);Math.abs(x.camera.fov-M)>.05&&(x.camera.fov+=(M-x.camera.fov)*(1-Math.exp(-n*4)),x.camera.updateProjectionMatrix())}function e2(){x.camera.position.set(Be.mapX,Be.mapH,Be.mapZ+Be.mapH*.25),x.camera.lookAt(Be.mapX,0,Be.mapZ),x.player.visible=!Je}window.addEventListener("keydown",n=>{if(n.target.tagName!=="INPUT"){if(Fm(n.code)){n.preventDefault();return}if(dn[n.code]=!0,Yn==="play"&&(n.code==="Escape"&&Gv(),!(Nt||pi))){if(n.code==="KeyE"&&Ht&&!xt){let e=jv(Ht),t=e.find(i=>i.cls.includes("primary"))||e[0];t&&_0(t.id)}if(n.code==="Space"&&!Je&&Fv(),n.code==="KeyF"&&h0(),n.code==="KeyR"&&Je&&Kv(),n.code==="KeyC"&&zv(),n.code==="KeyM"&&Gc(),n.code==="Tab"&&(n.preventDefault(),p0("overview")),/^Digit[1-9]$/.test(n.code)){let e=$v(),t=+n.code.slice(5)-1;e[t]&&Fc(e[t])}}}});window.addEventListener("keyup",n=>{dn[n.code]=!1});window.addEventListener("wheel",n=>{Yn!=="play"||Nt||pi||(Vt===2?Be.mapH=fi(Be.mapH*(1+n.deltaY*.001),40,600):Be.dist=fi(Be.dist*(1+n.deltaY*.001),2.5,40))},{passive:!0});var Bc=()=>De("#touch");function t2(n){if(Yn!=="play"||Nt||pi)return;let e=n.clientX,t=n.clientY;Vt!==2&&e<innerWidth*.4&&Gn.id===null&&!(Je&&Re.tctl==="wheel")?(Gn.id=n.pointerId,Gn.ox=e,Gn.oy=t,Gn.x=Gn.y=0,Bv(e,t,0,0)):un.id===null?(un.id=n.pointerId,un.x=e,un.y=t,un.sx=e,un.sy=t,un.t=performance.now()):(Ea.d=Math.hypot(e-un.x,t-un.y),Ea.id=n.pointerId);try{Bc().setPointerCapture(n.pointerId)}catch{}}function n2(n){if(n.pointerId===Gn.id){let e=60*Re.ui,t=(n.clientX-Gn.ox)/e,i=(n.clientY-Gn.oy)/e,s=Math.hypot(t,i);s>1&&(t/=s,i/=s),Gn.x=t,Gn.y=-i,Bv(Gn.ox,Gn.oy,t*e,i*e)}else if(n.pointerId===un.id){let e=n.clientX-un.x,t=n.clientY-un.y;if(un.x=n.clientX,un.y=n.clientY,Vt===2){let i=Be.mapH/innerHeight*1.2;Be.mapX-=e*i,Be.mapZ-=t*i}else Be.yaw-=e*.006*Re.sens,Be.pitch=fi(Be.pitch+t*.004*Re.sens,-.2,1.35)}else if(n.pointerId===Ea.id){let e=Math.hypot(n.clientX-un.x,n.clientY-un.y),t=Ea.d/Math.max(20,e);Ea.d=e,Vt===2?Be.mapH=fi(Be.mapH*t,40,600):Be.dist=fi(Be.dist*t,2.5,40)}}function Ov(n){n.pointerId===Gn.id&&(Gn.id=null,Gn.x=Gn.y=0,De("#joy").style.display="none"),n.pointerId===un.id&&(un.id=null,Vt===2&&Math.hypot(n.clientX-un.sx,n.clientY-un.sy)<8&&performance.now()-un.t<400&&s2(n.clientX,n.clientY)),n.pointerId===Ea.id&&(Ea.id=null)}function Bv(n,e,t,i){let s=De("#joy");s.style.display="block",s.style.left=n+"px",s.style.top=e+"px",De("#knob").style.transform=`translate(${t}px,${i}px)`}Bc().addEventListener("pointerdown",t2);Bc().addEventListener("pointermove",n2);Bc().addEventListener("pointerup",Ov);Bc().addEventListener("pointercancel",Ov);document.addEventListener("click",n=>{let e=n.target.closest("[data-act]");!e||e.disabled||(n.preventDefault(),ft.click(),_0(e.dataset.act,e))});document.addEventListener("input",n=>{qy(n.target),n.target.id==="loanamt"&&I2();let e=n.target.dataset.set;e&&(Re[e]=+n.target.value,Cv())});window.grameenBack=Gv;function Gv(){return Yn!=="play"?!1:pi?(Vo(),!0):Nt?(lf(),!0):xt?(v0(),!0):Vt===2?(Gc(),!0):!1}function Gc(){if(Vt===2)Vt=0,m0=null,x.ring.visible=!1;else{Vt=2;let n=Je?x.tractor.position:x.player.position;Be.mapX=n.x,Be.mapZ=n.z,Be.mapH=230}Ci()}function zv(){if(Vt===2)return Gc();Vt=Vt===0?1:0,Ri()}var bv=new kl,i2=new Li(new I(0,1,0),0);function s2(n,e){bv.setFromCamera(new he(n/innerWidth*2-1,-(e/innerHeight)*2+1),x.camera);let t=new I;if(!bv.ray.intersectPlane(i2,t))return;let i=Vv(t.x,t.z,4.5);m0=i,i?(x.ring.visible=!0,x.ring.position.set(i.obj.x,.15,i.obj.z)):x.ring.visible=!1,ts()}var Hv=[["Farmhouse",2,-13],["Garage / tractor",23.5,-7.5],["Stores",-13,-3],["Cattle shed",-24,-19],["Mosambi orchard",50,-10],["Mosambi pump",172,-10],["Oil palm",0,52],["Oil palm pump",190,50],["Leased land",-30,-100],["Neighbour fields",-100,-56],["Village",345,-58,Math.PI/2],["Rythu Vedika",436,-58,Math.PI/2]];function r2(n){let[e,t,i,s=0]=Hv[n],r=Je?x.tractor.position:x.player.position,a=Math.hypot(t-r.x,i-r.z),o=Math.round(a/(Je?6:1.3)/60)+1;if(Jn(o),Je){let l=se().tractor;l.x=t,l.z=i-4,s&&(l.ry=-Math.PI/2),ms(),kv(o)}else x.player.position.set(t,0,i);se().player.x=t,se().player.z=i,Be.yaw=Je?se().tractor.ry+Math.PI:s,Gc(),de(`Travelled to ${e} (${o} min).`,0)}var $r=null;function a2(n){if(!$r){$r={};for(let e of se().palms){let t=Math.round((e.z-60)/7.8);($r[t]=$r[t]||[]).push(e)}}return[...$r[n-1]||[],...$r[n]||[],...$r[n+1]||[]]}function y0(n,e,t){let i=[];for(let s of se().mos)(s.x-n)**2+(s.z-e)**2<t*t&&i.push({kind:"mos",obj:s});for(let s of a2(Math.round((e-60)/7.8)))(s.x-n)**2+(s.z-e)**2<t*t&&i.push({kind:"palm",obj:s});return i}function Vv(n,e,t){let i=null,s=t*t;for(let r of y0(n,e,t)){let a=(r.obj.x-n)**2+(r.obj.z-e)**2;a<s&&(s=a,i=r)}return i}var o2=["fruit","opc","yard","fuel","rack","diesel","store","dealer","kirana"];function l2(){if(Vt===2){Ht=m0,kd(null);return}let n=Je?x.tractor.position:x.player.position,e=null,t=1e9,i=a=>{var o;return a?a.kind+(a.obj&&(a.obj.id||""))+((o=a.k)!=null?o:"")+(a.id||""):""};if(Je){for(let[l,c]of Object.entries(x.anchors)){let h=Math.hypot(c.x-n.x,c.z-n.z);h<11&&h<t&&o2.includes(l)&&(t=h,e={kind:"anchor",id:l,obj:c})}let a=e||{kind:"tractor"},o=i(a)!==i(Ht);Ht=a,x.ring.visible=!1,kd(null),o&&ts();return}for(let[a,o]of Object.entries(x.anchors)){let l=Math.hypot(o.x-n.x,o.z-n.z);l<2.6&&l<t&&(t=l,e={kind:"anchor",id:a,obj:o})}if(Rt.family){let a=Rt.family.position,o=Math.hypot(a.x-n.x,a.z-n.z);o<2.4&&o<t&&(t=o,e={kind:"family",obj:Rt.family})}if(Rt.ramulu){let a=Rt.ramulu.position,o=Math.hypot(a.x-n.x,a.z-n.z);o<2.4&&o<t&&(t=o,e={kind:"ramulu",obj:Rt.ramulu})}if(Rt.dog&&!xt){let a=Rt.dog.position,o=Math.hypot(a.x-n.x,a.z-n.z);!e&&o<1.5&&Rt.dog.userData.still>1.2&&(t=o,e={kind:"dog",obj:Rt.dog})}let s=Math.hypot(x.tractor.position.x-n.x,x.tractor.position.z-n.z);if(s<3.5&&s<t&&(t=s,e={kind:"tractor",obj:x.tractor}),(!e||e.kind==="dog")&&(e=Vv(n.x,n.z,3.2)||e),!e){let a=Uv(n.x,n.z);a&&(e={kind:"tile",obj:a.p,k:a.k})}let r=i(e)!==i(Ht);xt&&r||(Ht=e,Ht&&(Ht.kind==="mos"||Ht.kind==="palm")?(x.ring.visible=!0,x.ring.position.set(Ht.obj.x,.12,Ht.obj.z)):x.ring.visible=!1,kd(Ht&&Ht.kind==="tile"?Ht.obj:null,Ht&&Ht.k),r&&!xt&&ts())}var $v=()=>Object.keys(ns).filter(n=>se().tools[n]);function Fc(n){cr=n,hi(x.player,n==="hands"?null:n),zc(),ts()}function qr(n){let e=se().carry;return n==="can"?`${e.water.toFixed(0)} L`:n==="bag"?e.fert.id?`${e.fert.kg.toFixed(1)}kg ${et[e.fert.id].name.split(" ")[0]}`:"empty":n==="seedbag"?e.seed.crop?`${e.seed.kg.toFixed(1)} ${fn[e.seed.crop].name}`:"empty":n==="sprayer"?e.spray.chem?`${e.spray.L.toFixed(0)} L`:"empty":""}function zc(){Yn==="play"&&(De("#toolbar").classList.toggle("hidden",Je||Vt===2),u0("#toolbar",$v().map(n=>`<button class="tool ${cr===n?"on":""}" data-act="tool:${n}" title="${ns[n].name}"><span>${ns[n].icon}</span><small>${qr(n)||ns[n].name.split(" ")[0]}</small></button>`).join("")))}function Rn(n,e,t,i,s,r,a){let o=se(),l=nv(tv(t,n));if(e*=l.t,i=Math.round(i*l.t),s*=l.e,!Pt()&&o.player.energy<s){de("!You are too tired. Eat a meal, have chai or sleep.",2);return}let c=Pt()&&!!gv[t];Ht&&Ht.obj&&Ht.obj.x!=null&&(x.player.rotation.y=Math.atan2(Ht.obj.x-x.player.position.x,Ht.obj.z-x.player.position.z)),c?(hi(x.player,null),WE(t)):t&&ns[t]&&t!=="hands"?hi(x.player,t):hi(x.player,null),xt={label:n,secs:e,t:0,anim:t,mins:i,energy:s,fn:r,sound:a,tick:0,adult:c,tree:Ht&&(Ht.kind==="mos"||Ht.kind==="palm")?Ht:null,stars:0},De("#actions").innerHTML="",De("#card").innerHTML="",document.body.classList.add("working");let h=Re.mini&&Pm[t],u={pick:"\u{1F34A}",milk:"\u{1F95B}",turn:"\u2638\uFE0F",feed:"\u{1F33E}"}[t]||ns[t]&&ns[t].icon||"\u270B";h?(xt.game=!0,De("#work").classList.add("hidden"),Lm(h,c?gv[t]:n,u,Pt(),{onStroke:Xv,onPour:()=>qv(),onDone:d=>{xt&&(xt.stars=d,Yv())},onCancel:()=>v0()})):(De("#work").classList.remove("hidden"),De("#work").innerHTML=`<b>${n}</b><span class="bar wide"><i></i></span><small>move to stop</small>`)}function v0(){Sa(),xt=null,document.body.classList.remove("working"),De("#work").classList.add("hidden"),hi(x.player,cr==="hands"?null:cr),ts()}function Wv(){let n=xt&&xt.adult?Rt.nanna:x.player,e=n.rotation.y,t=Pt()&&n===x.player?.6:.95;return{x:n.position.x+Math.sin(e)*t,z:n.position.z+Math.cos(e)*t,a:e,b:n}}var Mv=n=>(n.tree.kind==="mos"?se().mos:se().palms).indexOf(n.tree.obj);function Xv(n,e){let t=xt;if(!t)return;let i=Wv(),s=t.tree&&t.tree.obj;if(t.anim==="pick"){if(!s)return;if(n){wm("mos",Mv(t),.09);let r=x.player.position;if(By("fruit",new I(s.x+(r.x-s.x)*.45,1.9,s.z+(r.z-s.z)*.45),new I(r.x,.5,r.z),.6,.6),bi("leaf",s.x,2,s.z,3),e){let a=e.getBoundingClientRect();Am("\u{1F34A}",{x:a.left+a.width/2,y:a.top+a.height/2},"#mini .mg-ic")}ft.pop()}else ft.bad()}else t.anim==="pole"?(ft.chop(),zd(n?.1:.04),s&&(wm("palm",Mv(t),.16),bi("leaf",s.x,2.4,s.z,6),n&&Mm("loose",new I(s.x+(i.x-s.x)*.5,2,s.z+(i.z-s.z)*.5)))):t.anim==="hoe"?(ft.hoe(),zd(n?.09:.04),bi("dirt",i.x,.1,i.z,n===2?24:13)):t.anim==="sickle"?(ft.cut(),bi("straw",i.x,.4,i.z,n===2?22:13)):t.anim==="feed"?(ft.sow(),bi("straw",i.x,.7,i.z,14)):t.anim==="milk"?ft.squirt():t.anim==="turn"?ft.switch():(ft.sow(),bi("seed",i.b.position.x+Math.sin(i.a)*.3,Pt()?.7:1.05,i.b.position.z+Math.cos(i.a)*.3,16,i.a))}function qv(){let n=xt;if(!n)return;let e=Wv(),t=n.adult||!Pt()?1:.62;n.anim==="sprayer"?bi("mist",e.x,1.2,e.z,3,e.a):bi("water",e.b.position.x+Math.sin(e.a)*.55,.85*t,e.b.position.z+Math.cos(e.a)*.55,3,e.a);let i=performance.now();i-n.tick>480&&(n.tick=i,ft[n.anim==="sprayer"?"spray":"pour"]())}function c2(n,e){let t=xt;t.t+=n;let i=t.adult?Rt.nanna:x.player,s=t.tree?t.tree.obj:null;if(s)for(let l of t.adult?[i,x.player]:[i]){let c=Math.atan2(s.x-l.position.x,s.z-l.position.z),h=c-l.rotation.y;l.rotation.y+=Math.atan2(Math.sin(h),Math.cos(h))*Math.min(1,n*10)}let r=t.game?Nm(n):null,a=ui(i,t.anim||"hands",e,1,r==null?{}:{p:r});if(xt!==t||(t.adult&&ui(x.player,"clap",e,1),t.game))return;a?Xv(1):(t.anim==="can"||t.anim==="sprayer")&&Math.random()<.5&&qv();let o=De("#work .bar i");o&&(o.style.width=Math.min(100,t.t/t.secs*100)+"%"),t.t>=t.secs&&Yv()}var h2={pick:"Yummy! The basket is full of mosambi!",pole:"Thump! Down comes the palm fruit!",can:"Glug glug! The tree feels better.",hoe:"Nice and tidy! Strong arms!",milk:"Fresh milk! Good girl, buffalo!",feed:"Munch munch! The cattle are happy.",bag:"Yum! Plant food.",seedbag:"Sleep well, little seeds!",sickle:"Swish! Harvest time!",turn:"Round and round! Here comes the water."};function Yv(){let n=xt,e=se();xt=null,document.body.classList.remove("working"),De("#work").classList.add("hidden");let t=n.stars===3?.75:n.stars===2?.9:1;e.player.energy=Math.max(0,e.player.energy-n.energy*t),Jn(Math.round(n.mins*t)),n.stars===3&&(gt("stars3"),bi("confetti",x.player.position.x,Pt()?1.2:1.8,x.player.position.z,22),ft.win());let i=n.tree&&n.tree.kind==="palm"?n.tree.obj.ripe.length:0,s=n.fn();if(s&&de(Pt()&&!String(s).startsWith("!")?h2[n.anim]||"Well done!":s,Pt()?1:0),i&&!n.tree.obj.ripe.length)for(let a=0;a<Math.min(3,i);a++)setTimeout(()=>{let o=n.tree.obj;Mm("bunch",new I(o.x+(x.player.position.x-o.x)*.4+a*.4,2,o.z+(x.player.position.z-o.z)*.4),()=>{ft.thud(),zd(.16)})},a*170);let r=Sd();r&&(gt("job_done"),de(`Job done! ${r.who} paid \u20B9${Ye(r.reward)}.`,1)),!x.player.userData.emote&&(Pt()||n.stars===3)&&Cs(x.player,"cheer",1.3),hi(x.player,cr==="hands"?null:cr),Nr(!1),Fr(!1),ds(),Xr(),x0(),Ci()}var Le=(n,e,t="")=>({id:n,label:e,cls:t});function jv(n){if(!n)return[];let e=se(),t=e.carry,i=l=>!!e.tools[l],s=(l,c,h,u)=>Le(l,`${ns[c]?ns[c].icon+" ":""}${h}`,(cr===c||u?"primary":"")+(i(c)||c==="hands"?"":" dim"));if(n.kind==="mos"||n.kind==="palm"){if(Vt===2)return[Le("inspect","Details")];let l=n.obj,c=[];return n.kind==="mos"&&Es(l)&&c.push(Le("mharvest",`\u270B Pick fruit (${l.fruits})`,"primary")),n.kind==="palm"&&l.ripe.length&&c.push(s("pharvest","pole",`Cut ${l.ripe.length} ripe bunch${l.ripe.length>1?"es":""}`,!0)),c.push(s("pour","can",`Pour water (${t.water.toFixed(0)} L)`),s("weed","hoe","Weed the basin")),c.push(s("fert","bag",t.fert.id?`Apply ${et[t.fert.id].name.split(" ")[0]}`:"Fertilize (bag empty)")),i("sprayer")&&c.push(s("tspray","sprayer",t.spray.chem?`Spray ${et[t.spray.chem].name.split(" ")[0]}`:"Spray (tank empty)")),c.push(Le("inspect","Details")),wv(c)}if(n.kind==="tile"){let l=n.obj,c=n.k,h=[],u=l.stage==="Growing"||l.stage==="Ready",d=l.owner!=="nbr";return!u&&l.soil[c]<1&&h.push(s("dig","hoe","Dig this patch")),l.soil[c]>=1&&!l.sown[c]&&l.stage!=="Ready"&&h.push(s("sowtile","seedbag",t.seed.crop?`Sow ${fn[t.seed.crop].name}`:"Sow (seed bag empty)")),l.stage==="Ready"&&l.sown[c]&&!l.cut[c]&&h.push(s("reap","sickle","Harvest this patch",!0)),l.stage==="Growing"&&(h.push(s("hoeweed","hoe","Hoe out weeds")),t.fert.id==="urea"&&h.push(s("topdress","bag","Top-dress urea")),i("sprayer")&&h.push(s("pspray","sprayer","Spray patch"))),h.push(s("fillcanal","can","Fill can from the channel")),d&&(!u&&hs(l)<.8&&h.push(Le("hiretill",`Hire tilling \u20B9${Ye(Wt.tillService*l.acres)}`)),l.stage==="Ready"&&h.push(Le("hireharvest",`Hire 6 for harvest \u20B9${Ye(6*Wt.wage)}`))),h.push(Le("plotinfo",d?"Field details":"Whose field?")),wv(h)}if(n.kind==="dog")return[Le("petdog","\u{1F436} Pet Raju","primary")];if(n.kind==="family")return[Le("talk",Pt()?"\u{1F4AC} Talk to Amma":"\u{1F4AC} Talk to Sujatha","primary"),Le("askmeal",Pt()?"\u{1F35B} I am hungry!":"\u{1F35B} Ask for a meal"),...e.milked!==Ie()&&!(e.sujTask&&e.sujTask.day===Ie())?[Le("sujmilk","\u{1F95B} Ask her to milk the buffalo")]:[]];if(n.kind==="ramulu")return[Le("talkramulu","\u{1F4AC} Talk to Ramulu",tf()?"":"primary"),...tf()?[Le("dlg:ramulu",e.contracts.some(l=>l.ramulu)?"\u{1F4CB} Today's job (assigned)":"\u{1F4CB} Give Ramulu a job","primary")]:[]];if(n.kind==="tractor"){if(Je){let l=[Le("exit","Get out")];return e.tractor.hitch&&e.tractor.hitch!=="trailer"&&Re.tctl!=="wheel"&&l.unshift(Le("lower",e.tractor.lowered?`Raise ${vn[e.tractor.hitch].name.split(" ")[0]}`:`Lower ${vn[e.tractor.hitch].name.split(" ")[0]} \u2013 start work`,"primary")),l}return[Le("drive",Pt()?"\u{1F69C} Nanna, let's go!":"\u{1F69C} Drive tractor","primary"),Le("tinfo","Tractor info")]}let r=n.id,a=(l,c,h=14)=>Math.hypot(x.tractor.position.x-l,x.tractor.position.z-c)<h,o=l=>Je?[...l,Le("exit","Get out"),...e.tractor.hitch&&e.tractor.hitch!=="trailer"&&Re.tctl!=="wheel"?[Le("lower",e.tractor.lowered?"Raise implement":"Lower implement")]:[]]:l;if(r==="bed")return[Le("sleep","Sleep till 6 AM (save)","primary"),Le("nap","Nap 2 hours")];if(r==="stove")return[Le("cook","Cook a meal (1 groceries)","primary")];if(r==="wardrobe")return[Le("dlg:wardrobe","Change clothes","primary")];if(r==="computer")return[Le("panel:overview","Open farm office","primary")];if(r==="tv")return[Le("tv","\u{1F4FA} Watch Rythu news (30 min)","primary")];if(r==="pooja")return[Le("pooja",e.poojaDay===Ie()?"\u{1FA94} Deepam is lit":"\u{1FA94} Light the deepam","primary")];if(r==="swing")return[Le("swing","\u{1F60C} Sit on the uyyala (30 min)","primary")];if(r==="fridge")return[Le("fridge","\u{1F95B} Drink buttermilk","primary")];if(r==="tap_house"||r.startsWith("cistern_"))return[Le("fillcan",`\u{1FAA3} Fill water can (${t.water.toFixed(0)}/15 L)`,"primary")];if(r==="cattle")return[Le("milk",e.milked===Ie()?"Already milked today":"\u{1F95B} Milk the buffalo","primary"),Le("feed","\u{1F33E} Feed fodder"),Le("petcow","\u{1F91A} Pet the buffalo")];if(r==="store"){let l=[],c=e.tractor;return a(-15.6,0)&&c.hitch==="trailer"&&l.push(Le("loadtrailer",`Load produce into trailer (${_a().toFixed(0)}/${rd} kg)`,"primary"),Le("unloadtrailer","Unload trailer to store")),a(-15.6,0)&&c.hitch==="seeddrill"&&l.push(Le("dlg:filldrill",`Fill seed drill (${c.hopper.kg.toFixed(0)} ${c.hopper.crop?fn[c.hopper.crop].name:""})`,"primary")),a(-15.6,0)&&c.hitch==="sprayer"&&l.push(Le("dlg:fillboom",`Fill boom sprayer (${c.boom.L.toFixed(0)} L)`,"primary")),Je||(l.push(Le("dlg:fillbag","\u{1F45C} Fill fertilizer bag",l.length?"":"primary"),Le("dlg:fillseed","\u{1F331} Fill seed bag")),e.tools.sprayer&&l.push(Le("dlg:fillspray","\u{1F4A8} Fill knapsack sprayer")),l.push(Le("panel:store","Check stores"))),o(l)}if(r==="diesel")return o([Le("refuel","Fill tractor from the drums","primary")]);if(r==="rack"){if(!a(26.5,-.6,13))return[Le("noop","Bring the tractor here to hitch")];let l=[],c=e.tractor;c.hitch&&l.push(Le("unhitch",`Unhitch ${vn[c.hitch].name}`));for(let h of Object.keys(vn))h!==c.hitch&&xa(h)&&l.push(Le(`hitch:${h}`,`Hitch ${vn[h].name}`,"primary"));return l.length||l.push(Le("noop","No implements \u2013 buy or rent at the showroom")),o(l)}if(r.startsWith("pump_")){let l=r.slice(5),c=e.pumps[l],h=[];return c.broken?h.push(Le(`repair:${l}`,`Call mechanic \u20B9${Ye(Wt.pumpRepair)}`,"primary")):h.push(Le(`pump:${l}`,c.on?"\u23F9 Press STOP":"\u25B6 Press START","primary")),h.push(Le(`pumppanel:${l}`,"Timer settings\u2026")),h}if(r.startsWith("valve_"))return[Le(`valve:${r}`,hf(r)?"Close the valve":"Open the valve","primary")];if(r.startsWith("gate_")){let l=e.plots[+r.slice(5)];return[Le(`gate:${r.slice(5)}`,l.gate?"Close canal gate":"Open canal gate","primary"),Le("fillcanal","\u{1FAA3} Fill water can from canal")]}return r==="fruit"?o([Le("sellat:fruit","Sell mosambi\u2026","primary")]):r==="opc"?o([Le("sellat:opc","Sell oil palm FFB\u2026","primary")]):r==="yard"?o([Le("sellat:yard","Sell grain & crops\u2026","primary")]):r==="fert"?[Le("shop:fert","Buy fertilizer, seed, pesticide, tools\u2026","primary")]:r==="kirana"?o([Le("shop:kirana","Buy groceries\u2026","primary"),Le("sellat:dairy","Sell milk (dairy point)")]):r==="fuel"?o([Le("fuelup","Fill tractor tank","primary"),Le("shop:fuel","Buy diesel for the farm drums\u2026")]):r==="dealer"?o([Le("dealer","Machinery \u2013 buy or rent\u2026","primary"),Le("dlg:paint","Paint the tractor\u2026")]):r==="bank"?[Le("panel:finance","Bank: loans & accounts","primary")]:r==="labour"?[Le("panel:labour","Hire workers\u2026","primary")]:r==="vedika"?[Le("dlg:jobs","Job board (neighbour fields)","primary"),Le("advice","Ask the agriculture officer")]:r==="chai"?[Le("chai",Pt()?"\u{1F95B} Milk and biscuit \u20B915":"\u2615 Have a chai \u20B915","primary")]:[]}function wv(n){return n.sort((e,t)=>(t.cls.includes("primary")?1:0)-(e.cls.includes("primary")?1:0))}function hf(n){let e=se();return n==="valve_mos"?e.pumps.mos.valves[0]:e.pumps.palm.valves[+n.slice(-1)]}var Ds=n=>se().tools[n]?!0:(de(`!You don't have a ${ns[n].name}. Buy one at the fertilizer shop.`,2),!1);function _0(n){let[e,t]=n.split(/:(.*)/s),i=se(),s=Ht;switch(e){case"setup":$y(Eo,Lo);return;case"su":Yy(t),ft.pop();return;case"new":t0(!0,(hn.farm||"Grameen Farm").trim(),0,{...hn,kidName:(hn.kidName||"Chinnu").trim()});return;case"menu":Nc();return;case"tour":Lv(+t);return;case"hop":Fv();return;case"mini":Re.mini=!Re.mini,or(),yn();return;case"guide":Re.guide=!Re.guide,or(),yn();return;case"qty":{let[r,a]=t.split("|");di[r]=fi((di[r]||1)+ +a,1,50);let o=document.querySelector(`[data-q="${r}"]`);o&&C2(o,r);return}case"loango":{let r=+De("#loanamt").value;r>0&&(Td(r),de(`\u20B9${Ye(r)} added to your KCC loan.`,1)),yn();return}case"repaygo":{let r=Math.min(+De("#loanamt").value,se().loan,se().cash);r>0?(wo(r),ft.coin(),de(`Repaid \u20B9${Ye(r)}.`,1)):de("Nothing to repay, or no cash in hand.",0),yn();return}case"petdog":Rt.dog.userData.happy=2.6,Cs(x.player,"pet",2.2);{let r=Rt.dog.position;x.player.rotation.y=Math.atan2(r.x-x.player.position.x,r.z-x.player.position.z),Cm(Em(r.x,1,r.z))}ft.bark(),gt("pet_dog");return;case"petcow":Cs(x.player,"pet",2.2),x.player.rotation.y=Math.PI,Cm(Em(x.player.position.x,1.6,x.player.position.z-1.5)),ft.moo(),gt("pet_cow");return;case"load":t0(!1,"",+t);return;case"quality":Re.quality=+t,or(),x.renderer&&de("Graphics quality applies after restarting the app.",0),Yn==="menu"?Nc():yn();return;case"noop":return;case"tool":Fc(t);return;case"farm":p0("overview");return;case"map":Gc();return;case"cam":zv();return;case"speed":Re.speed=+t,or(),Ri();return;case"panel":p0(t);return;case"tab":Nt=t,yn();return;case"close":lf();return;case"closedlg":Vo();return;case"travel":r2(+t);return;case"drive":case"exit":h0();return;case"lower":Kv();return;case"tinfo":Bn("Tractor \u2013 45 HP",M2());return;case"inspect":Bn(s.kind==="mos"?`Mosambi ${s.obj.id}`:`Oil palm ${s.obj.id}`,b2(s));return;case"mharvest":Rn(`Picking mosambi from ${s.obj.id}`,4,"pick",45,10,()=>{let r=fd(s.obj);return r&&gt("pick_mos"),r?`Picked ${r.fruits} fruit = ${r.kg.toFixed(1)} kg (A ${r.a.toFixed(0)} \xB7 B ${r.b.toFixed(0)} \xB7 C ${r.c.toFixed(0)} kg) \u2192 crates at the store.`:"Nothing to pick."},"pick");return;case"pharvest":if(!Ds("pole"))return;Rn(`Cutting bunches on ${s.obj.id}`,4.5,"pole",15,7,()=>{let r=gd(s.obj);return r&&gt("cut_ffb",r.bunches),ft.thud(),r?`Cut ${r.bunches} bunch(es) = ${r.kg.toFixed(1)} kg FFB \u2192 produce store. Sell within a day!`:"No ripe bunches."},"chop");return;case"pour":if(!Ds("can"))return;if(i.carry.water<15)return de("!The can is empty. Fill it at a tap, cistern or the canal.",2);Rn("Watering the basin",2.2,"can",8,2,()=>(i.carry.water-=15,gt("water_tree"),s.kind==="mos"?dd(s.obj,15):md(s.obj,15),`Poured 15 L. Soil water now ${Cn(s.obj.moisture)}.`),"pour");return;case"weed":if(!Ds("hoe"))return;Rn("Weeding the basin",3.2,"hoe",20,5,()=>{let r=s.obj.weeds;return s.obj.weeds=0,gt("weed"),`Basin weeded (weeds ${r.toFixed(0)}% \u2192 0%).`},"hoe");return;case"fert":if(!Ds("bag"))return;if(!i.carry.fert.id||i.carry.fert.kg<=0)return de("!The fertilizer bag is empty \u2013 fill it at the store.",2);Rn("Applying fertilizer in a ring",2.2,"bag",5,2,()=>{let r=Jp(s.obj,s.kind==="palm");return String(r).startsWith("!")||gt("fert_tree"),r},"sow");return;case"tspray":if(!Ds("sprayer"))return;if(!i.carry.spray.chem)return de("!The knapsack sprayer is empty \u2013 fill it at the store.",2);Rn("Spraying the tree",2.8,"sprayer",8,3,()=>Qp(s.obj,s.kind==="palm"),"spray");return;case"dig":if(!Ds("hoe"))return;Rn("Digging the patch with the hoe",3.5,"hoe",45,6,()=>(dc(s.obj,s.k,1),gt("dig"),`Patch dug (${Cn(hs(s.obj))} of ${s.obj.id} ploughed). A tractor does this 30\xD7 faster.`),"hoe");return;case"hoeweed":if(!Ds("hoe"))return;Rn("Hoeing out weeds",3,"hoe",30,5,()=>(nm(s.obj),`Weeds in ${s.obj.id}: ${s.obj.weeds.toFixed(0)}%.`),"hoe");return;case"sowtile":{if(!Ds("seedbag"))return;let r=i.carry.seed;if(!r.crop)return de("!The seed bag is empty \u2013 fill it at the input store.",2);let a=yd(s.obj,s.k,r.crop);if(a)return de("!"+a,2);let o=xd(fn[r.crop]);if(r.kg+1e-6<o)return de(`!Not enough seed in the bag (need ${o.toFixed(2)}).`,2);Rn(`Sowing ${fn[r.crop].name} by hand`,2.6,"seedbag",20,3,()=>(r.kg-=o,vd(s.obj,s.k,r.crop),gt("sow"),r.kg<.001&&(r.crop=null),`Sown. ${Cn(Cr(s.obj))} of ${s.obj.id} sown.`),"sow");return}case"reap":if(!Ds("sickle"))return;Rn("Cutting the crop with the sickle",3.8,"sickle",50,7,()=>{var o;let r=((o=fn[s.obj.crop])==null?void 0:o.name)||"",a=fc(s.obj,s.k);return a>=0&&gt("reap"),a>0?`Harvested ${a.toFixed(0)} kg ${r} \u2192 store.`:a===0?"Cut and stacked for the neighbour.":"Nothing to cut."},"cut");return;case"topdress":Rn("Broadcasting urea",2,"bag",10,2,()=>i.carry.fert.kg<.703125?"!Bag is empty.":(i.carry.fert.kg-=.703125,im(s.obj,.703125),`Top-dressed ${.703125.toFixed(1)} kg urea. Field N ${s.obj.n.toFixed(0)}.`),"sow");return;case"pspray":Rn("Spraying the crop",2.5,"sprayer",15,3,()=>{let r=i.carry.spray;return!r.chem||r.L<4?"!Sprayer tank empty.":(r.L-=4,_d(s.obj),r.L<1&&(r.chem=null),`Sprayed. Pest pressure ${s.obj.pest.toFixed(0)}%.`)},"spray");return;case"plotinfo":Bn(s.obj.name,_2(s.obj));return;case"hiretill":{let r=s.obj;if(!Ti(Wt.tillService*r.acres,"Leased land",`Tilling service ${r.id}`))return de("!Not enough cash.",2);Jn(120);for(let a=0;a<64;a++)dc(r,a,1);r._told=!0,ds(),de(`A hired tractor ploughed ${r.name}. Ready to sow.`,1),ts();return}case"hireharvest":{let r=s.obj,a=6*Wt.wage;if(!Ti(a,"Leased land",`Harvest labour ${r.id}`))return de("!Not enough cash for harvest wages.",2);Jn(240);let o=0;for(let l=0;l<64;l++){let c=fc(r,l);c>0&&(o+=c)}ds(),de(`The crew harvested ${o.toFixed(0)} kg \u2192 store.`,1),Ci();return}case"sleep":{let r=qn(),a=Math.round((r>=6?30-r:6-r)*60);Jn(a),i.player.energy=Math.min(100,40+a/60*9),Nr(!1),Fr(!1),ds(),Oc(),de(`Slept ${Math.round(a/60)} hours. Game saved. ${_i(Ie())}.`,1),Ci();return}case"nap":Jn(120),i.player.energy=Math.min(100,i.player.energy+20),Ci(),de("Napped for 2 hours.",0);return;case"cook":if(At("groceries")<1)return de("!No groceries. Buy some at the kirana store in the village.",2);Rn("Cooking rice, dal and curry",3,"hands",40,0,()=>(oi("groceries",1),i.player.food=Math.min(100,i.player.food+55),gt("eat"),i.player.energy=Math.min(100,i.player.energy+10),"Ate a hot meal. Food +55."));return;case"askmeal":if(!oi("groceries",1))return de('Sujatha: "There is nothing in the kitchen \u2013 please bring groceries from the kirana."',2);Jn(30),i.player.food=Math.min(100,i.player.food+60),gt("eat"),i.player.energy=Math.min(100,i.player.energy+12),de("Sujatha served jonna rotte, pappu and pachi pulusu. Food +60.",1),Ri();return;case"talk":kc([{who:"sujatha",text:m2()}],"Sujatha","");return;case"talkramulu":gt("talk_ramulu"),kc([{who:"ramulu",text:D2()}],"Ramulu","");return;case"ramulujob":{if(i.contracts.some(r=>r.ramulu))return;wd(t,1,1),i.contracts[i.contracts.length-1].ramulu=!0,gt("assign_ramulu"),Vo(),de(`Ramulu: "${qn()<17?"I am going now, babu.":"I will start at 8 tomorrow, babu."}" (${Ki[t].name})`,1);return}case"sujmilk":i.sujTask={type:"milk",day:Ie()},de(`Sujatha: "I'll do it \u2013 you look after the fields."`,0),ts();return;case"questtoggle":Re.questMin=!Re.questMin,or(),Ri();return;case"replay":{let r=zr();r&&(lf(),kc(Qd(r),`Chapter ${Gi().ch+1} \xB7 ${r.title}`,r.te));return}case"fillcan":case"fillcanal":if(!Ds("can"))return;if(e==="fillcanal"&&s.kind==="tile"&&!(s.obj.gate&&As()))return de("!No water in the field channel \u2013 open the canal gate on a flowing day, or use a tap or cistern.",2);Rn("Filling the water can",1.5,"can",3,0,()=>(i.carry.water=15,"Can full: 15 L."),"pour");return;case"milk":if(i.milked===Ie())return de("The buffalo was already milked today.",0);Rn("Milking the buffalo",3.5,"milk",25,3,()=>{i.milked=Ie(),gt("milk");let r=5+(i.fedDay>=Ie()-1?3:0)+Fi.bonus("milkL");return cn("milk",r),ft.moo(),`Milked ${r} L. Sell it at the dairy point (kirana) \u2013 it sours in a day.`});return;case"feed":Rn("Feeding fodder",2,"feed",10,2,()=>(i.fedDay=Ie(),gt("feed"),"The cattle are fed. Well-fed buffalo give more milk."));return;case"refuel":{let r=60-i.tractor.fuel,a=Math.min(r,At("diesel"));if(Math.hypot(x.tractor.position.x-17.6,x.tractor.position.z)>12)return de("!Park the tractor next to the drums first.",2);if(a<=0)return de(r<=0?"Tank is full.":"!No diesel in the drums.",2);oi("diesel",a),i.tractor.fuel+=a,de(`Filled ${a.toFixed(1)} L. Tank ${i.tractor.fuel.toFixed(0)} L.`,1),Ri();return}case"fuelup":{let r=60-i.tractor.fuel;if(Math.hypot(x.tractor.position.x-x.anchors.fuel.x,x.tractor.position.z-x.anchors.fuel.z)>14)return de("!Bring the tractor to the pump.",2);if(r<=0)return de("Tank is full.",0);if(!Ti(r*et.diesel.buy,"General",`Diesel ${r.toFixed(0)} L (tractor)`))return de("!Not enough cash.",2);i.tractor.fuel=60,de(`Filled ${r.toFixed(1)} L diesel.`,1),Ri();return}case"hitch":i.tractor.hitch=t,i.tractor.lowered=!1,ms(),ft.thud(),de(`Hitched the ${vn[t].name}. ${t==="trailer"?"Load produce at the store.":"Lower it with the green button when you are on the field."}`,1),Ci();return;case"unhitch":i.tractor.hitch=null,i.tractor.lowered=!1,ms(),ft.thud(),Ci();return;case"loadtrailer":{let r=am();r>0&&gt("load_trailer"),de(r>0?`Loaded ${r.toFixed(0)} kg into the trailer. Drive to the village to sell.`:"Nothing to load (or the trailer is full).",r>0?1:0),Jn(Math.ceil(r/100)*2),Xr(),Ci();return}case"unloadtrailer":{let r=om();de(`Unloaded ${r.toFixed(0)} kg into the store.`,0),Xr(),Ci();return}case"pump":{let r=i.pumps[t];r.on=!r.on,Pt()&&de("Nanna pressed the switch for you. Never touch a motor switch yourself!",1),r.on&&gt("pump_on"),ft.switch(),r.on&&!i.power?de("Power cut \u2013 the motor will start when power returns.",2):de(r.on?"Motor started.":r.auto?`Motor stopped (the timer still runs ${r.t0}:00\u2013${r.t1}:00).`:"Motor stopped.",0),ts();return}case"repair":if(!Ti(Wt.pumpRepair,t==="mos"?"Mosambi":"Oil palm","Pump motor rewinding"))return de("!Not enough cash.",2);Jn(180),i.pumps[t].broken=!1,de("The mechanic rewound the motor. Pump works again.",1),ts();return;case"pumppanel":Bn(t==="mos"?"Mosambi pump \u2013 starter panel":"Oil palm pump \u2013 starter panel",d0(t));return;case"pset":{let[r,a,o]=t.split("|"),l=i.pumps[r];a==="auto"?l.auto=!l.auto:l[a]=(l[a]+ +o+24)%24,Ns(d0(r));return}case"valve":Rn("Turning the valve wheel",1.6,"turn",3,1,()=>{if(t==="valve_mos")i.pumps.mos.valves[0]=!i.pumps.mos.valves[0];else{let r=+t.slice(-1);i.pumps.palm.valves[r]=!i.pumps.palm.valves[r]}return gt("valve"),hf(t)?"Valve opened \u2013 water flows to this block when the pump runs.":"Valve closed."});return;case"gate":Rn("Lifting the canal gate",2,"turn",5,2,()=>{let r=i.plots[+t];return r.gate=!r.gate,ds(),r.gate?mc()?`${r.id} gate open. Water flows on your warabandi days.`:"Gate open, but the canal is closed this month.":`${r.id} gate closed.`});return;case"sellat":Bn({fruit:"Fruit Centre",opc:"Oil Palm Collection Centre",yard:"Market Yard",dairy:"Dairy collection point"}[t],r0(t));return;case"sellc":{let[r,a]=t.split("|"),o=se().cargo[r]||0,l=lm(r);l&&(s0(r),Av(r,o,l,0)),Ns(r0(a)),Xr();return}case"sells":{let[r,a]=t.split("|"),o=At(r),l=yc(r,o,!0);if(l){s0(r);let c=o*Wt.transportPerKg;Zn(-c,et[r].ent||"General","Auto-rickshaw transport"),Av(r,o,l,c)}Ns(r0(a)),Xr();return}case"sellgate":{let r=At(t),a=yc(t,r,!1);a&&s0(t),a&&de(`Trader paid \u20B9${Ye(a.net)} at the farm gate.`,1),yn(),Xr();return}case"shop":Bn({kirana:"Kirana Store",fuel:"Petrol Bunk",fert:"Fertilizer, Seeds & Tools"}[t],a0(t));return;case"buy":{let[r,a,o]=t.split("|"),l=cm(r,+a);de(l,0),o==="fert"&&l.startsWith("Bought")&&gt("buy_input"),Ns(a0(o));return}case"buytool":{let r=ns[t];if(i.tools[t])return;if(!Ti(r.price,"General",`Bought ${r.name}`))return de("!Not enough cash.",2);i.tools[t]=1,de(`Bought a ${r.name}. It is on your tool bar.`,1),Ns(a0("fert")),zc();return}case"dealer":Bn("Tractor Showroom & Custom Hiring Centre",o0());return;case"buymach":{let r=vn[t];if(i.machines[t])return;if(!Ti(r.price,"General",`Bought ${r.name}`))return de(`!Need \u20B9${Ye(r.price)}. Take a loan at the bank.`,2);i.machines[t]=!0,gt("rent_mach"),ms(),de(`${r.name} delivered to your implement rack at the garage.`,1),Ns(o0());return}case"rentmach":{let r=vn[t];if(xa(t))return;if(!Ti(r.rent,"General",`Rented ${r.name} for the day`))return de("!Not enough cash.",2);i.rentals[t]=Ie(),gt("rent_mach"),ms(),de(`${r.name} rented until midnight \u2013 it is waiting at your implement rack.`,1),Ns(o0());return}case"loan":Td(+t),yn();return;case"repay":wo(+t),yn();return;case"hire":{let r=De("#hjob").value,a=di.hn||4,o=di.hd||1;wd(r,a,o),de(`${a} workers hired for ${o} day${o>1?"s":""}.`,1),yn();return}case"takejob":{let r=i.jobs.find(a=>a.id===t);r&&(r.taken=!0,gt("take_job"),de(`Accepted: ${r.title}. Due ${_i(r.due)}.`,1)),pi&&Ns(w0()),Nt&&yn();return}case"advice":gt("advice"),Bn("Agriculture Extension Officer (AEO)",w2());return;case"chai":if(!Ti(15,"Household",Pt()?"Milk and biscuit":"Chai"))return;Jn(15),i.player.energy=Math.min(100,i.player.energy+8),gt("chai"),de(Pt()?"Warm milk and an Osmania biscuit. Yum!":g2(),0),Ri();return;case"dlg":u2(t);return;case"fill":d2(t);return;case"wear":{let[r,a]=t.split("|");i.custom[r]=+a,Dc(),pi&&Ns(M0()),Nt&&yn();return}case"paint":{let r=+t;if(i.custom.tractor===r)return;if(!Ti(6e3,"General","Tractor repainting"))return de("!Painting costs \u20B96,000.",2);i.custom.tractor=r,Dc(),de("The workshop repainted your tractor.",1),Ns(Jv());return}case"housepaint":{if(i.custom.walls===+t)return;if(!Ti(9e3,"Household","House painting"))return de("!Painting the house costs \u20B99,000.",2);i.custom.walls=+t,Dc(),de("The painters finished \u2013 the house looks new!",1),yn();return}case"signname":{let r=(De("#signin").value||i.name).trim().slice(0,24);i.custom.sign=r,Dc(),de("New farm name board painted.",1),yn();return}case"solar":if(i.upgrades.solar)return;if(!Ti(185e3,"General","Solar pump panels (after PM-KUSUM subsidy)"))return de("!Need \u20B91,85,000 (after subsidy).",2);i.upgrades.solar=!0,de("Solar panels installed: your pumps run 9 AM\u20134 PM even in power cuts.",1),yn();return;case"audio":t==="music"?Re.music=!Re.music:t==="sfx"?Re.sfx=!Re.sfx:(Re.music&&Re.sfx?Re.music=!1:Re.sfx?Re.sfx=!1:Re.music=Re.sfx=!0,de(Re.music?"Music and sounds on.":Re.sfx?"Music off \u2013 sounds on.":"All sound off.",0)),Cv(),Yn==="menu"?Nc():(yn(),Ri());return;case"tctl":Re.tctl=Re.tctl==="wheel"?"joy":"wheel",or(),c0(),yn(),de(Re.tctl==="wheel"?"Tractor: steering wheel and pedals.":"Tractor: joystick.",0);return;case"cruise":Ft.cruise=!Ft.cruise,Ft.cruiseV=Math.abs(Bt)>.5?Bt:se().tractor.lowered&&se().tractor.hitch?vn[se().tractor.hitch].speed:4,c0();return;case"tv":x.tvOn=!0,Jn(30),i.player.energy=Math.min(100,i.player.energy+3),Bn("T-News Telangana \xB7 Rythu programme",S2());return;case"pooja":if(i.poojaDay===Ie())return de("The deepam is already burning today.",0);Rn("Lighting the deepam and praying",2.5,"hands",10,0,()=>(i.poojaDay=Ie(),gt("pooja"),i.player.energy=Math.min(100,i.player.energy+6),ft.pick(),"You lit the deepam. A calm start \u2013 energy +6."));return;case"swing":x.swing.userData.push=!0,Rn("Resting on the uyyala",3,"idle",30,0,()=>(i.player.energy=Math.min(100,i.player.energy+12),"Rested on the swing for half an hour. Energy +12."));return;case"fridge":At("milk")>=.5?(oi("milk",.5),i.player.food=Math.min(100,i.player.food+12),i.player.energy=Math.min(100,i.player.energy+5),de("Cold majjiga (buttermilk) with curry leaves and ginger. Food +12.",1)):(i.player.energy=Math.min(100,i.player.energy+2),de("Only cold water \u2013 milk the buffalo for buttermilk.",0)),Jn(5),Ri();return;case"sens":Re.sens=fi(+(Re.sens+ +t).toFixed(1),.4,2.5),or(),yn();return;case"save":Zv(+t),yn();return;case"loadslot":t0(!1,"",+t);return;case"quit":Oc(),lf(),Je&&h0(),Nc();return;case"uisize":Re.ui=fi(+(Re.ui+ +t).toFixed(2),.7,1.5),or(),document.documentElement.style.setProperty("--ui",Re.ui),yn();return;case"help":Bn("How to play",T2());return}}function s0(n){gt("sell_any"),n.startsWith("ffb")?gt("sell_ffb"):n.startsWith("mosambi")?gt("sell_mos"):n!=="milk"&&gt("sell_crop")}function h0(){xt&&v0();let n=se().tractor;if(Object.assign(Ft,{steer:0,gas:!1,brake:!1,cruise:!1}),Je)Je=!1,Bt=0,n.lowered=!1,ms(),x.player.position.set(n.x-Math.cos(n.ry)*2,0,n.z+Math.sin(n.ry)*2);else{if(Math.hypot(x.tractor.position.x-x.player.position.x,x.tractor.position.z-x.player.position.z)>4)return de("Walk up to the tractor first.",0);Je=!0,Be.yaw=n.ry+Math.PI,ms(),ft.switch()}Ht=null,Ci()}function Kv(){let n=se().tractor;if(!n.hitch||n.hitch==="trailer")return de("No working implement hitched.",0);if(!n.lowered&&!xa(n.hitch))return de("!The rental period is over. Rent it again at the showroom.",2);n.lowered=!n.lowered,ms(),ft.thud(),de(n.lowered?`${vn[n.hitch].name} working \u2013 drive slowly over the field (max ${Math.round(vn[n.hitch].speed*3.6)} km/h).`:"Implement raised.",0),Ci()}function u2(n){let e=se(),t=e.carry;n==="fillbag"?Bn("Fill fertilizer bag (25 kg)",`<p>Bag now: ${t.fert.id?`${t.fert.kg.toFixed(1)} kg ${et[t.fert.id].name}`:"empty"}. Choosing another fertilizer returns the rest to the store.</p>`+["urea","dap","mop","micro"].filter(i=>et[i]).map(i=>`<button class="wide" data-act="fill:bag|${i}">${et[i].name}<small>In store ${At(i).toFixed(1)} kg \xB7 ${et[i].desc||""}</small></button>`).join("")):n==="fillseed"?Bn("Fill seed bag",`<p>Bag now: ${t.seed.crop?`${t.seed.kg.toFixed(1)} ${et[fn[t.seed.crop].seed].unit} ${fn[t.seed.crop].name}`:"empty"}.</p>`+Object.entries(fn).map(([i,s])=>`<button class="wide ${s.months.includes(mn())?"":"dim"}" data-act="fill:seed|${i}">${s.name} \u2013 ${s.seedPerAcre} ${et[s.seed].unit}/acre<small>In store ${At(s.seed).toFixed(1)} \xB7 sow in ${s.months.map(r=>Rr[r]).join(", ")} \xB7 ${s.days} days</small></button>`).join("")+'<p class="small">Buy seed at the Fertilizer & Seeds shop in the village.</p>'):n==="fillspray"?Bn("Fill knapsack sprayer (16 L)",["insecticide","fungicide"].map(i=>`<button class="wide" data-act="fill:spray|${i}">${et[i].name}<small>${et[i].desc||""} \xB7 uses 0.25 ${et[i].unit} per tank \xB7 in store ${At(i).toFixed(2)}</small></button>`).join("")):n==="filldrill"?Bn("Fill seed drill hopper",Object.entries(fn).map(([i,s])=>`<button class="wide ${s.months.includes(mn())?"":"dim"}" data-act="fill:drill|${i}">${s.name}<small>In store ${At(s.seed).toFixed(1)} ${et[s.seed].unit} \xB7 ${s.seedPerAcre}/acre</small></button>`).join("")):n==="fillboom"?Bn("Fill boom sprayer (400 L)",["insecticide","fungicide"].map(i=>`<button class="wide" data-act="fill:boom|${i}">${et[i].name}<small>Uses 2 ${et[i].unit} per 400 L tank \xB7 in store ${At(i).toFixed(2)}</small></button>`).join("")):n==="wardrobe"?Bn("Wardrobe",M0()):n==="ramulu"?Bn("Give Ramulu a job",N2()):n==="paint"?Bn("Workshop \u2013 tractor paint",Jv()):n==="jobs"&&Bn("Rythu Vedika \u2013 job board",w0())}function d2(n){let[e,t]=n.split("|"),i=se(),s=i.carry;if(e==="bag"){s.fert.id&&s.fert.id!==t&&(cn(s.fert.id,s.fert.kg),s.fert={id:null,kg:0});let r=s.fert.id===t?s.fert.kg:0,a=Math.min(25-r,At(t));if(a<=0)return de(r?"The bag is already full.":`!No ${et[t].name} in store \u2013 buy it in the village.`,2);oi(t,a),s.fert={id:t,kg:r+a},de(`Bag filled: ${s.fert.kg.toFixed(1)} kg ${et[t].name}.`,1),i.tools.bag&&Fc("bag")}else if(e==="seed"){let r=fn[t].seed;s.seed.crop&&s.seed.crop!==t&&(cn(fn[s.seed.crop].seed,s.seed.kg),s.seed={crop:null,kg:0});let a=s.seed.crop===t?s.seed.kg:0,o=Math.min(30-a,At(r));if(o<=0)return de(a?"The seed bag is already full.":`!No ${et[r].name} in store \u2013 buy it in the village.`,2);oi(r,o),s.seed={crop:t,kg:a+o},de(`Seed bag: ${s.seed.kg.toFixed(1)} ${et[r].unit} ${fn[t].name}.`,1),i.tools.seedbag&&Fc("seedbag")}else if(e==="spray"){if(!oi(t,.25))return de(`!Need 0.25 ${et[t].unit} of ${et[t].name} in store.`,2);s.spray={chem:t,L:16},de(`Sprayer filled with ${et[t].name} mix (16 L).`,1),Fc("sprayer")}else if(e==="drill"){let r=i.tractor,a=fn[t].seed;r.hopper.crop&&r.hopper.crop!==t&&(cn(fn[r.hopper.crop].seed,r.hopper.kg),r.hopper={crop:null,kg:0});let o=r.hopper.crop===t?r.hopper.kg:0,l=Math.min(Hp-o,At(a));if(l<=0)return de(`!No ${et[a].name} in store.`,2);oi(a,l),r.hopper={crop:t,kg:o+l},de(`Seed drill hopper: ${r.hopper.kg.toFixed(0)} ${et[a].unit} ${fn[t].name}.`,1)}else if(e==="boom"){if(!oi(t,2))return de(`!Need 2 ${et[t].unit} of ${et[t].name} in store.`,2);i.tractor.boom={chem:t,L:Vp},de(`Boom sprayer filled (400 L ${et[t].name} mix).`,1)}ft.pour(),Vo(),zc()}function f2(){let n=Ji({shirt:12720219,lower:12720219,sari:!0,skin:9067066});n.position.set(8.5,.3,6.2),x.scene.add(n),Rt.family=n;let e=[16119285,2001125,16635957,9315498,4431943,16740419,7162945,2533018],t=[[350,-58],[372,-58],[392,-58],[414,-58],[436,-58],[345,-70],[368,-70],[450,-72],[462,-54],[478,-58],[390,-70]];for(let a=0;a<10;a++){let o=a%3===0,l=Ji({shirt:e[a%8],lower:o?e[(a+3)%8]:a%2?3043248:16447210,sari:o,towel:!o&&a%4===1?16777215:0,skin:[10251077,9067066,11566422][a%3]}),c=t[a%t.length];l.position.set(c[0],0,c[1]),Object.assign(l.userData,{goal:null,wait:Math.random()*4,spots:t}),x.scene.add(l),Rt.villagers.push(l)}let i=Ji({shirt:15262936,lower:16447210,towel:12986408,skin:8015408,age:"old",build:.92});Rs(i,{towelIdx:2,lowerIdx:0}),i.position.set(-20,0,-15),x.scene.add(i),Rt.ramulu=i;let s=Ji({shirt:2001125,lower:16447210,lowerIdx:0});s.visible=!1,x.scene.add(s),Rt.nanna=s;let r=My();x.scene.add(r),Rt.dog=r;for(let a=0;a<6;a++){let o=Ji({shirt:e[(a+2)%8],lower:a%2?3043248:16447210,sari:a%3===2,towel:a%3===2?0:16777215});o.visible=!1,x.scene.add(o),Rt.workers.push(o)}}function zo(n,e,t,i,s,r){let a=e-n.position.x,o=t-n.position.z,l=Math.hypot(a,o);if(l<.4)return!0;let c=Math.min(l,s*i);return n.position.x+=a/l*c,n.position.z+=o/l*c,n.rotation.y=Math.atan2(a,o),ui(n,"walk",r,s/1.3),!1}var Ho=n=>n==="ffb"?"pole":n.startsWith("weed")?"hoe":n.startsWith("spray")?"sprayer":n.startsWith("fert")?"bag":"pick";function p2(n,e){if(Yn!=="play")return;let t=qn(),i=Je?x.tractor.position:x.player.position,s=Rt.family;if(s){let o=t>=6&&t<9||t>=18&&t<21,l=se().sujTask&&se().sujTask.day===Ie()?se().sujTask:null,c=o?[8.5,5]:t>=21||t<6?[-7.5,4]:t<13?[-3,-15]:[-8,-11];if(l){if(c=[-24,-15.4],zo(s,c[0],c[1],n,1.4,e)&&(s.rotation.y=Math.PI,ui(s,"milk",e),l.t=(l.t||0)+n,l.t>6)){let h=se();if(h.sujTask=null,h.milked!==Ie()){h.milked=Ie();let u=5+(h.fedDay>=Ie()-1?3:0);cn("milk",u),gt("milk",1,!1),de(`Sujatha milked the buffalo: ${u} L in the store.`,1)}}s.position.y=0}else{let h=zo(s,c[0],c[1],n,1.1,e);s.position.y=ps(s.position)?.3:0;let u=!o&&t>=9&&t<13;h?(hi(s,u?"hoe":null),ui(s,o?"hands":u?"hoe":"idle",e)):s.userData.toolId&&hi(s,null)}}let r=Rt.ramulu;if(r){let o=t>=8&&t<17?(se().contracts.find(c=>c.ramulu)||{}).job:null,l=r.userData;if(o){let c=o.includes("palm")||o==="ffb"?se().palms:se().mos;if((!l.tree||l.jobId!==o)&&(l.jobId=o,l.tree=c[Math.floor(Math.random()*c.length)],l.work=0,hi(r,Ho(o)==="pick"?null:Ho(o))),zo(r,l.tree.x+1.2,l.tree.z+1.2,n,1.8,e)&&(l.work+=n,r.rotation.y=Math.atan2(l.tree.x-r.position.x,l.tree.z-r.position.z),ui(r,Ho(o),e),l.work>9)){let h=c.filter(u=>Math.abs(u.x-l.tree.x)<14&&Math.abs(u.z-l.tree.z)<14);l.tree=h[Math.floor(Math.random()*h.length)],l.work=0}}else{l.jobId&&(l.jobId=null,l.tree=null,hi(r,null));let c=t>=5&&t<8?[-25.5,-15.2]:[-19.5,-14.5];zo(r,c[0],c[1],n,1.6,e)&&(r.rotation.y=t>=5&&t<8?Math.PI:2.6,ui(r,t>=5&&t<8?"feed":"idle",e))}}if(Math.hypot(i.x-400,i.z+64)<260)for(let o of Rt.villagers){let l=o.userData;if(l.wait>0){l.wait-=n,ui(o,"idle",e);continue}if(!l.goal){let c=l.spots[Math.floor(Math.random()*l.spots.length)];l.goal=[c[0]+(Math.random()-.5)*6,c[1]+(Math.random()-.5)*4]}zo(o,l.goal[0],l.goal[1],n,1.2,e)&&(l.goal=null,l.wait=2+Math.random()*8)}let a=[];if(t>=8&&t<17){for(let o of se().contracts)if(!o.ramulu)for(let l=0;l<o.workers&&a.length<6;l++)a.push(o.job)}Rt.workers.forEach((o,l)=>{let c=a[l];o.visible=!!c;let h=o.userData;if(!c){h.tree=null,h.placed=!1;return}let u=c.includes("palm")||c==="ffb"?se().palms:se().mos;if((!h.tree||h.jobId!==c)&&(h.jobId=c,h.tree=u[Math.floor(Math.random()*u.length)],h.placed||(o.position.set(h.tree.x+3,0,h.tree.z-2),h.placed=!0),h.work=0,hi(o,Ho(c)==="pick"?null:Ho(c))),zo(o,h.tree.x+1.2,h.tree.z+1.2,n,1.4,e)&&(h.work+=n,o.rotation.y=Math.atan2(h.tree.x-o.position.x,h.tree.z-o.position.z),ui(o,Ho(c),e),h.work>8)){let d=u.filter(f=>Math.abs(f.x-h.tree.x)<14&&Math.abs(f.z-h.tree.z)<14);h.tree=d[Math.floor(Math.random()*d.length)],h.work=0}})}function m2(){if(Pt()){let r=["Did you drink water, kanna? It is hot outside.","I made jonna rotte with ghee. Come and eat!","Raju has been waiting for you all morning.","Your grandfather planted these trees. Say good morning to them!","Wash your hands after touching the soil, okay?"];return r[Math.floor(Math.random()*r.length)]}let n=se(),e=[],t=n.mos.filter(r=>r.moisture<.3).length,i=n.palms.filter(r=>r.moisture<.3).length,s=n.palms.reduce((r,a)=>r+a.ripe.length,0);return n.player.food<35&&e.push("You have not eaten properly today. Sit, I will serve you something hot."),i>50&&e.push(`Ramulu said ${i} palms in the plantation look thirsty. Did the motor run today?`),t>40&&e.push(`The mosambi basins near the road are dry \u2013 ${t} trees. Check the valve.`),s>40&&e.push(`There are many orange bunches on the palms (${s}). The collection centre weighs FFB until 6 PM.`),At("groceries")<3&&e.push("Rice and dal are almost finished. Please bring groceries from the kirana."),n.loan>35e4&&e.push("The bank loan keeps growing. Let us sell the fruit before prices fall."),mn()===9&&li(Ie()).d<19&&e.push("Bathukamma is here! The girls are collecting tangedu and gunugu flowers."),n.milked!==Ie()&&e.push("The buffalo is waiting to be milked. The dairy point pays well for fresh milk."),e.push("Our elders always said: the land gives back what you give it.","Ask the officer at the Rythu Vedika before buying expensive pesticides.","The children want to ride in the tractor-trailer to the santha this week."),e[Math.floor(Math.random()*Math.min(e.length,3))]}function g2(){let n=["mosambi_a","ffb","maize","groundnut","cotton","tomato"].filter(s=>et[s]),e=n[Math.floor(Math.random()*n.length)],t=P.pmul&&P.pmul[e]||1,i=t>1.08?"going up nicely":t<.93?"very low \u2013 better wait":"steady";return`Chai-wallah: "${et[e].name} prices are ${i} this week \u2013 \u20B9${Js(e).toFixed(1)} at the centre."`}function Zv(n){try{localStorage.setItem(Uc(n),JSON.stringify(se())),de(n===0?"Autosaved.":`Saved to slot ${n}.`,n===0?-1:1)}catch(e){de("Save failed: "+e.message,3)}}function Oc(){Yn==="play"&&Zv(0)}window.grameenSave=Oc;document.addEventListener("visibilitychange",()=>{document.hidden&&Oc()});function u0(n,e){let t=De(n);(t._html!==e||!t.firstChild)&&(t._html=e,t.innerHTML=e)}function Kt(n){return String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}var Cn=n=>`${Math.round(n*100)}%`;function Hi(n,e=100,t=""){return`<span class="bar ${t}"><i style="width:${fi(n/e*100,0,100)}%"></i></span>`}function de(n,e=0){if(e<0)return;n=String(n),n.startsWith("!")&&(n=n.slice(1),e=Math.max(e,2),ft.bad());let t=document.createElement("div");for(t.className="toast l"+e,t.textContent=n,De("#toasts").prepend(t);De("#toasts").children.length>4;)De("#toasts").lastChild.remove();setTimeout(()=>t.classList.add("fade"),4200),setTimeout(()=>t.remove(),5e3)}function Ci(){Ri(),ts(),zc(),c0()}var x2=n=>/thunder|storm/i.test(n)?"\u26C8\uFE0F":/heavy rain/i.test(n)?"\u{1F327}\uFE0F":/rain|shower|drizzle/i.test(n)?"\u{1F326}\uFE0F":/cloud|overcast/i.test(n)?"\u26C5":/haze|mist|fog/i.test(n)?"\u{1F32B}\uFE0F":qn()>18.5||qn()<5.5?"\u{1F319}":"\u2600\uFE0F",lr=null;function Ri(){if(Yn!=="play")return;let n=se(),e=n.weather,t=`<div class="clockrow"><span class="clock">${sd(n.min)}</span><span class="wxi">${x2(e.cond)}</span><span class="temp">${Yp().toFixed(0)}\xB0</span></div>
   <div class="date">${_i(Ie())} \xB7 ${sm()} \xB7 ${rm()} karte${n.power?"":' \xB7 <b class="warn">\u26A1 Power cut</b>'}</div>`;if(Je){let i=n.tractor;t+=`<div class="dash"><b>${Math.abs(Bt*3.6).toFixed(0)}</b> km/h <span class="fuel">\u26FD ${Hi(i.fuel,60,i.fuel<8?"low":"gold")}</span>${i.hitch?`<span class="chip ${i.lowered?"ok":""}">${vn[i.hitch].name.split(" ")[0]}${i.hitch==="trailer"?` \xB7 ${_a().toFixed(0)} kg`:i.lowered?" \xB7 WORKING":" \xB7 raised"}</span>`:""}${i.hitch==="seeddrill"?`<span class="chip">\u{1F331} ${i.hopper.kg.toFixed(0)}</span>`:""}${i.hitch==="sprayer"?`<span class="chip">\u{1F4A7} ${i.boom.L.toFixed(0)} L</span>`:""}</div>`}if(De("#hud-left").innerHTML=t+P2(),De("#hud-mid").innerHTML=`<div class="cash"><span>\u20B9</span><b>${Ye(lr!=null?lr:n.cash)}</b></div><div class="stats"><span title="Energy">\u26A1${Hi(n.player.energy,100,n.player.energy<25?"low":"gold")}</span><span title="Food">\u{1F35B}${Hi(n.player.food,100,n.player.food<25?"low":"")}</span></div>`,lr==null||Math.abs(lr-n.cash)<1)lr=n.cash;else{let i=lr;lr=n.cash,Im(De("#hud-mid .cash b"),i,n.cash,Ye)}De("#hud-right").innerHTML=`<div class="seg">${[1,5,20].map(i=>`<button class="${Re.speed===i?"on":""}" data-act="speed:${i}">${i}\xD7</button>`).join("")}</div>
   <button class="ic" data-act="audio:cycle" title="Music / sound">${Re.music?"\u{1F50A}":Re.sfx?"\u{1F509}":"\u{1F507}"}</button><button class="ic" data-act="cam" title="Camera">${Vt===1?"\u{1F441}":"\u{1F3A5}"}</button><button class="ic ${Vt===2?"on":""}" data-act="map" title="Map">\u{1F5FA}\uFE0F</button><button class="farm" data-act="farm">\u{1F4F1} FARM</button>`}var y2=n=>Pt()&&Vt!==2?n.filter(e=>!/inspect|plotinfo|tinfo|pumppanel|hiretill|hireharvest|paint/.test(e.id)).slice(0,3):n;function ts(){if(Yn!=="play")return;let n=Ht,e="";Vt===2?(e=`<div class="card"><b>Map</b><br><small>Drag to pan, pinch to zoom, tap a tree to inspect.</small><div class="places">${Hv.map((t,i)=>`<button data-act="travel:${i}">${t[0]}</button>`).join("")}</div></div>`,n&&(e+=Sv(n))):n&&(e=Sv(n)),u0("#card",e),u0("#actions",xt?"":y2(jv(n)).map(t=>`<button class="act ${t.cls}" data-act="${t.id}">${t.label}</button>`).join(""))}function Sv(n){var e;if(Pt())return v2(n);if(n.kind==="mos"){let t=n.obj;return`<div class="card"><b>Mosambi ${t.id}</b> \xB7 ${(t.age/365).toFixed(1)} yrs<br>${ud(t)}${Zi(t)?` \xB7 ${t.fruits} fruit @ ${t.fw.toFixed(0)} g`:""}<br>Health ${Hi(t.health)} Water ${Hi(t.moisture,1,t.moisture<.3?"low":"blue")}<br>Weeds ${Hi(t.weeds,100,"low")}${t.psylla>10?' <b class="warn">Psylla</b>':""}${t.canker>10?' <b class="warn">Canker</b>':""}</div>`}if(n.kind==="palm"){let t=n.obj;return`<div class="card"><b>Oil palm ${t.id}</b> \xB7 ${(t.age/365).toFixed(1)} yrs<br>Ripe bunches: <b>${t.ripe.length}</b>${t.ripe.some(i=>i>7)?' <b class="warn">over-ripe</b>':""} \xB7 developing ${t.bunches.length}<br>Health ${Hi(t.health)} Water ${Hi(t.moisture,1,t.moisture<.3?"low":"blue")}<br>Weeds ${Hi(t.weeds,100,"low")}${t.beetle>10?' <b class="warn">Beetle</b>':""}</div>`}if(n.kind==="tile"){let t=n.obj,i=n.k,s=t.cut[i]?"Stubble (harvested)":t.sown[i]?t.stage==="Ready"?"Ripe \u2013 harvest":`${((e=fn[t.crop])==null?void 0:e.name)||"Crop"} ${Cn(t.growth)}`:["Unploughed","Ploughed","Fine tilth (rotavated)"][t.soil[i]],r=se().jobs.find(a=>a.plot===t.id);return`<div class="card"><b>${t.name}</b> \xB7 patch ${String.fromCharCode(65+i%8)}${Math.floor(i/8)+1}<br>This patch: <b>${s}</b><br>Ploughed ${Cn(hs(t))} \xB7 sown ${Cn(Cr(t))} \xB7 weeds ${t.weeds.toFixed(0)}%${r?`<br><b class="ok">Job: ${Kt(r.title)} \u2013 \u20B9${Ye(r.reward)}${r.taken?"":" (accept at Rythu Vedika)"}</b>`:""}</div>`}if(n.kind==="dog")return'<div class="card"><b>Raju</b><br><small>The farm dog. He follows you everywhere.</small></div>';if(n.kind==="tractor"){let t=se().tractor;return`<div class="card"><b>Tractor</b> \xB7 Diesel ${t.fuel.toFixed(1)} L \xB7 ${t.hitch?vn[t.hitch].name:"no implement"}</div>`}if(n.kind==="ramulu"){let t=se().contracts.find(i=>i.ramulu);return`<div class="card"><b>Ramulu</b> \xB7 farmhand<br><small>${t?`Today: ${Ki[t.job].name}`:"Waiting for work near the shed"}</small></div>`}if(n.kind==="family"){let t=qn();return`<div class="card"><b>Sujatha</b> ${Pt()?"(your mother)":"(your wife)"}<br><small>${t>=6&&t<9||t>=18&&t<21?"Cooking in the kitchen":"Working around the house"}</small></div>`}if(n.kind==="anchor"){let t=n.id,i=n.obj.te?`<br><span class="te">${n.obj.te}</span>`:"";if(t.startsWith("pump_")){let s=t.slice(5),r=se().pumps[s];return`<div class="card"><b>${n.obj.name}</b><br>${r.broken?'<b class="warn">Motor burnt out</b>':Ir(s)?'<b class="ok">RUNNING</b>':"Stopped"} \xB7 borewell ${pc(s).toFixed(0)} L/min<br>Timer ${r.auto?`${r.t0}:00\u2013${r.t1}:00`:"off"} \xB7 today ${(r.today/1e3).toFixed(1)} kL</div>`}if(t.startsWith("valve_"))return`<div class="card"><b>${n.obj.name}</b><br>${hf(t)?'<b class="ok">OPEN</b>':'<b class="warn">CLOSED</b>'}</div>`;if(t.startsWith("gate_")){let s=se().plots[+t.slice(5)];return`<div class="card"><b>${n.obj.name}</b><br>Gate ${s.gate?"OPEN":"closed"} \xB7 Canal ${mc()?As()?"flowing today":"not your turn today":"closed this month"}</div>`}return t==="store"?`<div class="card"><b>${n.obj.name}</b>${i}<br><small>Bag: ${qr("bag")} \xB7 Seed: ${qr("seedbag")}${se().tools.sprayer?" \xB7 Sprayer: "+qr("sprayer"):""}</small></div>`:t==="cattle"?`<div class="card"><b>${n.obj.name}</b>${i}<br><small>Milk in store: ${At("milk").toFixed(0)} L \xB7 ${se().milked===Ie()?"milked today":"not milked yet today"}</small></div>`:`<div class="card"><b>${n.obj.name}</b>${i}</div>`}return""}var Tv=n=>n>.7?"\u{1F600}":n>.4?"\u{1F642}":"\u{1F61F}";function v2(n){let e=(t,i,s)=>`<div class="card kidcard"><span>${t}</span><div><b>${i}</b><br>${s}</div></div>`;if(n.kind==="mos"){let t=n.obj;return e("\u{1F34A}","Mosambi tree",t.moisture<.35?"\u{1F61F} I am thirsty!":t.weeds>50?"\u{1F33F} Weeds tickle me!":Es(t)?"\u{1F7E1} My fruit is ripe!":`${Tv(t.health/100)} I am growing!`)}if(n.kind==="palm"){let t=n.obj;return e("\u{1F334}","Oil palm",t.ripe.length?"\u{1F7E0} Ripe bunch! Call Nanna.":t.moisture<.35?"\u{1F61F} I am thirsty!":`${Tv(t.health/100)} Not ripe yet.`)}if(n.kind==="tile"){let t=n.obj,i=n.k;return e(t.cut[i]?"\u{1F7EB}":t.stage==="Ready"?"\u{1F33E}":t.sown[i]?"\u{1F331}":"\u{1F7EB}","Field",t.cut[i]?"All done here!":t.sown[i]?t.stage==="Ready"?"Golden and ready!":"Shhh\u2026 seeds are growing.":t.soil[i]?"Soft soil, ready for seeds!":"Hard soil. Dig it soft!")}return n.kind==="dog"?e("\u{1F436}","Raju","Woof! Pet me!"):n.kind==="tractor"?e("\u{1F69C}","Tractor","Nanna drives. You are the captain!"):n.kind==="ramulu"?e("\u{1F474}\u{1F3FD}","Ramulu thatha","He knows every tree."):n.kind==="family"?e("\u{1F469}\u{1F3FD}","Amma","She has food for you."):n.obj&&n.obj.name?e("\u{1F4CD}",n.obj.name,""):""}function _2(n){let e=fn[n.crop],t=se().jobs.find(i=>i.plot===n.id);return n.owner==="nbr"?`<p>${Kt(n.name)} belongs to a neighbour.</p>${t?`<p class="ok">Open job: <b>${Kt(t.title)}</b> \u2013 \u20B9${Ye(t.reward)}, due ${_i(t.due)}. ${t.taken?"You accepted it.":"Accept it at the Rythu Vedika job board."}</p>`:"<p>No work offered here now. Check the Rythu Vedika job board.</p>"}`:`<table><tr><td>Stage</td><td>${n.stage}${e?` \u2013 ${e.name} ${Cn(n.growth)}`:""}</td></tr><tr><td>Ploughed / sown</td><td>${Cn(hs(n))} / ${Cn(Cr(n))}</td></tr><tr><td>Soil water</td><td>${Hi(n.moisture,1,"blue")} ${Cn(n.moisture)}</td></tr><tr><td>Weeds / pests</td><td>${n.weeds.toFixed(0)}% / ${n.pest.toFixed(0)}%</td></tr><tr><td>Nitrogen</td><td>${n.n.toFixed(0)} (${va(n.n)})</td></tr><tr><td>Canal gate</td><td>${n.gate?"open":"closed"}</td></tr>${e?`<tr><td>Health / yield outlook</td><td>${n.health.toFixed(0)}% / ${Cn(n.yp)}</td></tr><tr><td>Expected</td><td>${Ye(e.yieldKg*n.yp*Cr(n))} kg</td></tr>`:""}</table>
  <p class="small">Each field is 64 patches of 8\xD78 m. Plough every patch (hoe, cultivator or rotavator \u2013 rotavated patches yield 5% more), sow it (seed bag or seed drill), open the canal gate on the south bund, top-dress urea, hoe or spray, and cut it when ripe (sickle or harvester).</p>`}function Ev(n){return`<table class="small"><tr><td>N</td><td>${n.n.toFixed(0)} ${va(n.n)}</td><td>P</td><td>${n.p.toFixed(0)} ${va(n.p)}</td></tr><tr><td>K</td><td>${n.k.toFixed(0)} ${va(n.k)}</td><td>Micro</td><td>${n.mi.toFixed(0)} ${va(n.mi)}</td></tr></table>`}function b2(n){let e=n.obj;return n.kind==="mos"?`<p><b>${ud(e)}</b>${e.bahar?` \xB7 bahar ${e.bahar}`:""}<br>Age ${(e.age/365).toFixed(1)} years \xB7 health ${e.health.toFixed(0)}%</p>
    <table><tr><td>Soil water</td><td>${Cn(e.moisture)} ${Hi(e.moisture,1,"blue")}</td></tr><tr><td>Fruit</td><td>${e.fruits} @ ${e.fw.toFixed(0)} g \xB7 quality ${Cn(e.q)}</td></tr><tr><td>Expected yield</td><td>${Mo(e).toFixed(0)} kg</td></tr>
    <tr><td>Psylla / canker / gummosis</td><td>${e.psylla.toFixed(0)} / ${e.canker.toFixed(0)} / ${e.gum.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${e.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${e.yearKg.toFixed(0)} kg</td></tr></table>${Ev(e)}
    <p class="small"><b>Bahar:</b> close the mosambi valve until soil water stays under 30% for 21 days ("Rested"), then irrigate heavily in a window \u2013 Ambe (Jan\u2013Feb), Mrig (Jun\u2013Jul) or Hasta (Sep\u2013Oct). Fruit matures ~220 days after flowering.</p>`:`<p>Age ${(e.age/365).toFixed(1)} years \xB7 health ${e.health.toFixed(0)}%</p><table><tr><td>Soil water</td><td>${Cn(e.moisture)} ${Hi(e.moisture,1,"blue")}</td></tr><tr><td>Ripe bunches</td><td>${e.ripe.length} (${pd(e).toFixed(1)} kg each)${e.ripe.some(t=>t>7)?' \u2013 <b class="warn">over-ripe</b>':""}</td></tr><tr><td>Developing bunches</td><td>${e.bunches.length}</td></tr><tr><td>Bunches lost</td><td>${e.lost}</td></tr><tr><td>Beetle / bud rot</td><td>${e.beetle.toFixed(0)} / ${e.budRot.toFixed(0)}</td></tr><tr><td>Weeds</td><td>${e.weeds.toFixed(0)}%</td></tr><tr><td>Harvested this year</td><td>${e.yearKg.toFixed(0)} kg</td></tr></table>${Ev(e)}<p class="small">A bunch ripens ~150 days after flowering (loose orange fruitlets) and rots 20 days later. Cut every 7\u201310 days with the pole and get FFB to the collection centre the same day.</p>`}function M2(){let n=se().tractor;return`<p>Diesel <b>${n.fuel.toFixed(1)} L</b> / 60 L \xB7 Implement: <b>${n.hitch?vn[n.hitch].name:"none"}</b></p><table>${Object.entries(vn).map(([e,t])=>`<tr><td>${t.name}</td><td>${se().machines[e]||e==="trailer"?"owned":se().rentals[e]===Ie()?"rented today":"\u2014"}</td><td class="small">${t.desc}</td></tr>`).join("")}</table>
  ${n.hitch==="trailer"?`<p>Trailer load: ${Object.entries(se().cargo).filter(([,e])=>e>0).map(([e,t])=>`${et[e].name} ${t.toFixed(0)} kg`).join(", ")||"empty"}</p>`:""}${n.hitch==="seeddrill"?`<p>Seed hopper: ${n.hopper.kg.toFixed(1)} ${n.hopper.crop?fn[n.hopper.crop].name:""}</p>`:""}${n.hitch==="sprayer"?`<p>Boom tank: ${n.boom.L.toFixed(0)} L ${n.boom.chem?et[n.boom.chem].name:""}</p>`:""}
  <p class="small">Hitch at the rack beside the garage. On a field press <b>Lower</b> and drive slowly: every 8\xD78 m patch you pass gets ploughed / sown / sprayed / harvested. The boom sprayer also treats orchard trees you drive past.</p>`}function d0(n){let e=se().pumps[n];return`<p>${bd[n].name}: yield this month <b>${pc(n).toFixed(0)} L/min</b>. ${e.broken?'<b class="warn">Motor burnt out.</b>':Ir(n)?'<b class="ok">Running</b>':"Stopped"}${se().power?"":' \xB7 <b class="warn">Power cut</b>'}</p>
   <table><tr><td>Daily timer</td><td><button data-act="pset:${n}|auto">${e.auto?"Enabled":"Disabled"}</button></td></tr>
   <tr><td>Start</td><td><button data-act="pset:${n}|t0|-1">\u2212</button> ${e.t0}:00 <button data-act="pset:${n}|t0|1">+</button></td></tr>
   <tr><td>Stop</td><td><button data-act="pset:${n}|t1|-1">\u2212</button> ${e.t1}:00 <button data-act="pset:${n}|t1|1">+</button></td></tr>
   <tr><td>Valves</td><td>${n==="palm"?`West ${e.valves[0]?"open":"closed"}, East ${e.valves[1]?"open":"closed"}`:e.valves[0]?"open":"closed"} <small>(turn them by hand at the red/green wheels in the field)</small></td></tr>
   <tr><td>Pumped today</td><td>${(e.today/1e3).toFixed(1)} kL</td></tr></table>
   <p class="small">Never run the pump with every valve closed \u2013 the motor overheats and burns out.</p>`}function r0(n){let e=(n==="fruit"?["mosambi_a","mosambi_b","mosambi_c"]:n==="opc"?["ffb","ffb_low"]:n==="dairy"?["milk"]:["paddy","maize","groundnut","cotton","tomato"]).filter(r=>et[r]),t=se().tractor,i=t.hitch==="trailer"&&(Je||Math.hypot(t.x-x.player.position.x,t.z-x.player.position.z)<30),s=e.map(r=>{let a=se().cargo[r]||0,o=At(r),l=xc(r,1,!0),c=n==="dairy"?0:Wt.transportPerKg;return`<tr><td>${et[r].name}</td><td>\u20B9${Js(r).toFixed(1)}</td>
    <td>${a>=1?`${a.toFixed(0)} ${et[r].unit} ${i?`<button class="primary" data-act="sellc:${r}|${n}">Sell \u20B9${Ye(l.net*a)}</button>`:"<small>trailer not here</small>"}`:"\u2013"}</td>
    <td>${o>=1?`${o.toFixed(0)} ${et[r].unit} <button data-act="sells:${r}|${n}">${n==="dairy"?"Sell":"Send by auto"} \u20B9${Ye(l.net*o-o*c)}</button>`:"\u2013"}</td></tr>`}).join("");return`<p class="small">Bring produce in your <b>tractor-trailer</b> (load it at the store) for full price. Produce still at the farm can be sent by auto-rickshaw for \u20B9${Wt.transportPerKg}/kg.${n==="fruit"?` The commission agent (adthi) keeps ${Math.round(Wt.commission*(1-Fi.bonus("commCut"))*1e3)/10}% and hamali (loading and weighing) is \u20B9${Wt.hamali*100}/quintal.`:n==="opc"?` FFB is paid at the state-notified price: \u20B9${Ye((se().ffbNotice||{}).t||0)}/tonne this month (OER ${(se().ffbNotice||{}).oer||"\u2013"}%). Bunches must arrive within 24 hours of cutting.`:n==="dairy"?"":` Hamali \u20B9${Wt.hamali*100}/quintal. Paddy is bought at MSP plus the \u20B9500 Sanna bonus.`}${Gr("vyaparam")>1?` <b>Bargaining bonus +${(Fi.bonus("price")*100).toFixed(1)}%.</b>`:""}</p>
   <table class="sell"><tr><th>Produce</th><th>Price</th><th>In trailer</th><th>At farm store</th></tr>${s}</table>`}function a0(n){let e=n==="kirana"?["groceries"]:n==="fuel"?["diesel"]:Object.keys(et).filter(i=>["Fertilizer","Pesticide","Seed"].includes(et[i].cat)),t=n==="fert"?Object.entries(ns).filter(([,i])=>i.price).map(([i,s])=>`<tr><td>${s.icon} ${s.name}<br><small>${s.desc||""}</small></td><td>tool</td><td>\u20B9${Ye(s.price)}</td><td>${se().tools[i]?"owned":""}</td><td>${se().tools[i]?"":`<button data-act="buytool:${i}">Buy</button>`}</td></tr>`).join(""):"";return`<p>Cash: <b>\u20B9${Ye(se().cash)}</b></p><table class="sell"><tr><th>Item</th><th>Pack</th><th>Price</th><th>Have</th><th></th></tr>${t}${e.map(i=>{let s=et[i],r=s.pack*s.buy;return`<tr><td>${s.name}<br><small>${s.desc||""}</small></td><td>${s.pack} ${s.unit}</td><td>\u20B9${Ye(r)}</td><td>${At(i).toFixed(i==="insecticide"||i==="fungicide"?2:0)}</td><td class="buycell">${f0(i,`data-pk="${r}" data-shop="${n}"`)}<button class="primary ${r*(di[i]||1)>se().cash?"dim":""}" data-buy="${i}" data-act="buy:${i}|${di[i]||1}|${n}">Buy <b>\u20B9${Ye(r*(di[i]||1))}</b></button></td></tr>`}).join("")}</table>`}function o0(){let n=se();return`<p>Cash: <b>\u20B9${Ye(n.cash)}</b>. Buy machines, or rent them for a day from the Custom Hiring Centre (delivered to your rack until midnight).</p><table class="sell"><tr><th>Machine</th><th>Buy</th><th>Rent / day</th></tr>${Object.entries(vn).filter(([e])=>e!=="trailer").map(([e,t])=>`<tr><td><b>${t.name}</b><br><small>${t.desc}</small></td><td>${n.machines[e]?"Owned":`<button data-act="buymach:${e}">\u20B9${Ye(t.price)}</button>`}</td><td>${n.machines[e]?"":n.rentals[e]===Ie()?"Rented today":`<button data-act="rentmach:${e}">\u20B9${Ye(t.rent)}</button>`}</td></tr>`).join("")}</table><p class="small">The Grameen Bank next door gives KCC loans at 7%.</p>`}var b0=n=>"#"+n.toString(16).padStart(6,"0");function M0(){let n=se().custom;return`<p>Shirt</p><div class="row">${Eo.map((e,t)=>`<button class="swatch ${n.shirt===t?"on":""}" style="background:${b0(e)}" data-act="wear:shirt|${t}"></button>`).join("")}</div>
   <p>Lower</p><div class="row">${Ao.map((e,t)=>`<button class="${n.lower===t?"on":""}" data-act="wear:lower|${t}">${e[0]}</button>`).join("")}</div>
   <p>Head / towel</p><div class="row">${_c.map((e,t)=>`<button class="${n.towel===t?"on":""}" data-act="wear:towel|${t}">${e[0]}</button>`).join("")}</div>`}function Jv(){let n=se().custom;return`<p>Repainting costs \u20B96,000.</p><div class="row">${Lo.map((e,t)=>`<button class="swatch big ${n.tractor===t?"on":""}" style="background:${b0(e)}" data-act="paint:${t}"></button>`).join("")}</div>`}function w0(){let n=se();return`<p>Neighbours post field work here. Do it with your own machines or by hand; you get paid when it is done.</p>${n.jobs.length?n.jobs.map(e=>`<div class="card"><b>${Kt(e.title)}</b> \u2013 \u20B9${Ye(e.reward)}<br><small>${e.type==="plough"?"Plough at least 90% of the field":"Cut all the ripe paddy"} \xB7 due ${_i(e.due)}</small> ${e.taken?'<b class="ok">Accepted</b>':`<button class="primary" data-act="takejob:${e.id}">Accept</button>`}</div>`).join(""):"<p>No jobs posted today. Check again tomorrow.</p>"}<p class="small">Fields N1 and N2 are west of the farm, north of the leased land. Jobs completed: ${n.stats.jobs||0}.</p>`}function w2(){let n=mn(),e=[];e.push(`<b>Season:</b> ${bo(n)} (${["Yasangi (Rabi)","Yasangi (Rabi)","Yasangi harvest","Summer \u2013 irrigate trees","Summer \u2013 irrigate trees","Vanakalam (Kharif) sowing","Vanakalam sowing","Vanakalam","Vanakalam","Kharif harvest / Yasangi prep","Yasangi sowing","Yasangi"][n]}).`);let t=Object.entries(fn).filter(([,i])=>i.months.includes(n)).map(([,i])=>i.name);return e.push(`<b>Can be sown now:</b> ${t.join(", ")||"nothing \u2013 prepare land"}.`),e.push("<b>Mosambi:</b> 500 g N, 300 g P, 600 g K per tree per year in 2\u20133 splits. Spray imidacloprid at new flush against psylla."),e.push("<b>Oil palm:</b> harvest every 7\u201310 days; deliver FFB within 24 hours. Needs 150\u2013250 L water per palm per day in summer."),e.push("<b>Schemes:</b> Rythu Bharosa pays \u20B96,000/acre each season; the date is announced by the state. Solar pumps under PM-KUSUM are subsidised (FARM \u25B8 Customize)."),e.map(i=>`<p>${i}</p>`).join("")}function S2(){let n=ld(5),e=["mosambi_a","ffb","maize","paddy","groundnut","cotton","tomato","milk"].filter(i=>et[i]),t=["Agriculture officers advise soil testing before Vanakalam sowing \u2013 free at the Rythu Vedika.","Oil palm growers: deliver FFB within 24 hours of cutting to get the full TG Oilfed price.","Citrus psylla is active on new flush \u2013 inspect mosambi leaves and spray if needed.","Rythu Bharosa instalments are credited in phases, smallest holdings first.","Drip irrigation saves up to 40% water \u2013 check your laterals for blocked emitters.","Farmers are advised to keep harvested paddy covered \u2013 rain is likely this week."];return`<div class="grid"><div><b>Weather (IMD Hyderabad)</b><br>${n.map(i=>`${_i(i.day).slice(0,10)}: ${i.cond}, ${i.tMin.toFixed(0)}\u2013${i.tMax.toFixed(0)}\xB0C${i.rain>1?`, rain ${i.rain.toFixed(0)} mm`:""}`).join("<br>")}</div>
  <div><b>Market prices today</b><br>${e.map(i=>`${et[i].name}: \u20B9${Js(i).toFixed(1)}/${et[i].unit}`).join("<br>")}</div></div>
  <p><b>Rythu news:</b> ${t[Ie()%t.length]}</p><p class="small">Watching took 30 minutes.</p>`}function T2(){return"<ul><li><b>Tools:</b> choose a tool on the bottom bar; actions that use it turn green. Fill bags at the store, the can at taps, cisterns or the canal.</li><li><b>Trees:</b> pick mosambi by hand, cut palm bunches with the pole, weed basins with the hoe, pour water, apply fertilizer, spray.</li><li><b>Irrigation:</b> start the motor at the pump house; open or close valves by hand at the wheels in the field (green = open); set daily timers on the starter panel.</li><li><b>Fields:</b> 64 patches each. Dig (hoe) or plough (cultivator/rotavator), sow (seed bag/drill), open the canal gate, top-dress, cut with the sickle or harvester.</li><li><b>Selling:</b> load the trailer at the store, drive to the village. FFB and milk spoil fast.</li><li><b>Jobs:</b> the Rythu Vedika board pays for ploughing or harvesting neighbours' fields.</li><li><b>You:</b> eat (stove, or ask Sujatha), sleep, have chai. Tired farmers move slowly.</li><li>1\xD7/5\xD7/20\xD7 speed up time. Keyboard: WASD, E act, F drive, R lower, M map, 1\u20139 tools.</li></ul>"}function E2(){let n=iv();return`<p class="small">Ravi gets better at whatever he does himself. Each level makes that work faster and less tiring, and adds a bonus.</p>
  <div class="rankcard"><span class="rk-ic">\u{1F3C5}</span><div><b>${n.en}</b> <span class="te">${n.te}</span><br><small>Total skill level ${n.total} / ${Object.keys(Br).length*Ac}</small></div></div>
  <div class="grid">${Object.entries(Br).map(([e,t])=>{let i=Qy(e);return`<div class="skill"><div class="sk-h"><span class="sk-ic">${t.icon}</span><b>${t.name}</b><span class="lv">Lv ${i.l}</span></div><span class="te">${t.te}</span>
    <span class="bar gold wide"><i style="width:${Math.round(i.frac*100)}%"></i></span><small>${i.l>=Ac?"Mastered":`${i.need} XP to level ${i.l+1}`}</small>
    <p class="small">${t.desc}</p><p class="ok small">${i.l>1?Br[e].perk(i.l):"No bonus yet \u2013 practise to improve."}</p></div>`}).join("")}</div>`}var Wr=null;function A2(n,e){let t=0,i=()=>{clearInterval(s),n.textContent=e,Wr=null},s=setInterval(()=>{if(!n.isConnected){clearInterval(s),Wr===i&&(Wr=null);return}t+=2,n.textContent=e.slice(0,t),t%6===0&&ft.talk(),t>=e.length&&i()},24);Wr&&Wr(),Wr=i}function R2(n){let e={sujatha:Rt.family,ramulu:Rt.ramulu}[n];if(!e||!x.player)return;let t=x.player.position;Math.hypot(e.position.x-t.x,e.position.z-t.z)<6&&(e.rotation.y=Math.atan2(t.x-e.position.x,t.z-e.position.z),Cs(e,"talk",4))}function Av(n,e,t,i){let s=document.createElement("div");s.className="receipt";let r=t.net-i,a=(l,c)=>Math.abs(c)>=.5?`<tr><td>${l}</td><td>${c<0?"\u2212":""}\u20B9${Ye(Math.abs(c))}</td></tr>`:"";s.innerHTML=`<div class="rc-h">\u{1F9FE} ${Pt()?"We sold it!":"Patti \xB7 sale bill"}</div><div class="rc-k">${et[n].name}<b>${e.toFixed(0)} ${et[n].unit}</b></div>${Pt()?"":`<table>${a(`Sale @ \u20B9${(t.gross/e).toFixed(2)}`,t.gross)}${a("Commission",-t.comm)}${a("Hamali",-t.hamali)}${a("Auto transport",-i)}</table>`}<div class="rc-t">You get <b>\u20B90</b></div>`,document.body.appendChild(s),Im(s.querySelector(".rc-t b"),0,r,l=>"\u20B9"+Ye(l),1100);let o=()=>{s.classList.add("out"),setTimeout(()=>s.remove(),300)};s.onclick=o,setTimeout(o,4200)}var di={hn:4,hd:1},f0=(n,e="")=>`<span class="stepper" data-q="${n}" ${e}><button data-act="qty:${n}|-1">\u2212</button><b>${di[n]||1}</b><button data-act="qty:${n}|1">+</button></span>`;function C2(n,e){let t=n.querySelector("b");t.textContent=di[e],Rm(t),ft.pop();let i=+n.dataset.pk,s=document.querySelector(`[data-buy="${e}"]`);s&&(s.dataset.act=`buy:${e}|${di[e]}|${n.dataset.shop}`,s.querySelector("b").textContent="\u20B9"+Ye(i*di[e]),s.classList.toggle("dim",i*di[e]>se().cash));let r=De("#hirecost");r&&(r.textContent="\u20B9"+Ye(di.hn*di.hd*Wt.wage))}function I2(){let n=+De("#loanamt").value,e=De("#loanout");e&&(e.innerHTML=`<b>\u20B9${Ye(n)}</b><small>costs about \u20B9${Ye(n*Wt.loanRate)} interest a year (\u20B9${Ye(n*.04)} if you repay on time)</small>`)}function kc(n,e,t,i,s){let r=0,a=()=>{let o=n[r],l=qm(o.who),c=r===n.length-1;if(pi={title:e,story:!0},De("#dialog").innerHTML=`<div class="scene ${o.who==="narrator"?"narr":""}"><div class="sc-head"><span class="chap">${Kt(e)}</span>${t?`<span class="te">${t}</span>`:""}</div>
      <div class="sc-body"><div class="portrait" style="--pc:${l.color}"><span>${l.icon}</span></div><div class="sc-text"><b class="who" style="color:${l.color}">${Kt(l.name)}</b>${l.role?`<small>${Kt(l.role)}</small>`:""}<p class="tw"></p></div></div>
      <div class="sc-foot"><span class="dots">${n.map((h,u)=>`<i class="${u===r?"on":""}"></i>`).join("")}</span>${c&&s?`<span class="choices">${s.map((h,u)=>`<button class="${u===0?"primary":""}" data-ch="${u}">${Kt(h.label)}</button>`).join("")}</span>`:`<button class="primary" id="scnext">${c?i?"Continue \u25B6":t?"Let's begin \u25B6":"OK \u2714":"Next \u25B6"}</button>`}</div></div>`,De("#dialog").classList.remove("hidden"),A2(De("#dialog .tw"),o.text),R2(o.who),c&&s){for(let h of De("#dialog").querySelectorAll("[data-ch]"))h.onclick=u=>{u.stopPropagation(),ft.click();let d=s[+h.dataset.ch];Vo();let f=d.fx?d.fx():null;f&&kc([{who:f.who||"narrator",text:f.text}],e,""),Ri()};return}De("#scnext").onclick=h=>{if(h.stopPropagation(),ft.click(),Wr){Wr();return}if(c)if(Vo(),af){let u=af;af=null,u()}else setTimeout(()=>Bo(),300);else r++,a()}};i&&ft.coin(),a()}function P2(){let n=zr(),e=Gi(),t=Oo();if(Re.questMin)return`<div class="quest min" data-act="questtoggle">\u{1F4DC} ${n?`Ch. ${e.ch+1}: ${Kt(n.title)}`:"Chores"} \u25BE</div>`;if(Pt()){let r=n&&n.goals.find(c=>!Hr(c).done),a=t.list.find(c=>c.n<c.need),o=r?Uo(r,n):a?a.text:"All done! Go and play!",l=r?Hr(r):{label:a&&a.need>1?`${a.n}/${a.need}`:""};return`<div class="quest kidq"><b>${Kt(o)}</b>${l.label?`<em>${l.label}</em>`:""}${r?`<div class="dots">${n.goals.map(c=>`<i class="${Hr(c).done?"on":""}"></i>`).join("")}</div>`:""}</div>`}let i=n?n.goals.map(r=>{let a=Hr(r);return`<li class="${a.done?"done":""}"><i>${a.done?"\u2714":"\u25CB"}</i>${Kt(Uo(r))}${a.label?` <em>${a.label}</em>`:""}</li>`}).join(""):"",s=t.list.map(r=>`<li class="${r.n>=r.need?"done":""}"><i>${r.n>=r.need?"\u2714":"\u25CB"}</i>${Kt(r.text)}${r.need>1?` <em>${r.n}/${r.need}</em>`:""}</li>`).join("");return`<div class="quest" data-act="questtoggle">${n?`<div class="qh">\u{1F4DC} Chapter ${e.ch+1} \xB7 ${Kt(n.title)}</div><ul>${i}</ul>`:'<div class="qh">\u{1F3C6} Story complete</div>'}<div class="qh sub">\u2600\uFE0F Today's chores${t.claimed?" \u2714":""}</div><ul>${s}</ul></div>`}function L2(){let n=Gi();return'<p class="small">The main story: <b>Matti Bidda</b> (Son of the Soil). You can also play freely \u2013 chapters complete whenever you do the work.</p>'+Cc.map((e,t)=>{let i=n.finished||t<n.ch?"done":t===n.ch?"now":"locked";return`<div class="card chapter ${i}"><b>${t+1}. ${Kt(e.title)}</b> <span class="te">${e.te}</span> <span class="badge">${i==="done"?"\u2714 Done":i==="now"?"In progress":"\u{1F512}"}</span>
      ${i==="now"?`<ul>${e.goals.map(s=>{let r=Hr(s);return`<li>${r.done?"\u2714":"\u25CB"} ${Kt(Uo(s,e))} ${r.label}</li>`}).join("")}</ul><button data-act="replay">Replay chapter intro</button>`:""}</div>`}).join("")+`<h3>Village stories</h3><p class="small">Side stories happen when the time is right. Your choices change the farm.</p><div class="grid">${ef.map(e=>{let t=(n.side||{})[e.id]!==void 0;return`<div class="${t?"":"dim"}"><b>${t?Kt(e.title):"???"}</b> <span class="te">${t?e.te:""}</span><br><small>${t?`Happened on ${_i(n.side[e.id])}`:"Not yet happened"}</small></div>`}).join("")}</div><h3>Cast</h3><div class="grid">${Object.entries(Rc).filter(([e])=>!["narrator","ravi"].includes(e)).map(([,e])=>`<div><span class="avatar" style="--pc:${e.color}">${e.icon}</span> <b>${Kt(e.name)}</b><br><small>${Kt(e.role)}</small></div>`).join("")}</div>`}function D2(){if(Pt()){let e=["Orange means ripe, black means wait. That is the palm secret!","The buffalo likes it when you pet her neck.","When I was small, I climbed every tree on this farm!","Trees drink with their feet. That is why we pour water at the bottom.","Do you hear the birds? They wake up even before me."];return e[Math.floor(Math.random()*e.length)]}let n=["Your father planted the first palm saplings with his own hands three years ago. He would talk to them every evening.","Never cut a half-ripe bunch, babu. Wait until five or six fruitlets fall on the ground.","Close the mosambi valve for three weeks before the bahar. The tree must rest and then it flowers like a festival.","Rats love the palm bunches. A clean circle around the trunk keeps them away.","When the power comes at dawn, the motor must already be on the timer, or we lose the whole morning.","The buffalo gives more milk when she is fed green fodder."];return n[Math.floor(Math.random()*n.length)]}function N2(){let n=se().contracts.find(e=>e.ramulu);return`<p>Ramulu works one day at a time for \u20B9${Wt.wage}. He starts at 8 AM, and you can watch him working in the orchard until 5 PM.</p>${n?`<p class="ok">Today he is doing: <b>${Ki[n.job].name}</b>.</p>`:""}
   ${Object.entries(Ki).map(([e,t])=>`<button class="wide" data-act="ramulujob:${e}" ${n?"disabled":""}>${t.name}<small>About ${t.perWorker} ${e==="ffb"?"bunches":"trees"} a day</small></button>`).join("")}`}function Bn(n,e){pi={title:n},De("#dialog").innerHTML=`<div class="dlg"><div class="dh"><b>${Kt(n)}</b><button data-act="closedlg">\u2715</button></div><div class="db">${e}</div></div>`,De("#dialog").classList.remove("hidden")}function Ns(n){let e=De("#dialog .db");e&&(e.innerHTML=n),Ri()}function Vo(){pi=null,De("#dialog").classList.add("hidden"),Ci()}function p0(n){Nt=n,yn(),De("#panel").classList.remove("hidden")}function lf(){Nt=null,De("#panel").classList.add("hidden"),Ci()}var Rv=[["story","\u{1F4DC} Story"],["stickers","\u{1F3F7}\uFE0F Stickers"],["skills","\u2B50 Skills"],["overview","Overview"],["trees","Trees"],["fields","Fields"],["water","Water"],["store","Store"],["market","Market"],["labour","Labour"],["jobs","Jobs"],["finance","Finance"],["diary","Diary"],["custom","Customize"],["system","Settings"]];function yn(){if(!Nt)return;let n=se(),e="",t=Pt()?Rv.filter(i=>["story","stickers","store","system"].includes(i[0])):Rv;if(t.some(i=>i[0]===Nt)||(Nt="story"),Nt==="story")e=L2();else if(Nt==="stickers")e=`<h3>${Bm()} of ${Ec.length} stickers</h3><div class="album">${Ec.map((i,s)=>`<div class="stk ${Xd(i.id)?"got":""}" style="--r:${s*7%9-4}deg"><span>${i.icon}</span><b>${i.name}</b><small>${i.how}${Xd(i.id)?"":` \xB7 ${Om(i)}/${i.n}`}</small></div>`).join("")}</div>`;else if(Nt==="skills")e=E2();else if(Nt==="overview"){let i=ld(5),s=n.palms.reduce((l,c)=>l+c.ripe.length,0),r=n.mos.filter(Es).length,a=n.mos.filter(l=>l.moisture<.3).length,o=n.palms.filter(l=>l.moisture<.3).length;e=`<h3>${Kt(n.name)} \xB7 ${_i(Ie())}</h3>
    <div class="grid"><div><b>Today</b><br>${n.weather.cond}, ${n.weather.tMin.toFixed(0)}\u2013${n.weather.tMax.toFixed(0)}\xB0C, rain ${n.weather.rain.toFixed(0)} mm, ET\u2080 ${ad().toFixed(1)} mm</div>
    <div><b>Forecast</b><br>${i.map(l=>`${_i(l.day).slice(0,3)}: ${l.cond} ${l.tMax.toFixed(0)}\xB0`).join("<br>")}</div>
    <div><b>To do</b><br>${r?`${r} mosambi trees ready to pick<br>`:""}${s?`${s} ripe palm bunches<br>`:""}${a?`<span class="warn">${a} mosambi trees dry</span><br>`:""}${o?`<span class="warn">${o} palms dry</span><br>`:""}${n.plots.filter(l=>l.stage==="Ready"&&l.owner!=="nbr").length?"Field crop ready to harvest<br>":""}${At("ffb")>1?`<span class="warn">${At("ffb").toFixed(0)} kg FFB waiting \u2013 sell today</span><br>`:""}${n.milked!==Ie()?"Milk the buffalo<br>":""}${n.jobs.filter(l=>l.taken).map(l=>`Job: ${Kt(l.title)}<br>`).join("")}${n.player.food<30?"You are hungry \u2013 eat<br>":""}</div>
    <div><b>Money</b><br>Cash \u20B9${Ye(n.cash)}<br>KCC loan \u20B9${Ye(n.loan)}<br>Net \u20B9${Ye(n.cash-n.loan)}</div></div>
    <p class="small">Produced so far: mosambi ${Ye(n.stats.mosKg)} kg \xB7 FFB ${Ye(n.stats.ffbKg)} kg \xB7 field crops ${Ye(n.stats.cropKg)} kg \xB7 sales \u20B9${Ye(n.stats.revenue)} \xB7 jobs ${n.stats.jobs||0}</p>
    <button data-act="help">How to play</button>`}else if(Nt==="trees"){let i=(r,a)=>r.reduce((o,l)=>o+a(l),0)/r.length,s=cd.map((r,a)=>`${r}: ${n.mos.filter(o=>o.stage===a).length}`).join(" \xB7 ");e=`<h3>Mosambi \u2013 300 trees</h3><p>Health ${i(n.mos,r=>r.health).toFixed(0)}% \xB7 soil water ${Cn(i(n.mos,r=>r.moisture))} \xB7 ${s}<br>Fruit on trees: ${Ye(n.mos.reduce((r,a)=>r+(Zi(a)?a.fruits:0),0))} \xB7 expected ${Ye(n.mos.reduce((r,a)=>r+(Zi(a)?Mo(a):0),0))} kg<br>Psylla in ${n.mos.filter(r=>r.psylla>5).length} trees \xB7 canker ${n.mos.filter(r=>r.canker>5).length} \xB7 weedy basins ${n.mos.filter(r=>r.weeds>50).length}</p>
    <h3>Oil palm \u2013 ${n.palms.length} palms</h3><p>Health ${i(n.palms,r=>r.health).toFixed(0)}% \xB7 soil water ${Cn(i(n.palms,r=>r.moisture))}<br>Ripe bunches ${n.palms.reduce((r,a)=>r+a.ripe.length,0)} \xB7 developing ${n.palms.reduce((r,a)=>r+a.bunches.length,0)} \xB7 lost ${n.palms.reduce((r,a)=>r+a.lost,0)}<br>Beetle in ${n.palms.filter(r=>r.beetle>5).length} palms \xB7 weedy circles ${n.palms.filter(r=>r.weeds>50).length}</p>`}else if(Nt==="fields")e=`<p>Canal: ${mc()?As()?'<b class="ok">flowing today</b> (your warabandi turn)':"flowing on alternate days \u2013 not today":"closed this month"} \xB7 Lease rent \u20B9${Ye(Wt.leaseRentPerAcre*6)}/year, paid Jan & Jul.</p>${n.plots.filter(i=>i.owner!=="nbr").map(i=>`<div class="card"><b>${i.name}</b> \xB7 ${i.stage}${fn[i.crop]?` \u2013 ${fn[i.crop].name} ${Cn(i.growth)}`:""}<br>Ploughed ${Cn(hs(i))} \xB7 sown ${Cn(Cr(i))} \xB7 water ${Hi(i.moisture,1,"blue")} weeds ${i.weeds.toFixed(0)}%</div>`).join("")}`;else if(Nt==="water")e=["palm","mos"].map(i=>`<h3>${bd[i].name}</h3>${d0(i)}`).join("")+`<p class="small">${n.upgrades.solar?"Solar panels: pumps also run 9 AM\u20134 PM during power cuts.":"Tip: solar panels (Customize) keep pumps running during power cuts."} Pumps are switched on and off at the pump houses themselves.</p>`;else if(Nt==="store"){let i={};for(let[s,r]of Object.entries(n.inv)){let a=et[s];!a||r<.005||(i[a.cat]=i[a.cat]||[]).push(`${a.name}: <b>${r.toFixed(r<10?2:0)} ${a.unit}</b>`)}e=Object.entries(i).map(([s,r])=>`<h3>${s}</h3><p>${r.join("<br>")}</p>`).join("")+`<h3>Carried</h3><p>Water can ${qr("can")} \xB7 Fertilizer bag ${qr("bag")} \xB7 Seed bag ${qr("seedbag")}${n.tools.sprayer?" \xB7 Sprayer "+qr("sprayer"):""}</p><h3>Trailer</h3><p>${Object.entries(n.cargo).filter(([,s])=>s>0).map(([s,r])=>`${et[s].name} ${r.toFixed(0)} kg`).join("<br>")||"empty"}</p>`}else if(Nt==="market")e=`<p>Today's prices at the village centres. Call a trader to collect from the farm gate (lower price plus transport) \u2013 or haul it yourself for full price.</p><table class="sell"><tr><th>Produce</th><th>Price</th><th>At farm</th><th></th></tr>${Md().map(i=>{let s=At(i);return`<tr><td>${et[i].name}</td><td>\u20B9${Js(i).toFixed(1)}</td><td>${s.toFixed(0)}</td><td>${s>=1?`<button data-act="sellgate:${i}">Trader \u20B9${Ye(xc(i,s,!1).net)}</button>`:""}</td></tr>`}).join("")}</table>`;else if(Nt==="labour")e=`<p>Daily wage \u20B9${Wt.wage}. Workers come at 8 AM and you can watch them in the orchard; wages are paid at 5 PM and results go to the diary.</p>
    <div class="row"><select id="hjob">${Object.entries(Ki).map(([i,s])=>`<option value="${i}">${s.name} (${s.perWorker}/worker/day)</option>`).join("")}</select>
    ${f0("hn")} workers ${f0("hd")} days <button class="primary" data-act="hire">Hire \xB7 <b id="hirecost">\u20B9${Ye(di.hn*di.hd*Wt.wage)}</b></button></div>
    <h3>Active contracts</h3>${n.contracts.length?n.contracts.map(i=>`<p>${Ki[i.job].name}: ${i.workers} workers, ${i.days} day(s) left</p>`).join(""):"<p>None.</p>"}`;else if(Nt==="jobs")e=w0();else if(Nt==="finance"){let i=Object.entries(n.monthly).sort((r,a)=>r[0]-a[0]).slice(-12),s=Math.max(1,...i.map(([,r])=>Math.max(r.rev,r.cost)));e=`<div class="grid"><div><b>Cash</b><br>\u20B9${Ye(n.cash)}</div><div><b>KCC loan (7%)</b><br>\u20B9${Ye(n.loan)}</div>
     <div><b>Bank</b><br><input type="range" id="loanamt" min="10000" max="300000" step="10000" value="50000"><div id="loanout"><b>\u20B950,000</b><small>slide to choose an amount</small></div><button data-act="loango">Borrow</button><button class="primary" data-act="repaygo">Repay</button><button data-act="repay:${Math.ceil(n.loan)}">Repay all</button></div></div>
     <h3>Profit by enterprise</h3><table><tr><th></th><th>Revenue</th><th>Costs</th><th>Profit</th></tr>${Object.entries(n.byEnt).map(([r,a])=>`<tr><td>${r}</td><td>\u20B9${Ye(a.rev)}</td><td>\u20B9${Ye(a.cost)}</td><td>\u20B9${Ye(a.rev-a.cost)}</td></tr>`).join("")}</table>
     <h3>Cash flow by month</h3><div class="chart">${i.map(([r,a])=>`<div class="col"><i class="rev" style="height:${a.rev/s*100}%"></i><i class="cost" style="height:${a.cost/s*100}%"></i><span>${Rr[r%12]}</span></div>`).join("")}</div>
     <h3>Ledger</h3><table class="small">${n.ledger.slice(0,40).map(r=>`<tr><td>${_i(r.d).slice(4)}</td><td>${Kt(r.desc)}</td><td class="${r.a<0?"neg":"pos"}">\u20B9${Ye(r.a)}</td></tr>`).join("")}</table>`}else if(Nt==="diary")e=n.journal.slice(0,80).map(i=>`<p class="j l${i.level}"><small>${_i(i.d).slice(4)} ${i.t}</small><br>${Kt(i.text)}</p>`).join("");else if(Nt==="custom")e=`<h3>You</h3><p>You can also change at the wardrobe in the bedroom.</p>${M0()}
    <h3>Farmhouse colour (\u20B99,000)</h3><div class="row">${Iy.map((i,s)=>`<button class="swatch big ${n.custom.walls===s?"on":""}" style="background:${b0(i)}" data-act="housepaint:${s}"></button>`).join("")}</div>
    <h3>Farm name board</h3><div class="row"><input id="signin" maxlength="24" value="${Kt(n.custom.sign||n.name)}"><button data-act="signname">Paint board</button></div>
    <h3>Tractor colour</h3><p>Visit the workshop at the Tractor Showroom in the village (\u20B96,000).</p>
    <h3>Upgrades</h3><button class="wide" data-act="solar" ${n.upgrades.solar?"disabled":""}>\u2600\uFE0F Solar panels for both pumps \u2013 \u20B91,85,000 after PM-KUSUM subsidy<small>${n.upgrades.solar?"Installed":"Pumps keep running 9 AM\u20134 PM during power cuts"}</small></button>`;else if(Nt==="system"){let i=s=>{let r=localStorage.getItem(Uc(s));if(!r)return"empty";try{let a=JSON.parse(r);return`${Kt(a.name)} \u2013 ${_i(Math.floor(a.min/1440))}`}catch{return"?"}};e=`<h3>Save / Load</h3>${[1,2,3].map(s=>`<div class="row">Slot ${s}: ${i(s)} <button data-act="save:${s}">Save</button>${localStorage.getItem(Uc(s))?`<button data-act="loadslot:${s}">Load</button>`:""}</div>`).join("")}<div class="row">Autosave: ${i(0)} <button data-act="loadslot:0">Load</button></div>
    <h3>Music & sound</h3><div class="row"><button class="${Re.music?"on":""}" data-act="audio:music">\u{1F3B5} Music ${Re.music?"ON":"OFF"}</button> volume <input type="range" min="0" max="1" step="0.05" value="${Re.musicVol}" data-set="musicVol"></div>
    <div class="row"><button class="${Re.sfx?"on":""}" data-act="audio:sfx">\u{1F50A} Sounds ${Re.sfx?"ON":"OFF"}</button> volume <input type="range" min="0" max="1" step="0.05" value="${Re.sfxVol}" data-set="sfxVol"></div>
    <p class="small">The \u{1F50A} button at the top of the screen also switches music and sounds: all on \u2192 music off \u2192 everything off.</p>
    <p class="small">Your own songs: put day.mp3, evening.mp3 and night.mp3 in a "music" folder next to the game's index.html and they replace the generated folk tune.</p>
    <h3>Play</h3><div class="row">Hands-on work <button class="${Re.mini?"on":""}" data-act="mini">${Re.mini?"\u{1F3AF} Mini-games":"\u23F1 Automatic"}</button> Yellow arrows <button class="${Re.guide?"on":""}" data-act="guide">${Re.guide?"ON":"OFF"}</button></div>
    <h3>Controls & display</h3><div class="row">Look sensitivity <button data-act="sens:-0.2">\u2212</button> ${Re.sens.toFixed(1)} <button data-act="sens:0.2">+</button></div>
    <div class="row">Tractor controls <button data-act="tctl">${Re.tctl==="wheel"?"Steering wheel + pedals":"Joystick"}</button></div>
    <div class="row">Interface size <button data-act="uisize:-0.1">\u2212</button> ${Math.round(Re.ui*100)}% <button data-act="uisize:0.1">+</button></div>
    <div class="row">Graphics ${["Low","Medium","High"].map((s,r)=>`<button class="${Re.quality===r?"on":""}" data-act="quality:${r}">${s}</button>`).join("")}</div>
    <div class="row"><button data-act="quit">Save & quit to menu</button></div>`}De("#panel").innerHTML=`<div class="ph"><div class="tabs">${t.map(([i,s])=>`<button class="${Nt===i?"on":""}" data-act="tab:${i}">${s}</button>`).join("")}</div><button data-act="close">\u2715</button></div><div class="pb">${e}</div>`}function Xr(){if(!x.ffbHeap)return;let n=At("ffb")+At("ffb_low");x.ffbHeap.visible=n>1,x.ffbHeap.scale.set(Math.min(2.5,.5+n/800),Math.min(1.5,.3+n/1500),Math.min(2.5,.5+n/800));let e=At("mosambi_a")+At("mosambi_b")+At("mosambi_c");x.fruitCrates.children.forEach((r,a)=>r.visible=e>a*60);let t=["paddy","maize","groundnut","cotton","tomato"].reduce((r,a)=>r+At(a),0);x.grainBags.children.forEach((r,a)=>r.visible=t>a*100);let i=x.tractor.userData.impl.trailer.userData.cargo,s=_a();i.visible=s>1,i.scale.set(1,.3+Math.min(1.2,s/2e3),1.4)}})();
