(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Gc="180",Sh=0,mu=1,Eh=2,ef=1,tf=2,Ai=3,es=0,Mn=1,fn=2,Ii=0,mr=1,fi=2,gu=3,_u=4,bh=5,xs=100,Th=101,wh=102,Ah=103,Rh=104,Ch=200,Ph=201,Lh=202,Dh=203,Fl=204,Ol=205,Ih=206,Uh=207,Nh=208,Fh=209,Oh=210,Bh=211,zh=212,kh=213,Vh=214,Bl=0,zl=1,kl=2,_r=3,Vl=4,Hl=5,Gl=6,Wl=7,nf=0,Hh=1,Gh=2,Zi=0,sf=1,rf=2,af=3,Do=4,of=5,lf=6,cf=7,uf=300,vr=301,xr=302,Xl=303,ql=304,Io=306,$l=1e3,Es=1001,Yl=1002,pn=1003,Wh=1004,ya=1005,hi=1006,$o=1007,bs=1008,vi=1009,df=1010,ff=1011,ea=1012,Wc=1013,Ds=1014,Pi=1015,gi=1016,Xc=1017,qc=1018,ta=1020,hf=35902,pf=35899,mf=1021,gf=1022,kn=1023,na=1026,ia=1027,_f=1028,$c=1029,vf=1030,Yc=1031,Kc=1033,eo=33776,to=33777,no=33778,io=33779,Kl=35840,jl=35841,Zl=35842,Jl=35843,Ql=36196,ec=37492,tc=37496,nc=37808,ic=37809,sc=37810,rc=37811,ac=37812,oc=37813,lc=37814,cc=37815,uc=37816,dc=37817,fc=37818,hc=37819,pc=37820,mc=37821,gc=36492,_c=36494,vc=36495,xc=36283,Mc=36284,yc=36285,Sc=36286,Xh=3200,qh=3201,xf=0,$h=1,Ki="",Tn="srgb",Mr="srgb-linear",mo="linear",St="srgb",Hs=7680,vu=519,Yh=512,Kh=513,jh=514,Mf=515,Zh=516,Jh=517,Qh=518,ep=519,Ec=35044,Yo=35048,xu="300 es",pi=2e3,go=2001;class br{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mu=1234567;const $r=Math.PI/180,sa=180/Math.PI;function Ui(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function jc(n,e){return(n%e+e)%e}function tp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function np(n,e,t){return n!==e?(t-n)/(e-n):0}function Yr(n,e,t){return(1-t)*n+t*e}function ip(n,e,t,i){return Yr(n,e,1-Math.exp(-t*i))}function sp(n,e=1){return e-Math.abs(jc(n,e*2)-e)}function rp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ap(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function op(n,e){return n+Math.floor(Math.random()*(e-n+1))}function lp(n,e){return n+Math.random()*(e-n)}function cp(n){return n*(.5-Math.random())}function up(n){n!==void 0&&(Mu=n);let e=Mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dp(n){return n*$r}function fp(n){return n*sa}function hp(n){return(n&n-1)===0&&n!==0}function pp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gp(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),f=r((e-i)/2),h=a((e-i)/2),p=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*f,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Et(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Uo={DEG2RAD:$r,RAD2DEG:sa,generateUUID:Ui,clamp:ft,euclideanModulo:jc,mapLinear:tp,inverseLerp:np,lerp:Yr,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:ap,randInt:op,randFloat:lp,randFloatSpread:cp,seededRandom:up,degToRad:dp,radToDeg:fp,isPowerOfTwo:hp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:Et,denormalize:si};class Le{constructor(e=0,t=0){Le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ha{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3];const h=r[a+0],p=r[a+1],_=r[a+2],M=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=_,e[t+3]=M;return}if(f!==M||l!==h||c!==p||u!==_){let m=1-o;const d=l*h+c*p+u*_+f*M,w=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){const D=Math.sqrt(T),L=Math.atan2(D,d*w);m=Math.sin(m*L)/D,o=Math.sin(o*L)/D}const S=o*w;if(l=l*m+h*S,c=c*m+p*S,u=u*m+_*S,f=f*m+M*S,m===1-o){const D=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=D,c*=D,u*=D,f*=D}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+u*f+l*p-c*h,e[t+1]=l*_+u*h+c*f-o*p,e[t+2]=c*_+u*p+o*h-l*f,e[t+3]=u*_-o*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f-h*p*_;break;case"YXZ":this._x=h*u*f+c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f+h*p*_;break;case"ZXY":this._x=h*u*f-c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f-h*p*_;break;case"ZYX":this._x=h*u*f-c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f+h*p*_;break;case"YZX":this._x=h*u*f+c*p*_,this._y=c*p*f+h*u*_,this._z=c*u*_-h*p*f,this._w=c*u*f-h*p*_;break;case"XZY":this._x=h*u*f-c*p*_,this._y=c*p*f-h*u*_,this._z=c*u*_+h*p*f,this._w=c*u*f+h*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>f){const p=2*Math.sqrt(1+i-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){const p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*f+this._w*h,this._x=i*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ko.copy(this).projectOnVector(e),this.sub(Ko)}reflect(e){return this.sub(Ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ko=new N,yu=new ha;class st{constructor(e,t,i,s,r,a,o,l,c){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],_=i[8],M=s[0],m=s[3],d=s[6],w=s[1],T=s[4],S=s[7],D=s[2],L=s[5],O=s[8];return r[0]=a*M+o*w+l*D,r[3]=a*m+o*T+l*L,r[6]=a*d+o*S+l*O,r[1]=c*M+u*w+f*D,r[4]=c*m+u*T+f*L,r[7]=c*d+u*S+f*O,r[2]=h*M+p*w+_*D,r[5]=h*m+p*T+_*L,r[8]=h*d+p*S+_*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,p=c*r-a*l,_=t*f+i*h+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=f*M,e[1]=(s*c-u*i)*M,e[2]=(o*i-s*a)*M,e[3]=h*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=p*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(jo.makeScale(e,t)),this}rotate(e){return this.premultiply(jo.makeRotation(-e)),this}translate(e,t){return this.premultiply(jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const jo=new st;function yf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _p(){const n=_o("canvas");return n.style.display="block",n}const Su={};function ra(n){n in Su||(Su[n]=!0,console.warn(n))}function vp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Eu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){const n={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ra("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ra("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Mr]:{primaries:e,whitePoint:i,transfer:mo,toXYZ:Eu,fromXYZ:bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Eu,fromXYZ:bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}const mt=xp();function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Gs;class Mp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gs===void 0&&(Gs=_o("canvas")),Gs.width=e.width,Gs.height=e.height;const s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_o("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yp=0;class Zc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zo(s[a].image)):r.push(Zo(s[a]))}else r=Zo(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Zo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sp=0;const Jo=new N;class yn extends br{constructor(e=yn.DEFAULT_IMAGE,t=yn.DEFAULT_MAPPING,i=Es,s=Es,r=hi,a=bs,o=kn,l=vi,c=yn.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Ui(),this.name="",this.source=new Zc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jo).x}get height(){return this.source.getSize(Jo).y}get depth(){return this.source.getSize(Jo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $l:e.x=e.x-Math.floor(e.x);break;case Es:e.x=e.x<0?0:1;break;case Yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $l:e.y=e.y-Math.floor(e.y);break;case Es:e.y=e.y<0?0:1;break;case Yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=uf;yn.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,t=0,i=0,s=1){Tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],_=l[9],M=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,S=(p+1)/2,D=(d+1)/2,L=(u+h)/4,O=(f+M)/4,U=(_+m)/4;return T>S&&T>D?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=L/i,r=O/i):S>D?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=L/s,r=U/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=O/r,s=U/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-_)*(m-_)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(m-_)/w,this.y=(f-M)/w,this.z=(h-u)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ep extends br{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new yn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends Ep{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Sf extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bp extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tr{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sa.copy(i.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Ea.subVectors(this.max,Dr),Ws.subVectors(e.a,Dr),Xs.subVectors(e.b,Dr),qs.subVectors(e.c,Dr),Vi.subVectors(Xs,Ws),Hi.subVectors(qs,Xs),ls.subVectors(Ws,qs);let t=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-ls.z,ls.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,ls.z,0,-ls.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-ls.y,ls.x,0];return!Qo(t,Ws,Xs,qs,Ea)||(t=[1,0,0,0,1,0,0,0,1],!Qo(t,Ws,Xs,qs,Ea))?!1:(ba.crossVectors(Vi,Hi),t=[ba.x,ba.y,ba.z],Qo(t,Ws,Xs,qs,Ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Si=[new N,new N,new N,new N,new N,new N,new N,new N],ei=new N,Sa=new Tr,Ws=new N,Xs=new N,qs=new N,Vi=new N,Hi=new N,ls=new N,Dr=new N,Ea=new N,ba=new N,cs=new N;function Qo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){cs.fromArray(n,r);const o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),u=i.dot(cs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Tp=new Tr,Ir=new N,el=new N;class pa{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Tp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);const t=Ir.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ir,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(el.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(el)),this.expandByPoint(Ir.copy(e.center).sub(el))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ei=new N,tl=new N,Ta=new N,Gi=new N,nl=new N,wa=new N,il=new N;class No{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){tl.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(tl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ta),o=Gi.dot(this.direction),l=-Gi.dot(Ta),c=Gi.lengthSq(),u=Math.abs(1-a*a);let f,h,p,_;if(u>0)if(f=a*l-o,h=a*o-l,_=r*u,f>=0)if(h>=-_)if(h<=_){const M=1/u;f*=M,h*=M,p=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tl).addScaledVector(Ta,h),p}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);const i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,s,r){nl.subVectors(t,e),wa.subVectors(i,e),il.crossVectors(nl,wa);let a=this.direction.dot(il),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gi.subVectors(this.origin,e);const l=o*this.direction.dot(wa.crossVectors(Gi,wa));if(l<0)return null;const c=o*this.direction.dot(nl.cross(Gi));if(c<0||l+c>a)return null;const u=-o*Gi.dot(il);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt{constructor(e,t,i,s,r,a,o,l,c,u,f,h,p,_,M,m){Pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,f,h,p,_,M,m)}set(e,t,i,s,r,a,o,l,c,u,f,h,p,_,M,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=_,d[11]=M,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=a*u,p=a*f,_=o*u,M=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+_*c,t[5]=h-M*c,t[9]=-o*l,t[2]=M-h*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,p=l*f,_=c*u,M=c*f;t[0]=h+M*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=M+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,p=l*f,_=c*u,M=c*f;t[0]=h-M*o,t[4]=-a*f,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=M-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,p=a*f,_=o*u,M=o*f;t[0]=l*u,t[4]=_*c-p,t[8]=h*c+M,t[1]=l*f,t[5]=M*c+h,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,_=o*l,M=o*c;t[0]=l*u,t[4]=M-h*f,t[8]=_*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+_,t[10]=h-M*f}else if(e.order==="XZY"){const h=a*l,p=a*c,_=o*l,M=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+M,t[5]=a*u,t[9]=p*f-_,t[2]=_*f-p,t[6]=o*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wp,e,Ap)}lookAt(e,t,i){const s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Wi.crossVectors(i,Un),Wi.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Wi.crossVectors(i,Un)),Wi.normalize(),Aa.crossVectors(Un,Wi),s[0]=Wi.x,s[4]=Aa.x,s[8]=Un.x,s[1]=Wi.y,s[5]=Aa.y,s[9]=Un.y,s[2]=Wi.z,s[6]=Aa.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],_=i[2],M=i[6],m=i[10],d=i[14],w=i[3],T=i[7],S=i[11],D=i[15],L=s[0],O=s[4],U=s[8],y=s[12],g=s[1],B=s[5],z=s[9],H=s[13],te=s[2],J=s[6],se=s[10],ue=s[14],ne=s[3],F=s[7],v=s[11],k=s[15];return r[0]=a*L+o*g+l*te+c*ne,r[4]=a*O+o*B+l*J+c*F,r[8]=a*U+o*z+l*se+c*v,r[12]=a*y+o*H+l*ue+c*k,r[1]=u*L+f*g+h*te+p*ne,r[5]=u*O+f*B+h*J+p*F,r[9]=u*U+f*z+h*se+p*v,r[13]=u*y+f*H+h*ue+p*k,r[2]=_*L+M*g+m*te+d*ne,r[6]=_*O+M*B+m*J+d*F,r[10]=_*U+M*z+m*se+d*v,r[14]=_*y+M*H+m*ue+d*k,r[3]=w*L+T*g+S*te+D*ne,r[7]=w*O+T*B+S*J+D*F,r[11]=w*U+T*z+S*se+D*v,r[15]=w*y+T*H+S*ue+D*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],_=e[3],M=e[7],m=e[11],d=e[15];return _*(+r*l*f-s*c*f-r*o*h+i*c*h+s*o*p-i*l*p)+M*(+t*l*p-t*c*h+r*a*h-s*a*p+s*c*u-r*l*u)+m*(+t*c*f-t*o*p-r*a*f+i*a*p+r*o*u-i*c*u)+d*(-s*o*u-t*l*f+t*o*h+s*a*f-i*a*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],_=e[12],M=e[13],m=e[14],d=e[15],w=f*m*c-M*h*c+M*l*p-o*m*p-f*l*d+o*h*d,T=_*h*c-u*m*c-_*l*p+a*m*p+u*l*d-a*h*d,S=u*M*c-_*f*c+_*o*p-a*M*p-u*o*d+a*f*d,D=_*f*l-u*M*l-_*o*h+a*M*h+u*o*m-a*f*m,L=t*w+i*T+s*S+r*D;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return e[0]=w*O,e[1]=(M*h*r-f*m*r-M*s*p+i*m*p+f*s*d-i*h*d)*O,e[2]=(o*m*r-M*l*r+M*s*c-i*m*c-o*s*d+i*l*d)*O,e[3]=(f*l*r-o*h*r-f*s*c+i*h*c+o*s*p-i*l*p)*O,e[4]=T*O,e[5]=(u*m*r-_*h*r+_*s*p-t*m*p-u*s*d+t*h*d)*O,e[6]=(_*l*r-a*m*r-_*s*c+t*m*c+a*s*d-t*l*d)*O,e[7]=(a*h*r-u*l*r+u*s*c-t*h*c-a*s*p+t*l*p)*O,e[8]=S*O,e[9]=(_*f*r-u*M*r-_*i*p+t*M*p+u*i*d-t*f*d)*O,e[10]=(a*M*r-_*o*r+_*i*c-t*M*c-a*i*d+t*o*d)*O,e[11]=(u*o*r-a*f*r-u*i*c+t*f*c+a*i*p-t*o*p)*O,e[12]=D*O,e[13]=(u*M*s-_*f*s+_*i*h-t*M*h-u*i*m+t*f*m)*O,e[14]=(_*o*s-a*M*s-_*i*l+t*M*l+a*i*m-t*o*m)*O,e[15]=(a*f*s-u*o*s+u*i*l-t*f*l-a*i*h+t*o*h)*O,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,p=r*u,_=r*f,M=a*u,m=a*f,d=o*f,w=l*c,T=l*u,S=l*f,D=i.x,L=i.y,O=i.z;return s[0]=(1-(M+d))*D,s[1]=(p+S)*D,s[2]=(_-T)*D,s[3]=0,s[4]=(p-S)*L,s[5]=(1-(h+d))*L,s[6]=(m+w)*L,s[7]=0,s[8]=(_+T)*O,s[9]=(m-w)*O,s[10]=(1-(h+M))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=$s.set(s[0],s[1],s[2]).length();const a=$s.set(s[4],s[5],s[6]).length(),o=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);const c=1/r,u=1/a,f=1/o;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,t.setFromRotationMatrix(ti),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=pi,l=!1){const c=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s);let _,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===pi)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===go)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=pi,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s);let _,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===pi)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===go)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const $s=new N,ti=new Pt,wp=new N(0,0,0),Ap=new N(1,1,1),Wi=new N,Aa=new N,Un=new N,Tu=new Pt,wu=new ha;class xi{constructor(e=0,t=0,i=0,s=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wu.setFromEuler(this),this.setFromQuaternion(wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class Jc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Rp=0;const Au=new N,Ys=new ha,bi=new Pt,Ra=new N,Ur=new N,Cp=new N,Pp=new ha,Ru=new N(1,0,0),Cu=new N(0,1,0),Pu=new N(0,0,1),Lu={type:"added"},Lp={type:"removed"},Ks={type:"childadded",child:null},sl={type:"childremoved",child:null};class $t extends br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new N,t=new xi,i=new ha,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new st}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(Ru,e)}rotateY(e){return this.rotateOnAxis(Cu,e)}rotateZ(e){return this.rotateOnAxis(Pu,e)}translateOnAxis(e,t){return Au.copy(e).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ru,e)}translateY(e){return this.translateOnAxis(Cu,e)}translateZ(e){return this.translateOnAxis(Pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ra.copy(e):Ra.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Ur,Ra,this.up):bi.lookAt(Ra,Ur,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(bi),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lu),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lp),sl.child=e,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lu),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Pp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}$t.DEFAULT_UP=new N(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ni=new N,Ti=new N,rl=new N,wi=new N,js=new N,Zs=new N,Du=new N,al=new N,ol=new N,ll=new N,cl=new Tt,ul=new Tt,dl=new Tt;class Xn{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Ti.subVectors(i,t),rl.subVectors(e,t);const a=ni.dot(ni),o=ni.dot(Ti),l=ni.dot(rl),c=Ti.dot(Ti),u=Ti.dot(rl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-p-_,_,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return cl.setScalar(0),ul.setScalar(0),dl.setScalar(0),cl.fromBufferAttribute(e,t),ul.fromBufferAttribute(e,i),dl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(ul,r.y),a.addScaledVector(dl,r.z),a}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Ti.subVectors(e,t),ni.cross(Ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ni.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Xn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;js.subVectors(s,i),Zs.subVectors(r,i),al.subVectors(e,i);const l=js.dot(al),c=Zs.dot(al);if(l<=0&&c<=0)return t.copy(i);ol.subVectors(e,s);const u=js.dot(ol),f=Zs.dot(ol);if(u>=0&&f<=u)return t.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(js,a);ll.subVectors(e,r);const p=js.dot(ll),_=Zs.dot(ll);if(_>=0&&p<=_)return t.copy(r);const M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Zs,o);const m=u*_-p*f;if(m<=0&&f-u>=0&&p-_>=0)return Du.subVectors(r,s),o=(f-u)/(f-u+(p-_)),t.copy(s).addScaledVector(Du,o);const d=1/(m+M+h);return a=M*d,o=h*d,t.copy(i).addScaledVector(js,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function fl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Fe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=jc(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=fl(a,r,e+1/3),this.g=fl(a,r,e),this.b=fl(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){const i=Ef[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return mt.workingToColorSpace(gn.copy(this),e),Math.round(ft(gn.r*255,0,255))*65536+Math.round(ft(gn.g*255,0,255))*256+Math.round(ft(gn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(gn.copy(this),t);const i=gn.r,s=gn.g,r=gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Tn){mt.workingToColorSpace(gn.copy(this),e);const t=gn.r,i=gn.g,s=gn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Ca);const i=Yr(Xi.h,Ca.h,t),s=Yr(Xi.s,Ca.s,t),r=Yr(Xi.l,Ca.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new Fe;Fe.NAMES=Ef;let Dp=0;class rs extends br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=mr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Ol,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(i.blending=this.blending),this.side!==es&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ol&&(i.blendDst=this.blendDst),this.blendEquation!==xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Qn extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yt=new N,Pa=new Le;let Ip=0;class An{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ec,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Et(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ec&&(e.usage=this.usage),e}}class bf extends An{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Tf extends An{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ht extends An{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Up=0;const Gn=new Pt,hl=new $t,Js=new N,Nn=new Tr,Nr=new Tr,rn=new N;class Xt extends br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yf(e)?Tf:bf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,i){return Gn.makeTranslation(e,t,i),this.applyMatrix4(Gn),this}scale(e,t,i){return Gn.makeScale(e,t,i),this.applyMatrix4(Gn),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Nn.min,Nr.min),Nn.expandByPoint(rn),rn.addVectors(Nn.max,Nr.max),Nn.expandByPoint(rn)):(Nn.expandByPoint(Nr.min),Nn.expandByPoint(Nr.max))}Nn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(rn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)rn.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(e,c),rn.add(Js)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new N,l[U]=new N;const c=new N,u=new N,f=new N,h=new Le,p=new Le,_=new Le,M=new N,m=new N;function d(U,y,g){c.fromBufferAttribute(i,U),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,g),h.fromBufferAttribute(r,U),p.fromBufferAttribute(r,y),_.fromBufferAttribute(r,g),u.sub(c),f.sub(c),p.sub(h),_.sub(h);const B=1/(p.x*_.y-_.x*p.y);isFinite(B)&&(M.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(B),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(B),o[U].add(M),o[y].add(M),o[g].add(M),l[U].add(m),l[y].add(m),l[g].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,y=w.length;U<y;++U){const g=w[U],B=g.start,z=g.count;for(let H=B,te=B+z;H<te;H+=3)d(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const T=new N,S=new N,D=new N,L=new N;function O(U){D.fromBufferAttribute(s,U),L.copy(D);const y=o[U];T.copy(y),T.sub(D.multiplyScalar(D.dot(y))).normalize(),S.crossVectors(L,y);const B=S.dot(l[U])<0?-1:1;a.setXYZW(U,T.x,T.y,T.z,B)}for(let U=0,y=w.length;U<y;++U){const g=w[U],B=g.start,z=g.count;for(let H=B,te=B+z;H<te;H+=3)O(e.getX(H+0)),O(e.getX(H+1)),O(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,f=new N;if(e)for(let h=0,p=e.count;h<p;h+=3){const _=e.getX(h+0),M=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let p=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*u;for(let d=0;d<u;d++)h[_++]=c[p++]}return new An(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Iu=new Pt,us=new No,La=new pa,Uu=new N,Da=new N,Ia=new N,Ua=new N,pl=new N,Na=new N,Nu=new N,Fa=new N;class ke extends $t{constructor(e=new Xt,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],f=r[l];u!==0&&(pl.fromBufferAttribute(f,e),a?Na.addScaledVector(pl,u):Na.addScaledVector(pl.sub(t),u))}t.add(Na)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(La.containsPoint(us.origin)===!1&&(us.intersectSphere(La,Uu)===null||us.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(Iu.copy(r).invert(),us.copy(e.ray).applyMatrix4(Iu),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=h.length;_<M;_++){const m=h[_],d=a[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,D=T;S<D;S+=3){const L=o.getX(S),O=o.getX(S+1),U=o.getX(S+2);s=Oa(this,d,e,i,c,u,f,L,O,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=_,d=M;m<d;m+=3){const w=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);s=Oa(this,a,e,i,c,u,f,w,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=h.length;_<M;_++){const m=h[_],d=a[m.materialIndex],w=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,D=T;S<D;S+=3){const L=S,O=S+1,U=S+2;s=Oa(this,d,e,i,c,u,f,L,O,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=_,d=M;m<d;m+=3){const w=m,T=m+1,S=m+2;s=Oa(this,a,e,i,c,u,f,w,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Np(n,e,t,i,s,r,a,o){let l;if(e.side===Mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===es,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:n}}function Oa(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Da),n.getVertexPosition(l,Ia),n.getVertexPosition(c,Ua);const u=Np(n,e,t,i,Da,Ia,Ua,Nu);if(u){const f=new N;Xn.getBarycoord(Nu,Da,Ia,Ua,f),s&&(u.uv=Xn.getInterpolatedAttribute(s,o,l,c,f,new Le)),r&&(u.uv1=Xn.getInterpolatedAttribute(r,o,l,c,f,new Le)),a&&(u.normal=Xn.getInterpolatedAttribute(a,o,l,c,f,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new N,materialIndex:0};Xn.getNormal(Da,Ia,Ua,h.normal),u.face=h,u.barycoord=f}return u}class Wt extends Xt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,p=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(f,2));function _(M,m,d,w,T,S,D,L,O,U,y){const g=S/O,B=D/U,z=S/2,H=D/2,te=L/2,J=O+1,se=U+1;let ue=0,ne=0;const F=new N;for(let v=0;v<se;v++){const k=v*B-H;for(let V=0;V<J;V++){const oe=V*g-z;F[M]=oe*w,F[m]=k*T,F[d]=te,c.push(F.x,F.y,F.z),F[M]=0,F[m]=0,F[d]=L>0?1:-1,u.push(F.x,F.y,F.z),f.push(V/O),f.push(1-v/U),ue+=1}}for(let v=0;v<U;v++)for(let k=0;k<O;k++){const V=h+k+J*v,oe=h+k+J*(v+1),ie=h+(k+1)+J*(v+1),he=h+(k+1)+J*v;l.push(V,oe,he),l.push(oe,ie,he),ne+=6}o.addGroup(p,ne,y),p+=ne,h+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function bn(n){const e={};for(let t=0;t<n.length;t++){const i=yr(n[t]);for(const s in i)e[s]=i[s]}return e}function Fp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const aa={clone:yr,merge:bn};var Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=Fp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Af extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qi=new N,Fu=new Le,Ou=new Le;class xn extends Af{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sa*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Fu,Ou),t.subVectors(Ou,Fu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($r*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qs=-90,er=1;class zp extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(Qs,er,e,t);s.layers=this.layers,this.add(s);const r=new xn(Qs,er,e,t);r.layers=this.layers,this.add(r);const a=new xn(Qs,er,e,t);a.layers=this.layers,this.add(a);const o=new xn(Qs,er,e,t);o.layers=this.layers,this.add(o);const l=new xn(Qs,er,e,t);l.layers=this.layers,this.add(l);const c=new xn(Qs,er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===go)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Rf extends yn{constructor(e=[],t=vr,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kp extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Rf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wt(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Ii});r.uniforms.tEquirect.value=t;const a=new ke(s,r),o=t.minFilter;return t.minFilter===bs&&(t.minFilter=hi),new zp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class xt extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vp={type:"move"};class ml{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,i),d=this._getHandJoint(c,M);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&h>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Qc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=i}clone(){return new Qc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class vo extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Hp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ec,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const En=new N;class xo{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=si(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Et(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new An(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Mo extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let tr;const Fr=new N,nr=new N,ir=new N,sr=new Le,Or=new Le,Cf=new Pt,Ba=new N,Br=new N,za=new N,Bu=new Le,gl=new Le,zu=new Le;class bc extends $t{constructor(e=new Mo){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Hp(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new xo(i,3,0,!1)),tr.setAttribute("uv",new xo(i,2,3,!1))}this.geometry=tr,this.material=e,this.center=new Le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),Cf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;ka(Ba.set(-.5,-.5,0),ir,a,nr,s,r),ka(Br.set(.5,-.5,0),ir,a,nr,s,r),ka(za.set(.5,.5,0),ir,a,nr,s,r),Bu.set(0,0),gl.set(1,0),zu.set(1,1);let o=e.ray.intersectTriangle(Ba,Br,za,!1,Fr);if(o===null&&(ka(Br.set(-.5,.5,0),ir,a,nr,s,r),gl.set(0,1),o=e.ray.intersectTriangle(Ba,za,Br,!1,Fr),o===null))return;const l=e.ray.origin.distanceTo(Fr);l<e.near||l>e.far||t.push({distance:l,point:Fr.clone(),uv:Xn.getInterpolation(Fr,Ba,Br,za,Bu,gl,zu,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ka(n,e,t,i,s,r){sr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Or.x=r*sr.x-s*sr.y,Or.y=s*sr.x+r*sr.y):Or.copy(sr),n.copy(e),n.x+=Or.x,n.y+=Or.y,n.applyMatrix4(Cf)}class Pf extends yn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=pn,u=pn,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _l=new N,Gp=new N,Wp=new st;class _s{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=_l.subVectors(i,t).cross(Gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(_l),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Wp.getNormalMatrix(e),s=this.coplanarPoint(_l).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new pa,Xp=new Le(.5,.5),Va=new N;class eu{constructor(e=new _s,t=new _s,i=new _s,s=new _s,r=new _s,a=new _s){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pi,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],p=r[7],_=r[8],M=r[9],m=r[10],d=r[11],w=r[12],T=r[13],S=r[14],D=r[15];if(s[0].setComponents(c-a,p-u,d-_,D-w).normalize(),s[1].setComponents(c+a,p+u,d+_,D+w).normalize(),s[2].setComponents(c+o,p+f,d+M,D+T).normalize(),s[3].setComponents(c-o,p-f,d-M,D-T).normalize(),i)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,p-h,d-m,D-S).normalize();else if(s[4].setComponents(c-l,p-h,d-m,D-S).normalize(),t===pi)s[5].setComponents(c+l,p+h,d+m,D+S).normalize();else if(t===go)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);const t=Xp.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Va.x=s.normal.x>0?e.max.x:e.min.x,Va.y=s.normal.y>0?e.max.y:e.min.y,Va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lf extends rs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yo=new N,So=new N,ku=new Pt,zr=new No,Ha=new pa,vl=new N,Vu=new N;class qp extends $t{constructor(e=new Xt,t=new Lf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)yo.fromBufferAttribute(t,s-1),So.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=yo.distanceTo(So);e.setAttribute("lineDistance",new ht(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;ku.copy(s).invert(),zr.copy(e.ray).applyMatrix4(ku);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let M=p,m=_-1;M<m;M+=c){const d=u.getX(M),w=u.getX(M+1),T=Ga(this,e,zr,l,d,w,M);T&&t.push(T)}if(this.isLineLoop){const M=u.getX(_-1),m=u.getX(p),d=Ga(this,e,zr,l,M,m,_-1);d&&t.push(d)}}else{const p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let M=p,m=_-1;M<m;M+=c){const d=Ga(this,e,zr,l,M,M+1,M);d&&t.push(d)}if(this.isLineLoop){const M=Ga(this,e,zr,l,_-1,p,_-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ga(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(yo.fromBufferAttribute(o,s),So.fromBufferAttribute(o,r),t.distanceSqToSegment(yo,So,vl,Vu)>i)return;vl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(vl);if(!(c<e.near||c>e.far))return{distance:c,point:Vu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Hu=new N,Gu=new N;class $p extends qp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Hu.fromBufferAttribute(t,s),Gu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Hu.distanceTo(Gu);e.setAttribute("lineDistance",new ht(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Df extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Wu=new Pt,Tc=new No,Wa=new pa,Xa=new N;class If extends $t{constructor(e=new Xt,t=new Df){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,e.ray.intersectsSphere(Wa)===!1)return;Wu.copy(s).invert(),Tc.copy(e.ray).applyMatrix4(Wu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=h,M=p;_<M;_++){const m=c.getX(_);Xa.fromBufferAttribute(f,m),Xu(Xa,m,l,s,e,t,this)}}else{const h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=h,M=p;_<M;_++)Xa.fromBufferAttribute(f,_),Xu(Xa,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xu(n,e,t,i,s,r,a){const o=Tc.distanceSqToPoint(n);if(o<t){const l=new N;Tc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Uf extends yn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nf extends yn{constructor(e,t,i=Ds,s,r,a,o=pn,l=pn,c,u=na,f=1){if(u!==na&&u!==ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ff extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class As extends Xt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,p=2*f+h,_=i*2+r,M=s+1,m=new N,d=new N;for(let w=0;w<=_;w++){let T=0,S=0,D=0,L=0;if(w<=i){const y=w/i,g=y*Math.PI/2;S=-u-e*Math.cos(g),D=e*Math.sin(g),L=-e*Math.cos(g),T=y*f}else if(w<=i+r){const y=(w-i)/r;S=-u+y*t,D=e,L=0,T=f+y*h}else{const y=(w-i-r)/i,g=y*Math.PI/2;S=u+e*Math.sin(g),D=e*Math.cos(g),L=e*Math.sin(g),T=f+h+y*f}const O=Math.max(0,Math.min(1,T/p));let U=0;w===0?U=.5/s:w===_&&(U=-.5/s);for(let y=0;y<=s;y++){const g=y/s,B=g*Math.PI*2,z=Math.sin(B),H=Math.cos(B);d.x=-D*H,d.y=S,d.z=D*z,o.push(d.x,d.y,d.z),m.set(-D*H,L,D*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(g+U,O)}if(w>0){const y=(w-1)*M;for(let g=0;g<s;g++){const B=y+g,z=y+g+1,H=w*M+g,te=w*M+g+1;a.push(B,z,H),a.push(z,te,H)}}}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new As(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Fo extends Xt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new N,u=new Le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const p=i+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Mi extends Xt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],p=[];let _=0;const M=[],m=i/2;let d=0;w(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(p,2));function w(){const S=new N,D=new N;let L=0;const O=(t-e)/i;for(let U=0;U<=r;U++){const y=[],g=U/r,B=g*(t-e)+e;for(let z=0;z<=s;z++){const H=z/s,te=H*l+o,J=Math.sin(te),se=Math.cos(te);D.x=B*J,D.y=-g*i+m,D.z=B*se,f.push(D.x,D.y,D.z),S.set(J,O,se).normalize(),h.push(S.x,S.y,S.z),p.push(H,1-g),y.push(_++)}M.push(y)}for(let U=0;U<s;U++)for(let y=0;y<r;y++){const g=M[y][U],B=M[y+1][U],z=M[y+1][U+1],H=M[y][U+1];(e>0||y!==0)&&(u.push(g,B,H),L+=3),(t>0||y!==r-1)&&(u.push(B,z,H),L+=3)}c.addGroup(d,L,0),d+=L}function T(S){const D=_,L=new Le,O=new N;let U=0;const y=S===!0?e:t,g=S===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,m*g,0),h.push(0,g,0),p.push(.5,.5),_++;const B=_;for(let z=0;z<=s;z++){const te=z/s*l+o,J=Math.cos(te),se=Math.sin(te);O.x=y*se,O.y=m*g,O.z=y*J,f.push(O.x,O.y,O.z),h.push(0,g,0),L.x=J*.5+.5,L.y=se*.5*g+.5,p.push(L.x,L.y),_++}for(let z=0;z<s;z++){const H=D+z,te=B+z;S===!0?u.push(te,te+1,H):u.push(te+1,te,H),U+=3}c.addGroup(d,U,S===!0?1:2),d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wr extends Mi{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new wr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class tu extends Xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){const T=new N,S=new N,D=new N;for(let L=0;L<t.length;L+=3)p(t[L+0],T),p(t[L+1],S),p(t[L+2],D),l(T,S,D,w)}function l(w,T,S,D){const L=D+1,O=[];for(let U=0;U<=L;U++){O[U]=[];const y=w.clone().lerp(S,U/L),g=T.clone().lerp(S,U/L),B=L-U;for(let z=0;z<=B;z++)z===0&&U===L?O[U][z]=y:O[U][z]=y.clone().lerp(g,z/B)}for(let U=0;U<L;U++)for(let y=0;y<2*(L-U)-1;y++){const g=Math.floor(y/2);y%2===0?(h(O[U][g+1]),h(O[U+1][g]),h(O[U][g])):(h(O[U][g+1]),h(O[U+1][g+1]),h(O[U+1][g]))}}function c(w){const T=new N;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(w),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function u(){const w=new N;for(let T=0;T<r.length;T+=3){w.x=r[T+0],w.y=r[T+1],w.z=r[T+2];const S=m(w)/2/Math.PI+.5,D=d(w)/Math.PI+.5;a.push(S,1-D)}_(),f()}function f(){for(let w=0;w<a.length;w+=6){const T=a[w+0],S=a[w+2],D=a[w+4],L=Math.max(T,S,D),O=Math.min(T,S,D);L>.9&&O<.1&&(T<.2&&(a[w+0]+=1),S<.2&&(a[w+2]+=1),D<.2&&(a[w+4]+=1))}}function h(w){r.push(w.x,w.y,w.z)}function p(w,T){const S=w*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function _(){const w=new N,T=new N,S=new N,D=new N,L=new Le,O=new Le,U=new Le;for(let y=0,g=0;y<r.length;y+=9,g+=6){w.set(r[y+0],r[y+1],r[y+2]),T.set(r[y+3],r[y+4],r[y+5]),S.set(r[y+6],r[y+7],r[y+8]),L.set(a[g+0],a[g+1]),O.set(a[g+2],a[g+3]),U.set(a[g+4],a[g+5]),D.copy(w).add(T).add(S).divideScalar(3);const B=m(D);M(L,g+0,w,B),M(O,g+2,T,B),M(U,g+4,S,B)}}function M(w,T,S,D){D<0&&w.x===1&&(a[T]=w.x-1),S.x===0&&S.z===0&&(a[T]=D/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tu(e.vertices,e.indices,e.radius,e.details)}}class Eo extends tu{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Eo(e.radius,e.detail)}}class Is extends Xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,p=[],_=[],M=[],m=[];for(let d=0;d<u;d++){const w=d*h-a;for(let T=0;T<c;T++){const S=T*f-r;_.push(S,-w,0),M.push(0,0,1),m.push(T/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){const T=w+c*d,S=w+c*(d+1),D=w+1+c*(d+1),L=w+1+c*d;p.push(T,S,L),p.push(S,D,L)}this.setIndex(p),this.setAttribute("position",new ht(_,3)),this.setAttribute("normal",new ht(M,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.width,e.height,e.widthSegments,e.heightSegments)}}class Oo extends Xt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let f=e;const h=(t-e)/s,p=new N,_=new Le;for(let M=0;M<=s;M++){for(let m=0;m<=i;m++){const d=r+m/i*a;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,u.push(_.x,_.y)}f+=h}for(let M=0;M<s;M++){const m=M*(i+1);for(let d=0;d<i;d++){const w=d+m,T=w,S=w+i+1,D=w+i+2,L=w+1;o.push(T,S,L),o.push(S,D,L)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _i extends Xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new N,h=new N,p=[],_=[],M=[],m=[];for(let d=0;d<=i;d++){const w=[],T=d/i;let S=0;d===0&&a===0?S=.5/t:d===i&&l===Math.PI&&(S=-.5/t);for(let D=0;D<=t;D++){const L=D/t;f.x=-e*Math.cos(s+L*r)*Math.sin(a+T*o),f.y=e*Math.cos(a+T*o),f.z=e*Math.sin(s+L*r)*Math.sin(a+T*o),_.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),m.push(L+S,1-T),w.push(c++)}u.push(w)}for(let d=0;d<i;d++)for(let w=0;w<t;w++){const T=u[d][w+1],S=u[d][w],D=u[d+1][w],L=u[d+1][w+1];(d!==0||a>0)&&p.push(T,S,L),(d!==i-1||l<Math.PI)&&p.push(S,D,L)}this.setIndex(p),this.setAttribute("position",new ht(_,3)),this.setAttribute("normal",new ht(M,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bo extends Xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new N,f=new N,h=new N;for(let p=0;p<=i;p++)for(let _=0;_<=s;_++){const M=_/s*r,m=p/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(_/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let _=1;_<=s;_++){const M=(s+1)*p+_-1,m=(s+1)*(p-1)+_-1,d=(s+1)*(p-1)+_,w=(s+1)*p+_;a.push(M,m,w),a.push(m,d,w)}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Yp extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Of extends rs{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Fe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xf,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Kp extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jp extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class nu extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class bo extends nu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const xl=new Pt,qu=new N,$u=new N;class Bf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eu,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),$u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($u),t.updateMatrixWorld(),xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Yu=new Pt,kr=new N,Ml=new N;class Zp extends Bf{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),kr.setFromMatrixPosition(e.matrixWorld),i.position.copy(kr),Ml.copy(i.position),Ml.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ml),i.updateMatrixWorld(),s.makeTranslation(-kr.x,-kr.y,-kr.z),Yu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu,i.coordinateSystem,i.reversedDepth)}}class zf extends nu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class iu extends Af{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Jp extends Bf{constructor(){super(new iu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class oa extends nu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Jp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Qp extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class kf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Ku=new Pt;class em{constructor(e,t,i=0,s=1/0){this.ray=new No(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Jc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ku.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ku),this}intersectObject(e,t=!0,i=[]){return wc(e,this,i,t),i.sort(ju),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)wc(e[s],this,i,t);return i.sort(ju),i}}function ju(n,e){return n.distance-e.distance}function wc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)wc(r[a],e,t,!0)}}function Zu(n,e,t,i){const s=tm(i);switch(t){case mf:return n*e;case _f:return n*e/s.components*s.byteLength;case $c:return n*e/s.components*s.byteLength;case vf:return n*e*2/s.components*s.byteLength;case Yc:return n*e*2/s.components*s.byteLength;case gf:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case Kc:return n*e*4/s.components*s.byteLength;case eo:case to:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jl:case Jl:return Math.max(n,16)*Math.max(e,8)/4;case Kl:case Zl:return Math.max(n,8)*Math.max(e,8)/2;case Ql:case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gc:case _c:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xc:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tm(n){switch(n){case vi:case df:return{byteLength:1,components:1};case ea:case ff:case gi:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case Ds:case Wc:case Pi:return{byteLength:4,components:1};case hf:case pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);function Vf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function nm(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,_)=>p.start-_.start);let h=0;for(let p=1;p<f.length;p++){const _=f[h],M=f[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++h,f[h]=M)}f.length=h+1;for(let p=0,_=f.length;p<_;p++){const M=f[p];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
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
#endif`,t0=`struct PhysicalMaterial {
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
}`,n0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V0=`float getShadowMask() {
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
}`,H0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:im,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:am,alphatest_fragment:om,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:um,batching_pars_vertex:dm,batching_vertex:fm,begin_vertex:hm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:_m,clipping_planes_fragment:vm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:Mm,clipping_planes_vertex:ym,color_fragment:Sm,color_pars_fragment:Em,color_pars_vertex:bm,color_vertex:Tm,common:wm,cube_uv_reflection_fragment:Am,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Pm,emissivemap_fragment:Lm,emissivemap_pars_fragment:Dm,colorspace_fragment:Im,colorspace_pars_fragment:Um,envmap_fragment:Nm,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Om,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Km,envmap_vertex:zm,fog_vertex:km,fog_pars_vertex:Vm,fog_fragment:Hm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:Xm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:$m,lights_pars_begin:Ym,lights_toon_fragment:jm,lights_toon_pars_fragment:Zm,lights_phong_fragment:Jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:e0,lights_physical_pars_fragment:t0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:a0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:u0,map_particle_fragment:d0,map_particle_pars_fragment:f0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:_0,morphtarget_pars_vertex:v0,morphtarget_vertex:x0,normal_fragment_begin:M0,normal_fragment_maps:y0,normal_pars_fragment:S0,normal_pars_vertex:E0,normal_vertex:b0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:D0,project_vertex:I0,dithering_fragment:U0,dithering_pars_fragment:N0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:z0,shadowmap_vertex:k0,shadowmask_pars_fragment:V0,skinbase_vertex:H0,skinning_pars_vertex:G0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:$0,tonemapping_fragment:Y0,tonemapping_pars_fragment:K0,transmission_fragment:j0,transmission_pars_fragment:Z0,uv_pars_fragment:J0,uv_pars_vertex:Q0,uv_vertex:eg,worldpos_vertex:tg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:ag,cube_frag:og,depth_vert:lg,depth_frag:cg,distanceRGBA_vert:ug,distanceRGBA_frag:dg,equirect_vert:fg,equirect_frag:hg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:_g,meshlambert_vert:vg,meshlambert_frag:xg,meshmatcap_vert:Mg,meshmatcap_frag:yg,meshnormal_vert:Sg,meshnormal_frag:Eg,meshphong_vert:bg,meshphong_frag:Tg,meshphysical_vert:wg,meshphysical_frag:Ag,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Pg,points_frag:Lg,shadow_vert:Dg,shadow_frag:Ig,sprite_vert:Ug,sprite_frag:Ng},Ee={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},di={basic:{uniforms:bn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:bn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:bn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:bn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:bn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Fe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:bn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:bn([Ee.points,Ee.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:bn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:bn([Ee.common,Ee.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:bn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:bn([Ee.sprite,Ee.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:bn([Ee.common,Ee.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:bn([Ee.lights,Ee.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};di.physical={uniforms:bn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const qa={r:0,b:0,g:0},fs=new xi,Fg=new Pt;function Og(n,e,t,i,s,r,a){const o=new Fe(0);let l=r===!0?0:1,c,u,f=null,h=0,p=null;function _(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?t:e).get(S)),S}function M(T){let S=!1;const D=_(T);D===null?d(o,l):D&&D.isColor&&(d(D,1),S=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,S){const D=_(S);D&&(D.isCubeTexture||D.mapping===Io)?(u===void 0&&(u=new ke(new Wt(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:yr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,O,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fs.copy(S.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(fs)),u.material.toneMapped=mt.getTransfer(D.colorSpace)!==St,(f!==D||h!==D.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=D,h=D.version,p=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new ke(new Is(2,2),new on({name:"BackgroundMaterial",uniforms:yr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=mt.getTransfer(D.colorSpace)!==St,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||h!==D.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=D,h=D.version,p=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,S){T.getRGB(qa,wf(n)),i.buffers.color.setClear(qa.r,qa.g,qa.b,S,a)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(o,l)},render:M,addToRenderList:m,dispose:w}}function Bg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(g,B,z,H,te){let J=!1;const se=f(H,z,B);r!==se&&(r=se,c(r.object)),J=p(g,H,z,te),J&&_(g,H,z,te),te!==null&&e.update(te,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(g,B,z,H),te!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function l(){return n.createVertexArray()}function c(g){return n.bindVertexArray(g)}function u(g){return n.deleteVertexArray(g)}function f(g,B,z){const H=z.wireframe===!0;let te=i[g.id];te===void 0&&(te={},i[g.id]=te);let J=te[B.id];J===void 0&&(J={},te[B.id]=J);let se=J[H];return se===void 0&&(se=h(l()),J[H]=se),se}function h(g){const B=[],z=[],H=[];for(let te=0;te<t;te++)B[te]=0,z[te]=0,H[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:z,attributeDivisors:H,object:g,attributes:{},index:null}}function p(g,B,z,H){const te=r.attributes,J=B.attributes;let se=0;const ue=z.getAttributes();for(const ne in ue)if(ue[ne].location>=0){const v=te[ne];let k=J[ne];if(k===void 0&&(ne==="instanceMatrix"&&g.instanceMatrix&&(k=g.instanceMatrix),ne==="instanceColor"&&g.instanceColor&&(k=g.instanceColor)),v===void 0||v.attribute!==k||k&&v.data!==k.data)return!0;se++}return r.attributesNum!==se||r.index!==H}function _(g,B,z,H){const te={},J=B.attributes;let se=0;const ue=z.getAttributes();for(const ne in ue)if(ue[ne].location>=0){let v=J[ne];v===void 0&&(ne==="instanceMatrix"&&g.instanceMatrix&&(v=g.instanceMatrix),ne==="instanceColor"&&g.instanceColor&&(v=g.instanceColor));const k={};k.attribute=v,v&&v.data&&(k.data=v.data),te[ne]=k,se++}r.attributes=te,r.attributesNum=se,r.index=H}function M(){const g=r.newAttributes;for(let B=0,z=g.length;B<z;B++)g[B]=0}function m(g){d(g,0)}function d(g,B){const z=r.newAttributes,H=r.enabledAttributes,te=r.attributeDivisors;z[g]=1,H[g]===0&&(n.enableVertexAttribArray(g),H[g]=1),te[g]!==B&&(n.vertexAttribDivisor(g,B),te[g]=B)}function w(){const g=r.newAttributes,B=r.enabledAttributes;for(let z=0,H=B.length;z<H;z++)B[z]!==g[z]&&(n.disableVertexAttribArray(z),B[z]=0)}function T(g,B,z,H,te,J,se){se===!0?n.vertexAttribIPointer(g,B,z,te,J):n.vertexAttribPointer(g,B,z,H,te,J)}function S(g,B,z,H){M();const te=H.attributes,J=z.getAttributes(),se=B.defaultAttributeValues;for(const ue in J){const ne=J[ue];if(ne.location>=0){let F=te[ue];if(F===void 0&&(ue==="instanceMatrix"&&g.instanceMatrix&&(F=g.instanceMatrix),ue==="instanceColor"&&g.instanceColor&&(F=g.instanceColor)),F!==void 0){const v=F.normalized,k=F.itemSize,V=e.get(F);if(V===void 0)continue;const oe=V.buffer,ie=V.type,he=V.bytesPerElement,X=ie===n.INT||ie===n.UNSIGNED_INT||F.gpuType===Wc;if(F.isInterleavedBufferAttribute){const j=F.data,fe=j.stride,ge=F.offset;if(j.isInstancedInterleavedBuffer){for(let ye=0;ye<ne.locationSize;ye++)d(ne.location+ye,j.meshPerAttribute);g.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ye=0;ye<ne.locationSize;ye++)m(ne.location+ye);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let ye=0;ye<ne.locationSize;ye++)T(ne.location+ye,k/ne.locationSize,ie,v,fe*he,(ge+k/ne.locationSize*ye)*he,X)}else{if(F.isInstancedBufferAttribute){for(let j=0;j<ne.locationSize;j++)d(ne.location+j,F.meshPerAttribute);g.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let j=0;j<ne.locationSize;j++)m(ne.location+j);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let j=0;j<ne.locationSize;j++)T(ne.location+j,k/ne.locationSize,ie,v,k*he,k/ne.locationSize*j*he,X)}}else if(se!==void 0){const v=se[ue];if(v!==void 0)switch(v.length){case 2:n.vertexAttrib2fv(ne.location,v);break;case 3:n.vertexAttrib3fv(ne.location,v);break;case 4:n.vertexAttrib4fv(ne.location,v);break;default:n.vertexAttrib1fv(ne.location,v)}}}}w()}function D(){U();for(const g in i){const B=i[g];for(const z in B){const H=B[z];for(const te in H)u(H[te].object),delete H[te];delete B[z]}delete i[g]}}function L(g){if(i[g.id]===void 0)return;const B=i[g.id];for(const z in B){const H=B[z];for(const te in H)u(H[te].object),delete H[te];delete B[z]}delete i[g.id]}function O(g){for(const B in i){const z=i[B];if(z[g.id]===void 0)continue;const H=z[g.id];for(const te in H)u(H[te].object),delete H[te];delete z[g.id]}}function U(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:L,releaseStatesOfProgram:O,initAttributes:M,enableAttribute:m,disableUnusedAttributes:w}}function zg(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let _=0;_<f;_++)p+=u[_];t.update(p,i,1)}function l(c,u,f,h){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)a(c[_],u[_],h[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let _=0;for(let M=0;M<f;M++)_+=u[M]*h[M];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function kg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(O){return!(O!==kn&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(O){const U=O===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==vi&&i.convert(O)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Pi&&!U)}function l(O){if(O==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=_>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:S,vertexTextures:D,maxSamples:L}}function Vg(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new _s,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||s;return s=h,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const _=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{const w=r?0:i,T=w*4;let S=d.clippingState||null;l.value=S,S=u(_,h,T,p);for(let D=0;D!==T;++D)S[D]=t[D];d.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,_){const M=f!==null?f.length:0;let m=null;if(M!==0){if(m=l.value,_!==!0||m===null){const d=p+M*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,S=p;T!==M;++T,S+=4)a.copy(f[T]).applyMatrix4(w,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}function Hg(n){let e=new WeakMap;function t(a,o){return o===Xl?a.mapping=vr:o===ql&&(a.mapping=xr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Xl||o===ql)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new kp(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const dr=4,Ju=[.125,.215,.35,.446,.526,.582],Ms=20,yl=new iu,Qu=new Fe;let Sl=null,El=0,bl=0,Tl=!1;const vs=(1+Math.sqrt(5))/2,rr=1/vs,ed=[new N(-vs,rr,0),new N(vs,rr,0),new N(-rr,0,vs),new N(rr,0,vs),new N(0,vs,-rr),new N(0,vs,rr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Gg=new N;class td{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Gg}=r;Sl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sl,El,bl),this._renderer.xr.enabled=Tl,e.scissorTest=!1,$a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vr||e.mapping===xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:gi,format:kn,colorSpace:Mr,depthBuffer:!1},s=nd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wg(r)),this._blurMaterial=Xg(r,e,t)}return s}_compileMaterial(e){const t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,i,s,r){const l=new xn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(Qu),f.toneMapping=Zi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const M=new Qn({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),m=new ke(new Wt,M);let d=!1;const w=e.background;w?w.isColor&&(M.color.copy(w),e.background=null,d=!0):(M.color.copy(Qu),d=!0);for(let T=0;T<6;T++){const S=T%3;S===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):S===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));const D=this._cubeSize;$a(s,S*D,T>2?D:0,D,D),f.setRenderTarget(s),d&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===vr||e.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;$a(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,yl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ed[(s-r-1)%ed.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new ke(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ms-1),M=r/_,m=isFinite(r)?1+Math.floor(u*M):Ms;m>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);const d=[];let w=0;for(let O=0;O<Ms;++O){const U=O/M,y=Math.exp(-U*U/2);d.push(y),O===0?w+=y:O<m&&(w+=2*y)}for(let O=0;O<d.length;O++)d[O]=d[O]/w;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:T}=this;h.dTheta.value=_,h.mipInt.value=T-i;const S=this._sizeLods[s],D=3*S*(s>T-dr?s-T+dr:0),L=4*(this._cubeSize-S);$a(t,D,L,3*S,2*S),l.setRenderTarget(t),l.render(f,yl)}}function Wg(n){const e=[],t=[],i=[];let s=n;const r=n-dr+1+Ju.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-dr?l=Ju[a-n+dr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,_=6,M=3,m=2,d=1,w=new Float32Array(M*_*p),T=new Float32Array(m*_*p),S=new Float32Array(d*_*p);for(let L=0;L<p;L++){const O=L%3*2/3-1,U=L>2?0:-1,y=[O,U,0,O+2/3,U,0,O+2/3,U+1,0,O,U,0,O+2/3,U+1,0,O,U+1,0];w.set(y,M*_*L),T.set(h,m*_*L);const g=[L,L,L,L,L,L];S.set(g,d*_*L)}const D=new Xt;D.setAttribute("position",new An(w,M)),D.setAttribute("uv",new An(T,m)),D.setAttribute("faceIndex",new An(S,d)),e.push(D),s>dr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function nd(n,e,t){const i=new Zn(n,e,t);return i.texture.mapping=Io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $a(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Xg(n,e,t){const i=new Float32Array(Ms),s=new N(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:su(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function id(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function sd(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function qg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Xl||l===ql,u=l===vr||l===xr;if(c||u){let f=e.get(o);const h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new td(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new td(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function $g(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ra("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Yg(n,e,t,i){const s={},r=new WeakMap;function a(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete s[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(f){const h=[],p=f.index,_=f.attributes.position;let M=0;if(p!==null){const w=p.array;M=p.version;for(let T=0,S=w.length;T<S;T+=3){const D=w[T+0],L=w[T+1],O=w[T+2];h.push(D,L,L,O,O,D)}}else if(_!==void 0){const w=_.array;M=_.version;for(let T=0,S=w.length/3-1;T<S;T+=3){const D=T+0,L=T+1,O=T+2;h.push(D,L,L,O,O,D)}}else return;const m=new(yf(h)?Tf:bf)(h,1);m.version=M;const d=r.get(f);d&&e.remove(d),r.set(f,m)}function u(f){const h=r.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function Kg(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,p){n.drawElements(i,p,r,h*a),t.update(p,i,1)}function c(h,p,_){_!==0&&(n.drawElementsInstanced(i,p,r,h*a,_),t.update(p,i,_))}function u(h,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,_);let m=0;for(let d=0;d<_;d++)m+=p[d];t.update(m,i,1)}function f(h,p,_,M){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/a,p[d],M[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,M,0,_);let d=0;for(let w=0;w<_;w++)d+=p[w]*M[w];t.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function jg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zg(n,e,t){const i=new WeakMap,s=new Tt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let g=function(){U.dispose(),i.delete(o),o.removeEventListener("dispose",g)};var p=g;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),M===!0&&(S=2),m===!0&&(S=3);let D=o.attributes.position.count*S,L=1;D>e.maxTextureSize&&(L=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const O=new Float32Array(D*L*4*f),U=new Sf(O,D,L,f);U.type=Pi,U.needsUpdate=!0;const y=S*4;for(let B=0;B<f;B++){const z=d[B],H=w[B],te=T[B],J=D*L*4*B;for(let se=0;se<z.count;se++){const ue=se*y;_===!0&&(s.fromBufferAttribute(z,se),O[J+ue+0]=s.x,O[J+ue+1]=s.y,O[J+ue+2]=s.z,O[J+ue+3]=0),M===!0&&(s.fromBufferAttribute(H,se),O[J+ue+4]=s.x,O[J+ue+5]=s.y,O[J+ue+6]=s.z,O[J+ue+7]=0),m===!0&&(s.fromBufferAttribute(te,se),O[J+ue+8]=s.x,O[J+ue+9]=s.y,O[J+ue+10]=s.z,O[J+ue+11]=te.itemSize===4?s.w:1)}}h={count:f,texture:U,size:new Le(D,L)},i.set(o,h),o.addEventListener("dispose",g)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Jg(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Hf=new yn,rd=new Nf(1,1),Gf=new Sf,Wf=new bp,Xf=new Rf,ad=[],od=[],ld=new Float32Array(16),cd=new Float32Array(9),ud=new Float32Array(4);function Ar(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=ad[s];if(r===void 0&&(r=new Float32Array(s),ad[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zo(n,e){let t=od[e];t===void 0&&(t=new Int32Array(e),od[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function t_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function n_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function i_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;ud.set(i),n.uniformMatrix2fv(this.addr,!1,ud),sn(t,i)}}function s_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;cd.set(i),n.uniformMatrix3fv(this.addr,!1,cd),sn(t,i)}}function r_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;ld.set(i),n.uniformMatrix4fv(this.addr,!1,ld),sn(t,i)}}function a_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function o_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function l_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function c_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function u_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function d_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function f_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function h_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function p_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(rd.compareFunction=Mf,r=rd):r=Hf,t.setTexture2D(e||r,s)}function m_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Wf,s)}function g_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Xf,s)}function __(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gf,s)}function v_(n){switch(n){case 5126:return Qg;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}function x_(n,e){n.uniform1fv(this.addr,e)}function M_(n,e){const t=Ar(e,this.size,2);n.uniform2fv(this.addr,t)}function y_(n,e){const t=Ar(e,this.size,3);n.uniform3fv(this.addr,t)}function S_(n,e){const t=Ar(e,this.size,4);n.uniform4fv(this.addr,t)}function E_(n,e){const t=Ar(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function b_(n,e){const t=Ar(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T_(n,e){const t=Ar(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function w_(n,e){n.uniform1iv(this.addr,e)}function A_(n,e){n.uniform2iv(this.addr,e)}function R_(n,e){n.uniform3iv(this.addr,e)}function C_(n,e){n.uniform4iv(this.addr,e)}function P_(n,e){n.uniform1uiv(this.addr,e)}function L_(n,e){n.uniform2uiv(this.addr,e)}function D_(n,e){n.uniform3uiv(this.addr,e)}function I_(n,e){n.uniform4uiv(this.addr,e)}function U_(n,e,t){const i=this.cache,s=e.length,r=zo(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Hf,r[a])}function N_(n,e,t){const i=this.cache,s=e.length,r=zo(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wf,r[a])}function F_(n,e,t){const i=this.cache,s=e.length,r=zo(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Xf,r[a])}function O_(n,e,t){const i=this.cache,s=e.length,r=zo(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gf,r[a])}function B_(n){switch(n){case 5126:return x_;case 35664:return M_;case 35665:return y_;case 35666:return S_;case 35674:return E_;case 35675:return b_;case 35676:return T_;case 5124:case 35670:return w_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return L_;case 36295:return D_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}class z_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=v_(t.type)}}class k_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B_(t.type)}}class V_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const wl=/(\w+)(\])?(\[|\.)?/g;function dd(n,e){n.seq.push(e),n.map[e.id]=e}function H_(n,e,t){const i=n.name,s=i.length;for(wl.lastIndex=0;;){const r=wl.exec(i),a=wl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dd(t,c===void 0?new z_(o,n,e):new k_(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new V_(o),dd(t,f)),t=f}}}class so{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);H_(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function fd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const G_=37297;let W_=0;function X_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const hd=new st;function q_(n){mt._getMatrix(hd,mt.workingColorSpace,n);const e=`mat3( ${hd.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case mo:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function pd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+X_(n.getShaderSource(e),o)}else return r}function $_(n,e){const t=q_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y_(n,e){let t;switch(e){case sf:t="Linear";break;case rf:t="Reinhard";break;case af:t="Cineon";break;case Do:t="ACESFilmic";break;case lf:t="AgX";break;case cf:t="Neutral";break;case of:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ya=new N;function K_(){mt.getLuminanceCoefficients(Ya);const n=Ya.x.toFixed(4),e=Ya.y.toFixed(4),t=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function Z_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Wr(n){return n!==""}function md(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(n){return n.replace(Q_,tv)}const ev=new Map;function tv(n,e){let t=rt[e];if(t===void 0){const i=ev.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ac(t)}const nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(n){return n.replace(nv,iv)}function iv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function sv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ef?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function rv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vr:case xr:e="ENVMAP_TYPE_CUBE";break;case Io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function av(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===xr&&(e="ENVMAP_MODE_REFRACTION"),e}function ov(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nf:e="ENVMAP_BLENDING_MULTIPLY";break;case Hh:e="ENVMAP_BLENDING_MIX";break;case Gh:e="ENVMAP_BLENDING_ADD";break}return e}function lv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function cv(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=sv(t),c=rv(t),u=av(t),f=ov(t),h=lv(t),p=j_(t),_=Z_(r),M=s.createProgram();let m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Wr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Wr).join(`
`),d.length>0&&(d+=`
`)):(m=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),d=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?Y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,$_("linearToOutputTexel",t.outputColorSpace),K_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Ac(a),a=md(a,t),a=gd(a,t),o=Ac(o),o=md(o,t),o=gd(o,t),a=_d(a),o=_d(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const T=w+m+a,S=w+d+o,D=fd(s,s.VERTEX_SHADER,T),L=fd(s,s.FRAGMENT_SHADER,S);s.attachShader(M,D),s.attachShader(M,L),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function O(B){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(M)||"",H=s.getShaderInfoLog(D)||"",te=s.getShaderInfoLog(L)||"",J=z.trim(),se=H.trim(),ue=te.trim();let ne=!0,F=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,D,L);else{const v=pd(s,D,"vertex"),k=pd(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+J+`
`+v+`
`+k)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(se===""||ue==="")&&(F=!1);F&&(B.diagnostics={runnable:ne,programLog:J,vertexShader:{log:se,prefix:m},fragmentShader:{log:ue,prefix:d}})}s.deleteShader(D),s.deleteShader(L),U=new so(s,M),y=J_(s,M)}let U;this.getUniforms=function(){return U===void 0&&O(this),U};let y;this.getAttributes=function(){return y===void 0&&O(this),y};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(M,G_)),g},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W_++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=D,this.fragmentShader=L,this}let uv=0;class dv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fv(e),t.set(e,i)),i}}class fv{constructor(e){this.id=uv++,this.code=e,this.usedTimes=0}}function hv(n,e,t,i,s,r,a){const o=new Jc,l=new dv,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,g,B,z,H){const te=z.fog,J=H.geometry,se=y.isMeshStandardMaterial?z.environment:null,ue=(y.isMeshStandardMaterial?t:e).get(y.envMap||se),ne=ue&&ue.mapping===Io?ue.image.height:null,F=_[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const v=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,k=v!==void 0?v.length:0;let V=0;J.morphAttributes.position!==void 0&&(V=1),J.morphAttributes.normal!==void 0&&(V=2),J.morphAttributes.color!==void 0&&(V=3);let oe,ie,he,X;if(F){const Te=di[F];oe=Te.vertexShader,ie=Te.fragmentShader}else oe=y.vertexShader,ie=y.fragmentShader,l.update(y),he=l.getVertexShaderID(y),X=l.getFragmentShaderID(y);const j=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),ge=H.isInstancedMesh===!0,ye=H.isBatchedMesh===!0,Ae=!!y.map,We=!!y.matcap,C=!!ue,Ke=!!y.aoMap,Ce=!!y.lightMap,Re=!!y.bumpMap,Me=!!y.normalMap,it=!!y.displacementMap,xe=!!y.emissiveMap,ze=!!y.metalnessMap,lt=!!y.roughnessMap,ct=y.anisotropy>0,R=y.clearcoat>0,x=y.dispersion>0,$=y.iridescence>0,re=y.sheen>0,ce=y.transmission>0,ae=ct&&!!y.anisotropyMap,Oe=R&&!!y.clearcoatMap,_e=R&&!!y.clearcoatNormalMap,Ue=R&&!!y.clearcoatRoughnessMap,De=$&&!!y.iridescenceMap,pe=$&&!!y.iridescenceThicknessMap,be=re&&!!y.sheenColorMap,Xe=re&&!!y.sheenRoughnessMap,Ne=!!y.specularMap,P=!!y.specularColorMap,E=!!y.specularIntensityMap,A=ce&&!!y.transmissionMap,W=ce&&!!y.thicknessMap,Z=!!y.gradientMap,de=!!y.alphaMap,K=y.alphaTest>0,Y=!!y.alphaHash,le=!!y.extensions;let Se=Zi;y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Se=n.toneMapping);const Be={shaderID:F,shaderType:y.type,shaderName:y.name,vertexShader:oe,fragmentShader:ie,defines:y.defines,customVertexShaderID:he,customFragmentShaderID:X,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:ye,batchingColor:ye&&H._colorsTexture!==null,instancing:ge,instancingColor:ge&&H.instanceColor!==null,instancingMorph:ge&&H.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Mr,alphaToCoverage:!!y.alphaToCoverage,map:Ae,matcap:We,envMap:C,envMapMode:C&&ue.mapping,envMapCubeUVHeight:ne,aoMap:Ke,lightMap:Ce,bumpMap:Re,normalMap:Me,displacementMap:h&&it,emissiveMap:xe,normalMapObjectSpace:Me&&y.normalMapType===$h,normalMapTangentSpace:Me&&y.normalMapType===xf,metalnessMap:ze,roughnessMap:lt,anisotropy:ct,anisotropyMap:ae,clearcoat:R,clearcoatMap:Oe,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ue,dispersion:x,iridescence:$,iridescenceMap:De,iridescenceThicknessMap:pe,sheen:re,sheenColorMap:be,sheenRoughnessMap:Xe,specularMap:Ne,specularColorMap:P,specularIntensityMap:E,transmission:ce,transmissionMap:A,thicknessMap:W,gradientMap:Z,opaque:y.transparent===!1&&y.blending===mr&&y.alphaToCoverage===!1,alphaMap:de,alphaTest:K,alphaHash:Y,combine:y.combine,mapUv:Ae&&M(y.map.channel),aoMapUv:Ke&&M(y.aoMap.channel),lightMapUv:Ce&&M(y.lightMap.channel),bumpMapUv:Re&&M(y.bumpMap.channel),normalMapUv:Me&&M(y.normalMap.channel),displacementMapUv:it&&M(y.displacementMap.channel),emissiveMapUv:xe&&M(y.emissiveMap.channel),metalnessMapUv:ze&&M(y.metalnessMap.channel),roughnessMapUv:lt&&M(y.roughnessMap.channel),anisotropyMapUv:ae&&M(y.anisotropyMap.channel),clearcoatMapUv:Oe&&M(y.clearcoatMap.channel),clearcoatNormalMapUv:_e&&M(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&M(y.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&M(y.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&M(y.iridescenceThicknessMap.channel),sheenColorMapUv:be&&M(y.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&M(y.sheenRoughnessMap.channel),specularMapUv:Ne&&M(y.specularMap.channel),specularColorMapUv:P&&M(y.specularColorMap.channel),specularIntensityMapUv:E&&M(y.specularIntensityMap.channel),transmissionMapUv:A&&M(y.transmissionMap.channel),thicknessMapUv:W&&M(y.thicknessMap.channel),alphaMapUv:de&&M(y.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Me||ct),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!J.attributes.uv&&(Ae||de),fog:!!te,useFog:y.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:H.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:V,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===St,decodeVideoTextureEmissive:xe&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===St,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===fn,flipSided:y.side===Mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:le&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&y.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function d(y){const g=[];if(y.shaderID?g.push(y.shaderID):(g.push(y.customVertexShaderID),g.push(y.customFragmentShaderID)),y.defines!==void 0)for(const B in y.defines)g.push(B),g.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(w(g,y),T(g,y),g.push(n.outputColorSpace)),g.push(y.customProgramCacheKey),g.join()}function w(y,g){y.push(g.precision),y.push(g.outputColorSpace),y.push(g.envMapMode),y.push(g.envMapCubeUVHeight),y.push(g.mapUv),y.push(g.alphaMapUv),y.push(g.lightMapUv),y.push(g.aoMapUv),y.push(g.bumpMapUv),y.push(g.normalMapUv),y.push(g.displacementMapUv),y.push(g.emissiveMapUv),y.push(g.metalnessMapUv),y.push(g.roughnessMapUv),y.push(g.anisotropyMapUv),y.push(g.clearcoatMapUv),y.push(g.clearcoatNormalMapUv),y.push(g.clearcoatRoughnessMapUv),y.push(g.iridescenceMapUv),y.push(g.iridescenceThicknessMapUv),y.push(g.sheenColorMapUv),y.push(g.sheenRoughnessMapUv),y.push(g.specularMapUv),y.push(g.specularColorMapUv),y.push(g.specularIntensityMapUv),y.push(g.transmissionMapUv),y.push(g.thicknessMapUv),y.push(g.combine),y.push(g.fogExp2),y.push(g.sizeAttenuation),y.push(g.morphTargetsCount),y.push(g.morphAttributeCount),y.push(g.numDirLights),y.push(g.numPointLights),y.push(g.numSpotLights),y.push(g.numSpotLightMaps),y.push(g.numHemiLights),y.push(g.numRectAreaLights),y.push(g.numDirLightShadows),y.push(g.numPointLightShadows),y.push(g.numSpotLightShadows),y.push(g.numSpotLightShadowsWithMaps),y.push(g.numLightProbes),y.push(g.shadowMapType),y.push(g.toneMapping),y.push(g.numClippingPlanes),y.push(g.numClipIntersection),y.push(g.depthPacking)}function T(y,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),g.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),y.push(o.mask)}function S(y){const g=_[y.type];let B;if(g){const z=di[g];B=aa.clone(z.uniforms)}else B=y.uniforms;return B}function D(y,g){let B;for(let z=0,H=u.length;z<H;z++){const te=u[z];if(te.cacheKey===g){B=te,++B.usedTimes;break}}return B===void 0&&(B=new cv(n,g,y,r),u.push(B)),B}function L(y){if(--y.usedTimes===0){const g=u.indexOf(y);u[g]=u[u.length-1],u.pop(),y.destroy()}}function O(y){l.remove(y)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:D,releaseProgram:L,releaseShaderCache:O,programs:u,dispose:U}}function pv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function mv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function xd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Md(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,h,p,_,M,m){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:_,renderOrder:f.renderOrder,z:M,group:m},n[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=_,d.renderOrder=f.renderOrder,d.z=M,d.group=m),e++,d}function o(f,h,p,_,M,m){const d=a(f,h,p,_,M,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(f,h,p,_,M,m){const d=a(f,h,p,_,M,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(f,h){t.length>1&&t.sort(f||mv),i.length>1&&i.sort(h||xd),s.length>1&&s.sort(h||xd)}function u(){for(let f=e,h=n.length;f<h;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function gv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Md,n.set(i,[a])):s>=r.length?(a=new Md,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function _v(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Fe};break;case"SpotLight":t={position:new N,direction:new N,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function vv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let xv=0;function Mv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yv(n){const e=new _v,t=vv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new Pt,a=new Pt;function o(c){let u=0,f=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,_=0,M=0,m=0,d=0,w=0,T=0,S=0,D=0,L=0,O=0;c.sort(Mv);for(let y=0,g=c.length;y<g;y++){const B=c[y],z=B.color,H=B.intensity,te=B.distance,J=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)u+=z.r*H,f+=z.g*H,h+=z.b*H;else if(B.isLightProbe){for(let se=0;se<9;se++)i.probe[se].addScaledVector(B.sh.coefficients[se],H);O++}else if(B.isDirectionalLight){const se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ue=B.shadow,ne=t.get(B);ne.shadowIntensity=ue.intensity,ne.shadowBias=ue.bias,ne.shadowNormalBias=ue.normalBias,ne.shadowRadius=ue.radius,ne.shadowMapSize=ue.mapSize,i.directionalShadow[p]=ne,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=B.shadow.matrix,w++}i.directional[p]=se,p++}else if(B.isSpotLight){const se=e.get(B);se.position.setFromMatrixPosition(B.matrixWorld),se.color.copy(z).multiplyScalar(H),se.distance=te,se.coneCos=Math.cos(B.angle),se.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),se.decay=B.decay,i.spot[M]=se;const ue=B.shadow;if(B.map&&(i.spotLightMap[D]=B.map,D++,ue.updateMatrices(B),B.castShadow&&L++),i.spotLightMatrix[M]=ue.matrix,B.castShadow){const ne=t.get(B);ne.shadowIntensity=ue.intensity,ne.shadowBias=ue.bias,ne.shadowNormalBias=ue.normalBias,ne.shadowRadius=ue.radius,ne.shadowMapSize=ue.mapSize,i.spotShadow[M]=ne,i.spotShadowMap[M]=J,S++}M++}else if(B.isRectAreaLight){const se=e.get(B);se.color.copy(z).multiplyScalar(H),se.halfWidth.set(B.width*.5,0,0),se.halfHeight.set(0,B.height*.5,0),i.rectArea[m]=se,m++}else if(B.isPointLight){const se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),se.distance=B.distance,se.decay=B.decay,B.castShadow){const ue=B.shadow,ne=t.get(B);ne.shadowIntensity=ue.intensity,ne.shadowBias=ue.bias,ne.shadowNormalBias=ue.normalBias,ne.shadowRadius=ue.radius,ne.shadowMapSize=ue.mapSize,ne.shadowCameraNear=ue.camera.near,ne.shadowCameraFar=ue.camera.far,i.pointShadow[_]=ne,i.pointShadowMap[_]=J,i.pointShadowMatrix[_]=B.shadow.matrix,T++}i.point[_]=se,_++}else if(B.isHemisphereLight){const se=e.get(B);se.skyColor.copy(B.color).multiplyScalar(H),se.groundColor.copy(B.groundColor).multiplyScalar(H),i.hemi[d]=se,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const U=i.hash;(U.directionalLength!==p||U.pointLength!==_||U.spotLength!==M||U.rectAreaLength!==m||U.hemiLength!==d||U.numDirectionalShadows!==w||U.numPointShadows!==T||U.numSpotShadows!==S||U.numSpotMaps!==D||U.numLightProbes!==O)&&(i.directional.length=p,i.spot.length=M,i.rectArea.length=m,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=S+D-L,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=O,U.directionalLength=p,U.pointLength=_,U.spotLength=M,U.rectAreaLength=m,U.hemiLength=d,U.numDirectionalShadows=w,U.numPointShadows=T,U.numSpotShadows=S,U.numSpotMaps=D,U.numLightProbes=O,i.version=xv++)}function l(c,u){let f=0,h=0,p=0,_=0,M=0;const m=u.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){const T=c[d];if(T.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(T.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(T.isRectAreaLight){const S=i.rectArea[_];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){const S=i.point[h];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(m),h++}else if(T.isHemisphereLight){const S=i.hemi[M];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(m),M++}}}return{setup:o,setupView:l,state:i}}function yd(n){const e=new yv(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Sv(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new yd(n),e.set(s,[o])):r>=a.length?(o=new yd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`;function Tv(n,e,t){let i=new eu;const s=new Le,r=new Le,a=new Tt,o=new Kp({depthPacking:qh}),l=new jp,c={},u=t.maxTextureSize,f={[es]:Mn,[Mn]:es,[fn]:fn},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Ev,fragmentShader:bv}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new Xt;_.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ke(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ef;let d=this.type;this.render=function(L,O,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;const y=n.getRenderTarget(),g=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ii),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const H=d!==Ai&&this.type===Ai,te=d===Ai&&this.type!==Ai;for(let J=0,se=L.length;J<se;J++){const ue=L[J],ne=ue.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);const F=ne.getFrameExtents();if(s.multiply(F),r.copy(ne.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,ne.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,ne.mapSize.y=r.y)),ne.map===null||H===!0||te===!0){const k=this.type!==Ai?{minFilter:pn,magFilter:pn}:{};ne.map!==null&&ne.map.dispose(),ne.map=new Zn(s.x,s.y,k),ne.map.texture.name=ue.name+".shadowMap",ne.camera.updateProjectionMatrix()}n.setRenderTarget(ne.map),n.clear();const v=ne.getViewportCount();for(let k=0;k<v;k++){const V=ne.getViewport(k);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),z.viewport(a),ne.updateMatrices(ue,k),i=ne.getFrustum(),S(O,U,ne.camera,ue,this.type)}ne.isPointLightShadow!==!0&&this.type===Ai&&w(ne,U),ne.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(y,g,B)};function w(L,O){const U=e.update(M);h.defines.VSM_SAMPLES!==L.blurSamples&&(h.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Zn(s.x,s.y)),h.uniforms.shadow_pass.value=L.map.texture,h.uniforms.resolution.value=L.mapSize,h.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(O,null,U,h,M,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(O,null,U,p,M,null)}function T(L,O,U,y){let g=null;const B=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)g=B;else if(g=U.isPointLight===!0?l:o,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const z=g.uuid,H=O.uuid;let te=c[z];te===void 0&&(te={},c[z]=te);let J=te[H];J===void 0&&(J=g.clone(),te[H]=J,O.addEventListener("dispose",D)),g=J}if(g.visible=O.visible,g.wireframe=O.wireframe,y===Ai?g.side=O.shadowSide!==null?O.shadowSide:O.side:g.side=O.shadowSide!==null?O.shadowSide:f[O.side],g.alphaMap=O.alphaMap,g.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,g.map=O.map,g.clipShadows=O.clipShadows,g.clippingPlanes=O.clippingPlanes,g.clipIntersection=O.clipIntersection,g.displacementMap=O.displacementMap,g.displacementScale=O.displacementScale,g.displacementBias=O.displacementBias,g.wireframeLinewidth=O.wireframeLinewidth,g.linewidth=O.linewidth,U.isPointLight===!0&&g.isMeshDistanceMaterial===!0){const z=n.properties.get(g);z.light=U}return g}function S(L,O,U,y,g){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&g===Ai)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);const H=e.update(L),te=L.material;if(Array.isArray(te)){const J=H.groups;for(let se=0,ue=J.length;se<ue;se++){const ne=J[se],F=te[ne.materialIndex];if(F&&F.visible){const v=T(L,F,y,g);L.onBeforeShadow(n,L,O,U,H,v,ne),n.renderBufferDirect(U,null,H,v,L,ne),L.onAfterShadow(n,L,O,U,H,v,ne)}}}else if(te.visible){const J=T(L,te,y,g);L.onBeforeShadow(n,L,O,U,H,J,null),n.renderBufferDirect(U,null,H,J,L,null),L.onAfterShadow(n,L,O,U,H,J,null)}}const z=L.children;for(let H=0,te=z.length;H<te;H++)S(z[H],O,U,y,g)}function D(L){L.target.removeEventListener("dispose",D);for(const U in c){const y=c[U],g=L.target.uuid;g in y&&(y[g].dispose(),delete y[g])}}}const wv={[Bl]:zl,[kl]:Gl,[Vl]:Wl,[_r]:Hl,[zl]:Bl,[Gl]:kl,[Wl]:Vl,[Hl]:_r};function Av(n,e){function t(){let A=!1;const W=new Tt;let Z=null;const de=new Tt(0,0,0,0);return{setMask:function(K){Z!==K&&!A&&(n.colorMask(K,K,K,K),Z=K)},setLocked:function(K){A=K},setClear:function(K,Y,le,Se,Be){Be===!0&&(K*=Se,Y*=Se,le*=Se),W.set(K,Y,le,Se),de.equals(W)===!1&&(n.clearColor(K,Y,le,Se),de.copy(W))},reset:function(){A=!1,Z=null,de.set(-1,0,0,0)}}}function i(){let A=!1,W=!1,Z=null,de=null,K=null;return{setReversed:function(Y){if(W!==Y){const le=e.get("EXT_clip_control");Y?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),W=Y;const Se=K;K=null,this.setClear(Se)}},getReversed:function(){return W},setTest:function(Y){Y?j(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(Y){Z!==Y&&!A&&(n.depthMask(Y),Z=Y)},setFunc:function(Y){if(W&&(Y=wv[Y]),de!==Y){switch(Y){case Bl:n.depthFunc(n.NEVER);break;case zl:n.depthFunc(n.ALWAYS);break;case kl:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case Vl:n.depthFunc(n.EQUAL);break;case Hl:n.depthFunc(n.GEQUAL);break;case Gl:n.depthFunc(n.GREATER);break;case Wl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=Y}},setLocked:function(Y){A=Y},setClear:function(Y){K!==Y&&(W&&(Y=1-Y),n.clearDepth(Y),K=Y)},reset:function(){A=!1,Z=null,de=null,K=null,W=!1}}}function s(){let A=!1,W=null,Z=null,de=null,K=null,Y=null,le=null,Se=null,Be=null;return{setTest:function(Te){A||(Te?j(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(Te){W!==Te&&!A&&(n.stencilMask(Te),W=Te)},setFunc:function(Te,Ve,He){(Z!==Te||de!==Ve||K!==He)&&(n.stencilFunc(Te,Ve,He),Z=Te,de=Ve,K=He)},setOp:function(Te,Ve,He){(Y!==Te||le!==Ve||Se!==He)&&(n.stencilOp(Te,Ve,He),Y=Te,le=Ve,Se=He)},setLocked:function(Te){A=Te},setClear:function(Te){Be!==Te&&(n.clearStencil(Te),Be=Te)},reset:function(){A=!1,W=null,Z=null,de=null,K=null,Y=null,le=null,Se=null,Be=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,p=[],_=null,M=!1,m=null,d=null,w=null,T=null,S=null,D=null,L=null,O=new Fe(0,0,0),U=0,y=!1,g=null,B=null,z=null,H=null,te=null;const J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let se=!1,ue=0;const ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ne)[1]),se=ue>=1):ne.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),se=ue>=2);let F=null,v={};const k=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),oe=new Tt().fromArray(k),ie=new Tt().fromArray(V);function he(A,W,Z,de){const K=new Uint8Array(4),Y=n.createTexture();n.bindTexture(A,Y),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let le=0;le<Z;le++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(W,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,K):n.texImage2D(W+le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,K);return Y}const X={};X[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(_r),Re(!1),Me(mu),j(n.CULL_FACE),Ke(Ii);function j(A){u[A]!==!0&&(n.enable(A),u[A]=!0)}function fe(A){u[A]!==!1&&(n.disable(A),u[A]=!1)}function ge(A,W){return f[A]!==W?(n.bindFramebuffer(A,W),f[A]=W,A===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=W),A===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=W),!0):!1}function ye(A,W){let Z=p,de=!1;if(A){Z=h.get(W),Z===void 0&&(Z=[],h.set(W,Z));const K=A.textures;if(Z.length!==K.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let Y=0,le=K.length;Y<le;Y++)Z[Y]=n.COLOR_ATTACHMENT0+Y;Z.length=K.length,de=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,de=!0);de&&n.drawBuffers(Z)}function Ae(A){return _!==A?(n.useProgram(A),_=A,!0):!1}const We={[xs]:n.FUNC_ADD,[Th]:n.FUNC_SUBTRACT,[wh]:n.FUNC_REVERSE_SUBTRACT};We[Ah]=n.MIN,We[Rh]=n.MAX;const C={[Ch]:n.ZERO,[Ph]:n.ONE,[Lh]:n.SRC_COLOR,[Fl]:n.SRC_ALPHA,[Oh]:n.SRC_ALPHA_SATURATE,[Nh]:n.DST_COLOR,[Ih]:n.DST_ALPHA,[Dh]:n.ONE_MINUS_SRC_COLOR,[Ol]:n.ONE_MINUS_SRC_ALPHA,[Fh]:n.ONE_MINUS_DST_COLOR,[Uh]:n.ONE_MINUS_DST_ALPHA,[Bh]:n.CONSTANT_COLOR,[zh]:n.ONE_MINUS_CONSTANT_COLOR,[kh]:n.CONSTANT_ALPHA,[Vh]:n.ONE_MINUS_CONSTANT_ALPHA};function Ke(A,W,Z,de,K,Y,le,Se,Be,Te){if(A===Ii){M===!0&&(fe(n.BLEND),M=!1);return}if(M===!1&&(j(n.BLEND),M=!0),A!==bh){if(A!==m||Te!==y){if((d!==xs||S!==xs)&&(n.blendEquation(n.FUNC_ADD),d=xs,S=xs),Te)switch(A){case mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fi:n.blendFunc(n.ONE,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _u:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _u:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}w=null,T=null,D=null,L=null,O.set(0,0,0),U=0,m=A,y=Te}return}K=K||W,Y=Y||Z,le=le||de,(W!==d||K!==S)&&(n.blendEquationSeparate(We[W],We[K]),d=W,S=K),(Z!==w||de!==T||Y!==D||le!==L)&&(n.blendFuncSeparate(C[Z],C[de],C[Y],C[le]),w=Z,T=de,D=Y,L=le),(Se.equals(O)===!1||Be!==U)&&(n.blendColor(Se.r,Se.g,Se.b,Be),O.copy(Se),U=Be),m=A,y=!1}function Ce(A,W){A.side===fn?fe(n.CULL_FACE):j(n.CULL_FACE);let Z=A.side===Mn;W&&(Z=!Z),Re(Z),A.blending===mr&&A.transparent===!1?Ke(Ii):Ke(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);const de=A.stencilWrite;o.setTest(de),de&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),xe(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(A){g!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),g=A)}function Me(A){A!==Sh?(j(n.CULL_FACE),A!==B&&(A===mu?n.cullFace(n.BACK):A===Eh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),B=A}function it(A){A!==z&&(se&&n.lineWidth(A),z=A)}function xe(A,W,Z){A?(j(n.POLYGON_OFFSET_FILL),(H!==W||te!==Z)&&(n.polygonOffset(W,Z),H=W,te=Z)):fe(n.POLYGON_OFFSET_FILL)}function ze(A){A?j(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function lt(A){A===void 0&&(A=n.TEXTURE0+J-1),F!==A&&(n.activeTexture(A),F=A)}function ct(A,W,Z){Z===void 0&&(F===null?Z=n.TEXTURE0+J-1:Z=F);let de=v[Z];de===void 0&&(de={type:void 0,texture:void 0},v[Z]=de),(de.type!==A||de.texture!==W)&&(F!==Z&&(n.activeTexture(Z),F=Z),n.bindTexture(A,W||X[A]),de.type=A,de.texture=W)}function R(){const A=v[F];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function re(){try{n.texSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ce(){try{n.texSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ae(){try{n.compressedTexSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function _e(){try{n.texStorage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ue(){try{n.texStorage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function De(){try{n.texImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function pe(){try{n.texImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function be(A){oe.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),oe.copy(A))}function Xe(A){ie.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),ie.copy(A))}function Ne(A,W){let Z=c.get(W);Z===void 0&&(Z=new WeakMap,c.set(W,Z));let de=Z.get(A);de===void 0&&(de=n.getUniformBlockIndex(W,A.name),Z.set(A,de))}function P(A,W){const de=c.get(W).get(A);l.get(W)!==de&&(n.uniformBlockBinding(W,de,A.__bindingPointIndex),l.set(W,de))}function E(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},F=null,v={},f={},h=new WeakMap,p=[],_=null,M=!1,m=null,d=null,w=null,T=null,S=null,D=null,L=null,O=new Fe(0,0,0),U=0,y=!1,g=null,B=null,z=null,H=null,te=null,oe.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:fe,bindFramebuffer:ge,drawBuffers:ye,useProgram:Ae,setBlending:Ke,setMaterial:Ce,setFlipSided:Re,setCullFace:Me,setLineWidth:it,setPolygonOffset:xe,setScissorTest:ze,activeTexture:lt,bindTexture:ct,unbindTexture:R,compressedTexImage2D:x,compressedTexImage3D:$,texImage2D:De,texImage3D:pe,updateUBOMapping:Ne,uniformBlockBinding:P,texStorage2D:_e,texStorage3D:Ue,texSubImage2D:re,texSubImage3D:ce,compressedTexSubImage2D:ae,compressedTexSubImage3D:Oe,scissor:be,viewport:Xe,reset:E}}function Rv(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,x){return p?new OffscreenCanvas(R,x):_o("canvas")}function M(R,x,$){let re=1;const ce=ct(R);if((ce.width>$||ce.height>$)&&(re=$/Math.max(ce.width,ce.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ae=Math.floor(re*ce.width),Oe=Math.floor(re*ce.height);f===void 0&&(f=_(ae,Oe));const _e=x?_(ae,Oe):f;return _e.width=ae,_e.height=Oe,_e.getContext("2d").drawImage(R,0,0,ae,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ae+"x"+Oe+")."),_e}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,x,$,re,ce=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ae=x;if(x===n.RED&&($===n.FLOAT&&(ae=n.R32F),$===n.HALF_FLOAT&&(ae=n.R16F),$===n.UNSIGNED_BYTE&&(ae=n.R8)),x===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ae=n.R8UI),$===n.UNSIGNED_SHORT&&(ae=n.R16UI),$===n.UNSIGNED_INT&&(ae=n.R32UI),$===n.BYTE&&(ae=n.R8I),$===n.SHORT&&(ae=n.R16I),$===n.INT&&(ae=n.R32I)),x===n.RG&&($===n.FLOAT&&(ae=n.RG32F),$===n.HALF_FLOAT&&(ae=n.RG16F),$===n.UNSIGNED_BYTE&&(ae=n.RG8)),x===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ae=n.RG8UI),$===n.UNSIGNED_SHORT&&(ae=n.RG16UI),$===n.UNSIGNED_INT&&(ae=n.RG32UI),$===n.BYTE&&(ae=n.RG8I),$===n.SHORT&&(ae=n.RG16I),$===n.INT&&(ae=n.RG32I)),x===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),$===n.UNSIGNED_INT&&(ae=n.RGB32UI),$===n.BYTE&&(ae=n.RGB8I),$===n.SHORT&&(ae=n.RGB16I),$===n.INT&&(ae=n.RGB32I)),x===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),$===n.UNSIGNED_INT&&(ae=n.RGBA32UI),$===n.BYTE&&(ae=n.RGBA8I),$===n.SHORT&&(ae=n.RGBA16I),$===n.INT&&(ae=n.RGBA32I)),x===n.RGB&&($===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),x===n.RGBA){const Oe=ce?mo:mt.getTransfer(re);$===n.FLOAT&&(ae=n.RGBA32F),$===n.HALF_FLOAT&&(ae=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ae=Oe===St?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function S(R,x){let $;return R?x===null||x===Ds||x===ta?$=n.DEPTH24_STENCIL8:x===Pi?$=n.DEPTH32F_STENCIL8:x===ea&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ds||x===ta?$=n.DEPTH_COMPONENT24:x===Pi?$=n.DEPTH_COMPONENT32F:x===ea&&($=n.DEPTH_COMPONENT16),$}function D(R,x){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==hi?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function L(R){const x=R.target;x.removeEventListener("dispose",L),U(x),x.isVideoTexture&&u.delete(x)}function O(R){const x=R.target;x.removeEventListener("dispose",O),g(x)}function U(R){const x=i.get(R);if(x.__webglInit===void 0)return;const $=R.source,re=h.get($);if(re){const ce=re[x.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&y(R),Object.keys(re).length===0&&h.delete($)}i.remove(R)}function y(R){const x=i.get(R);n.deleteTexture(x.__webglTexture);const $=R.source,re=h.get($);delete re[x.__cacheKey],a.memory.textures--}function g(R){const x=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(x.__webglFramebuffer[re]))for(let ce=0;ce<x.__webglFramebuffer[re].length;ce++)n.deleteFramebuffer(x.__webglFramebuffer[re][ce]);else n.deleteFramebuffer(x.__webglFramebuffer[re]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[re])}else{if(Array.isArray(x.__webglFramebuffer))for(let re=0;re<x.__webglFramebuffer.length;re++)n.deleteFramebuffer(x.__webglFramebuffer[re]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let re=0;re<x.__webglColorRenderbuffer.length;re++)x.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[re]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const $=R.textures;for(let re=0,ce=$.length;re<ce;re++){const ae=i.get($[re]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove($[re])}i.remove(R)}let B=0;function z(){B=0}function H(){const R=B;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function te(R){const x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function J(R,x){const $=i.get(R);if(R.isVideoTexture&&ze(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){const re=R.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X($,R,x);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+x)}function se(R,x){const $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){X($,R,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+x)}function ue(R,x){const $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){X($,R,x);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+x)}function ne(R,x){const $=i.get(R);if(R.version>0&&$.__version!==R.version){j($,R,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+x)}const F={[$l]:n.REPEAT,[Es]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},v={[pn]:n.NEAREST,[Wh]:n.NEAREST_MIPMAP_NEAREST,[ya]:n.NEAREST_MIPMAP_LINEAR,[hi]:n.LINEAR,[$o]:n.LINEAR_MIPMAP_NEAREST,[bs]:n.LINEAR_MIPMAP_LINEAR},k={[Yh]:n.NEVER,[ep]:n.ALWAYS,[Kh]:n.LESS,[Mf]:n.LEQUAL,[jh]:n.EQUAL,[Qh]:n.GEQUAL,[Zh]:n.GREATER,[Jh]:n.NOTEQUAL};function V(R,x){if(x.type===Pi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===hi||x.magFilter===$o||x.magFilter===ya||x.magFilter===bs||x.minFilter===hi||x.minFilter===$o||x.minFilter===ya||x.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,F[x.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,F[x.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,F[x.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,v[x.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,v[x.minFilter]),x.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,k[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===pn||x.minFilter!==ya&&x.minFilter!==bs||x.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function oe(R,x){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",L));const re=x.source;let ce=h.get(re);ce===void 0&&(ce={},h.set(re,ce));const ae=te(x);if(ae!==R.__cacheKey){ce[ae]===void 0&&(ce[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ce[ae].usedTimes++;const Oe=ce[R.__cacheKey];Oe!==void 0&&(ce[R.__cacheKey].usedTimes--,Oe.usedTimes===0&&y(x)),R.__cacheKey=ae,R.__webglTexture=ce[ae].texture}return $}function ie(R,x,$){return Math.floor(Math.floor(R/$)/x)}function he(R,x,$,re){const ae=R.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,$,re,x.data);else{ae.sort((pe,be)=>pe.start-be.start);let Oe=0;for(let pe=1;pe<ae.length;pe++){const be=ae[Oe],Xe=ae[pe],Ne=be.start+be.count,P=ie(Xe.start,x.width,4),E=ie(be.start,x.width,4);Xe.start<=Ne+1&&P===E&&ie(Xe.start+Xe.count-1,x.width,4)===P?be.count=Math.max(be.count,Xe.start+Xe.count-be.start):(++Oe,ae[Oe]=Xe)}ae.length=Oe+1;const _e=n.getParameter(n.UNPACK_ROW_LENGTH),Ue=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let pe=0,be=ae.length;pe<be;pe++){const Xe=ae[pe],Ne=Math.floor(Xe.start/4),P=Math.ceil(Xe.count/4),E=Ne%x.width,A=Math.floor(Ne/x.width),W=P,Z=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,E),n.pixelStorei(n.UNPACK_SKIP_ROWS,A),t.texSubImage2D(n.TEXTURE_2D,0,E,A,W,Z,$,re,x.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_e),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function X(R,x,$){let re=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(re=n.TEXTURE_3D);const ce=oe(R,x),ae=x.source;t.bindTexture(re,R.__webglTexture,n.TEXTURE0+$);const Oe=i.get(ae);if(ae.version!==Oe.__version||ce===!0){t.activeTexture(n.TEXTURE0+$);const _e=mt.getPrimaries(mt.workingColorSpace),Ue=x.colorSpace===Ki?null:mt.getPrimaries(x.colorSpace),De=x.colorSpace===Ki||_e===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let pe=M(x.image,!1,s.maxTextureSize);pe=lt(x,pe);const be=r.convert(x.format,x.colorSpace),Xe=r.convert(x.type);let Ne=T(x.internalFormat,be,Xe,x.colorSpace,x.isVideoTexture);V(re,x);let P;const E=x.mipmaps,A=x.isVideoTexture!==!0,W=Oe.__version===void 0||ce===!0,Z=ae.dataReady,de=D(x,pe);if(x.isDepthTexture)Ne=S(x.format===ia,x.type),W&&(A?t.texStorage2D(n.TEXTURE_2D,1,Ne,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Ne,pe.width,pe.height,0,be,Xe,null));else if(x.isDataTexture)if(E.length>0){A&&W&&t.texStorage2D(n.TEXTURE_2D,de,Ne,E[0].width,E[0].height);for(let K=0,Y=E.length;K<Y;K++)P=E[K],A?Z&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,P.width,P.height,be,Xe,P.data):t.texImage2D(n.TEXTURE_2D,K,Ne,P.width,P.height,0,be,Xe,P.data);x.generateMipmaps=!1}else A?(W&&t.texStorage2D(n.TEXTURE_2D,de,Ne,pe.width,pe.height),Z&&he(x,pe,be,Xe)):t.texImage2D(n.TEXTURE_2D,0,Ne,pe.width,pe.height,0,be,Xe,pe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){A&&W&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Ne,E[0].width,E[0].height,pe.depth);for(let K=0,Y=E.length;K<Y;K++)if(P=E[K],x.format!==kn)if(be!==null)if(A){if(Z)if(x.layerUpdates.size>0){const le=Zu(P.width,P.height,x.format,x.type);for(const Se of x.layerUpdates){const Be=P.data.subarray(Se*le/P.data.BYTES_PER_ELEMENT,(Se+1)*le/P.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Se,P.width,P.height,1,be,Be)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,P.width,P.height,pe.depth,be,P.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Ne,P.width,P.height,pe.depth,0,P.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else A?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,P.width,P.height,pe.depth,be,Xe,P.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,Ne,P.width,P.height,pe.depth,0,be,Xe,P.data)}else{A&&W&&t.texStorage2D(n.TEXTURE_2D,de,Ne,E[0].width,E[0].height);for(let K=0,Y=E.length;K<Y;K++)P=E[K],x.format!==kn?be!==null?A?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,P.width,P.height,be,P.data):t.compressedTexImage2D(n.TEXTURE_2D,K,Ne,P.width,P.height,0,P.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):A?Z&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,P.width,P.height,be,Xe,P.data):t.texImage2D(n.TEXTURE_2D,K,Ne,P.width,P.height,0,be,Xe,P.data)}else if(x.isDataArrayTexture)if(A){if(W&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Ne,pe.width,pe.height,pe.depth),Z)if(x.layerUpdates.size>0){const K=Zu(pe.width,pe.height,x.format,x.type);for(const Y of x.layerUpdates){const le=pe.data.subarray(Y*K/pe.data.BYTES_PER_ELEMENT,(Y+1)*K/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,pe.width,pe.height,1,be,Xe,le)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,be,Xe,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,pe.width,pe.height,pe.depth,0,be,Xe,pe.data);else if(x.isData3DTexture)A?(W&&t.texStorage3D(n.TEXTURE_3D,de,Ne,pe.width,pe.height,pe.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,be,Xe,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,pe.width,pe.height,pe.depth,0,be,Xe,pe.data);else if(x.isFramebufferTexture){if(W)if(A)t.texStorage2D(n.TEXTURE_2D,de,Ne,pe.width,pe.height);else{let K=pe.width,Y=pe.height;for(let le=0;le<de;le++)t.texImage2D(n.TEXTURE_2D,le,Ne,K,Y,0,be,Xe,null),K>>=1,Y>>=1}}else if(E.length>0){if(A&&W){const K=ct(E[0]);t.texStorage2D(n.TEXTURE_2D,de,Ne,K.width,K.height)}for(let K=0,Y=E.length;K<Y;K++)P=E[K],A?Z&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,be,Xe,P):t.texImage2D(n.TEXTURE_2D,K,Ne,be,Xe,P);x.generateMipmaps=!1}else if(A){if(W){const K=ct(pe);t.texStorage2D(n.TEXTURE_2D,de,Ne,K.width,K.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Xe,pe)}else t.texImage2D(n.TEXTURE_2D,0,Ne,be,Xe,pe);m(x)&&d(re),Oe.__version=ae.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function j(R,x,$){if(x.image.length!==6)return;const re=oe(R,x),ce=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+$);const ae=i.get(ce);if(ce.version!==ae.__version||re===!0){t.activeTexture(n.TEXTURE0+$);const Oe=mt.getPrimaries(mt.workingColorSpace),_e=x.colorSpace===Ki?null:mt.getPrimaries(x.colorSpace),Ue=x.colorSpace===Ki||Oe===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const De=x.isCompressedTexture||x.image[0].isCompressedTexture,pe=x.image[0]&&x.image[0].isDataTexture,be=[];for(let Y=0;Y<6;Y++)!De&&!pe?be[Y]=M(x.image[Y],!0,s.maxCubemapSize):be[Y]=pe?x.image[Y].image:x.image[Y],be[Y]=lt(x,be[Y]);const Xe=be[0],Ne=r.convert(x.format,x.colorSpace),P=r.convert(x.type),E=T(x.internalFormat,Ne,P,x.colorSpace),A=x.isVideoTexture!==!0,W=ae.__version===void 0||re===!0,Z=ce.dataReady;let de=D(x,Xe);V(n.TEXTURE_CUBE_MAP,x);let K;if(De){A&&W&&t.texStorage2D(n.TEXTURE_CUBE_MAP,de,E,Xe.width,Xe.height);for(let Y=0;Y<6;Y++){K=be[Y].mipmaps;for(let le=0;le<K.length;le++){const Se=K[le];x.format!==kn?Ne!==null?A?Z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le,0,0,Se.width,Se.height,Ne,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le,E,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le,0,0,Se.width,Se.height,Ne,P,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le,E,Se.width,Se.height,0,Ne,P,Se.data)}}}else{if(K=x.mipmaps,A&&W){K.length>0&&de++;const Y=ct(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,de,E,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(pe){A?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,be[Y].width,be[Y].height,Ne,P,be[Y].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,E,be[Y].width,be[Y].height,0,Ne,P,be[Y].data);for(let le=0;le<K.length;le++){const Be=K[le].image[Y].image;A?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le+1,0,0,Be.width,Be.height,Ne,P,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le+1,E,Be.width,Be.height,0,Ne,P,Be.data)}}else{A?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ne,P,be[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,E,Ne,P,be[Y]);for(let le=0;le<K.length;le++){const Se=K[le];A?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le+1,0,0,Ne,P,Se.image[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le+1,E,Ne,P,Se.image[Y])}}}m(x)&&d(n.TEXTURE_CUBE_MAP),ae.__version=ce.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function fe(R,x,$,re,ce,ae){const Oe=r.convert($.format,$.colorSpace),_e=r.convert($.type),Ue=T($.internalFormat,Oe,_e,$.colorSpace),De=i.get(x),pe=i.get($);if(pe.__renderTarget=x,!De.__hasExternalTextures){const be=Math.max(1,x.width>>ae),Xe=Math.max(1,x.height>>ae);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,ae,Ue,be,Xe,x.depth,0,Oe,_e,null):t.texImage2D(ce,ae,Ue,be,Xe,0,Oe,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),xe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ce,pe.__webglTexture,0,it(x)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ce,pe.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(R,x,$){if(n.bindRenderbuffer(n.RENDERBUFFER,R),x.depthBuffer){const re=x.depthTexture,ce=re&&re.isDepthTexture?re.type:null,ae=S(x.stencilBuffer,ce),Oe=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=it(x);xe(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,ae,x.width,x.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,ae,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ae,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,R)}else{const re=x.textures;for(let ce=0;ce<re.length;ce++){const ae=re[ce],Oe=r.convert(ae.format,ae.colorSpace),_e=r.convert(ae.type),Ue=T(ae.internalFormat,Oe,_e,ae.colorSpace),De=it(x);$&&xe(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Ue,x.width,x.height):xe(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Ue,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(R,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=i.get(x.depthTexture);re.__renderTarget=x,(!re.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);const ce=re.__webglTexture,ae=it(x);if(x.depthTexture.format===na)xe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(x.depthTexture.format===ia)xe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ae(R){const x=i.get(R),$=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){const re=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),re){const ce=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,re.removeEventListener("dispose",ce)};re.addEventListener("dispose",ce),x.__depthDisposeCallback=ce}x.__boundDepthTexture=re}if(R.depthTexture&&!x.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const re=R.texture.mipmaps;re&&re.length>0?ye(x.__webglFramebuffer[0],R):ye(x.__webglFramebuffer,R)}else if($){x.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[re]),x.__webglDepthbuffer[re]===void 0)x.__webglDepthbuffer[re]=n.createRenderbuffer(),ge(x.__webglDepthbuffer[re],R,!1);else{const ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ae)}}else{const re=R.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ge(x.__webglDepthbuffer,R,!1);else{const ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(R,x,$){const re=i.get(R);x!==void 0&&fe(re.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Ae(R)}function C(R){const x=R.texture,$=i.get(R),re=i.get(x);R.addEventListener("dispose",O);const ce=R.textures,ae=R.isWebGLCubeRenderTarget===!0,Oe=ce.length>1;if(Oe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=x.version,a.memory.textures++),ae){$.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(x.mipmaps&&x.mipmaps.length>0){$.__webglFramebuffer[_e]=[];for(let Ue=0;Ue<x.mipmaps.length;Ue++)$.__webglFramebuffer[_e][Ue]=n.createFramebuffer()}else $.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){$.__webglFramebuffer=[];for(let _e=0;_e<x.mipmaps.length;_e++)$.__webglFramebuffer[_e]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let _e=0,Ue=ce.length;_e<Ue;_e++){const De=i.get(ce[_e]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&xe(R)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let _e=0;_e<ce.length;_e++){const Ue=ce[_e];$.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[_e]);const De=r.convert(Ue.format,Ue.colorSpace),pe=r.convert(Ue.type),be=T(Ue.internalFormat,De,pe,Ue.colorSpace,R.isXRRenderTarget===!0),Xe=it(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,be,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,$.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),ge($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),V(n.TEXTURE_CUBE_MAP,x);for(let _e=0;_e<6;_e++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ue=0;Ue<x.mipmaps.length;Ue++)fe($.__webglFramebuffer[_e][Ue],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue);else fe($.__webglFramebuffer[_e],R,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(x)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let _e=0,Ue=ce.length;_e<Ue;_e++){const De=ce[_e],pe=i.get(De);let be=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(be=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,pe.__webglTexture),V(be,De),fe($.__webglFramebuffer,R,De,n.COLOR_ATTACHMENT0+_e,be,0),m(De)&&d(be)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(_e=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,re.__webglTexture),V(_e,x),x.mipmaps&&x.mipmaps.length>0)for(let Ue=0;Ue<x.mipmaps.length;Ue++)fe($.__webglFramebuffer[Ue],R,x,n.COLOR_ATTACHMENT0,_e,Ue);else fe($.__webglFramebuffer,R,x,n.COLOR_ATTACHMENT0,_e,0);m(x)&&d(_e),t.unbindTexture()}R.depthBuffer&&Ae(R)}function Ke(R){const x=R.textures;for(let $=0,re=x.length;$<re;$++){const ce=x[$];if(m(ce)){const ae=w(R),Oe=i.get(ce).__webglTexture;t.bindTexture(ae,Oe),d(ae),t.unbindTexture()}}}const Ce=[],Re=[];function Me(R){if(R.samples>0){if(xe(R)===!1){const x=R.textures,$=R.width,re=R.height;let ce=n.COLOR_BUFFER_BIT;const ae=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(R),_e=x.length>1;if(_e)for(let De=0;De<x.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Ue=R.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let De=0;De<x.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[De]);const pe=i.get(x[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,$,re,0,0,$,re,ce,n.NEAREST),l===!0&&(Ce.length=0,Re.length=0,Ce.push(n.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ce.push(ae),Re.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let De=0;De<x.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[De]);const pe=i.get(x[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const x=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function it(R){return Math.min(s.maxSamples,R.samples)}function xe(R){const x=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ze(R){const x=a.render.frame;u.get(R)!==x&&(u.set(R,x),R.update())}function lt(R,x){const $=R.colorSpace,re=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==Mr&&$!==Ki&&(mt.getTransfer($)===St?(re!==kn||ce!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),x}function ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=J,this.setTexture2DArray=se,this.setTexture3D=ue,this.setTextureCube=ne,this.rebindTextures=We,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=xe}function Cv(n,e){function t(i,s=Ki){let r;const a=mt.getTransfer(s);if(i===vi)return n.UNSIGNED_BYTE;if(i===Xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===df)return n.BYTE;if(i===ff)return n.SHORT;if(i===ea)return n.UNSIGNED_SHORT;if(i===Wc)return n.INT;if(i===Ds)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===gi)return n.HALF_FLOAT;if(i===mf)return n.ALPHA;if(i===gf)return n.RGB;if(i===kn)return n.RGBA;if(i===na)return n.DEPTH_COMPONENT;if(i===ia)return n.DEPTH_STENCIL;if(i===_f)return n.RED;if(i===$c)return n.RED_INTEGER;if(i===vf)return n.RG;if(i===Yc)return n.RG_INTEGER;if(i===Kc)return n.RGBA_INTEGER;if(i===eo||i===to||i===no||i===io)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kl||i===jl||i===Zl||i===Jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===ec||i===tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===ec)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===uc||i===dc||i===fc||i===hc||i===pc||i===mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ic)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ac)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gc||i===_c||i===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===gc)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xc||i===Mc||i===yc||i===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ta?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`;class Dv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ff(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new on({vertexShader:Pv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iv extends br{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",m=new Dv,d={},w=t.getContextAttributes();let T=null,S=null;const D=[],L=[],O=new Le;let U=null;const y=new xn;y.viewport=new Tt;const g=new xn;g.viewport=new Tt;const B=[y,g],z=new Qp;let H=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=D[X];return j===void 0&&(j=new ml,D[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=D[X];return j===void 0&&(j=new ml,D[X]=j),j.getGripSpace()},this.getHand=function(X){let j=D[X];return j===void 0&&(j=new ml,D[X]=j),j.getHandSpace()};function J(X){const j=L.indexOf(X.inputSource);if(j===-1)return;const fe=D[j];fe!==void 0&&(fe.update(X.inputSource,X.frame,c||a),fe.dispatchEvent({type:X.type,data:X.inputSource}))}function se(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",se),s.removeEventListener("inputsourceschange",ue);for(let X=0;X<D.length;X++){const j=L[X];j!==null&&(L[X]=null,D[X].disconnect(j))}H=null,te=null,m.reset();for(const X in d)delete d[X];e.setRenderTarget(T),p=null,h=null,f=null,s=null,S=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",se),s.addEventListener("inputsourceschange",ue),w.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(O),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ge=null,ye=null;w.depth&&(ye=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=w.stencil?ia:na,ge=w.stencil?ta:Ds);const Ae={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ae),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Zn(h.textureWidth,h.textureHeight,{format:kn,type:vi,depthTexture:new Nf(h.textureWidth,h.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const fe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Zn(p.framebufferWidth,p.framebufferHeight,{format:kn,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(X){for(let j=0;j<X.removed.length;j++){const fe=X.removed[j],ge=L.indexOf(fe);ge>=0&&(L[ge]=null,D[ge].disconnect(fe))}for(let j=0;j<X.added.length;j++){const fe=X.added[j];let ge=L.indexOf(fe);if(ge===-1){for(let Ae=0;Ae<D.length;Ae++)if(Ae>=L.length){L.push(fe),ge=Ae;break}else if(L[Ae]===null){L[Ae]=fe,ge=Ae;break}if(ge===-1)break}const ye=D[ge];ye&&ye.connect(fe)}}const ne=new N,F=new N;function v(X,j,fe){ne.setFromMatrixPosition(j.matrixWorld),F.setFromMatrixPosition(fe.matrixWorld);const ge=ne.distanceTo(F),ye=j.projectionMatrix.elements,Ae=fe.projectionMatrix.elements,We=ye[14]/(ye[10]-1),C=ye[14]/(ye[10]+1),Ke=(ye[9]+1)/ye[5],Ce=(ye[9]-1)/ye[5],Re=(ye[8]-1)/ye[0],Me=(Ae[8]+1)/Ae[0],it=We*Re,xe=We*Me,ze=ge/(-Re+Me),lt=ze*-Re;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(lt),X.translateZ(ze),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ye[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const ct=We+ze,R=C+ze,x=it-lt,$=xe+(ge-lt),re=Ke*C/R*ct,ce=Ce*C/R*ct;X.projectionMatrix.makePerspective(x,$,re,ce,ct,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function k(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,fe=X.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),z.near=g.near=y.near=j,z.far=g.far=y.far=fe,(H!==z.near||te!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),H=z.near,te=z.far),z.layers.mask=X.layers.mask|6,y.layers.mask=z.layers.mask&3,g.layers.mask=z.layers.mask&5;const ge=X.parent,ye=z.cameras;k(z,ge);for(let Ae=0;Ae<ye.length;Ae++)k(ye[Ae],ge);ye.length===2?v(z,y,g):z.projectionMatrix.copy(y.projectionMatrix),V(X,z,ge)};function V(X,j,fe){fe===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(fe.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=sa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(X){return d[X]};let oe=null;function ie(X,j){if(u=j.getViewerPose(c||a),_=j,u!==null){const fe=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ge=!1;fe.length!==z.cameras.length&&(z.cameras.length=0,ge=!0);for(let C=0;C<fe.length;C++){const Ke=fe[C];let Ce=null;if(p!==null)Ce=p.getViewport(Ke);else{const Me=f.getViewSubImage(h,Ke);Ce=Me.viewport,C===0&&(e.setRenderTargetTextures(S,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(S))}let Re=B[C];Re===void 0&&(Re=new xn,Re.layers.enable(C),Re.viewport=new Tt,B[C]=Re),Re.matrix.fromArray(Ke.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ke.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),C===0&&(z.matrix.copy(Re.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ge===!0&&z.cameras.push(Re)}const ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();const C=f.getDepthInformation(fe[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(ye&&ye.includes("camera-access")&&M){e.state.unbindTexture(),f=i.getBinding();for(let C=0;C<fe.length;C++){const Ke=fe[C].camera;if(Ke){let Ce=d[Ke];Ce||(Ce=new Ff,d[Ke]=Ce);const Re=f.getCameraImage(Ke);Ce.sourceTexture=Re}}}}for(let fe=0;fe<D.length;fe++){const ge=L[fe],ye=D[fe];ge!==null&&ye!==void 0&&ye.update(ge,j,c||a)}oe&&oe(X,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),_=null}const he=new Vf;he.setAnimationLoop(ie),this.setAnimationLoop=function(X){oe=X},this.dispose=function(){}}}const hs=new xi,Uv=new Pt;function Nv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,wf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,T,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),M(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,w,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Mn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Mn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const w=e.get(d),T=w.envMap,S=w.envMapRotation;T&&(m.envMap.value=T,hs.copy(S),hs.x*=-1,hs.y*=-1,hs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(hs)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function M(m,d){const w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fv(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,T){const S=T.program;i.uniformBlockBinding(w,S)}function c(w,T){let S=s[w.id];S===void 0&&(_(w),S=u(w),s[w.id]=S,w.addEventListener("dispose",m));const D=T.program;i.updateUBOMapping(w,D);const L=e.render.frame;r[w.id]!==L&&(h(w),r[w.id]=L)}function u(w){const T=f();w.__bindingPointIndex=T;const S=n.createBuffer(),D=w.__size,L=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,D,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,S),S}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const T=s[w.id],S=w.uniforms,D=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let L=0,O=S.length;L<O;L++){const U=Array.isArray(S[L])?S[L]:[S[L]];for(let y=0,g=U.length;y<g;y++){const B=U[y];if(p(B,L,y,D)===!0){const z=B.__offset,H=Array.isArray(B.value)?B.value:[B.value];let te=0;for(let J=0;J<H.length;J++){const se=H[J],ue=M(se);typeof se=="number"||typeof se=="boolean"?(B.__data[0]=se,n.bufferSubData(n.UNIFORM_BUFFER,z+te,B.__data)):se.isMatrix3?(B.__data[0]=se.elements[0],B.__data[1]=se.elements[1],B.__data[2]=se.elements[2],B.__data[3]=0,B.__data[4]=se.elements[3],B.__data[5]=se.elements[4],B.__data[6]=se.elements[5],B.__data[7]=0,B.__data[8]=se.elements[6],B.__data[9]=se.elements[7],B.__data[10]=se.elements[8],B.__data[11]=0):(se.toArray(B.__data,te),te+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,T,S,D){const L=w.value,O=T+"_"+S;if(D[O]===void 0)return typeof L=="number"||typeof L=="boolean"?D[O]=L:D[O]=L.clone(),!0;{const U=D[O];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return D[O]=L,!0}else if(U.equals(L)===!1)return U.copy(L),!0}return!1}function _(w){const T=w.uniforms;let S=0;const D=16;for(let O=0,U=T.length;O<U;O++){const y=Array.isArray(T[O])?T[O]:[T[O]];for(let g=0,B=y.length;g<B;g++){const z=y[g],H=Array.isArray(z.value)?z.value:[z.value];for(let te=0,J=H.length;te<J;te++){const se=H[te],ue=M(se),ne=S%D,F=ne%ue.boundary,v=ne+F;S+=F,v!==0&&D-v<ue.storage&&(S+=D-v),z.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=ue.storage}}}const L=S%D;return L>0&&(S+=D-L),w.__size=S,w.__cache={},this}function M(w){const T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function m(w){const T=w.target;T.removeEventListener("dispose",m);const S=a.indexOf(T.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(const w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class To{constructor(e={}){const{canvas:t=_p(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),M=new Int32Array(4);let m=null,d=null;const w=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let D=!1;this._outputColorSpace=Tn;let L=0,O=0,U=null,y=-1,g=null;const B=new Tt,z=new Tt;let H=null;const te=new Fe(0);let J=0,se=t.width,ue=t.height,ne=1,F=null,v=null;const k=new Tt(0,0,se,ue),V=new Tt(0,0,se,ue);let oe=!1;const ie=new eu;let he=!1,X=!1;const j=new Pt,fe=new N,ge=new Tt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ae=!1;function We(){return U===null?ne:1}let C=i;function Ke(b,G){return t.getContext(b,G)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gc}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",K,!1),C===null){const G="webgl2";if(C=Ke(G,b),C===null)throw Ke(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ce,Re,Me,it,xe,ze,lt,ct,R,x,$,re,ce,ae,Oe,_e,Ue,De,pe,be,Xe,Ne,P,E;function A(){Ce=new $g(C),Ce.init(),Ne=new Cv(C,Ce),Re=new kg(C,Ce,e,Ne),Me=new Av(C,Ce),Re.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),it=new jg(C),xe=new pv,ze=new Rv(C,Ce,Me,xe,Re,Ne,it),lt=new Hg(S),ct=new qg(S),R=new nm(C),P=new Bg(C,R),x=new Yg(C,R,it,P),$=new Jg(C,x,R,it),pe=new Zg(C,Re,ze),_e=new Vg(xe),re=new hv(S,lt,ct,Ce,Re,P,_e),ce=new Nv(S,xe),ae=new gv,Oe=new Sv(Ce),De=new Og(S,lt,ct,Me,$,p,l),Ue=new Tv(S,$,Re),E=new Fv(C,it,Re,Me),be=new zg(C,Ce,it),Xe=new Kg(C,Ce,it),it.programs=re.programs,S.capabilities=Re,S.extensions=Ce,S.properties=xe,S.renderLists=ae,S.shadowMap=Ue,S.state=Me,S.info=it}A();const W=new Iv(S,C);this.xr=W,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=Ce.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ce.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(b){b!==void 0&&(ne=b,this.setSize(se,ue,!1))},this.getSize=function(b){return b.set(se,ue)},this.setSize=function(b,G,Q=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}se=b,ue=G,t.width=Math.floor(b*ne),t.height=Math.floor(G*ne),Q===!0&&(t.style.width=b+"px",t.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(se*ne,ue*ne).floor()},this.setDrawingBufferSize=function(b,G,Q){se=b,ue=G,ne=Q,t.width=Math.floor(b*Q),t.height=Math.floor(G*Q),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(B)},this.getViewport=function(b){return b.copy(k)},this.setViewport=function(b,G,Q,ee){b.isVector4?k.set(b.x,b.y,b.z,b.w):k.set(b,G,Q,ee),Me.viewport(B.copy(k).multiplyScalar(ne).round())},this.getScissor=function(b){return b.copy(V)},this.setScissor=function(b,G,Q,ee){b.isVector4?V.set(b.x,b.y,b.z,b.w):V.set(b,G,Q,ee),Me.scissor(z.copy(V).multiplyScalar(ne).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(b){Me.setScissorTest(oe=b)},this.setOpaqueSort=function(b){F=b},this.setTransparentSort=function(b){v=b},this.getClearColor=function(b){return b.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,Q=!0){let ee=0;if(b){let q=!1;if(U!==null){const me=U.texture.format;q=me===Kc||me===Yc||me===$c}if(q){const me=U.texture.type,we=me===vi||me===Ds||me===ea||me===ta||me===Xc||me===qc,Ie=De.getClearColor(),Pe=De.getClearAlpha(),Ye=Ie.r,Qe=Ie.g,Ge=Ie.b;we?(_[0]=Ye,_[1]=Qe,_[2]=Ge,_[3]=Pe,C.clearBufferuiv(C.COLOR,0,_)):(M[0]=Ye,M[1]=Qe,M[2]=Ge,M[3]=Pe,C.clearBufferiv(C.COLOR,0,M))}else ee|=C.COLOR_BUFFER_BIT}G&&(ee|=C.DEPTH_BUFFER_BIT),Q&&(ee|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",K,!1),De.dispose(),ae.dispose(),Oe.dispose(),xe.dispose(),lt.dispose(),ct.dispose(),$.dispose(),P.dispose(),E.dispose(),re.dispose(),W.dispose(),W.removeEventListener("sessionstart",He),W.removeEventListener("sessionend",et),At.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const b=it.autoReset,G=Ue.enabled,Q=Ue.autoUpdate,ee=Ue.needsUpdate,q=Ue.type;A(),it.autoReset=b,Ue.enabled=G,Ue.autoUpdate=Q,Ue.needsUpdate=ee,Ue.type=q}function K(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Y(b){const G=b.target;G.removeEventListener("dispose",Y),le(G)}function le(b){Se(b),xe.remove(b)}function Se(b){const G=xe.get(b).programs;G!==void 0&&(G.forEach(function(Q){re.releaseProgram(Q)}),b.isShaderMaterial&&re.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,Q,ee,q,me){G===null&&(G=ye);const we=q.isMesh&&q.matrixWorld.determinant()<0,Ie=Ut(b,G,Q,ee,q);Me.setMaterial(ee,we);let Pe=Q.index,Ye=1;if(ee.wireframe===!0){if(Pe=x.getWireframeAttribute(Q),Pe===void 0)return;Ye=2}const Qe=Q.drawRange,Ge=Q.attributes.position;let dt=Qe.start*Ye,bt=(Qe.start+Qe.count)*Ye;me!==null&&(dt=Math.max(dt,me.start*Ye),bt=Math.min(bt,(me.start+me.count)*Ye)),Pe!==null?(dt=Math.max(dt,0),bt=Math.min(bt,Pe.count)):Ge!=null&&(dt=Math.max(dt,0),bt=Math.min(bt,Ge.count));const Ht=bt-dt;if(Ht<0||Ht===1/0)return;P.setup(q,ee,Ie,Q,Pe);let Lt,Rt=be;if(Pe!==null&&(Lt=R.get(Pe),Rt=Xe,Rt.setIndex(Lt)),q.isMesh)ee.wireframe===!0?(Me.setLineWidth(ee.wireframeLinewidth*We()),Rt.setMode(C.LINES)):Rt.setMode(C.TRIANGLES);else if(q.isLine){let qe=ee.linewidth;qe===void 0&&(qe=1),Me.setLineWidth(qe*We()),q.isLineSegments?Rt.setMode(C.LINES):q.isLineLoop?Rt.setMode(C.LINE_LOOP):Rt.setMode(C.LINE_STRIP)}else q.isPoints?Rt.setMode(C.POINTS):q.isSprite&&Rt.setMode(C.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ra("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))Rt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const qe=q._multiDrawStarts,Ot=q._multiDrawCounts,_t=q._multiDrawCount,Dn=Pe?R.get(Pe).bytesPerElement:1,Vs=xe.get(ee).currentProgram.getUniforms();for(let In=0;In<_t;In++)Vs.setValue(C,"_gl_DrawID",In),Rt.render(qe[In]/Dn,Ot[In])}else if(q.isInstancedMesh)Rt.renderInstances(dt,Ht,q.count);else if(Q.isInstancedBufferGeometry){const qe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ot=Math.min(Q.instanceCount,qe);Rt.renderInstances(dt,Ht,Ot)}else Rt.render(dt,Ht)};function Be(b,G,Q){b.transparent===!0&&b.side===fn&&b.forceSinglePass===!1?(b.side=Mn,b.needsUpdate=!0,Ct(b,G,Q),b.side=es,b.needsUpdate=!0,Ct(b,G,Q),b.side=fn):Ct(b,G,Q)}this.compile=function(b,G,Q=null){Q===null&&(Q=b),d=Oe.get(Q),d.init(G),T.push(d),Q.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),b!==Q&&b.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();const ee=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const me=q.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){const Ie=me[we];Be(Ie,Q,q),ee.add(Ie)}else Be(me,Q,q),ee.add(me)}),d=T.pop(),ee},this.compileAsync=function(b,G,Q=null){const ee=this.compile(b,G,Q);return new Promise(q=>{function me(){if(ee.forEach(function(we){xe.get(we).currentProgram.isReady()&&ee.delete(we)}),ee.size===0){q(b);return}setTimeout(me,10)}Ce.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Te=null;function Ve(b){Te&&Te(b)}function He(){At.stop()}function et(){At.start()}const At=new Vf;At.setAnimationLoop(Ve),typeof self<"u"&&At.setContext(self),this.setAnimationLoop=function(b){Te=b,W.setAnimationLoop(b),b===null?At.stop():At.start()},W.addEventListener("sessionstart",He),W.addEventListener("sessionend",et),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(G),G=W.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,G,U),d=Oe.get(b,T.length),d.init(G),T.push(d),j.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ie.setFromProjectionMatrix(j,pi,G.reversedDepth),X=this.localClippingEnabled,he=_e.init(this.clippingPlanes,X),m=ae.get(b,w.length),m.init(),w.push(m),W.enabled===!0&&W.isPresenting===!0){const me=S.xr.getDepthSensingMesh();me!==null&&kt(me,G,-1/0,S.sortObjects)}kt(b,G,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(F,v),Ae=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Ae&&De.addToRenderList(m,b),this.info.render.frame++,he===!0&&_e.beginShadows();const Q=d.state.shadowsArray;Ue.render(Q,b,G),he===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=m.opaque,q=m.transmissive;if(d.setupLights(),G.isArrayCamera){const me=G.cameras;if(q.length>0)for(let we=0,Ie=me.length;we<Ie;we++){const Pe=me[we];tt(ee,q,b,Pe)}Ae&&De.render(b);for(let we=0,Ie=me.length;we<Ie;we++){const Pe=me[we];ln(m,b,Pe,Pe.viewport)}}else q.length>0&&tt(ee,q,b,G),Ae&&De.render(b),ln(m,b,G);U!==null&&O===0&&(ze.updateMultisampleRenderTarget(U),ze.updateRenderTargetMipmap(U)),b.isScene===!0&&b.onAfterRender(S,b,G),P.resetDefaultState(),y=-1,g=null,T.pop(),T.length>0?(d=T[T.length-1],he===!0&&_e.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function kt(b,G,Q,ee){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ie.intersectsSprite(b)){ee&&ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(j);const we=$.update(b),Ie=b.material;Ie.visible&&m.push(b,we,Ie,Q,ge.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ie.intersectsObject(b))){const we=$.update(b),Ie=b.material;if(ee&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ge.copy(b.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ge.copy(we.boundingSphere.center)),ge.applyMatrix4(b.matrixWorld).applyMatrix4(j)),Array.isArray(Ie)){const Pe=we.groups;for(let Ye=0,Qe=Pe.length;Ye<Qe;Ye++){const Ge=Pe[Ye],dt=Ie[Ge.materialIndex];dt&&dt.visible&&m.push(b,we,dt,Q,ge.z,Ge)}}else Ie.visible&&m.push(b,we,Ie,Q,ge.z,null)}}const me=b.children;for(let we=0,Ie=me.length;we<Ie;we++)kt(me[we],G,Q,ee)}function ln(b,G,Q,ee){const q=b.opaque,me=b.transmissive,we=b.transparent;d.setupLightsView(Q),he===!0&&_e.setGlobalState(S.clippingPlanes,Q),ee&&Me.viewport(B.copy(ee)),q.length>0&&ot(q,G,Q),me.length>0&&ot(me,G,Q),we.length>0&&ot(we,G,Q),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function tt(b,G,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ee.id]===void 0&&(d.state.transmissionRenderTarget[ee.id]=new Zn(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?gi:vi,minFilter:bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const me=d.state.transmissionRenderTarget[ee.id],we=ee.viewport||B;me.setSize(we.z*S.transmissionResolutionScale,we.w*S.transmissionResolutionScale);const Ie=S.getRenderTarget(),Pe=S.getActiveCubeFace(),Ye=S.getActiveMipmapLevel();S.setRenderTarget(me),S.getClearColor(te),J=S.getClearAlpha(),J<1&&S.setClearColor(16777215,.5),S.clear(),Ae&&De.render(Q);const Qe=S.toneMapping;S.toneMapping=Zi;const Ge=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),d.setupLightsView(ee),he===!0&&_e.setGlobalState(S.clippingPlanes,ee),ot(b,Q,ee),ze.updateMultisampleRenderTarget(me),ze.updateRenderTargetMipmap(me),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let bt=0,Ht=G.length;bt<Ht;bt++){const Lt=G[bt],Rt=Lt.object,qe=Lt.geometry,Ot=Lt.material,_t=Lt.group;if(Ot.side===fn&&Rt.layers.test(ee.layers)){const Dn=Ot.side;Ot.side=Mn,Ot.needsUpdate=!0,Ft(Rt,Q,ee,qe,Ot,_t),Ot.side=Dn,Ot.needsUpdate=!0,dt=!0}}dt===!0&&(ze.updateMultisampleRenderTarget(me),ze.updateRenderTargetMipmap(me))}S.setRenderTarget(Ie,Pe,Ye),S.setClearColor(te,J),Ge!==void 0&&(ee.viewport=Ge),S.toneMapping=Qe}function ot(b,G,Q){const ee=G.isScene===!0?G.overrideMaterial:null;for(let q=0,me=b.length;q<me;q++){const we=b[q],Ie=we.object,Pe=we.geometry,Ye=we.group;let Qe=we.material;Qe.allowOverride===!0&&ee!==null&&(Qe=ee),Ie.layers.test(Q.layers)&&Ft(Ie,G,Q,Pe,Qe,Ye)}}function Ft(b,G,Q,ee,q,me){b.onBeforeRender(S,G,Q,ee,q,me),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(S,G,Q,ee,b,me),q.transparent===!0&&q.side===fn&&q.forceSinglePass===!1?(q.side=Mn,q.needsUpdate=!0,S.renderBufferDirect(Q,G,ee,q,b,me),q.side=es,q.needsUpdate=!0,S.renderBufferDirect(Q,G,ee,q,b,me),q.side=fn):S.renderBufferDirect(Q,G,ee,q,b,me),b.onAfterRender(S,G,Q,ee,q,me)}function Ct(b,G,Q){G.isScene!==!0&&(G=ye);const ee=xe.get(b),q=d.state.lights,me=d.state.shadowsArray,we=q.state.version,Ie=re.getParameters(b,q.state,me,G,Q),Pe=re.getProgramCacheKey(Ie);let Ye=ee.programs;ee.environment=b.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(b.isMeshStandardMaterial?ct:lt).get(b.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Ye===void 0&&(b.addEventListener("dispose",Y),Ye=new Map,ee.programs=Ye);let Qe=Ye.get(Pe);if(Qe!==void 0){if(ee.currentProgram===Qe&&ee.lightsStateVersion===we)return Vt(b,Ie),Qe}else Ie.uniforms=re.getUniforms(b),b.onBeforeCompile(Ie,S),Qe=re.acquireProgram(Ie,Pe),Ye.set(Pe,Qe),ee.uniforms=Ie.uniforms;const Ge=ee.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ge.clippingPlanes=_e.uniform),Vt(b,Ie),ee.needsLights=Xo(b),ee.lightsStateVersion=we,ee.needsLights&&(Ge.ambientLightColor.value=q.state.ambient,Ge.lightProbe.value=q.state.probe,Ge.directionalLights.value=q.state.directional,Ge.directionalLightShadows.value=q.state.directionalShadow,Ge.spotLights.value=q.state.spot,Ge.spotLightShadows.value=q.state.spotShadow,Ge.rectAreaLights.value=q.state.rectArea,Ge.ltc_1.value=q.state.rectAreaLTC1,Ge.ltc_2.value=q.state.rectAreaLTC2,Ge.pointLights.value=q.state.point,Ge.pointLightShadows.value=q.state.pointShadow,Ge.hemisphereLights.value=q.state.hemi,Ge.directionalShadowMap.value=q.state.directionalShadowMap,Ge.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ge.spotShadowMap.value=q.state.spotShadowMap,Ge.spotLightMatrix.value=q.state.spotLightMatrix,Ge.spotLightMap.value=q.state.spotLightMap,Ge.pointShadowMap.value=q.state.pointShadowMap,Ge.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=Qe,ee.uniformsList=null,Qe}function gt(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=so.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Vt(b,G){const Q=xe.get(b);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function Ut(b,G,Q,ee,q){G.isScene!==!0&&(G=ye),ze.resetTextureUnits();const me=G.fog,we=ee.isMeshStandardMaterial?G.environment:null,Ie=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Mr,Pe=(ee.isMeshStandardMaterial?ct:lt).get(ee.envMap||we),Ye=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Qe=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ge=!!Q.morphAttributes.position,dt=!!Q.morphAttributes.normal,bt=!!Q.morphAttributes.color;let Ht=Zi;ee.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ht=S.toneMapping);const Lt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Rt=Lt!==void 0?Lt.length:0,qe=xe.get(ee),Ot=d.state.lights;if(he===!0&&(X===!0||b!==g)){const Sn=b===g&&ee.id===y;_e.setState(ee,b,Sn)}let _t=!1;ee.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Ot.state.version||qe.outputColorSpace!==Ie||q.isBatchedMesh&&qe.batching===!1||!q.isBatchedMesh&&qe.batching===!0||q.isBatchedMesh&&qe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&qe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&qe.instancing===!1||!q.isInstancedMesh&&qe.instancing===!0||q.isSkinnedMesh&&qe.skinning===!1||!q.isSkinnedMesh&&qe.skinning===!0||q.isInstancedMesh&&qe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&qe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&qe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&qe.instancingMorph===!1&&q.morphTexture!==null||qe.envMap!==Pe||ee.fog===!0&&qe.fog!==me||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==_e.numPlanes||qe.numIntersection!==_e.numIntersection)||qe.vertexAlphas!==Ye||qe.vertexTangents!==Qe||qe.morphTargets!==Ge||qe.morphNormals!==dt||qe.morphColors!==bt||qe.toneMapping!==Ht||qe.morphTargetsCount!==Rt)&&(_t=!0):(_t=!0,qe.__version=ee.version);let Dn=qe.currentProgram;_t===!0&&(Dn=Ct(ee,G,q));let Vs=!1,In=!1,Lr=!1;const Bt=Dn.getUniforms(),Vn=qe.uniforms;if(Me.useProgram(Dn.program)&&(Vs=!0,In=!0,Lr=!0),ee.id!==y&&(y=ee.id,In=!0),Vs||g!==b){Me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Bt.setValue(C,"projectionMatrix",b.projectionMatrix),Bt.setValue(C,"viewMatrix",b.matrixWorldInverse);const Rn=Bt.map.cameraPosition;Rn!==void 0&&Rn.setValue(C,fe.setFromMatrixPosition(b.matrixWorld)),Re.logarithmicDepthBuffer&&Bt.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Bt.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),g!==b&&(g=b,In=!0,Lr=!0)}if(q.isSkinnedMesh){Bt.setOptional(C,q,"bindMatrix"),Bt.setOptional(C,q,"bindMatrixInverse");const Sn=q.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Bt.setValue(C,"boneTexture",Sn.boneTexture,ze))}q.isBatchedMesh&&(Bt.setOptional(C,q,"batchingTexture"),Bt.setValue(C,"batchingTexture",q._matricesTexture,ze),Bt.setOptional(C,q,"batchingIdTexture"),Bt.setValue(C,"batchingIdTexture",q._indirectTexture,ze),Bt.setOptional(C,q,"batchingColorTexture"),q._colorsTexture!==null&&Bt.setValue(C,"batchingColorTexture",q._colorsTexture,ze));const Hn=Q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&pe.update(q,Q,Dn),(In||qe.receiveShadow!==q.receiveShadow)&&(qe.receiveShadow=q.receiveShadow,Bt.setValue(C,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Vn.envMap.value=Pe,Vn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(Vn.envMapIntensity.value=G.environmentIntensity),In&&(Bt.setValue(C,"toneMappingExposure",S.toneMappingExposure),qe.needsLights&&ki(Vn,Lr),me&&ee.fog===!0&&ce.refreshFogUniforms(Vn,me),ce.refreshMaterialUniforms(Vn,ee,ne,ue,d.state.transmissionRenderTarget[b.id]),so.upload(C,gt(qe),Vn,ze)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(so.upload(C,gt(qe),Vn,ze),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Bt.setValue(C,"center",q.center),Bt.setValue(C,"modelViewMatrix",q.modelViewMatrix),Bt.setValue(C,"normalMatrix",q.normalMatrix),Bt.setValue(C,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Sn=ee.uniformsGroups;for(let Rn=0,qo=Sn.length;Rn<qo;Rn++){const os=Sn[Rn];E.update(os,Dn),E.bind(os,Dn)}}return Dn}function ki(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function Xo(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(b,G,Q){const ee=xe.get(b);ee.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),xe.get(b.texture).__webglTexture=G,xe.get(b.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){const Q=xe.get(b);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0};const xa=C.createFramebuffer();this.setRenderTarget=function(b,G=0,Q=0){U=b,L=G,O=Q;let ee=!0,q=null,me=!1,we=!1;if(b){const Pe=xe.get(b);if(Pe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(C.FRAMEBUFFER,null),ee=!1;else if(Pe.__webglFramebuffer===void 0)ze.setupRenderTarget(b);else if(Pe.__hasExternalTextures)ze.rebindTextures(b,xe.get(b.texture).__webglTexture,xe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ge=b.depthTexture;if(Pe.__boundDepthTexture!==Ge){if(Ge!==null&&xe.has(Ge)&&(b.width!==Ge.image.width||b.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(b)}}const Ye=b.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(we=!0);const Qe=xe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Qe[G])?q=Qe[G][Q]:q=Qe[G],me=!0):b.samples>0&&ze.useMultisampledRTT(b)===!1?q=xe.get(b).__webglMultisampledFramebuffer:Array.isArray(Qe)?q=Qe[Q]:q=Qe,B.copy(b.viewport),z.copy(b.scissor),H=b.scissorTest}else B.copy(k).multiplyScalar(ne).floor(),z.copy(V).multiplyScalar(ne).floor(),H=oe;if(Q!==0&&(q=xa),Me.bindFramebuffer(C.FRAMEBUFFER,q)&&ee&&Me.drawBuffers(b,q),Me.viewport(B),Me.scissor(z),Me.setScissorTest(H),me){const Pe=xe.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pe.__webglTexture,Q)}else if(we){const Pe=G;for(let Ye=0;Ye<b.textures.length;Ye++){const Qe=xe.get(b.textures[Ye]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ye,Qe.__webglTexture,Q,Pe)}}else if(b!==null&&Q!==0){const Pe=xe.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pe.__webglTexture,Q)}y=-1},this.readRenderTargetPixels=function(b,G,Q,ee,q,me,we,Ie=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe){Me.bindFramebuffer(C.FRAMEBUFFER,Pe);try{const Ye=b.textures[Ie],Qe=Ye.format,Ge=Ye.type;if(!Re.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-ee&&Q>=0&&Q<=b.height-q&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ie),C.readPixels(G,Q,ee,q,Ne.convert(Qe),Ne.convert(Ge),me))}finally{const Ye=U!==null?xe.get(U).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(b,G,Q,ee,q,me,we,Ie=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe)if(G>=0&&G<=b.width-ee&&Q>=0&&Q<=b.height-q){Me.bindFramebuffer(C.FRAMEBUFFER,Pe);const Ye=b.textures[Ie],Qe=Ye.format,Ge=Ye.type;if(!Re.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,dt),C.bufferData(C.PIXEL_PACK_BUFFER,me.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ie),C.readPixels(G,Q,ee,q,Ne.convert(Qe),Ne.convert(Ge),0);const bt=U!==null?xe.get(U).__webglFramebuffer:null;Me.bindFramebuffer(C.FRAMEBUFFER,bt);const Ht=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await vp(C,Ht,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,dt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,me),C.deleteBuffer(dt),C.deleteSync(Ht),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,Q=0){const ee=Math.pow(2,-Q),q=Math.floor(b.image.width*ee),me=Math.floor(b.image.height*ee),we=G!==null?G.x:0,Ie=G!==null?G.y:0;ze.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,Q,0,0,we,Ie,q,me),Me.unbindTexture()};const Ma=C.createFramebuffer(),yh=C.createFramebuffer();this.copyTextureToTexture=function(b,G,Q=null,ee=null,q=0,me=null){me===null&&(q!==0?(ra("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=q,q=0):me=0);let we,Ie,Pe,Ye,Qe,Ge,dt,bt,Ht;const Lt=b.isCompressedTexture?b.mipmaps[me]:b.image;if(Q!==null)we=Q.max.x-Q.min.x,Ie=Q.max.y-Q.min.y,Pe=Q.isBox3?Q.max.z-Q.min.z:1,Ye=Q.min.x,Qe=Q.min.y,Ge=Q.isBox3?Q.min.z:0;else{const Hn=Math.pow(2,-q);we=Math.floor(Lt.width*Hn),Ie=Math.floor(Lt.height*Hn),b.isDataArrayTexture?Pe=Lt.depth:b.isData3DTexture?Pe=Math.floor(Lt.depth*Hn):Pe=1,Ye=0,Qe=0,Ge=0}ee!==null?(dt=ee.x,bt=ee.y,Ht=ee.z):(dt=0,bt=0,Ht=0);const Rt=Ne.convert(G.format),qe=Ne.convert(G.type);let Ot;G.isData3DTexture?(ze.setTexture3D(G,0),Ot=C.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ze.setTexture2DArray(G,0),Ot=C.TEXTURE_2D_ARRAY):(ze.setTexture2D(G,0),Ot=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,G.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,G.unpackAlignment);const _t=C.getParameter(C.UNPACK_ROW_LENGTH),Dn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Vs=C.getParameter(C.UNPACK_SKIP_PIXELS),In=C.getParameter(C.UNPACK_SKIP_ROWS),Lr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Lt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Lt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ye),C.pixelStorei(C.UNPACK_SKIP_ROWS,Qe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ge);const Bt=b.isDataArrayTexture||b.isData3DTexture,Vn=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){const Hn=xe.get(b),Sn=xe.get(G),Rn=xe.get(Hn.__renderTarget),qo=xe.get(Sn.__renderTarget);Me.bindFramebuffer(C.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,qo.__webglFramebuffer);for(let os=0;os<Pe;os++)Bt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(b).__webglTexture,q,Ge+os),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(G).__webglTexture,me,Ht+os)),C.blitFramebuffer(Ye,Qe,we,Ie,dt,bt,we,Ie,C.DEPTH_BUFFER_BIT,C.NEAREST);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||xe.has(b)){const Hn=xe.get(b),Sn=xe.get(G);Me.bindFramebuffer(C.READ_FRAMEBUFFER,Ma),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,yh);for(let Rn=0;Rn<Pe;Rn++)Bt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Hn.__webglTexture,q,Ge+Rn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Hn.__webglTexture,q),Vn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Sn.__webglTexture,me,Ht+Rn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Sn.__webglTexture,me),q!==0?C.blitFramebuffer(Ye,Qe,we,Ie,dt,bt,we,Ie,C.COLOR_BUFFER_BIT,C.NEAREST):Vn?C.copyTexSubImage3D(Ot,me,dt,bt,Ht+Rn,Ye,Qe,we,Ie):C.copyTexSubImage2D(Ot,me,dt,bt,Ye,Qe,we,Ie);Me.bindFramebuffer(C.READ_FRAMEBUFFER,null),Me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Vn?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Ot,me,dt,bt,Ht,we,Ie,Pe,Rt,qe,Lt.data):G.isCompressedArrayTexture?C.compressedTexSubImage3D(Ot,me,dt,bt,Ht,we,Ie,Pe,Rt,Lt.data):C.texSubImage3D(Ot,me,dt,bt,Ht,we,Ie,Pe,Rt,qe,Lt):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,me,dt,bt,we,Ie,Rt,qe,Lt.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,me,dt,bt,Lt.width,Lt.height,Rt,Lt.data):C.texSubImage2D(C.TEXTURE_2D,me,dt,bt,we,Ie,Rt,qe,Lt);C.pixelStorei(C.UNPACK_ROW_LENGTH,_t),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Dn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Vs),C.pixelStorei(C.UNPACK_SKIP_ROWS,In),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Lr),me===0&&G.generateMipmaps&&C.generateMipmap(Ot),Me.unbindTexture()},this.initRenderTarget=function(b){xe.get(b).__webglFramebuffer===void 0&&ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ze.setTextureCube(b,0):b.isData3DTexture?ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ze.setTexture2DArray(b,0):ze.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){L=0,O=0,U=null,Me.reset(),P.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const Ov=[{id:"arc-rifle",name:"Arc Rifle",category:"FUZIL",slot:"primary",class:"rifle",description:"Fuzil versátil de precisão",cost:2900,damage:34,regionDamage:{head:102,body:34,legs:27},interval:.12,magazine:25,reserve:75,reloadSeconds:2.3,range:40,recoil:.7,penetration:2,mobility:.93,killReward:150,color:"#c98556",style:"rifle",fireMode:"automatic"},{id:"pulse-rifle",name:"Pulse Rifle",category:"FUZIL",slot:"primary",class:"rifle",description:"Rifle de rajada estável",cost:2650,damage:31,regionDamage:{head:93,body:31,legs:25},interval:.16,magazine:30,reserve:90,reloadSeconds:2.2,range:36,recoil:.48,penetration:2,mobility:.95,killReward:150,color:"#65b7a2",style:"rifle",fireMode:"burst"},{id:"vector-smg",name:"Vector SMG",category:"SMG",slot:"primary",class:"smg",description:"Alta cadência para curta distância",cost:1600,damage:20,regionDamage:{head:60,body:20,legs:16},interval:.075,magazine:30,reserve:90,reloadSeconds:1.9,range:20,recoil:.82,penetration:1,mobility:1.08,killReward:200,color:"#65b7a2",style:"compact",fireMode:"automatic"},{id:"striker-smg",name:"Striker SMG",category:"SMG",slot:"primary",class:"smg",description:"SMG compacta de controle fácil",cost:1250,damage:18,regionDamage:{head:54,body:18,legs:14},interval:.09,magazine:36,reserve:108,reloadSeconds:1.8,range:18,recoil:.62,penetration:1,mobility:1.1,killReward:200,color:"#77aa92",style:"compact",fireMode:"automatic"},{id:"breach-shotgun",name:"Breach Shotgun",category:"ESCOPETA",slot:"primary",class:"shotgun",description:"Potência concentrada em curta distância",cost:1850,damage:72,regionDamage:{head:108,body:72,legs:58},interval:.82,magazine:6,reserve:24,reloadSeconds:2.8,range:12,recoil:.94,penetration:0,mobility:.91,killReward:200,color:"#c17850",style:"rifle",fireMode:"pump"},{id:"longshot-sniper",name:"Longshot",category:"SNIPER",slot:"primary",class:"sniper",description:"Rifle de precisão de alto impacto",cost:4400,damage:95,regionDamage:{head:285,body:95,legs:76},interval:1.1,magazine:5,reserve:15,reloadSeconds:3.2,range:55,recoil:.35,penetration:3,mobility:.78,killReward:100,color:"#d7b95c",style:"sniper",fireMode:"semi"},{id:"scout-sniper",name:"Scout",category:"SNIPER",slot:"primary",class:"sniper",description:"Precisão leve com recarga rápida",cost:2850,damage:68,regionDamage:{head:204,body:68,legs:54},interval:.72,magazine:8,reserve:24,reloadSeconds:2.5,range:48,recoil:.48,penetration:2,mobility:.9,killReward:100,color:"#91a3ab",style:"sniper",fireMode:"semi"},{id:"mortar-lmg",name:"Mortar LMG",category:"PESADA",slot:"primary",class:"heavy",description:"Arma pesada de supressão",cost:3900,damage:29,regionDamage:{head:87,body:29,legs:23},interval:.105,magazine:60,reserve:120,reloadSeconds:4.1,range:32,recoil:1,penetration:2,mobility:.72,killReward:100,color:"#8d9275",style:"rifle",fireMode:"automatic"},{id:"ion-carbine",name:"Ion Carbine",category:"FUZIL",slot:"primary",class:"rifle",description:"Carabina leve de tiro controlado",cost:2350,damage:29,regionDamage:{head:87,body:29,legs:23},interval:.13,magazine:28,reserve:84,reloadSeconds:2.1,range:34,recoil:.54,penetration:1,mobility:1.02,killReward:150,color:"#63a7b4",style:"compact",fireMode:"automatic"},{id:"impact-rifle",name:"Impact Rifle",category:"FUZIL",slot:"primary",class:"rifle",description:"Fuzil pesado de disparo único",cost:3200,damage:42,regionDamage:{head:126,body:42,legs:34},interval:.2,magazine:20,reserve:60,reloadSeconds:2.6,range:44,recoil:.76,penetration:3,mobility:.86,killReward:150,color:"#b8845e",style:"rifle",fireMode:"semi"},{id:"handcannon-pistol",name:"Handcannon",category:"PISTOLA",slot:"secondary",class:"pistol",description:"Revólver pesado e preciso",cost:700,damage:52,regionDamage:{head:156,body:52,legs:42},interval:.42,magazine:6,reserve:24,reloadSeconds:1.7,range:30,recoil:.82,penetration:1,mobility:1.12,killReward:300,color:"#d0ae64",style:"compact",fireMode:"semi"},{id:"sidearm-pistol",name:"Sidearm",category:"PISTOLA",slot:"secondary",class:"pistol",description:"Pistola de serviço gratuita",cost:0,damage:26,regionDamage:{head:78,body:26,legs:21},interval:.24,magazine:12,reserve:36,reloadSeconds:1.4,range:24,recoil:.42,penetration:1,mobility:1.15,killReward:300,color:"#8ca4a1",style:"compact",fireMode:"semi"},{id:"switch-pistol",name:"Switch",category:"PISTOLA",slot:"secondary",class:"pistol",description:"Pistola automática de baixa potência",cost:500,damage:18,regionDamage:{head:54,body:18,legs:14},interval:.1,magazine:20,reserve:60,reloadSeconds:1.6,range:19,recoil:.68,penetration:0,mobility:1.14,killReward:300,color:"#9ca8a0",style:"compact",fireMode:"automatic"},{id:"iron-revolver",name:"Iron Revolver",category:"PISTOLA",slot:"secondary",class:"pistol",description:"Revólver de impacto",cost:850,damage:58,regionDamage:{head:174,body:58,legs:46},interval:.52,magazine:6,reserve:24,reloadSeconds:1.9,range:31,recoil:.92,penetration:1,mobility:1.08,killReward:300,color:"#b38b66",style:"compact",fireMode:"semi"},{id:"field-knife",name:"Field Knife",category:"FACA",slot:"melee",class:"knife",description:"Lâmina de combate para curta distância",cost:0,damage:45,regionDamage:{head:90,body:45,legs:36},interval:.48,magazine:0,reserve:0,reloadSeconds:0,range:2.1,recoil:0,penetration:0,mobility:1.18,killReward:600,color:"#c0d0cc",style:"compact",fireMode:"melee"}],qf={items:Ov},Bv=800,zv=9e3,kv={win:3e3,lossStreak:[1900,2400,2900],attackPlantLossBonus:1e3},Vv={plant:300,defuse:300},Hv={knife:600,pistol:300,smg:200,shotgun:200,rifle:150,sniper:100,heavy:100},Gv=.5,Li={startingCredits:Bv,creditCap:zv,roundRewards:kv,objectiveRewards:Vv,killRewards:Hv,sellRefundRatio:Gv},Rr=n=>Math.min(Li.creditCap,Math.max(0,Math.floor(n)));function ru(n=Li.startingCredits){return{credits:Rr(n),inventory:[],previousLoadout:[]}}function Wv(n,{won:e,lossStreak:t=0,side:i="defend",planted:s=!1}){let r=e?Li.roundRewards.win:Li.roundRewards.lossStreak[Math.min(Math.max(0,t),Li.roundRewards.lossStreak.length-1)];return!e&&i==="attack"&&s&&(r+=Li.roundRewards.attackPlantLossBonus),{...n,credits:Rr(n.credits+r)}}function $f(n,e){const t=Li.objectiveRewards[e];if(t===void 0)throw new RangeError(`Objetivo desconhecido: ${e}`);return{...n,credits:Rr(n.credits+t)}}function Xv(n,e){const t=Li.killRewards[e];if(t===void 0)throw new RangeError(`Classe de arma desconhecida: ${e}`);return{...n,credits:Rr(n.credits+t)}}function la(n,e){if(!e||typeof e.id!="string"||!Number.isFinite(e.cost)||e.cost<0)throw new TypeError("Item de compra inválido.");if(n.inventory.some(i=>i.id===e.id))return{ok:!1,reason:"already-owned",wallet:n};if(e.slot&&n.inventory.some(i=>i.slot===e.slot))return{ok:!1,reason:"slot-occupied",wallet:n};if(n.credits<e.cost)return{ok:!1,reason:"insufficient-credits",wallet:n};const t=[...n.inventory,{id:e.id,cost:e.cost,slot:e.slot}];return{ok:!0,wallet:{...n,credits:Rr(n.credits-e.cost),inventory:t,previousLoadout:t.map(i=>({...i}))}}}function qv(n,e){const t=n.inventory.findIndex(a=>a.id===e);if(t<0)return{ok:!1,reason:"not-owned",wallet:n};const[i]=n.inventory.slice(t,t+1),s=n.inventory.filter((a,o)=>o!==t),r=Math.floor(i.cost*Li.sellRefundRatio);return{ok:!0,refund:r,wallet:{...n,credits:Rr(n.credits+r),inventory:s}}}function $v(n,e){const t=n.previousLoadout.map(s=>e.find(r=>r.id===s.id));if(t.some(s=>!s))return{ok:!1,reason:"loadout-item-missing",wallet:n};let i={...n,inventory:[]};for(const s of t){const r=la(i,s);if(!r.ok)return{ok:!1,reason:r.reason,wallet:n};i=r.wallet}return{ok:!0,wallet:i}}function Yf(n,e){return e?n:{...n,inventory:[]}}function Yv(){return ru()}const Sd=32,Kv=8,jv=new Set(["kill","headshot","spike-explode","spike-plant","spike-defuse","round-start","round-win","round-lose","death","hurt"]),Zv=new Set(["spike-beep"]),Ed={step:90,hit:30,headshot:30,"ui-hover":40,"ui-click":30,hurt:60,knife:80,"shot-pistol":25,"shot-rifle":25,"shot-smg":25,"shot-shotgun":40,"shot-sniper":40,"shot-heavy":25,empty:80,"spike-beep":40},Jv=15,$i=n=>n<0?0:n>1?1:n,Vr=(n,e)=>typeof n=="number"&&isFinite(n)?n:e,bd=n=>440*Math.pow(2,(n-69)/12),Al={menu:{bpm:72,padType:"triangle",cutoff:700,padVol:.5,pulseVol:0,pulseNote:45,chords:[[45,52,57],[41,48,53],[48,55,60],[43,50,55]],chordSteps:16},match:{bpm:92,padType:"sawtooth",cutoff:900,padVol:.35,pulseVol:.35,pulseNote:33,chords:[[45,52,57],[45,52,59],[41,48,55],[43,50,57]],chordSteps:16},tension:{bpm:132,padType:"sawtooth",cutoff:1400,padVol:.3,pulseVol:.5,pulseNote:40,chords:[[52,59,64],[52,58,64],[50,57,62],[51,58,63]],chordSteps:16}};function Qv(){const n=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null;let e=null,t=null,i=null,s=null,r=null,a=null,o=0,l=!1,c=!0;const u={master:.8,sfx:1,music:.35},f=Object.create(null);let h=null,p=null,_=null;const M=new Set,m=v=>{try{return v()}catch{return}},d=()=>!l&&e&&e.state==="running";function w(){i=e.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=12,i.ratio.value=6,i.attack.value=.003,i.release.value=.2,t=e.createGain(),s=e.createGain(),r=e.createGain(),s.connect(t),r.connect(t),t.connect(i),i.connect(e.destination),T(!0);const v=Math.floor(e.sampleRate*2);a=e.createBuffer(1,v,e.sampleRate);const k=a.getChannelData(0);for(let V=0;V<v;V++)k[V]=Math.random()*2-1}function T(v){if(!e||!t)return;const k=e.currentTime,V=(oe,ie)=>{v?oe.gain.value=ie:oe.gain.setTargetAtTime(ie,k,.03)};V(t,c?$i(u.master):0),V(s,$i(u.sfx)),V(r,$i(u.music))}function S(){m(()=>{if(!(l||!n))if(e||(e=new n({latencyHint:"interactive"}),w(),e.onstatechange=()=>{d()&&ue()}),e.state!=="running"){const v=e.resume();v&&v.then&&v.then(()=>ue()).catch(()=>{})}else ue()})}function D(v={}){m(()=>{v.master!=null&&(u.master=$i(Vr(v.master,u.master))),v.sfx!=null&&(u.sfx=$i(Vr(v.sfx,u.sfx))),v.music!=null&&(u.music=$i(Vr(v.music,u.music))),T(!1)})}function L(v){m(()=>{c=!!v,T(!1)})}function O(v){!d()||!v||!v.matrixWorld||m(()=>{const k=v.matrixWorld.elements,V=e.listener;V.positionX?(V.positionX.value=k[12],V.positionY.value=k[13],V.positionZ.value=k[14],V.forwardX.value=-k[8],V.forwardY.value=-k[9],V.forwardZ.value=-k[10],V.upX.value=k[4],V.upY.value=k[5],V.upZ.value=k[6]):V.setPosition&&(V.setPosition(k[12],k[13],k[14]),V.setOrientation(-k[8],-k[9],-k[10],k[4],k[5],k[6]))})}function U(v,k,V){const oe=e.createGain();oe.gain.value=k;let ie=null,he=s;v&&typeof v.x=="number"&&(ie=e.createPanner(),ie.panningModel="HRTF",ie.distanceModel="inverse",ie.refDistance=3,ie.rolloffFactor=1.3,ie.maxDistance=90,ie.positionX?(ie.positionX.value=v.x,ie.positionY.value=v.y,ie.positionZ.value=v.z):ie.setPosition(v.x,v.y,v.z),ie.connect(s),he=ie),oe.connect(he);const X=[],j={out:oe,dest:he,pending:0,sealed:!1,tailMs:V,pv:1};function fe(){m(()=>{oe.disconnect(),ie&&ie.disconnect();for(const Ae of X)Ae.disconnect()}),o=Math.max(0,o-1)}function ge(){j.sealed&&j.pending===0&&!j.done&&(j.done=!0,j.tailMs>0?setTimeout(fe,j.tailMs):fe())}j.seal=()=>{j.sealed=!0,ge()};function ye(Ae,We){j.pending++,Ae.onended=()=>{m(()=>{Ae.disconnect();for(const C of We)C.disconnect()}),j.pending--,ge()}}return j.tone=({type:Ae="sine",f0:We,f1:C=We,t:Ke=0,dur:Ce=.1,vol:Re=.5,attack:Me=.002,lp:it=0,hp:xe=0,detune:ze=0})=>{const lt=e.currentTime+Ke,ct=e.createOscillator();ct.type=Ae;const R=j.pv;ct.frequency.setValueAtTime(Math.max(10,We*R),lt),C!==We&&ct.frequency.exponentialRampToValueAtTime(Math.max(10,C*R),lt+Ce),ze&&(ct.detune.value=ze);const x=e.createGain();x.gain.setValueAtTime(1e-4,lt),x.gain.linearRampToValueAtTime(Re,lt+Me),x.gain.exponentialRampToValueAtTime(1e-4,lt+Ce);const $=[x];let re=ct;if(it){const ce=e.createBiquadFilter();ce.type="lowpass",ce.frequency.value=it,ce.Q.value=.7,re.connect(ce),re=ce,$.push(ce)}if(xe){const ce=e.createBiquadFilter();ce.type="highpass",ce.frequency.value=xe,re.connect(ce),re=ce,$.push(ce)}re.connect(x),x.connect(oe),ye(ct,$),ct.start(lt),ct.stop(lt+Ce+.03)},j.noise=({type:Ae="bandpass",f0:We=1e3,f1:C=We,q:Ke=.8,t:Ce=0,dur:Re=.1,vol:Me=.5,attack:it=.001})=>{const xe=e.currentTime+Ce,ze=e.createBufferSource();ze.buffer=a,ze.loop=!0;const lt=e.createBiquadFilter();lt.type=Ae,lt.Q.value=Ke;const ct=j.pv;lt.frequency.setValueAtTime(Math.max(20,We*ct),xe),C!==We&&lt.frequency.exponentialRampToValueAtTime(Math.max(20,C*ct),xe+Re);const R=e.createGain();R.gain.setValueAtTime(1e-4,xe),R.gain.linearRampToValueAtTime(Me,xe+it),R.gain.exponentialRampToValueAtTime(1e-4,xe+Re),ze.connect(lt),lt.connect(R),R.connect(oe),ye(ze,[lt,R]),ze.start(xe,Math.random()*1.5),ze.stop(xe+Re+.03)},j.echo=({time:Ae=.1,fb:We=.4,cutoff:C=1800,wet:Ke=.4})=>{const Ce=e.createDelay(1);Ce.delayTime.value=Ae;const Re=e.createBiquadFilter();Re.type="lowpass",Re.frequency.value=C;const Me=e.createGain();Me.gain.value=We;const it=e.createGain();it.gain.value=Ke,oe.connect(Ce),Ce.connect(Re),Re.connect(Me),Me.connect(Ce),Re.connect(it),it.connect(he),X.push(Ce,Re,Me,it)},j}const y={},g=(v,k,V=0)=>{y[v]={fn:k,tail:V}};g("ui-click",v=>{v.tone({type:"square",f0:1400,f1:900,dur:.04,vol:.18,lp:5e3}),v.noise({type:"highpass",f0:4e3,dur:.015,vol:.12})}),g("ui-hover",v=>{v.tone({type:"sine",f0:1900,dur:.035,vol:.09})}),g("ui-confirm",v=>{v.tone({type:"triangle",f0:660,dur:.12,vol:.28}),v.tone({type:"triangle",f0:990,t:.07,dur:.22,vol:.3})}),g("ui-error",v=>{v.tone({type:"sawtooth",f0:170,f1:150,dur:.12,vol:.28,lp:1200}),v.tone({type:"sawtooth",f0:150,f1:120,t:.14,dur:.18,vol:.28,lp:1e3})}),g("shot-pistol",v=>{v.noise({type:"bandpass",f0:3e3,q:.7,dur:.06,vol:.7}),v.noise({type:"lowpass",f0:1800,f1:400,dur:.12,vol:.4}),v.tone({type:"sine",f0:220,f1:80,dur:.1,vol:.7})}),g("shot-rifle",v=>{v.noise({type:"bandpass",f0:2500,q:.6,dur:.05,vol:.8}),v.noise({type:"lowpass",f0:1400,f1:300,dur:.16,vol:.55}),v.tone({type:"sine",f0:150,f1:45,dur:.18,vol:.85})}),g("shot-smg",v=>{v.noise({type:"bandpass",f0:3600,q:.7,dur:.04,vol:.6}),v.noise({type:"lowpass",f0:2e3,f1:500,dur:.08,vol:.3}),v.tone({type:"sine",f0:190,f1:70,dur:.07,vol:.55})}),g("shot-shotgun",v=>{v.noise({type:"bandpass",f0:2e3,q:.5,dur:.09,vol:.9}),v.noise({type:"lowpass",f0:2200,f1:250,dur:.38,vol:.8}),v.tone({type:"sine",f0:110,f1:32,dur:.32,vol:.95}),v.tone({type:"sawtooth",f0:90,f1:40,dur:.15,vol:.25,lp:400}),v.echo({time:.07,fb:.25,cutoff:1200,wet:.25})},700),g("shot-sniper",v=>{v.noise({type:"bandpass",f0:2200,q:.5,dur:.07,vol:.95}),v.noise({type:"lowpass",f0:1800,f1:200,dur:.5,vol:.7}),v.tone({type:"sine",f0:95,f1:28,dur:.5,vol:1}),v.tone({type:"sine",f0:600,f1:200,dur:.12,vol:.25}),v.echo({time:.11,fb:.45,cutoff:1500,wet:.5})},1600),g("shot-heavy",v=>{v.noise({type:"bandpass",f0:1800,q:.5,dur:.07,vol:.85}),v.noise({type:"lowpass",f0:1200,f1:200,dur:.28,vol:.7}),v.tone({type:"sawtooth",f0:75,f1:33,dur:.3,vol:.5,lp:300}),v.tone({type:"sine",f0:100,f1:30,dur:.3,vol:.9})}),g("knife",v=>{v.noise({type:"bandpass",f0:1500,f1:6e3,q:1.2,dur:.18,vol:.45,attack:.05}),v.tone({type:"sine",f0:3200,f1:2800,t:.14,dur:.05,vol:.12})}),g("reload",v=>{v.noise({type:"bandpass",f0:1800,q:2,dur:.035,vol:.5}),v.tone({type:"square",f0:300,f1:180,dur:.05,vol:.18,lp:1500}),v.noise({type:"bandpass",f0:700,f1:1400,q:1.5,t:.28,dur:.1,vol:.3}),v.noise({type:"bandpass",f0:2400,q:2,t:.5,dur:.04,vol:.55}),v.tone({type:"sine",f0:140,f1:70,t:.5,dur:.09,vol:.5})}),g("empty",v=>{v.noise({type:"bandpass",f0:2800,q:3,dur:.025,vol:.4}),v.tone({type:"square",f0:700,f1:350,dur:.03,vol:.12,lp:2500})}),g("hit",v=>{v.tone({type:"sine",f0:2600,f1:2200,dur:.05,vol:.4}),v.noise({type:"highpass",f0:5e3,dur:.02,vol:.25})}),g("headshot",v=>{v.tone({type:"sine",f0:1760,dur:.5,vol:.35,attack:.001}),v.tone({type:"sine",f0:1760*2.76,dur:.3,vol:.2,attack:.001}),v.tone({type:"sine",f0:1760*5.4,dur:.15,vol:.1,attack:.001}),v.noise({type:"highpass",f0:5e3,dur:.025,vol:.3})}),g("kill",v=>{v.tone({type:"triangle",f0:784,dur:.14,vol:.35}),v.tone({type:"triangle",f0:1175,t:.1,dur:.3,vol:.38}),v.tone({type:"sine",f0:2350,t:.1,dur:.2,vol:.1})}),g("hurt",v=>{v.noise({type:"lowpass",f0:800,f1:200,dur:.22,vol:.6}),v.tone({type:"sine",f0:130,f1:60,dur:.2,vol:.7}),v.tone({type:"sawtooth",f0:200,f1:120,dur:.15,vol:.15,lp:600})}),g("step",(v,k)=>{v.noise({type:"lowpass",f0:500,f1:250,q:.7,dur:.07,vol:.5}),v.tone({type:"sine",f0:90,f1:55,dur:.07,vol:.4})}),g("death",v=>{v.tone({type:"sine",f0:320,f1:40,dur:1.2,vol:.5}),v.tone({type:"sawtooth",f0:160,f1:30,dur:1,vol:.2,lp:500}),v.noise({type:"lowpass",f0:900,f1:80,dur:.9,vol:.5})}),g("ability-dash",v=>{v.noise({type:"bandpass",f0:400,f1:3500,q:1.2,dur:.3,vol:.6,attack:.08}),v.tone({type:"sine",f0:200,f1:600,dur:.25,vol:.2})}),g("ability-slow",v=>{v.tone({type:"sine",f0:420,f1:90,dur:.9,vol:.4,attack:.05}),v.tone({type:"sawtooth",f0:210,f1:60,dur:.9,vol:.15,lp:500,attack:.05}),v.noise({type:"lowpass",f0:1500,f1:100,dur:.8,vol:.2,attack:.05})}),g("ability-heal",v=>{[523,659,784,1047,1319].forEach((V,oe)=>{v.tone({type:"sine",f0:V,t:oe*.08,dur:.35,vol:.28}),v.tone({type:"triangle",f0:V*2,t:oe*.08,dur:.25,vol:.08})})}),g("ability-slash",v=>{v.noise({type:"highpass",f0:2500,f1:9e3,q:.8,dur:.16,vol:.6,attack:.02}),v.tone({type:"sawtooth",f0:1e3,f1:280,dur:.16,vol:.2,lp:3e3}),v.tone({type:"sine",f0:3300,f1:3e3,t:.12,dur:.12,vol:.12})}),g("ability-spin",v=>{for(let k=0;k<4;k++)v.noise({type:"bandpass",f0:500+k*100,f1:1600+k*100,q:1.5,t:k*.17,dur:.2,vol:.4,attack:.05});v.tone({type:"sawtooth",f0:220,f1:520,dur:.7,vol:.12,lp:1200,attack:.1})}),g("ability-beam",v=>{v.tone({type:"sawtooth",f0:220,f1:330,dur:.8,vol:.25,lp:2500,attack:.05}),v.tone({type:"square",f0:222,f1:333,dur:.8,vol:.12,lp:2500,attack:.05}),v.tone({type:"sine",f0:1200,f1:2e3,dur:.7,vol:.15,attack:.1}),v.noise({type:"bandpass",f0:800,f1:4e3,q:1,dur:.7,vol:.2,attack:.1})}),g("spike-plant",v=>{[0,.16,.32].forEach(k=>v.tone({type:"square",f0:520,t:k,dur:.09,vol:.2,lp:3e3})),v.noise({type:"bandpass",f0:1200,q:2,t:.5,dur:.05,vol:.5}),v.tone({type:"sine",f0:120,f1:50,t:.5,dur:.3,vol:.7})}),g("spike-defuse",v=>{[600,720,860,1030,1240].forEach((k,V)=>v.tone({type:"sine",f0:k,t:V*.11,dur:.1,vol:.28})),v.tone({type:"triangle",f0:1650,t:.6,dur:.35,vol:.3})}),g("spike-beep",(v,k)=>{const V=$i(k),oe=900+V*1100,ie=.13-V*.07;v.tone({type:"square",f0:oe,dur:ie,vol:.2,lp:4e3,attack:.001}),v.tone({type:"sine",f0:oe*2,dur:ie*.7,vol:.1,attack:.001})}),g("spike-explode",v=>{v.noise({type:"bandpass",f0:2e3,q:.4,dur:.15,vol:1}),v.noise({type:"lowpass",f0:3200,f1:70,dur:2.2,vol:1}),v.tone({type:"sine",f0:70,f1:18,dur:2,vol:1}),v.tone({type:"sawtooth",f0:55,f1:25,dur:1.4,vol:.3,lp:250}),v.echo({time:.13,fb:.5,cutoff:1200,wet:.5})},2e3),g("round-start",v=>{[[392,0,.22],[392,.2,.22],[587,.4,.7]].forEach(([k,V,oe])=>{v.tone({type:"sawtooth",f0:k,t:V,dur:oe,vol:.22,lp:1800,attack:.02}),v.tone({type:"square",f0:k*1.003,t:V,dur:oe,vol:.1,lp:1500,attack:.02})})}),g("round-win",v=>{[523,659,784,1047].forEach((k,V)=>{const oe=V===3;v.tone({type:"triangle",f0:k,t:V*.11,dur:oe?.8:.2,vol:.3}),v.tone({type:"sine",f0:k*2,t:V*.11,dur:oe?.6:.15,vol:.08})})}),g("round-lose",v=>{[392,349,311,233].forEach((k,V)=>{const oe=V===3;v.tone({type:"sawtooth",f0:k,t:V*.18,dur:oe?.9:.25,vol:.2,lp:900,attack:.02})})}),g("buy",v=>{v.tone({type:"sine",f0:1568,dur:.12,vol:.28,attack:.001}),v.tone({type:"sine",f0:2093,t:.06,dur:.3,vol:.28,attack:.001}),v.noise({type:"highpass",f0:6e3,dur:.02,vol:.2})});function B(v,k){d()&&m(()=>{const V=y[v];if(!V)return;const oe=k||{},ie=performance.now(),he=Ed[v]!=null?Ed[v]:Jv;if(ie-(f[v]||-1e9)<he)return;const X=jv.has(v)?Sd+Kv:Sd;if(o>=X)return;f[v]=ie;const j=$i(Vr(oe.intensity,1)),fe=Zv.has(v)?1:v==="step"?.3+.7*j:.35+.65*j;o++;let ge;try{ge=U(oe.position,fe,V.tail),ge.pv=(1+(Math.random()-.5)*.08)*(1+Vr(oe.variant,0)*.03),V.fn(ge,j),ge.seal()}catch{o=Math.max(0,o-1),ge&&m(()=>ge.out.disconnect())}})}function z(v,k,V,oe,ie){const he=e.createBiquadFilter();he.type="lowpass",he.frequency.value=v.cutoff,he.Q.value=.5;const X=e.createGain(),j=Math.min(1.5,ie*.3),fe=Math.min(2,ie*.4);X.gain.setValueAtTime(1e-4,V),X.gain.linearRampToValueAtTime(v.padVol*.12,V+j),X.gain.setValueAtTime(v.padVol*.12,V+ie-fe),X.gain.linearRampToValueAtTime(1e-4,V+ie),he.connect(X),X.connect(k);let ge=0;const ye=[];for(const Ae of oe)for(const We of[-8,0,8]){const C=e.createOscillator();C.type=v.padType,C.frequency.value=bd(Ae),C.detune.value=We,C.connect(he),ge++,C.onended=()=>{m(()=>C.disconnect()),--ge===0&&m(()=>{he.disconnect(),X.disconnect()})},ye.push(C)}for(const Ae of ye)Ae.start(V),Ae.stop(V+ie+.05)}function H(v,k,V,oe,ie){const he=e.createOscillator();he.type="sine",he.frequency.value=bd(oe);const X=e.createGain(),j=v.pulseVol*.22*(ie?1:.55);X.gain.setValueAtTime(1e-4,V),X.gain.linearRampToValueAtTime(j,V+.01),X.gain.exponentialRampToValueAtTime(1e-4,V+.28),he.connect(X),X.connect(k),he.onended=()=>m(()=>{he.disconnect(),X.disconnect()}),he.start(V),he.stop(V+.3)}function te(){!d()||!p||m(()=>{const v=p,k=v.cfg,V=60/k.bpm/2,oe=e.currentTime+.35;for(v.next<e.currentTime&&(v.next=e.currentTime+.05);v.next<oe;){const ie=v.step;if(ie%k.chordSteps===0){const he=k.chords[ie/k.chordSteps%k.chords.length];z(k,v.gain,v.next,he,V*k.chordSteps+1.2)}if(k.pulseVol>0){const he=ie%4===0;if(he||ie%2===0){const X=k.chords[Math.floor(ie/k.chordSteps)%k.chords.length],j=k.pulseNote+(X[0]-45+12)%12%12;H(k,v.gain,v.next,j+(ie%8===6?12:0),he)}}v.step++,v.next+=V}})}function J(){_&&(clearInterval(_),_=null)}function se(v,k){const V=e.currentTime;m(()=>{v.gain.cancelScheduledValues(V),v.gain.setValueAtTime(v.gain.value,V),v.gain.linearRampToValueAtTime(1e-4,V+k)}),M.add(v),setTimeout(()=>{m(()=>v.disconnect()),M.delete(v)},(k+3.2)*1e3)}function ue(){d()&&m(()=>{const v=Al[h]?h:null;if(p&&p.mode===v){v&&!_&&(_=setInterval(te,100));return}if(p&&(se(p.gain,1.5),p=null),!v){J();return}const k=e.createGain(),V=e.currentTime;k.gain.setValueAtTime(1e-4,V),k.gain.linearRampToValueAtTime(1,V+1.5),k.connect(r),p={mode:v,cfg:Al[v],gain:k,step:0,next:V+.05},_||(_=setInterval(te,100)),te()})}function ne(v){m(()=>{h=typeof v=="string"&&Al[v]?v:null,ue()})}function F(){m(()=>{l=!0,J(),p=null;const v=e;if(e=null,v){v.onstatechange=null;const k=v.close();k&&k.catch&&k.catch(()=>{})}})}return{unlock:S,setVolumes:D,setListener:O,sfx:B,music:ne,setEnabled:L,dispose:F}}const ro={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Cr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ex=new iu(-1,1,1,-1,0,1);class tx extends Xt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const nx=new tx;class au{constructor(e){this._mesh=new ke(nx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ex)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Kf extends Cr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof on?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=aa.clone(e.uniforms),this.material=new on({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new au(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Td extends Cr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class ix extends Cr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class sx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Le);this._width=i.width,this._height=i.height,t=new Zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kf(ro),this.copyPass.material.blending=Ii,this.clock=new kf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Td!==void 0&&(a instanceof Td?i=!0:a instanceof ix&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class rx extends Cr{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Fe}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const ax={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Us extends Cr{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Le(e.x,e.y):new Le(256,256),this.clearColor=new Fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Zn(r,a,{type:gi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Zn(r,a,{type:gi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new Zn(r,a,{type:gi});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=ax;this.highPassUniforms=aa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=aa.clone(ro.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader,blending:fi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Fe,this._oldClearAlpha=1,this._basic=new Qn,this._fsQuad=new au(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Le(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Us.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Us.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new on({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Le(.5,.5)},direction:{value:new Le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new on({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Us.BlurDirectionX=new Le(1,0);Us.BlurDirectionY=new Le(0,1);const Ka={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ox extends Cr{constructor(){super(),this.uniforms=aa.clone(Ka.uniforms),this.material=new Yp({name:Ka.name,uniforms:this.uniforms,vertexShader:Ka.vertexShader,fragmentShader:Ka.fragmentShader}),this._fsQuad=new au(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===af?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===of&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Cn=Uo.clamp,lx=Uo.lerp,ve=(n,e)=>n+Math.random()*(e-n),Fn=(n,e,t,i)=>lx(n,e,1-Math.exp(-t*i));function cx(n=1){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ux(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}const dx={name:"AnimeStrikeFXShader",uniforms:{tDiffuse:{value:null},uVignette:{value:.3},uAberration:{value:0},uDamage:{value:0},uHeal:{value:0},uHit:{value:0},uShake:{value:new Le}},vertexShader:`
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
  `},Hr={low:null,medium:{bloomScale:.5,strength:.3,aberration:0,vignette:.28},high:{bloomScale:1,strength:.4,aberration:6e-4,vignette:.3}};function fx(n,e,t){let i=t,s="high",r=!0,a=!1,o=0;const l={damage:0,hit:0,ability:0,heal:0},c={damage:1.5,hit:7,ability:3.2,heal:1.8};let u=0,f=0,h=1;{const U=n.getSize(new Le);u=U.x||1,f=U.y||1,h=n.getPixelRatio()}let p=null,_=null,M=null,m=null,d=null,w=!1;function T(){if(p)return;const U=new Zn(1,1,{type:gi,samples:4});p=new sx(n,U),p.setPixelRatio(h),p.setSize(u,f),_=new rx(e,i),M=new Us(new Le(u,f),.4,.25,1),m=new Kf(dx),d=new ox,p.addPass(_),p.addPass(M),p.addPass(m),p.addPass(d),S()}function S(){if(!M)return;const y=(Hr[s]||Hr.high).bloomScale??1,g=Math.max(2,Math.floor(u*h*y)),B=Math.max(2,Math.floor(f*h*y));Us.prototype.setSize.call(M,g,B)}function D(){return r&&Hr[s]!==null&&!w}function L(U){for(const y in l)l[y]>0&&(l[y]=Math.max(0,l[y]-c[y]*U))}function O(U=1/60){if(U=Cn(U,0,.1),L(U),o+=U,!D()){n.render(e,i);return}T();const y=Hr[s],g=m.uniforms,B=a,z=B?.85:.72+.28*Math.sin(o*16);g.uDamage.value=Math.min(1,l.damage)*z,g.uHeal.value=Math.min(1,l.heal),g.uHit.value=Math.min(1,l.hit)*(B?.25:1),g.uVignette.value=y.vignette,g.uAberration.value=B?y.aberration*.5:y.aberration+Math.min(1,l.hit)*.0035;const H=B?0:Math.min(1,l.damage)*.0035;g.uShake.value.set(H?ve(-H,H):0,H?ve(-H,H):0),M.strength=y.strength+Math.min(1,l.ability)*(B?.25:.7),M.radius=.25,M.threshold=1,_.camera=i,p.render(U)}return{render:O,setSize(U,y,g=h){u=Math.max(1,U),f=Math.max(1,y),h=g||1,p&&(p.setPixelRatio(h),p.setSize(u,f),S())},setQuality(U){U in Hr&&(s=U,S())},setEnabled(U){r=!!U},setReducedMotion(U){a=!!U},setCamera(U){U&&(i=U)},kick(U,y=1){U in l&&(l[U]=Math.min(1.5,Math.max(l[U],y)))},dispose(){w=!0,p&&(p.dispose(),p=_=M=m=d=null)}}}const On=1800,Rl={low:{cap:350,mult:.4},medium:{cap:1e3,mult:.75},high:{cap:On,mult:1}},wd=new N(0,0,1),Gr=n=>1-(1-n)*(1-n)*(1-n),Ad=new Fe,yt=new N,ja=new N,Rd=new xi,Cd=new Le;function ps(n){return Ad.set(n??16777215),Ad}function ci(n,e){const t=[];for(let s=0;s<n;s++)t.push(e(s));let i=0;return{items:t,acquire(){for(let r=0;r<n;r++){const a=(i+r)%n;if(!t[a].active)return i=(a+1)%n,t[a]}const s=t[i];return i=(i+1)%n,s}}}function hx(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.75)"),t.addColorStop(.6,"rgba(255,255,255,0.18)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,0.55)";for(const[s,r]of[[60,5],[5,60]])e.beginPath(),e.ellipse(32,32,s/2,r/2,0,0,Math.PI*2),e.fill();const i=new Uf(n);return i.colorSpace=Tn,i}function ms(n={}){return new Qn({color:16777215,transparent:!0,blending:fi,depthWrite:!1,...n})}const Cl=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function px(n){const e=new xt;e.name="vfx-root";let t="high",i=Rl.high,s=!1,r=0,a=!1;const o=[],l=P=>(o.push(P),P),c=()=>i.mult*(s?.4:1),u=P=>P<=0?0:Math.max(1,Math.round(P*c())),f=()=>s?.35:1,h=l(hx()),p=new Float32Array(On*3),_=new Float32Array(On*3),M=new Float32Array(On*3),m=new Float32Array(On),d=new Float32Array(On*3),w=new Float32Array(On),T=new Float32Array(On),S=new Float32Array(On),D=new Float32Array(On),L=new Float32Array(On);let O=0,U=!1;const y=l(new Xt),g=new An(p,3).setUsage(Yo),B=new An(M,3).setUsage(Yo),z=new An(m,1).setUsage(Yo);y.setAttribute("position",g),y.setAttribute("aColor",B),y.setAttribute("aSize",z),y.setDrawRange(0,i.cap);const H=l(new on({uniforms:{uScale:{value:600}},vertexShader:`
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
        ${Cl}
      }
    `,transparent:!0,blending:fi,depthWrite:!1})),te=new If(y,H);te.frustumCulled=!1,te.renderOrder=5,te.onBeforeRender=(P,E,A)=>{A.isPerspectiveCamera&&(P.getDrawingBufferSize(Cd),H.uniforms.uScale.value=Cd.y/(2*Math.tan(Uo.degToRad(A.fov)/2)))},e.add(te);function J(P,E,A,W,Z,de,K,Y,le,Se,Be,Te=0,Ve=0){const He=O;O=(O+1)%i.cap;const et=He*3;p[et]=P,p[et+1]=E,p[et+2]=A,_[et]=W,_[et+1]=Z,_[et+2]=de,d[et]=K,d[et+1]=Y,d[et+2]=le,w[He]=Se,T[He]=Be,S[He]=0,D[He]=Te,L[He]=Ve,U=!0}function se(P,E,A,W){return yt.set(P+ve(-1,1)*W,E+ve(-1,1)*W,A+ve(-1,1)*W).normalize()}function ue(){T.fill(0),m.fill(0),M.fill(0),z.needsUpdate=!0,B.needsUpdate=!0,U=!1}function ne(P){if(!U)return;let E=!1;const A=On;for(let W=0;W<A;W++){const Z=T[W];if(Z<=0)continue;const de=S[W]+P,K=W*3;if(de>=Z){T[W]=0,m[W]=0,M[K]=M[K+1]=M[K+2]=0;continue}E=!0,S[W]=de;const Y=de/Z,le=1/(1+L[W]*P);_[K]*=le,_[K+1]=_[K+1]*le-D[W]*P,_[K+2]*=le,p[K]+=_[K]*P,p[K+1]+=_[K+1]*P,p[K+2]+=_[K+2]*P;const Se=(1-Y)*(1-Y);M[K]=d[K]*Se,M[K+1]=d[K+1]*Se,M[K+2]=d[K+2]*Se,m[W]=w[W]*(1-Y*.6)}U=E,g.needsUpdate=!0,B.needsUpdate=!0,z.needsUpdate=!0}const F=ci(12,()=>{const P=l(new Mo({map:h,transparent:!0,blending:fi,depthWrite:!1,opacity:0})),E=new bc(P);return E.visible=!1,E.renderOrder=6,e.add(E),{active:!1,sprite:E,material:P,age:0,dur:.1,size:1,grow:1,opacity:1}});function v(P,E,A,W,Z,de,K=1,Y=1.5){const le=F.acquire();le.active=!0,le.age=0,le.dur=Z,le.size=W,le.grow=Y,le.opacity=K,le.material.color.copy(de).multiplyScalar(1.6),le.material.rotation=ve(0,Math.PI*2),le.sprite.position.set(P,E,A),le.sprite.scale.setScalar(W),le.sprite.visible=!0}function k(P){for(const E of F.items){if(!E.active)continue;E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.sprite.visible=!1;continue}E.material.opacity=E.opacity*(1-A)*(1-A*.5),E.sprite.scale.setScalar(E.size*(1+(E.grow-1)*Gr(A)))}}const V=l(new Xt);V.setAttribute("position",new ht([-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,0,-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5],3)),V.setAttribute("color",new ht([0,0,1,1,0,0,1,1].flatMap(P=>[P,P,P]),3)),V.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);const oe=ci(40,()=>{const P=l(ms({vertexColors:!0,side:fn})),E=new ke(V,P);return E.visible=!1,E.frustumCulled=!1,E.renderOrder=4,e.add(E),{active:!1,mesh:E,material:P,age:0,dur:.12,width:.03,sx:0,sy:0,sz:0,dx:0,dy:0,dz:0,length:1}});function ie(P,E,A,W,Z,de,K,Y,le,Se=1.6){const Be=W-P,Te=Z-E,Ve=de-A,He=Math.hypot(Be,Te,Ve);if(He<1e-4)return;const et=oe.acquire();et.active=!0,et.age=0,et.dur=Math.max(.02,Y),et.width=le,et.sx=P,et.sy=E,et.sz=A,et.dx=Be,et.dy=Te,et.dz=Ve,et.length=He,et.material.color.copy(K).multiplyScalar(Se),et.material.opacity=1,yt.set(Be/He,Te/He,Ve/He),et.mesh.quaternion.setFromUnitVectors(wd,yt),et.mesh.visible=!0,he(et)}function he(P){const E=Cn(P.age/P.dur,0,1),A=Math.min(1,E/.7),W=Math.max(0,(E-.3)/.7),Z=(A+W)*.5;P.mesh.position.set(P.sx+P.dx*Z,P.sy+P.dy*Z,P.sz+P.dz*Z);const de=P.width*(1-E*.5);P.mesh.scale.set(de,de,Math.max(.001,(A-W)*P.length)),P.material.opacity=1-E*E*.6}function X(P){for(const E of oe.items)if(E.active){if(E.age+=P,E.age>=E.dur){E.active=!1,E.mesh.visible=!1;continue}he(E)}}const j=l(new Oo(.82,1,56).rotateX(-Math.PI/2)),fe=ci(24,()=>{const P=l(ms({side:fn,opacity:0})),E=new ke(j,P);return E.visible=!1,E.frustumCulled=!1,E.renderOrder=3,e.add(E),{active:!1,mesh:E,material:P,age:0,dur:.5,radius:1,start:.15,alpha:.9}});function ge(P,E,A,W,Z,de,K=.15,Y=.9){const le=fe.acquire();le.active=!0,le.age=0,le.dur=Math.max(.05,de),le.radius=Z,le.start=K,le.alpha=Y,le.material.color.copy(W).multiplyScalar(1.4),le.mesh.position.set(P,E+.04,A),le.mesh.scale.setScalar(Math.max(.01,Z*K)),le.mesh.visible=!0}function ye(P){for(const E of fe.items){if(!E.active)continue;E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.mesh.visible=!1;continue}E.mesh.scale.setScalar(E.radius*(E.start+(1-E.start)*Gr(A))),E.material.opacity=E.alpha*Math.pow(1-A,1.3)}}const Ae=l(new As(.3,.9,4,10)),We=ci(12,()=>{const P=l(ms({opacity:0})),E=new ke(Ae,P);return E.visible=!1,E.frustumCulled=!1,E.renderOrder=3,e.add(E),{active:!1,mesh:E,material:P,age:0,dur:.4,delay:0,alpha:.5}});function C(P){for(const E of We.items){if(!E.active)continue;if(E.delay>0){if(E.delay-=P,E.delay>0)continue;E.mesh.visible=!0}E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.mesh.visible=!1;continue}E.material.opacity=E.alpha*(1-A)*(1-A);const W=1-A*.35;E.mesh.scale.set(W,1,W)}}const Ke=l(new _i(1,36,20)),Ce=ci(4,()=>{const P=l(new on({uniforms:{uColor:{value:new Fe},uAlpha:{value:0},uTime:{value:0}},vertexShader:`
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
          ${Cl}
        }
      `,transparent:!0,blending:fi,depthWrite:!1,side:fn})),E=new ke(Ke,P);return E.visible=!1,E.frustumCulled=!1,E.renderOrder=2,e.add(E),{active:!1,mesh:E,material:P,age:0,dur:1.6,radius:3}});function Re(P){for(const E of Ce.items){if(!E.active)continue;E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.mesh.visible=!1;continue}const W=Gr(Math.min(1,E.age/.25)),Z=s?0:Math.sin(E.age*9)*.025;E.mesh.scale.setScalar(E.radius*(.2+.8*W)*(1+Z));const de=1-Cn((A-.7)/.3,0,1);E.material.uniforms.uAlpha.value=de*Math.min(1,E.age/.12)*(s?.7:1),E.material.uniforms.uTime.value=r}}const Me=(()=>{const E=Math.PI*140/180,A=[],W=[],Z=[];for(let K=0;K<=28;K++){const Y=K/28,le=(Y-.5)*E,Se=Math.pow(Math.sin(Math.PI*Y),.8),Be=1,Te=1-.34*Se;if(A.push(Math.sin(le)*Be,0,Math.cos(le)*Be),A.push(Math.sin(le)*Te,0,Math.cos(le)*Te),W.push(Y,0,Y,1),K<28){const Ve=K*2;Z.push(Ve,Ve+1,Ve+2,Ve+1,Ve+3,Ve+2)}}const de=new Xt;return de.setAttribute("position",new ht(A,3)),de.setAttribute("uv",new ht(W,2)),de.setIndex(Z),l(de)})(),it=Math.PI*70/180,xe=ci(5,()=>{const P=l(new on({uniforms:{uColor:{value:new Fe},uProgress:{value:0}},vertexShader:`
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
          ${Cl}
        }
      `,transparent:!0,blending:fi,depthWrite:!1,side:fn})),E=new ke(Me,P);return E.visible=!1,E.frustumCulled=!1,E.renderOrder=4,e.add(E),{active:!1,mesh:E,material:P,age:0,dur:.35}});function ze(P){for(const E of xe.items){if(!E.active)continue;E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.mesh.visible=!1;continue}E.material.uniforms.uProgress.value=A}}const lt=l(new Mi(1,1,1,14,1,!0).rotateX(Math.PI/2).translate(0,0,.5)),ct=ci(4,()=>{const P=new xt;P.visible=!1,P.frustumCulled=!1;const E=l(ms({opacity:.6,side:fn})),A=l(ms({opacity:1,side:fn})),W=new ke(lt,E),Z=new ke(lt,A);return W.frustumCulled=Z.frustumCulled=!1,W.renderOrder=4,Z.renderOrder=5,P.add(W,Z),e.add(P),{active:!1,group:P,halo:W,core:Z,haloMat:E,coreMat:A,age:0,dur:.5,range:10,width:.3}});function R(P){for(const E of ct.items){if(!E.active)continue;E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.group.visible=!1;continue}const W=Math.min(1,E.age/.06),Z=s?1:1+.12*Math.sin(E.age*90),de=E.width*W*(1-A*A*A)*Z;E.halo.scale.set(de*1.6,de*1.6,E.range),E.core.scale.set(de*.45,de*.45,E.range),E.haloMat.opacity=.55*(1-A*A),E.coreMat.opacity=1-A*A*A}}const x=l(new Bo(1,.03,6,56)),$=ci(9,()=>{const P=l(ms({opacity:0})),E=new ke(x,P);return E.visible=!1,E.frustumCulled=!1,E.renderOrder=4,e.add(E),{active:!1,mesh:E,material:P,age:0,dur:.7,radius:1.4,speed:8,tilt:0}});function re(P){for(const E of $.items){if(!E.active)continue;E.age+=P;const A=E.age/E.dur;if(A>=1){E.active=!1,E.mesh.visible=!1;continue}const W=E.radius*(.3+.7*Gr(Math.min(1,A*1.6)));E.mesh.scale.setScalar(W),E.mesh.rotation.set(Math.PI/2+E.tilt,E.age*E.speed,0,"YXZ"),E.material.opacity=Math.pow(1-A,1.2)}}const ce=ci(6,()=>({active:!1,age:0,dur:1.4,x:0,y:0,z:0,r:1,g:1,b:1,radius:1.2,acc:0}));function ae(P){for(const E of ce.items)if(E.active){if(E.age+=P,E.age>=E.dur){E.active=!1;continue}for(E.acc+=46*c()*P;E.acc>=1;){E.acc-=1;const A=E.age/E.dur,W=E.age*8+E.acc*3.1,Z=E.radius*(.55+.35*Math.sin(E.age*4))*(1-A*.3);J(E.x+Math.cos(W)*Z,E.y+.05,E.z+Math.sin(W)*Z,-Math.sin(W)*.5,ve(1.6,2.6),Math.cos(W)*.5,E.r*1.4,E.g*1.4,E.b*1.4,ve(.1,.18),ve(.6,.9),0,.4)}}}const Oe=new Fe(15691850),_e=ci(3,()=>{const P=l(new Mo({map:h,transparent:!0,blending:fi,depthWrite:!1,opacity:0})),E=new bc(P);E.visible=!1,E.renderOrder=6;const A=[0,1].map(()=>{const W=l(ms({side:fn,opacity:0})),Z=new ke(j,W);return Z.visible=!1,Z.frustumCulled=!1,Z.renderOrder=3,e.add(Z),{mesh:Z,mat:W}});return e.add(E),{active:!1,sprite:E,spriteMat:P,rings:A,x:0,y:0,z:0,age:0,fade:1,stopping:!1,gen:0,sparkAcc:0}});let Ue=0;function De(P){P.active=!1,P.sprite.visible=!1;for(const E of P.rings)E.mesh.visible=!1}function pe(P){for(const E of _e.items){if(!E.active)continue;if(E.age+=P,E.stopping&&(E.fade-=P/.3,E.fade<=0)){De(E);continue}const A=s?.8:.65+.35*Math.abs(Math.sin(E.age*4.2));E.spriteMat.opacity=.8*A*E.fade,E.sprite.scale.setScalar(.9+A*.3);for(let W=0;W<2;W++){const Z=E.rings[W],de=(E.age/1.3+W*.5)%1,K=.25+1.5*Gr(de);Z.mesh.scale.setScalar(K),Z.mat.opacity=(s?.35:.8)*Math.pow(1-de,1.4)*E.fade}if(!s)for(E.sparkAcc+=P*6*c();E.sparkAcc>=1;){E.sparkAcc-=1;const W=ve(0,Math.PI*2);J(E.x+Math.cos(W)*.15,E.y+.15,E.z+Math.sin(W)*.15,ve(-.3,.3),ve(.8,1.6),ve(-.3,.3),1.8,.6,.3,ve(.05,.1),ve(.6,1),0,.6)}}}function be(){a||e.parent!==n&&n.add(e)}be();function Xe(){for(const P of F.items)P.active=!1,P.sprite.visible=!1;for(const P of oe.items)P.active=!1,P.mesh.visible=!1;for(const P of fe.items)P.active=!1,P.mesh.visible=!1;for(const P of We.items)P.active=!1,P.mesh.visible=!1;for(const P of Ce.items)P.active=!1,P.mesh.visible=!1;for(const P of xe.items)P.active=!1,P.mesh.visible=!1;for(const P of ct.items)P.active=!1,P.group.visible=!1;for(const P of $.items)P.active=!1,P.mesh.visible=!1;for(const P of ce.items)P.active=!1;for(const P of _e.items)De(P);ue()}function Ne(P){return P&&P.lengthSq()>1e-8?yt.copy(P).normalize():yt.set(0,0,1)}return{attach:be,muzzleFlash(P,E,A){const W=ps(A),Z=Ne(E),de=Z.x,K=Z.y,Y=Z.z,le=W.r,Se=W.g,Be=W.b,Te=f(),Ve=P.x+de*.12,He=P.y+K*.12,et=P.z+Y*.12;v(Ve,He,et,ve(.45,.65)*(s?.6:1),.07,W,Te),ie(P.x,P.y,P.z,P.x+de*.8,P.y+K*.8,P.z+Y*.8,W,.06,.13*(s?.6:1),1.8*Te+.3);for(let At=0,kt=u(5);At<kt;At++){se(de,K,Y,.35);const ln=ve(4,10);J(Ve,He,et,yt.x*ln,yt.y*ln,yt.z*ln,le*2+.4,Se*2+.4,Be*2+.3,ve(.03,.06),ve(.1,.22),4,3)}},tracer(P,E,A,W=.12){const Z=ps(A);ie(P.x,P.y,P.z,E.x,E.y,E.z,Z,W,s?.025:.035)},impact(P,E,A,{kind:W="wall"}={}){const Z=ps(A),de=Z.r,K=Z.g,Y=Z.b,le=E?E.x:0,Se=E?E.y:1,Be=E?E.z:0,Te=P.x+le*.03,Ve=P.y+Se*.03,He=P.z+Be*.03;if(W==="flesh"){for(let et=0,At=u(10);et<At;et++){se(le,Se,Be,.9);const kt=ve(2,5.5);J(Te,Ve,He,yt.x*kt,yt.y*kt+1,yt.z*kt,de*1.5+.2,K*1.2,Y*1.2,ve(.06,.13),ve(.3,.6),14,.5)}v(Te,Ve,He,.4,.09,Z,.7*f())}else{for(let et=0,At=u(8);et<At;et++){se(le,Se,Be,.7);const kt=ve(3,8);J(Te,Ve,He,yt.x*kt,yt.y*kt,yt.z*kt,de*1.2+.7,K*1.2+.6,Y*1.2+.5,ve(.035,.07),ve(.2,.42),9,2)}for(let et=0,At=u(4);et<At;et++){se(le,Se,Be,.5);const kt=ve(.4,1.3);J(Te,Ve,He,yt.x*kt,yt.y*kt+.2,yt.z*kt,de*.3+.12,K*.3+.12,Y*.3+.12,ve(.22,.4),ve(.5,.85),-.2,2.5)}v(Te,Ve,He,.35,.07,Z,.8*f())}},ring(P,E,A=1.1,W=.5){ge(P.x,P.y,P.z,ps(E),A,W)},burst(P,E,A=12,W=4){const Z=ps(E),de=Z.r,K=Z.g,Y=Z.b;for(let le=0,Se=u(A);le<Se;le++){yt.set(ve(-1,1),ve(-.3,1),ve(-1,1)).normalize();const Be=W*ve(.4,1);J(P.x,P.y,P.z,yt.x*Be,yt.y*Be,yt.z*Be,de*1.6,K*1.6,Y*1.6,ve(.06,.14),ve(.35,.7),5,1.5)}},abilityEffect(P,E,A,W,{radius:Z,range:de,duration:K}={}){const Y=ps(W),le=Y.r,Se=Y.g,Be=Y.b,Te=E.x,Ve=E.y,He=E.z,et=Ne(A),At=et.x,kt=et.y,ln=et.z;switch(P){case"dash":{const tt=de??5,ot=K??.45,Ft=Math.hypot(At,ln)||1,Ct=s?3:6;for(let gt=0;gt<Ct;gt++){const Vt=gt/Ct,Ut=We.acquire();Ut.active=!0,Ut.age=0,Ut.dur=ot*.8,Ut.delay=Vt*ot*.3,Ut.alpha=.45*(s?.6:1),Ut.material.color.copy(Y).multiplyScalar(1.3),Ut.mesh.position.set(Te+At*tt*Vt,Ve+.9+kt*tt*Vt,He+ln*tt*Vt),Ut.mesh.rotation.set(0,Math.atan2(At,ln),0),Ut.mesh.scale.set(1,1,1),Ut.material.opacity=0,Ut.mesh.visible=!1}for(let gt=0,Vt=s?2:5;gt<Vt;gt++){const Ut=ve(-1,1)*.5,ki=ve(.2,1.6),Xo=ve(-1,1)*.5,xa=Te-ln/Ft*Ut,Ma=He+At/Ft*Ut;ie(xa,Ve+ki+Xo*0,Ma,xa+At*tt,Ve+ki+kt*tt,Ma+ln*tt,Y,ot*.7,ve(.05,.14),1.2)}for(let gt=0,Vt=u(18);gt<Vt;gt++){const Ut=ve(0,1);J(Te+At*tt*Ut,Ve+ve(.1,1.7),He+ln*tt*Ut,ve(-.5,.5),ve(0,.6),ve(-.5,.5),le*1.5,Se*1.5,Be*1.5,ve(.06,.12),ve(.3,.6),0,2)}ge(Te,Ve,He,Y,1,.35),ge(Te+At*tt,Ve+kt*tt,He+ln*tt,Y,.8,.35);break}case"slow":{const tt=Z??3,ot=K??1.6,Ft=Ce.acquire();Ft.active=!0,Ft.age=0,Ft.dur=ot,Ft.radius=tt,Ft.material.uniforms.uColor.value.copy(Y),Ft.material.uniforms.uAlpha.value=0,Ft.mesh.position.set(Te,Ve,He),Ft.mesh.scale.setScalar(.01),Ft.mesh.visible=!0,ge(Te,Ve,He,Y,tt,.7,.1,.9),ge(Te,Ve,He,Y,tt*.65,ot*.9,.9,.5);for(let Ct=0,gt=u(18);Ct<gt;Ct++){const Vt=ve(0,Math.PI*2),Ut=tt*Math.sqrt(ve(.1,1));J(Te+Math.cos(Vt)*Ut,Ve+ve(.1,tt*.8),He+Math.sin(Vt)*Ut,ve(-.2,.2),ve(.1,.5),ve(-.2,.2),le*1.3,Se*1.3,Be*1.3,ve(.07,.14),ve(.8,1.4),0,.5)}break}case"heal":{const tt=ce.acquire();tt.active=!0,tt.age=0,tt.acc=0,tt.dur=K??1.4,tt.x=Te,tt.y=Ve,tt.z=He,tt.r=le,tt.g=Se,tt.b=Be,tt.radius=Z??.9,ge(Te,Ve,He,Y,(Z??.9)*1.8,.7),ge(Te,Ve,He,Y,(Z??.9)*1.1,.9,.3,.7),v(Te,Ve+.6,He,1.2,.3,Y,.5*f());break}case"slash":{const tt=Z??2.2,ot=xe.acquire();ot.active=!0,ot.age=0,ot.dur=K??.35,ot.material.uniforms.uColor.value.copy(Y),ot.material.uniforms.uProgress.value=0,Rd.set(0,Math.atan2(At,ln),ve(-.5,.5),"YXZ"),ot.mesh.quaternion.setFromEuler(Rd),ot.mesh.position.set(Te,Ve+1.1,He),ot.mesh.scale.setScalar(tt),ot.mesh.visible=!0,ot.mesh.updateMatrix();for(let Ft=0,Ct=u(12);Ft<Ct;Ft++){const gt=ve(-it,it);ja.set(Math.sin(gt),0,Math.cos(gt)).applyMatrix4(ot.mesh.matrix),J(ja.x,ja.y,ja.z,At*ve(1,3)+ve(-1,1),ve(-.5,1),ln*ve(1,3)+ve(-1,1),le*1.6+.4,Se*1.6+.4,Be*1.6+.4,ve(.05,.1),ve(.2,.45),2,2)}break}case"spin":{const tt=Z??1.4,ot=K??.7,Ft=[.3,.9,1.5];for(let Ct=0;Ct<3;Ct++){const gt=$.acquire();gt.active=!0,gt.age=0,gt.dur=ot,gt.radius=tt*(1-Ct*.12),gt.speed=(Ct%2===0?1:-1)*(9+Ct*2),gt.tilt=(Ct-1)*.25,gt.material.color.copy(Y).multiplyScalar(1.5),gt.mesh.position.set(Te,Ve+Ft[Ct],He),gt.mesh.visible=!0}ge(Te,Ve,He,Y,tt*1.3,ot*.8);for(let Ct=0,gt=u(14);Ct<gt;Ct++){const Vt=ve(0,Math.PI*2);J(Te+Math.cos(Vt)*tt*.6,Ve+ve(.2,1.6),He+Math.sin(Vt)*tt*.6,Math.cos(Vt+1.57)*3,ve(-.3,.6),Math.sin(Vt+1.57)*3,le*1.6,Se*1.6,Be*1.6,ve(.05,.1),ve(.3,.55),0,2)}break}case"beam":{const tt=de??12,ot=ct.acquire();ot.active=!0,ot.age=0,ot.dur=K??.5,ot.range=tt,ot.width=Cn(Z??.3,.08,1.2),ot.haloMat.color.copy(Y).multiplyScalar(1.4),ot.coreMat.color.setRGB(1.6,1.6,1.6),ot.group.position.set(Te,Ve,He),ot.group.quaternion.setFromUnitVectors(wd,et),ot.halo.scale.set(.001,.001,tt),ot.core.scale.set(.001,.001,tt),ot.group.visible=!0,v(Te,Ve,He,1.3,.2,Y,.8*f());const Ft=Te+At*tt,Ct=Ve+kt*tt,gt=He+ln*tt;v(Ft,Ct,gt,1.6,.3,Y,.8*f());for(let Vt=0,Ut=u(14);Vt<Ut;Vt++){yt.set(ve(-1,1),ve(-1,1),ve(-1,1)).normalize();const ki=ve(2,6);J(Ft,Ct,gt,yt.x*ki,yt.y*ki,yt.z*ki,le*1.6+.3,Se*1.6+.3,Be*1.6+.3,ve(.06,.12),ve(.3,.6),4,2)}break}default:ge(Te,Ve,He,Y,Z??1.2,.5);break}},death(P,E){const A=ps(E),W=A.r,Z=A.g,de=A.b,K=P.x,Y=P.y,le=P.z;for(let Se=0,Be=u(30);Se<Be;Se++){yt.set(ve(-1,1),ve(-.2,1.2),ve(-1,1)).normalize();const Te=ve(2,7);J(K,Y+.9,le,yt.x*Te,yt.y*Te,yt.z*Te,W*1.7+.2,Z*1.7+.2,de*1.7+.2,ve(.07,.17),ve(.5,1),7,1.2)}for(let Se=0,Be=u(8);Se<Be;Se++)J(K+ve(-.3,.3),Y+.3,le+ve(-.3,.3),ve(-.3,.3),ve(1.5,3.5),ve(-.3,.3),1.2,1.2,1.2,ve(.1,.18),ve(.7,1.1),1,.8);v(K,Y+.9,le,2.2,.28,A,.85*f(),1.8),ge(K,Y,le,A,1.8,.55),ge(K,Y,le,A,1.1,.4,.3,.7)},spikeGlow(P){const E=_e.acquire();E.active&&De(E),E.active=!0,E.stopping=!1,E.fade=1,E.age=0,E.sparkAcc=0,E.gen=++Ue,E.x=P.x,E.y=P.y,E.z=P.z,E.spriteMat.color.copy(Oe).multiplyScalar(1.5),E.sprite.position.set(E.x,E.y+.25,E.z),E.sprite.visible=!0;for(const W of E.rings)W.mat.color.copy(Oe).multiplyScalar(1.5),W.mesh.position.set(E.x,E.y+.05,E.z),W.mesh.visible=!0;const A=E.gen;return{stop(){E.active&&E.gen===A&&(E.stopping=!0)}}},update(P){if(a)return;const E=Cn(P,0,.1);r+=E,ne(E),k(E),X(E),ye(E),C(E),Re(E),ze(E),R(E),re(E),ae(E),pe(E)},clear:Xe,setQuality(P){if(P in Rl){t=P,i=Rl[P],y.setDrawRange(0,i.cap);for(let E=i.cap;E<On;E++)T[E]=0,m[E]=0;O>=i.cap&&(O=0),z.needsUpdate=!0}},setReducedMotion(P){s=!!P},get quality(){return t},dispose(){if(!a){Xe(),a=!0,e.parent&&e.parent.remove(e);for(const P of o)P.dispose();o.length=0}}}}const ca=[{id:"walls",name:"Muralha Maria",place:"MURALHAS · ATTACK ON TITAN",style:"walls",mood:"FIM DE TARDE · PEDRA E MURALHAS",sky:8884875,fog:4938324,fogNear:25,fogFar:66,ground:5264974,path:7829349,wall:7631975,roof:7754053,accent:14385239,plant:10332555,sun:{color:16768957,intensity:3.15,position:[-14,25,-8]},hemi:{sky:15001305,intensity:2.15},particles:{color:14207400,count:90,size:.06,mode:"drift",speed:.25},lights:[]},{id:"leaf",name:"Vila da Folha",place:"KONOHA · NARUTO",style:"leaf",mood:"MANHÃ · TELHADOS E LANTERNAS",sky:8559505,fog:4347210,fogNear:22,fogFar:62,ground:4740420,path:8418392,wall:8485736,roof:9584438,accent:13916739,plant:13150817,sun:{color:16773327,intensity:3,position:[-10,26,10]},hemi:{sky:15397084,intensity:2.25},particles:{color:15972292,count:120,size:.09,mode:"fall",speed:.5},lights:[{x:-18,y:4.6,z:-10,color:15178579,intensity:12,distance:11},{x:18,y:4.6,z:10,color:15178579,intensity:12,distance:11}]},{id:"karakura",name:"Hueco Mundo",place:"PLANO ESPIRITUAL · BLEACH",style:"desert",mood:"NOITE ETERNA · OSSOS E CRISTAIS",sky:1911347,fog:1780275,fogNear:14,fogFar:52,ground:7107705,path:9081494,wall:12107188,roof:4478044,accent:6801083,plant:13868131,sun:{color:11127295,intensity:2,position:[16,22,-12]},hemi:{sky:9417416,intensity:1.5},particles:{color:8382684,count:110,size:.07,mode:"rise",speed:.35},lights:[{x:-19,y:3,z:0,color:6801083,intensity:14,distance:12},{x:19,y:3,z:0,color:6801083,intensity:14,distance:12}]},{id:"demonfall",name:"Namekusei",place:"PLANÍCIE ALIENÍGENA · DRAGON BALL",style:"alien",mood:"CÉU ESVERDEADO · ROCHAS E LAGOS",sky:9420698,fog:5077597,fogNear:24,fogFar:64,ground:5012045,path:9021547,wall:8034926,roof:4160136,accent:5224406,plant:8693108,sun:{color:15990736,intensity:3.1,position:[12,28,-6]},hemi:{sky:14217430,intensity:2.3},particles:{color:13172656,count:80,size:.08,mode:"rise",speed:.2},lights:[]},{id:"jujutsu",name:"Shibuya",place:"TÓQUIO · JUJUTSU KAISEN",style:"city",mood:"NOITE CHUVOSA · NEON E CONCRETO",sky:1448998,fog:1712688,fogNear:12,fogFar:54,ground:3160127,path:4015436,wall:5858411,roof:3423821,accent:9010378,plant:7911080,sun:{color:10466559,intensity:1.6,position:[-12,24,8]},hemi:{sky:7308456,intensity:1.4},particles:{color:11453672,count:260,size:.05,mode:"rain",speed:14},lights:[{x:-10,y:5,z:-15,color:16732072,intensity:14,distance:13},{x:10,y:5,z:15,color:5228799,intensity:14,distance:13}]}],ma=new Pf(new Uint8Array([46,51,49,255,104,111,103,255,171,176,165,255,238,235,222,255]),4,1,kn);ma.magFilter=pn;ma.minFilter=pn;ma.generateMipmaps=!1;ma.needsUpdate=!0;const Pd=new Map,Ld=new Map;function Fi(n){const e=new Fe(n).getHex();let t=Pd.get(e);return t||(t=new Of({color:e,gradientMap:ma}),t.userData.shared=!0,Pd.set(e,t)),t}function Kr(n){const e=new Fe(n).getHex();let t=Ld.get(e);return t||(t=new Qn({color:e}),t.userData.shared=!0,Ld.set(e,t)),t}const jf=new Qn({color:1053973,side:Mn});jf.userData.shared=!0;function Zf(n,e=1.045){const t=[];n.traverse(i=>{i.isMesh&&!i.userData.isOutline&&!(i.material instanceof Qn)&&t.push(i)});for(const i of t){const s=new ke(i.geometry,jf);s.scale.setScalar(e),s.userData.isOutline=!0,s.raycast=()=>{},s.castShadow=!1,s.receiveShadow=!1,s.renderOrder=1,i.add(s)}return n}const ar=40,Dd=31,or={A:new N(-19,0,0),B:new N(19,0,0)},nt=84,mx=.55;function zt(n,e,t,i,s=0,r=0,a=0,o=!0){const l=new ke(new Wt(n,e,t),Fi(i));return l.position.set(s,r,a),l.castShadow=o,l.receiveShadow=!0,l}function Ts(n,e,t,i,s=0,r=0,a=0,o=8){const l=new ke(new Mi(n,e,t,o),Fi(i));return l.position.set(s,r,a),l.castShadow=!0,l.receiveShadow=!0,l}function ua(n,e,t,i=0,s=0,r=0,a=4){const o=new ke(new wr(n,e,a),Fi(t));return o.position.set(i,s,r),o.castShadow=!0,o}function Ci(n,e,t=0,i=0,s=0){const r=new ke(n,Kr(e));return r.position.set(t,i,s),r}function Id(n,e,t,i,s,r,a=.72){const o=new xt;o.add(zt(e,i,t,s,0,i/2,0));const l=Math.max(.9,i*.22),c=ua(Math.max(e,t)*a,l,r,0,i+l/2-.1,0,4);c.rotation.y=Math.PI/4,c.scale.set(1,1,Math.min(e,t)/Math.max(e,t)),o.add(c),o.add(zt(e*.66,.08,.08,n.accent,0,Math.min(i-.2,2.1),t/2+.04,!1));for(const u of[-.28,.28]){const f=zt(.48,.72,.045,n.plant,u*e*.65,Math.min(i-.45,1.45),t/2+.05,!1);o.add(f)}return o}const Ud={walls:{big:(n,e,t,i)=>Id(n,e,t,i,n.wall,n.roof),mid:(n,e,t,i)=>{const s=new xt;return s.add(zt(e,i,t,new Fe(n.wall).multiplyScalar(.8),0,i/2,0)),s.add(zt(e+.2,.16,t+.2,n.accent,0,i+.08,0,!1)),s},small:(n,e,t,i)=>{const s=new xt;return s.add(zt(e,i,t,n.wall,0,i/2,0)),s.add(zt(e+.06,.1,t+.06,n.accent,0,i*.7,0,!1)),s}},leaf:{big:(n,e,t,i)=>{const s=Id(n,e,t,i,n.wall,n.roof,.85);return s.add(zt(e+.5,.14,t+.5,4862758,0,i-.02,0,!1)),s},mid:(n,e,t,i)=>{const s=new xt,r=a=>s.add(zt(.4,i,t,n.accent,a*e*.42,i/2,0));return r(-1),r(1),s.add(zt(e*1.1,.3,t*1.2,n.accent,0,i*.95,0)),s.add(zt(e*.95,.2,t,n.accent,0,i*.72,0)),s.add(zt(e*.8,i*.55,t*.4,n.wall,0,i*.28,0)),s},small:(n,e,t,i)=>{const s=new xt;return s.add(Ts(Math.min(e,t)/2,Math.min(e,t)/2,i,8018490,0,i/2,0,10)),s.add(Ts(Math.min(e,t)/2+.03,Math.min(e,t)/2+.03,.08,n.accent,0,i*.6,0,10)),s}},desert:{big:(n,e,t,i)=>{const s=new xt;s.add(zt(e,i,t,n.wall,0,i/2,0)),s.add(ua(Math.min(e,t)*.62,i*.55,n.wall,0,i+i*.27,0,6));for(let r=0;r<3;r++)s.add(zt(e+.12,.16,t+.12,n.roof,0,i*(.25+r*.25),0,!1));return s.add(Ci(new Eo(.4),n.accent,0,i+i*.62,0)),s},mid:(n,e,t,i)=>{const s=new xt;s.add(zt(e,i*.6,t,n.wall,0,i*.3,0));const r=Math.max(3,Math.floor(e/.9));for(let a=0;a<r;a++)s.add(ua(.2,i*.9,n.wall,(a/(r-1)-.5)*(e-.4),i*.6+i*.3,0,5));return s},small:(n,e,t,i)=>{const s=new xt;s.add(zt(e,i*.35,t,n.path,0,i*.18,0));const r=Ci(new Eo(Math.min(e,t)*.42),n.accent,0,i*.5,0);return r.scale.y=1.9,s.add(r),s}},alien:{big:(n,e,t,i)=>{const s=new xt,r=Math.min(e,t)/2;s.add(Ts(r,r,1.2,n.wall,0,.6,0,12));const a=new ke(new _i(r,14,9,0,Math.PI*2,0,Math.PI/2),Fi(n.wall));return a.position.y=1.2,a.scale.y=Math.max(1,i/3.2),a.castShadow=!0,s.add(a),s.add(Ci(new Fo(.5,12),n.accent,0,.9,r+.02)),s},mid:(n,e,t,i)=>{const s=new xt,r=new ke(new _i(.5,12,8),Fi(n.path));return r.scale.set(e,i*1.1,t),r.position.y=i*.3,r.castShadow=!0,s.add(r),s},small:(n,e,t,i)=>{const s=new xt,r=new ke(new _i(.5,10,8),Fi(n.plant));return r.scale.set(e,i*1.4,t),r.position.y=i*.5,r.castShadow=!0,s.add(r),s}},city:{big:(n,e,t,i)=>{const s=new xt;s.add(zt(e,i,t,n.wall,0,i/2,0)),s.add(zt(e+.3,.3,t+.3,n.roof,0,i+.15,0,!1));const r=Math.max(2,Math.floor(i/1.6));for(let o=0;o<r;o++)for(const l of[-1,1]){const c=zt(e*.7,.34,.04,(o+(l>0?1:0))%3===0?16771496:7311280,0,1.2+o*1.5,l*(t/2+.03),!1);c.material=Kr(c.material.color),s.add(c)}const a=Ci(new Wt(e*.5,.5,.1),n.accent,0,i+.8,t/2-.2);return s.add(a),s},mid:(n,e,t,i)=>{const s=new xt;return s.add(zt(e,i,t,n.roof,0,i/2,0)),s.add(Ci(new Wt(e*.8,.12,.05),n.accent,0,i*.8,t/2+.03)),s},small:(n,e,t,i)=>{const s=new xt;return s.add(zt(e,i,t,n.wall,0,i/2,0)),s.add(Ci(new Wt(e*.6,.1,.04),n.plant,0,i*.7,t/2+.03)),s}}};function gx(n,e,t,i){if(n==="leaf"){for(let s=0;s<14;s++){const r=s/14*Math.PI*2,a=Math.cos(r)*50+(i()-.5)*4,o=Math.sin(r)*50+(i()-.5)*4,l=new xt;l.add(Ts(.3,.45,5,5061420,0,2.5,0));for(let c=0;c<3;c++)l.add(ua(2.2-c*.4,3,c%2?3757122:4612426,0,5+c*1.3,0,7));l.position.set(a,0,o),t.add(l)}for(const s of[-11,11]){const r=Ts(.075,.12,4.8,5324846,s,2.4,s<0?-7:7,8);t.add(r),t.add(Ci(new Wt(.6,.55,.6),15050075,s,4.6,s<0?-7:7))}}else if(n==="walls")for(const[s,r,a,o]of[[0,-42,84,1],[0,42,84,1],[-42,0,1,84],[42,0,1,84]]){const l=Math.floor(Math.max(a,o)/3);for(let c=0;c<l;c++){const u=-Math.max(a,o)/2+(c+.5)*(Math.max(a,o)/l);t.add(zt(1.3,.9,1.3,e.wall,a>o?u:s,4.85,a>o?r:u))}}else if(n==="desert"){for(let r=0;r<16;r++){const a=r/16*Math.PI*2,o=ua(1.4+i()*1.6,9+i()*9,9278863,Math.cos(a)*(36+i()*6),5,Math.sin(a)*(36+i()*6),5);t.add(o)}const s=Ci(new _i(5,16,12),14674431,-30,38,-40);s.material=Kr(14674431),t.add(s)}else if(n==="alien"){for(let s=0;s<12;s++){const r=s/12*Math.PI*2+i(),a=Ts(1.2+i(),2+i()*1.5,12+i()*10,6983522,Math.cos(r)*(36+i()*5),7,Math.sin(r)*(36+i()*5),9);t.add(a)}for(const[s,r]of[[-6,-17],[7,18]]){const a=new ke(new Fo(3.2,24),Kr(5224406));a.rotation.x=-Math.PI/2,a.position.set(s,-.09,r),t.add(a)}}else if(n==="city"){for(let s=-1;s<=1;s+=2)for(let r=-4;r<=4;r++){const a=new ke(new Is(.7,5),Kr(14146528));a.rotation.x=-Math.PI/2,a.position.set(r*1.3,-.1,s*11),t.add(a)}for(const[s,r,a]of[[-6,-10,16732072],[6,10,5228799]])t.add(Ts(.1,.12,5,2106924,s,2.5,r,6)),t.add(Ci(new Wt(.9,.4,.2),a,s,5,r))}}function _x(n,{seed:e=1,quality:t="medium",reducedMotion:i=!1}={}){const s=cx(e^n.id.length*7919),r=Ud[n.style]?n.style:"walls",a=Ud[r],o=new xt;o.name=`mundo-${n.id}`;const l=[],c=new Int16Array(nt*nt),u=[{x0:-41,x1:-22,z0:-12,z1:12},{x0:22,x1:41,z0:-12,z1:12}],f=(F,v)=>{const k=Math.max(0,Math.floor(F.minX-v+nt/2)),V=Math.min(nt-1,Math.floor(F.maxX+v+nt/2)),oe=Math.max(0,Math.floor(F.minZ-v+nt/2)),ie=Math.min(nt-1,Math.floor(F.maxZ+v+nt/2));return[k,V,oe,ie]},h=(F,v)=>{const[k,V,oe,ie]=f(F,mx);for(let he=oe;he<=ie;he++)for(let X=k;X<=V;X++)c[he*nt+X]+=v},p=[[-Dd,0],[Dd,0],[or.A.x,0],[or.B.x,0],[0,16],[0,-16]],_=()=>{const F=new Uint8Array(nt*nt),v=(p[0][1]+nt/2)*nt+Math.floor(p[0][0]+nt/2),k=[v];for(F[v]=1;k.length;){const V=k.pop(),oe=V%nt,ie=(V-oe)/nt;for(const[he,X]of[[1,0],[-1,0],[0,1],[0,-1]]){const j=oe+he,fe=ie+X;if(j<1||fe<1||j>=nt-1||fe>=nt-1)continue;const ge=fe*nt+j;F[ge]||c[ge]>0||(F[ge]=1,k.push(ge))}}return p.every(([V,oe])=>F[Math.floor(oe+nt/2)*nt+Math.floor(V+nt/2)])},M=new Map,m=(F,v)=>{const k=Cn(Math.floor(F+nt/2),1,nt-2),oe=Cn(Math.floor(v+nt/2),1,nt-2)*nt+k;let ie=M.get(oe);if(ie)return ie;ie=new Int16Array(nt*nt).fill(-1);const he=[oe];ie[oe]=0;for(let X=0;X<he.length;X++){const j=he[X],fe=j%nt,ge=(j-fe)/nt;for(const[ye,Ae]of[[1,0],[-1,0],[0,1],[0,-1]]){const We=fe+ye,C=ge+Ae;if(We<1||C<1||We>=nt-1||C>=nt-1)continue;const Ke=C*nt+We;ie[Ke]!==-1||c[Ke]>0||(ie[Ke]=ie[j]+1,he.push(Ke))}}return M.size>=32&&M.delete(M.keys().next().value),M.set(oe,ie),ie},d=(F,v,k,V)=>{for(const ie of u)if(F+k/2>ie.x0&&F-k/2<ie.x1&&v+V/2>ie.z0&&v-V/2<ie.z1)return!1;for(const ie of Object.values(or)){const he=Cn(ie.x,F-k/2,F+k/2),X=Cn(ie.z,v-V/2,v+V/2);if(Math.hypot(he-ie.x,X-ie.z)<3.4)return!1}for(const ie of l)if(F+k/2+1.4>ie.minX&&F-k/2-1.4<ie.maxX&&v+V/2+1.4>ie.minZ&&v-V/2-1.4<ie.maxZ)return!1;return Math.abs(F)+k/2<ar-.4&&Math.abs(v)+V/2<ar-.4},w=(F,v,k,V,oe,ie)=>{if(!d(F,v,k,V))return!1;const he={minX:F-k/2,maxX:F+k/2,minZ:v-V/2,maxZ:v+V/2,height:oe};if(h(he,1),!_())return h(he,-1),!1;l.push(he);const X=a[ie](n,k,V,oe,s);return X.position.set(F,0,v),o.add(X),!0},T=(F,v,k,V,oe)=>{let ie=0;for(let he=0;he<F*14&&ie<F;he++){const X=V[0]+s()*(V[1]-V[0]),j=V[0]+s()*(V[1]-V[0]),fe=oe[0]+s()*(oe[1]-oe[0]),ge=k.x0+s()*(k.x1-k.x0),ye=k.z0+s()*(k.z1-k.z0);w(ge,ye,X,j,fe,v)&&ie++}return ie},S=new ke(new Is(110,110),Fi(n.ground));S.rotation.x=-Math.PI/2,S.position.y=-.12,S.receiveShadow=!0,o.add(S);const D=new ke(new Is(38,10),Fi(n.path));D.rotation.x=-Math.PI/2,D.position.y=-.105,D.receiveShadow=!0,o.add(D);const L=new Fe(n.wall).multiplyScalar(.76),O=r==="walls"?6.2:4.4;for(const[F,v,k,V]of[[0,-42,84,1],[0,42,84,1],[-42,0,1,84],[42,0,1,84]])o.add(zt(k,O,V,L,F,O/2,v));const U=14+Math.floor(s()*7);T(Math.ceil(U/2),"big",{x0:-37,x1:37,z0:10,z1:37},[3.4,5.4],[3.4,r==="city"?12:7]),T(Math.floor(U/2),"big",{x0:-37,x1:37,z0:-37,z1:-10},[3.4,5.4],[3.4,r==="city"?12:7]),T(8+Math.floor(s()*4),"mid",{x0:-14,x1:14,z0:-22,z1:22},[1.6,5.8],[1.8,3.6]);for(const F of Object.values(or))T(5+Math.floor(s()*4),"small",{x0:F.x-11,x1:F.x+11,z0:-11,z1:11},[1.5,2.4],[1.2,1.8]);gx(r,n,o,s);for(const F of["A","B"]){const v=or[F],k=new ke(new Oo(2.7,2.84,48),new Qn({color:F==="A"?n.accent:n.plant,transparent:!0,opacity:.75,side:fn}));if(k.rotation.x=-Math.PI/2,k.position.set(v.x,.025,v.z),o.add(k),typeof document>"u")continue;const V=document.createElement("canvas");V.width=128,V.height=128;const oe=V.getContext("2d");oe.fillStyle="rgba(12,15,15,.72)",oe.fillRect(0,0,128,128),oe.strokeStyle=`#${new Fe(F==="A"?n.accent:n.plant).getHexString()}`,oe.lineWidth=5,oe.strokeRect(6,6,116,116),oe.fillStyle="#f0ede3",oe.font="bold 76px sans-serif",oe.textAlign="center",oe.textBaseline="middle",oe.fillText(F,64,68);const ie=new bc(new Mo({map:new Uf(V),transparent:!0,depthTest:!1}));ie.scale.set(2.2,2.2,1),ie.position.set(v.x,3.5,v.z),ie.userData.siteMarker=!0,o.add(ie)}const y=new bo(n.hemi.sky,n.ground,n.hemi.intensity);o.add(y);const g=new oa(n.sun.color,n.sun.intensity);g.position.set(...n.sun.position),g.castShadow=!0,g.shadow.camera.left=-52,g.shadow.camera.right=52,g.shadow.camera.top=52,g.shadow.camera.bottom=-52,g.shadow.bias=-4e-4,o.add(g);const B=n.lights.map(F=>{const v=new zf(F.color,F.intensity,F.distance,1.6);return v.position.set(F.x,F.y,F.z),v.userData.base=F.intensity,v.userData.phase=s()*6,o.add(v),v}),z=n.particles;let H=null,te=null;if(z){const F=z.count,v=new Float32Array(F*(z.mode==="rain"?6:3));te=new Float32Array(F*3);for(let V=0;V<F;V++)te[V*3]=(s()-.5)*60,te[V*3+1]=s()*12,te[V*3+2]=(s()-.5)*60;const k=new Xt;k.setAttribute("position",new An(v,3)),z.mode==="rain"?H=new $p(k,new Lf({color:z.color,transparent:!0,opacity:.35,depthWrite:!1})):H=new If(k,new Df({color:z.color,size:z.size*2.2,transparent:!0,opacity:.75,depthWrite:!1,sizeAttenuation:!0,blending:fi})),H.frustumCulled=!1,o.add(H)}let J=0,se=i;function ue(){if(!H)return;const F=H.geometry.attributes.position.array,v=z.mode==="rain";for(let k=0;k<z.count;k++){const V=te[k*3],oe=te[k*3+1],ie=te[k*3+2];v?F.set([V,oe,ie,V-.05,oe+.6,ie],k*6):(F[k*3]=V+Math.sin(J*.4+k)*.4,F[k*3+1]=oe,F[k*3+2]=ie)}H.geometry.attributes.position.needsUpdate=!0}ue();const ne={map:n,seed:e,group:o,sun:g,colliders:l,sites:or,get reducedMotion(){return se},setReducedMotion(F){se=!!F},setQuality(F){const v={high:[!0,1536],medium:[!0,1024],low:[!1,512]}[F]??[!0,1024];g.castShadow=v[0],g.shadow.mapSize.set(v[1],v[1]),g.shadow.map&&(g.shadow.map.dispose(),g.shadow.map=null)},update(F){J+=F;for(const k of B)k.intensity=k.userData.base*(se?1:.9+Math.sin(J*3+k.userData.phase)*.1);if(!H||se)return;const v=z.mode==="rain";for(let k=0;k<z.count;k++){let V=te[k*3+1];z.mode==="fall"||v?V-=z.speed*F:V+=z.speed*F,V<0&&(V+=12),V>12&&(V-=12),te[k*3+1]=V}ue()},resolveMove(F,v=.48){F.x=Cn(F.x,-ar,ar),F.z=Cn(F.z,-ar,ar);for(let k=0;k<2;k++)for(const V of l){const oe=V.minX-v,ie=V.maxX+v,he=V.minZ-v,X=V.maxZ+v;if(F.x>oe&&F.x<ie&&F.z>he&&F.z<X){const j=Math.min(F.x-oe,ie-F.x),fe=Math.min(F.z-he,X-F.z);j<fe?F.x+=F.x>(V.minX+V.maxX)/2?j:-j:F.z+=F.z>(V.minZ+V.maxZ)/2?fe:-fe}}return F},stepToward(F,v,k,V){const oe=m(v,k),ie=Cn(Math.floor(F.x+nt/2),1,nt-2),he=Cn(Math.floor(F.z+nt/2),1,nt-2),X=oe[he*nt+ie];if(X===0)return!1;let j=X>=0?X:1/0,fe=-1,ge=-1;for(const[ye,Ae]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const We=ie+ye,C=he+Ae;if(We<1||C<1||We>=nt-1||C>=nt-1)continue;const Ke=oe[C*nt+We];Ke<0||Ke>=j||ye!==0&&Ae!==0&&(c[he*nt+We]>0||c[C*nt+ie]>0)||(j=Ke,fe=We,ge=C)}return fe<0?!1:(V.x=fe-nt/2+.5,V.z=ge-nt/2+.5,!0)},rayDistance(F,v,k){let V=1/0;if(v.y<-1e-5){const oe=(-.12-F.y)/v.y;oe>0&&(V=oe)}for(const oe of l){let ie=0,he=V;const X=[[F.x,v.x,oe.minX,oe.maxX],[F.y,v.y,0,oe.height],[F.z,v.z,oe.minZ,oe.maxZ]];let j=!0;for(const[fe,ge,ye,Ae]of X)if(Math.abs(ge)<1e-8){if(fe<ye||fe>Ae){j=!1;break}}else{let We=(ye-fe)/ge,C=(Ae-fe)/ge;if(We>C&&([We,C]=[C,We]),ie=Math.max(ie,We),he=Math.min(he,C),ie>he){j=!1;break}}j&&ie<V&&(V=ie)}return V<=k?V:1/0},segmentBlocked(F,v){const k=v.x-F.x,V=v.y-F.y,oe=v.z-F.z,ie=Math.hypot(k,V,oe);if(ie<.001)return!1;const he=new N(k/ie,V/ie,oe/ie);return ne.rayDistance(F,he,ie-.45)!==1/0},dispose(){o.parent?.remove(o),o.traverse(F=>{(F.isMesh||F.isPoints||F.isLineSegments)&&(F.geometry?.dispose(),F.material&&!F.material.userData?.shared&&F.material.dispose?.()),F.isSprite&&(F.material.map?.dispose(),F.material.dispose()),F.isLight&&F.shadow?.map&&F.shadow.map.dispose()})}};return ne.setQuality(t),ne}const Nd=[14728096,13212280,10316618,15782584,8015671,14199178],Fd=["spiky","topknot","sweep","ponytail","bandana","hood"],Od=["scarf","cape","pauldrons","visor","backpack","belt"],Yi={ally:7588790,enemy:15562841},Bd=new Map;function ga(n,e){let t=Bd.get(n);return t||(t=e(),Bd.set(n,t)),t}const lr=(n,e)=>ga(`cap:${n}:${e}`,()=>new As(n,e,3,8)),_n=(n,e,t)=>ga(`box:${n}:${e}:${t}`,()=>new Wt(n,e,t)),ii=n=>ga(`sph:${n}`,()=>new _i(n,12,9)),Jf=(n,e,t=6)=>ga(`cone:${n}:${e}:${t}`,()=>new wr(n,e,t)),jr=(n,e,t)=>ga(`cyl:${n}:${e}:${t}`,()=>new Mi(n,e,t,10));function at(n,e,t,i,s={}){const r=new ke(n,Fi(e));return i&&r.position.set(...i),r.castShadow=s.castShadow??!0,s.rotation&&r.rotation.set(...s.rotation),s.scale&&r.scale.set(...s.scale),t?.add(r),r}function ui(n,e,t,i){const s=new $t;return s.position.set(e,t,i),n.add(s),s}function vx(n){const e=new xt,t=2304812,i=9280152;if(n==="knife")at(jr(.03,.035,.16),t,e,[0,0,0],{rotation:[Math.PI/2,0,0]}),at(_n(.14,.03,.04),i,e,[0,0,.09]),at(Jf(.05,.38,4),12636364,e,[0,0,.3],{rotation:[Math.PI/2,0,0]});else if(n==="compact")at(_n(.08,.1,.34),t,e,[0,.02,.12]),at(_n(.07,.16,.08),t,e,[0,-.08,.03],{rotation:[-.2,0,0]});else{const s=n==="sniper"?.95:.7;at(_n(.1,.12,s),t,e,[0,.02,s/2-.1]),at(jr(.025,.025,.3),i,e,[0,.03,s-.05],{rotation:[Math.PI/2,0,0]}),at(_n(.08,.2,.1),t,e,[0,-.13,.05],{rotation:[-.25,0,0]}),at(_n(.09,.1,.2),t,e,[0,-.02,-.18]),n==="sniper"&&at(jr(.04,.04,.24),5076339,e,[0,.12,.25],{rotation:[Math.PI/2,0,0]})}return Zf(e,1.08),e}function xx(n,{ally:e=!0}={}){const t=ux(n.id??n.name??"agente"),i=Fd[t%Fd.length],s=Od[(t>>>3)%Od.length],r=Nd[(t>>>6)%Nd.length],a=.96+(t>>>9)%9*.0125,o=.34+(t>>>12)%5*.012,l=new Fe(n.color).lerp(new Fe(2502703),.55),c=new Fe(n.color),u=2041897,f=new xt;f.userData.agent=n;const h=new xt;h.scale.setScalar(a),f.add(h);const p=ui(h,0,1,0);at(_n(.42,.2,.26),u,p,[0,0,0]);const _=ui(p,0,.08,0);at(lr(.22,.28),l,_,[0,.27,0],{scale:[1.12,1,.78]}),at(_n(.46,.34,.1),c,_,[0,.38,.16]);const M=at(ii(.055),e?Yi.ally:Yi.enemy,_,[0,.38,.23],{castShadow:!1});M.material=new Qn({color:e?Yi.ally:Yi.enemy});const m=ui(_,0,.58,0);at(jr(.07,.08,.1),r,m,[0,.03,0]);const d=ui(m,0,.2,0),w=at(ii(.21),r,d,[0,0,0],{scale:[.9,1.1,.94]});w.name="head";for(const F of[-.075,.075])at(_n(.04,.03,.02),1777184,d,[F,.01,.19],{castShadow:!1});const T=new Fe(n.color).lerp(new Fe(2103832),t%3*.25);if(i==="spiky"){at(ii(.225),T,d,[0,.07,-.02],{scale:[1,.62,1.02]});for(const[F,v]of[[-.13,-.5],[0,0],[.13,.5]])at(Jf(.1,.3,6),T,d,[F,.23,-.02],{rotation:[0,0,v]})}else i==="topknot"?(at(ii(.225),T,d,[0,.07,-.02],{scale:[1,.6,1.02]}),at(ii(.095),T,d,[0,.27,-.04])):i==="sweep"?(at(ii(.23),T,d,[0,.06,-.03],{scale:[1.02,.7,1.05]}),at(_n(.3,.14,.08),T,d,[.05,.12,.17],{rotation:[.3,0,-.2]})):i==="ponytail"?(at(ii(.225),T,d,[0,.07,-.02],{scale:[1,.62,1.02]}),at(lr(.06,.3),T,d,[0,-.02,-.26],{rotation:[.5,0,0]})):i==="bandana"?at(_n(.42,.08,.4),s==="visor"?2832957:c,d,[0,.1,-.01]):at(ii(.25),l,d,[0,.05,-.03],{scale:[1,.95,1.05]});s==="visor"&&(at(_n(.34,.08,.08),5231298,d,[0,.03,.18],{castShadow:!1}).material=new Qn({color:5231298})),s==="scarf"&&at(jr(.17,.2,.14),10895159,m,[0,0,0]),s==="cape"&&at(_n(.5,.6,.05),c,_,[0,.3,-.2],{rotation:[.12,0,0]}),s==="backpack"&&at(_n(.34,.4,.16),u,_,[0,.3,-.22]),s==="belt"&&at(_n(.46,.09,.3),3813924,p,[0,.04,0]);const S=F=>{const v=ui(_,F*o*1.45,.5,0);s==="pauldrons"?at(ii(.15),c,v,[0,.04,0],{scale:[1.15,.8,1]}):at(ii(.11),c,v,[0,0,0]),at(lr(.075,.26),l,v,[0,-.2,0]);const k=ui(v,0,-.38,0);at(lr(.065,.24),l,k,[0,-.17,0]);const V=ui(k,0,-.36,0);return at(ii(.07),r,V,[0,0,0]),{shoulder:v,elbow:k,hand:V}},D=S(-1),L=S(1),O=F=>{const v=ui(p,F*.14,-.04,0);at(lr(.1,.3),u,v,[0,-.24,0]);const k=ui(v,0,-.47,0);at(lr(.085,.28),l,k,[0,-.22,0]);const V=ui(k,0,-.45,0);return at(_n(.14,.09,.3),u,V,[0,-.01,.07]),{thigh:v,knee:k,ankle:V}},U=O(-1),y=O(1);Zf(h);let g=null,B=null;const z={phase:Math.random()*6,recoil:0,abilityT:0,hitT:0,deathT:-1,deathDone:!1,bob:0},H={leanX:0,armLx:0,armRx:0,armLy:0,armRy:0,elbowL:0,elbowR:0};function te(F){B&&(L.hand.remove(B),B=null),g=F??null,g&&(B=vx(g),L.hand.add(B))}function J(F,v={}){const{speed:k=0,aiming:V=!1,alive:oe=!0,slowed:ie=!1,dashing:he=!1}=v;if(z.deathT>=0){z.deathT=Math.min(1,z.deathT+F/.7);const ze=1-Math.pow(1-z.deathT,3);h.rotation.x=-ze*(Math.PI/2-.08),h.position.y=(1-ze)*0+ze*.16,D.shoulder.rotation.x=Fn(D.shoulder.rotation.x,-.5,8,F),L.shoulder.rotation.x=Fn(L.shoulder.rotation.x,-.3,8,F),z.deathT>=1&&(z.deathDone=!0);return}if(!oe)return;const X=Cn(k,0,1),j=(3.2+X*7.5)*(ie?.6:1)*(he?1.4:1);z.phase+=F*j*(X>.02?1:0),z.recoil=Math.max(0,z.recoil-F*6),z.abilityT=Math.max(0,z.abilityT-F),z.hitT=Math.max(0,z.hitT-F*4),z.bob+=F;const fe=Math.sin(z.phase)*X,ge=.85;U.thigh.rotation.x=Fn(U.thigh.rotation.x,fe*ge,18,F),y.thigh.rotation.x=Fn(y.thigh.rotation.x,-fe*ge,18,F),U.knee.rotation.x=Fn(U.knee.rotation.x,Math.max(0,Math.sin(z.phase-1.3))*1.15*X,18,F),y.knee.rotation.x=Fn(y.knee.rotation.x,Math.max(0,Math.sin(z.phase+Math.PI-1.3))*1.15*X,18,F);const ye=Math.sin(z.bob*2.2)*.012,Ae=g==="rifle"||g==="sniper";let We=X*.14+(he?.25:0)-z.recoil*.05-z.hitT*.22,C=V||z.recoil>.05||z.abilityT>0?1:0;g==="knife"&&(C=0);let Ke,Ce,Re,Me,it,xe;z.abilityT>0?(Ke=-2.5,Ce=-2.5,Re=.25,Me=-.25,it=-.2,xe=-.2):g&&g!=="knife"?C?(Ce=-1.4+z.recoil*.25,Me=Ae?-.18:0,xe=Ae?-.2:-.1,Ke=Ae?-1.3:-1.4,Re=Ae?.55:0,it=Ae?-.5:-.1):(Ce=-.55-fe*.15,Me=-.1,xe=-.9,Ke=Ae?-.7:fe*.8,Re=Ae?.5:0,it=Ae?-1:-.25):g==="knife"?(Ce=-.9+(z.recoil>0?-.8:0),Me=0,xe=-.8,Ke=fe*.9,Re=0,it=-.3):(Ke=fe*.9,Ce=-fe*.9,Re=0,Me=0,it=-.25,xe=-.25),H.leanX=Fn(H.leanX,We,12,F),H.armLx=Fn(H.armLx,Ke,14,F),H.armRx=Fn(H.armRx,Ce,14,F),H.armLy=Fn(H.armLy,Re,14,F),H.armRy=Fn(H.armRy,Me,14,F),H.elbowL=Fn(H.elbowL,it,14,F),H.elbowR=Fn(H.elbowR,xe,14,F),_.rotation.x=H.leanX,D.shoulder.rotation.set(H.armLx,H.armLy,0),L.shoulder.rotation.set(H.armRx,H.armRy,0),D.elbow.rotation.x=H.elbowL,L.elbow.rotation.x=H.elbowR,d.rotation.x=-H.leanX*.6,h.position.y=Math.abs(Math.sin(z.phase))*.045*X+ye,h.rotation.x=0,_.rotation.y=Math.sin(z.phase)*.12*X}function se(F){F==="fire"?z.recoil=1:F==="ability"?z.abilityT=.55:F==="hit"?z.hitT=1:F==="death"?(z.deathT=0,z.deathDone=!1):F==="spawn"&&(z.deathT=-1,z.deathDone=!1,z.recoil=0,z.abilityT=0,z.hitT=0,h.rotation.x=0,h.position.y=0)}function ue(F){M.material.color.setHex(F?Yi.ally:Yi.enemy)}function ne(){f.traverse(F=>{F.isMesh&&F.material?.isMeshBasicMaterial&&F.material.color&&!F.userData.isOutline&&F.material.dispose()}),f.parent?.remove(f)}return te("compact"),{group:f,update:J,play:se,setWeapon:te,setAllyColor:ue,dispose:ne,get isDeathFinished(){return z.deathDone}}}const Rc="anime-strike-settings",Mx={graphics:"medium",sensitivity:1,master:.8,sfx:1,music:.35,muted:!1,reduceMotion:!1,highContrast:!1,colorblind:"none",uiScale:1,crosshairColor:"#f7f6e8",crosshairSize:1,showHints:!0},qt={...Mx},Cc=new Set,zd={none:{ally:7588790,enemy:15562841,cssAlly:"#70b8a4",cssEnemy:"#ef704a"},deuteranopia:{ally:4891647,enemy:16756736,cssAlly:"#4aa3ff",cssEnemy:"#ffb000"},tritanopia:{ally:3065014,enemy:16735631,cssAlly:"#2ec4b6",cssEnemy:"#ff5d8f"}};function yx(){try{const n=JSON.parse(localStorage.getItem(Rc)??"null");if(n&&typeof n=="object")Object.assign(qt,Qf(n));else{const e=localStorage.getItem("anime-strike-graphics"),t=Number(localStorage.getItem("anime-strike-sensitivity"));["low","medium","high"].includes(e)&&(qt.graphics=e),t>=.25&&t<=1.5&&(qt.sensitivity=t)}}catch{}return typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&!localStorage.getItem(Rc)&&(qt.reduceMotion=!0),qt}function Qf(n){const e={},t=(i,s,r)=>{Number.isFinite(n[i])&&(e[i]=Math.min(r,Math.max(s,n[i])))};["low","medium","high"].includes(n.graphics)&&(e.graphics=n.graphics),t("sensitivity",.25,1.5),t("master",0,1),t("sfx",0,1),t("music",0,1),t("uiScale",.85,1.3),t("crosshairSize",.6,2);for(const i of["muted","reduceMotion","highContrast","showHints"])typeof n[i]=="boolean"&&(e[i]=n[i]);return["none","deuteranopia","tritanopia"].includes(n.colorblind)&&(e.colorblind=n.colorblind),typeof n.crosshairColor=="string"&&/^#[0-9a-f]{6}$/i.test(n.crosshairColor)&&(e.crosshairColor=n.crosshairColor),e}function Sx(){try{localStorage.setItem(Rc,JSON.stringify(qt))}catch{}}function Ex(n,e){Object.assign(qt,Qf({...qt,[n]:e})),eh(),Sx()}function bx(n){return Cc.add(n),()=>Cc.delete(n)}function eh(){const n=document.documentElement;n.classList.toggle("reduce-motion",qt.reduceMotion),n.classList.toggle("high-contrast",qt.highContrast),n.dataset.colorblind=qt.colorblind,n.style.setProperty("--ui-scale",String(qt.uiScale)),n.style.setProperty("--xh-color",qt.crosshairColor),n.style.setProperty("--xh-size",String(qt.crosshairSize));const e=zd[qt.colorblind]??zd.none;Yi.ally=e.ally,Yi.enemy=e.enemy,n.style.setProperty("--orange",e.cssEnemy),n.style.setProperty("--teal",e.cssAlly);for(const t of Cc)t(qt)}const Tx=[{id:"competitive",name:"Competitivo",tag:"RANQUEADA",description:"Partidas táticas até 7 rounds, bots difíceis e pontos de ranque.",players:"5v5 · bots",duration:"20–30 min",available:!0,requires:"training",lockReason:"Conclua o Treino para liberar o ranqueado.",rules:{type:"tactical",winTo:7,swapAfter:6,maxRounds:13,difficulty:"hard",ranked:!0}},{id:"unranked",name:"Não ranqueado",tag:"PADRÃO",description:"Regras táticas completas até 7 rounds, sem alterar seu ranque.",players:"5v5 · bots",duration:"18–25 min",available:!0,rules:{type:"tactical",winTo:7,swapAfter:6,maxRounds:13,difficulty:"normal"}},{id:"quick",name:"Partida rápida",tag:"RECOMENDADO",description:"Rounds curtos contra bots para entrar direto na ação.",players:"5v5 · bots",duration:"10–15 min",available:!0,rules:{type:"tactical",winTo:6,swapAfter:6,maxRounds:12,difficulty:"normal"}},{id:"deathmatch",name:"Mata-mata",tag:"AQUECIMENTO",description:"Confronto por equipes com respawn: 25 abates ou 4 minutos.",players:"5v5 · bots",duration:"4 min",available:!0,rules:{type:"deathmatch",killLimit:25,timeLimit:240,respawn:3,difficulty:"normal"}},{id:"arms-race",name:"Corrida armamentista",tag:"PROGRESSÃO",description:"Troque de arma a cada abate. Termine com a faca antes dos 5 minutos.",players:"5v5 · bots",duration:"5 min",available:!0,rules:{type:"armsrace",timeLimit:300,respawn:3,difficulty:"normal",enemyKillLimit:30}},{id:"rotation",name:"Modo rotativo",tag:"EVENTO DO DIA",description:"Rodadas curtas com um modificador que muda todo dia.",players:"5v5 · bots",duration:"10 min",available:!0,rules:{type:"tactical",winTo:5,swapAfter:5,maxRounds:9,difficulty:"normal",rotating:!0}},{id:"training",name:"Treino",tag:"CAMPO DE TESTE",description:"Alvos parados, créditos e munição livres. Abata 8 alvos para concluir.",players:"Solo",duration:"Livre",available:!0,rules:{type:"training",targets:8,respawn:1.5}},{id:"custom",name:"Personalizada",tag:"SALA LOCAL",description:"Escolha mapa, equipe, dificuldade e rounds para vencer.",players:"5v5 · bots",duration:"Variável",available:!0,rules:{type:"tactical",winTo:6,swapAfter:6,maxRounds:12,difficulty:"normal",custom:!0}}],wx={easy:{label:"FÁCIL",accuracy:.7,damage:.75,reaction:[.8,1.6],speed:.9},normal:{label:"NORMAL",accuracy:1,damage:1,reaction:[.47,1.02],speed:1},hard:{label:"DIFÍCIL",accuracy:1.25,damage:1.2,reaction:[.3,.7],speed:1.1}},Ax=[{id:"pistols",name:"SÓ PISTOLAS",description:"A loja vende apenas pistolas.",shop:"secondary"},{id:"cooldowns",name:"HABILIDADES ACELERADAS",description:"Recarga das habilidades 60% menor.",abilityCooldown:.4},{id:"agile",name:"MOVIMENTO ÁGIL",description:"Todos se movem 25% mais rápido.",speed:1.25},{id:"heavy",name:"ARMADURA PESADA",description:"Todos começam com 150 de vida.",health:150},{id:"rich",name:"CRÉDITOS FARTOS",description:"Todos começam com ¢9000.",credits:9e3}],Rx=["sidearm-pistol","iron-revolver","switch-pistol","striker-smg","vector-smg","ion-carbine","pulse-rifle","arc-rifle","breach-shotgun","longshot-sniper","field-knife"],ko={items:Tx,difficulties:wx,modifiers:Ax,armsRace:Rx},th=ko.items,Pc=ko.difficulties,kd=ko.modifiers,Sr=ko.armsRace;function Cx(n=new Date){const e=n.getFullYear()*372+n.getMonth()*31+n.getDate();return kd[e%kd.length]}function nh(n,e){return n.requires&&n.requires==="training"?!!e?.trainingDone:!0}function ih(n,e={},t=new Date){const i={...n.rules};return i.custom&&(i.difficulty=e.difficulty??i.difficulty,i.winTo=e.winTo??i.winTo,i.swapAfter=i.winTo,i.maxRounds=i.winTo*2-1),i.modifier=i.rotating?Cx(t):null,i.difficultyProfile=Pc[i.difficulty]??Pc.normal,i}function Px(n,e){return n?18+Math.min(12,Math.max(0,e)*2):-(12+Math.min(8,Math.max(0,-e)))}const Za=["FERRO","BRONZE","PRATA","OURO","PLATINA","DIAMANTE","ASCENDENTE","IMORTAL"];function Lx(n){const e=Math.max(0,n),t=Math.min(Za.length-1,Math.floor(e/100));return t===Za.length-1?Za[t]:`${Za[t]} ${Math.floor(e%100/34)+1}`}const fr=[{id:"naruto",name:"Naruto",anime:"NARUTO",role:"Duelista",ability:"Kage Bunshin",detail:"Avanço veloz e clones que confundem a equipe rival.",mark:"螺",color:15764035,kind:"dash"},{id:"gojo",name:"Gojo Satoru",anime:"JUJUTSU KAISEN",role:"Controlador",ability:"Vazio Ilimitado",detail:"Uma zona de energia desacelera inimigos próximos.",mark:"無",color:8440267,kind:"slow"},{id:"mikasa",name:"Mikasa",anime:"ATTACK ON TITAN",role:"Duelista",ability:"Equipamento 3D",detail:"Um impulso aéreo reposiciona você em um instante.",mark:"進",color:11754569,kind:"dash"},{id:"tanjiro",name:"Tanjiro",anime:"DEMON SLAYER",role:"Sentinela",ability:"Respiração da Água",detail:"Recupera parte da vida e lança um corte de água.",mark:"水",color:5548713,kind:"heal"},{id:"zenitsu",name:"Zenitsu",anime:"DEMON SLAYER",role:"Duelista",ability:"Trovão e Relâmpago",detail:"Uma investida elétrica danifica rivais no caminho.",mark:"雷",color:14990675,kind:"slash"},{id:"kakashi",name:"Kakashi",anime:"NARUTO",role:"Iniciador",ability:"Chidori",detail:"Uma investida perfurante atinge o alvo à frente.",mark:"雷",color:9082275,kind:"slash"},{id:"itachi",name:"Itachi",anime:"NARUTO",role:"Controlador",ability:"Tsukuyomi",detail:"Um pulso de genjutsu paralisa inimigos próximos.",mark:"月",color:10963782,kind:"slow"},{id:"luffy",name:"Luffy",anime:"ONE PIECE",role:"Duelista",ability:"Gomu Gomu no Pistol",detail:"Um soco de longo alcance atinge o primeiro rival.",mark:"麦",color:14700101,kind:"beam"},{id:"ichigo",name:"Ichigo",anime:"BLEACH",role:"Duelista",ability:"Getsuga Tenshō",detail:"Uma lâmina de energia atravessa a linha de tiro.",mark:"月",color:15259044,kind:"beam"},{id:"levi",name:"Levi Ackerman",anime:"ATTACK ON TITAN",role:"Duelista",ability:"Corte Giratório",detail:"Gira em alta velocidade, ferindo inimigos ao redor.",mark:"兵",color:7965558,kind:"spin"},{id:"sasuke",name:"Sasuke Uchiha",anime:"NARUTO",role:"Duelista",ability:"Chidori Nagashi",detail:"Uma descarga elétrica atinge rivais na linha de frente.",mark:"写",color:7242918,kind:"slash"},{id:"nezuko",name:"Nezuko",anime:"DEMON SLAYER",role:"Sentinela",ability:"Explosão de Sangue",detail:"Recupera aliados próximos e espalha uma onda ardente.",mark:"禰",color:13003913,kind:"heal"},{id:"rengoku",name:"Rengoku",anime:"DEMON SLAYER",role:"Iniciador",ability:"Nona Forma: Rengoku",detail:"Um corte de fogo avança pela linha de mira.",mark:"炎",color:15043384,kind:"beam"},{id:"zoro",name:"Roronoa Zoro",anime:"ONE PIECE",role:"Duelista",ability:"Oni Giri",detail:"Um avanço de três lâminas atinge o alvo mais próximo.",mark:"刀",color:6726526,kind:"slash"},{id:"goku",name:"Goku",anime:"DRAGON BALL",role:"Duelista",ability:"Kamehameha",detail:"Uma rajada de energia alcança oponentes distantes.",mark:"亀",color:5541085,kind:"beam"}],ou=th,Nt=qf.items.filter(n=>n.slot!=="melee"),ao=qf.items.find(n=>n.slot==="melee"),I=Object.fromEntries(["world","lobby","lobby-layout","menu-nav","modes-screen","mode-grid","party-invite","queue-status","queue-description","queue-timer","queue-cancel","back-to-modes","agents-screen","agent-gallery-host","agent-selection-block","agent-lore-title","agent-lore-copy","agent-stat-health","agent-stat-mobility","agent-stat-utility","maps-screen","map-gallery","map-regenerate","profile-screen","profile-screen-name","profile-avatar","profile-level","profile-xp-fill","profile-xp-label","profile-kills","profile-wins","profile-matches","profile-rounds","profile-last-match","profile-edit","credits-screen","credits-value","buy-open","buy-modal","buy-close","buy-clock","buy-credits","buy-items","buy-rebuy","buy-done","hud","agent-grid","agent-detail","selected-agent-tag","map-select","map-preview","preview-map-name","deploy-button","agent-preview","arsenal-preview","attack-score","defend-score","round-clock","round-phase","health-value","health-fill","armor-value","ammo-value","ammo-reserve","weapon-category","weapon-slot-label","weapon-hud-name","ability-name","ability-cooldown","team-rail-left","team-rail-right","player-agent","crosshair","center-message","kill-feed","interaction","interaction-text","interaction-percent","interaction-fill","objective-status","bottom-objective","objective-marker","pause-button","pause-modal","resume-button","menu-button","round-modal","round-title","round-description","round-countdown","round-kicker","next-round-button","round-menu-button","toast","touch-controls","move-pad","move-thumb","profile-gate","profile-form","profile-input","profile-name","profile-open","settings-open","settings-modal","graphics-quality","mouse-sensitivity","sensitivity-value","arsenal-modal","arsenal-open","arsenal-options","selected-weapon-name","arsenal-confirm"].map(n=>[n.replace(/-([a-z])/g,(e,t)=>t.toUpperCase()),document.getElementById(n)])),Yn=new To({canvas:I.world,antialias:!0,powerPreference:"high-performance"});Yn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Yn.setSize(window.innerWidth,window.innerHeight);Yn.shadowMap.enabled=!0;Yn.shadowMap.type=tf;Yn.outputColorSpace=Tn;Yn.toneMapping=Do;Yn.toneMappingExposure=1.15;const zn=new vo,$e=new xn(74,window.innerWidth/window.innerHeight,.08,190);$e.rotation.order="YXZ";zn.add($e);const Zt=Qv(),ts=fx(Yn,zn,$e),Qt=px(zn),Dx=()=>{Zt.unlock(),Zt.music(Mt?"match":"menu")};["pointerdown","keydown"].forEach(n=>window.addEventListener(n,Dx,{once:!0}));document.addEventListener("click",n=>{n.target.closest("button, .mode-card, .agent-card, .map-card")&&Zt.sfx("ui-click")});const Vd=new kf,un=new em,vt=[],Wn=new Set,wo=new Le,qn=new Le,Ao={A:new N(-19,0,0),B:new N(19,0,0)};let je=fr[0];const _a=new Pf(new Uint8Array([46,51,49,255,104,111,103,255,171,176,165,255,238,235,222,255]),4,1,kn);_a.magFilter=pn;_a.minFilter=pn;_a.generateMipmaps=!1;_a.needsUpdate=!0;let Jn=ca[0],wt=Nt.find(n=>n.id==="sidearm-pistol")??Nt[0],Rs=wt,Xr=2,sh=2,Cs="",Di="medium",Ps=1,Ro=null,Co=null,cr=null,ur=null,Jt=null,ji=null,Lc="attack",It="attack",Dc=[],pt=null,ns=null,vn=null,lu=!1,Mt=!1,jt=!1,Pl=!1,ai=!1,Ns=!1,qr=!1,Oi=0,Po=0,Ri=0,Ze="lobby",Pn=95,Fs=40,Bn=1,mi={attack:0,defend:0},is=0,ri=0,Os=100,Bs=50,li=25,zi=wt.reserve,Zr=0,wn=0,oo=0,Ll=0,Ic=null,Ja=null,ys=null,da=!1,Dt={kills:0,wins:0,matches:0,rounds:0,lastMatch:""},Kn=null,Uc=1,ut=ru(),Jr=0,Vo=!1,Nc="all",Ls=!1,Bi=ou.find(n=>n.id==="quick"),lo=null,co=null,Hd=0;const Ix=document.querySelector(".setup-panel"),Ux=document.querySelector(".setup-row"),Pr=Uo.clamp,Ln=(n,e)=>n+Math.random()*(e-n),hn=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),rh=n=>n==="attack"?"TR":"CT",ah=n=>n==="attack"?"defend":"attack";let Je=ih(th.find(n=>n.id==="quick")),dn={ally:0,enemy:0},cn={ally:0,enemy:0},zs=0,ss=0,ws=0,Fc={difficulty:"normal",winTo:6};const en=()=>Je.type!=="tactical",fa=()=>Je.modifier?.health??100,Dl=()=>Je.difficultyProfile??Pc.normal,oh=()=>Je.modifier?.speed??1,lh=()=>{mi={[It]:dn.ally,[ah(It)]:dn.enemy}},cu=()=>!en()&&(dn.ally>=Je.winTo||dn.enemy>=Je.winTo),uo=n=>Nt.find(e=>e.id===n);function Nx(){I.agentGrid.innerHTML=fr.map((n,e)=>`<button class="agent-card${e===0?" selected":""}" type="button" role="option" aria-selected="${e===0}" data-id="${n.id}" data-mark="${n.mark}" style="--agent-hue:${new Fe(n.color).getHSL({}).h*360}"><span class="agent-name">${n.name}</span></button>`).join(""),I.mapSelect.innerHTML=ca.map(n=>`<option value="${n.id}">${n.name} — ${n.place.split("·")[0].trim()}</option>`).join(""),document.getElementById("roster-count").textContent=`${fr.length} AGENTES DISPONÍVEIS`,Oc(),fh(),uu(),Ho(),uh(),fo(),hr(),I.agentGrid.addEventListener("click",n=>{const e=n.target.closest(".agent-card");e&&(je=fr.find(t=>t.id===e.dataset.id)??fr[0],I.agentGrid.querySelectorAll(".agent-card").forEach(t=>{const i=t===e;t.classList.toggle("selected",i),t.setAttribute("aria-selected",String(i))}),Oc())}),I.mapSelect.addEventListener("change",()=>{Wd(I.mapSelect.value)}),I.mapGallery.addEventListener("click",n=>{const e=n.target.closest("[data-map-id]");e&&Wd(e.dataset.mapId)}),I.mapRegenerate.addEventListener("click",()=>{Uc=(Uc*1103515245+12345)%2147483647,Go(Jn),Gt("LAYOUT RECONFIGURADO")}),I.modeGrid.addEventListener("click",n=>{const e=n.target.closest("[data-mode-id]");if(!e)return;const t=ou.find(i=>i.id===e.dataset.modeId);if(!t||!nh(t,Dt)){Gt(t?.lockReason??"MODO INDISPONÍVEL");return}Bi=t,Ox(t)}),document.getElementById("custom-difficulty").addEventListener("change",n=>{Fc.difficulty=n.target.value}),document.getElementById("custom-rounds").addEventListener("change",n=>{Fc.winTo=Number(n.target.value)}),I.queueCancel.addEventListener("click",Bc),I.partyInvite.addEventListener("click",()=>Gt("BOT TÁTICO ADICIONADO AO GRUPO LOCAL")),I.backToModes.addEventListener("click",()=>Lo("play")),I.menuNav.addEventListener("click",n=>{const e=n.target.closest("[data-menu-screen], [data-menu-action]");e&&(I.menuNav.querySelectorAll(".menu-nav-button").forEach(t=>{t.classList.toggle("active",t===e),t===e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")}),e.dataset.menuScreen?Lo(e.dataset.menuScreen):e.dataset.menuAction==="arsenal"?I.arsenalOpen.click():e.dataset.menuAction==="settings"?I.settingsOpen.click():e.dataset.menuAction==="exit"&&Gt("OPERAÇÃO LOCAL · FECHE ESTA ABA PARA SAIR"))}),document.querySelectorAll(".side-option").forEach(n=>n.addEventListener("click",()=>{Lc=n.dataset.side,document.querySelectorAll(".side-option").forEach(e=>e.classList.toggle("selected",e===n))})),I.profileForm.addEventListener("submit",Gd),I.profileForm.querySelector("button[type=submit]").addEventListener("click",n=>{n.preventDefault(),Gd(n)}),I.profileInput.addEventListener("input",()=>{const n=ch(I.profileInput.value);n!==I.profileInput.value&&(I.profileInput.value=n)}),I.profileOpen.addEventListener("click",()=>{I.profileInput.value=Cs,I.profileGate.classList.add("is-open"),I.profileInput.focus()}),I.profileEdit.addEventListener("click",()=>I.profileOpen.click()),I.settingsOpen.addEventListener("click",()=>I.settingsModal.classList.remove("hidden")),I.arsenalOpen.addEventListener("click",()=>{Rs=wt,fo(),kc(),I.arsenalModal.classList.remove("hidden")}),I.arsenalOptions.addEventListener("click",n=>{const e=n.target.closest("[data-weapon]");e&&(Rs=Nt.find(t=>t.id===e.dataset.weapon)??Nt[0],fo(),kc())}),I.arsenalConfirm.addEventListener("click",()=>{jn(Rs),I.arsenalModal.classList.add("hidden")}),I.buyOpen.addEventListener("click",()=>Qr(!0)),I.buyClose.addEventListener("click",()=>Qr(!1)),I.buyDone.addEventListener("click",()=>Qr(!1)),I.buyModal.addEventListener("click",n=>{const e=n.target.closest("[data-buy-action]");if(!e)return;const t=Nt.find(i=>i.id===e.dataset.weaponId);if(t){if(e.dataset.buyAction==="sell"){const i=qv(ut,t.id);if(!i.ok)return;ut=i.wallet,wt.id===t.id&&jn(Nt.find(s=>s.id==="sidearm-pistol")),Gt(`VENDA CONFIRMADA · +¢${i.refund}`)}else{const i=la(ut,t);if(!i.ok){const s=i.reason==="insufficient-credits"?"CRÉDITOS INSUFICIENTES":i.reason==="slot-occupied"?"VENDA A ARMA ATUAL PARA TROCAR DE SLOT":"ARMA JÁ ADQUIRIDA";Gt(s);return}ut=i.wallet,jn(t)}yi(),hr()}}),I.buyModal.querySelector(".buy-categories").addEventListener("click",n=>{const e=n.target.closest("[data-buy-category]");e&&(Nc=e.dataset.buyCategory,I.buyModal.querySelectorAll("[data-buy-category]").forEach(t=>t.classList.toggle("selected",t===e)),hr())}),I.buyRebuy.addEventListener("click",()=>{const n=$v(ut,Nt);if(!n.ok){Gt(n.reason==="insufficient-credits"?"SALDO INSUFICIENTE PARA RECOMPRAR":"LOADOUT INDISPONÍVEL");return}ut=n.wallet;const e=ut.inventory.find(i=>i.slot==="primary"),t=Nt.find(i=>i.id===e?.id);t&&jn(t),yi(),hr()}),document.querySelectorAll("[data-close-modal]").forEach(n=>n.addEventListener("click",()=>{document.getElementById(n.dataset.closeModal).classList.add("hidden")})),I.graphicsQuality.value=Di,I.mouseSensitivity.value=String(Math.round(Ps*100)),Xd(),I.graphicsQuality.addEventListener("change",()=>{Di=I.graphicsQuality.value,du(),localStorage.setItem("anime-strike-graphics",Di)}),I.mouseSensitivity.addEventListener("input",()=>{Ps=Number(I.mouseSensitivity.value)/100,Xd(),localStorage.setItem("anime-strike-sensitivity",String(Ps))}),I.deployButton.addEventListener("click",ph),window.addEventListener("resize",tM)}function Oc(){I.selectedAgentTag.textContent=`${je.name.toUpperCase()} · ${je.role.toUpperCase()}`,I.agentDetail.querySelector("strong").textContent=je.ability,I.agentDetail.querySelector(".agent-description").textContent=`${je.anime} · ${je.detail}`,I.agentLoreTitle.textContent=`${je.name.toUpperCase()} · ${je.role.toUpperCase()}`,I.agentLoreCopy.textContent=je.detail;const n={dash:[72,96,62],slow:[76,62,94],heal:[88,68,90],slash:[84,88,70],beam:[68,72,89],spin:[86,82,68]}[je.kind]??[70,70,70];[I.agentStatHealth,I.agentStatMobility,I.agentStatUtility].forEach((e,t)=>{e.style.width=`${n[t]}%`}),dh(je)}function Fx(){try{const n=localStorage.getItem("anime-strike-graphics");["low","medium","high"].includes(n)&&(Di=n);const e=Number(localStorage.getItem("anime-strike-sensitivity"));e>=.25&&e<=1.5&&(Ps=e);const t=localStorage.getItem("anime-strike-profile")??"",i=JSON.parse(localStorage.getItem("anime-strike-stats")??"null");i&&typeof i=="object"&&(Dt={...Dt,...i}),/^[A-Za-z0-9_]{3,16}$/.test(t)?(Cs=t,I.profileName.textContent=t.toUpperCase()):I.profileGate.classList.add("is-open")}catch{I.profileGate.classList.add("is-open")}}const ch=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"_").replace(/[^A-Za-z0-9_]/g,"").slice(0,16);function Gd(n){n.preventDefault();const e=ch(I.profileInput.value);I.profileInput.value=e;const t=document.getElementById("profile-hint");if(!/^[A-Za-z0-9_]{3,16}$/.test(e)){t.textContent="Use de 3 a 16 caracteres: letras, números ou _ (sem espaços ou acentos).",t.style.color="var(--orange)",I.profileInput.focus();return}t.textContent="3–16 caracteres · letras, números e _",t.style.color="",Cs=e,I.profileName.textContent=e.toUpperCase();try{localStorage.setItem("anime-strike-profile",e)}catch{}I.profileGate.classList.remove("is-open"),Ho()}function Lo(n){I.lobbyLayout.classList.toggle("hidden",n!=="setup"),I.modesScreen.classList.toggle("hidden",n!=="play");for(const e of[I.agentsScreen,I.mapsScreen,I.profileScreen,I.creditsScreen])e.classList.toggle("hidden",e.id!==`${n}-screen`);n==="agents"?(I.agentGalleryHost.append(I.agentSelectionBlock),Oc()):Ix.insertBefore(I.agentSelectionBlock,Ux),n==="maps"&&uu(),n==="profile"&&Ho()}function uh(){I.modeGrid.innerHTML=ou.map((n,e)=>{const t=Dt.modeRecords?.[n.id]??{wins:0,matches:0},i=!nh(n,Dt),s=i?"TREINO NECESSÁRIO":"JOGAR";return`<button class="mode-card${i?" locked":""}" type="button" data-mode-id="${n.id}" style="--mode-index:${e}"><span class="mode-tag">${n.tag}</span><span class="mode-card-copy"><strong>${n.name}</strong><small>${n.description}</small></span><span class="mode-meta"><span>${n.players}</span><span>${n.duration}</span><span>RECORDE ${t.wins} V · ${t.matches} J</span></span><span class="mode-cta"><span>${s}</span><span aria-hidden="true">↗</span></span></button>`}).join("")}function Ox(n){Bc(),Hd=Date.now(),I.queueDescription.textContent=`Buscando ${n.name.toLowerCase()} com bots locais...`,I.queueTimer.textContent="00:00",I.queueStatus.classList.remove("hidden"),co=window.setInterval(()=>{const e=Math.floor((Date.now()-Hd)/1e3);I.queueTimer.textContent=`00:${String(e).padStart(2,"0")}`},1e3),lo=window.setTimeout(()=>{Bc(),I.queueStatus.classList.add("hidden"),document.querySelector(".game-intro").textContent=`${n.name.toUpperCase()} · ${n.players} · ${n.duration}`,Lo("setup")},850)}function Bc(){lo!==null&&window.clearTimeout(lo),co!==null&&window.clearInterval(co),lo=null,co=null,I.queueStatus.classList.add("hidden")}function Wd(n){Jn=ca.find(e=>e.id===n)??ca[0],I.mapSelect.value=Jn.id,fh(),uu(),lu&&Go(Jn)}function uu(){I.mapGallery.innerHTML=ca.map((n,e)=>`<button class="map-card${n.id===Jn.id?" selected":""}" type="button" data-map-id="${n.id}" aria-pressed="${n.id===Jn.id}" style="--map-accent:#${new Fe(n.accent).getHexString()};--map-ground:#${new Fe(n.ground).getHexString()}"><span class="map-card-art"><span class="map-card-grid"></span><i class="map-site-mark">A</i><i class="map-site-mark second">B</i><b>0${e+1}</b></span><span class="map-card-copy"><strong>${n.name}</strong><small>${n.place}</small></span></button>`).join("")}function Ho(){const n=Dt.kills*20+Dt.wins*100,e=Math.floor(n/100)+1;I.profileScreenName.textContent=Cs?Cs.toUpperCase():"CONVIDADO",I.profileAvatar.textContent=(Cs||"A").slice(0,1).toUpperCase(),I.profileLevel.textContent=`NÍVEL ${String(e).padStart(2,"0")}`,I.profileXpFill.style.width=`${n%100}%`,I.profileXpLabel.textContent=`${n%100} / 100 XP`,I.profileKills.textContent=Dt.kills,I.profileWins.textContent=Dt.wins,I.profileMatches.textContent=Dt.matches,I.profileRounds.textContent=Dt.rounds,I.profileLastMatch.textContent=Dt.lastMatch||"Nenhuma partida registrada."}function Xd(){I.sensitivityValue.textContent=`${Math.round(Ps*100)}%`}function du(){const n={high:{pixelRatio:2,shadows:!0,mapSize:1536},medium:{pixelRatio:1.5,shadows:!0,mapSize:1024},low:{pixelRatio:1,shadows:!1,mapSize:512}}[Di]??{pixelRatio:1.5,shadows:!0};Yn.setPixelRatio(Math.min(window.devicePixelRatio||1,n.pixelRatio)),Yn.setSize(window.innerWidth,window.innerHeight),ts.setSize(window.innerWidth,window.innerHeight,Yn.getPixelRatio()),ts.setQuality(Di),Qt.setQuality(Di),Yn.shadowMap.enabled=n.shadows,Kn?.setQuality(Di)}function fo(){I.arsenalOptions.innerHTML=Nt.map(n=>`<button class="weapon-option${Rs.id===n.id?" selected":""}" type="button" role="radio" aria-checked="${Rs.id===n.id}" data-weapon="${n.id}"><span class="weapon-option-top"><span>${n.category}</span><span>${n.magazine} / ${n.reserve}</span></span><strong>${n.name}</strong><span>${n.description}</span></button>`).join(""),document.getElementById("selected-weapon-name").textContent=wt.name.toUpperCase()}const Il=new Map;function Bx(n){if(Il.has(n.id))return Il.get(n.id);let e="";try{const t=document.createElement("canvas");t.width=360,t.height=190;const i=new To({canvas:t,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});i.setSize(360,190,!1);const s=new vo;s.add(new bo(16777215,4477013,2.4));const r=new oa(16773597,3.2);r.position.set(2,3,4),s.add(r);const a=new oa(8382684,1.6);a.position.set(-3,1,-3),s.add(a);const o=fu(n);o.rotation.set(.2,1.15,0),s.add(o);const l=new Tr().setFromObject(o),c=l.getCenter(new N),u=l.getSize(new N).length()/2;o.position.sub(c);const f=new xn(30,360/190,.1,20);f.position.set(0,.12,u*2.35),f.lookAt(0,0,0),i.render(s,f),e=t.toDataURL("image/png"),i.dispose(),i.forceContextLoss()}catch{}return Il.set(n.id,e),e}function Qa(n,e){return`<span class="stat-row"><em>${n}</em><i><b style="width:${Math.round(Math.max(.06,Math.min(1,e))*100)}%"></b></i></span>`}function hr(){if(!I.buyItems)return;const n=r=>Math.max(...Nt.map(a=>a[r])),e=n("damage"),t=n("magazine"),i=Math.max(...Nt.filter(r=>r.interval>0).map(r=>1/r.interval)),s=Nt.filter(r=>(Nc==="all"||r.slot===Nc)&&(!Je.modifier?.shop||r.slot===Je.modifier.shop||r.slot==="melee"));I.buyItems.innerHTML=s.map(r=>{const a=ut.inventory.some(_=>_.id===r.id),o=ut.credits>=r.cost,l=!a&&ut.inventory.some(_=>_.slot===r.slot),c=a?"sell":"buy",u=a?`VENDER +¢${Math.floor(r.cost*.5)}`:l?"SLOT OCUPADO":r.cost===0?"EQUIPAR":"COMPRAR",f=Bx(r),h=!a&&(!o||l),p=h?l?"Venda a arma do slot para trocar":`Faltam ¢${r.cost-ut.credits}`:"";return`<article class="buy-item${a?" owned":""}${h?" locked":""}">${a?'<span class="owned-badge">NO LOADOUT</span>':""}<div class="buy-thumb">${f?`<img src="${f}" alt="" loading="lazy">`:""}<span class="buy-tag">${r.category} · ${r.fireMode.toUpperCase()}</span></div><div class="buy-item-copy"><strong>${r.name}</strong><small>${r.description??""}</small>${Qa("DANO",r.damage/e)}${Qa("CADÊNCIA",r.interval>0?1/r.interval/i:.1)}${Qa("PENTE",r.magazine/t)}${Qa("PRECISÃO",1-Math.min(.9,r.recoil))}</div><div class="buy-item-action"><strong class="${r.cost?"":"free"}">${r.cost?`¢${r.cost}`:"GRÁTIS"}</strong><button class="${a?"sell":""}" type="button" data-buy-action="${c}" data-weapon-id="${r.id}"${h?" disabled":""}>${u}</button></div>${p?`<small class="buy-note">${p}</small>`:""}</article>`}).join(""),yi()}function yi(){I.creditsValue.textContent=ut.credits.toLocaleString("pt-BR"),I.buyCredits.textContent=ut.credits.toLocaleString("pt-BR")}function Qr(n){Ls=!!(n&&Mt&&(Ze==="buy"||Je.type==="training")),I.buyModal.classList.toggle("hidden",!Ls),Ls?(hr(),document.pointerLockElement&&document.exitPointerLock()):Mt&&!jt&&!window.matchMedia("(pointer: coarse)").matches&&I.world.requestPointerLock?.()}function jn(n){const e=n.slot==="primary"?1:n.slot==="secondary"?2:3;Xr!==e&&(sh=Xr),Xr=e,wt=n,Rs=n,li=n.magazine,zi=n.reserve,tn&&$e.remove(tn),tn=hh(),document.getElementById("weapon-category").textContent=n.category,I.weaponSlotLabel.textContent=String(Xr).padStart(2,"0"),document.getElementById("weapon-hud-name").textContent=n.name.toUpperCase(),as(),fo()}function zc(n){let e;if(n===1){const t=ut.inventory.find(i=>i.slot==="primary");e=Nt.find(i=>i.id===t?.id)}else if(n===2){const t=ut.inventory.find(i=>i.slot==="secondary");e=Nt.find(i=>i.id===t?.id)}else if(n===3)e=ao;else if(n===4){Gt(It==="attack"?"SPIKE · OBJETIVO TR":"SOMENTE TR CARREGA A SPIKE");return}if(!e){Gt("SLOT VAZIO · ABRA A LOJA COM B");return}jn(e)}function qd(n){const e=[2,...ut.inventory.some(i=>i.slot==="primary")?[1]:[],3],t=Math.max(0,e.indexOf(Xr));zc(e[(t+n+e.length)%e.length])}function zx(){Ro=new To({canvas:I.agentPreview,alpha:!0,antialias:!0}),Co=new To({canvas:I.arsenalPreview,alpha:!0,antialias:!0});for(const i of[Ro,Co])i.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),i.setSize(360,240,!1),i.outputColorSpace=Tn,i.toneMapping=Do,i.toneMappingExposure=1.1;cr=new vo,cr.background=null,cr.add(new bo(15331295,2702139,2.7));const n=new oa(16765354,2.4);n.position.set(-3,5,4),cr.add(n),Jt=new xt,cr.add(Jt),ur=new vo,ur.background=null,ur.add(new bo(15331295,2702139,2.5));const e=new oa(16765354,2.7);e.position.set(-3,5,4),ur.add(e),ji=new xt,ur.add(ji);const t=360/240;ho=new xn(34,t,.1,30),ho.position.set(0,2.15,6.6),ho.lookAt(0,1.05,0),po=new xn(38,t,.1,30),po.position.set(1.8,.95,3.3),po.lookAt(0,0,0),dh(je),kc()}let ho=null,po=null;function dh(n){if(!Jt)return;for(const l of[...Jt.children])Jt.remove(l),l.geometry?.dispose(),Array.isArray(l.material)?l.material.forEach(c=>c.dispose()):l.material?.dispose();const e=an(3557962,.72),t=an(n.color,.58,.12),i=new ke(new As(.34,.64,4,12),e);i.position.y=1.02,i.castShadow=!0,Jt.add(i);const s=new ke(new Wt(.51,.42,.2),t);s.position.set(0,1.2,-.16),s.castShadow=!0,Jt.add(s);const r=new ke(new _i(.25,20,14),an(14990494,.85));r.position.y=1.83,r.castShadow=!0,Jt.add(r);const a=new ke(new _i(.27,16,10),an(n.color,.84));a.scale.set(1,.7,.97),a.position.set(0,2,-.035),a.castShadow=!0,Jt.add(a);for(const l of[-1,1]){const c=new ke(new wr(.09,.36,6),an(n.color,.84));c.position.set(l*.17,2.14,-.02),c.rotation.z=l*-.38,Jt.add(c);const u=new ke(new As(.12,.43,3,8),an(2107947,.85));u.position.set(l*.15,.35,0),u.castShadow=!0,Jt.add(u);const f=new ke(new As(.09,.42,3,8),e.clone());f.position.set(l*.43,1.08,-.02),f.rotation.z=l*-.15,Jt.add(f)}if(n.id==="mikasa"){const l=new ke(new Bo(.25,.08,8,24),an(10304822,.7));l.position.y=1.61,Jt.add(l)}if(n.id==="gojo"||n.id==="kakashi"){const l=new ke(new Wt(.46,.12,.39),an(2238251,.48));l.position.set(0,1.86,-.19),Jt.add(l)}if(n.id==="tanjiro"||n.id==="rengoku"){const l=new ke(new Wt(.66,.56,.09),an(n.id==="tanjiro"?3704431:14924389,.78));l.position.set(0,1.16,.17),Jt.add(l)}const o=new ke(new Mi(.78,.94,.12,32),an(2634803,.58,.25));o.position.y=-.07,Jt.add(o),Vx(Jt)}function fu(n){const e=new xt;if(n.slot==="melee"){const f=new ke(new Mi(.035,.045,.28,8),an(3160891,.62,.3));f.rotation.x=Math.PI/2,f.position.z=.27,e.add(f);const h=new ke(new Wt(.2,.045,.055),an(9017749,.38,.55));h.position.z=.1,e.add(h);const p=new ke(new wr(.075,.55,4),an(n.color,.3,.58));return p.rotation.x=-Math.PI/2,p.position.z=-.18,e.add(p),e}const t=n.style==="sniper"?1.34:n.style==="compact"?.82:1,i=an(n.color,.43,.5),s=an(2107689,.63,.35),r=new ke(new Wt(.2,.18,.62*t),i);r.castShadow=!0,e.add(r);const a=new ke(new Mi(.034,.045,.59*t,10),s);a.rotation.x=Math.PI/2,a.position.z=-.52*t,e.add(a);const o=new ke(new Wt(.14,.13,.32),s);o.position.set(0,-.025,.43),e.add(o);const l=new ke(new Wt(.12,.29,.17),s);l.position.set(0,-.22,-.02),l.rotation.x=-.12,e.add(l);const c=new ke(new Wt(.12,.22,.14),s);c.position.set(0,-.19,.2),e.add(c);const u=new ke(new Wt(.08,n.style==="sniper"?.27:.1,.17),n.style==="sniper"?an(5076339,.34,.62):i.clone());return u.position.set(0,.13,-.04),e.add(u),e}function kc(){if(ji){for(const n of[...ji.children])ji.remove(n),n.geometry?.dispose(),n.material?.dispose();ji.add(fu(Rs))}}function kx(n){!Ro||!Co||(Jt&&(Jt.rotation.y+=n*.28),ji&&(ji.rotation.y=Math.sin(performance.now()*6e-4)*.12),Ro.render(cr,ho),Co.render(ur,po))}function fh(){I.previewMapName.textContent=Jn.name.toUpperCase();const n=I.mapPreview,e=new Fe(Jn.accent).getHexString();n.style.background=`radial-gradient(ellipse at 48% 50%, #${e}3d, transparent 55%), linear-gradient(145deg, #27332f, #17211f 57%, #121a1c)`}function an(n,e=1,t=.02){return new Of({color:n,gradientMap:_a,flatShading:!1})}function Vx(n){const e=new xt;for(const t of n.children){if(!t.isMesh||t.material instanceof Qn)continue;const i=new ke(t.geometry,new Qn({color:1053973,side:Mn}));i.position.copy(t.position),i.rotation.copy(t.rotation),i.scale.copy(t.scale).multiplyScalar(1.045),i.renderOrder=1,i.castShadow=!1,i.receiveShadow=!1,t.renderOrder=2,e.add(i)}n.add(e)}function Go(n){zn.clear(),Kn&&Kn.dispose(),Kn=_x(n,{seed:Uc,quality:Di,reducedMotion:!1}),zn.add(Kn.group),zn.add($e),zn.background=new Fe(n.sky),zn.fog=new Qc(n.fog,(n.fogNear??25)*1.5,(n.fogFar??66)*1.6),Qt.attach?.(),lu=!0}function hh(){const n=fu(wt);return n.scale.setScalar(.52),n.position.set(.27,-.23,-.62),$e.add(n),n.userData.baseY=-.23,n}let tn=hh();function Hx(){for(const a of vt)zn.remove(a.mesh),a.character?.dispose();vt.length=0,vn&&zn.remove(vn),vn=null;const n=Dc.filter(a=>a.team==="ally"),e=Dc.filter(a=>a.team==="enemy"),t=It==="attack"?n:e,i=It==="defend"?n:e,s=$d(t,"attack"),r=$d(i,"defend");vt.push(...s,...r),pt=vt.find(a=>a.isPlayer)??null,ns=s.find(a=>a.isPlayer)??s[0]??null,Wo(),va()}function $d(n,e){return[...n].sort((i,s)=>Number(s.isPlayer)-Number(i.isPlayer)).map((i,s)=>{const r=[2,1,3,0,4][s]??s,a=i.isPlayer?0:(r-2)*3.3+Ln(-.5,.5),o=e==="attack"?-31:31,l=xx(i.agent,{ally:e===It}),c=l.group;return l.play("spawn"),zn.add(c),i.isPlayer&&(c.visible=!1),c.position.set(i.isPlayer?o:o+Ln(-.5,.5),0,a),{agent:i.agent,side:e,isPlayer:!!i.isPlayer,mesh:c,hp:fa(),maxHp:fa(),passive:!!i.passive,armor:i.isPlayer?Bs:Ln(12,35),alive:!0,nextShot:Ln(.2,1.4),nextAbility:Ln(5,9),character:l,lastPos:c.position.clone(),slowedUntil:0,dashUntil:0,isSpikeCarrier:!1,step:Ln(0,Math.PI*2),guardSite:Math.random()<.5?"A":"B",respawn:0}})}function Wo(){const n=vt.filter(i=>i.side===It),e=vt.filter(i=>i.side!==It),t=i=>`<div class="rail-agent${i.alive?"":" dead"}" data-actor="${i.agent.id}"><span class="rail-mark">${i.agent.mark}</span><span class="rail-name">${i.isPlayer?`${i.agent.name} · VOCÊ`:i.agent.name}</span><span class="rail-health">${i.alive?Math.max(0,Math.ceil(i.hp)):"×"}</span></div>`;I.teamRailLeft.innerHTML=n.map(t).join(""),I.teamRailRight.innerHTML=e.map(t).join(""),I.playerAgent.textContent=`${je.name.toUpperCase()} · ${rh(It)}`,I.abilityName.textContent=je.ability.toUpperCase(),I.attackScore.textContent=mi.attack,I.defendScore.textContent=mi.defend,I.attackScore.parentElement.querySelector("span").textContent=`TR ${It==="attack"?"· VOCÊ":""}`,I.defendScore.parentElement.querySelector("span:last-child").textContent=`CT ${It==="defend"?"· VOCÊ":""}`}function ph(){if(!Cs){I.profileGate.classList.add("is-open"),I.profileInput.focus();return}lu||Go(Jn),Je=ih(Bi,Fc),dn={ally:0,enemy:0},cn={ally:0,enemy:0},zs=0,ss=0,ws=Je.timeLimit??0,mi={attack:0,defend:0},Bn=1,Zr=0,ut=ru(Je.type==="training"?9e3:Je.modifier?.credits),Jr=0,Vo=!1;const n=Nt.find(e=>e.id==="sidearm-pistol")??Nt[0];ut=la(ut,n).wallet,jn(n),yi(),Mt=!0,jt=!1,da=!1,I.lobby.classList.add("hidden"),I.hud.classList.remove("hidden"),document.getElementById("ability-hud").classList.remove("hidden"),window.matchMedia("(pointer: coarse)").matches?(document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{}),I.touchControls.classList.remove("hidden")):I.world.requestPointerLock&&I.world.requestPointerLock(),mh()}function Gx(){const n=je,e=fr.filter(i=>i.id!==n.id);for(let i=e.length-1;i>0;i--){const s=Math.floor(Math.random()*(i+1));[e[i],e[s]]=[e[s],e[i]]}const t=[{agent:n,isPlayer:!0,team:"ally"}];if(Je.type!=="training")for(const i of e.slice(0,4))t.push({agent:i,isPlayer:!1,team:"ally"});for(const i of e.slice(4,9))t.push({agent:i,isPlayer:!1,team:"enemy",passive:Je.type==="training"});Dc=t}function mh(){if(!en()&&(Bn>Je.maxRounds||cu())){pu();return}if(It=en()||Bn<=Je.swapAfter?Lc:ah(Lc),lh(),!en()&&Bn===Je.swapAfter+1){ut=Yv();const n=Nt.find(e=>e.id==="sidearm-pistol");n&&(ut=la(ut,n).wallet),Jr=0,jn(n??Nt[0]),yi(),Gt("TROCA DE LADOS · ECONOMIA REINICIADA")}if(Gx(),Hx(),Kn.group.traverse(n=>{n.userData.siteMarker&&(n.visible=!en())}),en()&&Wx(),!ut.inventory.some(n=>n.id==="sidearm-pistol")){const n=Nt.find(e=>e.id==="sidearm-pistol");n&&(ut=la(ut,n).wallet)}Os=fa(),Bs=50,pt&&(pt.hp=Os),li=wt.magazine,zi=wt.reserve,li=wt.magazine,zi=wt.reserve,Ns=!1,Po=0,Ri=0,ai=!1,Pn=Bn===1||Bn===Je.swapAfter+1?30:20,Fs=40,Vo=!1,ns&&(ns.isSpikeCarrier=!0),Oi=.8,ri=2,Ze=en()?"live":"buy",da=!1,is=0,wn=0,$e.position.set(It==="attack"?-31:31,1.68,0),$e.rotation.set(0,It==="attack"?-Math.PI/2:Math.PI/2,0),qn.set($e.rotation.y,0),tn&&(tn.visible=!0),I.roundClock.textContent=String(Pn).padStart(2,"0"),I.roundPhase.textContent=en()?Bi.name.toUpperCase():"FASE DE COMPRA",I.buyClock.textContent=String(Pn).padStart(2,"0"),I.buyModal.classList.add("hidden"),Ls=!1,I.hud.classList.remove("hidden"),document.getElementById("ability-hud").classList.remove("hidden"),I.roundModal.classList.add("hidden"),Er(en()?Bi.name.toUpperCase():`ROUND ${Bn}`,1.7),Je.modifier&&Bn===1&&Gt(`MODIFICADOR · ${Je.modifier.name}`),as(),hr(),Wo(),va(),document.getElementById("ability-cooldown").textContent="PRONTA",window.matchMedia("(pointer: coarse)").matches?I.touchControls.classList.remove("hidden"):I.world.requestPointerLock?.()}function Wx(){ns=null;for(const n of vt)n.isSpikeCarrier=!1;if(Je.type==="armsrace")jn(uo(Sr[ss])??Nt[0]);else if(Je.type==="deathmatch")jn(uo("pulse-rifle")??Nt[0]);else{const n=uo("pulse-rifle")??Nt[0];jn(n);let e=0;for(const t of vt.filter(i=>i.passive))t.mesh.position.set(-20+e*3.4+Ln(-.6,.6),0,(e-2)*4.6+Ln(-1,1)),ks(t.mesh.position),t.home=t.mesh.position.clone(),e++}li=wt.magazine,zi=wt.reserve}function gh(n){const e=n.side==="attack"?-31:31;n.alive=!0,n.hp=fa(),n.armor=n.isPlayer?50:Ln(12,35),n.respawn=0,n.home?n.mesh.position.copy(n.home):n.mesh.position.set(e+Ln(-.6,.6),0,Ln(-10,10)),ks(n.mesh.position),n.mesh.visible=!n.isPlayer,n.character.play("spawn"),n.isPlayer&&(Os=n.hp,Bs=n.armor,$e.position.set(n.mesh.position.x,1.68,n.mesh.position.z),$e.rotation.set(0,n.side==="attack"?-Math.PI/2:Math.PI/2,0),qn.set($e.rotation.y,0),tn&&(tn.visible=!0),li=wt.magazine,zi=wt.reserve,as(),Er("VOCÊ VOLTOU",1)),Qt.ring(n.mesh.position.clone().setY(.05),n.agent.color,1.6,.5),Wo()}function Xx(n,e){if(!n)return;const t=pt?.side,i=n.side===t?"ally":"enemy";if(Je.type==="training"){n.isPlayer&&zs++;return}if(cn[i]++,Je.type==="armsrace"&&n.isPlayer&&e!==n){ss++;const s=uo(Sr[ss]);s&&(jn(s),Gt(`NOVA ARMA · ${s.name.toUpperCase()}`))}}function qx(n){Je.timeLimit&&(ws=Math.max(0,ws-n));for(const t of vt)t.alive||(t.respawn+=n,t.respawn>=(Je.respawn??3)&&gh(t));const e=Je.type;e==="training"?zs>=Je.targets&&gs(!0,`${zs} alvos abatidos`):e==="deathmatch"?cn.ally>=Je.killLimit?gs(!0,`${cn.ally} × ${cn.enemy}`):cn.enemy>=Je.killLimit?gs(!1,`${cn.ally} × ${cn.enemy}`):ws<=0&&gs(cn.ally>cn.enemy,`Tempo esgotado · ${cn.ally} × ${cn.enemy}`):e==="armsrace"&&(ss>=Sr.length?gs(!0,"Você completou todo o arsenal"):cn.enemy>=Je.enemyKillLimit?gs(!1,"A equipe rival dominou a partida"):ws<=0&&gs(!1,`Tempo esgotado · arma ${ss+1}/${Sr.length}`))}function gs(n,e){Mt&&(Zt.sfx(n?"round-win":"round-lose"),pu({won:n,summary:e}))}function as(){I.healthValue.textContent=Math.max(0,Math.ceil(Os)),I.healthFill.style.width=`${Pr(Os/fa()*100,0,100)}%`,I.armorValue.textContent=Math.max(0,Math.ceil(Bs)),I.ammoValue.textContent=Ns?"…":String(li).padStart(2,"0"),I.ammoReserve.textContent=zi}function va(){if(en()){I.bottomObjective.classList.remove("planted"),I.objectiveMarker.textContent="",I.objectiveStatus.textContent=Je.type==="training"?`ALVOS ${zs} / ${Je.targets}`:Je.type==="armsrace"?`ARMA ${Math.min(ss+1,Sr.length)}/${Sr.length} · ${wt.name.toUpperCase()}`:`ABATES ${cn.ally} / ${Je.killLimit}`;return}const n=vt.find(e=>e.isSpikeCarrier&&e.alive);if(Ze==="planted"){I.objectiveStatus.textContent=`SPIKE PLANTADA · ${Math.ceil(Fs)}S`,I.objectiveMarker.textContent=`◈ SPIKE ${Math.ceil(Fs)}S`,I.bottomObjective.classList.add("planted");return}I.bottomObjective.classList.remove("planted"),n?.isPlayer&&Ze==="live"?(I.objectiveStatus.textContent="VOCÊ CARREGA A SPIKE",I.objectiveMarker.textContent="◈ SPIKE · VOCÊ"):n?(I.objectiveStatus.textContent=`SPIKE COM ${n.agent.name.toUpperCase()}`,I.objectiveMarker.textContent=`◈ SPIKE · ${n.agent.name}`):(I.objectiveStatus.textContent="SPIKE NÃO PLANTADA",I.objectiveMarker.textContent="")}function pr(n){return Object.entries(Ao).sort((t,i)=>hn(n,t[1])-hn(n,i[1]))[0]}function $x(n){let e=null,t=1/0;for(const i of vt){if(!i.alive||i.side===n.side||i===n)continue;const s=hn(n.mesh.position,i.mesh.position);s<t&&(e=i,t=s)}return{target:e,distance:t}}function Ji(n,e){return!Kn.segmentBlocked(n,e)}function Yx(n,e,t=15){if(!n.alive||!e.alive)return;const i=n.isPlayer?$e.position.clone():n.mesh.position.clone().add(new N(0,1.55,0)),s=e.mesh.position.clone().add(new N(0,1.25,0)),r=s.sub(i),a=r.length();if(!(a>39||a<.5||!Ji(i,s)))if(r.normalize(),n.isPlayer){un.set(i,r),un.far=44;const o=vt.filter(f=>f.alive&&f.side!==n.side&&f!==n).map(f=>f.mesh),l=un.intersectObjects(o,!0).find(f=>f.object.parent?.userData.agent||f.object.parent?.parent?.userData.agent||f.object.userData.agent||f.object.parent?.parent?.parent?.userData.agent);if(!l){Qi(i,i.clone().add(r.multiplyScalar(38)),je.color,.16);return}let c=l.object;for(;c&&!c.userData.agent;)c=c.parent;const u=vt.find(f=>f.mesh===c);u&&(oi(u,t,n),Qi(i,l.point,je.color,.19),I.crosshair.style.transform="translate(-50%,-50%) scale(1.45)",setTimeout(()=>{I.crosshair.style.transform="translate(-50%,-50%) scale(1)"},80))}else{const o=Pr(.92-a*.017,.3,.78);Math.random()<o&&oi(e,t*Ln(.7,1.15),n),Qi(i,s,n.agent.color,.11),Zt.sfx("shot-rifle",{position:n.mesh.position,intensity:.8})}}function Qi(n,e,t,i=.15){Qt.tracer(n,e,t,i)}function $n(n,e,t=1.1,i=.5){Qt.ring(n,e,t,i)}function oi(n,e,t){if(!n.alive)return;let i=e;if(n.armor>0){const s=Math.min(n.armor,i*.48);n.armor-=s,i-=s}if(n.hp-=i,n.isPlayer||n.character.play("hit"),n.isPlayer?(Zt.sfx("hurt"),ts.kick("damage",Math.min(1,e/40))):t?.isPlayer&&(Zt.sfx("hit"),ts.kick("hit",.5)),n.isPlayer&&(Os=n.hp,Bs=n.armor,as()),n.hp<=0){if(n.hp=0,n.alive=!1,n.isPlayer?n.mesh.visible=!1:n.character.play("death"),n.respawn=0,Qt.death(n.mesh.position.clone().setY(1),n.agent.color),Zt.sfx(t?.isPlayer?"kill":"death",{position:n.mesh.position}),en()&&Xx(t,n),n.isPlayer){tn&&(tn.visible=!1),ut=Yf(ut,!1);const s=Nt.find(r=>r.id==="sidearm-pistol");s&&!en()&&jn(s),yi(),Er(en()?`VOCÊ FOI ELIMINADO · VOLTA EM ${Je.respawn??3}S`:"VOCÊ FOI ELIMINADO",1.3)}t?.isPlayer?(Zr++,ut=Xv(ut,wt.class),yi(),Yd(t.agent.name,n.agent.name,!0)):t&&Yd(t.agent.name,n.agent.name,!1),Wo(),va()}}function Yd(n,e,t){const i=document.createElement("div");for(i.className="kill-entry",i.innerHTML=`<strong>${Kd(n)}</strong><span class="kill-separator">×</span>${Kd(e)}${t?" · VOCÊ":""}`,I.killFeed.prepend(i);I.killFeed.children.length>4;)I.killFeed.lastElementChild.remove();setTimeout(()=>i.remove(),4600)}function Kd(n){return String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Vc(){if(!Mt||jt||!pt?.alive||Ze!=="live"||Oi>0||Ns)return;if(wt.slot==="melee"){_h(!1);return}if(li<=0){Gt("SEM MUNIÇÃO · PRESSIONE R PARA RECARREGAR"),Oi=.35;return}li--,Oi=wt.interval,Zt.sfx(`shot-${{rifle:"rifle",sniper:"sniper",shotgun:"shotgun",smg:"smg",heavy:"heavy"}[wt.class]??"pistol"}`),un.setFromCamera(new Le(0,0),$e),un.far=44;const n=vt.filter(a=>a.alive&&a.side!==It).map(a=>a.mesh);let e=un.intersectObjects(n,!0)[0];const t=Kn.rayDistance(un.ray.origin,un.ray.direction,44);let i=null,s=$e.position.clone().addScaledVector(un.ray.direction,38),r=!1;if(e&&e.distance>t&&(e=null),!e&&t!==1/0&&(s=$e.position.clone().addScaledVector(un.ray.direction,t),r=!0),e){s=e.point.clone();let a=e.object;for(;a&&!a.userData.agent;)a=a.parent;i=vt.find(o=>o.mesh===a)}if(i){const a=i.mesh.worldToLocal(e.point.clone()),o=a.y>1.58?"head":a.y<.62?"legs":"body",l=wt.regionDamage?.[o]??wt.damage,c=Pr(1-Math.max(0,e.distance-12)/Math.max(1,wt.range)*.42,.58,1);oi(i,l*c,pt)}Qi($e.position.clone(),s,je.color,.11),Qt.muzzleFlash($e.position.clone().addScaledVector(un.ray.direction,.9),un.ray.direction.clone(),je.color),(e||r)&&Qt.impact(s,un.ray.direction.clone().negate(),i?je.color:13421772),i&&(I.crosshair.style.transform="translate(-50%,-50%) scale(1.45)",setTimeout(()=>{I.crosshair.style.transform="translate(-50%,-50%) scale(1)"},80)),tn.position.y=tn.userData.baseY-.035,setTimeout(()=>{tn.position.y=tn.userData.baseY},70),as()}function _h(n){if(!Mt||jt||!pt?.alive||Ze!=="live"||Oi>0)return;Oi=ao.interval*(n?1.75:1);const e=new N(0,0,-1).applyQuaternion($e.quaternion);un.set($e.position,e),un.far=ao.range+(n?.35:0);const t=vt.filter(s=>s.alive&&s.side!==It),i=un.intersectObjects(t.map(s=>s.mesh),!0).find(s=>s.distance<=un.far);if(i){let s=i.object;for(;s&&!s.userData.agent;)s=s.parent;const r=t.find(a=>a.mesh===s);if(r){const a=new N(0,0,1).applyQuaternion(r.mesh.quaternion),o=pt.mesh.position.clone().sub(r.mesh.position).normalize(),l=a.dot(o)<-.45,c=l?220:n?86:ao.damage;oi(r,c,pt),$n(i.point,l?15691850:12636364,.35,.2),I.crosshair.style.transform="translate(-50%,-50%) scale(1.45)",setTimeout(()=>{I.crosshair.style.transform="translate(-50%,-50%) scale(1)"},90)}}tn&&(tn.rotation.x=n?-.7:-.42,setTimeout(()=>{tn&&(tn.rotation.x=0)},n?220:140))}function vh(){Ns||li===wt.magazine||zi<=0||Ze!=="live"||!pt?.alive||(Ns=!0,Po=1.45,Gt("RECARREGANDO..."),Zt.sfx("reload"),as())}function hu(n=pt){if(!Mt||jt||!n?.alive||Ze!=="live"||!n.isPlayer)return;if(ri>0){Gt(`HABILIDADE RECARREGANDO · ${Math.ceil(ri)}S`);return}const e=new N(0,0,-1).applyQuaternion($e.quaternion),t=vt.filter(s=>s.alive&&s.side!==n.side),i=$e.position.clone();if(ri=Je.type==="training"?3:(je.kind==="slow"?18:15)*(Je.modifier?.abilityCooldown??1),Zt.sfx(`ability-${je.kind}`),ts.kick("ability",.8),Qt.abilityEffect(je.kind,n.mesh.position.clone(),e.clone().setY(0).normalize(),je.color,{radius:2,range:12}),oM(je,n.mesh.position.clone(),e.clone().setY(0).normalize()),je.kind==="dash"){const r=n.mesh.position.clone().clone().addScaledVector(e,8.5);r.y=0,ks(r),$e.position.x=n.mesh.position.x,$e.position.z=n.mesh.position.z;const a=$e.position.clone().addScaledVector(e,5);Qi(i,a,je.color,.28),$n(n.mesh.position.clone(),je.color,1.2,.38),n.mesh.position.copy($e.position).setY(0),Gt(`${je.ability.toUpperCase()} · AVANÇO`)}else if(je.kind==="slow"){$n(n.mesh.position.clone(),je.color,1.1,.65);for(const s of t)hn(n.mesh.position,s.mesh.position)<10&&Ji(i,s.mesh.position.clone().add(new N(0,1,0)))&&(s.slowedUntil=wn+4,$n(s.mesh.position.clone(),je.color,.6,.4));Gt(`${je.ability.toUpperCase()} · ZONA DE CONTROLE`)}else if(je.kind==="heal"){n.hp=Math.min(100,n.hp+36),Os=n.hp;for(const s of vt.filter(r=>r.side===n.side&&r.alive&&r!==n&&hn(n.mesh.position,r.mesh.position)<6))s.hp=Math.min(100,s.hp+18);as(),$n(n.mesh.position.clone(),je.color,1.4,.72),Gt(`${je.ability.toUpperCase()} · VIDA RECUPERADA`)}else if(je.kind==="slash"||je.kind==="spin"){const s=t.filter(r=>hn(n.mesh.position,r.mesh.position)<(je.kind==="spin"?7.5:15));for(const r of s)(je.kind==="spin"||Math.abs(Kx(Math.atan2(r.mesh.position.x-n.mesh.position.x,r.mesh.position.z-n.mesh.position.z),Math.atan2(e.x,e.z)))<.48)&&oi(r,je.kind==="spin"?51:45,n);ks(n.mesh.position.clone().addScaledVector(e,3.8)),n.mesh.position.copy($e.position).setY(0),$n(n.mesh.position.clone(),je.color,je.kind==="spin"?3:1.8,.55),Qi(i,i.clone().addScaledVector(e,16),je.color,.22),Gt(`${je.ability.toUpperCase()} · CORTE`)}else if(je.kind==="beam"){const s=t.filter(a=>a.mesh.position.clone().add(new N(0,1.3,0)).sub(i).normalize().dot(e)>.86&&hn(n.mesh.position,a.mesh.position)<31&&Ji(i,a.mesh.position.clone().add(new N(0,1.3,0)))).sort((a,o)=>hn(n.mesh.position,a.mesh.position)-hn(n.mesh.position,o.mesh.position))[0],r=s?s.mesh.position.clone().add(new N(0,1.25,0)):i.clone().addScaledVector(e,28);Qi(i,r,je.color,.38),s&&oi(s,60,n),Gt(`${je.ability.toUpperCase()} · IMPACTO`)}document.getElementById("ability-cooldown").textContent=`${Math.ceil(ri)}S`}function Kx(n,e){let t=n-e;for(;t<-Math.PI;)t+=Math.PI*2;for(;t>Math.PI;)t-=Math.PI*2;return t}function ks(n){return Kn.resolveMove(n)}function jx(n,e){n.character?.play("ability"),n.nextAbility=wn+Ln(13,19);const t=vt.filter(s=>s.alive&&s.side!==n.side),i=t.filter(s=>hn(n.mesh.position,s.mesh.position)<6.5);if(n.agent.kind==="heal"){const s=vt.filter(r=>r.side===n.side&&r.alive&&r.hp<72);if(s.length){for(const r of s)r.hp=Math.min(100,r.hp+25);$n(n.mesh.position.clone(),n.agent.color,1.2,.55)}}else if(n.agent.kind==="dash"){n.dashUntil=wn+1.8;const s=new N(e.mesh.position.x-n.mesh.position.x,0,e.mesh.position.z-n.mesh.position.z).normalize(),r=n.mesh.position.clone().addScaledVector(s,2.2);ks(r),n.mesh.position.copy(r),$n(r.clone(),n.agent.color,.7,.38)}else if(n.agent.kind==="slow")for(const s of t)hn(n.mesh.position,s.mesh.position)<10&&Ji(n.mesh.position.clone().add(new N(0,1.5,0)),s.mesh.position.clone().add(new N(0,1.3,0)))&&(s.slowedUntil=wn+3.5,$n(s.mesh.position.clone(),n.agent.color,.55,.38));else if(n.agent.kind==="spin"){for(const s of i)oi(s,28,n);$n(n.mesh.position.clone(),n.agent.color,2.2,.48)}else n.agent.kind==="slash"?hn(n.mesh.position,e.mesh.position)<8&&Ji(n.mesh.position.clone().add(new N(0,1.45,0)),e.mesh.position.clone().add(new N(0,1.3,0)))&&(oi(e,35,n),$n(e.mesh.position.clone(),n.agent.color,.85,.42)):n.agent.kind==="beam"&&hn(n.mesh.position,e.mesh.position)<30&&Ji(n.mesh.position.clone().add(new N(0,1.5,0)),e.mesh.position.clone().add(new N(0,1.3,0)))&&(oi(e,32,n),Qi(n.mesh.position.clone().add(new N(0,1.5,0)),e.mesh.position.clone().add(new N(0,1.3,0)),n.agent.color,.22))}const Ul={x:0,z:0};function Zx(n){for(const e of vt){if(!e.alive||e.isPlayer||Ze==="buy"||Ze==="preparation"||Ze==="post")continue;if(e.passive){pt&&(e.mesh.rotation.y=Math.atan2(pt.mesh.position.x-e.mesh.position.x,pt.mesh.position.z-e.mesh.position.z));continue}const{target:t,distance:i}=$x(e),s=e.mesh.position,r=t?new N(t.mesh.position.x-s.x,0,t.mesh.position.z-s.z):new N;t&&r.lengthSq()>.01&&(e.mesh.rotation.y=Math.atan2(r.x,r.z));const a=ns?.alive?ns:null;let o;if(en()?o=t?t.mesh.position:{x:0,z:0}:e.side==="attack"?e.isSpikeCarrier&&Ze!=="planted"?o=pr(s)[1]:a&&a!==e&&Ze!=="planted"?o=a.mesh.position:o=Ao[e.guardSite]:Ze==="planted"&&vn?o=vn.position:a?o=a.mesh.position:o=Ao[e.guardSite],!(t&&i<28&&i>3&&(i<9||Ji(s.clone().add(new N(0,1.5,0)),t.mesh.position.clone().add(new N(0,1.35,0)))))){const c=Math.hypot(o.x-s.x,o.z-s.z),u=e.isSpikeCarrier&&Ze!=="planted"?1.2:e.side==="defend"&&Ze==="planted"?1.4:5.1;let f=o.x-s.x,h=o.z-s.z;c>u+1&&Kn.stepToward(s,o.x,o.z,Ul)&&(f=Ul.x-s.x,h=Ul.z-s.z);const p=c>u+1?Math.hypot(f,h):c;if(c>u){let _=(e.agent.kind==="dash"?3.35:2.7)*Dl().speed*oh();wn<e.slowedUntil&&(_*=.43),wn<e.dashUntil&&(_*=1.7);const M=Math.min(Math.max(c-u,0),_*n);p>.001&&s.add(new N(f/p*M,0,h/p*M)),ks(s),e.mesh.rotation.y=Math.atan2(f,h),e.step+=n*_*5}}t&&i<23&&i>1.1&&wn>=e.nextShot&&Ji(s.clone().add(new N(0,1.55,0)),t.mesh.position.clone().add(new N(0,1.35,0)))&&(e.nextShot=wn+Ln(...Dl().reaction),Yx(e,t,(e.agent.kind==="beam"?17:13)*Dl().damage),e.character.play("fire"),e.aimingUntil=wn+.8,e.mesh.rotation.y=Math.atan2(t.mesh.position.x-s.x,t.mesh.position.z-s.z)),t&&i<25&&wn>=e.nextAbility&&jx(e,t),!en()&&e.side==="attack"&&e.isSpikeCarrier&&Ze==="live"&&pr(s)[0]&&hn(s,pr(s)[1])<2.2?(e.plantProgress=(e.plantProgress??0)+n,e.plantProgress>=3.4&&xh(e,pr(s)[0])):e.plantProgress=0,!en()&&e.side==="defend"&&Ze==="planted"&&vn&&hn(s,vn.position)<2.4?(e.defuseProgress=(e.defuseProgress??0)+n,e.defuseProgress>3.4&&Ss("defend","OS CTs DESARMARAM A SPIKE")):e.defuseProgress=0}}function Jx(n){if(!pt?.alive||Ze==="buy"||Ze==="preparation"||Ze==="post")return;let e=Number(Wn.has("d")||Wn.has("arrowright"))-Number(Wn.has("a")||Wn.has("arrowleft")),t=Number(Wn.has("s")||Wn.has("arrowdown"))-Number(Wn.has("w")||Wn.has("arrowup"));e+=wo.x,t+=wo.y;const i=Math.hypot(e,t);i>1&&(e/=i,t/=i);const r=(Wn.has("shift")?8.1:5.7)*(wt.mobility??1)*oh(),a=new N(e,0,t).multiplyScalar(r*n);a.applyAxisAngle(new N(0,1,0),$e.rotation.y);const o=new N($e.position.x,0,$e.position.z);o.add(a),ks(o),$e.position.x=o.x,$e.position.z=o.z,pt.mesh.position.set(o.x,0,o.z),pt.mesh.rotation.y=$e.rotation.y,pt.step+=i*n*16,tn.position.y=tn.userData.baseY+Math.sin(pt.step)*i*.012}function Qx(n){if(!(pt?.alive&&Ze!=="preparation"&&Ze!=="post")){I.interaction.classList.remove("visible"),Ri=0;return}let t="",i=3,s=!1;if(Ze==="live"&&It==="attack"&&pt.isSpikeCarrier){const[a,o]=pr(pt.mesh.position);hn(pt.mesh.position,o)<3.5&&(t=`PLANTAR SPIKE NO SITE ${a}`,s=ai,i=3,I.interaction.classList.add("visible"))}else Ze==="planted"&&It==="defend"&&vn&&hn(pt.mesh.position,vn.position)<3.5?(t="DESARMAR A SPIKE",s=ai,i=4,I.interaction.classList.add("visible")):I.interaction.classList.remove("visible");if(!t){Ri=0;return}I.interactionText.textContent=t,s?Ri+=n:Ri=Math.max(0,Ri-n*1.5);const r=Math.round(Pr(Ri/i,0,1)*100);if(I.interactionPercent.textContent=`${r}%`,I.interactionFill.style.width=`${r}%`,Ri>=i)if(Ze==="live"){const[a]=pr(pt.mesh.position);xh(pt,a)}else ut=$f(ut,"defuse"),yi(),Zt.sfx("spike-defuse"),Ss("defend","SPIKE DESARMADA · ROUND DOS CTs")}function xh(n,e){if(Ze!=="live")return;Ze="planted",Vo=!0,n.isPlayer&&(ut=$f(ut,"plant"),yi()),Ri=0,ai=!1,Fs=40,vn=new xt,vn.position.copy(Ao[e]);const t=new ke(new Wt(.28,.34,.28),an(15560778,.42,.45));t.position.y=.32,t.castShadow=!0,vn.add(t);const i=new ke(new Mi(.025,.025,.3,6),an(13358779,.35,.6));i.position.set(0,.62,0),vn.add(i);const s=new zf(16738121,1.5,6);s.position.y=.65,vn.add(s),zn.add(vn),n.isSpikeCarrier=!1,$n(vn.position.clone(),16740426,1.3,.8),Er("SPIKE PLANTADA",2),Zt.sfx("spike-plant"),Zt.music("tension"),Gt(`SITE ${e} · DEFENDA O OBJETIVO`),va()}function Ss(n,e){if(Ze==="post"||!Mt)return;Ze="post",dn[n===It?"ally":"enemy"]++,lh();const t=n===It,i=Jr;Jr=t?0:Jr+1,ut=Wv(ut,{won:t,lossStreak:i,side:It,planted:Vo}),ut=Yf(ut,!!pt?.alive),yi(),I.attackScore.textContent=mi.attack,I.defendScore.textContent=mi.defend,is=5,Zt.sfx(t?"round-win":"round-lose"),Zt.music("match"),ai=!1,I.interaction.classList.remove("visible"),I.roundTitle.textContent=n===It?"ROUND VENCIDO":"ROUND PERDIDO",I.roundKicker.textContent=`${rh(n)} VENCEU · ROUND ${Bn}`,I.roundDescription.textContent=`${e} · PLACAR ${mi.attack} — ${mi.defend}`,I.roundCountdown.textContent="PRÓXIMO ROUND EM 5",I.roundModal.classList.remove("hidden"),I.roundModal.querySelector(".modal-card").classList.toggle("is-victory",n===It),document.pointerLockElement&&document.exitPointerLock(),cu()||Bn>=Je.maxRounds?(I.roundCountdown.textContent="PARTIDA ENCERRADA",I.nextRoundButton.classList.remove("hidden"),I.nextRoundButton.querySelector("span").textContent="VER RESULTADO",is=8):I.nextRoundButton.classList.add("hidden")}function pu(n=null){Mt=!1,jt=!0;const e=n?n.won:dn.ally>dn.enemy;Dt.kills+=Zr,Dt.wins+=Number(e),Dt.matches++,Dt.rounds+=dn.ally+dn.enemy,Dt.lastMatch=`${Bi.name} · ${Jn.name} · ${n?n.summary:`${dn.ally} — ${dn.enemy}`} · ${new Date().toLocaleDateString("pt-BR")}`;let t="";if(Je.type==="training"&&e&&(Dt.trainingDone=!0),Je.ranked){const s=Px(e,dn.ally-dn.enemy);Dt.rankPoints=Math.max(0,(Dt.rankPoints??0)+s),t=` · ${s>0?"+":""}${s} PR · ${Lx(Dt.rankPoints)}`}Dt.modeRecords??={};const i=Dt.modeRecords[Bi.id]??{wins:0,matches:0};i.matches++,i.wins+=Number(e),Dt.modeRecords[Bi.id]=i;try{localStorage.setItem("anime-strike-stats",JSON.stringify(Dt))}catch{}Ho(),uh(),I.roundKicker.textContent="PARTIDA ENCERRADA",I.roundTitle.textContent=e?"VITÓRIA TOTAL":"FIM DE JOGO",I.roundDescription.textContent=n?`${n.summary} · ${Zr} eliminações suas`:`${e?"Seu esquadrão venceu":"O outro esquadrão venceu"} · Placar final ${dn.ally} — ${dn.enemy} · ${Zr} eliminações suas${t}`,I.roundCountdown.textContent="",I.nextRoundButton.classList.remove("hidden"),I.nextRoundButton.querySelector("span").textContent="JOGAR NOVAMENTE",I.roundModal.classList.remove("hidden"),I.touchControls.classList.add("hidden"),document.pointerLockElement&&document.exitPointerLock()}function Er(n,e=1.5){I.centerMessage.textContent=n,I.centerMessage.classList.add("visible"),setTimeout(()=>I.centerMessage.classList.remove("visible"),e*1e3)}function Gt(n){I.toast.textContent=n,I.toast.classList.add("visible"),oo=2}function Hc(){!Mt||jt||(jt=!0,Ls=!1,I.buyModal.classList.add("hidden"),ai=!1,I.pauseModal.classList.remove("hidden"),document.pointerLockElement&&document.exitPointerLock())}function eM(){Mt&&(jt=!1,I.pauseModal.classList.add("hidden"),window.matchMedia("(pointer: coarse)").matches||I.world.requestPointerLock?.())}function jd(){Mt=!1,jt=!1,Ze="lobby",Ls=!1,I.buyModal.classList.add("hidden"),I.pauseModal.classList.add("hidden"),I.roundModal.classList.add("hidden"),I.hud.classList.add("hidden"),document.getElementById("ability-hud").classList.add("hidden"),I.touchControls.classList.add("hidden"),I.lobby.classList.remove("hidden"),I.killFeed.innerHTML="",document.pointerLockElement&&document.exitPointerLock()}function tM(){$e.aspect=window.innerWidth/window.innerHeight,$e.updateProjectionMatrix(),du()}function nM(n){const e=n.key.toLowerCase();if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," "].includes(e)&&n.preventDefault(),Wn.add(e),e==="b"&&Mt&&!jt&&(Ze==="buy"||Je.type==="training")&&!n.repeat){Qr(!Ls);return}if(!(!Mt||jt||n.repeat)){if(["1","2","3","4"].includes(e)){zc(Number(e));return}if(e==="z"){zc(sh);return}e==="q"&&hu(),e==="r"&&vh(),e==="e"&&(ai=!0),e==="escape"&&!document.pointerLockElement&&Hc()}}function iM(n){Wn.delete(n.key.toLowerCase()),n.key.toLowerCase()==="e"&&(ai=!1)}function sM(n,e){if(!ys){ys={x:n,y:e};return}const t=n-ys.x,i=e-ys.y,s=.004*Ps;qn.x-=t*s,qn.y=Pr(qn.y-i*s,-1.18,1.18),$e.rotation.set(qn.y,qn.x,0),ys={x:n,y:e}}function rM(){window.addEventListener("keydown",nM),window.addEventListener("keyup",iM),window.addEventListener("blur",()=>{Wn.clear(),ai=!1}),document.addEventListener("pointerlockchange",()=>{Pl=document.pointerLockElement===I.world,Mt&&Ze!=="buy"&&Ze!=="post"&&!Pl&&!jt&&!window.matchMedia("(pointer: coarse)").matches&&Hc()}),document.addEventListener("mousemove",n=>{if(!Pl||jt)return;const e=.00205*Ps;qn.x-=n.movementX*e,qn.y=Pr(qn.y-n.movementY*e,-1.18,1.18),$e.rotation.set(qn.y,qn.x,0)}),I.world.addEventListener("mousedown",n=>{n.button===2&&wt.slot==="melee"&&Mt&&!jt?_h(!0):n.button===0&&Mt&&!jt&&(qr=!0,Vc())}),I.world.addEventListener("contextmenu",n=>n.preventDefault()),I.world.addEventListener("wheel",n=>{!Mt||jt||(n.preventDefault(),qd(n.deltaY>0?1:-1))},{passive:!1}),window.addEventListener("mouseup",n=>{n.button===0&&(qr=!1)}),I.world.addEventListener("pointerdown",n=>{n.pointerType!=="touch"||!Mt||jt||(Ja=n.pointerId,ys={x:n.clientX,y:n.clientY},I.world.setPointerCapture(n.pointerId))}),I.world.addEventListener("pointermove",n=>{n.pointerType==="touch"&&n.pointerId===Ja&&Mt&&!jt&&sM(n.clientX,n.clientY)}),I.world.addEventListener("pointerup",n=>{n.pointerId===Ja&&(Ja=null,ys=null)}),I.pauseButton.addEventListener("click",Hc),I.resumeButton.addEventListener("click",eM),I.menuButton.addEventListener("click",jd),I.roundMenuButton.addEventListener("click",jd),I.nextRoundButton.addEventListener("click",()=>{Mt?(da=!0,is=.1):ph()}),I.movePad.addEventListener("pointerdown",n=>{n.preventDefault(),Ic=n.pointerId,I.movePad.setPointerCapture(n.pointerId),Zd(n)}),I.movePad.addEventListener("pointermove",n=>{n.pointerId===Ic&&Zd(n)}),I.movePad.addEventListener("pointerup",Jd),I.movePad.addEventListener("pointercancel",Jd),document.querySelectorAll(".touch-actions button").forEach(n=>{n.addEventListener("pointerdown",t=>{t.preventDefault(),n.dataset.action==="fire"&&(qr=!0,Vc()),n.dataset.action==="interact"&&(ai=!0),n.dataset.action==="skill"&&hu(),n.dataset.action==="reload"&&vh(),n.dataset.action==="swap"&&qd(1),n.dataset.action==="buy"&&(window.dispatchEvent(new KeyboardEvent("keydown",{key:"b"})),window.dispatchEvent(new KeyboardEvent("keyup",{key:"b"})))});const e=()=>{n.dataset.action==="fire"&&(qr=!1),n.dataset.action==="interact"&&(ai=!1)};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e),n.addEventListener("pointerleave",e)})}function Zd(n){const e=I.movePad.getBoundingClientRect(),t=n.clientX-(e.left+e.width/2),i=n.clientY-(e.top+e.height/2),s=e.width*.34,r=Math.hypot(t,i),a=r>s?s/r:1,o=t*a,l=i*a;I.moveThumb.style.transform=`translate(calc(-50% + ${o}px), calc(-50% + ${l}px))`,wo.set(o/s,l/s)}function Jd(){Ic=null,wo.set(0,0),I.moveThumb.style.transform="translate(-50%,-50%)"}function aM(n){if(Ll+=n,!(Ll<.12)){if(Ll=0,en()){const e=Je.type==="training"?zs:cn.ally,t=Je.type==="training"?Je.targets:cn.enemy;I.attackScore.textContent=It==="attack"?e:t,I.defendScore.textContent=It==="attack"?t:e,Je.type==="training"?I.roundClock.textContent="∞":I.roundClock.textContent=`${Math.floor(ws/60)}:${String(Math.ceil(ws)%60).padStart(2,"0")}`,I.roundPhase.textContent=Bi.name.toUpperCase()}else I.attackScore.textContent=mi.attack,I.defendScore.textContent=mi.defend;if(en()||(Ze==="preparation"?(I.roundClock.textContent=String(Math.max(0,Math.ceil(Pn))).padStart(2,"0"),I.roundPhase.textContent="PREPARAÇÃO"):Ze==="live"?(I.roundClock.textContent=String(Math.max(0,Math.ceil(Pn))).padStart(2,"0"),I.roundPhase.textContent="ROUND EM ANDAMENTO"):Ze==="planted"?(I.roundClock.textContent=String(Math.max(0,Math.ceil(Fs))).padStart(2,"0"),I.roundPhase.textContent="SPIKE ATIVA"):Ze==="post"&&(I.roundClock.textContent=String(Math.max(0,Math.ceil(is))).padStart(2,"0"),I.roundPhase.textContent="FIM DO ROUND",I.roundCountdown.textContent=Mt?`PRÓXIMO ROUND EM ${Math.ceil(is)}`:"")),Mt&&ri>0&&(ri=Math.max(0,ri-.12),document.getElementById("ability-cooldown").textContent=ri>0?`${Math.ceil(ri)}S`:"PRONTA"),Ns){if(Po-=.12,Po<=0){Ns=!1;const e=Math.min(wt.magazine-li,zi);li+=e,zi-=e,Gt("CARREGADOR COMPLETO")}as()}oo>0&&(oo-=.12,oo<=0&&I.toast.classList.remove("visible")),Mt&&va();for(const e of vt){const t=document.querySelector(`[data-actor="${e.agent.id}"]`);if(t){t.classList.toggle("dead",!e.alive);const i=t.querySelector(".rail-health");i&&(i.textContent=e.alive?Math.ceil(e.hp):"×")}}}}const Nl=(n,e,t,i)=>e+(n-e)*Math.exp(-t*i);location.search.includes("debug")&&(window.__strike={respawnAll:()=>vt.filter(n=>!n.alive).forEach(gh),snapshot:()=>({matchActive:Mt,phase:Ze,mode:Bi.id,round:Bn,teamWins:dn,teamKills:cn,trainingKills:zs,armsLevel:ss,weapon:wt.id,alive:vt.filter(n=>n.alive).length,enemies:vt.filter(n=>n.side!==pt?.side).length}),killEnemies:(n=99)=>{vt.filter(e=>e.alive&&e.side!==pt.side).slice(0,n).forEach(e=>oi(e,999,pt))},killTeam:(n=99)=>{vt.filter(e=>e.alive&&e.side===pt.side&&!e.isPlayer).slice(0,n).forEach(e=>oi(e,999,vt.find(t=>t.side!==pt.side)))},skipBuy:()=>{Pn=.1},ability:()=>{ri=0,hu()},top:()=>{$e.position.set(0,95,.1),$e.rotation.set(-Math.PI/2,0,0),zn.fog=null}});const Kt={fov:0,shake:0,timers:[],flash:0},Qd={dash:{fov:26,shake:.25,kanji:"疾風",flash:.28},slow:{fov:-8,shake:.35,kanji:"領域",flash:.4},heal:{fov:-6,shake:.08,kanji:"再生",flash:.3},slash:{fov:14,shake:.6,kanji:"斬撃",flash:.5},spin:{fov:18,shake:.7,kanji:"旋風",flash:.45},beam:{fov:-14,shake:.85,kanji:"極光",flash:.6}};function oM(n,e,t){const i=Qd[n.kind]??Qd.dash,s=qt.reduceMotion,r=n.color;Kt.fov=s?0:i.fov,Kt.shake=s?0:i.shake,Kt.flash=i.flash*(s?.4:1);const a=document.getElementById("special-banner");a&&(a.style.setProperty("--special",`#${new Fe(r).getHexString()}`),a.querySelector(".special-kanji").textContent=i.kanji,a.querySelector(".special-name").textContent=n.ability.toUpperCase(),a.classList.remove("play"),a.offsetWidth,a.classList.add("play"));const o=e.clone().setY(.05),l=(c,u)=>Kt.timers.push({time:c,fn:u});Qt.ring(o.clone(),r,3.2,.35),Qt.burst(e.clone().setY(1.1),r,26,2.4),l(.12,()=>{Qt.ring(o.clone(),r,2.2,.3),Zt.sfx("ability-slash")}),l(.22,()=>{for(let c=0;c<3;c++)Qt.ring(o.clone().addScaledVector(t,c*1.6),r,2.5+c*1.3,.5+c*.1);Qt.burst(e.clone().setY(1.2).addScaledVector(t,1.5),r,40,5),Kt.shake=Math.max(Kt.shake,i.shake*1.3),ts.kick("ability",1)}),l(.5,()=>{Qt.ring(o.clone(),r,6+i.shake*4,.8),Qt.burst(o.clone().setY(.4),r,30,3.2)}),l(.85,()=>Qt.burst(e.clone().setY(2),r,16,1.6))}function lM(n){for(const s of Kt.timers)s.time-=n;const e=Kt.timers.filter(s=>s.time<=0);e.length&&(Kt.timers=Kt.timers.filter(s=>s.time>0),e.forEach(s=>s.fn())),Kt.fov=Nl(Kt.fov,0,5,n),Kt.shake=Nl(Kt.shake,0,6,n);const t=74+Kt.fov;Math.abs($e.fov-t)>.05&&($e.fov=t,$e.updateProjectionMatrix());const i=document.getElementById("special-flash");i&&(Kt.flash=Nl(Kt.flash,0,7,n),i.style.opacity=Kt.flash>.01?Kt.flash.toFixed(3):"0")}function cM(n){lM(n),Qt.update(n),Kn?.update(n);for(const e of vt){if(!e.character)continue;const t=Math.hypot(e.mesh.position.x-e.lastPos.x,e.mesh.position.z-e.lastPos.z)/Math.max(n,.001);e.lastPos.copy(e.mesh.position),e.character.update(n,{speed:Math.min(t,9),aiming:e.aimingUntil>wn,alive:e.alive,slowed:wn<e.slowedUntil,dashing:wn<e.dashUntil}),!e.alive&&!e.isPlayer&&(e.mesh.visible=!e.character.isDeathFinished)}}function Mh(){requestAnimationFrame(Mh);const n=Math.min(Vd.getDelta(),.04);if(kx(n),!Mt){const i=Vd.elapsedTime*.075;$e.position.set(Math.sin(i)*2.4,2.2+Math.sin(i*.65)*.16,20+Math.cos(i)*.7),$e.lookAt(0,1.4,0)}if(Mt&&!jt){if(wn+=n,Ze==="buy")Pn-=n,Pn<=0&&(Ze="live",Pn=95,Qr(!1),Er("COMBATE",1.1));else if(Ze==="preparation")Pn-=n,Pn<=0&&(Pn=95,Ze="live",ns&&(ns.isSpikeCarrier=!0),Er("COMBATE",1.1));else if(Ze==="post")is-=n,is<=0&&!da&&(da=!0,cu()||Bn>=Je.maxRounds?pu():(Bn++,mh()));else if(Ze==="live"||Ze==="planted"){if(Jx(n),qr&&Oi<=0&&Vc(),Qx(n),Zx(n),en())qx(n);else if(Ze==="live"){Pn-=n,Pn<=0&&Ss("defend","TEMPO ESGOTADO · SPIKE NÃO PLANTADA");const i=vt.filter(r=>r.side==="attack"&&r.alive).length,s=vt.filter(r=>r.side==="defend"&&r.alive).length;i===0?Ss("defend","EQUIPE TR ELIMINADA"):s===0&&Ss("attack","EQUIPE CT ELIMINADA")}else if(Ze==="planted"){Fs-=n;const i=vt.filter(s=>s.side==="defend"&&s.alive).length;Fs<=0?Ss("attack","SPIKE DETONADA · VITÓRIA TR"):i===0&&Ss("attack","SPIKE ARMADA · CTs ELIMINADOS")}}Oi=Math.max(0,Oi-n),pt?.alive&&pt.armor!==Bs&&(Bs=pt.armor),aM(n)}cM(n),Zt.setListener($e);const e=Kt.shake,t=$e.position.clone();e>.01&&Mt&&$e.position.add(new N((Math.random()-.5)*.09*e,(Math.random()-.5)*.09*e,0)),ts.render(n),e>.01&&Mt&&$e.position.copy(t)}function uM(){Go(Jn),$e.position.set(0,2.2,20),$e.lookAt(0,1.4,0)}function dM(){yx(),bx(e=>{Zt.setVolumes({master:e.master,sfx:e.sfx,music:e.music}),Zt.setEnabled(!e.muted),ts.setReducedMotion(e.reduceMotion),Qt.setReducedMotion(e.reduceMotion),Kn?.setReducedMotion(e.reduceMotion)});const n=(e,t,i,s=1)=>{const r=document.getElementById(e),a=document.getElementById(`${e}-out`),o=()=>{a&&(a.textContent=`${Math.round(qt[t]*100)}%`)};i==="check"?r.checked=qt[t]:i==="range"?r.value=String(Math.round(qt[t]*100)):r.value=qt[t],o(),r.addEventListener("input",()=>{const l=i==="check"?r.checked:i==="range"?Number(r.value)/100:r.value;Ex(t,l),o()})};n("set-master","master","range"),n("set-muted","muted","check"),n("set-reduce-motion","reduceMotion","check"),n("set-high-contrast","highContrast","check"),n("set-colorblind","colorblind","select"),n("set-ui-scale","uiScale","range"),n("set-crosshair-color","crosshairColor","select"),n("set-crosshair-size","crosshairSize","range"),eh()}dM();Fx();zx();du();Nx();Lo("play");rM();I.mapSelect.value=Jn.id;uM();Mh();
