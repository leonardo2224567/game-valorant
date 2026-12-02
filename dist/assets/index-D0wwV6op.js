(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const wc="180",Kf=0,Jc=1,Zf=2,Fd=1,Od=2,xi=3,$i=0,_n=1,ln=2,wi=0,nr=1,ri=2,Qc=3,eu=4,Jf=5,cs=100,Qf=101,eh=102,th=103,nh=104,ih=200,sh=201,rh=202,ah=203,Ml=204,yl=205,oh=206,lh=207,ch=208,uh=209,dh=210,fh=211,hh=212,ph=213,mh=214,Sl=0,El=1,bl=2,sr=3,Tl=4,wl=5,Al=6,Rl=7,Bd=0,gh=1,_h=2,Xi=0,zd=1,kd=2,Vd=3,xo=4,Hd=5,Gd=6,Wd=7,Xd=300,rr=301,ar=302,Cl=303,Pl=304,Mo=306,Ll=1e3,hs=1001,Dl=1002,dn=1003,vh=1004,ua=1005,ai=1006,Do=1007,ps=1008,ui=1009,qd=1010,Yd=1011,kr=1012,Ac=1013,ys=1014,Ei=1015,li=1016,Rc=1017,Cc=1018,Vr=1020,$d=35902,jd=35899,Kd=1021,Zd=1022,Nn=1023,Hr=1026,Gr=1027,Jd=1028,Pc=1029,Qd=1030,Lc=1031,Dc=1033,Ha=33776,Ga=33777,Wa=33778,Xa=33779,Il=35840,Ul=35841,Nl=35842,Fl=35843,Ol=36196,Bl=37492,zl=37496,kl=37808,Vl=37809,Hl=37810,Gl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,$l=37816,jl=37817,Kl=37818,Zl=37819,Jl=37820,Ql=37821,ec=36492,tc=36494,nc=36495,ic=36283,sc=36284,rc=36285,ac=36286,xh=3200,Mh=3201,ef=0,yh=1,Hi="",Sn="srgb",or="srgb-linear",to="linear",vt="srgb",Cs=7680,tu=519,Sh=512,Eh=513,bh=514,tf=515,Th=516,wh=517,Ah=518,Rh=519,oc=35044,Io=35048,nu="300 es",oi=2e3,no=2001;class dr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let iu=1234567;const Ur=Math.PI/180,Wr=180/Math.PI;function Ai(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function Ic(n,e){return(n%e+e)%e}function Ch(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ph(n,e,t){return n!==e?(t-n)/(e-n):0}function Nr(n,e,t){return(1-t)*n+t*e}function Lh(n,e,t,i){return Nr(n,e,1-Math.exp(-t*i))}function Dh(n,e=1){return e-Math.abs(Ic(n,e*2)-e)}function Ih(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Uh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Nh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Fh(n,e){return n+Math.random()*(e-n)}function Oh(n){return n*(.5-Math.random())}function Bh(n){n!==void 0&&(iu=n);let e=iu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zh(n){return n*Ur}function kh(n){return n*Wr}function Vh(n){return(n&n-1)===0&&n!==0}function Hh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wh(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),f=r((e-i)/2),h=a((e-i)/2),p=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*f,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const yo={DEG2RAD:Ur,RAD2DEG:Wr,generateUUID:Ai,clamp:dt,euclideanModulo:Ic,mapLinear:Ch,inverseLerp:Ph,lerp:Nr,damp:Lh,pingpong:Dh,smoothstep:Ih,smootherstep:Uh,randInt:Nh,randFloat:Fh,randFloatSpread:Oh,seededRandom:Bh,degToRad:zh,radToDeg:kh,isPowerOfTwo:Vh,ceilPowerOfTwo:Hh,floorPowerOfTwo:Gh,setQuaternionFromProperEuler:Wh,normalize:xt,denormalize:Kn};class Le{constructor(e=0,t=0){Le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class na{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3];const h=r[a+0],p=r[a+1],_=r[a+2],M=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=_,e[t+3]=M;return}if(f!==M||l!==h||c!==p||u!==_){let m=1-o;const d=l*h+c*p+u*_+f*M,w=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){const D=Math.sqrt(T),L=Math.atan2(D,d*w);m=Math.sin(m*L)/D,o=Math.sin(o*L)/D}const S=o*w;if(l=l*m+h*S,c=c*m+p*S,u=u*m+_*S,f=f*m+M*S,m===1-o){const D=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=D,c*=D,u*=D,f*=D}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+u*f+l*p-c*h,e[t+1]=l*_+u*h+c*f-o*p,e[t+2]=c*_+u*p+o*h-l*f,e[t+3]=u*_-o*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f-h*p*_;break;case"YXZ":this._x=h*u*f+c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f+h*p*_;break;case"ZXY":this._x=h*u*f-c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f-h*p*_;break;case"ZYX":this._x=h*u*f-c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f+h*p*_;break;case"YZX":this._x=h*u*f+c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f-h*p*_;break;case"XZY":this._x=h*u*f-c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f+h*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>f){const p=2*Math.sqrt(1+i-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(su.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uo.copy(this).projectOnVector(e),this.sub(Uo)}reflect(e){return this.sub(Uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uo=new U,su=new na;class it{constructor(e,t,i,s,r,a,o,l,c){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],_=i[8],M=s[0],m=s[3],d=s[6],w=s[1],T=s[4],S=s[7],D=s[2],L=s[5],O=s[8];return r[0]=a*M+o*w+l*D,r[3]=a*m+o*T+l*L,r[6]=a*d+o*S+l*O,r[1]=c*M+u*w+f*D,r[4]=c*m+u*T+f*L,r[7]=c*d+u*S+f*O,r[2]=h*M+p*w+_*D,r[5]=h*m+p*T+_*L,r[8]=h*d+p*S+_*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,p=c*r-a*l,_=t*f+i*h+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=f*M,e[1]=(s*c-u*i)*M,e[2]=(o*i-s*a)*M,e[3]=h*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=p*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(No.makeScale(e,t)),this}rotate(e){return this.premultiply(No.makeRotation(-e)),this}translate(e,t){return this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const No=new it;function nf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xh(){const n=io("canvas");return n.style.display="block",n}const ru={};function Xr(n){n in ru||(ru[n]=!0,console.warn(n))}function qh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const au=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yh(){const n={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[or]:{primaries:e,whitePoint:i,transfer:to,toXYZ:au,fromXYZ:ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:au,fromXYZ:ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}const ht=Yh();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ps;class $h{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=io("canvas")),Ps.width=e.width,Ps.height=e.height;const s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=io("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jh=0;class Uc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fo(s[a].image)):r.push(Fo(s[a]))}else r=Fo(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Fo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$h.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kh=0;const Oo=new U;class vn extends dr{constructor(e=vn.DEFAULT_IMAGE,t=vn.DEFAULT_MAPPING,i=hs,s=hs,r=ai,a=ps,o=Nn,l=ui,c=vn.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Ai(),this.name="",this.source=new Uc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ll:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case Dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ll:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case Dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Xd;vn.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,i=0,s=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],_=l[9],M=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,S=(p+1)/2,D=(d+1)/2,L=(u+h)/4,O=(f+M)/4,I=(_+m)/4;return T>S&&T>D?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=L/i,r=O/i):S>D?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=L/s,r=I/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=O/r,s=I/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-_)*(m-_)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(m-_)/w,this.y=(f-M)/w,this.z=(h-u)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zh extends dr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new vn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Uc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends Zh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class sf extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jh extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fr{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),da.copy(i.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),fa.subVectors(this.max,xr),Ls.subVectors(e.a,xr),Ds.subVectors(e.b,xr),Is.subVectors(e.c,xr),Ui.subVectors(Ds,Ls),Ni.subVectors(Is,Ds),Qi.subVectors(Ls,Is);let t=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-Qi.z,Qi.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,Qi.z,0,-Qi.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-Qi.y,Qi.x,0];return!Bo(t,Ls,Ds,Is,fa)||(t=[1,0,0,0,1,0,0,0,1],!Bo(t,Ls,Ds,Is,fa))?!1:(ha.crossVectors(Ui,Ni),t=[ha.x,ha.y,ha.z],Bo(t,Ls,Ds,Is,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pi=[new U,new U,new U,new U,new U,new U,new U,new U],qn=new U,da=new fr,Ls=new U,Ds=new U,Is=new U,Ui=new U,Ni=new U,Qi=new U,xr=new U,fa=new U,ha=new U,es=new U;function Bo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){es.fromArray(n,r);const o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),u=i.dot(es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Qh=new fr,Mr=new U,zo=new U;class ia{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Qh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);const t=Mr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Mr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(zo)),this.expandByPoint(Mr.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const mi=new U,ko=new U,pa=new U,Fi=new U,Vo=new U,ma=new U,Ho=new U;class So{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ko.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(ko);const r=e.distanceTo(t)*.5,a=-this.direction.dot(pa),o=Fi.dot(this.direction),l=-Fi.dot(pa),c=Fi.lengthSq(),u=Math.abs(1-a*a);let f,h,p,_;if(u>0)if(f=a*l-o,h=a*o-l,_=r*u,f>=0)if(h>=-_)if(h<=_){const M=1/u;f*=M,h*=M,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ko).addScaledVector(pa,h),p}intersectSphere(e,t){mi.subVectors(e.center,this.origin);const i=mi.dot(this.direction),s=mi.dot(mi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,i,s,r){Vo.subVectors(t,e),ma.subVectors(i,e),Ho.crossVectors(Vo,ma);let a=this.direction.dot(Ho),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fi.subVectors(this.origin,e);const l=o*this.direction.dot(ma.crossVectors(Fi,ma));if(l<0)return null;const c=o*this.direction.dot(Vo.cross(Fi));if(c<0||l+c>a)return null;const u=-o*Fi.dot(Ho);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wt{constructor(e,t,i,s,r,a,o,l,c,u,f,h,p,_,M,m){wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,f,h,p,_,M,m)}set(e,t,i,s,r,a,o,l,c,u,f,h,p,_,M,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=_,d[11]=M,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),a=1/Us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=a*u,p=a*f,_=o*u,M=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+_*c,t[5]=h-M*c,t[9]=-o*l,t[2]=M-h*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,p=l*f,_=c*u,M=c*f;t[0]=h+M*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=M+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,p=l*f,_=c*u,M=c*f;t[0]=h-M*o,t[4]=-a*f,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=M-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,p=a*f,_=o*u,M=o*f;t[0]=l*u,t[4]=_*c-p,t[8]=h*c+M,t[1]=l*f,t[5]=M*c+h,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,_=o*l,M=o*c;t[0]=l*u,t[4]=M-h*f,t[8]=_*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+_,t[10]=h-M*f}else if(e.order==="XZY"){const h=a*l,p=a*c,_=o*l,M=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+M,t[5]=a*u,t[9]=p*f-_,t[2]=_*f-p,t[6]=o*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ep,e,tp)}lookAt(e,t,i){const s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Oi.crossVectors(i,Pn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Oi.crossVectors(i,Pn)),Oi.normalize(),ga.crossVectors(Pn,Oi),s[0]=Oi.x,s[4]=ga.x,s[8]=Pn.x,s[1]=Oi.y,s[5]=ga.y,s[9]=Pn.y,s[2]=Oi.z,s[6]=ga.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],_=i[2],M=i[6],m=i[10],d=i[14],w=i[3],T=i[7],S=i[11],D=i[15],L=s[0],O=s[4],I=s[8],y=s[12],g=s[1],B=s[5],z=s[9],H=s[13],te=s[2],J=s[6],se=s[10],ue=s[14],ne=s[3],N=s[7],v=s[11],k=s[15];return r[0]=a*L+o*g+l*te+c*ne,r[4]=a*O+o*B+l*J+c*N,r[8]=a*I+o*z+l*se+c*v,r[12]=a*y+o*H+l*ue+c*k,r[1]=u*L+f*g+h*te+p*ne,r[5]=u*O+f*B+h*J+p*N,r[9]=u*I+f*z+h*se+p*v,r[13]=u*y+f*H+h*ue+p*k,r[2]=_*L+M*g+m*te+d*ne,r[6]=_*O+M*B+m*J+d*N,r[10]=_*I+M*z+m*se+d*v,r[14]=_*y+M*H+m*ue+d*k,r[3]=w*L+T*g+S*te+D*ne,r[7]=w*O+T*B+S*J+D*N,r[11]=w*I+T*z+S*se+D*v,r[15]=w*y+T*H+S*ue+D*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],_=e[3],M=e[7],m=e[11],d=e[15];return _*(+r*l*f-s*c*f-r*o*h+i*c*h+s*o*p-i*l*p)+M*(+t*l*p-t*c*h+r*a*h-s*a*p+s*c*u-r*l*u)+m*(+t*c*f-t*o*p-r*a*f+i*a*p+r*o*u-i*c*u)+d*(-s*o*u-t*l*f+t*o*h+s*a*f-i*a*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],_=e[12],M=e[13],m=e[14],d=e[15],w=f*m*c-M*h*c+M*l*p-o*m*p-f*l*d+o*h*d,T=_*h*c-u*m*c-_*l*p+a*m*p+u*l*d-a*h*d,S=u*M*c-_*f*c+_*o*p-a*M*p-u*o*d+a*f*d,D=_*f*l-u*M*l-_*o*h+a*M*h+u*o*m-a*f*m,L=t*w+i*T+s*S+r*D;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return e[0]=w*O,e[1]=(M*h*r-f*m*r-M*s*p+i*m*p+f*s*d-i*h*d)*O,e[2]=(o*m*r-M*l*r+M*s*c-i*m*c-o*s*d+i*l*d)*O,e[3]=(f*l*r-o*h*r-f*s*c+i*h*c+o*s*p-i*l*p)*O,e[4]=T*O,e[5]=(u*m*r-_*h*r+_*s*p-t*m*p-u*s*d+t*h*d)*O,e[6]=(_*l*r-a*m*r-_*s*c+t*m*c+a*s*d-t*l*d)*O,e[7]=(a*h*r-u*l*r+u*s*c-t*h*c-a*s*p+t*l*p)*O,e[8]=S*O,e[9]=(_*f*r-u*M*r-_*i*p+t*M*p+u*i*d-t*f*d)*O,e[10]=(a*M*r-_*o*r+_*i*c-t*M*c-a*i*d+t*o*d)*O,e[11]=(u*o*r-a*f*r-u*i*c+t*f*c+a*i*p-t*o*p)*O,e[12]=D*O,e[13]=(u*M*s-_*f*s+_*i*h-t*M*h-u*i*m+t*f*m)*O,e[14]=(_*o*s-a*M*s-_*i*l+t*M*l+a*i*m-t*o*m)*O,e[15]=(a*f*s-u*o*s+u*i*l-t*f*l-a*i*h+t*o*h)*O,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,p=r*u,_=r*f,M=a*u,m=a*f,d=o*f,w=l*c,T=l*u,S=l*f,D=i.x,L=i.y,O=i.z;return s[0]=(1-(M+d))*D,s[1]=(p+S)*D,s[2]=(_-T)*D,s[3]=0,s[4]=(p-S)*L,s[5]=(1-(h+d))*L,s[6]=(m+w)*L,s[7]=0,s[8]=(_+T)*O,s[9]=(m-w)*O,s[10]=(1-(h+M))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Us.set(s[0],s[1],s[2]).length();const a=Us.set(s[4],s[5],s[6]).length(),o=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yn.copy(this);const c=1/r,u=1/a,f=1/o;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,t.setFromRotationMatrix(Yn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=oi,l=!1){const c=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s);let _,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===oi)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===no)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=oi,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s);let _,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===oi)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===no)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Us=new U,Yn=new wt,ep=new U(0,0,0),tp=new U(1,1,1),Oi=new U,ga=new U,Pn=new U,lu=new wt,cu=new na;class di{constructor(e=0,t=0,i=0,s=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cu.setFromEuler(this),this.setFromQuaternion(cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class Nc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let np=0;const uu=new U,Ns=new na,gi=new wt,_a=new U,yr=new U,ip=new U,sp=new na,du=new U(1,0,0),fu=new U(0,1,0),hu=new U(0,0,1),pu={type:"added"},rp={type:"removed"},Fs={type:"childadded",child:null},Go={type:"childremoved",child:null};class Xt extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new U,t=new di,i=new na,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new it}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(du,e)}rotateY(e){return this.rotateOnAxis(fu,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return uu.copy(e).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(du,e)}translateY(e){return this.translateOnAxis(fu,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_a.copy(e):_a.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(yr,_a,this.up):gi.lookAt(_a,yr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(gi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pu),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rp),Go.child=e,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pu),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,ip),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Xt.DEFAULT_UP=new U(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new U,_i=new U,Wo=new U,vi=new U,Os=new U,Bs=new U,mu=new U,Xo=new U,qo=new U,Yo=new U,$o=new St,jo=new St,Ko=new St;class kn{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),$n.subVectors(e,t),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){$n.subVectors(s,t),_i.subVectors(i,t),Wo.subVectors(e,t);const a=$n.dot($n),o=$n.dot(_i),l=$n.dot(Wo),c=_i.dot(_i),u=_i.dot(Wo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-p-_,_,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return $o.setScalar(0),jo.setScalar(0),Ko.setScalar(0),$o.fromBufferAttribute(e,t),jo.fromBufferAttribute(e,i),Ko.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($o,r.x),a.addScaledVector(jo,r.y),a.addScaledVector(Ko,r.z),a}static isFrontFacing(e,t,i,s){return $n.subVectors(i,t),_i.subVectors(e,t),$n.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),$n.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return kn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Os.subVectors(s,i),Bs.subVectors(r,i),Xo.subVectors(e,i);const l=Os.dot(Xo),c=Bs.dot(Xo);if(l<=0&&c<=0)return t.copy(i);qo.subVectors(e,s);const u=Os.dot(qo),f=Bs.dot(qo);if(u>=0&&f<=u)return t.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Os,a);Yo.subVectors(e,r);const p=Os.dot(Yo),_=Bs.dot(Yo);if(_>=0&&p<=_)return t.copy(r);const M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Bs,o);const m=u*_-p*f;if(m<=0&&f-u>=0&&p-_>=0)return mu.subVectors(r,s),o=(f-u)/(f-u+(p-_)),t.copy(s).addScaledVector(mu,o);const d=1/(m+M+h);return a=M*d,o=h*d,t.copy(i).addScaledVector(Os,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},va={h:0,s:0,l:0};function Zo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Fe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=Ic(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Zo(a,r,e+1/3),this.g=Zo(a,r,e),this.b=Zo(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){const i=rf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return ht.workingToColorSpace(hn.copy(this),e),Math.round(dt(hn.r*255,0,255))*65536+Math.round(dt(hn.g*255,0,255))*256+Math.round(dt(hn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(hn.copy(this),t);const i=hn.r,s=hn.g,r=hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Sn){ht.workingToColorSpace(hn.copy(this),e);const t=hn.r,i=hn.g,s=hn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(va);const i=Nr(Bi.h,va.h,t),s=Nr(Bi.s,va.s,t),r=Nr(Bi.l,va.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Fe;Fe.NAMES=rf;let ap=0;class Zi extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=nr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=yl,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ml&&(i.blendSrc=this.blendSrc),this.blendDst!==yl&&(i.blendDst=this.blendDst),this.blendEquation!==cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xn extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qt=new U,xa=new Le;let op=0;class bn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=oc,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oc&&(e.usage=this.usage),e}}class af extends bn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class of extends bn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends bn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let lp=0;const Bn=new wt,Jo=new Xt,zs=new U,Ln=new fr,Sr=new fr,tn=new U;class Vt extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nf(e)?of:af)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return Jo.lookAt(e),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ia);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Sr.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Ln.min,Sr.min),Ln.expandByPoint(tn),tn.addVectors(Ln.max,Sr.max),Ln.expandByPoint(tn)):(Ln.expandByPoint(Sr.min),Ln.expandByPoint(Sr.max))}Ln.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(tn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)tn.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(e,c),tn.add(zs)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new U,l[I]=new U;const c=new U,u=new U,f=new U,h=new Le,p=new Le,_=new Le,M=new U,m=new U;function d(I,y,g){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,g),h.fromBufferAttribute(r,I),p.fromBufferAttribute(r,y),_.fromBufferAttribute(r,g),u.sub(c),f.sub(c),p.sub(h),_.sub(h);const B=1/(p.x*_.y-_.x*p.y);isFinite(B)&&(M.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(B),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(B),o[I].add(M),o[y].add(M),o[g].add(M),l[I].add(m),l[y].add(m),l[g].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,y=w.length;I<y;++I){const g=w[I],B=g.start,z=g.count;for(let H=B,te=B+z;H<te;H+=3)d(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const T=new U,S=new U,D=new U,L=new U;function O(I){D.fromBufferAttribute(s,I),L.copy(D);const y=o[I];T.copy(y),T.sub(D.multiplyScalar(D.dot(y))).normalize(),S.crossVectors(L,y);const B=S.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,B)}for(let I=0,y=w.length;I<y;++I){const g=w[I],B=g.start,z=g.count;for(let H=B,te=B+z;H<te;H+=3)O(e.getX(H+0)),O(e.getX(H+1)),O(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,f=new U;if(e)for(let h=0,p=e.count;h<p;h+=3){const _=e.getX(h+0),M=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let p=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*u;for(let d=0;d<u;d++)h[_++]=c[p++]}return new bn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gu=new wt,ts=new So,Ma=new ia,_u=new U,ya=new U,Sa=new U,Ea=new U,Qo=new U,ba=new U,vu=new U,Ta=new U;class ke extends Xt{constructor(e=new Vt,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],f=r[l];u!==0&&(Qo.fromBufferAttribute(f,e),a?ba.addScaledVector(Qo,u):ba.addScaledVector(Qo.sub(t),u))}t.add(ba)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(Ma.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ma,_u)===null||ts.origin.distanceToSquared(_u)>(e.far-e.near)**2))&&(gu.copy(r).invert(),ts.copy(e.ray).applyMatrix4(gu),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=h.length;_<M;_++){const m=h[_],d=a[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,D=T;S<D;S+=3){const L=o.getX(S),O=o.getX(S+1),I=o.getX(S+2);s=wa(this,d,e,i,c,u,f,L,O,I),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=_,d=M;m<d;m+=3){const w=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);s=wa(this,a,e,i,c,u,f,w,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=h.length;_<M;_++){const m=h[_],d=a[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,D=T;S<D;S+=3){const L=S,O=S+1,I=S+2;s=wa(this,d,e,i,c,u,f,L,O,I),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=_,d=M;m<d;m+=3){const w=m,T=m+1,S=m+2;s=wa(this,a,e,i,c,u,f,w,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function cp(n,e,t,i,s,r,a,o){let l;if(e.side===_n?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===$i,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ta);return c<t.near||c>t.far?null:{distance:c,point:Ta.clone(),object:n}}function wa(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ya),n.getVertexPosition(l,Sa),n.getVertexPosition(c,Ea);const u=cp(n,e,t,i,ya,Sa,Ea,vu);if(u){const f=new U;kn.getBarycoord(vu,ya,Sa,Ea,f),s&&(u.uv=kn.getInterpolatedAttribute(s,o,l,c,f,new Le)),r&&(u.uv1=kn.getInterpolatedAttribute(r,o,l,c,f,new Le)),a&&(u.normal=kn.getInterpolatedAttribute(a,o,l,c,f,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new U,materialIndex:0};kn.getNormal(ya,Sa,Ea,h.normal),u.face=h,u.barycoord=f}return u}class zt extends Vt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,p=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(f,2));function _(M,m,d,w,T,S,D,L,O,I,y){const g=S/O,B=D/I,z=S/2,H=D/2,te=L/2,J=O+1,se=I+1;let ue=0,ne=0;const N=new U;for(let v=0;v<se;v++){const k=v*B-H;for(let V=0;V<J;V++){const oe=V*g-z;N[M]=oe*w,N[m]=k*T,N[d]=te,c.push(N.x,N.y,N.z),N[M]=0,N[m]=0,N[d]=L>0?1:-1,u.push(N.x,N.y,N.z),f.push(V/O),f.push(1-v/I),ue+=1}}for(let v=0;v<I;v++)for(let k=0;k<O;k++){const V=h+k+J*v,oe=h+k+J*(v+1),ie=h+(k+1)+J*(v+1),he=h+(k+1)+J*v;l.push(V,oe,he),l.push(oe,ie,he),ne+=6}o.addGroup(p,ne,y),p+=ne,h+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function lr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function yn(n){const e={};for(let t=0;t<n.length;t++){const i=lr(n[t]);for(const s in i)e[s]=i[s]}return e}function up(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const qr={clone:lr,merge:yn};var dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=up(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class cf extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new U,xu=new Le,Mu=new Le;class gn extends cf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,xu,Mu),t.subVectors(Mu,xu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ur*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ks=-90,Vs=1;class hp extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn(ks,Vs,e,t);s.layers=this.layers,this.add(s);const r=new gn(ks,Vs,e,t);r.layers=this.layers,this.add(r);const a=new gn(ks,Vs,e,t);a.layers=this.layers,this.add(a);const o=new gn(ks,Vs,e,t);o.layers=this.layers,this.add(o);const l=new gn(ks,Vs,e,t);l.layers=this.layers,this.add(l);const c=new gn(ks,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===no)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class uf extends vn{constructor(e=[],t=rr,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pp extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new uf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zt(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:wi});r.uniforms.tEquirect.value=t;const a=new ke(s,r),o=t.minFilter;return t.minFilter===ps&&(t.minFilter=ai),new hp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class gt extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mp={type:"move"};class el{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,i),d=this._getHandJoint(c,M);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Fc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=i}clone(){return new Fc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class so extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class gp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Mn=new U;class ro{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),s=xt(s,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ro(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ao extends Zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hs;const Er=new U,Gs=new U,Ws=new U,Xs=new Le,br=new Le,df=new wt,Aa=new U,Tr=new U,Ra=new U,yu=new Le,tl=new Le,Su=new Le;class lc extends Xt{constructor(e=new ao){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new Vt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gp(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new ro(i,3,0,!1)),Hs.setAttribute("uv",new ro(i,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new Le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),df.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Ws.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Ca(Aa.set(-.5,-.5,0),Ws,a,Gs,s,r),Ca(Tr.set(.5,-.5,0),Ws,a,Gs,s,r),Ca(Ra.set(.5,.5,0),Ws,a,Gs,s,r),yu.set(0,0),tl.set(1,0),Su.set(1,1);let o=e.ray.intersectTriangle(Aa,Tr,Ra,!1,Er);if(o===null&&(Ca(Tr.set(-.5,.5,0),Ws,a,Gs,s,r),tl.set(0,1),o=e.ray.intersectTriangle(Aa,Ra,Tr,!1,Er),o===null))return;const l=e.ray.origin.distanceTo(Er);l<e.near||l>e.far||t.push({distance:l,point:Er.clone(),uv:kn.getInterpolation(Er,Aa,Tr,Ra,yu,tl,Su,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ca(n,e,t,i,s,r){Xs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(br.x=r*Xs.x-s*Xs.y,br.y=s*Xs.x+r*Xs.y):br.copy(Xs),n.copy(e),n.x+=br.x,n.y+=br.y,n.applyMatrix4(df)}class ff extends vn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=dn,u=dn,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const nl=new U,_p=new U,vp=new it;class os{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=nl.subVectors(i,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(nl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||vp.getNormalMatrix(e),s=this.coplanarPoint(nl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new ia,xp=new Le(.5,.5),Pa=new U;class Oc{constructor(e=new os,t=new os,i=new os,s=new os,r=new os,a=new os){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],_=r[8],M=r[9],m=r[10],d=r[11],w=r[12],T=r[13],S=r[14],D=r[15];if(s[0].setComponents(c-a,p-u,d-_,D-w).normalize(),s[1].setComponents(c+a,p+u,d+_,D+w).normalize(),s[2].setComponents(c+o,p+f,d+M,D+T).normalize(),s[3].setComponents(c-o,p-f,d-M,D-T).normalize(),i)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,p-h,d-m,D-S).normalize();else if(s[4].setComponents(c-l,p-h,d-m,D-S).normalize(),t===oi)s[5].setComponents(c+l,p+h,d+m,D+S).normalize();else if(t===no)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);const t=xp.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Pa.x=s.normal.x>0?e.max.x:e.min.x,Pa.y=s.normal.y>0?e.max.y:e.min.y,Pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hf extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const oo=new U,lo=new U,Eu=new wt,wr=new So,La=new ia,il=new U,bu=new U;class Mp extends Xt{constructor(e=new Vt,t=new hf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)oo.fromBufferAttribute(t,s-1),lo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=oo.distanceTo(lo);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;Eu.copy(s).invert(),wr.copy(e.ray).applyMatrix4(Eu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let M=p,m=_-1;M<m;M+=c){const d=u.getX(M),w=u.getX(M+1),T=Da(this,e,wr,l,d,w,M);T&&t.push(T)}if(this.isLineLoop){const M=u.getX(_-1),m=u.getX(p),d=Da(this,e,wr,l,M,m,_-1);d&&t.push(d)}}else{const p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let M=p,m=_-1;M<m;M+=c){const d=Da(this,e,wr,l,M,M+1,M);d&&t.push(d)}if(this.isLineLoop){const M=Da(this,e,wr,l,_-1,p,_-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Da(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(oo.fromBufferAttribute(o,s),lo.fromBufferAttribute(o,r),t.distanceSqToSegment(oo,lo,il,bu)>i)return;il.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(il);if(!(c<e.near||c>e.far))return{distance:c,point:bu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Tu=new U,wu=new U;class yp extends Mp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Tu.fromBufferAttribute(t,s),wu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tu.distanceTo(wu);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pf extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Au=new wt,cc=new So,Ia=new ia,Ua=new U;class mf extends Xt{constructor(e=new Vt,t=new pf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;Au.copy(s).invert(),cc.copy(e.ray).applyMatrix4(Au);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=h,M=p;_<M;_++){const m=c.getX(_);Ua.fromBufferAttribute(f,m),Ru(Ua,m,l,s,e,t,this)}}else{const h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=h,M=p;_<M;_++)Ua.fromBufferAttribute(f,_),Ru(Ua,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ru(n,e,t,i,s,r,a){const o=cc.distanceSqToPoint(n);if(o<t){const l=new U;cc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class gf extends vn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _f extends vn{constructor(e,t,i=ys,s,r,a,o=dn,l=dn,c,u=Hr,f=1){if(u!==Hr&&u!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class vf extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gs extends Vt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,p=2*f+h,_=i*2+r,M=s+1,m=new U,d=new U;for(let w=0;w<=_;w++){let T=0,S=0,D=0,L=0;if(w<=i){const y=w/i,g=y*Math.PI/2;S=-u-e*Math.cos(g),D=e*Math.sin(g),L=-e*Math.cos(g),T=y*f}else if(w<=i+r){const y=(w-i)/r;S=-u+y*t,D=e,L=0,T=f+y*h}else{const y=(w-i-r)/i,g=y*Math.PI/2;S=u+e*Math.sin(g),D=e*Math.cos(g),L=e*Math.sin(g),T=f+h+y*f}const O=Math.max(0,Math.min(1,T/p));let I=0;w===0?I=.5/s:w===_&&(I=-.5/s);for(let y=0;y<=s;y++){const g=y/s,B=g*Math.PI*2,z=Math.sin(B),H=Math.cos(B);d.x=-D*H,d.y=S,d.z=D*z,o.push(d.x,d.y,d.z),m.set(-D*H,L,D*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(g+I,O)}if(w>0){const y=(w-1)*M;for(let g=0;g<s;g++){const B=y+g,z=y+g+1,H=w*M+g,te=w*M+g+1;a.push(B,z,H),a.push(z,te,H)}}}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Eo extends Vt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new U,u=new Le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const p=i+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class fi extends Vt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],p=[];let _=0;const M=[],m=i/2;let d=0;w(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(p,2));function w(){const S=new U,D=new U;let L=0;const O=(t-e)/i;for(let I=0;I<=r;I++){const y=[],g=I/r,B=g*(t-e)+e;for(let z=0;z<=s;z++){const H=z/s,te=H*l+o,J=Math.sin(te),se=Math.cos(te);D.x=B*J,D.y=-g*i+m,D.z=B*se,f.push(D.x,D.y,D.z),S.set(J,O,se).normalize(),h.push(S.x,S.y,S.z),p.push(H,1-g),y.push(_++)}M.push(y)}for(let I=0;I<s;I++)for(let y=0;y<r;y++){const g=M[y][I],B=M[y+1][I],z=M[y+1][I+1],H=M[y][I+1];(e>0||y!==0)&&(u.push(g,B,H),L+=3),(t>0||y!==r-1)&&(u.push(B,z,H),L+=3)}c.addGroup(d,L,0),d+=L}function T(S){const D=_,L=new Le,O=new U;let I=0;const y=S===!0?e:t,g=S===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,m*g,0),h.push(0,g,0),p.push(.5,.5),_++;const B=_;for(let z=0;z<=s;z++){const te=z/s*l+o,J=Math.cos(te),se=Math.sin(te);O.x=y*se,O.y=m*g,O.z=y*J,f.push(O.x,O.y,O.z),h.push(0,g,0),L.x=J*.5+.5,L.y=se*.5*g+.5,p.push(L.x,L.y),_++}for(let z=0;z<s;z++){const H=D+z,te=B+z;S===!0?u.push(te,te+1,H):u.push(te+1,te,H),I+=3}c.addGroup(d,I,S===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hr extends fi{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new hr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bc extends Vt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){const T=new U,S=new U,D=new U;for(let L=0;L<t.length;L+=3)p(t[L+0],T),p(t[L+1],S),p(t[L+2],D),l(T,S,D,w)}function l(w,T,S,D){const L=D+1,O=[];for(let I=0;I<=L;I++){O[I]=[];const y=w.clone().lerp(S,I/L),g=T.clone().lerp(S,I/L),B=L-I;for(let z=0;z<=B;z++)z===0&&I===L?O[I][z]=y:O[I][z]=y.clone().lerp(g,z/B)}for(let I=0;I<L;I++)for(let y=0;y<2*(L-I)-1;y++){const g=Math.floor(y/2);y%2===0?(h(O[I][g+1]),h(O[I+1][g]),h(O[I][g])):(h(O[I][g+1]),h(O[I+1][g+1]),h(O[I+1][g]))}}function c(w){const T=new U;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(w),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function u(){const w=new U;for(let T=0;T<r.length;T+=3){w.x=r[T+0],w.y=r[T+1],w.z=r[T+2];const S=m(w)/2/Math.PI+.5,D=d(w)/Math.PI+.5;a.push(S,1-D)}_(),f()}function f(){for(let w=0;w<a.length;w+=6){const T=a[w+0],S=a[w+2],D=a[w+4],L=Math.max(T,S,D),O=Math.min(T,S,D);L>.9&&O<.1&&(T<.2&&(a[w+0]+=1),S<.2&&(a[w+2]+=1),D<.2&&(a[w+4]+=1))}}function h(w){r.push(w.x,w.y,w.z)}function p(w,T){const S=w*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function _(){const w=new U,T=new U,S=new U,D=new U,L=new Le,O=new Le,I=new Le;for(let y=0,g=0;y<r.length;y+=9,g+=6){w.set(r[y+0],r[y+1],r[y+2]),T.set(r[y+3],r[y+4],r[y+5]),S.set(r[y+6],r[y+7],r[y+8]),L.set(a[g+0],a[g+1]),O.set(a[g+2],a[g+3]),I.set(a[g+4],a[g+5]),D.copy(w).add(T).add(S).divideScalar(3);const B=m(D);M(L,g+0,w,B),M(O,g+2,T,B),M(I,g+4,S,B)}}function M(w,T,S,D){D<0&&w.x===1&&(a[T]=w.x-1),S.x===0&&S.z===0&&(a[T]=D/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.vertices,e.indices,e.radius,e.details)}}class co extends Bc{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new co(e.radius,e.detail)}}class Ss extends Vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,p=[],_=[],M=[],m=[];for(let d=0;d<u;d++){const w=d*h-a;for(let T=0;T<c;T++){const S=T*f-r;_.push(S,-w,0),M.push(0,0,1),m.push(T/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){const T=w+c*d,S=w+c*(d+1),D=w+1+c*(d+1),L=w+1+c*d;p.push(T,S,L),p.push(S,D,L)}this.setIndex(p),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(M,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.width,e.height,e.widthSegments,e.heightSegments)}}class bo extends Vt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let f=e;const h=(t-e)/s,p=new U,_=new Le;for(let M=0;M<=s;M++){for(let m=0;m<=i;m++){const d=r+m/i*a;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,u.push(_.x,_.y)}f+=h}for(let M=0;M<s;M++){const m=M*(i+1);for(let d=0;d<i;d++){const w=d+m,T=w,S=w+i+1,D=w+i+2,L=w+1;o.push(T,S,L),o.push(S,D,L)}}this.setIndex(o),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ci extends Vt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new U,h=new U,p=[],_=[],M=[],m=[];for(let d=0;d<=i;d++){const w=[],T=d/i;let S=0;d===0&&a===0?S=.5/t:d===i&&l===Math.PI&&(S=-.5/t);for(let D=0;D<=t;D++){const L=D/t;f.x=-e*Math.cos(s+L*r)*Math.sin(a+T*o),f.y=e*Math.cos(a+T*o),f.z=e*Math.sin(s+L*r)*Math.sin(a+T*o),_.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),m.push(L+S,1-T),w.push(c++)}u.push(w)}for(let d=0;d<i;d++)for(let w=0;w<t;w++){const T=u[d][w+1],S=u[d][w],D=u[d+1][w],L=u[d+1][w+1];(d!==0||a>0)&&p.push(T,S,L),(d!==i-1||l<Math.PI)&&p.push(S,D,L)}this.setIndex(p),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(M,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class To extends Vt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new U,f=new U,h=new U;for(let p=0;p<=i;p++)for(let _=0;_<=s;_++){const M=_/s*r,m=p/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(_/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let _=1;_<=s;_++){const M=(s+1)*p+_-1,m=(s+1)*(p-1)+_-1,d=(s+1)*(p-1)+_,w=(s+1)*p+_;a.push(M,m,w),a.push(m,d,w)}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Sp extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xf extends Zi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Fe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ef,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Ep extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bp extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class zc extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class uo extends zc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const sl=new wt,Cu=new U,Pu=new U;class Mf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oc,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cu),Pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pu),t.updateMatrixWorld(),sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Lu=new wt,Ar=new U,rl=new U;class Tp extends Mf{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ar.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ar),rl.copy(i.position),rl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(rl),i.updateMatrixWorld(),s.makeTranslation(-Ar.x,-Ar.y,-Ar.z),Lu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lu,i.coordinateSystem,i.reversedDepth)}}class yf extends zc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class kc extends cf{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class wp extends Mf{constructor(){super(new kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yr extends zc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new wp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ap extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Sf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Du=new wt;class Rp{constructor(e,t,i=0,s=1/0){this.ray=new So(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Nc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Du.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Du),this}intersectObject(e,t=!0,i=[]){return uc(e,this,i,t),i.sort(Iu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)uc(e[s],this,i,t);return i.sort(Iu),i}}function Iu(n,e){return n.distance-e.distance}function uc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)uc(r[a],e,t,!0)}}function Uu(n,e,t,i){const s=Cp(i);switch(t){case Kd:return n*e;case Jd:return n*e/s.components*s.byteLength;case Pc:return n*e/s.components*s.byteLength;case Qd:return n*e*2/s.components*s.byteLength;case Lc:return n*e*2/s.components*s.byteLength;case Zd:return n*e*3/s.components*s.byteLength;case Nn:return n*e*4/s.components*s.byteLength;case Dc:return n*e*4/s.components*s.byteLength;case Ha:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:case Fl:return Math.max(n,16)*Math.max(e,8)/4;case Il:case Nl:return Math.max(n,8)*Math.max(e,8)/2;case Ol:case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ec:case tc:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ic:case sc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case rc:case ac:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cp(n){switch(n){case ui:case qd:return{byteLength:1,components:1};case kr:case Yd:case li:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case ys:case Ac:case Ei:return{byteLength:4,components:1};case $d:case jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wc);function Ef(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Pp(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,_)=>p.start-_.start);let h=0;for(let p=1;p<f.length;p++){const _=f[h],M=f[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++h,f[h]=M)}f.length=h+1;for(let p=0,_=f.length;p<_;p++){const M=f[p];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Cm=`struct PhysicalMaterial {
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
}`,Pm=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,km=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m0=`float getShadowMask() {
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
}`,g0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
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
}`,O0=`#if DEPTH_PACKING == 3200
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
}`,B0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Ip,alphamap_pars_fragment:Up,alphatest_fragment:Np,alphatest_pars_fragment:Fp,aomap_fragment:Op,aomap_pars_fragment:Bp,batching_pars_vertex:zp,batching_vertex:kp,begin_vertex:Vp,beginnormal_vertex:Hp,bsdfs:Gp,iridescence_fragment:Wp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:jp,color_fragment:Kp,color_pars_fragment:Zp,color_pars_vertex:Jp,color_vertex:Qp,common:em,cube_uv_reflection_fragment:tm,defaultnormal_vertex:nm,displacementmap_pars_vertex:im,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:am,colorspace_fragment:om,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:um,envmap_pars_fragment:dm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Em,envmap_vertex:hm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:_m,gradientmap_pars_fragment:vm,lightmap_pars_fragment:xm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:ym,lights_pars_begin:Sm,lights_toon_fragment:bm,lights_toon_pars_fragment:Tm,lights_phong_fragment:wm,lights_phong_pars_fragment:Am,lights_physical_fragment:Rm,lights_physical_pars_fragment:Cm,lights_fragment_begin:Pm,lights_fragment_maps:Lm,lights_fragment_end:Dm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Fm,map_fragment:Om,map_pars_fragment:Bm,map_particle_fragment:zm,map_particle_pars_fragment:km,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Gm,morphcolor_vertex:Wm,morphnormal_vertex:Xm,morphtarget_pars_vertex:qm,morphtarget_vertex:Ym,normal_fragment_begin:$m,normal_fragment_maps:jm,normal_pars_fragment:Km,normal_pars_vertex:Zm,normal_vertex:Jm,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:i0,opaque_fragment:s0,packing:r0,premultiplied_alpha_fragment:a0,project_vertex:o0,dithering_fragment:l0,dithering_pars_fragment:c0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:h0,shadowmap_vertex:p0,shadowmask_pars_fragment:m0,skinbase_vertex:g0,skinning_pars_vertex:_0,skinning_vertex:v0,skinnormal_vertex:x0,specularmap_fragment:M0,specularmap_pars_fragment:y0,tonemapping_fragment:S0,tonemapping_pars_fragment:E0,transmission_fragment:b0,transmission_pars_fragment:T0,uv_pars_fragment:w0,uv_pars_vertex:A0,uv_vertex:R0,worldpos_vertex:C0,background_vert:P0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:I0,cube_vert:U0,cube_frag:N0,depth_vert:F0,depth_frag:O0,distanceRGBA_vert:B0,distanceRGBA_frag:z0,equirect_vert:k0,equirect_frag:V0,linedashed_vert:H0,linedashed_frag:G0,meshbasic_vert:W0,meshbasic_frag:X0,meshlambert_vert:q0,meshlambert_frag:Y0,meshmatcap_vert:$0,meshmatcap_frag:j0,meshnormal_vert:K0,meshnormal_frag:Z0,meshphong_vert:J0,meshphong_frag:Q0,meshphysical_vert:eg,meshphysical_frag:tg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:ag,shadow_frag:og,sprite_vert:lg,sprite_frag:cg},Ee={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},ii={basic:{uniforms:yn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:yn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:yn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:yn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:yn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:yn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:yn([Ee.points,Ee.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:yn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:yn([Ee.common,Ee.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:yn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:yn([Ee.sprite,Ee.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:yn([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:yn([Ee.lights,Ee.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ii.physical={uniforms:yn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Na={r:0,b:0,g:0},is=new di,ug=new wt;function dg(n,e,t,i,s,r,a){const o=new Fe(0);let l=r===!0?0:1,c,u,f=null,h=0,p=null;function _(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?t:e).get(S)),S}function M(T){let S=!1;const D=_(T);D===null?d(o,l):D&&D.isColor&&(d(D,1),S=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,S){const D=_(S);D&&(D.isCubeTexture||D.mapping===Mo)?(u===void 0&&(u=new ke(new zt(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:lr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,O,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),is.copy(S.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(is)),u.material.toneMapped=ht.getTransfer(D.colorSpace)!==vt,(f!==D||h!==D.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=D,h=D.version,p=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new ke(new Ss(2,2),new rn({name:"BackgroundMaterial",uniforms:lr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ht.getTransfer(D.colorSpace)!==vt,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||h!==D.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=D,h=D.version,p=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,S){T.getRGB(Na,lf(n)),i.buffers.color.setClear(Na.r,Na.g,Na.b,S,a)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(o,l)},render:M,addToRenderList:m,dispose:w}}function fg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(g,B,z,H,te){let J=!1;const se=f(H,z,B);r!==se&&(r=se,c(r.object)),J=p(g,H,z,te),J&&_(g,H,z,te),te!==null&&e.update(te,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(g,B,z,H),te!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function l(){return n.createVertexArray()}function c(g){return n.bindVertexArray(g)}function u(g){return n.deleteVertexArray(g)}function f(g,B,z){const H=z.wireframe===!0;let te=i[g.id];te===void 0&&(te={},i[g.id]=te);let J=te[B.id];J===void 0&&(J={},te[B.id]=J);let se=J[H];return se===void 0&&(se=h(l()),J[H]=se),se}function h(g){const B=[],z=[],H=[];for(let te=0;te<t;te++)B[te]=0,z[te]=0,H[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:z,attributeDivisors:H,object:g,attributes:{},index:null}}function p(g,B,z,H){const te=r.attributes,J=B.attributes;let se=0;const ue=z.getAttributes();for(const ne in ue)if(ue[ne].location>=0){const v=te[ne];let k=J[ne];if(k===void 0&&(ne==="instanceMatrix"&&g.instanceMatrix&&(k=g.instanceMatrix),ne==="instanceColor"&&g.instanceColor&&(k=g.instanceColor)),v===void 0||v.attribute!==k||k&&v.data!==k.data)return!0;se++}return r.attributesNum!==se||r.index!==H}function _(g,B,z,H){const te={},J=B.attributes;let se=0;const ue=z.getAttributes();for(const ne in ue)if(ue[ne].location>=0){let v=J[ne];v===void 0&&(ne==="instanceMatrix"&&g.instanceMatrix&&(v=g.instanceMatrix),ne==="instanceColor"&&g.instanceColor&&(v=g.instanceColor));const k={};k.attribute=v,v&&v.data&&(k.data=v.data),te[ne]=k,se++}r.attributes=te,r.attributesNum=se,r.index=H}function M(){const g=r.newAttributes;for(let B=0,z=g.length;B<z;B++)g[B]=0}function m(g){d(g,0)}function d(g,B){const z=r.newAttributes,H=r.enabledAttributes,te=r.attributeDivisors;z[g]=1,H[g]===0&&(n.enableVertexAttribArray(g),H[g]=1),te[g]!==B&&(n.vertexAttribDivisor(g,B),te[g]=B)}function w(){const g=r.newAttributes,B=r.enabledAttributes;for(let z=0,H=B.length;z<H;z++)B[z]!==g[z]&&(n.disableVertexAttribArray(z),B[z]=0)}function T(g,B,z,H,te,J,se){se===!0?n.vertexAttribIPointer(g,B,z,te,J):n.vertexAttribPointer(g,B,z,H,te,J)}function S(g,B,z,H){M();const te=H.attributes,J=z.getAttributes(),se=B.defaultAttributeValues;for(const ue in J){const ne=J[ue];if(ne.location>=0){let N=te[ue];if(N===void 0&&(ue==="instanceMatrix"&&g.instanceMatrix&&(N=g.instanceMatrix),ue==="instanceColor"&&g.instanceColor&&(N=g.instanceColor)),N!==void 0){const v=N.normalized,k=N.itemSize,V=e.get(N);if(V===void 0)continue;const oe=V.buffer,ie=V.type,he=V.bytesPerElement,X=ie===n.INT||ie===n.UNSIGNED_INT||N.gpuType===Ac;if(N.isInterleavedBufferAttribute){const K=N.data,fe=K.stride,ge=N.offset;if(K.isInstancedInterleavedBuffer){for(let ye=0;ye<ne.locationSize;ye++)d(ne.location+ye,K.meshPerAttribute);g.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ye=0;ye<ne.locationSize;ye++)m(ne.location+ye);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let ye=0;ye<ne.locationSize;ye++)T(ne.location+ye,k/ne.locationSize,ie,v,fe*he,(ge+k/ne.locationSize*ye)*he,X)}else{if(N.isInstancedBufferAttribute){for(let K=0;K<ne.locationSize;K++)d(ne.location+K,N.meshPerAttribute);g.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let K=0;K<ne.locationSize;K++)m(ne.location+K);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let K=0;K<ne.locationSize;K++)T(ne.location+K,k/ne.locationSize,ie,v,k*he,k/ne.locationSize*K*he,X)}}else if(se!==void 0){const v=se[ue];if(v!==void 0)switch(v.length){case 2:n.vertexAttrib2fv(ne.location,v);break;case 3:n.vertexAttrib3fv(ne.location,v);break;case 4:n.vertexAttrib4fv(ne.location,v);break;default:n.vertexAttrib1fv(ne.location,v)}}}}w()}function D(){I();for(const g in i){const B=i[g];for(const z in B){const H=B[z];for(const te in H)u(H[te].object),delete H[te];delete B[z]}delete i[g]}}function L(g){if(i[g.id]===void 0)return;const B=i[g.id];for(const z in B){const H=B[z];for(const te in H)u(H[te].object),delete H[te];delete B[z]}delete i[g.id]}function O(g){for(const B in i){const z=i[B];if(z[g.id]===void 0)continue;const H=z[g.id];for(const te in H)u(H[te].object),delete H[te];delete z[g.id]}}function I(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:L,releaseStatesOfProgram:O,initAttributes:M,enableAttribute:m,disableUnusedAttributes:w}}function hg(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let _=0;_<f;_++)p+=u[_];t.update(p,i,1)}function l(c,u,f,h){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],u[_],h[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let _=0;for(let M=0;M<f;M++)_+=u[M]*h[M];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function pg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(O){return!(O!==Nn&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(O){const I=O===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ui&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Ei&&!I)}function l(O){if(O==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=_>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:S,vertexTextures:D,maxSamples:L}}function mg(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new os,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const _=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{const w=r?0:i,T=w*4;let S=d.clippingState||null;l.value=S,S=u(_,h,T,p);for(let D=0;D!==T;++D)S[D]=t[D];d.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,_){const M=f!==null?f.length:0;let m=null;if(M!==0){if(m=l.value,_!==!0||m===null){const d=p+M*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,S=p;T!==M;++T,S+=4)a.copy(f[T]).applyMatrix4(w,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}function gg(n){let e=new WeakMap;function t(a,o){return o===Cl?a.mapping=rr:o===Pl&&(a.mapping=ar),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Cl||o===Pl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new pp(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Js=4,Nu=[.125,.215,.35,.446,.526,.582],us=20,al=new kc,Fu=new Fe;let ol=null,ll=0,cl=0,ul=!1;const ls=(1+Math.sqrt(5))/2,qs=1/ls,Ou=[new U(-ls,qs,0),new U(ls,qs,0),new U(-qs,0,ls),new U(qs,0,ls),new U(0,ls,-qs),new U(0,ls,qs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],_g=new U;class Bu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=_g}=r;ol=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ol,ll,cl),this._renderer.xr.enabled=ul,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ol=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:li,format:Nn,colorSpace:or,depthBuffer:!1},s=zu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(r)),this._blurMaterial=xg(r,e,t)}return s}_compileMaterial(e){const t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,al)}_sceneToCubeUV(e,t,i,s,r){const l=new gn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Fu),f.toneMapping=Xi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const M=new Xn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new ke(new zt,M);let d=!1;const w=e.background;w?w.isColor&&(M.color.copy(w),e.background=null,d=!0):(M.color.copy(Fu),d=!0);for(let T=0;T<6;T++){const S=T%3;S===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):S===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));const D=this._cubeSize;Fa(s,S*D,T>2?D:0,D,D),f.setRenderTarget(s),d&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===rr||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Fa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,al)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ou[(s-r-1)%Ou.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new ke(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*us-1),M=r/_,m=isFinite(r)?1+Math.floor(u*M):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);const d=[];let w=0;for(let O=0;O<us;++O){const I=O/M,y=Math.exp(-I*I/2);d.push(y),O===0?w+=y:O<m&&(w+=2*y)}for(let O=0;O<d.length;O++)d[O]=d[O]/w;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:T}=this;h.dTheta.value=_,h.mipInt.value=T-i;const S=this._sizeLods[s],D=3*S*(s>T-Js?s-T+Js:0),L=4*(this._cubeSize-S);Fa(t,D,L,3*S,2*S),l.setRenderTarget(t),l.render(f,al)}}function vg(n){const e=[],t=[],i=[];let s=n;const r=n-Js+1+Nu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Js?l=Nu[a-n+Js-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,_=6,M=3,m=2,d=1,w=new Float32Array(M*_*p),T=new Float32Array(m*_*p),S=new Float32Array(d*_*p);for(let L=0;L<p;L++){const O=L%3*2/3-1,I=L>2?0:-1,y=[O,I,0,O+2/3,I,0,O+2/3,I+1,0,O,I,0,O+2/3,I+1,0,O,I+1,0];w.set(y,M*_*L),T.set(h,m*_*L);const g=[L,L,L,L,L,L];S.set(g,d*_*L)}const D=new Vt;D.setAttribute("position",new bn(w,M)),D.setAttribute("uv",new bn(T,m)),D.setAttribute("faceIndex",new bn(S,d)),e.push(D),s>Js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function zu(n,e,t){const i=new Gn(n,e,t);return i.texture.mapping=Mo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function xg(n,e,t){const i=new Float32Array(us),s=new U(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function ku(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Vu(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Vc(){return`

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
	`}function Mg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Cl||l===Pl,u=l===rr||l===ar;if(c||u){let f=e.get(o);const h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Bu(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Bu(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function yg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Sg(n,e,t,i){const s={},r=new WeakMap;function a(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete s[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(f){const h=[],p=f.index,_=f.attributes.position;let M=0;if(p!==null){const w=p.array;M=p.version;for(let T=0,S=w.length;T<S;T+=3){const D=w[T+0],L=w[T+1],O=w[T+2];h.push(D,L,L,O,O,D)}}else if(_!==void 0){const w=_.array;M=_.version;for(let T=0,S=w.length/3-1;T<S;T+=3){const D=T+0,L=T+1,O=T+2;h.push(D,L,L,O,O,D)}}else return;const m=new(nf(h)?of:af)(h,1);m.version=M;const d=r.get(f);d&&e.remove(d),r.set(f,m)}function u(f){const h=r.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function Eg(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,p){n.drawElements(i,p,r,h*a),t.update(p,i,1)}function c(h,p,_){_!==0&&(n.drawElementsInstanced(i,p,r,h*a,_),t.update(p,i,_))}function u(h,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,_);let m=0;for(let d=0;d<_;d++)m+=p[d];t.update(m,i,1)}function f(h,p,_,M){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/a,p[d],M[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,M,0,_);let d=0;for(let w=0;w<_;w++)d+=p[w]*M[w];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function bg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Tg(n,e,t){const i=new WeakMap,s=new St;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let g=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",g)};var p=g;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),M===!0&&(S=2),m===!0&&(S=3);let D=o.attributes.position.count*S,L=1;D>e.maxTextureSize&&(L=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const O=new Float32Array(D*L*4*f),I=new sf(O,D,L,f);I.type=Ei,I.needsUpdate=!0;const y=S*4;for(let B=0;B<f;B++){const z=d[B],H=w[B],te=T[B],J=D*L*4*B;for(let se=0;se<z.count;se++){const ue=se*y;_===!0&&(s.fromBufferAttribute(z,se),O[J+ue+0]=s.x,O[J+ue+1]=s.y,O[J+ue+2]=s.z,O[J+ue+3]=0),M===!0&&(s.fromBufferAttribute(H,se),O[J+ue+4]=s.x,O[J+ue+5]=s.y,O[J+ue+6]=s.z,O[J+ue+7]=0),m===!0&&(s.fromBufferAttribute(te,se),O[J+ue+8]=s.x,O[J+ue+9]=s.y,O[J+ue+10]=s.z,O[J+ue+11]=te.itemSize===4?s.w:1)}}h={count:f,texture:I,size:new Le(D,L)},i.set(o,h),o.addEventListener("dispose",g)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function wg(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const bf=new vn,Hu=new _f(1,1),Tf=new sf,wf=new Jh,Af=new uf,Gu=[],Wu=[],Xu=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function pr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wo(n,e){let t=Wu[e];t===void 0&&(t=new Int32Array(e),Wu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ag(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Rg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function Cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function Pg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function Lg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Yu.set(i),n.uniformMatrix2fv(this.addr,!1,Yu),en(t,i)}}function Dg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;qu.set(i),n.uniformMatrix3fv(this.addr,!1,qu),en(t,i)}}function Ig(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Xu.set(i),n.uniformMatrix4fv(this.addr,!1,Xu),en(t,i)}}function Ug(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ng(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function Fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function Og(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Bg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Vg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Hg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hu.compareFunction=tf,r=Hu):r=bf,t.setTexture2D(e||r,s)}function Gg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||wf,s)}function Wg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Af,s)}function Xg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Tf,s)}function qg(n){switch(n){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Lg;case 35675:return Dg;case 35676:return Ig;case 5124:case 35670:return Ug;case 35667:case 35671:return Ng;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return kg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}function Yg(n,e){n.uniform1fv(this.addr,e)}function $g(n,e){const t=pr(e,this.size,2);n.uniform2fv(this.addr,t)}function jg(n,e){const t=pr(e,this.size,3);n.uniform3fv(this.addr,t)}function Kg(n,e){const t=pr(e,this.size,4);n.uniform4fv(this.addr,t)}function Zg(n,e){const t=pr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jg(n,e){const t=pr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Qg(n,e){const t=pr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function e_(n,e){n.uniform1iv(this.addr,e)}function t_(n,e){n.uniform2iv(this.addr,e)}function n_(n,e){n.uniform3iv(this.addr,e)}function i_(n,e){n.uniform4iv(this.addr,e)}function s_(n,e){n.uniform1uiv(this.addr,e)}function r_(n,e){n.uniform2uiv(this.addr,e)}function a_(n,e){n.uniform3uiv(this.addr,e)}function o_(n,e){n.uniform4uiv(this.addr,e)}function l_(n,e,t){const i=this.cache,s=e.length,r=wo(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||bf,r[a])}function c_(n,e,t){const i=this.cache,s=e.length,r=wo(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wf,r[a])}function u_(n,e,t){const i=this.cache,s=e.length,r=wo(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Af,r[a])}function d_(n,e,t){const i=this.cache,s=e.length,r=wo(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tf,r[a])}function f_(n){switch(n){case 5126:return Yg;case 35664:return $g;case 35665:return jg;case 35666:return Kg;case 35674:return Zg;case 35675:return Jg;case 35676:return Qg;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}class h_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qg(t.type)}}class p_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}}class m_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const dl=/(\w+)(\])?(\[|\.)?/g;function $u(n,e){n.seq.push(e),n.map[e.id]=e}function g_(n,e,t){const i=n.name,s=i.length;for(dl.lastIndex=0;;){const r=dl.exec(i),a=dl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$u(t,c===void 0?new h_(o,n,e):new p_(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new m_(o),$u(t,f)),t=f}}}class qa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);g_(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function ju(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const __=37297;let v_=0;function x_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ku=new it;function M_(n){ht._getMatrix(Ku,ht.workingColorSpace,n);const e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case to:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+x_(n.getShaderSource(e),o)}else return r}function y_(n,e){const t=M_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function S_(n,e){let t;switch(e){case zd:t="Linear";break;case kd:t="Reinhard";break;case Vd:t="Cineon";break;case xo:t="ACESFilmic";break;case Gd:t="AgX";break;case Wd:t="Neutral";break;case Hd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oa=new U;function E_(){ht.getLuminanceCoefficients(Oa);const n=Oa.x.toFixed(4),e=Oa.y.toFixed(4),t=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function T_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function w_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Lr(n){return n!==""}function Ju(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(n){return n.replace(A_,C_)}const R_=new Map;function C_(n,e){let t=st[e];if(t===void 0){const i=R_.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return dc(t)}const P_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(n){return n.replace(P_,L_)}function L_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function D_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Od?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function I_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case ar:e="ENVMAP_TYPE_CUBE";break;case Mo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ar&&(e="ENVMAP_MODE_REFRACTION"),e}function N_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bd:e="ENVMAP_BLENDING_MULTIPLY";break;case gh:e="ENVMAP_BLENDING_MIX";break;case _h:e="ENVMAP_BLENDING_ADD";break}return e}function F_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function O_(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=D_(t),c=I_(t),u=U_(t),f=N_(t),h=F_(t),p=b_(t),_=T_(r),M=s.createProgram();let m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Lr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Lr).join(`
`),d.length>0&&(d+=`
`)):(m=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),d=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?st.tonemapping_pars_fragment:"",t.toneMapping!==Xi?S_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),E_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),a=dc(a),a=Ju(a,t),a=Qu(a,t),o=dc(o),o=Ju(o,t),o=Qu(o,t),a=ed(a),o=ed(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const T=w+m+a,S=w+d+o,D=ju(s,s.VERTEX_SHADER,T),L=ju(s,s.FRAGMENT_SHADER,S);s.attachShader(M,D),s.attachShader(M,L),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function O(B){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(M)||"",H=s.getShaderInfoLog(D)||"",te=s.getShaderInfoLog(L)||"",J=z.trim(),se=H.trim(),ue=te.trim();let ne=!0,N=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,D,L);else{const v=Zu(s,D,"vertex"),k=Zu(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+J+`
`+v+`
`+k)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(se===""||ue==="")&&(N=!1);N&&(B.diagnostics={runnable:ne,programLog:J,vertexShader:{log:se,prefix:m},fragmentShader:{log:ue,prefix:d}})}s.deleteShader(D),s.deleteShader(L),I=new qa(s,M),y=w_(s,M)}let I;this.getUniforms=function(){return I===void 0&&O(this),I};let y;this.getAttributes=function(){return y===void 0&&O(this),y};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(M,__)),g},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v_++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=D,this.fragmentShader=L,this}let B_=0;class z_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new k_(e),t.set(e,i)),i}}class k_{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}}function V_(n,e,t,i,s,r,a){const o=new Nc,l=new z_,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,g,B,z,H){const te=z.fog,J=H.geometry,se=y.isMeshStandardMaterial?z.environment:null,ue=(y.isMeshStandardMaterial?t:e).get(y.envMap||se),ne=ue&&ue.mapping===Mo?ue.image.height:null,N=_[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const v=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,k=v!==void 0?v.length:0;let V=0;J.morphAttributes.position!==void 0&&(V=1),J.morphAttributes.normal!==void 0&&(V=2),J.morphAttributes.color!==void 0&&(V=3);let oe,ie,he,X;if(N){const Te=ii[N];oe=Te.vertexShader,ie=Te.fragmentShader}else oe=y.vertexShader,ie=y.fragmentShader,l.update(y),he=l.getVertexShaderID(y),X=l.getFragmentShaderID(y);const K=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),ge=H.isInstancedMesh===!0,ye=H.isBatchedMesh===!0,Ae=!!y.map,We=!!y.matcap,C=!!ue,$e=!!y.aoMap,Ce=!!y.lightMap,Re=!!y.bumpMap,Me=!!y.normalMap,nt=!!y.displacementMap,xe=!!y.emissiveMap,ze=!!y.metalnessMap,ot=!!y.roughnessMap,lt=y.anisotropy>0,R=y.clearcoat>0,x=y.dispersion>0,Y=y.iridescence>0,re=y.sheen>0,ce=y.transmission>0,ae=lt&&!!y.anisotropyMap,Oe=R&&!!y.clearcoatMap,_e=R&&!!y.clearcoatNormalMap,Ue=R&&!!y.clearcoatRoughnessMap,De=Y&&!!y.iridescenceMap,pe=Y&&!!y.iridescenceThicknessMap,be=re&&!!y.sheenColorMap,Xe=re&&!!y.sheenRoughnessMap,Ne=!!y.specularMap,P=!!y.specularColorMap,E=!!y.specularIntensityMap,A=ce&&!!y.transmissionMap,W=ce&&!!y.thicknessMap,Z=!!y.gradientMap,de=!!y.alphaMap,j=y.alphaTest>0,$=!!y.alphaHash,le=!!y.extensions;let Se=Xi;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Se=n.toneMapping);const Be={shaderID:N,shaderType:y.type,shaderName:y.name,vertexShader:oe,fragmentShader:ie,defines:y.defines,customVertexShaderID:he,customFragmentShaderID:X,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:ye,batchingColor:ye&&H._colorsTexture!==null,instancing:ge,instancingColor:ge&&H.instanceColor!==null,instancingMorph:ge&&H.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:or,alphaToCoverage:!!y.alphaToCoverage,map:Ae,matcap:We,envMap:C,envMapMode:C&&ue.mapping,envMapCubeUVHeight:ne,aoMap:$e,lightMap:Ce,bumpMap:Re,normalMap:Me,displacementMap:h&&nt,emissiveMap:xe,normalMapObjectSpace:Me&&y.normalMapType===yh,normalMapTangentSpace:Me&&y.normalMapType===ef,metalnessMap:ze,roughnessMap:ot,anisotropy:lt,anisotropyMap:ae,clearcoat:R,clearcoatMap:Oe,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ue,dispersion:x,iridescence:Y,iridescenceMap:De,iridescenceThicknessMap:pe,sheen:re,sheenColorMap:be,sheenRoughnessMap:Xe,specularMap:Ne,specularColorMap:P,specularIntensityMap:E,transmission:ce,transmissionMap:A,thicknessMap:W,gradientMap:Z,opaque:y.transparent===!1&&y.blending===nr&&y.alphaToCoverage===!1,alphaMap:de,alphaTest:j,alphaHash:$,combine:y.combine,mapUv:Ae&&M(y.map.channel),aoMapUv:$e&&M(y.aoMap.channel),lightMapUv:Ce&&M(y.lightMap.channel),bumpMapUv:Re&&M(y.bumpMap.channel),normalMapUv:Me&&M(y.normalMap.channel),displacementMapUv:nt&&M(y.displacementMap.channel),emissiveMapUv:xe&&M(y.emissiveMap.channel),metalnessMapUv:ze&&M(y.metalnessMap.channel),roughnessMapUv:ot&&M(y.roughnessMap.channel),anisotropyMapUv:ae&&M(y.anisotropyMap.channel),clearcoatMapUv:Oe&&M(y.clearcoatMap.channel),clearcoatNormalMapUv:_e&&M(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&M(y.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&M(y.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&M(y.iridescenceThicknessMap.channel),sheenColorMapUv:be&&M(y.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&M(y.sheenRoughnessMap.channel),specularMapUv:Ne&&M(y.specularMap.channel),specularColorMapUv:P&&M(y.specularColorMap.channel),specularIntensityMapUv:E&&M(y.specularIntensityMap.channel),transmissionMapUv:A&&M(y.transmissionMap.channel),thicknessMapUv:W&&M(y.thicknessMap.channel),alphaMapUv:de&&M(y.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Me||lt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!J.attributes.uv&&(Ae||de),fog:!!te,useFog:y.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:H.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:V,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:xe&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ln,flipSided:y.side===_n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:le&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&y.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function d(y){const g=[];if(y.shaderID?g.push(y.shaderID):(g.push(y.customVertexShaderID),g.push(y.customFragmentShaderID)),y.defines!==void 0)for(const B in y.defines)g.push(B),g.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(w(g,y),T(g,y),g.push(n.outputColorSpace)),g.push(y.customProgramCacheKey),g.join()}function w(y,g){y.push(g.precision),y.push(g.outputColorSpace),y.push(g.envMapMode),y.push(g.envMapCubeUVHeight),y.push(g.mapUv),y.push(g.alphaMapUv),y.push(g.lightMapUv),y.push(g.aoMapUv),y.push(g.bumpMapUv),y.push(g.normalMapUv),y.push(g.displacementMapUv),y.push(g.emissiveMapUv),y.push(g.metalnessMapUv),y.push(g.roughnessMapUv),y.push(g.anisotropyMapUv),y.push(g.clearcoatMapUv),y.push(g.clearcoatNormalMapUv),y.push(g.clearcoatRoughnessMapUv),y.push(g.iridescenceMapUv),y.push(g.iridescenceThicknessMapUv),y.push(g.sheenColorMapUv),y.push(g.sheenRoughnessMapUv),y.push(g.specularMapUv),y.push(g.specularColorMapUv),y.push(g.specularIntensityMapUv),y.push(g.transmissionMapUv),y.push(g.thicknessMapUv),y.push(g.combine),y.push(g.fogExp2),y.push(g.sizeAttenuation),y.push(g.morphTargetsCount),y.push(g.morphAttributeCount),y.push(g.numDirLights),y.push(g.numPointLights),y.push(g.numSpotLights),y.push(g.numSpotLightMaps),y.push(g.numHemiLights),y.push(g.numRectAreaLights),y.push(g.numDirLightShadows),y.push(g.numPointLightShadows),y.push(g.numSpotLightShadows),y.push(g.numSpotLightShadowsWithMaps),y.push(g.numLightProbes),y.push(g.shadowMapType),y.push(g.toneMapping),y.push(g.numClippingPlanes),y.push(g.numClipIntersection),y.push(g.depthPacking)}function T(y,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),g.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),y.push(o.mask)}function S(y){const g=_[y.type];let B;if(g){const z=ii[g];B=qr.clone(z.uniforms)}else B=y.uniforms;return B}function D(y,g){let B;for(let z=0,H=u.length;z<H;z++){const te=u[z];if(te.cacheKey===g){B=te,++B.usedTimes;break}}return B===void 0&&(B=new O_(n,g,y,r),u.push(B)),B}function L(y){if(--y.usedTimes===0){const g=u.indexOf(y);u[g]=u[u.length-1],u.pop(),y.destroy()}}function O(y){l.remove(y)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:D,releaseProgram:L,releaseShaderCache:O,programs:u,dispose:I}}function H_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function G_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function nd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function id(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,h,p,_,M,m){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:_,renderOrder:f.renderOrder,z:M,group:m},n[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=M,d.group=m),e++,d}function o(f,h,p,_,M,m){const d=a(f,h,p,_,M,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(f,h,p,_,M,m){const d=a(f,h,p,_,M,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(f,h){t.length>1&&t.sort(f||G_),i.length>1&&i.sort(h||nd),s.length>1&&s.sort(h||nd)}function u(){for(let f=e,h=n.length;f<h;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function W_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new id,n.set(i,[a])):s>=r.length?(a=new id,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function X_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Fe};break;case"SpotLight":t={position:new U,direction:new U,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function q_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Y_=0;function $_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function j_(n){const e=new X_,t=q_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new wt,a=new wt;function o(c){let u=0,f=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,_=0,M=0,m=0,d=0,w=0,T=0,S=0,D=0,L=0,O=0;c.sort($_);for(let y=0,g=c.length;y<g;y++){const B=c[y],z=B.color,H=B.intensity,te=B.distance,J=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)u+=z.r*H,f+=z.g*H,h+=z.b*H;else if(B.isLightProbe){for(let se=0;se<9;se++)i.probe[se].addScaledVector(B.sh.coefficients[se],H);O++}else if(B.isDirectionalLight){const se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ue=B.shadow,ne=t.get(B);ne.shadowIntensity=ue.intensity,ne.shadowBias=ue.bias,ne.shadowNormalBias=ue.normalBias,ne.shadowRadius=ue.radius,ne.shadowMapSize=ue.mapSize,i.directionalShadow[p]=ne,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=B.shadow.matrix,w++}i.directional[p]=se,p++}else if(B.isSpotLight){const se=e.get(B);se.position.setFromMatrixPosition(B.matrixWorld),se.color.copy(z).multiplyScalar(H),se.distance=te,se.coneCos=Math.cos(B.angle),se.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),se.decay=B.decay,i.spot[M]=se;const ue=B.shadow;if(B.map&&(i.spotLightMap[D]=B.map,D++,ue.updateMatrices(B),B.castShadow&&L++),i.spotLightMatrix[M]=ue.matrix,B.castShadow){const ne=t.get(B);ne.shadowIntensity=ue.intensity,ne.shadowBias=ue.bias,ne.shadowNormalBias=ue.normalBias,ne.shadowRadius=ue.radius,ne.shadowMapSize=ue.mapSize,i.spotShadow[M]=ne,i.spotShadowMap[M]=J,S++}M++}else if(B.isRectAreaLight){const se=e.get(B);se.color.copy(z).multiplyScalar(H),se.halfWidth.set(B.width*.5,0,0),se.halfHeight.set(0,B.height*.5,0),i.rectArea[m]=se,m++}else if(B.isPointLight){const se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),se.distance=B.distance,se.decay=B.decay,B.castShadow){const ue=B.shadow,ne=t.get(B);ne.shadowIntensity=ue.intensity,ne.shadowBias=ue.bias,ne.shadowNormalBias=ue.normalBias,ne.shadowRadius=ue.radius,ne.shadowMapSize=ue.mapSize,ne.shadowCameraNear=ue.camera.near,ne.shadowCameraFar=ue.camera.far,i.pointShadow[_]=ne,i.pointShadowMap[_]=J,i.pointShadowMatrix[_]=B.shadow.matrix,T++}i.point[_]=se,_++}else if(B.isHemisphereLight){const se=e.get(B);se.skyColor.copy(B.color).multiplyScalar(H),se.groundColor.copy(B.groundColor).multiplyScalar(H),i.hemi[d]=se,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const I=i.hash;(I.directionalLength!==p||I.pointLength!==_||I.spotLength!==M||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==w||I.numPointShadows!==T||I.numSpotShadows!==S||I.numSpotMaps!==D||I.numLightProbes!==O)&&(i.directional.length=p,i.spot.length=M,i.rectArea.length=m,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=S+D-L,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=O,I.directionalLength=p,I.pointLength=_,I.spotLength=M,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=w,I.numPointShadows=T,I.numSpotShadows=S,I.numSpotMaps=D,I.numLightProbes=O,i.version=Y_++)}function l(c,u){let f=0,h=0,p=0,_=0,M=0;const m=u.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){const T=c[d];if(T.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(T.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(T.isRectAreaLight){const S=i.rectArea[_];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){const S=i.point[h];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),h++}else if(T.isHemisphereLight){const S=i.hemi[M];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(m),M++}}}return{setup:o,setupView:l,state:i}}function sd(n){const e=new j_(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function K_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new sd(n),e.set(s,[o])):r>=a.length?(o=new sd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`;function Q_(n,e,t){let i=new Oc;const s=new Le,r=new Le,a=new St,o=new Ep({depthPacking:Mh}),l=new bp,c={},u=t.maxTextureSize,f={[$i]:_n,[_n]:$i,[ln]:ln},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Z_,fragmentShader:J_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new Vt;_.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ke(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fd;let d=this.type;this.render=function(L,O,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;const y=n.getRenderTarget(),g=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),z=n.state;z.setBlending(wi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const H=d!==xi&&this.type===xi,te=d===xi&&this.type!==xi;for(let J=0,se=L.length;J<se;J++){const ue=L[J],ne=ue.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);const N=ne.getFrameExtents();if(s.multiply(N),r.copy(ne.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/N.x),s.x=r.x*N.x,ne.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/N.y),s.y=r.y*N.y,ne.mapSize.y=r.y)),ne.map===null||H===!0||te===!0){const k=this.type!==xi?{minFilter:dn,magFilter:dn}:{};ne.map!==null&&ne.map.dispose(),ne.map=new Gn(s.x,s.y,k),ne.map.texture.name=ue.name+".shadowMap",ne.camera.updateProjectionMatrix()}n.setRenderTarget(ne.map),n.clear();const v=ne.getViewportCount();for(let k=0;k<v;k++){const V=ne.getViewport(k);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),z.viewport(a),ne.updateMatrices(ue,k),i=ne.getFrustum(),S(O,I,ne.camera,ue,this.type)}ne.isPointLightShadow!==!0&&this.type===xi&&w(ne,I),ne.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(y,g,B)};function w(L,O){const I=e.update(M);h.defines.VSM_SAMPLES!==L.blurSamples&&(h.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Gn(s.x,s.y)),h.uniforms.shadow_pass.value=L.map.texture,h.uniforms.resolution.value=L.mapSize,h.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(O,null,I,h,M,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(O,null,I,p,M,null)}function T(L,O,I,y){let g=null;const B=I.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)g=B;else if(g=I.isPointLight===!0?l:o,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const z=g.uuid,H=O.uuid;let te=c[z];te===void 0&&(te={},c[z]=te);let J=te[H];J===void 0&&(J=g.clone(),te[H]=J,O.addEventListener("dispose",D)),g=J}if(g.visible=O.visible,g.wireframe=O.wireframe,y===xi?g.side=O.shadowSide!==null?O.shadowSide:O.side:g.side=O.shadowSide!==null?O.shadowSide:f[O.side],g.alphaMap=O.alphaMap,g.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,g.map=O.map,g.clipShadows=O.clipShadows,g.clippingPlanes=O.clippingPlanes,g.clipIntersection=O.clipIntersection,g.displacementMap=O.displacementMap,g.displacementScale=O.displacementScale,g.displacementBias=O.displacementBias,g.wireframeLinewidth=O.wireframeLinewidth,g.linewidth=O.linewidth,I.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const z=n.properties.get(g);z.light=I}return g}function S(L,O,I,y,g){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&g===xi)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,L.matrixWorld);const H=e.update(L),te=L.material;if(Array.isArray(te)){const J=H.groups;for(let se=0,ue=J.length;se<ue;se++){const ne=J[se],N=te[ne.materialIndex];if(N&&N.visible){const v=T(L,N,y,g);L.onBeforeShadow(n,L,O,I,H,v,ne),n.renderBufferDirect(I,null,H,v,L,ne),L.onAfterShadow(n,L,O,I,H,v,ne)}}}else if(te.visible){const J=T(L,te,y,g);L.onBeforeShadow(n,L,O,I,H,J,null),n.renderBufferDirect(I,null,H,J,L,null),L.onAfterShadow(n,L,O,I,H,J,null)}}const z=L.children;for(let H=0,te=z.length;H<te;H++)S(z[H],O,I,y,g)}function D(L){L.target.removeEventListener("dispose",D);for(const I in c){const y=c[I],g=L.target.uuid;g in y&&(y[g].dispose(),delete y[g])}}}const ev={[Sl]:El,[bl]:Al,[Tl]:Rl,[sr]:wl,[El]:Sl,[Al]:bl,[Rl]:Tl,[wl]:sr};function tv(n,e){function t(){let A=!1;const W=new St;let Z=null;const de=new St(0,0,0,0);return{setMask:function(j){Z!==j&&!A&&(n.colorMask(j,j,j,j),Z=j)},setLocked:function(j){A=j},setClear:function(j,$,le,Se,Be){Be===!0&&(j*=Se,$*=Se,le*=Se),W.set(j,$,le,Se),de.equals(W)===!1&&(n.clearColor(j,$,le,Se),de.copy(W))},reset:function(){A=!1,Z=null,de.set(-1,0,0,0)}}}function i(){let A=!1,W=!1,Z=null,de=null,j=null;return{setReversed:function($){if(W!==$){const le=e.get("EXT_clip_control");$?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),W=$;const Se=j;j=null,this.setClear(Se)}},getReversed:function(){return W},setTest:function($){$?K(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function($){Z!==$&&!A&&(n.depthMask($),Z=$)},setFunc:function($){if(W&&($=ev[$]),de!==$){switch($){case Sl:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case bl:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case Tl:n.depthFunc(n.EQUAL);break;case wl:n.depthFunc(n.GEQUAL);break;case Al:n.depthFunc(n.GREATER);break;case Rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=$}},setLocked:function($){A=$},setClear:function($){j!==$&&(W&&($=1-$),n.clearDepth($),j=$)},reset:function(){A=!1,Z=null,de=null,j=null,W=!1}}}function s(){let A=!1,W=null,Z=null,de=null,j=null,$=null,le=null,Se=null,Be=null;return{setTest:function(Te){A||(Te?K(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(Te){W!==Te&&!A&&(n.stencilMask(Te),W=Te)},setFunc:function(Te,Ve,He){(Z!==Te||de!==Ve||j!==He)&&(n.stencilFunc(Te,Ve,He),Z=Te,de=Ve,j=He)},setOp:function(Te,Ve,He){($!==Te||le!==Ve||Se!==He)&&(n.stencilOp(Te,Ve,He),$=Te,le=Ve,Se=He)},setLocked:function(Te){A=Te},setClear:function(Te){Be!==Te&&(n.clearStencil(Te),Be=Te)},reset:function(){A=!1,W=null,Z=null,de=null,j=null,$=null,le=null,Se=null,Be=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,p=[],_=null,M=!1,m=null,d=null,w=null,T=null,S=null,D=null,L=null,O=new Fe(0,0,0),I=0,y=!1,g=null,B=null,z=null,H=null,te=null;const J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let se=!1,ue=0;const ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ne)[1]),se=ue>=1):ne.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),se=ue>=2);let N=null,v={};const k=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),oe=new St().fromArray(k),ie=new St().fromArray(V);function he(A,W,Z,de){const j=new Uint8Array(4),$=n.createTexture();n.bindTexture(A,$),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let le=0;le<Z;le++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(W,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,j):n.texImage2D(W+le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,j);return $}const X={};X[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(n.DEPTH_TEST),a.setFunc(sr),Re(!1),Me(Jc),K(n.CULL_FACE),$e(wi);function K(A){u[A]!==!0&&(n.enable(A),u[A]=!0)}function fe(A){u[A]!==!1&&(n.disable(A),u[A]=!1)}function ge(A,W){return f[A]!==W?(n.bindFramebuffer(A,W),f[A]=W,A===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=W),A===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=W),!0):!1}function ye(A,W){let Z=p,de=!1;if(A){Z=h.get(W),Z===void 0&&(Z=[],h.set(W,Z));const j=A.textures;if(Z.length!==j.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let $=0,le=j.length;$<le;$++)Z[$]=n.COLOR_ATTACHMENT0+$;Z.length=j.length,de=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,de=!0);de&&n.drawBuffers(Z)}function Ae(A){return _!==A?(n.useProgram(A),_=A,!0):!1}const We={[cs]:n.FUNC_ADD,[Qf]:n.FUNC_SUBTRACT,[eh]:n.FUNC_REVERSE_SUBTRACT};We[th]=n.MIN,We[nh]=n.MAX;const C={[ih]:n.ZERO,[sh]:n.ONE,[rh]:n.SRC_COLOR,[Ml]:n.SRC_ALPHA,[dh]:n.SRC_ALPHA_SATURATE,[ch]:n.DST_COLOR,[oh]:n.DST_ALPHA,[ah]:n.ONE_MINUS_SRC_COLOR,[yl]:n.ONE_MINUS_SRC_ALPHA,[uh]:n.ONE_MINUS_DST_COLOR,[lh]:n.ONE_MINUS_DST_ALPHA,[fh]:n.CONSTANT_COLOR,[hh]:n.ONE_MINUS_CONSTANT_COLOR,[ph]:n.CONSTANT_ALPHA,[mh]:n.ONE_MINUS_CONSTANT_ALPHA};function $e(A,W,Z,de,j,$,le,Se,Be,Te){if(A===wi){M===!0&&(fe(n.BLEND),M=!1);return}if(M===!1&&(K(n.BLEND),M=!0),A!==Jf){if(A!==m||Te!==y){if((d!==cs||S!==cs)&&(n.blendEquation(n.FUNC_ADD),d=cs,S=cs),Te)switch(A){case nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ri:n.blendFunc(n.ONE,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ri:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}w=null,T=null,D=null,L=null,O.set(0,0,0),I=0,m=A,y=Te}return}j=j||W,$=$||Z,le=le||de,(W!==d||j!==S)&&(n.blendEquationSeparate(We[W],We[j]),d=W,S=j),(Z!==w||de!==T||$!==D||le!==L)&&(n.blendFuncSeparate(C[Z],C[de],C[$],C[le]),w=Z,T=de,D=$,L=le),(Se.equals(O)===!1||Be!==I)&&(n.blendColor(Se.r,Se.g,Se.b,Be),O.copy(Se),I=Be),m=A,y=!1}function Ce(A,W){A.side===ln?fe(n.CULL_FACE):K(n.CULL_FACE);let Z=A.side===_n;W&&(Z=!Z),Re(Z),A.blending===nr&&A.transparent===!1?$e(wi):$e(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);const de=A.stencilWrite;o.setTest(de),de&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),xe(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(A){g!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),g=A)}function Me(A){A!==Kf?(K(n.CULL_FACE),A!==B&&(A===Jc?n.cullFace(n.BACK):A===Zf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),B=A}function nt(A){A!==z&&(se&&n.lineWidth(A),z=A)}function xe(A,W,Z){A?(K(n.POLYGON_OFFSET_FILL),(H!==W||te!==Z)&&(n.polygonOffset(W,Z),H=W,te=Z)):fe(n.POLYGON_OFFSET_FILL)}function ze(A){A?K(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function ot(A){A===void 0&&(A=n.TEXTURE0+J-1),N!==A&&(n.activeTexture(A),N=A)}function lt(A,W,Z){Z===void 0&&(N===null?Z=n.TEXTURE0+J-1:Z=N);let de=v[Z];de===void 0&&(de={type:void 0,texture:void 0},v[Z]=de),(de.type!==A||de.texture!==W)&&(N!==Z&&(n.activeTexture(Z),N=Z),n.bindTexture(A,W||X[A]),de.type=A,de.texture=W)}function R(){const A=v[N];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function re(){try{n.texSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ce(){try{n.texSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ae(){try{n.compressedTexSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function _e(){try{n.texStorage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ue(){try{n.texStorage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function De(){try{n.texImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function pe(){try{n.texImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function be(A){oe.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),oe.copy(A))}function Xe(A){ie.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),ie.copy(A))}function Ne(A,W){let Z=c.get(W);Z===void 0&&(Z=new WeakMap,c.set(W,Z));let de=Z.get(A);de===void 0&&(de=n.getUniformBlockIndex(W,A.name),Z.set(A,de))}function P(A,W){const de=c.get(W).get(A);l.get(W)!==de&&(n.uniformBlockBinding(W,de,A.__bindingPointIndex),l.set(W,de))}function E(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},N=null,v={},f={},h=new WeakMap,p=[],_=null,M=!1,m=null,d=null,w=null,T=null,S=null,D=null,L=null,O=new Fe(0,0,0),I=0,y=!1,g=null,B=null,z=null,H=null,te=null,oe.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:fe,bindFramebuffer:ge,drawBuffers:ye,useProgram:Ae,setBlending:$e,setMaterial:Ce,setFlipSided:Re,setCullFace:Me,setLineWidth:nt,setPolygonOffset:xe,setScissorTest:ze,activeTexture:ot,bindTexture:lt,unbindTexture:R,compressedTexImage2D:x,compressedTexImage3D:Y,texImage2D:De,texImage3D:pe,updateUBOMapping:Ne,uniformBlockBinding:P,texStorage2D:_e,texStorage3D:Ue,texSubImage2D:re,texSubImage3D:ce,compressedTexSubImage2D:ae,compressedTexSubImage3D:Oe,scissor:be,viewport:Xe,reset:E}}function nv(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,x){return p?new OffscreenCanvas(R,x):io("canvas")}function M(R,x,Y){let re=1;const ce=lt(R);if((ce.width>Y||ce.height>Y)&&(re=Y/Math.max(ce.width,ce.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ae=Math.floor(re*ce.width),Oe=Math.floor(re*ce.height);f===void 0&&(f=_(ae,Oe));const _e=x?_(ae,Oe):f;return _e.width=ae,_e.height=Oe,_e.getContext("2d").drawImage(R,0,0,ae,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ae+"x"+Oe+")."),_e}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,x,Y,re,ce=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ae=x;if(x===n.RED&&(Y===n.FLOAT&&(ae=n.R32F),Y===n.HALF_FLOAT&&(ae=n.R16F),Y===n.UNSIGNED_BYTE&&(ae=n.R8)),x===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.R8UI),Y===n.UNSIGNED_SHORT&&(ae=n.R16UI),Y===n.UNSIGNED_INT&&(ae=n.R32UI),Y===n.BYTE&&(ae=n.R8I),Y===n.SHORT&&(ae=n.R16I),Y===n.INT&&(ae=n.R32I)),x===n.RG&&(Y===n.FLOAT&&(ae=n.RG32F),Y===n.HALF_FLOAT&&(ae=n.RG16F),Y===n.UNSIGNED_BYTE&&(ae=n.RG8)),x===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ae=n.RG16UI),Y===n.UNSIGNED_INT&&(ae=n.RG32UI),Y===n.BYTE&&(ae=n.RG8I),Y===n.SHORT&&(ae=n.RG16I),Y===n.INT&&(ae=n.RG32I)),x===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),Y===n.UNSIGNED_INT&&(ae=n.RGB32UI),Y===n.BYTE&&(ae=n.RGB8I),Y===n.SHORT&&(ae=n.RGB16I),Y===n.INT&&(ae=n.RGB32I)),x===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ae=n.RGBA32UI),Y===n.BYTE&&(ae=n.RGBA8I),Y===n.SHORT&&(ae=n.RGBA16I),Y===n.INT&&(ae=n.RGBA32I)),x===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),x===n.RGBA){const Oe=ce?to:ht.getTransfer(re);Y===n.FLOAT&&(ae=n.RGBA32F),Y===n.HALF_FLOAT&&(ae=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ae=Oe===vt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function S(R,x){let Y;return R?x===null||x===ys||x===Vr?Y=n.DEPTH24_STENCIL8:x===Ei?Y=n.DEPTH32F_STENCIL8:x===kr&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ys||x===Vr?Y=n.DEPTH_COMPONENT24:x===Ei?Y=n.DEPTH_COMPONENT32F:x===kr&&(Y=n.DEPTH_COMPONENT16),Y}function D(R,x){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==dn&&R.minFilter!==ai?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function L(R){const x=R.target;x.removeEventListener("dispose",L),I(x),x.isVideoTexture&&u.delete(x)}function O(R){const x=R.target;x.removeEventListener("dispose",O),g(x)}function I(R){const x=i.get(R);if(x.__webglInit===void 0)return;const Y=R.source,re=h.get(Y);if(re){const ce=re[x.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&y(R),Object.keys(re).length===0&&h.delete(Y)}i.remove(R)}function y(R){const x=i.get(R);n.deleteTexture(x.__webglTexture);const Y=R.source,re=h.get(Y);delete re[x.__cacheKey],a.memory.textures--}function g(R){const x=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(x.__webglFramebuffer[re]))for(let ce=0;ce<x.__webglFramebuffer[re].length;ce++)n.deleteFramebuffer(x.__webglFramebuffer[re][ce]);else n.deleteFramebuffer(x.__webglFramebuffer[re]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[re])}else{if(Array.isArray(x.__webglFramebuffer))for(let re=0;re<x.__webglFramebuffer.length;re++)n.deleteFramebuffer(x.__webglFramebuffer[re]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let re=0;re<x.__webglColorRenderbuffer.length;re++)x.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[re]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const Y=R.textures;for(let re=0,ce=Y.length;re<ce;re++){const ae=i.get(Y[re]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(Y[re])}i.remove(R)}let B=0;function z(){B=0}function H(){const R=B;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function te(R){const x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function J(R,x){const Y=i.get(R);if(R.isVideoTexture&&ze(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){const re=R.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,R,x);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+x)}function se(R,x){const Y=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){X(Y,R,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+x)}function ue(R,x){const Y=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){X(Y,R,x);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+x)}function ne(R,x){const Y=i.get(R);if(R.version>0&&Y.__version!==R.version){K(Y,R,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+x)}const N={[Ll]:n.REPEAT,[hs]:n.CLAMP_TO_EDGE,[Dl]:n.MIRRORED_REPEAT},v={[dn]:n.NEAREST,[vh]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[ai]:n.LINEAR,[Do]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},k={[Sh]:n.NEVER,[Rh]:n.ALWAYS,[Eh]:n.LESS,[tf]:n.LEQUAL,[bh]:n.EQUAL,[Ah]:n.GEQUAL,[Th]:n.GREATER,[wh]:n.NOTEQUAL};function V(R,x){if(x.type===Ei&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===ai||x.magFilter===Do||x.magFilter===ua||x.magFilter===ps||x.minFilter===ai||x.minFilter===Do||x.minFilter===ua||x.minFilter===ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,N[x.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,N[x.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,N[x.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,v[x.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,v[x.minFilter]),x.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,k[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===dn||x.minFilter!==ua&&x.minFilter!==ps||x.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function oe(R,x){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",L));const re=x.source;let ce=h.get(re);ce===void 0&&(ce={},h.set(re,ce));const ae=te(x);if(ae!==R.__cacheKey){ce[ae]===void 0&&(ce[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ce[ae].usedTimes++;const Oe=ce[R.__cacheKey];Oe!==void 0&&(ce[R.__cacheKey].usedTimes--,Oe.usedTimes===0&&y(x)),R.__cacheKey=ae,R.__webglTexture=ce[ae].texture}return Y}function ie(R,x,Y){return Math.floor(Math.floor(R/Y)/x)}function he(R,x,Y,re){const ae=R.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,Y,re,x.data);else{ae.sort((pe,be)=>pe.start-be.start);let Oe=0;for(let pe=1;pe<ae.length;pe++){const be=ae[Oe],Xe=ae[pe],Ne=be.start+be.count,P=ie(Xe.start,x.width,4),E=ie(be.start,x.width,4);Xe.start<=Ne+1&&P===E&&ie(Xe.start+Xe.count-1,x.width,4)===P?be.count=Math.max(be.count,Xe.start+Xe.count-be.start):(++Oe,ae[Oe]=Xe)}ae.length=Oe+1;const _e=n.getParameter(n.UNPACK_ROW_LENGTH),Ue=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let pe=0,be=ae.length;pe<be;pe++){const Xe=ae[pe],Ne=Math.floor(Xe.start/4),P=Math.ceil(Xe.count/4),E=Ne%x.width,A=Math.floor(Ne/x.width),W=P,Z=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,E),n.pixelStorei(n.UNPACK_SKIP_ROWS,A),t.texSubImage2D(n.TEXTURE_2D,0,E,A,W,Z,Y,re,x.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_e),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function X(R,x,Y){let re=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(re=n.TEXTURE_3D);const ce=oe(R,x),ae=x.source;t.bindTexture(re,R.__webglTexture,n.TEXTURE0+Y);const Oe=i.get(ae);if(ae.version!==Oe.__version||ce===!0){t.activeTexture(n.TEXTURE0+Y);const _e=ht.getPrimaries(ht.workingColorSpace),Ue=x.colorSpace===Hi?null:ht.getPrimaries(x.colorSpace),De=x.colorSpace===Hi||_e===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let pe=M(x.image,!1,s.maxTextureSize);pe=ot(x,pe);const be=r.convert(x.format,x.colorSpace),Xe=r.convert(x.type);let Ne=T(x.internalFormat,be,Xe,x.colorSpace,x.isVideoTexture);V(re,x);let P;const E=x.mipmaps,A=x.isVideoTexture!==!0,W=Oe.__version===void 0||ce===!0,Z=ae.dataReady,de=D(x,pe);if(x.isDepthTexture)Ne=S(x.format===Gr,x.type),W&&(A?t.texStorage2D(n.TEXTURE_2D,1,Ne,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Ne,pe.width,pe.height,0,be,Xe,null));else if(x.isDataTexture)if(E.length>0){A&&W&&t.texStorage2D(n.TEXTURE_2D,de,Ne,E[0].width,E[0].height);for(let j=0,$=E.length;j<$;j++)P=E[j],A?Z&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,P.width,P.height,be,Xe,P.data):t.texImage2D(n.TEXTURE_2D,j,Ne,P.width,P.height,0,be,Xe,P.data);x.generateMipmaps=!1}else A?(W&&t.texStorage2D(n.TEXTURE_2D,de,Ne,pe.width,pe.height),Z&&he(x,pe,be,Xe)):t.texImage2D(n.TEXTURE_2D,0,Ne,pe.width,pe.height,0,be,Xe,pe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){A&&W&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Ne,E[0].width,E[0].height,pe.depth);for(let j=0,$=E.length;j<$;j++)if(P=E[j],x.format!==Nn)if(be!==null)if(A){if(Z)if(x.layerUpdates.size>0){const le=Uu(P.width,P.height,x.format,x.type);for(const Se of x.layerUpdates){const Be=P.data.subarray(Se*le/P.data.BYTES_PER_ELEMENT,(Se+1)*le/P.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Se,P.width,P.height,1,be,Be)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,P.width,P.height,pe.depth,be,P.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Ne,P.width,P.height,pe.depth,0,P.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else A?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,P.width,P.height,pe.depth,be,Xe,P.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,Ne,P.width,P.height,pe.depth,0,be,Xe,P.data)}else{A&&W&&t.texStorage2D(n.TEXTURE_2D,de,Ne,E[0].width,E[0].height);for(let j=0,$=E.length;j<$;j++)P=E[j],x.format!==Nn?be!==null?A?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,P.width,P.height,be,P.data):t.compressedTexImage2D(n.TEXTURE_2D,j,Ne,P.width,P.height,0,P.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):A?Z&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,P.width,P.height,be,Xe,P.data):t.texImage2D(n.TEXTURE_2D,j,Ne,P.width,P.height,0,be,Xe,P.data)}else if(x.isDataArrayTexture)if(A){if(W&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Ne,pe.width,pe.height,pe.depth),Z)if(x.layerUpdates.size>0){const j=Uu(pe.width,pe.height,x.format,x.type);for(const $ of x.layerUpdates){const le=pe.data.subarray($*j/pe.data.BYTES_PER_ELEMENT,($+1)*j/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,pe.width,pe.height,1,be,Xe,le)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,be,Xe,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,pe.width,pe.height,pe.depth,0,be,Xe,pe.data);else if(x.isData3DTexture)A?(W&&t.texStorage3D(n.TEXTURE_3D,de,Ne,pe.width,pe.height,pe.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,be,Xe,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,pe.width,pe.height,pe.depth,0,be,Xe,pe.data);else if(x.isFramebufferTexture){if(W)if(A)t.texStorage2D(n.TEXTURE_2D,de,Ne,pe.width,pe.height);else{let j=pe.width,$=pe.height;for(let le=0;le<de;le++)t.texImage2D(n.TEXTURE_2D,le,Ne,j,$,0,be,Xe,null),j>>=1,$>>=1}}else if(E.length>0){if(A&&W){const j=lt(E[0]);t.texStorage2D(n.TEXTURE_2D,de,Ne,j.width,j.height)}for(let j=0,$=E.length;j<$;j++)P=E[j],A?Z&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,be,Xe,P):t.texImage2D(n.TEXTURE_2D,j,Ne,be,Xe,P);x.generateMipmaps=!1}else if(A){if(W){const j=lt(pe);t.texStorage2D(n.TEXTURE_2D,de,Ne,j.width,j.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Xe,pe)}else t.texImage2D(n.TEXTURE_2D,0,Ne,be,Xe,pe);m(x)&&d(re),Oe.__version=ae.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function K(R,x,Y){if(x.image.length!==6)return;const re=oe(R,x),ce=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Y);const ae=i.get(ce);if(ce.version!==ae.__version||re===!0){t.activeTexture(n.TEXTURE0+Y);const Oe=ht.getPrimaries(ht.workingColorSpace),_e=x.colorSpace===Hi?null:ht.getPrimaries(x.colorSpace),Ue=x.colorSpace===Hi||Oe===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const De=x.isCompressedTexture||x.image[0].isCompressedTexture,pe=x.image[0]&&x.image[0].isDataTexture,be=[];for(let $=0;$<6;$++)!De&&!pe?be[$]=M(x.image[$],!0,s.maxCubemapSize):be[$]=pe?x.image[$].image:x.image[$],be[$]=ot(x,be[$]);const Xe=be[0],Ne=r.convert(x.format,x.colorSpace),P=r.convert(x.type),E=T(x.internalFormat,Ne,P,x.colorSpace),A=x.isVideoTexture!==!0,W=ae.__version===void 0||re===!0,Z=ce.dataReady;let de=D(x,Xe);V(n.TEXTURE_CUBE_MAP,x);let j;if(De){A&&W&&t.texStorage2D(n.TEXTURE_CUBE_MAP,de,E,Xe.width,Xe.height);for(let $=0;$<6;$++){j=be[$].mipmaps;for(let le=0;le<j.length;le++){const Se=j[le];x.format!==Nn?Ne!==null?A?Z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,le,0,0,Se.width,Se.height,Ne,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,le,E,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,le,0,0,Se.width,Se.height,Ne,P,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,le,E,Se.width,Se.height,0,Ne,P,Se.data)}}}else{if(j=x.mipmaps,A&&W){j.length>0&&de++;const $=lt(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,de,E,$.width,$.height)}for(let $=0;$<6;$++)if(pe){A?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,be[$].width,be[$].height,Ne,P,be[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,E,be[$].width,be[$].height,0,Ne,P,be[$].data);for(let le=0;le<j.length;le++){const Be=j[le].image[$].image;A?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,le+1,0,0,Be.width,Be.height,Ne,P,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,le+1,E,Be.width,Be.height,0,Ne,P,Be.data)}}else{A?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ne,P,be[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,E,Ne,P,be[$]);for(let le=0;le<j.length;le++){const Se=j[le];A?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,le+1,0,0,Ne,P,Se.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,le+1,E,Ne,P,Se.image[$])}}}m(x)&&d(n.TEXTURE_CUBE_MAP),ae.__version=ce.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function fe(R,x,Y,re,ce,ae){const Oe=r.convert(Y.format,Y.colorSpace),_e=r.convert(Y.type),Ue=T(Y.internalFormat,Oe,_e,Y.colorSpace),De=i.get(x),pe=i.get(Y);if(pe.__renderTarget=x,!De.__hasExternalTextures){const be=Math.max(1,x.width>>ae),Xe=Math.max(1,x.height>>ae);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,ae,Ue,be,Xe,x.depth,0,Oe,_e,null):t.texImage2D(ce,ae,Ue,be,Xe,0,Oe,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),xe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ce,pe.__webglTexture,0,nt(x)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ce,pe.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(R,x,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,R),x.depthBuffer){const re=x.depthTexture,ce=re&&re.isDepthTexture?re.type:null,ae=S(x.stencilBuffer,ce),Oe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=nt(x);xe(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,ae,x.width,x.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,ae,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ae,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,R)}else{const re=x.textures;for(let ce=0;ce<re.length;ce++){const ae=re[ce],Oe=r.convert(ae.format,ae.colorSpace),_e=r.convert(ae.type),Ue=T(ae.internalFormat,Oe,_e,ae.colorSpace),De=nt(x);Y&&xe(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Ue,x.width,x.height):xe(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Ue,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(R,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=i.get(x.depthTexture);re.__renderTarget=x,(!re.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);const ce=re.__webglTexture,ae=nt(x);if(x.depthTexture.format===Hr)xe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(x.depthTexture.format===Gr)xe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ae(R){const x=i.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){const re=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),re){const ce=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,re.removeEventListener("dispose",ce)};re.addEventListener("dispose",ce),x.__depthDisposeCallback=ce}x.__boundDepthTexture=re}if(R.depthTexture&&!x.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const re=R.texture.mipmaps;re&&re.length>0?ye(x.__webglFramebuffer[0],R):ye(x.__webglFramebuffer,R)}else if(Y){x.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[re]),x.__webglDepthbuffer[re]===void 0)x.__webglDepthbuffer[re]=n.createRenderbuffer(),ge(x.__webglDepthbuffer[re],R,!1);else{const ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ae)}}else{const re=R.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ge(x.__webglDepthbuffer,R,!1);else{const ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(R,x,Y){const re=i.get(R);x!==void 0&&fe(re.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Ae(R)}function C(R){const x=R.texture,Y=i.get(R),re=i.get(x);R.addEventListener("dispose",O);const ce=R.textures,ae=R.isWebGLCubeRenderTarget===!0,Oe=ce.length>1;if(Oe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=x.version,a.memory.textures++),ae){Y.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(x.mipmaps&&x.mipmaps.length>0){Y.__webglFramebuffer[_e]=[];for(let Ue=0;Ue<x.mipmaps.length;Ue++)Y.__webglFramebuffer[_e][Ue]=n.createFramebuffer()}else Y.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){Y.__webglFramebuffer=[];for(let _e=0;_e<x.mipmaps.length;_e++)Y.__webglFramebuffer[_e]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let _e=0,Ue=ce.length;_e<Ue;_e++){const De=i.get(ce[_e]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&xe(R)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let _e=0;_e<ce.length;_e++){const Ue=ce[_e];Y.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[_e]);const De=r.convert(Ue.format,Ue.colorSpace),pe=r.convert(Ue.type),be=T(Ue.internalFormat,De,pe,Ue.colorSpace,R.isXRRenderTarget===!0),Xe=nt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,be,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Y.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),V(n.TEXTURE_CUBE_MAP,x);for(let _e=0;_e<6;_e++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ue=0;Ue<x.mipmaps.length;Ue++)fe(Y.__webglFramebuffer[_e][Ue],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue);else fe(Y.__webglFramebuffer[_e],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(x)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let _e=0,Ue=ce.length;_e<Ue;_e++){const De=ce[_e],pe=i.get(De);let be=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(be=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,pe.__webglTexture),V(be,De),fe(Y.__webglFramebuffer,R,De,n.COLOR_ATTACHMENT0+_e,be,0),m(De)&&d(be)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(_e=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,re.__webglTexture),V(_e,x),x.mipmaps&&x.mipmaps.length>0)for(let Ue=0;Ue<x.mipmaps.length;Ue++)fe(Y.__webglFramebuffer[Ue],R,x,n.COLOR_ATTACHMENT0,_e,Ue);else fe(Y.__webglFramebuffer,R,x,n.COLOR_ATTACHMENT0,_e,0);m(x)&&d(_e),t.unbindTexture()}R.depthBuffer&&Ae(R)}function $e(R){const x=R.textures;for(let Y=0,re=x.length;Y<re;Y++){const ce=x[Y];if(m(ce)){const ae=w(R),Oe=i.get(ce).__webglTexture;t.bindTexture(ae,Oe),d(ae),t.unbindTexture()}}}const Ce=[],Re=[];function Me(R){if(R.samples>0){if(xe(R)===!1){const x=R.textures,Y=R.width,re=R.height;let ce=n.COLOR_BUFFER_BIT;const ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(R),_e=x.length>1;if(_e)for(let De=0;De<x.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Ue=R.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let De=0;De<x.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[De]);const pe=i.get(x[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,Y,re,0,0,Y,re,ce,n.NEAREST),l===!0&&(Ce.length=0,Re.length=0,Ce.push(n.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ce.push(ae),Re.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let De=0;De<x.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[De]);const pe=i.get(x[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const x=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function nt(R){return Math.min(s.maxSamples,R.samples)}function xe(R){const x=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ze(R){const x=a.render.frame;u.get(R)!==x&&(u.set(R,x),R.update())}function ot(R,x){const Y=R.colorSpace,re=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==or&&Y!==Hi&&(ht.getTransfer(Y)===vt?(re!==Nn||ce!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),x}function lt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=J,this.setTexture2DArray=se,this.setTexture3D=ue,this.setTextureCube=ne,this.rebindTextures=We,this.setupRenderTarget=C,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=xe}function iv(n,e){function t(i,s=Hi){let r;const a=ht.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Rc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qd)return n.BYTE;if(i===Yd)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===Ac)return n.INT;if(i===ys)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===li)return n.HALF_FLOAT;if(i===Kd)return n.ALPHA;if(i===Zd)return n.RGB;if(i===Nn)return n.RGBA;if(i===Hr)return n.DEPTH_COMPONENT;if(i===Gr)return n.DEPTH_STENCIL;if(i===Jd)return n.RED;if(i===Pc)return n.RED_INTEGER;if(i===Qd)return n.RG;if(i===Lc)return n.RG_INTEGER;if(i===Dc)return n.RGBA_INTEGER;if(i===Ha||i===Ga||i===Wa||i===Xa)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Il||i===Ul||i===Nl||i===Fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ol||i===Bl||i===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ol||i===Bl)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===kl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===$l||i===jl||i===Kl||i===Zl||i===Jl||i===Ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ql)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$l)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ql)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ec||i===tc||i===nc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ec)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ic||i===sc||i===rc||i===ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`;class av{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new vf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new rn({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ov extends dr{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",m=new av,d={},w=t.getContextAttributes();let T=null,S=null;const D=[],L=[],O=new Le;let I=null;const y=new gn;y.viewport=new St;const g=new gn;g.viewport=new St;const B=[y,g],z=new Ap;let H=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=D[X];return K===void 0&&(K=new el,D[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=D[X];return K===void 0&&(K=new el,D[X]=K),K.getGripSpace()},this.getHand=function(X){let K=D[X];return K===void 0&&(K=new el,D[X]=K),K.getHandSpace()};function J(X){const K=L.indexOf(X.inputSource);if(K===-1)return;const fe=D[K];fe!==void 0&&(fe.update(X.inputSource,X.frame,c||a),fe.dispatchEvent({type:X.type,data:X.inputSource}))}function se(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",se),s.removeEventListener("inputsourceschange",ue);for(let X=0;X<D.length;X++){const K=L[X];K!==null&&(L[X]=null,D[X].disconnect(K))}H=null,te=null,m.reset();for(const X in d)delete d[X];e.setRenderTarget(T),p=null,h=null,f=null,s=null,S=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",se),s.addEventListener("inputsourceschange",ue),w.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(O),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ge=null,ye=null;w.depth&&(ye=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=w.stencil?Gr:Hr,ge=w.stencil?Vr:ys);const Ae={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ae),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Gn(h.textureWidth,h.textureHeight,{format:Nn,type:ui,depthTexture:new _f(h.textureWidth,h.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const fe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Gn(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(X){for(let K=0;K<X.removed.length;K++){const fe=X.removed[K],ge=L.indexOf(fe);ge>=0&&(L[ge]=null,D[ge].disconnect(fe))}for(let K=0;K<X.added.length;K++){const fe=X.added[K];let ge=L.indexOf(fe);if(ge===-1){for(let Ae=0;Ae<D.length;Ae++)if(Ae>=L.length){L.push(fe),ge=Ae;break}else if(L[Ae]===null){L[Ae]=fe,ge=Ae;break}if(ge===-1)break}const ye=D[ge];ye&&ye.connect(fe)}}const ne=new U,N=new U;function v(X,K,fe){ne.setFromMatrixPosition(K.matrixWorld),N.setFromMatrixPosition(fe.matrixWorld);const ge=ne.distanceTo(N),ye=K.projectionMatrix.elements,Ae=fe.projectionMatrix.elements,We=ye[14]/(ye[10]-1),C=ye[14]/(ye[10]+1),$e=(ye[9]+1)/ye[5],Ce=(ye[9]-1)/ye[5],Re=(ye[8]-1)/ye[0],Me=(Ae[8]+1)/Ae[0],nt=We*Re,xe=We*Me,ze=ge/(-Re+Me),ot=ze*-Re;if(K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ot),X.translateZ(ze),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ye[10]===-1)X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const lt=We+ze,R=C+ze,x=nt-ot,Y=xe+(ge-ot),re=$e*C/R*lt,ce=Ce*C/R*lt;X.projectionMatrix.makePerspective(x,Y,re,ce,lt,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function k(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let K=X.near,fe=X.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),z.near=g.near=y.near=K,z.far=g.far=y.far=fe,(H!==z.near||te!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,te=z.far),z.layers.mask=X.layers.mask|6,y.layers.mask=z.layers.mask&3,g.layers.mask=z.layers.mask&5;const ge=X.parent,ye=z.cameras;k(z,ge);for(let Ae=0;Ae<ye.length;Ae++)k(ye[Ae],ge);ye.length===2?v(z,y,g):z.projectionMatrix.copy(y.projectionMatrix),V(X,z,ge)};function V(X,K,fe){fe===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(fe.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Wr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(X){return d[X]};let oe=null;function ie(X,K){if(u=K.getViewerPose(c||a),_=K,u!==null){const fe=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ge=!1;fe.length!==z.cameras.length&&(z.cameras.length=0,ge=!0);for(let C=0;C<fe.length;C++){const $e=fe[C];let Ce=null;if(p!==null)Ce=p.getViewport($e);else{const Me=f.getViewSubImage(h,$e);Ce=Me.viewport,C===0&&(e.setRenderTargetTextures(S,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(S))}let Re=B[C];Re===void 0&&(Re=new gn,Re.layers.enable(C),Re.viewport=new St,B[C]=Re),Re.matrix.fromArray($e.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray($e.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),C===0&&(z.matrix.copy(Re.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ge===!0&&z.cameras.push(Re)}const ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();const C=f.getDepthInformation(fe[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(ye&&ye.includes("camera-access")&&M){e.state.unbindTexture(),f=i.getBinding();for(let C=0;C<fe.length;C++){const $e=fe[C].camera;if($e){let Ce=d[$e];Ce||(Ce=new vf,d[$e]=Ce);const Re=f.getCameraImage($e);Ce.sourceTexture=Re}}}}for(let fe=0;fe<D.length;fe++){const ge=L[fe],ye=D[fe];ge!==null&&ye!==void 0&&ye.update(ge,K,c||a)}oe&&oe(X,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),_=null}const he=new Ef;he.setAnimationLoop(ie),this.setAnimationLoop=function(X){oe=X},this.dispose=function(){}}}const ss=new di,lv=new wt;function cv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,lf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,T,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),M(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,w,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===_n&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===_n&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const w=e.get(d),T=w.envMap,S=w.envMapRotation;T&&(m.envMap.value=T,ss.copy(S),ss.x*=-1,ss.y*=-1,ss.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(ss)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===_n&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function M(m,d){const w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uv(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,T){const S=T.program;i.uniformBlockBinding(w,S)}function c(w,T){let S=s[w.id];S===void 0&&(_(w),S=u(w),s[w.id]=S,w.addEventListener("dispose",m));const D=T.program;i.updateUBOMapping(w,D);const L=e.render.frame;r[w.id]!==L&&(h(w),r[w.id]=L)}function u(w){const T=f();w.__bindingPointIndex=T;const S=n.createBuffer(),D=w.__size,L=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,D,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,S),S}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const T=s[w.id],S=w.uniforms,D=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let L=0,O=S.length;L<O;L++){const I=Array.isArray(S[L])?S[L]:[S[L]];for(let y=0,g=I.length;y<g;y++){const B=I[y];if(p(B,L,y,D)===!0){const z=B.__offset,H=Array.isArray(B.value)?B.value:[B.value];let te=0;for(let J=0;J<H.length;J++){const se=H[J],ue=M(se);typeof se=="number"||typeof se=="boolean"?(B.__data[0]=se,n.bufferSubData(n.UNIFORM_BUFFER,z+te,B.__data)):se.isMatrix3?(B.__data[0]=se.elements[0],B.__data[1]=se.elements[1],B.__data[2]=se.elements[2],B.__data[3]=0,B.__data[4]=se.elements[3],B.__data[5]=se.elements[4],B.__data[6]=se.elements[5],B.__data[7]=0,B.__data[8]=se.elements[6],B.__data[9]=se.elements[7],B.__data[10]=se.elements[8],B.__data[11]=0):(se.toArray(B.__data,te),te+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,T,S,D){const L=w.value,O=T+"_"+S;if(D[O]===void 0)return typeof L=="number"||typeof L=="boolean"?D[O]=L:D[O]=L.clone(),!0;{const I=D[O];if(typeof L=="number"||typeof L=="boolean"){if(I!==L)return D[O]=L,!0}else if(I.equals(L)===!1)return I.copy(L),!0}return!1}function _(w){const T=w.uniforms;let S=0;const D=16;for(let O=0,I=T.length;O<I;O++){const y=Array.isArray(T[O])?T[O]:[T[O]];for(let g=0,B=y.length;g<B;g++){const z=y[g],H=Array.isArray(z.value)?z.value:[z.value];for(let te=0,J=H.length;te<J;te++){const se=H[te],ue=M(se),ne=S%D,N=ne%ue.boundary,v=ne+N;S+=N,v!==0&&D-v<ue.storage&&(S+=D-v),z.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=ue.storage}}}const L=S%D;return L>0&&(S+=D-L),w.__size=S,w.__cache={},this}function M(w){const T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function m(w){const T=w.target;T.removeEventListener("dispose",m);const S=a.indexOf(T.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(const w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class fo{constructor(e={}){const{canvas:t=Xh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),M=new Int32Array(4);let m=null,d=null;const w=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let D=!1;this._outputColorSpace=Sn;let L=0,O=0,I=null,y=-1,g=null;const B=new St,z=new St;let H=null;const te=new Fe(0);let J=0,se=t.width,ue=t.height,ne=1,N=null,v=null;const k=new St(0,0,se,ue),V=new St(0,0,se,ue);let oe=!1;const ie=new Oc;let he=!1,X=!1;const K=new wt,fe=new U,ge=new St,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ae=!1;function We(){return I===null?ne:1}let C=i;function $e(b,G){return t.getContext(b,G)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wc}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",j,!1),C===null){const G="webgl2";if(C=$e(G,b),C===null)throw $e(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ce,Re,Me,nt,xe,ze,ot,lt,R,x,Y,re,ce,ae,Oe,_e,Ue,De,pe,be,Xe,Ne,P,E;function A(){Ce=new yg(C),Ce.init(),Ne=new iv(C,Ce),Re=new pg(C,Ce,e,Ne),Me=new tv(C,Ce),Re.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),nt=new bg(C),xe=new H_,ze=new nv(C,Ce,Me,xe,Re,Ne,nt),ot=new gg(S),lt=new Mg(S),R=new Pp(C),P=new fg(C,R),x=new Sg(C,R,nt,P),Y=new wg(C,x,R,nt),pe=new Tg(C,Re,ze),_e=new mg(xe),re=new V_(S,ot,lt,Ce,Re,P,_e),ce=new cv(S,xe),ae=new W_,Oe=new K_(Ce),De=new dg(S,ot,lt,Me,Y,p,l),Ue=new Q_(S,Y,Re),E=new uv(C,nt,Re,Me),be=new hg(C,Ce,nt),Xe=new Eg(C,Ce,nt),nt.programs=re.programs,S.capabilities=Re,S.extensions=Ce,S.properties=xe,S.renderLists=ae,S.shadowMap=Ue,S.state=Me,S.info=nt}A();const W=new ov(S,C);this.xr=W,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=Ce.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ce.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(b){b!==void 0&&(ne=b,this.setSize(se,ue,!1))},this.getSize=function(b){return b.set(se,ue)},this.setSize=function(b,G,Q=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}se=b,ue=G,t.width=Math.floor(b*ne),t.height=Math.floor(G*ne),Q===!0&&(t.style.width=b+"px",t.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(se*ne,ue*ne).floor()},this.setDrawingBufferSize=function(b,G,Q){se=b,ue=G,ne=Q,t.width=Math.floor(b*Q),t.height=Math.floor(G*Q),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(B)},this.getViewport=function(b){return b.copy(k)},this.setViewport=function(b,G,Q,ee){b.isVector4?k.set(b.x,b.y,b.z,b.w):k.set(b,G,Q,ee),Me.viewport(B.copy(k).multiplyScalar(ne).round())},this.getScissor=function(b){return b.copy(V)},this.setScissor=function(b,G,Q,ee){b.isVector4?V.set(b.x,b.y,b.z,b.w):V.set(b,G,Q,ee),Me.scissor(z.copy(V).multiplyScalar(ne).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(b){Me.setScissorTest(oe=b)},this.setOpaqueSort=function(b){N=b},this.setTransparentSort=function(b){v=b},this.getClearColor=function(b){return b.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,Q=!0){let ee=0;if(b){let q=!1;if(I!==null){const me=I.texture.format;q=me===Dc||me===Lc||me===Pc}if(q){const me=I.texture.type,we=me===ui||me===ys||me===kr||me===Vr||me===Rc||me===Cc,Ie=De.getClearColor(),Pe=De.getClearAlpha(),Ye=Ie.r,Ke=Ie.g,Ge=Ie.b;we?(_[0]=Ye,_[1]=Ke,_[2]=Ge,_[3]=Pe,C.clearBufferuiv(C.COLOR,0,_)):(M[0]=Ye,M[1]=Ke,M[2]=Ge,M[3]=Pe,C.clearBufferiv(C.COLOR,0,M))}else ee|=C.COLOR_BUFFER_BIT}G&&(ee|=C.DEPTH_BUFFER_BIT),Q&&(ee|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",j,!1),De.dispose(),ae.dispose(),Oe.dispose(),xe.dispose(),ot.dispose(),lt.dispose(),Y.dispose(),P.dispose(),E.dispose(),re.dispose(),W.dispose(),W.removeEventListener("sessionstart",He),W.removeEventListener("sessionend",Qe),Et.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const b=nt.autoReset,G=Ue.enabled,Q=Ue.autoUpdate,ee=Ue.needsUpdate,q=Ue.type;A(),nt.autoReset=b,Ue.enabled=G,Ue.autoUpdate=Q,Ue.needsUpdate=ee,Ue.type=q}function j(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $(b){const G=b.target;G.removeEventListener("dispose",$),le(G)}function le(b){Se(b),xe.remove(b)}function Se(b){const G=xe.get(b).programs;G!==void 0&&(G.forEach(function(Q){re.releaseProgram(Q)}),b.isShaderMaterial&&re.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,Q,ee,q,me){G===null&&(G=ye);const we=q.isMesh&&q.matrixWorld.determinant()<0,Ie=Rt(b,G,Q,ee,q);Me.setMaterial(ee,we);let Pe=Q.index,Ye=1;if(ee.wireframe===!0){if(Pe=x.getWireframeAttribute(Q),Pe===void 0)return;Ye=2}const Ke=Q.drawRange,Ge=Q.attributes.position;let ut=Ke.start*Ye,yt=(Ke.start+Ke.count)*Ye;me!==null&&(ut=Math.max(ut,me.start*Ye),yt=Math.min(yt,(me.start+me.count)*Ye)),Pe!==null?(ut=Math.max(ut,0),yt=Math.min(yt,Pe.count)):Ge!=null&&(ut=Math.max(ut,0),yt=Math.min(yt,Ge.count));const Bt=yt-ut;if(Bt<0||Bt===1/0)return;P.setup(q,ee,Ie,Q,Pe);let At,bt=be;if(Pe!==null&&(At=R.get(Pe),bt=Xe,bt.setIndex(At)),q.isMesh)ee.wireframe===!0?(Me.setLineWidth(ee.wireframeLinewidth*We()),bt.setMode(C.LINES)):bt.setMode(C.TRIANGLES);else if(q.isLine){let qe=ee.linewidth;qe===void 0&&(qe=1),Me.setLineWidth(qe*We()),q.isLineSegments?bt.setMode(C.LINES):q.isLineLoop?bt.setMode(C.LINE_LOOP):bt.setMode(C.LINE_STRIP)}else q.isPoints?bt.setMode(C.POINTS):q.isSprite&&bt.setMode(C.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))bt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const qe=q._multiDrawStarts,Dt=q._multiDrawCounts,mt=q._multiDrawCount,Rn=Pe?R.get(Pe).bytesPerElement:1,Rs=xe.get(ee).currentProgram.getUniforms();for(let Cn=0;Cn<mt;Cn++)Rs.setValue(C,"_gl_DrawID",Cn),bt.render(qe[Cn]/Rn,Dt[Cn])}else if(q.isInstancedMesh)bt.renderInstances(ut,Bt,q.count);else if(Q.isInstancedBufferGeometry){const qe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Dt=Math.min(Q.instanceCount,qe);bt.renderInstances(ut,Bt,Dt)}else bt.render(ut,Bt)};function Be(b,G,Q){b.transparent===!0&&b.side===ln&&b.forceSinglePass===!1?(b.side=_n,b.needsUpdate=!0,Tt(b,G,Q),b.side=$i,b.needsUpdate=!0,Tt(b,G,Q),b.side=ln):Tt(b,G,Q)}this.compile=function(b,G,Q=null){Q===null&&(Q=b),d=Oe.get(Q),d.init(G),T.push(d),Q.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),b!==Q&&b.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();const ee=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const me=q.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){const Ie=me[we];Be(Ie,Q,q),ee.add(Ie)}else Be(me,Q,q),ee.add(me)}),d=T.pop(),ee},this.compileAsync=function(b,G,Q=null){const ee=this.compile(b,G,Q);return new Promise(q=>{function me(){if(ee.forEach(function(we){xe.get(we).currentProgram.isReady()&&ee.delete(we)}),ee.size===0){q(b);return}setTimeout(me,10)}Ce.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Te=null;function Ve(b){Te&&Te(b)}function He(){Et.stop()}function Qe(){Et.start()}const Et=new Ef;Et.setAnimationLoop(Ve),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(b){Te=b,W.setAnimationLoop(b),b===null?Et.stop():Et.start()},W.addEventListener("sessionstart",He),W.addEventListener("sessionend",Qe),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(G),G=W.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,G,I),d=Oe.get(b,T.length),d.init(G),T.push(d),K.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ie.setFromProjectionMatrix(K,oi,G.reversedDepth),X=this.localClippingEnabled,he=_e.init(this.clippingPlanes,X),m=ae.get(b,w.length),m.init(),w.push(m),W.enabled===!0&&W.isPresenting===!0){const me=S.xr.getDepthSensingMesh();me!==null&&Ft(me,G,-1/0,S.sortObjects)}Ft(b,G,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(N,v),Ae=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Ae&&De.addToRenderList(m,b),this.info.render.frame++,he===!0&&_e.beginShadows();const Q=d.state.shadowsArray;Ue.render(Q,b,G),he===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=m.opaque,q=m.transmissive;if(d.setupLights(),G.isArrayCamera){const me=G.cameras;if(q.length>0)for(let we=0,Ie=me.length;we<Ie;we++){const Pe=me[we];et(ee,q,b,Pe)}Ae&&De.render(b);for(let we=0,Ie=me.length;we<Ie;we++){const Pe=me[we];an(m,b,Pe,Pe.viewport)}}else q.length>0&&et(ee,q,b,G),Ae&&De.render(b),an(m,b,G);I!==null&&O===0&&(ze.updateMultisampleRenderTarget(I),ze.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(S,b,G),P.resetDefaultState(),y=-1,g=null,T.pop(),T.length>0?(d=T[T.length-1],he===!0&&_e.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ft(b,G,Q,ee){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ie.intersectsSprite(b)){ee&&ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(K);const we=Y.update(b),Ie=b.material;Ie.visible&&m.push(b,we,Ie,Q,ge.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ie.intersectsObject(b))){const we=Y.update(b),Ie=b.material;if(ee&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ge.copy(b.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ge.copy(we.boundingSphere.center)),ge.applyMatrix4(b.matrixWorld).applyMatrix4(K)),Array.isArray(Ie)){const Pe=we.groups;for(let Ye=0,Ke=Pe.length;Ye<Ke;Ye++){const Ge=Pe[Ye],ut=Ie[Ge.materialIndex];ut&&ut.visible&&m.push(b,we,ut,Q,ge.z,Ge)}}else Ie.visible&&m.push(b,we,Ie,Q,ge.z,null)}}const me=b.children;for(let we=0,Ie=me.length;we<Ie;we++)Ft(me[we],G,Q,ee)}function an(b,G,Q,ee){const q=b.opaque,me=b.transmissive,we=b.transparent;d.setupLightsView(Q),he===!0&&_e.setGlobalState(S.clippingPlanes,Q),ee&&Me.viewport(B.copy(ee)),q.length>0&&at(q,G,Q),me.length>0&&at(me,G,Q),we.length>0&&at(we,G,Q),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function et(b,G,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ee.id]===void 0&&(d.state.transmissionRenderTarget[ee.id]=new Gn(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?li:ui,minFilter:ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const me=d.state.transmissionRenderTarget[ee.id],we=ee.viewport||B;me.setSize(we.z*S.transmissionResolutionScale,we.w*S.transmissionResolutionScale);const Ie=S.getRenderTarget(),Pe=S.getActiveCubeFace(),Ye=S.getActiveMipmapLevel();S.setRenderTarget(me),S.getClearColor(te),J=S.getClearAlpha(),J<1&&S.setClearColor(16777215,.5),S.clear(),Ae&&De.render(Q);const Ke=S.toneMapping;S.toneMapping=Xi;const Ge=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),d.setupLightsView(ee),he===!0&&_e.setGlobalState(S.clippingPlanes,ee),at(b,Q,ee),ze.updateMultisampleRenderTarget(me),ze.updateRenderTargetMipmap(me),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let yt=0,Bt=G.length;yt<Bt;yt++){const At=G[yt],bt=At.object,qe=At.geometry,Dt=At.material,mt=At.group;if(Dt.side===ln&&bt.layers.test(ee.layers)){const Rn=Dt.side;Dt.side=_n,Dt.needsUpdate=!0,Lt(bt,Q,ee,qe,Dt,mt),Dt.side=Rn,Dt.needsUpdate=!0,ut=!0}}ut===!0&&(ze.updateMultisampleRenderTarget(me),ze.updateRenderTargetMipmap(me))}S.setRenderTarget(Ie,Pe,Ye),S.setClearColor(te,J),Ge!==void 0&&(ee.viewport=Ge),S.toneMapping=Ke}function at(b,G,Q){const ee=G.isScene===!0?G.overrideMaterial:null;for(let q=0,me=b.length;q<me;q++){const we=b[q],Ie=we.object,Pe=we.geometry,Ye=we.group;let Ke=we.material;Ke.allowOverride===!0&&ee!==null&&(Ke=ee),Ie.layers.test(Q.layers)&&Lt(Ie,G,Q,Pe,Ke,Ye)}}function Lt(b,G,Q,ee,q,me){b.onBeforeRender(S,G,Q,ee,q,me),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(S,G,Q,ee,b,me),q.transparent===!0&&q.side===ln&&q.forceSinglePass===!1?(q.side=_n,q.needsUpdate=!0,S.renderBufferDirect(Q,G,ee,q,b,me),q.side=$i,q.needsUpdate=!0,S.renderBufferDirect(Q,G,ee,q,b,me),q.side=ln):S.renderBufferDirect(Q,G,ee,q,b,me),b.onAfterRender(S,G,Q,ee,q,me)}function Tt(b,G,Q){G.isScene!==!0&&(G=ye);const ee=xe.get(b),q=d.state.lights,me=d.state.shadowsArray,we=q.state.version,Ie=re.getParameters(b,q.state,me,G,Q),Pe=re.getProgramCacheKey(Ie);let Ye=ee.programs;ee.environment=b.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(b.isMeshStandardMaterial?lt:ot).get(b.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Ye===void 0&&(b.addEventListener("dispose",$),Ye=new Map,ee.programs=Ye);let Ke=Ye.get(Pe);if(Ke!==void 0){if(ee.currentProgram===Ke&&ee.lightsStateVersion===we)return Ot(b,Ie),Ke}else Ie.uniforms=re.getUniforms(b),b.onBeforeCompile(Ie,S),Ke=re.acquireProgram(Ie,Pe),Ye.set(Pe,Ke),ee.uniforms=Ie.uniforms;const Ge=ee.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ge.clippingPlanes=_e.uniform),Ot(b,Ie),ee.needsLights=Po(b),ee.lightsStateVersion=we,ee.needsLights&&(Ge.ambientLightColor.value=q.state.ambient,Ge.lightProbe.value=q.state.probe,Ge.directionalLights.value=q.state.directional,Ge.directionalLightShadows.value=q.state.directionalShadow,Ge.spotLights.value=q.state.spot,Ge.spotLightShadows.value=q.state.spotShadow,Ge.rectAreaLights.value=q.state.rectArea,Ge.ltc_1.value=q.state.rectAreaLTC1,Ge.ltc_2.value=q.state.rectAreaLTC2,Ge.pointLights.value=q.state.point,Ge.pointLightShadows.value=q.state.pointShadow,Ge.hemisphereLights.value=q.state.hemi,Ge.directionalShadowMap.value=q.state.directionalShadowMap,Ge.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ge.spotShadowMap.value=q.state.spotShadowMap,Ge.spotLightMatrix.value=q.state.spotLightMatrix,Ge.spotLightMap.value=q.state.spotLightMap,Ge.pointShadowMap.value=q.state.pointShadowMap,Ge.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=Ke,ee.uniformsList=null,Ke}function pt(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=qa.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Ot(b,G){const Q=xe.get(b);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function Rt(b,G,Q,ee,q){G.isScene!==!0&&(G=ye),ze.resetTextureUnits();const me=G.fog,we=ee.isMeshStandardMaterial?G.environment:null,Ie=I===null?S.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:or,Pe=(ee.isMeshStandardMaterial?lt:ot).get(ee.envMap||we),Ye=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ke=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ge=!!Q.morphAttributes.position,ut=!!Q.morphAttributes.normal,yt=!!Q.morphAttributes.color;let Bt=Xi;ee.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Bt=S.toneMapping);const At=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,bt=At!==void 0?At.length:0,qe=xe.get(ee),Dt=d.state.lights;if(he===!0&&(X===!0||b!==g)){const xn=b===g&&ee.id===y;_e.setState(ee,b,xn)}let mt=!1;ee.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Dt.state.version||qe.outputColorSpace!==Ie||q.isBatchedMesh&&qe.batching===!1||!q.isBatchedMesh&&qe.batching===!0||q.isBatchedMesh&&qe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&qe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&qe.instancing===!1||!q.isInstancedMesh&&qe.instancing===!0||q.isSkinnedMesh&&qe.skinning===!1||!q.isSkinnedMesh&&qe.skinning===!0||q.isInstancedMesh&&qe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&qe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&qe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&qe.instancingMorph===!1&&q.morphTexture!==null||qe.envMap!==Pe||ee.fog===!0&&qe.fog!==me||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==_e.numPlanes||qe.numIntersection!==_e.numIntersection)||qe.vertexAlphas!==Ye||qe.vertexTangents!==Ke||qe.morphTargets!==Ge||qe.morphNormals!==ut||qe.morphColors!==yt||qe.toneMapping!==Bt||qe.morphTargetsCount!==bt)&&(mt=!0):(mt=!0,qe.__version=ee.version);let Rn=qe.currentProgram;mt===!0&&(Rn=Tt(ee,G,q));let Rs=!1,Cn=!1,vr=!1;const It=Rn.getUniforms(),Fn=qe.uniforms;if(Me.useProgram(Rn.program)&&(Rs=!0,Cn=!0,vr=!0),ee.id!==y&&(y=ee.id,Cn=!0),Rs||g!==b){Me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),It.setValue(C,"projectionMatrix",b.projectionMatrix),It.setValue(C,"viewMatrix",b.matrixWorldInverse);const Tn=It.map.cameraPosition;Tn!==void 0&&Tn.setValue(C,fe.setFromMatrixPosition(b.matrixWorld)),Re.logarithmicDepthBuffer&&It.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&It.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),g!==b&&(g=b,Cn=!0,vr=!0)}if(q.isSkinnedMesh){It.setOptional(C,q,"bindMatrix"),It.setOptional(C,q,"bindMatrixInverse");const xn=q.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),It.setValue(C,"boneTexture",xn.boneTexture,ze))}q.isBatchedMesh&&(It.setOptional(C,q,"batchingTexture"),It.setValue(C,"batchingTexture",q._matricesTexture,ze),It.setOptional(C,q,"batchingIdTexture"),It.setValue(C,"batchingIdTexture",q._indirectTexture,ze),It.setOptional(C,q,"batchingColorTexture"),q._colorsTexture!==null&&It.setValue(C,"batchingColorTexture",q._colorsTexture,ze));const On=Q.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&pe.update(q,Q,Rn),(Cn||qe.receiveShadow!==q.receiveShadow)&&(qe.receiveShadow=q.receiveShadow,It.setValue(C,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Fn.envMap.value=Pe,Fn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(Fn.envMapIntensity.value=G.environmentIntensity),Cn&&(It.setValue(C,"toneMappingExposure",S.toneMappingExposure),qe.needsLights&&Ii(Fn,vr),me&&ee.fog===!0&&ce.refreshFogUniforms(Fn,me),ce.refreshMaterialUniforms(Fn,ee,ne,ue,d.state.transmissionRenderTarget[b.id]),qa.upload(C,pt(qe),Fn,ze)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(qa.upload(C,pt(qe),Fn,ze),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&It.setValue(C,"center",q.center),It.setValue(C,"modelViewMatrix",q.modelViewMatrix),It.setValue(C,"normalMatrix",q.normalMatrix),It.setValue(C,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const xn=ee.uniformsGroups;for(let Tn=0,Lo=xn.length;Tn<Lo;Tn++){const Ji=xn[Tn];E.update(Ji,Rn),E.bind(Ji,Rn)}}return Rn}function Ii(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function Po(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,G,Q){const ee=xe.get(b);ee.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),xe.get(b.texture).__webglTexture=G,xe.get(b.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){const Q=xe.get(b);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0};const la=C.createFramebuffer();this.setRenderTarget=function(b,G=0,Q=0){I=b,L=G,O=Q;let ee=!0,q=null,me=!1,we=!1;if(b){const Pe=xe.get(b);if(Pe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(C.FRAMEBUFFER,null),ee=!1;else if(Pe.__webglFramebuffer===void 0)ze.setupRenderTarget(b);else if(Pe.__hasExternalTextures)ze.rebindTextures(b,xe.get(b.texture).__webglTexture,xe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ge=b.depthTexture;if(Pe.__boundDepthTexture!==Ge){if(Ge!==null&&xe.has(Ge)&&(b.width!==Ge.image.width||b.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(b)}}const Ye=b.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(we=!0);const Ke=xe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ke[G])?q=Ke[G][Q]:q=Ke[G],me=!0):b.samples>0&&ze.useMultisampledRTT(b)===!1?q=xe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ke)?q=Ke[Q]:q=Ke,B.copy(b.viewport),z.copy(b.scissor),H=b.scissorTest}else B.copy(k).multiplyScalar(ne).floor(),z.copy(V).multiplyScalar(ne).floor(),H=oe;if(Q!==0&&(q=la),Me.bindFramebuffer(C.FRAMEBUFFER,q)&&ee&&Me.drawBuffers(b,q),Me.viewport(B),Me.scissor(z),Me.setScissorTest(H),me){const Pe=xe.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pe.__webglTexture,Q)}else if(we){const Pe=G;for(let Ye=0;Ye<b.textures.length;Ye++){const Ke=xe.get(b.textures[Ye]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ye,Ke.__webglTexture,Q,Pe)}}else if(b!==null&&Q!==0){const Pe=xe.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pe.__webglTexture,Q)}y=-1},this.readRenderTargetPixels=function(b,G,Q,ee,q,me,we,Ie=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe){Me.bindFramebuffer(C.FRAMEBUFFER,Pe);try{const Ye=b.textures[Ie],Ke=Ye.format,Ge=Ye.type;if(!Re.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-ee&&Q>=0&&Q<=b.height-q&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ie),C.readPixels(G,Q,ee,q,Ne.convert(Ke),Ne.convert(Ge),me))}finally{const Ye=I!==null?xe.get(I).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(b,G,Q,ee,q,me,we,Ie=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe)if(G>=0&&G<=b.width-ee&&Q>=0&&Q<=b.height-q){Me.bindFramebuffer(C.FRAMEBUFFER,Pe);const Ye=b.textures[Ie],Ke=Ye.format,Ge=Ye.type;if(!Re.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ut),C.bufferData(C.PIXEL_PACK_BUFFER,me.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ie),C.readPixels(G,Q,ee,q,Ne.convert(Ke),Ne.convert(Ge),0);const yt=I!==null?xe.get(I).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,yt);const Bt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await qh(C,Bt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ut),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,me),C.deleteBuffer(ut),C.deleteSync(Bt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,Q=0){const ee=Math.pow(2,-Q),q=Math.floor(b.image.width*ee),me=Math.floor(b.image.height*ee),we=G!==null?G.x:0,Ie=G!==null?G.y:0;ze.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,Q,0,0,we,Ie,q,me),Me.unbindTexture()};const ca=C.createFramebuffer(),jf=C.createFramebuffer();this.copyTextureToTexture=function(b,G,Q=null,ee=null,q=0,me=null){me===null&&(q!==0?(Xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=q,q=0):me=0);let we,Ie,Pe,Ye,Ke,Ge,ut,yt,Bt;const At=b.isCompressedTexture?b.mipmaps[me]:b.image;if(Q!==null)we=Q.max.x-Q.min.x,Ie=Q.max.y-Q.min.y,Pe=Q.isBox3?Q.max.z-Q.min.z:1,Ye=Q.min.x,Ke=Q.min.y,Ge=Q.isBox3?Q.min.z:0;else{const On=Math.pow(2,-q);we=Math.floor(At.width*On),Ie=Math.floor(At.height*On),b.isDataArrayTexture?Pe=At.depth:b.isData3DTexture?Pe=Math.floor(At.depth*On):Pe=1,Ye=0,Ke=0,Ge=0}ee!==null?(ut=ee.x,yt=ee.y,Bt=ee.z):(ut=0,yt=0,Bt=0);const bt=Ne.convert(G.format),qe=Ne.convert(G.type);let Dt;G.isData3DTexture?(ze.setTexture3D(G,0),Dt=C.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ze.setTexture2DArray(G,0),Dt=C.TEXTURE_2D_ARRAY):(ze.setTexture2D(G,0),Dt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,G.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,G.unpackAlignment);const mt=C.getParameter(C.UNPACK_ROW_LENGTH),Rn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Rs=C.getParameter(C.UNPACK_SKIP_PIXELS),Cn=C.getParameter(C.UNPACK_SKIP_ROWS),vr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,At.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,At.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ye),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ke),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ge);const It=b.isDataArrayTexture||b.isData3DTexture,Fn=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){const On=xe.get(b),xn=xe.get(G),Tn=xe.get(On.__renderTarget),Lo=xe.get(xn.__renderTarget);Me.bindFramebuffer(C.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Lo.__webglFramebuffer);for(let Ji=0;Ji<Pe;Ji++)It&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(b).__webglTexture,q,Ge+Ji),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(G).__webglTexture,me,Bt+Ji)),C.blitFramebuffer(Ye,Ke,we,Ie,ut,yt,we,Ie,C.DEPTH_BUFFER_BIT,C.NEAREST);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||xe.has(b)){const On=xe.get(b),xn=xe.get(G);Me.bindFramebuffer(C.READ_FRAMEBUFFER,ca),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,jf);for(let Tn=0;Tn<Pe;Tn++)It?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,On.__webglTexture,q,Ge+Tn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,On.__webglTexture,q),Fn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xn.__webglTexture,me,Bt+Tn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xn.__webglTexture,me),q!==0?C.blitFramebuffer(Ye,Ke,we,Ie,ut,yt,we,Ie,C.COLOR_BUFFER_BIT,C.NEAREST):Fn?C.copyTexSubImage3D(Dt,me,ut,yt,Bt+Tn,Ye,Ke,we,Ie):C.copyTexSubImage2D(Dt,me,ut,yt,Ye,Ke,we,Ie);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Fn?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Dt,me,ut,yt,Bt,we,Ie,Pe,bt,qe,At.data):G.isCompressedArrayTexture?C.compressedTexSubImage3D(Dt,me,ut,yt,Bt,we,Ie,Pe,bt,At.data):C.texSubImage3D(Dt,me,ut,yt,Bt,we,Ie,Pe,bt,qe,At):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,me,ut,yt,we,Ie,bt,qe,At.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,me,ut,yt,At.width,At.height,bt,At.data):C.texSubImage2D(C.TEXTURE_2D,me,ut,yt,we,Ie,bt,qe,At);C.pixelStorei(C.UNPACK_ROW_LENGTH,mt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Rn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Rs),C.pixelStorei(C.UNPACK_SKIP_ROWS,Cn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,vr),me===0&&G.generateMipmaps&&C.generateMipmap(Dt),Me.unbindTexture()},this.initRenderTarget=function(b){xe.get(b).__webglFramebuffer===void 0&&ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ze.setTextureCube(b,0):b.isData3DTexture?ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ze.setTexture2DArray(b,0):ze.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){L=0,O=0,I=null,Me.reset(),P.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const dv=[{id:"arc-rifle",name:"Arc Rifle",category:"FUZIL",slot:"primary",class:"rifle",description:"Fuzil versátil de precisão",cost:2900,damage:34,regionDamage:{head:102,body:34,legs:27},interval:.12,magazine:25,reserve:75,reloadSeconds:2.3,range:40,recoil:.7,penetration:2,mobility:.93,killReward:150,color:"#c98556",style:"rifle",fireMode:"automatic"},{id:"pulse-rifle",name:"Pulse Rifle",category:"FUZIL",slot:"primary",class:"rifle",description:"Rifle de rajada estável",cost:2650,damage:31,regionDamage:{head:93,body:31,legs:25},interval:.16,magazine:30,reserve:90,reloadSeconds:2.2,range:36,recoil:.48,penetration:2,mobility:.95,killReward:150,color:"#65b7a2",style:"rifle",fireMode:"burst"},{id:"vector-smg",name:"Vector SMG",category:"SMG",slot:"primary",class:"smg",description:"Alta cadência para curta distância",cost:1600,damage:20,regionDamage:{head:60,body:20,legs:16},interval:.075,magazine:30,reserve:90,reloadSeconds:1.9,range:20,recoil:.82,penetration:1,mobility:1.08,killReward:200,color:"#65b7a2",style:"compact",fireMode:"automatic"},{id:"striker-smg",name:"Striker SMG",category:"SMG",slot:"primary",class:"smg",description:"SMG compacta de controle fácil",cost:1250,damage:18,regionDamage:{head:54,body:18,legs:14},interval:.09,magazine:36,reserve:108,reloadSeconds:1.8,range:18,recoil:.62,penetration:1,mobility:1.1,killReward:200,color:"#77aa92",style:"compact",fireMode:"automatic"},{id:"breach-shotgun",name:"Breach Shotgun",category:"ESCOPETA",slot:"primary",class:"shotgun",description:"Potência concentrada em curta distância",cost:1850,damage:72,regionDamage:{head:108,body:72,legs:58},interval:.82,magazine:6,reserve:24,reloadSeconds:2.8,range:12,recoil:.94,penetration:0,mobility:.91,killReward:200,color:"#c17850",style:"rifle",fireMode:"pump"},{id:"longshot-sniper",name:"Longshot",category:"SNIPER",slot:"primary",class:"sniper",description:"Rifle de precisão de alto impacto",cost:4400,damage:95,regionDamage:{head:285,body:95,legs:76},interval:1.1,magazine:5,reserve:15,reloadSeconds:3.2,range:55,recoil:.35,penetration:3,mobility:.78,killReward:100,color:"#d7b95c",style:"sniper",fireMode:"semi"},{id:"scout-sniper",name:"Scout",category:"SNIPER",slot:"primary",class:"sniper",description:"Precisão leve com recarga rápida",cost:2850,damage:68,regionDamage:{head:204,body:68,legs:54},interval:.72,magazine:8,reserve:24,reloadSeconds:2.5,range:48,recoil:.48,penetration:2,mobility:.9,killReward:100,color:"#91a3ab",style:"sniper",fireMode:"semi"},{id:"mortar-lmg",name:"Mortar LMG",category:"PESADA",slot:"primary",class:"heavy",description:"Arma pesada de supressão",cost:3900,damage:29,regionDamage:{head:87,body:29,legs:23},interval:.105,magazine:60,reserve:120,reloadSeconds:4.1,range:32,recoil:1,penetration:2,mobility:.72,killReward:100,color:"#8d9275",style:"rifle",fireMode:"automatic"},{id:"ion-carbine",name:"Ion Carbine",category:"FUZIL",slot:"primary",class:"rifle",description:"Carabina leve de tiro controlado",cost:2350,damage:29,regionDamage:{head:87,body:29,legs:23},interval:.13,magazine:28,reserve:84,reloadSeconds:2.1,range:34,recoil:.54,penetration:1,mobility:1.02,killReward:150,color:"#63a7b4",style:"compact",fireMode:"automatic"},{id:"impact-rifle",name:"Impact Rifle",category:"FUZIL",slot:"primary",class:"rifle",description:"Fuzil pesado de disparo único",cost:3200,damage:42,regionDamage:{head:126,body:42,legs:34},interval:.2,magazine:20,reserve:60,reloadSeconds:2.6,range:44,recoil:.76,penetration:3,mobility:.86,killReward:150,color:"#b8845e",style:"rifle",fireMode:"semi"},{id:"handcannon-pistol",name:"Handcannon",category:"PISTOLA",slot:"secondary",class:"pistol",description:"Revólver pesado e preciso",cost:700,damage:52,regionDamage:{head:156,body:52,legs:42},interval:.42,magazine:6,reserve:24,reloadSeconds:1.7,range:30,recoil:.82,penetration:1,mobility:1.12,killReward:300,color:"#d0ae64",style:"compact",fireMode:"semi"},{id:"sidearm-pistol",name:"Sidearm",category:"PISTOLA",slot:"secondary",class:"pistol",description:"Pistola de serviço gratuita",cost:0,damage:26,regionDamage:{head:78,body:26,legs:21},interval:.24,magazine:12,reserve:36,reloadSeconds:1.4,range:24,recoil:.42,penetration:1,mobility:1.15,killReward:300,color:"#8ca4a1",style:"compact",fireMode:"semi"},{id:"switch-pistol",name:"Switch",category:"PISTOLA",slot:"secondary",class:"pistol",description:"Pistola automática de baixa potência",cost:500,damage:18,regionDamage:{head:54,body:18,legs:14},interval:.1,magazine:20,reserve:60,reloadSeconds:1.6,range:19,recoil:.68,penetration:0,mobility:1.14,killReward:300,color:"#9ca8a0",style:"compact",fireMode:"automatic"},{id:"iron-revolver",name:"Iron Revolver",category:"PISTOLA",slot:"secondary",class:"pistol",description:"Revólver de impacto",cost:850,damage:58,regionDamage:{head:174,body:58,legs:46},interval:.52,magazine:6,reserve:24,reloadSeconds:1.9,range:31,recoil:.92,penetration:1,mobility:1.08,killReward:300,color:"#b38b66",style:"compact",fireMode:"semi"},{id:"field-knife",name:"Field Knife",category:"FACA",slot:"melee",class:"knife",description:"Lâmina de combate para curta distância",cost:0,damage:45,regionDamage:{head:90,body:45,legs:36},interval:.48,magazine:0,reserve:0,reloadSeconds:0,range:2.1,recoil:0,penetration:0,mobility:1.18,killReward:600,color:"#c0d0cc",style:"compact",fireMode:"melee"}],Rf={items:dv},fv=[{id:"competitive",name:"Competitivo",tag:"RANQUEADA",description:"Partidas táticas com progressão de elo e matchmaking por habilidade.",players:"5v5 · bots",duration:"35–50 min",available:!1,locked:!0,lockReason:"Conclua o treino básico para liberar o ranqueado."},{id:"unranked",name:"Não ranqueado",tag:"PADRÃO",description:"Regras táticas completas sem alterar seu ranque.",players:"5v5 · bots",duration:"30–45 min",available:!1},{id:"quick",name:"Partida rápida",tag:"RECOMENDADO",description:"Rounds curtos contra bots para entrar direto na ação.",players:"5v5 · bots",duration:"10–15 min",available:!0},{id:"deathmatch",name:"Mata-mata",tag:"AQUECIMENTO",description:"Confronto livre com respawn e foco em mira.",players:"10 jogadores",duration:"10 min",available:!1},{id:"arms-race",name:"Corrida armamentista",tag:"PROGRESSÃO",description:"Avance pelo arsenal a cada eliminação.",players:"10 jogadores",duration:"12 min",available:!1},{id:"rotation",name:"Modo rotativo",tag:"EVENTO DO DIA",description:"Regras especiais e modificadores temporários.",players:"5v5 · bots",duration:"15 min",available:!1},{id:"training",name:"Treino",tag:"CAMPO DE TESTE",description:"Pratique mira, movimentação e fundamentos de combate.",players:"Solo",duration:"Livre",available:!1},{id:"custom",name:"Personalizada",tag:"SALA LOCAL",description:"Escolha arena e equipe para uma partida local.",players:"5v5 · bots",duration:"Variável",available:!1}],hv={items:fv},pv=800,mv=9e3,gv={win:3e3,lossStreak:[1900,2400,2900],attackPlantLossBonus:1e3},_v={plant:300,defuse:300},vv={knife:600,pistol:300,smg:200,shotgun:200,rifle:150,sniper:100,heavy:100},xv=.5,bi={startingCredits:pv,creditCap:mv,roundRewards:gv,objectiveRewards:_v,killRewards:vv,sellRefundRatio:xv},mr=n=>Math.min(bi.creditCap,Math.max(0,Math.floor(n)));function Hc(n=bi.startingCredits){return{credits:mr(n),inventory:[],previousLoadout:[]}}function Mv(n,{won:e,lossStreak:t=0,side:i="defend",planted:s=!1}){let r=e?bi.roundRewards.win:bi.roundRewards.lossStreak[Math.min(Math.max(0,t),bi.roundRewards.lossStreak.length-1)];return!e&&i==="attack"&&s&&(r+=bi.roundRewards.attackPlantLossBonus),{...n,credits:mr(n.credits+r)}}function Cf(n,e){const t=bi.objectiveRewards[e];if(t===void 0)throw new RangeError(`Objetivo desconhecido: ${e}`);return{...n,credits:mr(n.credits+t)}}function yv(n,e){const t=bi.killRewards[e];if(t===void 0)throw new RangeError(`Classe de arma desconhecida: ${e}`);return{...n,credits:mr(n.credits+t)}}function $r(n,e){if(!e||typeof e.id!="string"||!Number.isFinite(e.cost)||e.cost<0)throw new TypeError("Item de compra inválido.");if(n.inventory.some(i=>i.id===e.id))return{ok:!1,reason:"already-owned",wallet:n};if(e.slot&&n.inventory.some(i=>i.slot===e.slot))return{ok:!1,reason:"slot-occupied",wallet:n};if(n.credits<e.cost)return{ok:!1,reason:"insufficient-credits",wallet:n};const t=[...n.inventory,{id:e.id,cost:e.cost,slot:e.slot}];return{ok:!0,wallet:{...n,credits:mr(n.credits-e.cost),inventory:t,previousLoadout:t.map(i=>({...i}))}}}function Sv(n,e){const t=n.inventory.findIndex(a=>a.id===e);if(t<0)return{ok:!1,reason:"not-owned",wallet:n};const[i]=n.inventory.slice(t,t+1),s=n.inventory.filter((a,o)=>o!==t),r=Math.floor(i.cost*bi.sellRefundRatio);return{ok:!0,refund:r,wallet:{...n,credits:mr(n.credits+r),inventory:s}}}function Ev(n,e){const t=n.previousLoadout.map(s=>e.find(r=>r.id===s.id));if(t.some(s=>!s))return{ok:!1,reason:"loadout-item-missing",wallet:n};let i={...n,inventory:[]};for(const s of t){const r=$r(i,s);if(!r.ok)return{ok:!1,reason:r.reason,wallet:n};i=r.wallet}return{ok:!0,wallet:i}}function Pf(n,e){return e?n:{...n,inventory:[]}}function bv(){return Hc()}const rd=32,Tv=8,wv=new Set(["kill","headshot","spike-explode","spike-plant","spike-defuse","round-start","round-win","round-lose","death","hurt"]),Av=new Set(["spike-beep"]),ad={step:90,hit:30,headshot:30,"ui-hover":40,"ui-click":30,hurt:60,knife:80,"shot-pistol":25,"shot-rifle":25,"shot-smg":25,"shot-shotgun":40,"shot-sniper":40,"shot-heavy":25,empty:80,"spike-beep":40},Rv=15,ki=n=>n<0?0:n>1?1:n,Rr=(n,e)=>typeof n=="number"&&isFinite(n)?n:e,od=n=>440*Math.pow(2,(n-69)/12),fl={menu:{bpm:72,padType:"triangle",cutoff:700,padVol:.5,pulseVol:0,pulseNote:45,chords:[[45,52,57],[41,48,53],[48,55,60],[43,50,55]],chordSteps:16},match:{bpm:92,padType:"sawtooth",cutoff:900,padVol:.35,pulseVol:.35,pulseNote:33,chords:[[45,52,57],[45,52,59],[41,48,55],[43,50,57]],chordSteps:16},tension:{bpm:132,padType:"sawtooth",cutoff:1400,padVol:.3,pulseVol:.5,pulseNote:40,chords:[[52,59,64],[52,58,64],[50,57,62],[51,58,63]],chordSteps:16}};function Cv(){const n=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null;let e=null,t=null,i=null,s=null,r=null,a=null,o=0,l=!1,c=!0;const u={master:.8,sfx:1,music:.35},f=Object.create(null);let h=null,p=null,_=null;const M=new Set,m=v=>{try{return v()}catch{return}},d=()=>!l&&e&&e.state==="running";function w(){i=e.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=12,i.ratio.value=6,i.attack.value=.003,i.release.value=.2,t=e.createGain(),s=e.createGain(),r=e.createGain(),s.connect(t),r.connect(t),t.connect(i),i.connect(e.destination),T(!0);const v=Math.floor(e.sampleRate*2);a=e.createBuffer(1,v,e.sampleRate);const k=a.getChannelData(0);for(let V=0;V<v;V++)k[V]=Math.random()*2-1}function T(v){if(!e||!t)return;const k=e.currentTime,V=(oe,ie)=>{v?oe.gain.value=ie:oe.gain.setTargetAtTime(ie,k,.03)};V(t,c?ki(u.master):0),V(s,ki(u.sfx)),V(r,ki(u.music))}function S(){m(()=>{if(!(l||!n))if(e||(e=new n({latencyHint:"interactive"}),w(),e.onstatechange=()=>{d()&&ue()}),e.state!=="running"){const v=e.resume();v&&v.then&&v.then(()=>ue()).catch(()=>{})}else ue()})}function D(v={}){m(()=>{v.master!=null&&(u.master=ki(Rr(v.master,u.master))),v.sfx!=null&&(u.sfx=ki(Rr(v.sfx,u.sfx))),v.music!=null&&(u.music=ki(Rr(v.music,u.music))),T(!1)})}function L(v){m(()=>{c=!!v,T(!1)})}function O(v){!d()||!v||!v.matrixWorld||m(()=>{const k=v.matrixWorld.elements,V=e.listener;V.positionX?(V.positionX.value=k[12],V.positionY.value=k[13],V.positionZ.value=k[14],V.forwardX.value=-k[8],V.forwardY.value=-k[9],V.forwardZ.value=-k[10],V.upX.value=k[4],V.upY.value=k[5],V.upZ.value=k[6]):V.setPosition&&(V.setPosition(k[12],k[13],k[14]),V.setOrientation(-k[8],-k[9],-k[10],k[4],k[5],k[6]))})}function I(v,k,V){const oe=e.createGain();oe.gain.value=k;let ie=null,he=s;v&&typeof v.x=="number"&&(ie=e.createPanner(),ie.panningModel="HRTF",ie.distanceModel="inverse",ie.refDistance=3,ie.rolloffFactor=1.3,ie.maxDistance=90,ie.positionX?(ie.positionX.value=v.x,ie.positionY.value=v.y,ie.positionZ.value=v.z):ie.setPosition(v.x,v.y,v.z),ie.connect(s),he=ie),oe.connect(he);const X=[],K={out:oe,dest:he,pending:0,sealed:!1,tailMs:V,pv:1};function fe(){m(()=>{oe.disconnect(),ie&&ie.disconnect();for(const Ae of X)Ae.disconnect()}),o=Math.max(0,o-1)}function ge(){K.sealed&&K.pending===0&&!K.done&&(K.done=!0,K.tailMs>0?setTimeout(fe,K.tailMs):fe())}K.seal=()=>{K.sealed=!0,ge()};function ye(Ae,We){K.pending++,Ae.onended=()=>{m(()=>{Ae.disconnect();for(const C of We)C.disconnect()}),K.pending--,ge()}}return K.tone=({type:Ae="sine",f0:We,f1:C=We,t:$e=0,dur:Ce=.1,vol:Re=.5,attack:Me=.002,lp:nt=0,hp:xe=0,detune:ze=0})=>{const ot=e.currentTime+$e,lt=e.createOscillator();lt.type=Ae;const R=K.pv;lt.frequency.setValueAtTime(Math.max(10,We*R),ot),C!==We&&lt.frequency.exponentialRampToValueAtTime(Math.max(10,C*R),ot+Ce),ze&&(lt.detune.value=ze);const x=e.createGain();x.gain.setValueAtTime(1e-4,ot),x.gain.linearRampToValueAtTime(Re,ot+Me),x.gain.exponentialRampToValueAtTime(1e-4,ot+Ce);const Y=[x];let re=lt;if(nt){const ce=e.createBiquadFilter();ce.type="lowpass",ce.frequency.value=nt,ce.Q.value=.7,re.connect(ce),re=ce,Y.push(ce)}if(xe){const ce=e.createBiquadFilter();ce.type="highpass",ce.frequency.value=xe,re.connect(ce),re=ce,Y.push(ce)}re.connect(x),x.connect(oe),ye(lt,Y),lt.start(ot),lt.stop(ot+Ce+.03)},K.noise=({type:Ae="bandpass",f0:We=1e3,f1:C=We,q:$e=.8,t:Ce=0,dur:Re=.1,vol:Me=.5,attack:nt=.001})=>{const xe=e.currentTime+Ce,ze=e.createBufferSource();ze.buffer=a,ze.loop=!0;const ot=e.createBiquadFilter();ot.type=Ae,ot.Q.value=$e;const lt=K.pv;ot.frequency.setValueAtTime(Math.max(20,We*lt),xe),C!==We&&ot.frequency.exponentialRampToValueAtTime(Math.max(20,C*lt),xe+Re);const R=e.createGain();R.gain.setValueAtTime(1e-4,xe),R.gain.linearRampToValueAtTime(Me,xe+nt),R.gain.exponentialRampToValueAtTime(1e-4,xe+Re),ze.connect(ot),ot.connect(R),R.connect(oe),ye(ze,[ot,R]),ze.start(xe,Math.random()*1.5),ze.stop(xe+Re+.03)},K.echo=({time:Ae=.1,fb:We=.4,cutoff:C=1800,wet:$e=.4})=>{const Ce=e.createDelay(1);Ce.delayTime.value=Ae;const Re=e.createBiquadFilter();Re.type="lowpass",Re.frequency.value=C;const Me=e.createGain();Me.gain.value=We;const nt=e.createGain();nt.gain.value=$e,oe.connect(Ce),Ce.connect(Re),Re.connect(Me),Me.connect(Ce),Re.connect(nt),nt.connect(he),X.push(Ce,Re,Me,nt)},K}const y={},g=(v,k,V=0)=>{y[v]={fn:k,tail:V}};g("ui-click",v=>{v.tone({type:"square",f0:1400,f1:900,dur:.04,vol:.18,lp:5e3}),v.noise({type:"highpass",f0:4e3,dur:.015,vol:.12})}),g("ui-hover",v=>{v.tone({type:"sine",f0:1900,dur:.035,vol:.09})}),g("ui-confirm",v=>{v.tone({type:"triangle",f0:660,dur:.12,vol:.28}),v.tone({type:"triangle",f0:990,t:.07,dur:.22,vol:.3})}),g("ui-error",v=>{v.tone({type:"sawtooth",f0:170,f1:150,dur:.12,vol:.28,lp:1200}),v.tone({type:"sawtooth",f0:150,f1:120,t:.14,dur:.18,vol:.28,lp:1e3})}),g("shot-pistol",v=>{v.noise({type:"bandpass",f0:3e3,q:.7,dur:.06,vol:.7}),v.noise({type:"lowpass",f0:1800,f1:400,dur:.12,vol:.4}),v.tone({type:"sine",f0:220,f1:80,dur:.1,vol:.7})}),g("shot-rifle",v=>{v.noise({type:"bandpass",f0:2500,q:.6,dur:.05,vol:.8}),v.noise({type:"lowpass",f0:1400,f1:300,dur:.16,vol:.55}),v.tone({type:"sine",f0:150,f1:45,dur:.18,vol:.85})}),g("shot-smg",v=>{v.noise({type:"bandpass",f0:3600,q:.7,dur:.04,vol:.6}),v.noise({type:"lowpass",f0:2e3,f1:500,dur:.08,vol:.3}),v.tone({type:"sine",f0:190,f1:70,dur:.07,vol:.55})}),g("shot-shotgun",v=>{v.noise({type:"bandpass",f0:2e3,q:.5,dur:.09,vol:.9}),v.noise({type:"lowpass",f0:2200,f1:250,dur:.38,vol:.8}),v.tone({type:"sine",f0:110,f1:32,dur:.32,vol:.95}),v.tone({type:"sawtooth",f0:90,f1:40,dur:.15,vol:.25,lp:400}),v.echo({time:.07,fb:.25,cutoff:1200,wet:.25})},700),g("shot-sniper",v=>{v.noise({type:"bandpass",f0:2200,q:.5,dur:.07,vol:.95}),v.noise({type:"lowpass",f0:1800,f1:200,dur:.5,vol:.7}),v.tone({type:"sine",f0:95,f1:28,dur:.5,vol:1}),v.tone({type:"sine",f0:600,f1:200,dur:.12,vol:.25}),v.echo({time:.11,fb:.45,cutoff:1500,wet:.5})},1600),g("shot-heavy",v=>{v.noise({type:"bandpass",f0:1800,q:.5,dur:.07,vol:.85}),v.noise({type:"lowpass",f0:1200,f1:200,dur:.28,vol:.7}),v.tone({type:"sawtooth",f0:75,f1:33,dur:.3,vol:.5,lp:300}),v.tone({type:"sine",f0:100,f1:30,dur:.3,vol:.9})}),g("knife",v=>{v.noise({type:"bandpass",f0:1500,f1:6e3,q:1.2,dur:.18,vol:.45,attack:.05}),v.tone({type:"sine",f0:3200,f1:2800,t:.14,dur:.05,vol:.12})}),g("reload",v=>{v.noise({type:"bandpass",f0:1800,q:2,dur:.035,vol:.5}),v.tone({type:"square",f0:300,f1:180,dur:.05,vol:.18,lp:1500}),v.noise({type:"bandpass",f0:700,f1:1400,q:1.5,t:.28,dur:.1,vol:.3}),v.noise({type:"bandpass",f0:2400,q:2,t:.5,dur:.04,vol:.55}),v.tone({type:"sine",f0:140,f1:70,t:.5,dur:.09,vol:.5})}),g("empty",v=>{v.noise({type:"bandpass",f0:2800,q:3,dur:.025,vol:.4}),v.tone({type:"square",f0:700,f1:350,dur:.03,vol:.12,lp:2500})}),g("hit",v=>{v.tone({type:"sine",f0:2600,f1:2200,dur:.05,vol:.4}),v.noise({type:"highpass",f0:5e3,dur:.02,vol:.25})}),g("headshot",v=>{v.tone({type:"sine",f0:1760,dur:.5,vol:.35,attack:.001}),v.tone({type:"sine",f0:1760*2.76,dur:.3,vol:.2,attack:.001}),v.tone({type:"sine",f0:1760*5.4,dur:.15,vol:.1,attack:.001}),v.noise({type:"highpass",f0:5e3,dur:.025,vol:.3})}),g("kill",v=>{v.tone({type:"triangle",f0:784,dur:.14,vol:.35}),v.tone({type:"triangle",f0:1175,t:.1,dur:.3,vol:.38}),v.tone({type:"sine",f0:2350,t:.1,dur:.2,vol:.1})}),g("hurt",v=>{v.noise({type:"lowpass",f0:800,f1:200,dur:.22,vol:.6}),v.tone({type:"sine",f0:130,f1:60,dur:.2,vol:.7}),v.tone({type:"sawtooth",f0:200,f1:120,dur:.15,vol:.15,lp:600})}),g("step",(v,k)=>{v.noise({type:"lowpass",f0:500,f1:250,q:.7,dur:.07,vol:.5}),v.tone({type:"sine",f0:90,f1:55,dur:.07,vol:.4})}),g("death",v=>{v.tone({type:"sine",f0:320,f1:40,dur:1.2,vol:.5}),v.tone({type:"sawtooth",f0:160,f1:30,dur:1,vol:.2,lp:500}),v.noise({type:"lowpass",f0:900,f1:80,dur:.9,vol:.5})}),g("ability-dash",v=>{v.noise({type:"bandpass",f0:400,f1:3500,q:1.2,dur:.3,vol:.6,attack:.08}),v.tone({type:"sine",f0:200,f1:600,dur:.25,vol:.2})}),g("ability-slow",v=>{v.tone({type:"sine",f0:420,f1:90,dur:.9,vol:.4,attack:.05}),v.tone({type:"sawtooth",f0:210,f1:60,dur:.9,vol:.15,lp:500,attack:.05}),v.noise({type:"lowpass",f0:1500,f1:100,dur:.8,vol:.2,attack:.05})}),g("ability-heal",v=>{[523,659,784,1047,1319].forEach((V,oe)=>{v.tone({type:"sine",f0:V,t:oe*.08,dur:.35,vol:.28}),v.tone({type:"triangle",f0:V*2,t:oe*.08,dur:.25,vol:.08})})}),g("ability-slash",v=>{v.noise({type:"highpass",f0:2500,f1:9e3,q:.8,dur:.16,vol:.6,attack:.02}),v.tone({type:"sawtooth",f0:1e3,f1:280,dur:.16,vol:.2,lp:3e3}),v.tone({type:"sine",f0:3300,f1:3e3,t:.12,dur:.12,vol:.12})}),g("ability-spin",v=>{for(let k=0;k<4;k++)v.noise({type:"bandpass",f0:500+k*100,f1:1600+k*100,q:1.5,t:k*.17,dur:.2,vol:.4,attack:.05});v.tone({type:"sawtooth",f0:220,f1:520,dur:.7,vol:.12,lp:1200,attack:.1})}),g("ability-beam",v=>{v.tone({type:"sawtooth",f0:220,f1:330,dur:.8,vol:.25,lp:2500,attack:.05}),v.tone({type:"square",f0:222,f1:333,dur:.8,vol:.12,lp:2500,attack:.05}),v.tone({type:"sine",f0:1200,f1:2e3,dur:.7,vol:.15,attack:.1}),v.noise({type:"bandpass",f0:800,f1:4e3,q:1,dur:.7,vol:.2,attack:.1})}),g("spike-plant",v=>{[0,.16,.32].forEach(k=>v.tone({type:"square",f0:520,t:k,dur:.09,vol:.2,lp:3e3})),v.noise({type:"bandpass",f0:1200,q:2,t:.5,dur:.05,vol:.5}),v.tone({type:"sine",f0:120,f1:50,t:.5,dur:.3,vol:.7})}),g("spike-defuse",v=>{[600,720,860,1030,1240].forEach((k,V)=>v.tone({type:"sine",f0:k,t:V*.11,dur:.1,vol:.28})),v.tone({type:"triangle",f0:1650,t:.6,dur:.35,vol:.3})}),g("spike-beep",(v,k)=>{const V=ki(k),oe=900+V*1100,ie=.13-V*.07;v.tone({type:"square",f0:oe,dur:ie,vol:.2,lp:4e3,attack:.001}),v.tone({type:"sine",f0:oe*2,dur:ie*.7,vol:.1,attack:.001})}),g("spike-explode",v=>{v.noise({type:"bandpass",f0:2e3,q:.4,dur:.15,vol:1}),v.noise({type:"lowpass",f0:3200,f1:70,dur:2.2,vol:1}),v.tone({type:"sine",f0:70,f1:18,dur:2,vol:1}),v.tone({type:"sawtooth",f0:55,f1:25,dur:1.4,vol:.3,lp:250}),v.echo({time:.13,fb:.5,cutoff:1200,wet:.5})},2e3),g("round-start",v=>{[[392,0,.22],[392,.2,.22],[587,.4,.7]].forEach(([k,V,oe])=>{v.tone({type:"sawtooth",f0:k,t:V,dur:oe,vol:.22,lp:1800,attack:.02}),v.tone({type:"square",f0:k*1.003,t:V,dur:oe,vol:.1,lp:1500,attack:.02})})}),g("round-win",v=>{[523,659,784,1047].forEach((k,V)=>{const oe=V===3;v.tone({type:"triangle",f0:k,t:V*.11,dur:oe?.8:.2,vol:.3}),v.tone({type:"sine",f0:k*2,t:V*.11,dur:oe?.6:.15,vol:.08})})}),g("round-lose",v=>{[392,349,311,233].forEach((k,V)=>{const oe=V===3;v.tone({type:"sawtooth",f0:k,t:V*.18,dur:oe?.9:.25,vol:.2,lp:900,attack:.02})})}),g("buy",v=>{v.tone({type:"sine",f0:1568,dur:.12,vol:.28,attack:.001}),v.tone({type:"sine",f0:2093,t:.06,dur:.3,vol:.28,attack:.001}),v.noise({type:"highpass",f0:6e3,dur:.02,vol:.2})});function B(v,k){d()&&m(()=>{const V=y[v];if(!V)return;const oe=k||{},ie=performance.now(),he=ad[v]!=null?ad[v]:Rv;if(ie-(f[v]||-1e9)<he)return;const X=wv.has(v)?rd+Tv:rd;if(o>=X)return;f[v]=ie;const K=ki(Rr(oe.intensity,1)),fe=Av.has(v)?1:v==="step"?.3+.7*K:.35+.65*K;o++;let ge;try{ge=I(oe.position,fe,V.tail),ge.pv=(1+(Math.random()-.5)*.08)*(1+Rr(oe.variant,0)*.03),V.fn(ge,K),ge.seal()}catch{o=Math.max(0,o-1),ge&&m(()=>ge.out.disconnect())}})}function z(v,k,V,oe,ie){const he=e.createBiquadFilter();he.type="lowpass",he.frequency.value=v.cutoff,he.Q.value=.5;const X=e.createGain(),K=Math.min(1.5,ie*.3),fe=Math.min(2,ie*.4);X.gain.setValueAtTime(1e-4,V),X.gain.linearRampToValueAtTime(v.padVol*.12,V+K),X.gain.setValueAtTime(v.padVol*.12,V+ie-fe),X.gain.linearRampToValueAtTime(1e-4,V+ie),he.connect(X),X.connect(k);let ge=0;const ye=[];for(const Ae of oe)for(const We of[-8,0,8]){const C=e.createOscillator();C.type=v.padType,C.frequency.value=od(Ae),C.detune.value=We,C.connect(he),ge++,C.onended=()=>{m(()=>C.disconnect()),--ge===0&&m(()=>{he.disconnect(),X.disconnect()})},ye.push(C)}for(const Ae of ye)Ae.start(V),Ae.stop(V+ie+.05)}function H(v,k,V,oe,ie){const he=e.createOscillator();he.type="sine",he.frequency.value=od(oe);const X=e.createGain(),K=v.pulseVol*.22*(ie?1:.55);X.gain.setValueAtTime(1e-4,V),X.gain.linearRampToValueAtTime(K,V+.01),X.gain.exponentialRampToValueAtTime(1e-4,V+.28),he.connect(X),X.connect(k),he.onended=()=>m(()=>{he.disconnect(),X.disconnect()}),he.start(V),he.stop(V+.3)}function te(){!d()||!p||m(()=>{const v=p,k=v.cfg,V=60/k.bpm/2,oe=e.currentTime+.35;for(v.next<e.currentTime&&(v.next=e.currentTime+.05);v.next<oe;){const ie=v.step;if(ie%k.chordSteps===0){const he=k.chords[ie/k.chordSteps%k.chords.length];z(k,v.gain,v.next,he,V*k.chordSteps+1.2)}if(k.pulseVol>0){const he=ie%4===0;if(he||ie%2===0){const X=k.chords[Math.floor(ie/k.chordSteps)%k.chords.length],K=k.pulseNote+(X[0]-45+12)%12%12;H(k,v.gain,v.next,K+(ie%8===6?12:0),he)}}v.step++,v.next+=V}})}function J(){_&&(clearInterval(_),_=null)}function se(v,k){const V=e.currentTime;m(()=>{v.gain.cancelScheduledValues(V),v.gain.setValueAtTime(v.gain.value,V),v.gain.linearRampToValueAtTime(1e-4,V+k)}),M.add(v),setTimeout(()=>{m(()=>v.disconnect()),M.delete(v)},(k+3.2)*1e3)}function ue(){d()&&m(()=>{const v=fl[h]?h:null;if(p&&p.mode===v){v&&!_&&(_=setInterval(te,100));return}if(p&&(se(p.gain,1.5),p=null),!v){J();return}const k=e.createGain(),V=e.currentTime;k.gain.setValueAtTime(1e-4,V),k.gain.linearRampToValueAtTime(1,V+1.5),k.connect(r),p={mode:v,cfg:fl[v],gain:k,step:0,next:V+.05},_||(_=setInterval(te,100)),te()})}function ne(v){m(()=>{h=typeof v=="string"&&fl[v]?v:null,ue()})}function N(){m(()=>{l=!0,J(),p=null;const v=e;if(e=null,v){v.onstatechange=null;const k=v.close();k&&k.catch&&k.catch(()=>{})}})}return{unlock:S,setVolumes:D,setListener:O,sfx:B,music:ne,setEnabled:L,dispose:N}}const Ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class gr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Pv=new kc(-1,1,1,-1,0,1);class Lv extends Vt{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const Dv=new Lv;class Gc{constructor(e){this._mesh=new ke(Dv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Pv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Lf extends gr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=qr.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gc(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ld extends gr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Iv extends gr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Uv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Le);this._width=i.width,this._height=i.height,t=new Gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lf(Ya),this.copyPass.material.blending=wi,this.clock=new Sf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ld!==void 0&&(a instanceof ld?i=!0:a instanceof Iv&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Nv extends gr{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Fe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Fv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Es extends gr{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Le(e.x,e.y):new Le(256,256),this.clearColor=new Fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Gn(r,a,{type:li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Gn(r,a,{type:li});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new Gn(r,a,{type:li});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=Fv;this.highPassUniforms=qr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qr.clone(Ya.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader,blending:ri,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Fe,this._oldClearAlpha=1,this._basic=new Xn,this._fsQuad=new Gc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Le(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Es.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Es.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new rn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Le(.5,.5)},direction:{value:new Le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Es.BlurDirectionX=new Le(1,0);Es.BlurDirectionY=new Le(0,1);const Ba={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ov extends gr{constructor(){super(),this.uniforms=qr.clone(Ba.uniforms),this.material=new Sp({name:Ba.name,uniforms:this.uniforms,vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader}),this._fsQuad=new Gc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wd?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Hd&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const wn=yo.clamp,Bv=yo.lerp,ve=(n,e)=>n+Math.random()*(e-n),Dn=(n,e,t,i)=>Bv(n,e,1-Math.exp(-t*i));function zv(n=1){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function kv(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}const Vv={name:"AnimeStrikeFXShader",uniforms:{tDiffuse:{value:null},uVignette:{value:.3},uAberration:{value:0},uDamage:{value:0},uHeal:{value:0},uHit:{value:0},uShake:{value:new Le}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uVignette;
    uniform float uAberration;
    uniform float uDamage;
    uniform float uHeal;
    uniform float uHit;
    uniform vec2 uShake;
    varying vec2 vUv;
    void main() {
      vec2 uv = vUv + uShake;
      vec2 c = uv - 0.5;
      float dist = length(c) * 1.4142;
      float ab = uAberration + uHit * 0.01;
      vec4 tex = texture2D(tDiffuse, uv);
      vec3 col = tex.rgb;
      if (ab > 0.00001) {
        vec2 off = c * ab * (0.4 + dist);
        col.r = texture2D(tDiffuse, uv + off).r;
        col.b = texture2D(tDiffuse, uv - off).b;
      }
      // vinheta suave
      float edge = smoothstep(0.35, 1.1, dist);
      col *= 1.0 - smoothstep(0.55, 1.15, dist) * uVignette;
      // dano: vermelho pulsando nas bordas
      col = mix(col, vec3(1.0, 0.06, 0.07), edge * edge * uDamage * 0.8);
      col += vec3(0.9, 0.02, 0.03) * edge * uDamage * 0.15;
      // cura: verde-água nas bordas
      col = mix(col, vec3(0.2, 0.62, 0.5), edge * uHeal * 0.55);
      // micro-flash de acerto
      col += vec3(1.0, 0.95, 0.9) * uHit * 0.05;
      gl_FragColor = vec4(col, tex.a);
    }
  `},Cr={low:null,medium:{bloomScale:.5,strength:.3,aberration:0,vignette:.28},high:{bloomScale:1,strength:.4,aberration:6e-4,vignette:.3}};function Hv(n,e,t){let i=t,s="high",r=!0,a=!1,o=0;const l={damage:0,hit:0,ability:0,heal:0},c={damage:1.5,hit:7,ability:3.2,heal:1.8};let u=0,f=0,h=1;{const I=n.getSize(new Le);u=I.x||1,f=I.y||1,h=n.getPixelRatio()}let p=null,_=null,M=null,m=null,d=null,w=!1;function T(){if(p)return;const I=new Gn(1,1,{type:li,samples:4});p=new Uv(n,I),p.setPixelRatio(h),p.setSize(u,f),_=new Nv(e,i),M=new Es(new Le(u,f),.4,.25,1),m=new Lf(Vv),d=new Ov,p.addPass(_),p.addPass(M),p.addPass(m),p.addPass(d),S()}function S(){if(!M)return;const y=(Cr[s]||Cr.high).bloomScale??1,g=Math.max(2,Math.floor(u*h*y)),B=Math.max(2,Math.floor(f*h*y));Es.prototype.setSize.call(M,g,B)}function D(){return r&&Cr[s]!==null&&!w}function L(I){for(const y in l)l[y]>0&&(l[y]=Math.max(0,l[y]-c[y]*I))}function O(I=1/60){if(I=wn(I,0,.1),L(I),o+=I,!D()){n.render(e,i);return}T();const y=Cr[s],g=m.uniforms,B=a,z=B?.85:.72+.28*Math.sin(o*16);g.uDamage.value=Math.min(1,l.damage)*z,g.uHeal.value=Math.min(1,l.heal),g.uHit.value=Math.min(1,l.hit)*(B?.25:1),g.uVignette.value=y.vignette,g.uAberration.value=B?y.aberration*.5:y.aberration+Math.min(1,l.hit)*.0035;const H=B?0:Math.min(1,l.damage)*.0035;g.uShake.value.set(H?ve(-H,H):0,H?ve(-H,H):0),M.strength=y.strength+Math.min(1,l.ability)*(B?.25:.7),M.radius=.25,M.threshold=1,_.camera=i,p.render(I)}return{render:O,setSize(I,y,g=h){u=Math.max(1,I),f=Math.max(1,y),h=g||1,p&&(p.setPixelRatio(h),p.setSize(u,f),S())},setQuality(I){I in Cr&&(s=I,S())},setEnabled(I){r=!!I},setReducedMotion(I){a=!!I},setCamera(I){I&&(i=I)},kick(I,y=1){I in l&&(l[I]=Math.min(1.5,Math.max(l[I],y)))},dispose(){w=!0,p&&(p.dispose(),p=_=M=m=d=null)}}}const In=1800,hl={low:{cap:350,mult:.4},medium:{cap:1e3,mult:.75},high:{cap:In,mult:1}},cd=new U(0,0,1),Pr=n=>1-(1-n)*(1-n)*(1-n),ud=new Fe,_t=new U,za=new U,dd=new di,fd=new Le;function rs(n){return ud.set(n??16777215),ud}function ti(n,e){const t=[];for(let s=0;s<n;s++)t.push(e(s));let i=0;return{items:t,acquire(){for(let r=0;r<n;r++){const a=(i+r)%n;if(!t[a].active)return i=(a+1)%n,t[a]}const s=t[i];return i=(i+1)%n,s}}}function Gv(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.75)"),t.addColorStop(.6,"rgba(255,255,255,0.18)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,0.55)";for(const[s,r]of[[60,5],[5,60]])e.beginPath(),e.ellipse(32,32,s/2,r/2,0,0,Math.PI*2),e.fill();const i=new gf(n);return i.colorSpace=Sn,i}function as(n={}){return new Xn({color:16777215,transparent:!0,blending:ri,depthWrite:!1,...n})}const pl=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function Wv(n){const e=new gt;e.name="vfx-root";let t="high",i=hl.high,s=!1,r=0,a=!1;const o=[],l=P=>(o.push(P),P),c=()=>i.mult*(s?.4:1),u=P=>P<=0?0:Math.max(1,Math.round(P*c())),f=()=>s?.35:1,h=l(Gv()),p=new Float32Array(In*3),_=new Float32Array(In*3),M=new Float32Array(In*3),m=new Float32Array(In),d=new Float32Array(In*3),w=new Float32Array(In),T=new Float32Array(In),S=new Float32Array(In),D=new Float32Array(In),L=new Float32Array(In);let O=0,I=!1;const y=l(new Vt),g=new bn(p,3).setUsage(Io),B=new bn(M,3).setUsage(Io),z=new bn(m,1).setUsage(Io);y.setAttribute("position",g),y.setAttribute("aColor",B),y.setAttribute("aSize",z),y.setDrawRange(0,i.cap);const H=l(new rn({uniforms:{uScale:{value:600}},vertexShader:`
      attribute vec3 aColor;
      attribute float aSize;
      uniform float uScale;
      varying vec3 vColor;
      void main() {
        vColor = aColor;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uScale / max(0.1, -mv.z), 0.0, 96.0);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = dot(c, c) * 4.0;
        if (d > 1.0) discard;
        float a = (1.0 - d);
        a *= a;
        gl_FragColor = vec4(vColor * a, 1.0);
        ${pl}
      }
    `,transparent:!0,blending:ri,depthWrite:!1})),te=new mf(y,H);te.frustumCulled=!1,te.renderOrder=5,te.onBeforeRender=(P,E,A)=>{A.isPerspectiveCamera&&(P.getDrawingBufferSize(fd),H.uniforms.uScale.value=fd.y/(2*Math.tan(yo.degToRad(A.fov)/2)))},e.add(te);function J(P,E,A,W,Z,de,j,$,le,Se,Be,Te=0,Ve=0){const He=O;O=(O+1)%i.cap;const Qe=He*3;p[Qe]=P,p[Qe+1]=E,p[Qe+2]=A,_[Qe]=W,_[Qe+1]=Z,_[Qe+2]=de,d[Qe]=j,d[Qe+1]=$,d[Qe+2]=le,w[He]=Se,T[He]=Be,S[He]=0,D[He]=Te,L[He]=Ve,I=!0}function se(P,E,A,W){return _t.set(P+ve(-1,1)*W,E+ve(-1,1)*W,A+ve(-1,1)*W).normalize()}function ue(){T.fill(0),m.fill(0),M.fill(0),z.needsUpdate=!0,B.needsUpdate=!0,I=!1}function ne(P){if(!I)return;let E=!1;const A=In;for(let W=0;W<A;W++){const Z=T[W];if(Z<=0)continue;const de=S[W]+P,j=W*3;if(de>=Z){T[W]=0,m[W]=0,M[j]=M[j+1]=M[j+2]=0;continue}E=!0,S[W]=de;const $=de/Z,le=1/(1+L[W]*P);_[j]*=le,_[j+1]=_[j+1]*le-D[W]*P,_[j+2]*=le,p[j]+=_[j]*P,p[j+1]+=_[j+1]*P,p[j+2]+=_[j+2]*P;const Se=(1-$)*(1-$);M[j]=d[j]*Se,M[j+1]=d[j+1]*Se,M[j+2]=d[j+2]*Se,m[W]=w[W]*(1-$*.6)}I=E,g.needsUpdate=!0,B.needsUpdate=!0,z.needsUpdate=!0}const N=ti(12,()=>{const P=l(new ao({map:h,transparent:!0,blending:ri,depthWrite:!1,opacity:0})),E=new lc(P);return E.visible=!1,E.renderOrder=6,e.add(E),{active:!1,sprite:E,material:P,age:0,dur:.1,size:1,grow:1,opacity:1}});function v(P,E,A,W,Z,de,j=1,$=1.5){const le=N.acquire();le.active=!0,le.age=0,le.dur=Z,le.size=W,le.grow=$,le.opacity=j,le.material.color.copy(de).multiplyScalar(1.6),le.material.rotation=ve(0,Math.PI*2),le.sprite.position.set(P,E,A),le.sprite.scale.setScalar(W),le.sprite.visible=!0}function k(P){for(const E of N.items){if(!E.active)continue;E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.sprite.visible=!1;continue}E.material.opacity=E.opacity*(1-A)*(1-A*.5),E.sprite.scale.setScalar(E.size*(1+(E.grow-1)*Pr(A)))}}const V=l(new Vt);V.setAttribute("position",new ft([-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,0,-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5],3)),V.setAttribute("color",new ft([0,0,1,1,0,0,1,1].flatMap(P=>[P,P,P]),3)),V.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);const oe=ti(40,()=>{const P=l(as({vertexColors:!0,side:ln})),E=new ke(V,P);return E.visible=!1,E.frustumCulled=!1,E.renderOrder=4,e.add(E),{active:!1,mesh:E,material:P,age:0,dur:.12,width:.03,sx:0,sy:0,sz:0,dx:0,dy:0,dz:0,length:1}});function ie(P,E,A,W,Z,de,j,$,le,Se=1.6){const Be=W-P,Te=Z-E,Ve=de-A,He=Math.hypot(Be,Te,Ve);if(He<1e-4)return;const Qe=oe.acquire();Qe.active=!0,Qe.age=0,Qe.dur=Math.max(.02,$),Qe.width=le,Qe.sx=P,Qe.sy=E,Qe.sz=A,Qe.dx=Be,Qe.dy=Te,Qe.dz=Ve,Qe.length=He,Qe.material.color.copy(j).multiplyScalar(Se),Qe.material.opacity=1,_t.set(Be/He,Te/He,Ve/He),Qe.mesh.quaternion.setFromUnitVectors(cd,_t),Qe.mesh.visible=!0,he(Qe)}function he(P){const E=wn(P.age/P.dur,0,1),A=Math.min(1,E/.7),W=Math.max(0,(E-.3)/.7),Z=(A+W)*.5;P.mesh.position.set(P.sx+P.dx*Z,P.sy+P.dy*Z,P.sz+P.dz*Z);const de=P.width*(1-E*.5);P.mesh.scale.set(de,de,Math.max(.001,(A-W)*P.length)),P.material.opacity=1-E*E*.6}function X(P){for(const E of oe.items)if(E.active){if(E.age+=P,E.age>=E.dur){E.active=!1,E.mesh.visible=!1;continue}he(E)}}const K=l(new bo(.82,1,56).rotateX(-Math.PI/2)),fe=ti(24,()=>{const P=l(as({side:ln,opacity:0})),E=new ke(K,P);return E.visible=!1,E.frustumCulled=!1,E.renderOrder=3,e.add(E),{active:!1,mesh:E,material:P,age:0,dur:.5,radius:1,start:.15,alpha:.9}});function ge(P,E,A,W,Z,de,j=.15,$=.9){const le=fe.acquire();le.active=!0,le.age=0,le.dur=Math.max(.05,de),le.radius=Z,le.start=j,le.alpha=$,le.material.color.copy(W).multiplyScalar(1.4),le.mesh.position.set(P,E+.04,A),le.mesh.scale.setScalar(Math.max(.01,Z*j)),le.mesh.visible=!0}function ye(P){for(const E of fe.items){if(!E.active)continue;E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.mesh.visible=!1;continue}E.mesh.scale.setScalar(E.radius*(E.start+(1-E.start)*Pr(A))),E.material.opacity=E.alpha*Math.pow(1-A,1.3)}}const Ae=l(new gs(.3,.9,4,10)),We=ti(12,()=>{const P=l(as({opacity:0})),E=new ke(Ae,P);return E.visible=!1,E.frustumCulled=!1,E.renderOrder=3,e.add(E),{active:!1,mesh:E,material:P,age:0,dur:.4,delay:0,alpha:.5}});function C(P){for(const E of We.items){if(!E.active)continue;if(E.delay>0){if(E.delay-=P,E.delay>0)continue;E.mesh.visible=!0}E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.mesh.visible=!1;continue}E.material.opacity=E.alpha*(1-A)*(1-A);const W=1-A*.35;E.mesh.scale.set(W,1,W)}}const $e=l(new ci(1,36,20)),Ce=ti(4,()=>{const P=l(new rn({uniforms:{uColor:{value:new Fe},uAlpha:{value:0},uTime:{value:0}},vertexShader:`
        varying vec3 vN; varying vec3 vV; varying float vY;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          vY = position.y;
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform vec3 uColor; uniform float uAlpha; uniform float uTime;
        varying vec3 vN; varying vec3 vV; varying float vY;
        void main() {
          float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
          float bands = 0.5 + 0.5 * sin(vY * 12.0 - uTime * 3.5);
          float a = (0.06 + rim * 0.85 + bands * 0.07) * uAlpha;
          gl_FragColor = vec4(uColor * (0.8 + rim * 1.2) * a, 1.0);
          ${pl}
        }
      `,transparent:!0,blending:ri,depthWrite:!1,side:ln})),E=new ke($e,P);return E.visible=!1,E.frustumCulled=!1,E.renderOrder=2,e.add(E),{active:!1,mesh:E,material:P,age:0,dur:1.6,radius:3}});function Re(P){for(const E of Ce.items){if(!E.active)continue;E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.mesh.visible=!1;continue}const W=Pr(Math.min(1,E.age/.25)),Z=s?0:Math.sin(E.age*9)*.025;E.mesh.scale.setScalar(E.radius*(.2+.8*W)*(1+Z));const de=1-wn((A-.7)/.3,0,1);E.material.uniforms.uAlpha.value=de*Math.min(1,E.age/.12)*(s?.7:1),E.material.uniforms.uTime.value=r}}const Me=(()=>{const E=Math.PI*140/180,A=[],W=[],Z=[];for(let j=0;j<=28;j++){const $=j/28,le=($-.5)*E,Se=Math.pow(Math.sin(Math.PI*$),.8),Be=1,Te=1-.34*Se;if(A.push(Math.sin(le)*Be,0,Math.cos(le)*Be),A.push(Math.sin(le)*Te,0,Math.cos(le)*Te),W.push($,0,$,1),j<28){const Ve=j*2;Z.push(Ve,Ve+1,Ve+2,Ve+1,Ve+3,Ve+2)}}const de=new Vt;return de.setAttribute("position",new ft(A,3)),de.setAttribute("uv",new ft(W,2)),de.setIndex(Z),l(de)})(),nt=Math.PI*70/180,xe=ti(5,()=>{const P=l(new rn({uniforms:{uColor:{value:new Fe},uProgress:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor; uniform float uProgress;
        varying vec2 vUv;
        void main() {
          float s = uProgress * 1.6;
          float head = smoothstep(s, s - 0.12, vUv.x);
          float tail = 0.3 + 0.7 * smoothstep(s - 0.9, s - 0.1, vUv.x);
          float life = 1.0 - smoothstep(0.55, 1.0, uProgress);
          vec3 col = mix(vec3(1.4), uColor * 1.6, smoothstep(0.0, 0.85, vUv.y));
          gl_FragColor = vec4(col * head * tail * life, 1.0);
          ${pl}
        }
      `,transparent:!0,blending:ri,depthWrite:!1,side:ln})),E=new ke(Me,P);return E.visible=!1,E.frustumCulled=!1,E.renderOrder=4,e.add(E),{active:!1,mesh:E,material:P,age:0,dur:.35}});function ze(P){for(const E of xe.items){if(!E.active)continue;E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.mesh.visible=!1;continue}E.material.uniforms.uProgress.value=A}}const ot=l(new fi(1,1,1,14,1,!0).rotateX(Math.PI/2).translate(0,0,.5)),lt=ti(4,()=>{const P=new gt;P.visible=!1,P.frustumCulled=!1;const E=l(as({opacity:.6,side:ln})),A=l(as({opacity:1,side:ln})),W=new ke(ot,E),Z=new ke(ot,A);return W.frustumCulled=Z.frustumCulled=!1,W.renderOrder=4,Z.renderOrder=5,P.add(W,Z),e.add(P),{active:!1,group:P,halo:W,core:Z,haloMat:E,coreMat:A,age:0,dur:.5,range:10,width:.3}});function R(P){for(const E of lt.items){if(!E.active)continue;E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.group.visible=!1;continue}const W=Math.min(1,E.age/.06),Z=s?1:1+.12*Math.sin(E.age*90),de=E.width*W*(1-A*A*A)*Z;E.halo.scale.set(de*1.6,de*1.6,E.range),E.core.scale.set(de*.45,de*.45,E.range),E.haloMat.opacity=.55*(1-A*A),E.coreMat.opacity=1-A*A*A}}const x=l(new To(1,.03,6,56)),Y=ti(9,()=>{const P=l(as({opacity:0})),E=new ke(x,P);return E.visible=!1,E.frustumCulled=!1,E.renderOrder=4,e.add(E),{active:!1,mesh:E,material:P,age:0,dur:.7,radius:1.4,speed:8,tilt:0}});function re(P){for(const E of Y.items){if(!E.active)continue;E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.mesh.visible=!1;continue}const W=E.radius*(.3+.7*Pr(Math.min(1,A*1.6)));E.mesh.scale.setScalar(W),E.mesh.rotation.set(Math.PI/2+E.tilt,E.age*E.speed,0,"YXZ"),E.material.opacity=Math.pow(1-A,1.2)}}const ce=ti(6,()=>({active:!1,age:0,dur:1.4,x:0,y:0,z:0,r:1,g:1,b:1,radius:1.2,acc:0}));function ae(P){for(const E of ce.items)if(E.active){if(E.age+=P,E.age>=E.dur){E.active=!1;continue}for(E.acc+=46*c()*P;E.acc>=1;){E.acc-=1;const A=E.age/E.dur,W=E.age*8+E.acc*3.1,Z=E.radius*(.55+.35*Math.sin(E.age*4))*(1-A*.3);J(E.x+Math.cos(W)*Z,E.y+.05,E.z+Math.sin(W)*Z,-Math.sin(W)*.5,ve(1.6,2.6),Math.cos(W)*.5,E.r*1.4,E.g*1.4,E.b*1.4,ve(.1,.18),ve(.6,.9),0,.4)}}}const Oe=new Fe(15691850),_e=ti(3,()=>{const P=l(new ao({map:h,transparent:!0,blending:ri,depthWrite:!1,opacity:0})),E=new lc(P);E.visible=!1,E.renderOrder=6;const A=[0,1].map(()=>{const W=l(as({side:ln,opacity:0})),Z=new ke(K,W);return Z.visible=!1,Z.frustumCulled=!1,Z.renderOrder=3,e.add(Z),{mesh:Z,mat:W}});return e.add(E),{active:!1,sprite:E,spriteMat:P,rings:A,x:0,y:0,z:0,age:0,fade:1,stopping:!1,gen:0,sparkAcc:0}});let Ue=0;function De(P){P.active=!1,P.sprite.visible=!1;for(const E of P.rings)E.mesh.visible=!1}function pe(P){for(const E of _e.items){if(!E.active)continue;if(E.age+=P,E.stopping&&(E.fade-=P/.3,E.fade<=0)){De(E);continue}const A=s?.8:.65+.35*Math.abs(Math.sin(E.age*4.2));E.spriteMat.opacity=.8*A*E.fade,E.sprite.scale.setScalar(.9+A*.3);for(let W=0;W<2;W++){const Z=E.rings[W],de=(E.age/1.3+W*.5)%1,j=.25+1.5*Pr(de);Z.mesh.scale.setScalar(j),Z.mat.opacity=(s?.35:.8)*Math.pow(1-de,1.4)*E.fade}if(!s)for(E.sparkAcc+=P*6*c();E.sparkAcc>=1;){E.sparkAcc-=1;const W=ve(0,Math.PI*2);J(E.x+Math.cos(W)*.15,E.y+.15,E.z+Math.sin(W)*.15,ve(-.3,.3),ve(.8,1.6),ve(-.3,.3),1.8,.6,.3,ve(.05,.1),ve(.6,1),0,.6)}}}function be(){a||e.parent!==n&&n.add(e)}be();function Xe(){for(const P of N.items)P.active=!1,P.sprite.visible=!1;for(const P of oe.items)P.active=!1,P.mesh.visible=!1;for(const P of fe.items)P.active=!1,P.mesh.visible=!1;for(const P of We.items)P.active=!1,P.mesh.visible=!1;for(const P of Ce.items)P.active=!1,P.mesh.visible=!1;for(const P of xe.items)P.active=!1,P.mesh.visible=!1;for(const P of lt.items)P.active=!1,P.group.visible=!1;for(const P of Y.items)P.active=!1,P.mesh.visible=!1;for(const P of ce.items)P.active=!1;for(const P of _e.items)De(P);ue()}function Ne(P){return P&&P.lengthSq()>1e-8?_t.copy(P).normalize():_t.set(0,0,1)}return{attach:be,muzzleFlash(P,E,A){const W=rs(A),Z=Ne(E),de=Z.x,j=Z.y,$=Z.z,le=W.r,Se=W.g,Be=W.b,Te=f(),Ve=P.x+de*.12,He=P.y+j*.12,Qe=P.z+$*.12;v(Ve,He,Qe,ve(.45,.65)*(s?.6:1),.07,W,Te),ie(P.x,P.y,P.z,P.x+de*.8,P.y+j*.8,P.z+$*.8,W,.06,.13*(s?.6:1),1.8*Te+.3);for(let Et=0,Ft=u(5);Et<Ft;Et++){se(de,j,$,.35);const an=ve(4,10);J(Ve,He,Qe,_t.x*an,_t.y*an,_t.z*an,le*2+.4,Se*2+.4,Be*2+.3,ve(.03,.06),ve(.1,.22),4,3)}},tracer(P,E,A,W=.12){const Z=rs(A);ie(P.x,P.y,P.z,E.x,E.y,E.z,Z,W,s?.025:.035)},impact(P,E,A,{kind:W="wall"}={}){const Z=rs(A),de=Z.r,j=Z.g,$=Z.b,le=E?E.x:0,Se=E?E.y:1,Be=E?E.z:0,Te=P.x+le*.03,Ve=P.y+Se*.03,He=P.z+Be*.03;if(W==="flesh"){for(let Qe=0,Et=u(10);Qe<Et;Qe++){se(le,Se,Be,.9);const Ft=ve(2,5.5);J(Te,Ve,He,_t.x*Ft,_t.y*Ft+1,_t.z*Ft,de*1.5+.2,j*1.2,$*1.2,ve(.06,.13),ve(.3,.6),14,.5)}v(Te,Ve,He,.4,.09,Z,.7*f())}else{for(let Qe=0,Et=u(8);Qe<Et;Qe++){se(le,Se,Be,.7);const Ft=ve(3,8);J(Te,Ve,He,_t.x*Ft,_t.y*Ft,_t.z*Ft,de*1.2+.7,j*1.2+.6,$*1.2+.5,ve(.035,.07),ve(.2,.42),9,2)}for(let Qe=0,Et=u(4);Qe<Et;Qe++){se(le,Se,Be,.5);const Ft=ve(.4,1.3);J(Te,Ve,He,_t.x*Ft,_t.y*Ft+.2,_t.z*Ft,de*.3+.12,j*.3+.12,$*.3+.12,ve(.22,.4),ve(.5,.85),-.2,2.5)}v(Te,Ve,He,.35,.07,Z,.8*f())}},ring(P,E,A=1.1,W=.5){ge(P.x,P.y,P.z,rs(E),A,W)},burst(P,E,A=12,W=4){const Z=rs(E),de=Z.r,j=Z.g,$=Z.b;for(let le=0,Se=u(A);le<Se;le++){_t.set(ve(-1,1),ve(-.3,1),ve(-1,1)).normalize();const Be=W*ve(.4,1);J(P.x,P.y,P.z,_t.x*Be,_t.y*Be,_t.z*Be,de*1.6,j*1.6,$*1.6,ve(.06,.14),ve(.35,.7),5,1.5)}},abilityEffect(P,E,A,W,{radius:Z,range:de,duration:j}={}){const $=rs(W),le=$.r,Se=$.g,Be=$.b,Te=E.x,Ve=E.y,He=E.z,Qe=Ne(A),Et=Qe.x,Ft=Qe.y,an=Qe.z;switch(P){case"dash":{const et=de??5,at=j??.45,Lt=Math.hypot(Et,an)||1,Tt=s?3:6;for(let pt=0;pt<Tt;pt++){const Ot=pt/Tt,Rt=We.acquire();Rt.active=!0,Rt.age=0,Rt.dur=at*.8,Rt.delay=Ot*at*.3,Rt.alpha=.45*(s?.6:1),Rt.material.color.copy($).multiplyScalar(1.3),Rt.mesh.position.set(Te+Et*et*Ot,Ve+.9+Ft*et*Ot,He+an*et*Ot),Rt.mesh.rotation.set(0,Math.atan2(Et,an),0),Rt.mesh.scale.set(1,1,1),Rt.material.opacity=0,Rt.mesh.visible=!1}for(let pt=0,Ot=s?2:5;pt<Ot;pt++){const Rt=ve(-1,1)*.5,Ii=ve(.2,1.6),Po=ve(-1,1)*.5,la=Te-an/Lt*Rt,ca=He+Et/Lt*Rt;ie(la,Ve+Ii+Po*0,ca,la+Et*et,Ve+Ii+Ft*et,ca+an*et,$,at*.7,ve(.05,.14),1.2)}for(let pt=0,Ot=u(18);pt<Ot;pt++){const Rt=ve(0,1);J(Te+Et*et*Rt,Ve+ve(.1,1.7),He+an*et*Rt,ve(-.5,.5),ve(0,.6),ve(-.5,.5),le*1.5,Se*1.5,Be*1.5,ve(.06,.12),ve(.3,.6),0,2)}ge(Te,Ve,He,$,1,.35),ge(Te+Et*et,Ve+Ft*et,He+an*et,$,.8,.35);break}case"slow":{const et=Z??3,at=j??1.6,Lt=Ce.acquire();Lt.active=!0,Lt.age=0,Lt.dur=at,Lt.radius=et,Lt.material.uniforms.uColor.value.copy($),Lt.material.uniforms.uAlpha.value=0,Lt.mesh.position.set(Te,Ve,He),Lt.mesh.scale.setScalar(.01),Lt.mesh.visible=!0,ge(Te,Ve,He,$,et,.7,.1,.9),ge(Te,Ve,He,$,et*.65,at*.9,.9,.5);for(let Tt=0,pt=u(18);Tt<pt;Tt++){const Ot=ve(0,Math.PI*2),Rt=et*Math.sqrt(ve(.1,1));J(Te+Math.cos(Ot)*Rt,Ve+ve(.1,et*.8),He+Math.sin(Ot)*Rt,ve(-.2,.2),ve(.1,.5),ve(-.2,.2),le*1.3,Se*1.3,Be*1.3,ve(.07,.14),ve(.8,1.4),0,.5)}break}case"heal":{const et=ce.acquire();et.active=!0,et.age=0,et.acc=0,et.dur=j??1.4,et.x=Te,et.y=Ve,et.z=He,et.r=le,et.g=Se,et.b=Be,et.radius=Z??.9,ge(Te,Ve,He,$,(Z??.9)*1.8,.7),ge(Te,Ve,He,$,(Z??.9)*1.1,.9,.3,.7),v(Te,Ve+.6,He,1.2,.3,$,.5*f());break}case"slash":{const et=Z??2.2,at=xe.acquire();at.active=!0,at.age=0,at.dur=j??.35,at.material.uniforms.uColor.value.copy($),at.material.uniforms.uProgress.value=0,dd.set(0,Math.atan2(Et,an),ve(-.5,.5),"YXZ"),at.mesh.quaternion.setFromEuler(dd),at.mesh.position.set(Te,Ve+1.1,He),at.mesh.scale.setScalar(et),at.mesh.visible=!0,at.mesh.updateMatrix();for(let Lt=0,Tt=u(12);Lt<Tt;Lt++){const pt=ve(-nt,nt);za.set(Math.sin(pt),0,Math.cos(pt)).applyMatrix4(at.mesh.matrix),J(za.x,za.y,za.z,Et*ve(1,3)+ve(-1,1),ve(-.5,1),an*ve(1,3)+ve(-1,1),le*1.6+.4,Se*1.6+.4,Be*1.6+.4,ve(.05,.1),ve(.2,.45),2,2)}break}case"spin":{const et=Z??1.4,at=j??.7,Lt=[.3,.9,1.5];for(let Tt=0;Tt<3;Tt++){const pt=Y.acquire();pt.active=!0,pt.age=0,pt.dur=at,pt.radius=et*(1-Tt*.12),pt.speed=(Tt%2===0?1:-1)*(9+Tt*2),pt.tilt=(Tt-1)*.25,pt.material.color.copy($).multiplyScalar(1.5),pt.mesh.position.set(Te,Ve+Lt[Tt],He),pt.mesh.visible=!0}ge(Te,Ve,He,$,et*1.3,at*.8);for(let Tt=0,pt=u(14);Tt<pt;Tt++){const Ot=ve(0,Math.PI*2);J(Te+Math.cos(Ot)*et*.6,Ve+ve(.2,1.6),He+Math.sin(Ot)*et*.6,Math.cos(Ot+1.57)*3,ve(-.3,.6),Math.sin(Ot+1.57)*3,le*1.6,Se*1.6,Be*1.6,ve(.05,.1),ve(.3,.55),0,2)}break}case"beam":{const et=de??12,at=lt.acquire();at.active=!0,at.age=0,at.dur=j??.5,at.range=et,at.width=wn(Z??.3,.08,1.2),at.haloMat.color.copy($).multiplyScalar(1.4),at.coreMat.color.setRGB(1.6,1.6,1.6),at.group.position.set(Te,Ve,He),at.group.quaternion.setFromUnitVectors(cd,Qe),at.halo.scale.set(.001,.001,et),at.core.scale.set(.001,.001,et),at.group.visible=!0,v(Te,Ve,He,1.3,.2,$,.8*f());const Lt=Te+Et*et,Tt=Ve+Ft*et,pt=He+an*et;v(Lt,Tt,pt,1.6,.3,$,.8*f());for(let Ot=0,Rt=u(14);Ot<Rt;Ot++){_t.set(ve(-1,1),ve(-1,1),ve(-1,1)).normalize();const Ii=ve(2,6);J(Lt,Tt,pt,_t.x*Ii,_t.y*Ii,_t.z*Ii,le*1.6+.3,Se*1.6+.3,Be*1.6+.3,ve(.06,.12),ve(.3,.6),4,2)}break}default:ge(Te,Ve,He,$,Z??1.2,.5);break}},death(P,E){const A=rs(E),W=A.r,Z=A.g,de=A.b,j=P.x,$=P.y,le=P.z;for(let Se=0,Be=u(30);Se<Be;Se++){_t.set(ve(-1,1),ve(-.2,1.2),ve(-1,1)).normalize();const Te=ve(2,7);J(j,$+.9,le,_t.x*Te,_t.y*Te,_t.z*Te,W*1.7+.2,Z*1.7+.2,de*1.7+.2,ve(.07,.17),ve(.5,1),7,1.2)}for(let Se=0,Be=u(8);Se<Be;Se++)J(j+ve(-.3,.3),$+.3,le+ve(-.3,.3),ve(-.3,.3),ve(1.5,3.5),ve(-.3,.3),1.2,1.2,1.2,ve(.1,.18),ve(.7,1.1),1,.8);v(j,$+.9,le,2.2,.28,A,.85*f(),1.8),ge(j,$,le,A,1.8,.55),ge(j,$,le,A,1.1,.4,.3,.7)},spikeGlow(P){const E=_e.acquire();E.active&&De(E),E.active=!0,E.stopping=!1,E.fade=1,E.age=0,E.sparkAcc=0,E.gen=++Ue,E.x=P.x,E.y=P.y,E.z=P.z,E.spriteMat.color.copy(Oe).multiplyScalar(1.5),E.sprite.position.set(E.x,E.y+.25,E.z),E.sprite.visible=!0;for(const W of E.rings)W.mat.color.copy(Oe).multiplyScalar(1.5),W.mesh.position.set(E.x,E.y+.05,E.z),W.mesh.visible=!0;const A=E.gen;return{stop(){E.active&&E.gen===A&&(E.stopping=!0)}}},update(P){if(a)return;const E=wn(P,0,.1);r+=E,ne(E),k(E),X(E),ye(E),C(E),Re(E),ze(E),R(E),re(E),ae(E),pe(E)},clear:Xe,setQuality(P){if(P in hl){t=P,i=hl[P],y.setDrawRange(0,i.cap);for(let E=i.cap;E<In;E++)T[E]=0,m[E]=0;O>=i.cap&&(O=0),z.needsUpdate=!0}},setReducedMotion(P){s=!!P},get quality(){return t},dispose(){if(!a){Xe(),a=!0,e.parent&&e.parent.remove(e);for(const P of o)P.dispose();o.length=0}}}}const jr=[{id:"walls",name:"Muralha Maria",place:"MURALHAS · ATTACK ON TITAN",style:"walls",mood:"FIM DE TARDE · PEDRA E MURALHAS",sky:8884875,fog:4938324,fogNear:25,fogFar:66,ground:5264974,path:7829349,wall:7631975,roof:7754053,accent:14385239,plant:10332555,sun:{color:16768957,intensity:3.15,position:[-14,25,-8]},hemi:{sky:15001305,intensity:2.15},particles:{color:14207400,count:90,size:.06,mode:"drift",speed:.25},lights:[]},{id:"leaf",name:"Vila da Folha",place:"KONOHA · NARUTO",style:"leaf",mood:"MANHÃ · TELHADOS E LANTERNAS",sky:8559505,fog:4347210,fogNear:22,fogFar:62,ground:4740420,path:8418392,wall:8485736,roof:9584438,accent:13916739,plant:13150817,sun:{color:16773327,intensity:3,position:[-10,26,10]},hemi:{sky:15397084,intensity:2.25},particles:{color:15972292,count:120,size:.09,mode:"fall",speed:.5},lights:[{x:-18,y:4.6,z:-10,color:15178579,intensity:12,distance:11},{x:18,y:4.6,z:10,color:15178579,intensity:12,distance:11}]},{id:"karakura",name:"Hueco Mundo",place:"PLANO ESPIRITUAL · BLEACH",style:"desert",mood:"NOITE ETERNA · OSSOS E CRISTAIS",sky:1911347,fog:1780275,fogNear:14,fogFar:52,ground:7107705,path:9081494,wall:12107188,roof:4478044,accent:6801083,plant:13868131,sun:{color:11127295,intensity:2,position:[16,22,-12]},hemi:{sky:9417416,intensity:1.5},particles:{color:8382684,count:110,size:.07,mode:"rise",speed:.35},lights:[{x:-19,y:3,z:0,color:6801083,intensity:14,distance:12},{x:19,y:3,z:0,color:6801083,intensity:14,distance:12}]},{id:"demonfall",name:"Namekusei",place:"PLANÍCIE ALIENÍGENA · DRAGON BALL",style:"alien",mood:"CÉU ESVERDEADO · ROCHAS E LAGOS",sky:9420698,fog:5077597,fogNear:24,fogFar:64,ground:5012045,path:9021547,wall:8034926,roof:4160136,accent:5224406,plant:8693108,sun:{color:15990736,intensity:3.1,position:[12,28,-6]},hemi:{sky:14217430,intensity:2.3},particles:{color:13172656,count:80,size:.08,mode:"rise",speed:.2},lights:[]},{id:"jujutsu",name:"Shibuya",place:"TÓQUIO · JUJUTSU KAISEN",style:"city",mood:"NOITE CHUVOSA · NEON E CONCRETO",sky:1448998,fog:1712688,fogNear:12,fogFar:54,ground:3160127,path:4015436,wall:5858411,roof:3423821,accent:9010378,plant:7911080,sun:{color:10466559,intensity:1.6,position:[-12,24,8]},hemi:{sky:7308456,intensity:1.4},particles:{color:11453672,count:260,size:.05,mode:"rain",speed:14},lights:[{x:-10,y:5,z:-15,color:16732072,intensity:14,distance:13},{x:10,y:5,z:15,color:5228799,intensity:14,distance:13}]}],sa=new ff(new Uint8Array([46,51,49,255,104,111,103,255,171,176,165,255,238,235,222,255]),4,1,Nn);sa.magFilter=dn;sa.minFilter=dn;sa.generateMipmaps=!1;sa.needsUpdate=!0;const hd=new Map,pd=new Map;function Ci(n){const e=new Fe(n).getHex();let t=hd.get(e);return t||(t=new xf({color:e,gradientMap:sa}),t.userData.shared=!0,hd.set(e,t)),t}function Fr(n){const e=new Fe(n).getHex();let t=pd.get(e);return t||(t=new Xn({color:e}),t.userData.shared=!0,pd.set(e,t)),t}const Df=new Xn({color:1053973,side:_n});Df.userData.shared=!0;function If(n,e=1.045){const t=[];n.traverse(i=>{i.isMesh&&!i.userData.isOutline&&!(i.material instanceof Xn)&&t.push(i)});for(const i of t){const s=new ke(i.geometry,Df);s.scale.setScalar(e),s.userData.isOutline=!0,s.raycast=()=>{},s.castShadow=!1,s.receiveShadow=!1,s.renderOrder=1,i.add(s)}return n}const Ys=40,md=31,$s={A:new U(-19,0,0),B:new U(19,0,0)},tt=84,Xv=.55;function Ut(n,e,t,i,s=0,r=0,a=0,o=!0){const l=new ke(new zt(n,e,t),Ci(i));return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function ms(n,e,t,i,s=0,r=0,a=0,o=8){const l=new ke(new fi(n,e,t,o),Ci(i));return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function Kr(n,e,t,i=0,s=0,r=0,a=4){const o=new ke(new hr(n,e,a),Ci(t));return o.position.set(i,s,r),o.castShadow=!0,o}function yi(n,e,t=0,i=0,s=0){const r=new ke(n,Fr(e));return r.position.set(t,i,s),r}function gd(n,e,t,i,s,r,a=.72){const o=new gt;o.add(Ut(e,i,t,s,0,i/2,0));const l=Math.max(.9,i*.22),c=Kr(Math.max(e,t)*a,l,r,0,i+l/2-.1,0,4);c.rotation.y=Math.PI/4,c.scale.set(1,1,Math.min(e,t)/Math.max(e,t)),o.add(c),o.add(Ut(e*.66,.08,.08,n.accent,0,Math.min(i-.2,2.1),t/2+.04,!1));for(const u of[-.28,.28]){const f=Ut(.48,.72,.045,n.plant,u*e*.65,Math.min(i-.45,1.45),t/2+.05,!1);o.add(f)}return o}const _d={walls:{big:(n,e,t,i)=>gd(n,e,t,i,n.wall,n.roof),mid:(n,e,t,i)=>{const s=new gt;return s.add(Ut(e,i,t,new Fe(n.wall).multiplyScalar(.8),0,i/2,0)),s.add(Ut(e+.2,.16,t+.2,n.accent,0,i+.08,0,!1)),s},small:(n,e,t,i)=>{const s=new gt;return s.add(Ut(e,i,t,n.wall,0,i/2,0)),s.add(Ut(e+.06,.1,t+.06,n.accent,0,i*.7,0,!1)),s}},leaf:{big:(n,e,t,i)=>{const s=gd(n,e,t,i,n.wall,n.roof,.85);return s.add(Ut(e+.5,.14,t+.5,4862758,0,i-.02,0,!1)),s},mid:(n,e,t,i)=>{const s=new gt,r=a=>s.add(Ut(.4,i,t,n.accent,a*e*.42,i/2,0));return r(-1),r(1),s.add(Ut(e*1.1,.3,t*1.2,n.accent,0,i*.95,0)),s.add(Ut(e*.95,.2,t,n.accent,0,i*.72,0)),s.add(Ut(e*.8,i*.55,t*.4,n.wall,0,i*.28,0)),s},small:(n,e,t,i)=>{const s=new gt;return s.add(ms(Math.min(e,t)/2,Math.min(e,t)/2,i,8018490,0,i/2,0,10)),s.add(ms(Math.min(e,t)/2+.03,Math.min(e,t)/2+.03,.08,n.accent,0,i*.6,0,10)),s}},desert:{big:(n,e,t,i)=>{const s=new gt;s.add(Ut(e,i,t,n.wall,0,i/2,0)),s.add(Kr(Math.min(e,t)*.62,i*.55,n.wall,0,i+i*.27,0,6));for(let r=0;r<3;r++)s.add(Ut(e+.12,.16,t+.12,n.roof,0,i*(.25+r*.25),0,!1));return s.add(yi(new co(.4),n.accent,0,i+i*.62,0)),s},mid:(n,e,t,i)=>{const s=new gt;s.add(Ut(e,i*.6,t,n.wall,0,i*.3,0));const r=Math.max(3,Math.floor(e/.9));for(let a=0;a<r;a++)s.add(Kr(.2,i*.9,n.wall,(a/(r-1)-.5)*(e-.4),i*.6+i*.3,0,5));return s},small:(n,e,t,i)=>{const s=new gt;s.add(Ut(e,i*.35,t,n.path,0,i*.18,0));const r=yi(new co(Math.min(e,t)*.42),n.accent,0,i*.5,0);return r.scale.y=1.9,s.add(r),s}},alien:{big:(n,e,t,i)=>{const s=new gt,r=Math.min(e,t)/2;s.add(ms(r,r,1.2,n.wall,0,.6,0,12));const a=new ke(new ci(r,14,9,0,Math.PI*2,0,Math.PI/2),Ci(n.wall));return a.position.y=1.2,a.scale.y=Math.max(1,i/3.2),a.castShadow=!0,s.add(a),s.add(yi(new Eo(.5,12),n.accent,0,.9,r+.02)),s},mid:(n,e,t,i)=>{const s=new gt,r=new ke(new ci(.5,12,8),Ci(n.path));return r.scale.set(e,i*1.1,t),r.position.y=i*.3,r.castShadow=!0,s.add(r),s},small:(n,e,t,i)=>{const s=new gt,r=new ke(new ci(.5,10,8),Ci(n.plant));return r.scale.set(e,i*1.4,t),r.position.y=i*.5,r.castShadow=!0,s.add(r),s}},city:{big:(n,e,t,i)=>{const s=new gt;s.add(Ut(e,i,t,n.wall,0,i/2,0)),s.add(Ut(e+.3,.3,t+.3,n.roof,0,i+.15,0,!1));const r=Math.max(2,Math.floor(i/1.6));for(let o=0;o<r;o++)for(const l of[-1,1]){const c=Ut(e*.7,.34,.04,(o+(l>0?1:0))%3===0?16771496:7311280,0,1.2+o*1.5,l*(t/2+.03),!1);c.material=Fr(c.material.color),s.add(c)}const a=yi(new zt(e*.5,.5,.1),n.accent,0,i+.8,t/2-.2);return s.add(a),s},mid:(n,e,t,i)=>{const s=new gt;return s.add(Ut(e,i,t,n.roof,0,i/2,0)),s.add(yi(new zt(e*.8,.12,.05),n.accent,0,i*.8,t/2+.03)),s},small:(n,e,t,i)=>{const s=new gt;return s.add(Ut(e,i,t,n.wall,0,i/2,0)),s.add(yi(new zt(e*.6,.1,.04),n.plant,0,i*.7,t/2+.03)),s}}};function qv(n,e,t,i){if(n==="leaf"){for(let s=0;s<14;s++){const r=s/14*Math.PI*2,a=Math.cos(r)*50+(i()-.5)*4,o=Math.sin(r)*50+(i()-.5)*4,l=new gt;l.add(ms(.3,.45,5,5061420,0,2.5,0));for(let c=0;c<3;c++)l.add(Kr(2.2-c*.4,3,c%2?3757122:4612426,0,5+c*1.3,0,7));l.position.set(a,0,o),t.add(l)}for(const s of[-11,11]){const r=ms(.075,.12,4.8,5324846,s,2.4,s<0?-7:7,8);t.add(r),t.add(yi(new zt(.6,.55,.6),15050075,s,4.6,s<0?-7:7))}}else if(n==="walls")for(const[s,r,a,o]of[[0,-42,84,1],[0,42,84,1],[-42,0,1,84],[42,0,1,84]]){const l=Math.floor(Math.max(a,o)/3);for(let c=0;c<l;c++){const u=-Math.max(a,o)/2+(c+.5)*(Math.max(a,o)/l);t.add(Ut(1.3,.9,1.3,e.wall,a>o?u:s,4.85,a>o?r:u))}}else if(n==="desert"){for(let r=0;r<16;r++){const a=r/16*Math.PI*2,o=Kr(1.4+i()*1.6,9+i()*9,9278863,Math.cos(a)*(36+i()*6),5,Math.sin(a)*(36+i()*6),5);t.add(o)}const s=yi(new ci(5,16,12),14674431,-30,38,-40);s.material=Fr(14674431),t.add(s)}else if(n==="alien"){for(let s=0;s<12;s++){const r=s/12*Math.PI*2+i(),a=ms(1.2+i(),2+i()*1.5,12+i()*10,6983522,Math.cos(r)*(36+i()*5),7,Math.sin(r)*(36+i()*5),9);t.add(a)}for(const[s,r]of[[-6,-17],[7,18]]){const a=new ke(new Eo(3.2,24),Fr(5224406));a.rotation.x=-Math.PI/2,a.position.set(s,-.09,r),t.add(a)}}else if(n==="city"){for(let s=-1;s<=1;s+=2)for(let r=-4;r<=4;r++){const a=new ke(new Ss(.7,5),Fr(14146528));a.rotation.x=-Math.PI/2,a.position.set(r*1.3,-.1,s*11),t.add(a)}for(const[s,r,a]of[[-6,-10,16732072],[6,10,5228799]])t.add(ms(.1,.12,5,2106924,s,2.5,r,6)),t.add(yi(new zt(.9,.4,.2),a,s,5,r))}}function Yv(n,{seed:e=1,quality:t="medium",reducedMotion:i=!1}={}){const s=zv(e^n.id.length*7919),r=_d[n.style]?n.style:"walls",a=_d[r],o=new gt;o.name=`mundo-${n.id}`;const l=[],c=new Int16Array(tt*tt),u=[{x0:-41,x1:-22,z0:-12,z1:12},{x0:22,x1:41,z0:-12,z1:12}],f=(N,v)=>{const k=Math.max(0,Math.floor(N.minX-v+tt/2)),V=Math.min(tt-1,Math.floor(N.maxX+v+tt/2)),oe=Math.max(0,Math.floor(N.minZ-v+tt/2)),ie=Math.min(tt-1,Math.floor(N.maxZ+v+tt/2));return[k,V,oe,ie]},h=(N,v)=>{const[k,V,oe,ie]=f(N,Xv);for(let he=oe;he<=ie;he++)for(let X=k;X<=V;X++)c[he*tt+X]+=v},p=[[-md,0],[md,0],[$s.A.x,0],[$s.B.x,0],[0,16],[0,-16]],_=()=>{const N=new Uint8Array(tt*tt),v=(p[0][1]+tt/2)*tt+Math.floor(p[0][0]+tt/2),k=[v];for(N[v]=1;k.length;){const V=k.pop(),oe=V%tt,ie=(V-oe)/tt;for(const[he,X]of[[1,0],[-1,0],[0,1],[0,-1]]){const K=oe+he,fe=ie+X;if(K<1||fe<1||K>=tt-1||fe>=tt-1)continue;const ge=fe*tt+K;N[ge]||c[ge]>0||(N[ge]=1,k.push(ge))}}return p.every(([V,oe])=>N[Math.floor(oe+tt/2)*tt+Math.floor(V+tt/2)])},M=new Map,m=(N,v)=>{const k=wn(Math.floor(N+tt/2),1,tt-2),oe=wn(Math.floor(v+tt/2),1,tt-2)*tt+k;let ie=M.get(oe);if(ie)return ie;ie=new Int16Array(tt*tt).fill(-1);const he=[oe];ie[oe]=0;for(let X=0;X<he.length;X++){const K=he[X],fe=K%tt,ge=(K-fe)/tt;for(const[ye,Ae]of[[1,0],[-1,0],[0,1],[0,-1]]){const We=fe+ye,C=ge+Ae;if(We<1||C<1||We>=tt-1||C>=tt-1)continue;const $e=C*tt+We;ie[$e]!==-1||c[$e]>0||(ie[$e]=ie[K]+1,he.push($e))}}return M.size>=32&&M.delete(M.keys().next().value),M.set(oe,ie),ie},d=(N,v,k,V)=>{for(const ie of u)if(N+k/2>ie.x0&&N-k/2<ie.x1&&v+V/2>ie.z0&&v-V/2<ie.z1)return!1;for(const ie of Object.values($s)){const he=wn(ie.x,N-k/2,N+k/2),X=wn(ie.z,v-V/2,v+V/2);if(Math.hypot(he-ie.x,X-ie.z)<3.4)return!1}for(const ie of l)if(N+k/2+1.4>ie.minX&&N-k/2-1.4<ie.maxX&&v+V/2+1.4>ie.minZ&&v-V/2-1.4<ie.maxZ)return!1;return Math.abs(N)+k/2<Ys-.4&&Math.abs(v)+V/2<Ys-.4},w=(N,v,k,V,oe,ie)=>{if(!d(N,v,k,V))return!1;const he={minX:N-k/2,maxX:N+k/2,minZ:v-V/2,maxZ:v+V/2,height:oe};if(h(he,1),!_())return h(he,-1),!1;l.push(he);const X=a[ie](n,k,V,oe,s);return X.position.set(N,0,v),o.add(X),!0},T=(N,v,k,V,oe)=>{let ie=0;for(let he=0;he<N*14&&ie<N;he++){const X=V[0]+s()*(V[1]-V[0]),K=V[0]+s()*(V[1]-V[0]),fe=oe[0]+s()*(oe[1]-oe[0]),ge=k.x0+s()*(k.x1-k.x0),ye=k.z0+s()*(k.z1-k.z0);w(ge,ye,X,K,fe,v)&&ie++}return ie},S=new ke(new Ss(110,110),Ci(n.ground));S.rotation.x=-Math.PI/2,S.position.y=-.12,S.receiveShadow=!0,o.add(S);const D=new ke(new Ss(38,10),Ci(n.path));D.rotation.x=-Math.PI/2,D.position.y=-.105,D.receiveShadow=!0,o.add(D);const L=new Fe(n.wall).multiplyScalar(.76),O=r==="walls"?6.2:4.4;for(const[N,v,k,V]of[[0,-42,84,1],[0,42,84,1],[-42,0,1,84],[42,0,1,84]])o.add(Ut(k,O,V,L,N,O/2,v));const I=14+Math.floor(s()*7);T(Math.ceil(I/2),"big",{x0:-37,x1:37,z0:10,z1:37},[3.4,5.4],[3.4,r==="city"?12:7]),T(Math.floor(I/2),"big",{x0:-37,x1:37,z0:-37,z1:-10},[3.4,5.4],[3.4,r==="city"?12:7]),T(8+Math.floor(s()*4),"mid",{x0:-14,x1:14,z0:-22,z1:22},[1.6,5.8],[1.8,3.6]);for(const N of Object.values($s))T(5+Math.floor(s()*4),"small",{x0:N.x-11,x1:N.x+11,z0:-11,z1:11},[1.5,2.4],[1.2,1.8]);qv(r,n,o,s);for(const N of["A","B"]){const v=$s[N],k=new ke(new bo(2.7,2.84,48),new Xn({color:N==="A"?n.accent:n.plant,transparent:!0,opacity:.75,side:ln}));if(k.rotation.x=-Math.PI/2,k.position.set(v.x,.025,v.z),o.add(k),typeof document>"u")continue;const V=document.createElement("canvas");V.width=128,V.height=128;const oe=V.getContext("2d");oe.fillStyle="rgba(12,15,15,.72)",oe.fillRect(0,0,128,128),oe.strokeStyle=`#${new Fe(N==="A"?n.accent:n.plant).getHexString()}`,oe.lineWidth=5,oe.strokeRect(6,6,116,116),oe.fillStyle="#f0ede3",oe.font="bold 76px sans-serif",oe.textAlign="center",oe.textBaseline="middle",oe.fillText(N,64,68);const ie=new lc(new ao({map:new gf(V),transparent:!0,depthTest:!1}));ie.scale.set(2.2,2.2,1),ie.position.set(v.x,3.5,v.z),ie.userData.siteMarker=!0,o.add(ie)}const y=new uo(n.hemi.sky,n.ground,n.hemi.intensity);o.add(y);const g=new Yr(n.sun.color,n.sun.intensity);g.position.set(...n.sun.position),g.castShadow=!0,g.shadow.camera.left=-52,g.shadow.camera.right=52,g.shadow.camera.top=52,g.shadow.camera.bottom=-52,g.shadow.bias=-4e-4,o.add(g);const B=n.lights.map(N=>{const v=new yf(N.color,N.intensity,N.distance,1.6);return v.position.set(N.x,N.y,N.z),v.userData.base=N.intensity,v.userData.phase=s()*6,o.add(v),v}),z=n.particles;let H=null,te=null;if(z){const N=z.count,v=new Float32Array(N*(z.mode==="rain"?6:3));te=new Float32Array(N*3);for(let V=0;V<N;V++)te[V*3]=(s()-.5)*60,te[V*3+1]=s()*12,te[V*3+2]=(s()-.5)*60;const k=new Vt;k.setAttribute("position",new bn(v,3)),z.mode==="rain"?H=new yp(k,new hf({color:z.color,transparent:!0,opacity:.35,depthWrite:!1})):H=new mf(k,new pf({color:z.color,size:z.size*2.2,transparent:!0,opacity:.75,depthWrite:!1,sizeAttenuation:!0,blending:ri})),H.frustumCulled=!1,o.add(H)}let J=0,se=i;function ue(){if(!H)return;const N=H.geometry.attributes.position.array,v=z.mode==="rain";for(let k=0;k<z.count;k++){const V=te[k*3],oe=te[k*3+1],ie=te[k*3+2];v?N.set([V,oe,ie,V-.05,oe+.6,ie],k*6):(N[k*3]=V+Math.sin(J*.4+k)*.4,N[k*3+1]=oe,N[k*3+2]=ie)}H.geometry.attributes.position.needsUpdate=!0}ue();const ne={map:n,seed:e,group:o,sun:g,colliders:l,sites:$s,get reducedMotion(){return se},setReducedMotion(N){se=!!N},setQuality(N){const v={high:[!0,1536],medium:[!0,1024],low:[!1,512]}[N]??[!0,1024];g.castShadow=v[0],g.shadow.mapSize.set(v[1],v[1]),g.shadow.map&&(g.shadow.map.dispose(),g.shadow.map=null)},update(N){J+=N;for(const k of B)k.intensity=k.userData.base*(se?1:.9+Math.sin(J*3+k.userData.phase)*.1);if(!H||se)return;const v=z.mode==="rain";for(let k=0;k<z.count;k++){let V=te[k*3+1];z.mode==="fall"||v?V-=z.speed*N:V+=z.speed*N,V<0&&(V+=12),V>12&&(V-=12),te[k*3+1]=V}ue()},resolveMove(N,v=.48){N.x=wn(N.x,-Ys,Ys),N.z=wn(N.z,-Ys,Ys);for(let k=0;k<2;k++)for(const V of l){const oe=V.minX-v,ie=V.maxX+v,he=V.minZ-v,X=V.maxZ+v;if(N.x>oe&&N.x<ie&&N.z>he&&N.z<X){const K=Math.min(N.x-oe,ie-N.x),fe=Math.min(N.z-he,X-N.z);K<fe?N.x+=N.x>(V.minX+V.maxX)/2?K:-K:N.z+=N.z>(V.minZ+V.maxZ)/2?fe:-fe}}return N},stepToward(N,v,k,V){const oe=m(v,k),ie=wn(Math.floor(N.x+tt/2),1,tt-2),he=wn(Math.floor(N.z+tt/2),1,tt-2),X=oe[he*tt+ie];if(X===0)return!1;let K=X>=0?X:1/0,fe=-1,ge=-1;for(const[ye,Ae]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const We=ie+ye,C=he+Ae;if(We<1||C<1||We>=tt-1||C>=tt-1)continue;const $e=oe[C*tt+We];$e<0||$e>=K||ye!==0&&Ae!==0&&(c[he*tt+We]>0||c[C*tt+ie]>0)||(K=$e,fe=We,ge=C)}return fe<0?!1:(V.x=fe-tt/2+.5,V.z=ge-tt/2+.5,!0)},rayDistance(N,v,k){let V=1/0;if(v.y<-1e-5){const oe=(-.12-N.y)/v.y;oe>0&&(V=oe)}for(const oe of l){let ie=0,he=V;const X=[[N.x,v.x,oe.minX,oe.maxX],[N.y,v.y,0,oe.height],[N.z,v.z,oe.minZ,oe.maxZ]];let K=!0;for(const[fe,ge,ye,Ae]of X)if(Math.abs(ge)<1e-8){if(fe<ye||fe>Ae){K=!1;break}}else{let We=(ye-fe)/ge,C=(Ae-fe)/ge;if(We>C&&([We,C]=[C,We]),ie=Math.max(ie,We),he=Math.min(he,C),ie>he){K=!1;break}}K&&ie<V&&(V=ie)}return V<=k?V:1/0},segmentBlocked(N,v){const k=v.x-N.x,V=v.y-N.y,oe=v.z-N.z,ie=Math.hypot(k,V,oe);if(ie<.001)return!1;const he=new U(k/ie,V/ie,oe/ie);return ne.rayDistance(N,he,ie-.45)!==1/0},dispose(){o.parent?.remove(o),o.traverse(N=>{(N.isMesh||N.isPoints||N.isLineSegments)&&(N.geometry?.dispose(),N.material&&!N.material.userData?.shared&&N.material.dispose?.()),N.isSprite&&(N.material.map?.dispose(),N.material.dispose()),N.isLight&&N.shadow?.map&&N.shadow.map.dispose()})}};return ne.setQuality(t),ne}const vd=[14728096,13212280,10316618,15782584,8015671,14199178],xd=["spiky","topknot","sweep","ponytail","bandana","hood"],Md=["scarf","cape","pauldrons","visor","backpack","belt"],Vi={ally:7588790,enemy:15562841},yd=new Map;function ra(n,e){let t=yd.get(n);return t||(t=e(),yd.set(n,t)),t}const js=(n,e)=>ra(`cap:${n}:${e}`,()=>new gs(n,e,3,8)),pn=(n,e,t)=>ra(`box:${n}:${e}:${t}`,()=>new zt(n,e,t)),jn=n=>ra(`sph:${n}`,()=>new ci(n,12,9)),Uf=(n,e,t=6)=>ra(`cone:${n}:${e}:${t}`,()=>new hr(n,e,t)),Or=(n,e,t)=>ra(`cyl:${n}:${e}:${t}`,()=>new fi(n,e,t,10));function rt(n,e,t,i,s={}){const r=new ke(n,Ci(e));return i&&r.position.set(...i),r.castShadow=s.castShadow??!0,s.rotation&&r.rotation.set(...s.rotation),s.scale&&r.scale.set(...s.scale),t?.add(r),r}function ni(n,e,t,i){const s=new Xt;return s.position.set(e,t,i),n.add(s),s}function $v(n){const e=new gt,t=2304812,i=9280152;if(n==="knife")rt(Or(.03,.035,.16),t,e,[0,0,0],{rotation:[Math.PI/2,0,0]}),rt(pn(.14,.03,.04),i,e,[0,0,.09]),rt(Uf(.05,.38,4),12636364,e,[0,0,.3],{rotation:[Math.PI/2,0,0]});else if(n==="compact")rt(pn(.08,.1,.34),t,e,[0,.02,.12]),rt(pn(.07,.16,.08),t,e,[0,-.08,.03],{rotation:[-.2,0,0]});else{const s=n==="sniper"?.95:.7;rt(pn(.1,.12,s),t,e,[0,.02,s/2-.1]),rt(Or(.025,.025,.3),i,e,[0,.03,s-.05],{rotation:[Math.PI/2,0,0]}),rt(pn(.08,.2,.1),t,e,[0,-.13,.05],{rotation:[-.25,0,0]}),rt(pn(.09,.1,.2),t,e,[0,-.02,-.18]),n==="sniper"&&rt(Or(.04,.04,.24),5076339,e,[0,.12,.25],{rotation:[Math.PI/2,0,0]})}return If(e,1.08),e}function jv(n,{ally:e=!0}={}){const t=kv(n.id??n.name??"agente"),i=xd[t%xd.length],s=Md[(t>>>3)%Md.length],r=vd[(t>>>6)%vd.length],a=.96+(t>>>9)%9*.0125,o=.34+(t>>>12)%5*.012,l=new Fe(n.color).lerp(new Fe(2502703),.55),c=new Fe(n.color),u=2041897,f=new gt;f.userData.agent=n;const h=new gt;h.scale.setScalar(a),f.add(h);const p=ni(h,0,1,0);rt(pn(.42,.2,.26),u,p,[0,0,0]);const _=ni(p,0,.08,0);rt(js(.22,.28),l,_,[0,.27,0],{scale:[1.12,1,.78]}),rt(pn(.46,.34,.1),c,_,[0,.38,.16]);const M=rt(jn(.055),e?Vi.ally:Vi.enemy,_,[0,.38,.23],{castShadow:!1});M.material=new Xn({color:e?Vi.ally:Vi.enemy});const m=ni(_,0,.58,0);rt(Or(.07,.08,.1),r,m,[0,.03,0]);const d=ni(m,0,.2,0),w=rt(jn(.21),r,d,[0,0,0],{scale:[.9,1.1,.94]});w.name="head";for(const N of[-.075,.075])rt(pn(.04,.03,.02),1777184,d,[N,.01,.19],{castShadow:!1});const T=new Fe(n.color).lerp(new Fe(2103832),t%3*.25);if(i==="spiky"){rt(jn(.225),T,d,[0,.07,-.02],{scale:[1,.62,1.02]});for(const[N,v]of[[-.13,-.5],[0,0],[.13,.5]])rt(Uf(.1,.3,6),T,d,[N,.23,-.02],{rotation:[0,0,v]})}else i==="topknot"?(rt(jn(.225),T,d,[0,.07,-.02],{scale:[1,.6,1.02]}),rt(jn(.095),T,d,[0,.27,-.04])):i==="sweep"?(rt(jn(.23),T,d,[0,.06,-.03],{scale:[1.02,.7,1.05]}),rt(pn(.3,.14,.08),T,d,[.05,.12,.17],{rotation:[.3,0,-.2]})):i==="ponytail"?(rt(jn(.225),T,d,[0,.07,-.02],{scale:[1,.62,1.02]}),rt(js(.06,.3),T,d,[0,-.02,-.26],{rotation:[.5,0,0]})):i==="bandana"?rt(pn(.42,.08,.4),s==="visor"?2832957:c,d,[0,.1,-.01]):rt(jn(.25),l,d,[0,.05,-.03],{scale:[1,.95,1.05]});s==="visor"&&(rt(pn(.34,.08,.08),5231298,d,[0,.03,.18],{castShadow:!1}).material=new Xn({color:5231298})),s==="scarf"&&rt(Or(.17,.2,.14),10895159,m,[0,0,0]),s==="cape"&&rt(pn(.5,.6,.05),c,_,[0,.3,-.2],{rotation:[.12,0,0]}),s==="backpack"&&rt(pn(.34,.4,.16),u,_,[0,.3,-.22]),s==="belt"&&rt(pn(.46,.09,.3),3813924,p,[0,.04,0]);const S=N=>{const v=ni(_,N*o*1.45,.5,0);s==="pauldrons"?rt(jn(.15),c,v,[0,.04,0],{scale:[1.15,.8,1]}):rt(jn(.11),c,v,[0,0,0]),rt(js(.075,.26),l,v,[0,-.2,0]);const k=ni(v,0,-.38,0);rt(js(.065,.24),l,k,[0,-.17,0]);const V=ni(k,0,-.36,0);return rt(jn(.07),r,V,[0,0,0]),{shoulder:v,elbow:k,hand:V}},D=S(-1),L=S(1),O=N=>{const v=ni(p,N*.14,-.04,0);rt(js(.1,.3),u,v,[0,-.24,0]);const k=ni(v,0,-.47,0);rt(js(.085,.28),l,k,[0,-.22,0]);const V=ni(k,0,-.45,0);return rt(pn(.14,.09,.3),u,V,[0,-.01,.07]),{thigh:v,knee:k,ankle:V}},I=O(-1),y=O(1);If(h);let g=null,B=null;const z={phase:Math.random()*6,recoil:0,abilityT:0,hitT:0,deathT:-1,deathDone:!1,bob:0},H={leanX:0,armLx:0,armRx:0,armLy:0,armRy:0,elbowL:0,elbowR:0};function te(N){B&&(L.hand.remove(B),B=null),g=N??null,g&&(B=$v(g),L.hand.add(B))}function J(N,v={}){const{speed:k=0,aiming:V=!1,alive:oe=!0,slowed:ie=!1,dashing:he=!1}=v;if(z.deathT>=0){z.deathT=Math.min(1,z.deathT+N/.7);const ze=1-Math.pow(1-z.deathT,3);h.rotation.x=-ze*(Math.PI/2-.08),h.position.y=(1-ze)*0+ze*.16,D.shoulder.rotation.x=Dn(D.shoulder.rotation.x,-.5,8,N),L.shoulder.rotation.x=Dn(L.shoulder.rotation.x,-.3,8,N),z.deathT>=1&&(z.deathDone=!0);return}if(!oe)return;const X=wn(k,0,1),K=(3.2+X*7.5)*(ie?.6:1)*(he?1.4:1);z.phase+=N*K*(X>.02?1:0),z.recoil=Math.max(0,z.recoil-N*6),z.abilityT=Math.max(0,z.abilityT-N),z.hitT=Math.max(0,z.hitT-N*4),z.bob+=N;const fe=Math.sin(z.phase)*X,ge=.85;I.thigh.rotation.x=Dn(I.thigh.rotation.x,fe*ge,18,N),y.thigh.rotation.x=Dn(y.thigh.rotation.x,-fe*ge,18,N),I.knee.rotation.x=Dn(I.knee.rotation.x,Math.max(0,Math.sin(z.phase-1.3))*1.15*X,18,N),y.knee.rotation.x=Dn(y.knee.rotation.x,Math.max(0,Math.sin(z.phase+Math.PI-1.3))*1.15*X,18,N);const ye=Math.sin(z.bob*2.2)*.012,Ae=g==="rifle"||g==="sniper";let We=X*.14+(he?.25:0)-z.recoil*.05-z.hitT*.22,C=V||z.recoil>.05||z.abilityT>0?1:0;g==="knife"&&(C=0);let $e,Ce,Re,Me,nt,xe;z.abilityT>0?($e=-2.5,Ce=-2.5,Re=.25,Me=-.25,nt=-.2,xe=-.2):g&&g!=="knife"?C?(Ce=-1.4+z.recoil*.25,Me=Ae?-.18:0,xe=Ae?-.2:-.1,$e=Ae?-1.3:-1.4,Re=Ae?.55:0,nt=Ae?-.5:-.1):(Ce=-.55-fe*.15,Me=-.1,xe=-.9,$e=Ae?-.7:fe*.8,Re=Ae?.5:0,nt=Ae?-1:-.25):g==="knife"?(Ce=-.9+(z.recoil>0?-.8:0),Me=0,xe=-.8,$e=fe*.9,Re=0,nt=-.3):($e=fe*.9,Ce=-fe*.9,Re=0,Me=0,nt=-.25,xe=-.25),H.leanX=Dn(H.leanX,We,12,N),H.armLx=Dn(H.armLx,$e,14,N),H.armRx=Dn(H.armRx,Ce,14,N),H.armLy=Dn(H.armLy,Re,14,N),H.armRy=Dn(H.armRy,Me,14,N),H.elbowL=Dn(H.elbowL,nt,14,N),H.elbowR=Dn(H.elbowR,xe,14,N),_.rotation.x=H.leanX,D.shoulder.rotation.set(H.armLx,H.armLy,0),L.shoulder.rotation.set(H.armRx,H.armRy,0),D.elbow.rotation.x=H.elbowL,L.elbow.rotation.x=H.elbowR,d.rotation.x=-H.leanX*.6,h.position.y=Math.abs(Math.sin(z.phase))*.045*X+ye,h.rotation.x=0,_.rotation.y=Math.sin(z.phase)*.12*X}function se(N){N==="fire"?z.recoil=1:N==="ability"?z.abilityT=.55:N==="hit"?z.hitT=1:N==="death"?(z.deathT=0,z.deathDone=!1):N==="spawn"&&(z.deathT=-1,z.deathDone=!1,z.recoil=0,z.abilityT=0,z.hitT=0,h.rotation.x=0,h.position.y=0)}function ue(N){M.material.color.setHex(N?Vi.ally:Vi.enemy)}function ne(){f.traverse(N=>{N.isMesh&&N.material?.isMeshBasicMaterial&&N.material.color&&!N.userData.isOutline&&N.material.dispose()}),f.parent?.remove(f)}return te("compact"),{group:f,update:J,play:se,setWeapon:te,setAllyColor:ue,dispose:ne,get isDeathFinished(){return z.deathDone}}}const fc="anime-strike-settings",Kv={graphics:"medium",sensitivity:1,master:.8,sfx:1,music:.35,muted:!1,reduceMotion:!1,highContrast:!1,colorblind:"none",uiScale:1,crosshairColor:"#f7f6e8",crosshairSize:1,showHints:!0},Ht={...Kv},hc=new Set,Sd={none:{ally:7588790,enemy:15562841,cssAlly:"#70b8a4",cssEnemy:"#ef704a"},deuteranopia:{ally:4891647,enemy:16756736,cssAlly:"#4aa3ff",cssEnemy:"#ffb000"},tritanopia:{ally:3065014,enemy:16735631,cssAlly:"#2ec4b6",cssEnemy:"#ff5d8f"}};function Zv(){try{const n=JSON.parse(localStorage.getItem(fc)??"null");if(n&&typeof n=="object")Object.assign(Ht,Nf(n));else{const e=localStorage.getItem("anime-strike-graphics"),t=Number(localStorage.getItem("anime-strike-sensitivity"));["low","medium","high"].includes(e)&&(Ht.graphics=e),t>=.25&&t<=1.5&&(Ht.sensitivity=t)}}catch{}return typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&!localStorage.getItem(fc)&&(Ht.reduceMotion=!0),Ht}function Nf(n){const e={},t=(i,s,r)=>{Number.isFinite(n[i])&&(e[i]=Math.min(r,Math.max(s,n[i])))};["low","medium","high"].includes(n.graphics)&&(e.graphics=n.graphics),t("sensitivity",.25,1.5),t("master",0,1),t("sfx",0,1),t("music",0,1),t("uiScale",.85,1.3),t("crosshairSize",.6,2);for(const i of["muted","reduceMotion","highContrast","showHints"])typeof n[i]=="boolean"&&(e[i]=n[i]);return["none","deuteranopia","tritanopia"].includes(n.colorblind)&&(e.colorblind=n.colorblind),typeof n.crosshairColor=="string"&&/^#[0-9a-f]{6}$/i.test(n.crosshairColor)&&(e.crosshairColor=n.crosshairColor),e}function Jv(){try{localStorage.setItem(fc,JSON.stringify(Ht))}catch{}}function Qv(n,e){Object.assign(Ht,Nf({...Ht,[n]:e})),Ff(),Jv()}function ex(n){return hc.add(n),()=>hc.delete(n)}function Ff(){const n=document.documentElement;n.classList.toggle("reduce-motion",Ht.reduceMotion),n.classList.toggle("high-contrast",Ht.highContrast),n.dataset.colorblind=Ht.colorblind,n.style.setProperty("--ui-scale",String(Ht.uiScale)),n.style.setProperty("--xh-color",Ht.crosshairColor),n.style.setProperty("--xh-size",String(Ht.crosshairSize));const e=Sd[Ht.colorblind]??Sd.none;Vi.ally=e.ally,Vi.enemy=e.enemy,n.style.setProperty("--orange",e.cssEnemy),n.style.setProperty("--teal",e.cssAlly);for(const t of hc)t(Ht)}const Qs=[{id:"naruto",name:"Naruto",anime:"NARUTO",role:"Duelista",ability:"Kage Bunshin",detail:"Avanço veloz e clones que confundem a equipe rival.",mark:"螺",color:15764035,kind:"dash"},{id:"gojo",name:"Gojo Satoru",anime:"JUJUTSU KAISEN",role:"Controlador",ability:"Vazio Ilimitado",detail:"Uma zona de energia desacelera inimigos próximos.",mark:"無",color:8440267,kind:"slow"},{id:"mikasa",name:"Mikasa",anime:"ATTACK ON TITAN",role:"Duelista",ability:"Equipamento 3D",detail:"Um impulso aéreo reposiciona você em um instante.",mark:"進",color:11754569,kind:"dash"},{id:"tanjiro",name:"Tanjiro",anime:"DEMON SLAYER",role:"Sentinela",ability:"Respiração da Água",detail:"Recupera parte da vida e lança um corte de água.",mark:"水",color:5548713,kind:"heal"},{id:"zenitsu",name:"Zenitsu",anime:"DEMON SLAYER",role:"Duelista",ability:"Trovão e Relâmpago",detail:"Uma investida elétrica danifica rivais no caminho.",mark:"雷",color:14990675,kind:"slash"},{id:"kakashi",name:"Kakashi",anime:"NARUTO",role:"Iniciador",ability:"Chidori",detail:"Uma investida perfurante atinge o alvo à frente.",mark:"雷",color:9082275,kind:"slash"},{id:"itachi",name:"Itachi",anime:"NARUTO",role:"Controlador",ability:"Tsukuyomi",detail:"Um pulso de genjutsu paralisa inimigos próximos.",mark:"月",color:10963782,kind:"slow"},{id:"luffy",name:"Luffy",anime:"ONE PIECE",role:"Duelista",ability:"Gomu Gomu no Pistol",detail:"Um soco de longo alcance atinge o primeiro rival.",mark:"麦",color:14700101,kind:"beam"},{id:"ichigo",name:"Ichigo",anime:"BLEACH",role:"Duelista",ability:"Getsuga Tenshō",detail:"Uma lâmina de energia atravessa a linha de tiro.",mark:"月",color:15259044,kind:"beam"},{id:"levi",name:"Levi Ackerman",anime:"ATTACK ON TITAN",role:"Duelista",ability:"Corte Giratório",detail:"Gira em alta velocidade, ferindo inimigos ao redor.",mark:"兵",color:7965558,kind:"spin"},{id:"sasuke",name:"Sasuke Uchiha",anime:"NARUTO",role:"Duelista",ability:"Chidori Nagashi",detail:"Uma descarga elétrica atinge rivais na linha de frente.",mark:"写",color:7242918,kind:"slash"},{id:"nezuko",name:"Nezuko",anime:"DEMON SLAYER",role:"Sentinela",ability:"Explosão de Sangue",detail:"Recupera aliados próximos e espalha uma onda ardente.",mark:"禰",color:13003913,kind:"heal"},{id:"rengoku",name:"Rengoku",anime:"DEMON SLAYER",role:"Iniciador",ability:"Nona Forma: Rengoku",detail:"Um corte de fogo avança pela linha de mira.",mark:"炎",color:15043384,kind:"beam"},{id:"zoro",name:"Roronoa Zoro",anime:"ONE PIECE",role:"Duelista",ability:"Oni Giri",detail:"Um avanço de três lâminas atinge o alvo mais próximo.",mark:"刀",color:6726526,kind:"slash"},{id:"goku",name:"Goku",anime:"DRAGON BALL",role:"Duelista",ability:"Kamehameha",detail:"Uma rajada de energia alcança oponentes distantes.",mark:"亀",color:5541085,kind:"beam"}],Wc=hv.items,jt=Rf.items.filter(n=>n.slot!=="melee"),$a=Rf.items.find(n=>n.slot==="melee"),F=Object.fromEntries(["world","lobby","lobby-layout","menu-nav","modes-screen","mode-grid","party-invite","queue-status","queue-description","queue-timer","queue-cancel","back-to-modes","agents-screen","agent-gallery-host","agent-selection-block","agent-lore-title","agent-lore-copy","agent-stat-health","agent-stat-mobility","agent-stat-utility","maps-screen","map-gallery","map-regenerate","profile-screen","profile-screen-name","profile-avatar","profile-level","profile-xp-fill","profile-xp-label","profile-kills","profile-wins","profile-matches","profile-rounds","profile-last-match","profile-edit","credits-screen","credits-value","buy-open","buy-modal","buy-close","buy-clock","buy-credits","buy-items","buy-rebuy","buy-done","hud","agent-grid","agent-detail","selected-agent-tag","map-select","map-preview","preview-map-name","deploy-button","agent-preview","arsenal-preview","attack-score","defend-score","round-clock","round-phase","health-value","health-fill","armor-value","ammo-value","ammo-reserve","weapon-category","weapon-slot-label","weapon-hud-name","ability-name","ability-cooldown","team-rail-left","team-rail-right","player-agent","crosshair","center-message","kill-feed","interaction","interaction-text","interaction-percent","interaction-fill","objective-status","bottom-objective","objective-marker","pause-button","pause-modal","resume-button","menu-button","round-modal","round-title","round-description","round-countdown","round-kicker","next-round-button","round-menu-button","toast","touch-controls","move-pad","move-thumb","profile-gate","profile-form","profile-input","profile-name","profile-open","settings-open","settings-modal","graphics-quality","mouse-sensitivity","sensitivity-value","arsenal-modal","arsenal-open","arsenal-options","selected-weapon-name","arsenal-confirm"].map(n=>[n.replace(/-([a-z])/g,(e,t)=>t.toUpperCase()),document.getElementById(n)])),Hn=new fo({canvas:F.world,antialias:!0,powerPreference:"high-performance"});Hn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Hn.setSize(window.innerWidth,window.innerHeight);Hn.shadowMap.enabled=!0;Hn.shadowMap.type=Od;Hn.outputColorSpace=Sn;Hn.toneMapping=xo;Hn.toneMappingExposure=1.15;const Un=new so,Je=new gn(74,window.innerWidth/window.innerHeight,.08,190);Je.rotation.order="YXZ";Un.add(Je);const Jt=Cv(),ji=Hv(Hn,Un,Je),sn=Wv(Un),tx=()=>{Jt.unlock(),Jt.music(Mt?"match":"menu")};["pointerdown","keydown"].forEach(n=>window.addEventListener(n,tx,{once:!0}));document.addEventListener("click",n=>{n.target.closest("button, .mode-card, .agent-card, .map-card")&&Jt.sfx("ui-click")});const Ed=new Sf,on=new Rp,Nt=[],zn=new Set,ho=new Le,Zn=new Le,po={A:new U(-19,0,0),B:new U(19,0,0)};let je=Qs[0];const aa=new ff(new Uint8Array([46,51,49,255,104,111,103,255,171,176,165,255,238,235,222,255]),4,1,Nn);aa.magFilter=dn;aa.minFilter=dn;aa.generateMipmaps=!1;aa.needsUpdate=!0;let Wn=jr[0],kt=jt.find(n=>n.id==="sidearm-pistol")??jt[0],_s=kt,Dr=2,Of=2,vs="",Ti="medium",xs=1,mo=null,go=null,Ks=null,Zs=null,Kt=null,Gi=null,pc="attack",Wt="attack",mc=[],Ct=null,cr=null,mn=null,Xc=!1,Mt=!1,Gt=!1,ml=!1,ei=!1,bs=!1,Ir=!1,Pi=0,_o=0,Mi=0,Ze="lobby",An=95,Ts=40,si=1,Pt={attack:0,defend:0},Ki=0,Jn=0,Zr=100,ur=50,Di=25,ws=kt.reserve,Jr=0,En=0,ja=0,gl=0,gc=null,ka=null,ds=null,Qr=!1,Zt={kills:0,wins:0,matches:0,rounds:0,lastMatch:""},Qn=null,_c=1,ct=Hc(),Br=0,Ao=!1,vc="all",Ms=!1,xc=Wc.find(n=>n.id==="quick"),Ka=null,Za=null,bd=0;const nx=document.querySelector(".setup-panel"),ix=document.querySelector(".setup-row"),_r=yo.clamp,Si=(n,e)=>n+Math.random()*(e-n),cn=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Bf=n=>n==="attack"?"TR":"CT";function sx(){F.agentGrid.innerHTML=Qs.map((n,e)=>`<button class="agent-card${e===0?" selected":""}" type="button" role="option" aria-selected="${e===0}" data-id="${n.id}" data-mark="${n.mark}" style="--agent-hue:${new Fe(n.color).getHSL({}).h*360}"><span class="agent-name">${n.name}</span></button>`).join(""),F.mapSelect.innerHTML=jr.map(n=>`<option value="${n.id}">${n.name} — ${n.place.split("·")[0].trim()}</option>`).join(""),document.getElementById("roster-count").textContent=`${Qs.length} AGENTES DISPONÍVEIS`,Mc(),Hf(),qc(),Ro(),kf(),Ja(),er(),F.agentGrid.addEventListener("click",n=>{const e=n.target.closest(".agent-card");e&&(je=Qs.find(t=>t.id===e.dataset.id)??Qs[0],F.agentGrid.querySelectorAll(".agent-card").forEach(t=>{const i=t===e;t.classList.toggle("selected",i),t.setAttribute("aria-selected",String(i))}),Mc())}),F.mapSelect.addEventListener("change",()=>{wd(F.mapSelect.value)}),F.mapGallery.addEventListener("click",n=>{const e=n.target.closest("[data-map-id]");e&&wd(e.dataset.mapId)}),F.mapRegenerate.addEventListener("click",()=>{_c=(_c*1103515245+12345)%2147483647,Co(Wn),$t("LAYOUT RECONFIGURADO")}),F.modeGrid.addEventListener("click",n=>{const e=n.target.closest("[data-mode-id]");if(!e)return;const t=Wc.find(i=>i.id===e.dataset.modeId);if(!t?.available){$t(t?.lockReason??"ESTE MODO ESTÁ EM PREPARAÇÃO");return}xc=t,ax(t)}),F.queueCancel.addEventListener("click",yc),F.partyInvite.addEventListener("click",()=>$t("BOT TÁTICO ADICIONADO AO GRUPO LOCAL")),F.backToModes.addEventListener("click",()=>vo("play")),F.menuNav.addEventListener("click",n=>{const e=n.target.closest("[data-menu-screen], [data-menu-action]");e&&(F.menuNav.querySelectorAll(".menu-nav-button").forEach(t=>{t.classList.toggle("active",t===e),t===e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")}),e.dataset.menuScreen?vo(e.dataset.menuScreen):e.dataset.menuAction==="arsenal"?F.arsenalOpen.click():e.dataset.menuAction==="settings"?F.settingsOpen.click():e.dataset.menuAction==="exit"&&$t("OPERAÇÃO LOCAL · FECHE ESTA ABA PARA SAIR"))}),document.querySelectorAll(".side-option").forEach(n=>n.addEventListener("click",()=>{pc=n.dataset.side,document.querySelectorAll(".side-option").forEach(e=>e.classList.toggle("selected",e===n))})),F.profileForm.addEventListener("submit",Td),F.profileForm.querySelector("button[type=submit]").addEventListener("click",n=>{n.preventDefault(),Td(n)}),F.profileInput.addEventListener("input",()=>{const n=zf(F.profileInput.value);n!==F.profileInput.value&&(F.profileInput.value=n)}),F.profileOpen.addEventListener("click",()=>{F.profileInput.value=vs,F.profileGate.classList.add("is-open"),F.profileInput.focus()}),F.profileEdit.addEventListener("click",()=>F.profileOpen.click()),F.settingsOpen.addEventListener("click",()=>F.settingsModal.classList.remove("hidden")),F.arsenalOpen.addEventListener("click",()=>{_s=kt,Ja(),Ec(),F.arsenalModal.classList.remove("hidden")}),F.arsenalOptions.addEventListener("click",n=>{const e=n.target.closest("[data-weapon]");e&&(_s=jt.find(t=>t.id===e.dataset.weapon)??jt[0],Ja(),Ec())}),F.arsenalConfirm.addEventListener("click",()=>{Wi(_s),F.arsenalModal.classList.add("hidden")}),F.buyOpen.addEventListener("click",()=>zr(!0)),F.buyClose.addEventListener("click",()=>zr(!1)),F.buyDone.addEventListener("click",()=>zr(!1)),F.buyModal.addEventListener("click",n=>{const e=n.target.closest("[data-buy-action]");if(!e)return;const t=jt.find(i=>i.id===e.dataset.weaponId);if(t){if(e.dataset.buyAction==="sell"){const i=Sv(ct,t.id);if(!i.ok)return;ct=i.wallet,kt.id===t.id&&Wi(jt.find(s=>s.id==="sidearm-pistol")),$t(`VENDA CONFIRMADA · +¢${i.refund}`)}else{const i=$r(ct,t);if(!i.ok){const s=i.reason==="insufficient-credits"?"CRÉDITOS INSUFICIENTES":i.reason==="slot-occupied"?"VENDA A ARMA ATUAL PARA TROCAR DE SLOT":"ARMA JÁ ADQUIRIDA";$t(s);return}ct=i.wallet,Wi(t)}hi(),er()}}),F.buyModal.querySelector(".buy-categories").addEventListener("click",n=>{const e=n.target.closest("[data-buy-category]");e&&(vc=e.dataset.buyCategory,F.buyModal.querySelectorAll("[data-buy-category]").forEach(t=>t.classList.toggle("selected",t===e)),er())}),F.buyRebuy.addEventListener("click",()=>{const n=Ev(ct,jt);if(!n.ok){$t(n.reason==="insufficient-credits"?"SALDO INSUFICIENTE PARA RECOMPRAR":"LOADOUT INDISPONÍVEL");return}ct=n.wallet;const e=ct.inventory.find(i=>i.slot==="primary"),t=jt.find(i=>i.id===e?.id);t&&Wi(t),hi(),er()}),document.querySelectorAll("[data-close-modal]").forEach(n=>n.addEventListener("click",()=>{document.getElementById(n.dataset.closeModal).classList.add("hidden")})),F.graphicsQuality.value=Ti,F.mouseSensitivity.value=String(Math.round(xs*100)),Ad(),F.graphicsQuality.addEventListener("change",()=>{Ti=F.graphicsQuality.value,Yc(),localStorage.setItem("anime-strike-graphics",Ti)}),F.mouseSensitivity.addEventListener("input",()=>{xs=Number(F.mouseSensitivity.value)/100,Ad(),localStorage.setItem("anime-strike-sensitivity",String(xs))}),F.deployButton.addEventListener("click",fx),window.addEventListener("resize",Sx)}function Mc(){F.selectedAgentTag.textContent=`${je.name.toUpperCase()} · ${je.role.toUpperCase()}`,F.agentDetail.querySelector("strong").textContent=je.ability,F.agentDetail.querySelector(".agent-description").textContent=`${je.anime} · ${je.detail}`,F.agentLoreTitle.textContent=`${je.name.toUpperCase()} · ${je.role.toUpperCase()}`,F.agentLoreCopy.textContent=je.detail;const n={dash:[72,96,62],slow:[76,62,94],heal:[88,68,90],slash:[84,88,70],beam:[68,72,89],spin:[86,82,68]}[je.kind]??[70,70,70];[F.agentStatHealth,F.agentStatMobility,F.agentStatUtility].forEach((e,t)=>{e.style.width=`${n[t]}%`}),Vf(je)}function rx(){try{const n=localStorage.getItem("anime-strike-graphics");["low","medium","high"].includes(n)&&(Ti=n);const e=Number(localStorage.getItem("anime-strike-sensitivity"));e>=.25&&e<=1.5&&(xs=e);const t=localStorage.getItem("anime-strike-profile")??"",i=JSON.parse(localStorage.getItem("anime-strike-stats")??"null");i&&typeof i=="object"&&(Zt={...Zt,...i}),/^[A-Za-z0-9_]{3,16}$/.test(t)?(vs=t,F.profileName.textContent=t.toUpperCase()):F.profileGate.classList.add("is-open")}catch{F.profileGate.classList.add("is-open")}}const zf=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"_").replace(/[^A-Za-z0-9_]/g,"").slice(0,16);function Td(n){n.preventDefault();const e=zf(F.profileInput.value);F.profileInput.value=e;const t=document.getElementById("profile-hint");if(!/^[A-Za-z0-9_]{3,16}$/.test(e)){t.textContent="Use de 3 a 16 caracteres: letras, números ou _ (sem espaços ou acentos).",t.style.color="var(--orange)",F.profileInput.focus();return}t.textContent="3–16 caracteres · letras, números e _",t.style.color="",vs=e,F.profileName.textContent=e.toUpperCase();try{localStorage.setItem("anime-strike-profile",e)}catch{}F.profileGate.classList.remove("is-open"),Ro()}function vo(n){F.lobbyLayout.classList.toggle("hidden",n!=="setup"),F.modesScreen.classList.toggle("hidden",n!=="play");for(const e of[F.agentsScreen,F.mapsScreen,F.profileScreen,F.creditsScreen])e.classList.toggle("hidden",e.id!==`${n}-screen`);n==="agents"?(F.agentGalleryHost.append(F.agentSelectionBlock),Mc()):nx.insertBefore(F.agentSelectionBlock,ix),n==="maps"&&qc(),n==="profile"&&Ro()}function kf(){F.modeGrid.innerHTML=Wc.map((n,e)=>{const t=Zt.modeRecords?.[n.id]??{wins:0,matches:0},i=n.available?"JOGAR":n.locked?"TREINO NECESSÁRIO":"EM DESENVOLVIMENTO";return`<button class="mode-card${n.locked?" locked":""}" type="button" data-mode-id="${n.id}" style="--mode-index:${e}"><span class="mode-tag">${n.tag}</span><span class="mode-card-copy"><strong>${n.name}</strong><small>${n.description}</small></span><span class="mode-meta"><span>${n.players}</span><span>${n.duration}</span><span>RECORDE ${t.wins} V · ${t.matches} J</span></span><span class="mode-cta"><span>${i}</span><span aria-hidden="true">↗</span></span></button>`}).join("")}function ax(n){yc(),bd=Date.now(),F.queueDescription.textContent=`Buscando ${n.name.toLowerCase()} com bots locais...`,F.queueTimer.textContent="00:00",F.queueStatus.classList.remove("hidden"),Za=window.setInterval(()=>{const e=Math.floor((Date.now()-bd)/1e3);F.queueTimer.textContent=`00:${String(e).padStart(2,"0")}`},1e3),Ka=window.setTimeout(()=>{yc(),F.queueStatus.classList.add("hidden"),document.querySelector(".game-intro").textContent=`${n.name.toUpperCase()} · ${n.players} · ${n.duration}`,vo("setup")},850)}function yc(){Ka!==null&&window.clearTimeout(Ka),Za!==null&&window.clearInterval(Za),Ka=null,Za=null,F.queueStatus.classList.add("hidden")}function wd(n){Wn=jr.find(e=>e.id===n)??jr[0],F.mapSelect.value=Wn.id,Hf(),qc(),Xc&&Co(Wn)}function qc(){F.mapGallery.innerHTML=jr.map((n,e)=>`<button class="map-card${n.id===Wn.id?" selected":""}" type="button" data-map-id="${n.id}" aria-pressed="${n.id===Wn.id}" style="--map-accent:#${new Fe(n.accent).getHexString()};--map-ground:#${new Fe(n.ground).getHexString()}"><span class="map-card-art"><span class="map-card-grid"></span><i class="map-site-mark">A</i><i class="map-site-mark second">B</i><b>0${e+1}</b></span><span class="map-card-copy"><strong>${n.name}</strong><small>${n.place}</small></span></button>`).join("")}function Ro(){const n=Zt.kills*20+Zt.wins*100,e=Math.floor(n/100)+1;F.profileScreenName.textContent=vs?vs.toUpperCase():"CONVIDADO",F.profileAvatar.textContent=(vs||"A").slice(0,1).toUpperCase(),F.profileLevel.textContent=`NÍVEL ${String(e).padStart(2,"0")}`,F.profileXpFill.style.width=`${n%100}%`,F.profileXpLabel.textContent=`${n%100} / 100 XP`,F.profileKills.textContent=Zt.kills,F.profileWins.textContent=Zt.wins,F.profileMatches.textContent=Zt.matches,F.profileRounds.textContent=Zt.rounds,F.profileLastMatch.textContent=Zt.lastMatch||"Nenhuma partida registrada."}function Ad(){F.sensitivityValue.textContent=`${Math.round(xs*100)}%`}function Yc(){const n={high:{pixelRatio:2,shadows:!0,mapSize:1536},medium:{pixelRatio:1.5,shadows:!0,mapSize:1024},low:{pixelRatio:1,shadows:!1,mapSize:512}}[Ti]??{pixelRatio:1.5,shadows:!0};Hn.setPixelRatio(Math.min(window.devicePixelRatio||1,n.pixelRatio)),Hn.setSize(window.innerWidth,window.innerHeight),ji.setSize(window.innerWidth,window.innerHeight,Hn.getPixelRatio()),ji.setQuality(Ti),sn.setQuality(Ti),Hn.shadowMap.enabled=n.shadows,Qn?.setQuality(Ti)}function Ja(){F.arsenalOptions.innerHTML=jt.map(n=>`<button class="weapon-option${_s.id===n.id?" selected":""}" type="button" role="radio" aria-checked="${_s.id===n.id}" data-weapon="${n.id}"><span class="weapon-option-top"><span>${n.category}</span><span>${n.magazine} / ${n.reserve}</span></span><strong>${n.name}</strong><span>${n.description}</span></button>`).join(""),document.getElementById("selected-weapon-name").textContent=kt.name.toUpperCase()}const _l=new Map;function ox(n){if(_l.has(n.id))return _l.get(n.id);let e="";try{const t=document.createElement("canvas");t.width=360,t.height=190;const i=new fo({canvas:t,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});i.setSize(360,190,!1);const s=new so;s.add(new uo(16777215,4477013,2.4));const r=new Yr(16773597,3.2);r.position.set(2,3,4),s.add(r);const a=new Yr(8382684,1.6);a.position.set(-3,1,-3),s.add(a);const o=$c(n);o.rotation.set(.2,1.15,0),s.add(o);const l=new fr().setFromObject(o),c=l.getCenter(new U),u=l.getSize(new U).length()/2;o.position.sub(c);const f=new gn(30,360/190,.1,20);f.position.set(0,.12,u*2.35),f.lookAt(0,0,0),i.render(s,f),e=t.toDataURL("image/png"),i.dispose(),i.forceContextLoss()}catch{}return _l.set(n.id,e),e}function Va(n,e){return`<span class="stat-row"><em>${n}</em><i><b style="width:${Math.round(Math.max(.06,Math.min(1,e))*100)}%"></b></i></span>`}function er(){if(!F.buyItems)return;const n=r=>Math.max(...jt.map(a=>a[r])),e=n("damage"),t=n("magazine"),i=Math.max(...jt.filter(r=>r.interval>0).map(r=>1/r.interval)),s=jt.filter(r=>vc==="all"||r.slot===vc);F.buyItems.innerHTML=s.map(r=>{const a=ct.inventory.some(_=>_.id===r.id),o=ct.credits>=r.cost,l=!a&&ct.inventory.some(_=>_.slot===r.slot),c=a?"sell":"buy",u=a?`VENDER +¢${Math.floor(r.cost*.5)}`:l?"SLOT OCUPADO":r.cost===0?"EQUIPAR":"COMPRAR",f=ox(r),h=!a&&(!o||l),p=h?l?"Venda a arma do slot para trocar":`Faltam ¢${r.cost-ct.credits}`:"";return`<article class="buy-item${a?" owned":""}${h?" locked":""}">${a?'<span class="owned-badge">NO LOADOUT</span>':""}<div class="buy-thumb">${f?`<img src="${f}" alt="" loading="lazy">`:""}<span class="buy-tag">${r.category} · ${r.fireMode.toUpperCase()}</span></div><div class="buy-item-copy"><strong>${r.name}</strong><small>${r.description??""}</small>${Va("DANO",r.damage/e)}${Va("CADÊNCIA",r.interval>0?1/r.interval/i:.1)}${Va("PENTE",r.magazine/t)}${Va("PRECISÃO",1-Math.min(.9,r.recoil))}</div><div class="buy-item-action"><strong class="${r.cost?"":"free"}">${r.cost?`¢${r.cost}`:"GRÁTIS"}</strong><button class="${a?"sell":""}" type="button" data-buy-action="${c}" data-weapon-id="${r.id}"${h?" disabled":""}>${u}</button></div>${p?`<small class="buy-note">${p}</small>`:""}</article>`}).join(""),hi()}function hi(){F.creditsValue.textContent=ct.credits.toLocaleString("pt-BR"),F.buyCredits.textContent=ct.credits.toLocaleString("pt-BR")}function zr(n){Ms=!!(n&&Mt&&Ze==="buy"),F.buyModal.classList.toggle("hidden",!Ms),Ms?(er(),document.pointerLockElement&&document.exitPointerLock()):Mt&&!Gt&&!window.matchMedia("(pointer: coarse)").matches&&F.world.requestPointerLock?.()}function Wi(n){const e=n.slot==="primary"?1:n.slot==="secondary"?2:3;Dr!==e&&(Of=Dr),Dr=e,kt=n,_s=n,Di=n.magazine,ws=n.reserve,un&&Je.remove(un),un=Gf(),document.getElementById("weapon-category").textContent=n.category,F.weaponSlotLabel.textContent=String(Dr).padStart(2,"0"),document.getElementById("weapon-hud-name").textContent=n.name.toUpperCase(),As(),Ja()}function Sc(n){let e;if(n===1){const t=ct.inventory.find(i=>i.slot==="primary");e=jt.find(i=>i.id===t?.id)}else if(n===2){const t=ct.inventory.find(i=>i.slot==="secondary");e=jt.find(i=>i.id===t?.id)}else if(n===3)e=$a;else if(n===4){$t(Wt==="attack"?"SPIKE · OBJETIVO TR":"SOMENTE TR CARREGA A SPIKE");return}if(!e){$t("SLOT VAZIO · ABRA A LOJA COM B");return}Wi(e)}function Rd(n){const e=[2,...ct.inventory.some(i=>i.slot==="primary")?[1]:[],3],t=Math.max(0,e.indexOf(Dr));Sc(e[(t+n+e.length)%e.length])}function lx(){mo=new fo({canvas:F.agentPreview,alpha:!0,antialias:!0}),go=new fo({canvas:F.arsenalPreview,alpha:!0,antialias:!0});for(const i of[mo,go])i.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),i.setSize(360,240,!1),i.outputColorSpace=Sn,i.toneMapping=xo,i.toneMappingExposure=1.1;Ks=new so,Ks.background=null,Ks.add(new uo(15331295,2702139,2.7));const n=new Yr(16765354,2.4);n.position.set(-3,5,4),Ks.add(n),Kt=new gt,Ks.add(Kt),Zs=new so,Zs.background=null,Zs.add(new uo(15331295,2702139,2.5));const e=new Yr(16765354,2.7);e.position.set(-3,5,4),Zs.add(e),Gi=new gt,Zs.add(Gi);const t=360/240;Qa=new gn(34,t,.1,30),Qa.position.set(0,2.15,6.6),Qa.lookAt(0,1.05,0),eo=new gn(38,t,.1,30),eo.position.set(1.8,.95,3.3),eo.lookAt(0,0,0),Vf(je),Ec()}let Qa=null,eo=null;function Vf(n){if(!Kt)return;for(const l of[...Kt.children])Kt.remove(l),l.geometry?.dispose(),Array.isArray(l.material)?l.material.forEach(c=>c.dispose()):l.material?.dispose();const e=nn(3557962,.72),t=nn(n.color,.58,.12),i=new ke(new gs(.34,.64,4,12),e);i.position.y=1.02,i.castShadow=!0,Kt.add(i);const s=new ke(new zt(.51,.42,.2),t);s.position.set(0,1.2,-.16),s.castShadow=!0,Kt.add(s);const r=new ke(new ci(.25,20,14),nn(14990494,.85));r.position.y=1.83,r.castShadow=!0,Kt.add(r);const a=new ke(new ci(.27,16,10),nn(n.color,.84));a.scale.set(1,.7,.97),a.position.set(0,2,-.035),a.castShadow=!0,Kt.add(a);for(const l of[-1,1]){const c=new ke(new hr(.09,.36,6),nn(n.color,.84));c.position.set(l*.17,2.14,-.02),c.rotation.z=l*-.38,Kt.add(c);const u=new ke(new gs(.12,.43,3,8),nn(2107947,.85));u.position.set(l*.15,.35,0),u.castShadow=!0,Kt.add(u);const f=new ke(new gs(.09,.42,3,8),e.clone());f.position.set(l*.43,1.08,-.02),f.rotation.z=l*-.15,Kt.add(f)}if(n.id==="mikasa"){const l=new ke(new To(.25,.08,8,24),nn(10304822,.7));l.position.y=1.61,Kt.add(l)}if(n.id==="gojo"||n.id==="kakashi"){const l=new ke(new zt(.46,.12,.39),nn(2238251,.48));l.position.set(0,1.86,-.19),Kt.add(l)}if(n.id==="tanjiro"||n.id==="rengoku"){const l=new ke(new zt(.66,.56,.09),nn(n.id==="tanjiro"?3704431:14924389,.78));l.position.set(0,1.16,.17),Kt.add(l)}const o=new ke(new fi(.78,.94,.12,32),nn(2634803,.58,.25));o.position.y=-.07,Kt.add(o),ux(Kt)}function $c(n){const e=new gt;if(n.slot==="melee"){const f=new ke(new fi(.035,.045,.28,8),nn(3160891,.62,.3));f.rotation.x=Math.PI/2,f.position.z=.27,e.add(f);const h=new ke(new zt(.2,.045,.055),nn(9017749,.38,.55));h.position.z=.1,e.add(h);const p=new ke(new hr(.075,.55,4),nn(n.color,.3,.58));return p.rotation.x=-Math.PI/2,p.position.z=-.18,e.add(p),e}const t=n.style==="sniper"?1.34:n.style==="compact"?.82:1,i=nn(n.color,.43,.5),s=nn(2107689,.63,.35),r=new ke(new zt(.2,.18,.62*t),i);r.castShadow=!0,e.add(r);const a=new ke(new fi(.034,.045,.59*t,10),s);a.rotation.x=Math.PI/2,a.position.z=-.52*t,e.add(a);const o=new ke(new zt(.14,.13,.32),s);o.position.set(0,-.025,.43),e.add(o);const l=new ke(new zt(.12,.29,.17),s);l.position.set(0,-.22,-.02),l.rotation.x=-.12,e.add(l);const c=new ke(new zt(.12,.22,.14),s);c.position.set(0,-.19,.2),e.add(c);const u=new ke(new zt(.08,n.style==="sniper"?.27:.1,.17),n.style==="sniper"?nn(5076339,.34,.62):i.clone());return u.position.set(0,.13,-.04),e.add(u),e}function Ec(){if(Gi){for(const n of[...Gi.children])Gi.remove(n),n.geometry?.dispose(),n.material?.dispose();Gi.add($c(_s))}}function cx(n){!mo||!go||(Kt&&(Kt.rotation.y+=n*.28),Gi&&(Gi.rotation.y=Math.sin(performance.now()*6e-4)*.12),mo.render(Ks,Qa),go.render(Zs,eo))}function Hf(){F.previewMapName.textContent=Wn.name.toUpperCase();const n=F.mapPreview,e=new Fe(Wn.accent).getHexString();n.style.background=`radial-gradient(ellipse at 48% 50%, #${e}3d, transparent 55%), linear-gradient(145deg, #27332f, #17211f 57%, #121a1c)`}function nn(n,e=1,t=.02){return new xf({color:n,gradientMap:aa,flatShading:!1})}function ux(n){const e=new gt;for(const t of n.children){if(!t.isMesh||t.material instanceof Xn)continue;const i=new ke(t.geometry,new Xn({color:1053973,side:_n}));i.position.copy(t.position),i.rotation.copy(t.rotation),i.scale.copy(t.scale).multiplyScalar(1.045),i.renderOrder=1,i.castShadow=!1,i.receiveShadow=!1,t.renderOrder=2,e.add(i)}n.add(e)}function Co(n){Un.clear(),Qn&&Qn.dispose(),Qn=Yv(n,{seed:_c,quality:Ti,reducedMotion:!1}),Un.add(Qn.group),Un.add(Je),Un.background=new Fe(n.sky),Un.fog=new Fc(n.fog,(n.fogNear??25)*1.5,(n.fogFar??66)*1.6),sn.attach?.(),Xc=!0}function Gf(){const n=$c(kt);return n.scale.setScalar(.52),n.position.set(.27,-.23,-.62),Je.add(n),n.userData.baseY=-.23,n}let un=Gf();function dx(){for(const a of Nt)Un.remove(a.mesh),a.character?.dispose();Nt.length=0,mn&&Un.remove(mn),mn=null;const n=mc.filter(a=>a.team==="ally"),e=mc.filter(a=>a.team==="enemy"),t=Wt==="attack"?n:e,i=Wt==="defend"?n:e,s=Cd(t,"attack"),r=Cd(i,"defend");Nt.push(...s,...r),Ct=Nt.find(a=>a.isPlayer)??null,cr=s.find(a=>a.isPlayer)??s[0],jc(),oa()}function Cd(n,e){return[...n].sort((i,s)=>Number(s.isPlayer)-Number(i.isPlayer)).map((i,s)=>{const r=[2,1,3,0,4][s]??s,a=i.isPlayer?0:(r-2)*3.3+Si(-.5,.5),o=e==="attack"?-31:31,l=jv(i.agent,{ally:e===Wt}),c=l.group;return l.play("spawn"),Un.add(c),i.isPlayer&&(c.visible=!1),c.position.set(i.isPlayer?o:o+Si(-.5,.5),0,a),{agent:i.agent,side:e,isPlayer:!!i.isPlayer,mesh:c,hp:100,armor:i.isPlayer?ur:Si(12,35),alive:!0,nextShot:Si(.2,1.4),nextAbility:Si(5,9),character:l,lastPos:c.position.clone(),slowedUntil:0,dashUntil:0,isSpikeCarrier:!1,step:Si(0,Math.PI*2),guardSite:Math.random()<.5?"A":"B",respawn:0}})}function jc(){const n=Nt.filter(i=>i.side===Wt),e=Nt.filter(i=>i.side!==Wt),t=i=>`<div class="rail-agent${i.alive?"":" dead"}" data-actor="${i.agent.id}"><span class="rail-mark">${i.agent.mark}</span><span class="rail-name">${i.isPlayer?`${i.agent.name} · VOCÊ`:i.agent.name}</span><span class="rail-health">${i.alive?Math.max(0,Math.ceil(i.hp)):"×"}</span></div>`;F.teamRailLeft.innerHTML=n.map(t).join(""),F.teamRailRight.innerHTML=e.map(t).join(""),F.playerAgent.textContent=`${je.name.toUpperCase()} · ${Bf(Wt)}`,F.abilityName.textContent=je.ability.toUpperCase(),F.attackScore.textContent=Pt.attack,F.defendScore.textContent=Pt.defend,F.attackScore.parentElement.querySelector("span").textContent=`TR ${Wt==="attack"?"· VOCÊ":""}`,F.defendScore.parentElement.querySelector("span:last-child").textContent=`CT ${Wt==="defend"?"· VOCÊ":""}`}function fx(){if(!vs){F.profileGate.classList.add("is-open"),F.profileInput.focus();return}Xc||Co(Wn),Pt={attack:0,defend:0},si=1,Jr=0,ct=Hc(),Br=0,Ao=!1;const n=jt.find(e=>e.id==="sidearm-pistol")??jt[0];ct=$r(ct,n).wallet,Wi(n),hi(),Mt=!0,Gt=!1,Qr=!1,F.lobby.classList.add("hidden"),F.hud.classList.remove("hidden"),document.getElementById("ability-hud").classList.remove("hidden"),window.matchMedia("(pointer: coarse)").matches?(document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),F.touchControls.classList.remove("hidden")):F.world.requestPointerLock&&F.world.requestPointerLock(),Kc()}function hx(){const n=je,e=Qs.filter(i=>i.id!==n.id);for(let i=e.length-1;i>0;i--){const s=Math.floor(Math.random()*(i+1));[e[i],e[s]]=[e[s],e[i]]}const t=[{agent:n,isPlayer:!0,team:"ally"}];for(const i of e.slice(0,4))t.push({agent:i,isPlayer:!1,team:"ally"});for(const i of e.slice(4,9))t.push({agent:i,isPlayer:!1,team:"enemy"});mc=t}function Kc(){if(si>12||Pt.attack>=6||Pt.defend>=6){Yf();return}if(Wt=si<=6?pc:pc==="attack"?"defend":"attack",si===7){ct=bv();const n=jt.find(e=>e.id==="sidearm-pistol");n&&(ct=$r(ct,n).wallet),Br=0,Wi(n??jt[0]),hi(),$t("TROCA DE LADOS · ECONOMIA REINICIADA")}if(hx(),dx(),!ct.inventory.some(n=>n.id==="sidearm-pistol")){const n=jt.find(e=>e.id==="sidearm-pistol");n&&(ct=$r(ct,n).wallet)}Zr=100,ur=50,Di=kt.magazine,ws=kt.reserve,Di=kt.magazine,ws=kt.reserve,bs=!1,_o=0,Mi=0,ei=!1,An=si===1||si===7?30:20,Ts=40,Ao=!1,cr.isSpikeCarrier=!0,Pi=.8,Jn=2,Ze="buy",Qr=!1,Ki=0,En=0,Je.position.set(Wt==="attack"?-31:31,1.68,0),Je.rotation.set(0,Wt==="attack"?-Math.PI/2:Math.PI/2,0),Zn.set(Je.rotation.y,0),un&&(un.visible=!0),F.roundClock.textContent=String(An).padStart(2,"0"),F.roundPhase.textContent="FASE DE COMPRA",F.buyClock.textContent=String(An).padStart(2,"0"),F.buyModal.classList.add("hidden"),Ms=!1,F.hud.classList.remove("hidden"),document.getElementById("ability-hud").classList.remove("hidden"),F.roundModal.classList.add("hidden"),ta(`ROUND ${si}`,1.7),As(),er(),jc(),oa(),document.getElementById("ability-cooldown").textContent="PRONTA",window.matchMedia("(pointer: coarse)").matches?F.touchControls.classList.remove("hidden"):F.world.requestPointerLock?.()}function As(){F.healthValue.textContent=Math.max(0,Math.ceil(Zr)),F.healthFill.style.width=`${_r(Zr,0,100)}%`,F.armorValue.textContent=Math.max(0,Math.ceil(ur)),F.ammoValue.textContent=bs?"…":String(Di).padStart(2,"0"),F.ammoReserve.textContent=ws}function oa(){const n=Nt.find(e=>e.isSpikeCarrier&&e.alive);if(Ze==="planted"){F.objectiveStatus.textContent=`SPIKE PLANTADA · ${Math.ceil(Ts)}S`,F.objectiveMarker.textContent=`◈ SPIKE ${Math.ceil(Ts)}S`,F.bottomObjective.classList.add("planted");return}F.bottomObjective.classList.remove("planted"),n?.isPlayer&&Ze==="live"?(F.objectiveStatus.textContent="VOCÊ CARREGA A SPIKE",F.objectiveMarker.textContent="◈ SPIKE · VOCÊ"):n?(F.objectiveStatus.textContent=`SPIKE COM ${n.agent.name.toUpperCase()}`,F.objectiveMarker.textContent=`◈ SPIKE · ${n.agent.name}`):(F.objectiveStatus.textContent="SPIKE NÃO PLANTADA",F.objectiveMarker.textContent="")}function tr(n){return Object.entries(po).sort((t,i)=>cn(n,t[1])-cn(n,i[1]))[0]}function px(n){let e=null,t=1/0;for(const i of Nt){if(!i.alive||i.side===n.side||i===n)continue;const s=cn(n.mesh.position,i.mesh.position);s<t&&(e=i,t=s)}return{target:e,distance:t}}function qi(n,e){return!Qn.segmentBlocked(n,e)}function mx(n,e,t=15){if(!n.alive||!e.alive)return;const i=n.isPlayer?Je.position.clone():n.mesh.position.clone().add(new U(0,1.55,0)),s=e.mesh.position.clone().add(new U(0,1.25,0)),r=s.sub(i),a=r.length();if(!(a>39||a<.5||!qi(i,s)))if(r.normalize(),n.isPlayer){on.set(i,r),on.far=44;const o=Nt.filter(f=>f.alive&&f.side!==n.side&&f!==n).map(f=>f.mesh),l=on.intersectObjects(o,!0).find(f=>f.object.parent?.userData.agent||f.object.parent?.parent?.userData.agent||f.object.userData.agent||f.object.parent?.parent?.parent?.userData.agent);if(!l){Yi(i,i.clone().add(r.multiplyScalar(38)),je.color,.16);return}let c=l.object;for(;c&&!c.userData.agent;)c=c.parent;const u=Nt.find(f=>f.mesh===c);u&&(Li(u,t,n),Yi(i,l.point,je.color,.19),F.crosshair.style.transform="translate(-50%,-50%) scale(1.45)",setTimeout(()=>{F.crosshair.style.transform="translate(-50%,-50%) scale(1)"},80))}else{const o=_r(.92-a*.017,.3,.78);Math.random()<o&&Li(e,t*Si(.7,1.15),n),Yi(i,s,n.agent.color,.11),Jt.sfx("shot-rifle",{position:n.mesh.position,intensity:.8})}}function Yi(n,e,t,i=.15){sn.tracer(n,e,t,i)}function Vn(n,e,t=1.1,i=.5){sn.ring(n,e,t,i)}function Li(n,e,t){if(!n.alive)return;let i=e;if(n.armor>0){const s=Math.min(n.armor,i*.48);n.armor-=s,i-=s}if(n.hp-=i,n.isPlayer||n.character.play("hit"),n.isPlayer?(Jt.sfx("hurt"),ji.kick("damage",Math.min(1,e/40))):t?.isPlayer&&(Jt.sfx("hit"),ji.kick("hit",.5)),n.isPlayer&&(Zr=n.hp,ur=n.armor,As()),n.hp<=0){if(n.hp=0,n.alive=!1,n.isPlayer?n.mesh.visible=!1:n.character.play("death"),n.respawn=0,sn.death(n.mesh.position.clone().setY(1),n.agent.color),Jt.sfx(t?.isPlayer?"kill":"death",{position:n.mesh.position}),n.isPlayer){un&&(un.visible=!1),ct=Pf(ct,!1);const s=jt.find(r=>r.id==="sidearm-pistol");s&&Wi(s),hi(),ta("VOCÊ FOI ELIMINADO",1.3)}t?.isPlayer?(Jr++,ct=yv(ct,kt.class),hi(),Pd(t.agent.name,n.agent.name,!0)):t&&Pd(t.agent.name,n.agent.name,!1),jc(),oa()}}function Pd(n,e,t){const i=document.createElement("div");for(i.className="kill-entry",i.innerHTML=`<strong>${Ld(n)}</strong><span class="kill-separator">×</span>${Ld(e)}${t?" · VOCÊ":""}`,F.killFeed.prepend(i);F.killFeed.children.length>4;)F.killFeed.lastElementChild.remove();setTimeout(()=>i.remove(),4600)}function Ld(n){return String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function bc(){if(!Mt||Gt||!Ct?.alive||Ze!=="live"||Pi>0||bs)return;if(kt.slot==="melee"){Wf(!1);return}if(Di<=0){$t("SEM MUNIÇÃO · PRESSIONE R PARA RECARREGAR"),Pi=.35;return}Di--,Pi=kt.interval,Jt.sfx(`shot-${{rifle:"rifle",sniper:"sniper",shotgun:"shotgun",smg:"smg",heavy:"heavy"}[kt.class]??"pistol"}`),on.setFromCamera(new Le(0,0),Je),on.far=44;const n=Nt.filter(a=>a.alive&&a.side!==Wt).map(a=>a.mesh);let e=on.intersectObjects(n,!0)[0];const t=Qn.rayDistance(on.ray.origin,on.ray.direction,44);let i=null,s=Je.position.clone().addScaledVector(on.ray.direction,38),r=!1;if(e&&e.distance>t&&(e=null),!e&&t!==1/0&&(s=Je.position.clone().addScaledVector(on.ray.direction,t),r=!0),e){s=e.point.clone();let a=e.object;for(;a&&!a.userData.agent;)a=a.parent;i=Nt.find(o=>o.mesh===a)}if(i){const a=i.mesh.worldToLocal(e.point.clone()),o=a.y>1.58?"head":a.y<.62?"legs":"body",l=kt.regionDamage?.[o]??kt.damage,c=_r(1-Math.max(0,e.distance-12)/Math.max(1,kt.range)*.42,.58,1);Li(i,l*c,Ct)}Yi(Je.position.clone(),s,je.color,.11),sn.muzzleFlash(Je.position.clone().addScaledVector(on.ray.direction,.9),on.ray.direction.clone(),je.color),(e||r)&&sn.impact(s,on.ray.direction.clone().negate(),i?je.color:13421772),i&&(F.crosshair.style.transform="translate(-50%,-50%) scale(1.45)",setTimeout(()=>{F.crosshair.style.transform="translate(-50%,-50%) scale(1)"},80)),un.position.y=un.userData.baseY-.035,setTimeout(()=>{un.position.y=un.userData.baseY},70),As()}function Wf(n){if(!Mt||Gt||!Ct?.alive||Ze!=="live"||Pi>0)return;Pi=$a.interval*(n?1.75:1);const e=new U(0,0,-1).applyQuaternion(Je.quaternion);on.set(Je.position,e),on.far=$a.range+(n?.35:0);const t=Nt.filter(s=>s.alive&&s.side!==Wt),i=on.intersectObjects(t.map(s=>s.mesh),!0).find(s=>s.distance<=on.far);if(i){let s=i.object;for(;s&&!s.userData.agent;)s=s.parent;const r=t.find(a=>a.mesh===s);if(r){const a=new U(0,0,1).applyQuaternion(r.mesh.quaternion),o=Ct.mesh.position.clone().sub(r.mesh.position).normalize(),l=a.dot(o)<-.45,c=l?220:n?86:$a.damage;Li(r,c,Ct),Vn(i.point,l?15691850:12636364,.35,.2),F.crosshair.style.transform="translate(-50%,-50%) scale(1.45)",setTimeout(()=>{F.crosshair.style.transform="translate(-50%,-50%) scale(1)"},90)}}un&&(un.rotation.x=n?-.7:-.42,setTimeout(()=>{un&&(un.rotation.x=0)},n?220:140))}function Xf(){bs||Di===kt.magazine||ws<=0||Ze!=="live"||!Ct?.alive||(bs=!0,_o=1.45,$t("RECARREGANDO..."),Jt.sfx("reload"),As())}function Zc(n=Ct){if(!Mt||Gt||!n?.alive||Ze!=="live"||!n.isPlayer)return;if(Jn>0){$t(`HABILIDADE RECARREGANDO · ${Math.ceil(Jn)}S`);return}const e=new U(0,0,-1).applyQuaternion(Je.quaternion),t=Nt.filter(s=>s.alive&&s.side!==n.side),i=Je.position.clone();if(Jn=je.kind==="slow"?18:15,Jt.sfx(`ability-${je.kind}`),ji.kick("ability",.8),sn.abilityEffect(je.kind,n.mesh.position.clone(),e.clone().setY(0).normalize(),je.color,{radius:2,range:12}),Rx(je,n.mesh.position.clone(),e.clone().setY(0).normalize()),je.kind==="dash"){const r=n.mesh.position.clone().clone().addScaledVector(e,8.5);r.y=0,ea(r),Je.position.x=n.mesh.position.x,Je.position.z=n.mesh.position.z;const a=Je.position.clone().addScaledVector(e,5);Yi(i,a,je.color,.28),Vn(n.mesh.position.clone(),je.color,1.2,.38),n.mesh.position.copy(Je.position).setY(0),$t(`${je.ability.toUpperCase()} · AVANÇO`)}else if(je.kind==="slow"){Vn(n.mesh.position.clone(),je.color,1.1,.65);for(const s of t)cn(n.mesh.position,s.mesh.position)<10&&qi(i,s.mesh.position.clone().add(new U(0,1,0)))&&(s.slowedUntil=En+4,Vn(s.mesh.position.clone(),je.color,.6,.4));$t(`${je.ability.toUpperCase()} · ZONA DE CONTROLE`)}else if(je.kind==="heal"){n.hp=Math.min(100,n.hp+36),Zr=n.hp;for(const s of Nt.filter(r=>r.side===n.side&&r.alive&&r!==n&&cn(n.mesh.position,r.mesh.position)<6))s.hp=Math.min(100,s.hp+18);As(),Vn(n.mesh.position.clone(),je.color,1.4,.72),$t(`${je.ability.toUpperCase()} · VIDA RECUPERADA`)}else if(je.kind==="slash"||je.kind==="spin"){const s=t.filter(r=>cn(n.mesh.position,r.mesh.position)<(je.kind==="spin"?7.5:15));for(const r of s)(je.kind==="spin"||Math.abs(gx(Math.atan2(r.mesh.position.x-n.mesh.position.x,r.mesh.position.z-n.mesh.position.z),Math.atan2(e.x,e.z)))<.48)&&Li(r,je.kind==="spin"?51:45,n);ea(n.mesh.position.clone().addScaledVector(e,3.8)),n.mesh.position.copy(Je.position).setY(0),Vn(n.mesh.position.clone(),je.color,je.kind==="spin"?3:1.8,.55),Yi(i,i.clone().addScaledVector(e,16),je.color,.22),$t(`${je.ability.toUpperCase()} · CORTE`)}else if(je.kind==="beam"){const s=t.filter(a=>a.mesh.position.clone().add(new U(0,1.3,0)).sub(i).normalize().dot(e)>.86&&cn(n.mesh.position,a.mesh.position)<31&&qi(i,a.mesh.position.clone().add(new U(0,1.3,0)))).sort((a,o)=>cn(n.mesh.position,a.mesh.position)-cn(n.mesh.position,o.mesh.position))[0],r=s?s.mesh.position.clone().add(new U(0,1.25,0)):i.clone().addScaledVector(e,28);Yi(i,r,je.color,.38),s&&Li(s,60,n),$t(`${je.ability.toUpperCase()} · IMPACTO`)}document.getElementById("ability-cooldown").textContent=`${Math.ceil(Jn)}S`}function gx(n,e){let t=n-e;for(;t<-Math.PI;)t+=Math.PI*2;for(;t>Math.PI;)t-=Math.PI*2;return t}function ea(n){return Qn.resolveMove(n)}function _x(n,e){n.character?.play("ability"),n.nextAbility=En+Si(13,19);const t=Nt.filter(s=>s.alive&&s.side!==n.side),i=t.filter(s=>cn(n.mesh.position,s.mesh.position)<6.5);if(n.agent.kind==="heal"){const s=Nt.filter(r=>r.side===n.side&&r.alive&&r.hp<72);if(s.length){for(const r of s)r.hp=Math.min(100,r.hp+25);Vn(n.mesh.position.clone(),n.agent.color,1.2,.55)}}else if(n.agent.kind==="dash"){n.dashUntil=En+1.8;const s=new U(e.mesh.position.x-n.mesh.position.x,0,e.mesh.position.z-n.mesh.position.z).normalize(),r=n.mesh.position.clone().addScaledVector(s,2.2);ea(r),n.mesh.position.copy(r),Vn(r.clone(),n.agent.color,.7,.38)}else if(n.agent.kind==="slow")for(const s of t)cn(n.mesh.position,s.mesh.position)<10&&qi(n.mesh.position.clone().add(new U(0,1.5,0)),s.mesh.position.clone().add(new U(0,1.3,0)))&&(s.slowedUntil=En+3.5,Vn(s.mesh.position.clone(),n.agent.color,.55,.38));else if(n.agent.kind==="spin"){for(const s of i)Li(s,28,n);Vn(n.mesh.position.clone(),n.agent.color,2.2,.48)}else n.agent.kind==="slash"?cn(n.mesh.position,e.mesh.position)<8&&qi(n.mesh.position.clone().add(new U(0,1.45,0)),e.mesh.position.clone().add(new U(0,1.3,0)))&&(Li(e,35,n),Vn(e.mesh.position.clone(),n.agent.color,.85,.42)):n.agent.kind==="beam"&&cn(n.mesh.position,e.mesh.position)<30&&qi(n.mesh.position.clone().add(new U(0,1.5,0)),e.mesh.position.clone().add(new U(0,1.3,0)))&&(Li(e,32,n),Yi(n.mesh.position.clone().add(new U(0,1.5,0)),e.mesh.position.clone().add(new U(0,1.3,0)),n.agent.color,.22))}const vl={x:0,z:0};function vx(n){for(const e of Nt){if(!e.alive||e.isPlayer||Ze==="buy"||Ze==="preparation"||Ze==="post")continue;const{target:t,distance:i}=px(e),s=e.mesh.position,r=t?new U(t.mesh.position.x-s.x,0,t.mesh.position.z-s.z):new U;t&&r.lengthSq()>.01&&(e.mesh.rotation.y=Math.atan2(r.x,r.z));const a=cr?.alive?cr:null;let o;if(e.side==="attack"?e.isSpikeCarrier&&Ze!=="planted"?o=tr(s)[1]:a&&a!==e&&Ze!=="planted"?o=a.mesh.position:o=po[e.guardSite]:Ze==="planted"&&mn?o=mn.position:a?o=a.mesh.position:o=po[e.guardSite],!(t&&i<28&&i>3&&(i<9||qi(s.clone().add(new U(0,1.5,0)),t.mesh.position.clone().add(new U(0,1.35,0)))))){const c=Math.hypot(o.x-s.x,o.z-s.z),u=e.isSpikeCarrier&&Ze!=="planted"?1.2:e.side==="defend"&&Ze==="planted"?1.4:5.1;let f=o.x-s.x,h=o.z-s.z;c>u+1&&Qn.stepToward(s,o.x,o.z,vl)&&(f=vl.x-s.x,h=vl.z-s.z);const p=c>u+1?Math.hypot(f,h):c;if(c>u){let _=e.agent.kind==="dash"?3.35:2.7;En<e.slowedUntil&&(_*=.43),En<e.dashUntil&&(_*=1.7);const M=Math.min(Math.max(c-u,0),_*n);p>.001&&s.add(new U(f/p*M,0,h/p*M)),ea(s),e.mesh.rotation.y=Math.atan2(f,h),e.step+=n*_*5}}t&&i<23&&i>1.1&&En>=e.nextShot&&qi(s.clone().add(new U(0,1.55,0)),t.mesh.position.clone().add(new U(0,1.35,0)))&&(e.nextShot=En+Si(.47,1.02),mx(e,t,e.agent.kind==="beam"?17:13),e.character.play("fire"),e.aimingUntil=En+.8,e.mesh.rotation.y=Math.atan2(t.mesh.position.x-s.x,t.mesh.position.z-s.z)),t&&i<25&&En>=e.nextAbility&&_x(e,t),e.side==="attack"&&e.isSpikeCarrier&&Ze==="live"&&tr(s)[0]&&cn(s,tr(s)[1])<2.2?(e.plantProgress=(e.plantProgress??0)+n,e.plantProgress>=3.4&&qf(e,tr(s)[0])):e.plantProgress=0,e.side==="defend"&&Ze==="planted"&&mn&&cn(s,mn.position)<2.4?(e.defuseProgress=(e.defuseProgress??0)+n,e.defuseProgress>3.4&&fs("defend","OS CTs DESARMARAM A SPIKE")):e.defuseProgress=0}}function xx(n){if(!Ct?.alive||Ze==="buy"||Ze==="preparation"||Ze==="post")return;let e=Number(zn.has("d")||zn.has("arrowright"))-Number(zn.has("a")||zn.has("arrowleft")),t=Number(zn.has("s")||zn.has("arrowdown"))-Number(zn.has("w")||zn.has("arrowup"));e+=ho.x,t+=ho.y;const i=Math.hypot(e,t);i>1&&(e/=i,t/=i);const r=(zn.has("shift")?8.1:5.7)*(kt.mobility??1),a=new U(e,0,t).multiplyScalar(r*n);a.applyAxisAngle(new U(0,1,0),Je.rotation.y);const o=new U(Je.position.x,0,Je.position.z);o.add(a),ea(o),Je.position.x=o.x,Je.position.z=o.z,Ct.mesh.position.set(o.x,0,o.z),Ct.mesh.rotation.y=Je.rotation.y,Ct.step+=i*n*16,un.position.y=un.userData.baseY+Math.sin(Ct.step)*i*.012}function Mx(n){if(!(Ct?.alive&&Ze!=="preparation"&&Ze!=="post")){F.interaction.classList.remove("visible"),Mi=0;return}let t="",i=3,s=!1;if(Ze==="live"&&Wt==="attack"&&Ct.isSpikeCarrier){const[a,o]=tr(Ct.mesh.position);cn(Ct.mesh.position,o)<3.5&&(t=`PLANTAR SPIKE NO SITE ${a}`,s=ei,i=3,F.interaction.classList.add("visible"))}else Ze==="planted"&&Wt==="defend"&&mn&&cn(Ct.mesh.position,mn.position)<3.5?(t="DESARMAR A SPIKE",s=ei,i=4,F.interaction.classList.add("visible")):F.interaction.classList.remove("visible");if(!t){Mi=0;return}F.interactionText.textContent=t,s?Mi+=n:Mi=Math.max(0,Mi-n*1.5);const r=Math.round(_r(Mi/i,0,1)*100);if(F.interactionPercent.textContent=`${r}%`,F.interactionFill.style.width=`${r}%`,Mi>=i)if(Ze==="live"){const[a]=tr(Ct.mesh.position);qf(Ct,a)}else ct=Cf(ct,"defuse"),hi(),Jt.sfx("spike-defuse"),fs("defend","SPIKE DESARMADA · ROUND DOS CTs")}function qf(n,e){if(Ze!=="live")return;Ze="planted",Ao=!0,n.isPlayer&&(ct=Cf(ct,"plant"),hi()),Mi=0,ei=!1,Ts=40,mn=new gt,mn.position.copy(po[e]);const t=new ke(new zt(.28,.34,.28),nn(15560778,.42,.45));t.position.y=.32,t.castShadow=!0,mn.add(t);const i=new ke(new fi(.025,.025,.3,6),nn(13358779,.35,.6));i.position.set(0,.62,0),mn.add(i);const s=new yf(16738121,1.5,6);s.position.y=.65,mn.add(s),Un.add(mn),n.isSpikeCarrier=!1,Vn(mn.position.clone(),16740426,1.3,.8),ta("SPIKE PLANTADA",2),Jt.sfx("spike-plant"),Jt.music("tension"),$t(`SITE ${e} · DEFENDA O OBJETIVO`),oa()}function fs(n,e){if(Ze==="post"||!Mt)return;Ze="post",Pt[n]++;const t=n===Wt,i=Br;Br=t?0:Br+1,ct=Mv(ct,{won:t,lossStreak:i,side:Wt,planted:Ao}),ct=Pf(ct,!!Ct?.alive),hi(),F.attackScore.textContent=Pt.attack,F.defendScore.textContent=Pt.defend,Ki=5,Jt.sfx(t?"round-win":"round-lose"),Jt.music("match"),ei=!1,F.interaction.classList.remove("visible"),F.roundTitle.textContent=n===Wt?"ROUND VENCIDO":"ROUND PERDIDO",F.roundKicker.textContent=`${Bf(n)} VENCEU · ROUND ${si}`,F.roundDescription.textContent=`${e} · PLACAR ${Pt.attack} — ${Pt.defend}`,F.roundCountdown.textContent="PRÓXIMO ROUND EM 5",F.roundModal.classList.remove("hidden"),F.roundModal.querySelector(".modal-card").classList.toggle("is-victory",n===Wt),document.pointerLockElement&&document.exitPointerLock(),Pt.attack>=6||Pt.defend>=6?(F.roundCountdown.textContent="PARTIDA ENCERRADA",F.nextRoundButton.classList.remove("hidden"),F.nextRoundButton.querySelector("span").textContent="VER RESULTADO",Ki=8):F.nextRoundButton.classList.add("hidden")}function Yf(){Mt=!1,Gt=!0;const n=Pt[Wt]>=6;Zt.kills+=Jr,Zt.wins+=Number(n),Zt.matches++,Zt.rounds+=Pt.attack+Pt.defend,Zt.lastMatch=`${Wn.name} · ${Pt.attack} TR — ${Pt.defend} CT · ${new Date().toLocaleDateString("pt-BR")}`,Zt.modeRecords??={};const e=Zt.modeRecords[xc.id]??{wins:0,matches:0};e.matches++,e.wins+=Number(n),Zt.modeRecords[xc.id]=e;try{localStorage.setItem("anime-strike-stats",JSON.stringify(Zt))}catch{}Ro(),kf(),F.roundKicker.textContent="PARTIDA ENCERRADA",F.roundTitle.textContent=n?"VITÓRIA TOTAL":"FIM DE JOGO",F.roundDescription.textContent=`${n?"Seu esquadrão venceu":"O outro esquadrão venceu"} · Placar final ${Pt.attack} TR — ${Pt.defend} CT · ${Jr} eliminações suas`,F.roundCountdown.textContent="",F.nextRoundButton.classList.remove("hidden"),F.nextRoundButton.querySelector("span").textContent="JOGAR NOVAMENTE",F.roundModal.classList.remove("hidden"),F.touchControls.classList.add("hidden"),document.pointerLockElement&&document.exitPointerLock()}function ta(n,e=1.5){F.centerMessage.textContent=n,F.centerMessage.classList.add("visible"),setTimeout(()=>F.centerMessage.classList.remove("visible"),e*1e3)}function $t(n){F.toast.textContent=n,F.toast.classList.add("visible"),ja=2}function Tc(){!Mt||Gt||(Gt=!0,Ms=!1,F.buyModal.classList.add("hidden"),ei=!1,F.pauseModal.classList.remove("hidden"),document.pointerLockElement&&document.exitPointerLock())}function yx(){Mt&&(Gt=!1,F.pauseModal.classList.add("hidden"),window.matchMedia("(pointer: coarse)").matches||F.world.requestPointerLock?.())}function Dd(){Mt=!1,Gt=!1,Ze="lobby",Ms=!1,F.buyModal.classList.add("hidden"),F.pauseModal.classList.add("hidden"),F.roundModal.classList.add("hidden"),F.hud.classList.add("hidden"),document.getElementById("ability-hud").classList.add("hidden"),F.touchControls.classList.add("hidden"),F.lobby.classList.remove("hidden"),F.killFeed.innerHTML="",document.pointerLockElement&&document.exitPointerLock()}function Sx(){Je.aspect=window.innerWidth/window.innerHeight,Je.updateProjectionMatrix(),Yc()}function Ex(n){const e=n.key.toLowerCase();if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," "].includes(e)&&n.preventDefault(),zn.add(e),e==="b"&&Mt&&!Gt&&Ze==="buy"&&!n.repeat){zr(!Ms);return}if(!(!Mt||Gt||n.repeat)){if(["1","2","3","4"].includes(e)){Sc(Number(e));return}if(e==="z"){Sc(Of);return}e==="q"&&Zc(),e==="r"&&Xf(),e==="e"&&(ei=!0),e==="escape"&&!document.pointerLockElement&&Tc()}}function bx(n){zn.delete(n.key.toLowerCase()),n.key.toLowerCase()==="e"&&(ei=!1)}function Tx(n,e){if(!ds){ds={x:n,y:e};return}const t=n-ds.x,i=e-ds.y,s=.004*xs;Zn.x-=t*s,Zn.y=_r(Zn.y-i*s,-1.18,1.18),Je.rotation.set(Zn.y,Zn.x,0),ds={x:n,y:e}}function wx(){window.addEventListener("keydown",Ex),window.addEventListener("keyup",bx),window.addEventListener("blur",()=>{zn.clear(),ei=!1}),document.addEventListener("pointerlockchange",()=>{ml=document.pointerLockElement===F.world,Mt&&Ze!=="buy"&&Ze!=="post"&&!ml&&!Gt&&!window.matchMedia("(pointer: coarse)").matches&&Tc()}),document.addEventListener("mousemove",n=>{if(!ml||Gt)return;const e=.00205*xs;Zn.x-=n.movementX*e,Zn.y=_r(Zn.y-n.movementY*e,-1.18,1.18),Je.rotation.set(Zn.y,Zn.x,0)}),F.world.addEventListener("mousedown",n=>{n.button===2&&kt.slot==="melee"&&Mt&&!Gt?Wf(!0):n.button===0&&Mt&&!Gt&&(Ir=!0,bc())}),F.world.addEventListener("contextmenu",n=>n.preventDefault()),F.world.addEventListener("wheel",n=>{!Mt||Gt||(n.preventDefault(),Rd(n.deltaY>0?1:-1))},{passive:!1}),window.addEventListener("mouseup",n=>{n.button===0&&(Ir=!1)}),F.world.addEventListener("pointerdown",n=>{n.pointerType!=="touch"||!Mt||Gt||(ka=n.pointerId,ds={x:n.clientX,y:n.clientY},F.world.setPointerCapture(n.pointerId))}),F.world.addEventListener("pointermove",n=>{n.pointerType==="touch"&&n.pointerId===ka&&Mt&&!Gt&&Tx(n.clientX,n.clientY)}),F.world.addEventListener("pointerup",n=>{n.pointerId===ka&&(ka=null,ds=null)}),F.pauseButton.addEventListener("click",Tc),F.resumeButton.addEventListener("click",yx),F.menuButton.addEventListener("click",Dd),F.roundMenuButton.addEventListener("click",Dd),F.nextRoundButton.addEventListener("click",()=>{Mt?(Qr=!0,Ki=.1):(si=1,Pt={attack:0,defend:0},Jr=0,Mt=!0,Gt=!1,Kc())}),F.movePad.addEventListener("pointerdown",n=>{n.preventDefault(),gc=n.pointerId,F.movePad.setPointerCapture(n.pointerId),Id(n)}),F.movePad.addEventListener("pointermove",n=>{n.pointerId===gc&&Id(n)}),F.movePad.addEventListener("pointerup",Ud),F.movePad.addEventListener("pointercancel",Ud),document.querySelectorAll(".touch-actions button").forEach(n=>{n.addEventListener("pointerdown",t=>{t.preventDefault(),n.dataset.action==="fire"&&(Ir=!0,bc()),n.dataset.action==="interact"&&(ei=!0),n.dataset.action==="skill"&&Zc(),n.dataset.action==="reload"&&Xf(),n.dataset.action==="swap"&&Rd(1),n.dataset.action==="buy"&&(window.dispatchEvent(new KeyboardEvent("keydown",{key:"b"})),window.dispatchEvent(new KeyboardEvent("keyup",{key:"b"})))});const e=()=>{n.dataset.action==="fire"&&(Ir=!1),n.dataset.action==="interact"&&(ei=!1)};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e),n.addEventListener("pointerleave",e)})}function Id(n){const e=F.movePad.getBoundingClientRect(),t=n.clientX-(e.left+e.width/2),i=n.clientY-(e.top+e.height/2),s=e.width*.34,r=Math.hypot(t,i),a=r>s?s/r:1,o=t*a,l=i*a;F.moveThumb.style.transform=`translate(calc(-50% + ${o}px), calc(-50% + ${l}px))`,ho.set(o/s,l/s)}function Ud(){gc=null,ho.set(0,0),F.moveThumb.style.transform="translate(-50%,-50%)"}function Ax(n){if(gl+=n,!(gl<.12)){if(gl=0,F.attackScore.textContent=Pt.attack,F.defendScore.textContent=Pt.defend,Ze==="preparation"?(F.roundClock.textContent=String(Math.max(0,Math.ceil(An))).padStart(2,"0"),F.roundPhase.textContent="PREPARAÇÃO"):Ze==="live"?(F.roundClock.textContent=String(Math.max(0,Math.ceil(An))).padStart(2,"0"),F.roundPhase.textContent="ROUND EM ANDAMENTO"):Ze==="planted"?(F.roundClock.textContent=String(Math.max(0,Math.ceil(Ts))).padStart(2,"0"),F.roundPhase.textContent="SPIKE ATIVA"):Ze==="post"&&(F.roundClock.textContent=String(Math.max(0,Math.ceil(Ki))).padStart(2,"0"),F.roundPhase.textContent="FIM DO ROUND",F.roundCountdown.textContent=Mt?`PRÓXIMO ROUND EM ${Math.ceil(Ki)}`:""),Mt&&Jn>0&&(Jn=Math.max(0,Jn-.12),document.getElementById("ability-cooldown").textContent=Jn>0?`${Math.ceil(Jn)}S`:"PRONTA"),bs){if(_o-=.12,_o<=0){bs=!1;const e=Math.min(kt.magazine-Di,ws);Di+=e,ws-=e,$t("CARREGADOR COMPLETO")}As()}ja>0&&(ja-=.12,ja<=0&&F.toast.classList.remove("visible")),Mt&&oa();for(const e of Nt){const t=document.querySelector(`[data-actor="${e.agent.id}"]`);if(t){t.classList.toggle("dead",!e.alive);const i=t.querySelector(".rail-health");i&&(i.textContent=e.alive?Math.ceil(e.hp):"×")}}}}const xl=(n,e,t,i)=>e+(n-e)*Math.exp(-t*i);location.search.includes("debug")&&(window.__strike={skipBuy:()=>{An=.1},ability:()=>{Jn=0,Zc()},top:()=>{Je.position.set(0,95,.1),Je.rotation.set(-Math.PI/2,0,0),Un.fog=null}});const Yt={fov:0,shake:0,timers:[],flash:0},Nd={dash:{fov:26,shake:.25,kanji:"疾風",flash:.28},slow:{fov:-8,shake:.35,kanji:"領域",flash:.4},heal:{fov:-6,shake:.08,kanji:"再生",flash:.3},slash:{fov:14,shake:.6,kanji:"斬撃",flash:.5},spin:{fov:18,shake:.7,kanji:"旋風",flash:.45},beam:{fov:-14,shake:.85,kanji:"極光",flash:.6}};function Rx(n,e,t){const i=Nd[n.kind]??Nd.dash,s=Ht.reduceMotion,r=n.color;Yt.fov=s?0:i.fov,Yt.shake=s?0:i.shake,Yt.flash=i.flash*(s?.4:1);const a=document.getElementById("special-banner");a&&(a.style.setProperty("--special",`#${new Fe(r).getHexString()}`),a.querySelector(".special-kanji").textContent=i.kanji,a.querySelector(".special-name").textContent=n.ability.toUpperCase(),a.classList.remove("play"),a.offsetWidth,a.classList.add("play"));const o=e.clone().setY(.05),l=(c,u)=>Yt.timers.push({time:c,fn:u});sn.ring(o.clone(),r,3.2,.35),sn.burst(e.clone().setY(1.1),r,26,2.4),l(.12,()=>{sn.ring(o.clone(),r,2.2,.3),Jt.sfx("ability-slash")}),l(.22,()=>{for(let c=0;c<3;c++)sn.ring(o.clone().addScaledVector(t,c*1.6),r,2.5+c*1.3,.5+c*.1);sn.burst(e.clone().setY(1.2).addScaledVector(t,1.5),r,40,5),Yt.shake=Math.max(Yt.shake,i.shake*1.3),ji.kick("ability",1)}),l(.5,()=>{sn.ring(o.clone(),r,6+i.shake*4,.8),sn.burst(o.clone().setY(.4),r,30,3.2)}),l(.85,()=>sn.burst(e.clone().setY(2),r,16,1.6))}function Cx(n){for(const s of Yt.timers)s.time-=n;const e=Yt.timers.filter(s=>s.time<=0);e.length&&(Yt.timers=Yt.timers.filter(s=>s.time>0),e.forEach(s=>s.fn())),Yt.fov=xl(Yt.fov,0,5,n),Yt.shake=xl(Yt.shake,0,6,n);const t=74+Yt.fov;Math.abs(Je.fov-t)>.05&&(Je.fov=t,Je.updateProjectionMatrix());const i=document.getElementById("special-flash");i&&(Yt.flash=xl(Yt.flash,0,7,n),i.style.opacity=Yt.flash>.01?Yt.flash.toFixed(3):"0")}function Px(n){Cx(n),sn.update(n),Qn?.update(n);for(const e of Nt){if(!e.character)continue;const t=Math.hypot(e.mesh.position.x-e.lastPos.x,e.mesh.position.z-e.lastPos.z)/Math.max(n,.001);e.lastPos.copy(e.mesh.position),e.character.update(n,{speed:Math.min(t,9),aiming:e.aimingUntil>En,alive:e.alive,slowed:En<e.slowedUntil,dashing:En<e.dashUntil}),!e.alive&&!e.isPlayer&&(e.mesh.visible=!e.character.isDeathFinished)}}function $f(){requestAnimationFrame($f);const n=Math.min(Ed.getDelta(),.04);if(cx(n),!Mt){const i=Ed.elapsedTime*.075;Je.position.set(Math.sin(i)*2.4,2.2+Math.sin(i*.65)*.16,20+Math.cos(i)*.7),Je.lookAt(0,1.4,0)}if(Mt&&!Gt){if(En+=n,Ze==="buy")An-=n,An<=0&&(Ze="live",An=95,zr(!1),ta("COMBATE",1.1));else if(Ze==="preparation")An-=n,An<=0&&(An=95,Ze="live",cr&&(cr.isSpikeCarrier=!0),ta("COMBATE",1.1));else if(Ze==="post")Ki-=n,Ki<=0&&!Qr&&(Qr=!0,Pt.attack>=6||Pt.defend>=6?Yf():(si++,Kc()));else if(Ze==="live"||Ze==="planted"){if(xx(n),Ir&&Pi<=0&&bc(),Mx(n),vx(n),Ze==="live"){An-=n,An<=0&&fs("defend","TEMPO ESGOTADO · SPIKE NÃO PLANTADA");const i=Nt.filter(r=>r.side==="attack"&&r.alive).length,s=Nt.filter(r=>r.side==="defend"&&r.alive).length;i===0?fs("defend","EQUIPE TR ELIMINADA"):s===0&&fs("attack","EQUIPE CT ELIMINADA")}else if(Ze==="planted"){Ts-=n;const i=Nt.filter(s=>s.side==="defend"&&s.alive).length;Ts<=0?fs("attack","SPIKE DETONADA · VITÓRIA TR"):i===0&&fs("attack","SPIKE ARMADA · CTs ELIMINADOS")}}Pi=Math.max(0,Pi-n),Ct?.alive&&Ct.armor!==ur&&(ur=Ct.armor),Ax(n)}Px(n),Jt.setListener(Je);const e=Yt.shake,t=Je.position.clone();e>.01&&Mt&&Je.position.add(new U((Math.random()-.5)*.09*e,(Math.random()-.5)*.09*e,0)),ji.render(n),e>.01&&Mt&&Je.position.copy(t)}function Lx(){Co(Wn),Je.position.set(0,2.2,20),Je.lookAt(0,1.4,0)}function Dx(){Zv(),ex(e=>{Jt.setVolumes({master:e.master,sfx:e.sfx,music:e.music}),Jt.setEnabled(!e.muted),ji.setReducedMotion(e.reduceMotion),sn.setReducedMotion(e.reduceMotion),Qn?.setReducedMotion(e.reduceMotion)});const n=(e,t,i,s=1)=>{const r=document.getElementById(e),a=document.getElementById(`${e}-out`),o=()=>{a&&(a.textContent=`${Math.round(Ht[t]*100)}%`)};i==="check"?r.checked=Ht[t]:i==="range"?r.value=String(Math.round(Ht[t]*100)):r.value=Ht[t],o(),r.addEventListener("input",()=>{const l=i==="check"?r.checked:i==="range"?Number(r.value)/100:r.value;Qv(t,l),o()})};n("set-master","master","range"),n("set-muted","muted","check"),n("set-reduce-motion","reduceMotion","check"),n("set-high-contrast","highContrast","check"),n("set-colorblind","colorblind","select"),n("set-ui-scale","uiScale","range"),n("set-crosshair-color","crosshairColor","select"),n("set-crosshair-size","crosshairSize","range"),Ff()}Dx();rx();lx();Yc();sx();vo("play");wx();F.mapSelect.value=Wn.id;Lx();$f();
