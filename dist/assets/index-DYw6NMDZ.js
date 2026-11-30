(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const jl="180",$d=0,Mc=1,Kd=2,Vu=1,Hu=2,fi=3,Bi=0,vn=1,Zt=2,_i=0,Ws=1,Jn=2,Sc=3,yc=4,jd=5,Qi=100,Zd=101,Jd=102,Qd=103,ef=104,tf=200,nf=201,sf=202,rf=203,Go=204,Wo=205,af=206,of=207,lf=208,cf=209,uf=210,df=211,ff=212,hf=213,pf=214,Xo=0,qo=1,Yo=2,qs=3,$o=4,Ko=5,jo=6,Zo=7,Gu=0,mf=1,gf=2,Ni=0,Wu=1,Xu=2,qu=3,Xa=4,Yu=5,$u=6,Ku=7,ju=300,Ys=301,$s=302,Jo=303,Qo=304,qa=306,el=1e3,is=1001,tl=1002,xn=1003,_f=1004,qr=1005,ei=1006,so=1007,ss=1008,si=1009,Zu=1010,Ju=1011,br=1012,Zl=1013,ds=1014,pi=1015,ni=1016,Jl=1017,Ql=1018,wr=1020,Qu=35902,ed=35899,td=1021,nd=1022,Fn=1023,Ar=1026,Rr=1027,id=1028,ec=1029,sd=1030,tc=1031,nc=1033,ya=33776,Ea=33777,Ta=33778,ba=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37808,ul=37809,dl=37810,fl=37811,hl=37812,pl=37813,ml=37814,gl=37815,_l=37816,vl=37817,xl=37818,Ml=37819,Sl=37820,yl=37821,El=36492,Tl=36494,bl=36495,wl=36283,Al=36284,Rl=36285,Cl=36286,vf=3200,xf=3201,rd=0,Mf=1,Di="",gn="srgb",Ks="srgb-linear",Na="linear",gt="srgb",Ms=7680,Ec=519,Sf=512,yf=513,Ef=514,ad=515,Tf=516,bf=517,wf=518,Af=519,Pl=35044,ro=35048,Tc="300 es",ti=2e3,Fa=2001;class er{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bc=1234567;const Sr=Math.PI/180,Cr=180/Math.PI;function vi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function ic(n,e){return(n%e+e)%e}function Rf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Cf(n,e,t){return n!==e?(t-n)/(e-n):0}function yr(n,e,t){return(1-t)*n+t*e}function Pf(n,e,t,i){return yr(n,e,1-Math.exp(-t*i))}function Lf(n,e=1){return e-Math.abs(ic(n,e*2)-e)}function Df(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function If(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Uf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Nf(n,e){return n+Math.random()*(e-n)}function Ff(n){return n*(.5-Math.random())}function Of(n){n!==void 0&&(bc=n);let e=bc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bf(n){return n*Sr}function zf(n){return n*Cr}function kf(n){return(n&n-1)===0&&n!==0}function Vf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gf(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const sc={DEG2RAD:Sr,RAD2DEG:Cr,generateUUID:vi,clamp:ot,euclideanModulo:ic,mapLinear:Rf,inverseLerp:Cf,lerp:yr,damp:Pf,pingpong:Lf,smoothstep:Df,smootherstep:If,randInt:Uf,randFloat:Nf,randFloatSpread:Ff,seededRandom:Of,degToRad:Bf,radToDeg:zf,isPowerOfTwo:kf,ceilPowerOfTwo:Vf,floorPowerOfTwo:Hf,setQuaternionFromProperEuler:Gf,normalize:_t,denormalize:Gn};class Fe{constructor(e=0,t=0){Fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zr{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3];const h=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==h||c!==p||u!==g){let m=1-o;const f=l*h+c*p+u*g+d*x,C=f>=0?1:-1,P=1-f*f;if(P>Number.EPSILON){const U=Math.sqrt(P),D=Math.atan2(U,f*C);m=Math.sin(m*D)/U,o=Math.sin(o*D)/U}const E=o*C;if(l=l*m+h*E,c=c*m+p*E,u=u*m+g*E,d=d*m+x*E,m===1-o){const U=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=U,c*=U,u*=U,d*=U}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*p-c*h,e[t+1]=l*g+u*h+c*d-o*p,e[t+2]=c*g+u*p+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ao.copy(this).projectOnVector(e),this.sub(ao)}reflect(e){return this.sub(ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ao=new I,wc=new zr;class Qe{constructor(e,t,i,s,r,a,o,l,c){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],g=i[8],x=s[0],m=s[3],f=s[6],C=s[1],P=s[4],E=s[7],U=s[2],D=s[5],F=s[8];return r[0]=a*x+o*C+l*U,r[3]=a*m+o*P+l*D,r[6]=a*f+o*E+l*F,r[1]=c*x+u*C+d*U,r[4]=c*m+u*P+d*D,r[7]=c*f+u*E+d*F,r[2]=h*x+p*C+g*U,r[5]=h*m+p*P+g*D,r[8]=h*f+p*E+g*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,g=t*d+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oo.makeScale(e,t)),this}rotate(e){return this.premultiply(oo.makeRotation(-e)),this}translate(e,t){return this.premultiply(oo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oo=new Qe;function od(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wf(){const n=Oa("canvas");return n.style.display="block",n}const Ac={};function Pr(n){n in Ac||(Ac[n]=!0,console.warn(n))}function Xf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Rc=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){const n={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ks]:{primaries:e,whitePoint:i,transfer:Na,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}const dt=qf();function xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ss;class Yf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ss===void 0&&(Ss=Oa("canvas")),Ss.width=e.width,Ss.height=e.height;const s=Ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ss}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Oa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xi(t[i]/255)*255):t[i]=xi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $f=0;class rc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lo(s[a].image)):r.push(lo(s[a]))}else r=lo(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function lo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kf=0;const co=new I;class cn extends er{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,i=is,s=is,r=ei,a=ss,o=Fn,l=si,c=cn.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=vi(),this.name="",this.source=new rc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(co).x}get height(){return this.source.getSize(co).y}get depth(){return this.source.getSize(co).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case el:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case el:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=ju;cn.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,i=0,s=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(c+1)/2,E=(p+1)/2,U=(f+1)/2,D=(u+h)/4,F=(d+x)/4,O=(g+m)/4;return P>E&&P>U?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=D/i,r=F/i):E>U?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=D/s,r=O/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=F/r,s=O/r),this.set(i,s,r,t),this}let C=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(C)<.001&&(C=1),this.x=(m-g)/C,this.y=(d-x)/C,this.z=(h-u)/C,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jf extends er{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new cn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new rc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends jf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ld extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zf extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kr{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yr.copy(i.boundingBox)),Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),$r.subVectors(this.max,rr),ys.subVectors(e.a,rr),Es.subVectors(e.b,rr),Ts.subVectors(e.c,rr),bi.subVectors(Es,ys),wi.subVectors(Ts,Es),Gi.subVectors(ys,Ts);let t=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Gi.z,Gi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Gi.z,0,-Gi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Gi.y,Gi.x,0];return!uo(t,ys,Es,Ts,$r)||(t=[1,0,0,0,1,0,0,0,1],!uo(t,ys,Es,Ts,$r))?!1:(Kr.crossVectors(bi,wi),t=[Kr.x,Kr.y,Kr.z],uo(t,ys,Es,Ts,$r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const oi=[new I,new I,new I,new I,new I,new I,new I,new I],kn=new I,Yr=new kr,ys=new I,Es=new I,Ts=new I,bi=new I,wi=new I,Gi=new I,rr=new I,$r=new I,Kr=new I,Wi=new I;function uo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Wi.fromArray(n,r);const o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),u=i.dot(Wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Jf=new kr,ar=new I,fo=new I;class Ya{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Jf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);const t=ar.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ar,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(fo)),this.expandByPoint(ar.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const li=new I,ho=new I,jr=new I,Ai=new I,po=new I,Zr=new I,mo=new I;class ac{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ho.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(ho);const r=e.distanceTo(t)*.5,a=-this.direction.dot(jr),o=Ai.dot(this.direction),l=-Ai.dot(jr),c=Ai.lengthSq(),u=Math.abs(1-a*a);let d,h,p,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){const x=1/u;d*=x,h*=x,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ho).addScaledVector(jr,h),p}intersectSphere(e,t){li.subVectors(e.center,this.origin);const i=li.dot(this.direction),s=li.dot(li)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,i,s,r){po.subVectors(t,e),Zr.subVectors(i,e),mo.crossVectors(po,Zr);let a=this.direction.dot(mo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ai.subVectors(this.origin,e);const l=o*this.direction.dot(Zr.crossVectors(Ai,Zr));if(l<0)return null;const c=o*this.direction.dot(po.cross(Ai));if(c<0||l+c>a)return null;const u=-o*Ai.dot(mo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,t,i,s,r,a,o,l,c,u,d,h,p,g,x,m){At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,p,g,x,m)}set(e,t,i,s,r,a,o,l,c,u,d,h,p,g,x,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,p=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,p=l*d,g=c*u,x=c*d;t[0]=h+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,p=l*d,g=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,p=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+g,t[10]=h-x*d}else if(e.order==="XZY"){const h=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qf,e,eh)}lookAt(e,t,i){const s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Ri.crossVectors(i,En),Ri.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ri.crossVectors(i,En)),Ri.normalize(),Jr.crossVectors(En,Ri),s[0]=Ri.x,s[4]=Jr.x,s[8]=En.x,s[1]=Ri.y,s[5]=Jr.y,s[9]=En.y,s[2]=Ri.z,s[6]=Jr.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],C=i[3],P=i[7],E=i[11],U=i[15],D=s[0],F=s[4],O=s[8],M=s[12],v=s[1],N=s[5],V=s[9],X=s[13],ne=s[2],j=s[6],ie=s[10],le=s[14],J=s[3],he=s[7],T=s[11],$=s[15];return r[0]=a*D+o*v+l*ne+c*J,r[4]=a*F+o*N+l*j+c*he,r[8]=a*O+o*V+l*ie+c*T,r[12]=a*M+o*X+l*le+c*$,r[1]=u*D+d*v+h*ne+p*J,r[5]=u*F+d*N+h*j+p*he,r[9]=u*O+d*V+h*ie+p*T,r[13]=u*M+d*X+h*le+p*$,r[2]=g*D+x*v+m*ne+f*J,r[6]=g*F+x*N+m*j+f*he,r[10]=g*O+x*V+m*ie+f*T,r[14]=g*M+x*X+m*le+f*$,r[3]=C*D+P*v+E*ne+U*J,r[7]=C*F+P*N+E*j+U*he,r[11]=C*O+P*V+E*ie+U*T,r[15]=C*M+P*X+E*le+U*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*d-s*c*d-r*o*h+i*c*h+s*o*p-i*l*p)+x*(+t*l*p-t*c*h+r*a*h-s*a*p+s*c*u-r*l*u)+m*(+t*c*d-t*o*p-r*a*d+i*a*p+r*o*u-i*c*u)+f*(-s*o*u-t*l*d+t*o*h+s*a*d-i*a*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],C=d*m*c-x*h*c+x*l*p-o*m*p-d*l*f+o*h*f,P=g*h*c-u*m*c-g*l*p+a*m*p+u*l*f-a*h*f,E=u*x*c-g*d*c+g*o*p-a*x*p-u*o*f+a*d*f,U=g*d*l-u*x*l-g*o*h+a*x*h+u*o*m-a*d*m,D=t*C+i*P+s*E+r*U;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/D;return e[0]=C*F,e[1]=(x*h*r-d*m*r-x*s*p+i*m*p+d*s*f-i*h*f)*F,e[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*f+i*l*f)*F,e[3]=(d*l*r-o*h*r-d*s*c+i*h*c+o*s*p-i*l*p)*F,e[4]=P*F,e[5]=(u*m*r-g*h*r+g*s*p-t*m*p-u*s*f+t*h*f)*F,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*F,e[7]=(a*h*r-u*l*r+u*s*c-t*h*c-a*s*p+t*l*p)*F,e[8]=E*F,e[9]=(g*d*r-u*x*r-g*i*p+t*x*p+u*i*f-t*d*f)*F,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*f+t*o*f)*F,e[11]=(u*o*r-a*d*r-u*i*c+t*d*c+a*i*p-t*o*p)*F,e[12]=U*F,e[13]=(u*x*s-g*d*s+g*i*h-t*x*h-u*i*m+t*d*m)*F,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*m-t*o*m)*F,e[15]=(a*d*s-u*o*s+u*i*l-t*d*l-a*i*h+t*o*h)*F,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,g=r*d,x=a*u,m=a*d,f=o*d,C=l*c,P=l*u,E=l*d,U=i.x,D=i.y,F=i.z;return s[0]=(1-(x+f))*U,s[1]=(p+E)*U,s[2]=(g-P)*U,s[3]=0,s[4]=(p-E)*D,s[5]=(1-(h+f))*D,s[6]=(m+C)*D,s[7]=0,s[8]=(g+P)*F,s[9]=(m-C)*F,s[10]=(1-(h+x))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=bs.set(s[0],s[1],s[2]).length();const a=bs.set(s[4],s[5],s[6]).length(),o=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);const c=1/r,u=1/a,d=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,t.setFromRotationMatrix(Vn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ti,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ti)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Fa)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ti,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ti)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Fa)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const bs=new I,Vn=new At,Qf=new I(0,0,0),eh=new I(1,1,1),Ri=new I,Jr=new I,En=new I,Pc=new At,Lc=new zr;class ri{constructor(e=0,t=0,i=0,s=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lc.setFromEuler(this),this.setFromQuaternion(Lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class oc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let th=0;const Dc=new I,ws=new zr,ci=new At,Qr=new I,or=new I,nh=new I,ih=new zr,Ic=new I(1,0,0),Uc=new I(0,1,0),Nc=new I(0,0,1),Fc={type:"added"},sh={type:"removed"},As={type:"childadded",child:null},go={type:"childremoved",child:null};class qt extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new I,t=new ri,i=new zr,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new Qe}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(Ic,e)}rotateY(e){return this.rotateOnAxis(Uc,e)}rotateZ(e){return this.rotateOnAxis(Nc,e)}translateOnAxis(e,t){return Dc.copy(e).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ic,e)}translateY(e){return this.translateOnAxis(Uc,e)}translateZ(e){return this.translateOnAxis(Nc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qr.copy(e):Qr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(or,Qr,this.up):ci.lookAt(Qr,or,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(ci),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fc),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sh),go.child=e,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fc),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,nh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,ih,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}qt.DEFAULT_UP=new I(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new I,ui=new I,_o=new I,di=new I,Rs=new I,Cs=new I,Oc=new I,vo=new I,xo=new I,Mo=new I,So=new Mt,yo=new Mt,Eo=new Mt;class Un{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hn.subVectors(e,t),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hn.subVectors(s,t),ui.subVectors(i,t),_o.subVectors(e,t);const a=Hn.dot(Hn),o=Hn.dot(ui),l=Hn.dot(_o),c=ui.dot(ui),u=ui.dot(_o),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,p=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return So.setScalar(0),yo.setScalar(0),Eo.setScalar(0),So.fromBufferAttribute(e,t),yo.fromBufferAttribute(e,i),Eo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(So,r.x),a.addScaledVector(yo,r.y),a.addScaledVector(Eo,r.z),a}static isFrontFacing(e,t,i,s){return Hn.subVectors(i,t),ui.subVectors(e,t),Hn.cross(ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Hn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Un.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Rs.subVectors(s,i),Cs.subVectors(r,i),vo.subVectors(e,i);const l=Rs.dot(vo),c=Cs.dot(vo);if(l<=0&&c<=0)return t.copy(i);xo.subVectors(e,s);const u=Rs.dot(xo),d=Cs.dot(xo);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Rs,a);Mo.subVectors(e,r);const p=Rs.dot(Mo),g=Cs.dot(Mo);if(g>=0&&p<=g)return t.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Cs,o);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Oc.subVectors(r,s),o=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(Oc,o);const f=1/(m+x+h);return a=x*f,o=h*f,t.copy(i).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},ea={h:0,s:0,l:0};function To(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Be{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=ic(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=To(a,r,e+1/3),this.g=To(a,r,e),this.b=To(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){const i=cd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return dt.workingToColorSpace(on.copy(this),e),Math.round(ot(on.r*255,0,255))*65536+Math.round(ot(on.g*255,0,255))*256+Math.round(ot(on.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(on.copy(this),t);const i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=gn){dt.workingToColorSpace(on.copy(this),e);const t=on.r,i=on.g,s=on.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(ea);const i=yr(Ci.h,ea.h,t),s=yr(Ci.s,ea.s,t),r=yr(Ci.l,ea.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Be;Be.NAMES=cd;let rh=0;class gs extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Ws,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Wo,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Go&&(i.blendSrc=this.blendSrc),this.blendDst!==Wo&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ii extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new I,ta=new Fe;let ah=0;class un{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ah++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pl,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pl&&(e.usage=this.usage),e}}class ud extends un{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class dd extends un{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class St extends un{constructor(e,t,i){super(new Float32Array(e),t,i)}}let oh=0;const Dn=new At,bo=new qt,Ps=new I,Tn=new kr,lr=new kr,jt=new I;class Yt extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(od(e)?dd:ud)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,i){return Dn.makeTranslation(e,t,i),this.applyMatrix4(Dn),this}scale(e,t,i){return Dn.makeScale(e,t,i),this.applyMatrix4(Dn),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ya);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(Tn.min,lr.min),Tn.expandByPoint(jt),jt.addVectors(Tn.max,lr.max),Tn.expandByPoint(jt)):(Tn.expandByPoint(lr.min),Tn.expandByPoint(lr.max))}Tn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)jt.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(e,c),jt.add(Ps)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let O=0;O<i.count;O++)o[O]=new I,l[O]=new I;const c=new I,u=new I,d=new I,h=new Fe,p=new Fe,g=new Fe,x=new I,m=new I;function f(O,M,v){c.fromBufferAttribute(i,O),u.fromBufferAttribute(i,M),d.fromBufferAttribute(i,v),h.fromBufferAttribute(r,O),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),u.sub(c),d.sub(c),p.sub(h),g.sub(h);const N=1/(p.x*g.y-g.x*p.y);isFinite(N)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(N),o[O].add(x),o[M].add(x),o[v].add(x),l[O].add(m),l[M].add(m),l[v].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let O=0,M=C.length;O<M;++O){const v=C[O],N=v.start,V=v.count;for(let X=N,ne=N+V;X<ne;X+=3)f(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const P=new I,E=new I,U=new I,D=new I;function F(O){U.fromBufferAttribute(s,O),D.copy(U);const M=o[O];P.copy(M),P.sub(U.multiplyScalar(U.dot(M))).normalize(),E.crossVectors(D,M);const N=E.dot(l[O])<0?-1:1;a.setXYZW(O,P.x,P.y,P.z,N)}for(let O=0,M=C.length;O<M;++O){const v=C[O],N=v.start,V=v.count;for(let X=N,ne=N+V;X<ne;X+=3)F(e.getX(X+0)),F(e.getX(X+1)),F(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,d=new I;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let f=0;f<u;f++)h[g++]=c[p++]}return new un(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bc=new At,Xi=new ac,na=new Ya,zc=new I,ia=new I,sa=new I,ra=new I,wo=new I,aa=new I,kc=new I,oa=new I;class xe extends qt{constructor(e=new Yt,t=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(wo.fromBufferAttribute(d,e),a?aa.addScaledVector(wo,u):aa.addScaledVector(wo.sub(t),u))}t.add(aa)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(na.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(na,zc)===null||Xi.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(Bc.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Bc),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],f=a[m.materialIndex],C=Math.max(m.start,p.start),P=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let E=C,U=P;E<U;E+=3){const D=o.getX(E),F=o.getX(E+1),O=o.getX(E+2);s=la(this,f,e,i,c,u,d,D,F,O),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const C=o.getX(m),P=o.getX(m+1),E=o.getX(m+2);s=la(this,a,e,i,c,u,d,C,P,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],f=a[m.materialIndex],C=Math.max(m.start,p.start),P=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let E=C,U=P;E<U;E+=3){const D=E,F=E+1,O=E+2;s=la(this,f,e,i,c,u,d,D,F,O),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const C=m,P=m+1,E=m+2;s=la(this,a,e,i,c,u,d,C,P,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function lh(n,e,t,i,s,r,a,o){let l;if(e.side===vn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Bi,o),l===null)return null;oa.copy(o),oa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(oa);return c<t.near||c>t.far?null:{distance:c,point:oa.clone(),object:n}}function la(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ia),n.getVertexPosition(l,sa),n.getVertexPosition(c,ra);const u=lh(n,e,t,i,ia,sa,ra,kc);if(u){const d=new I;Un.getBarycoord(kc,ia,sa,ra,d),s&&(u.uv=Un.getInterpolatedAttribute(s,o,l,c,d,new Fe)),r&&(u.uv1=Un.getInterpolatedAttribute(r,o,l,c,d,new Fe)),a&&(u.normal=Un.getInterpolatedAttribute(a,o,l,c,d,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new I,materialIndex:0};Un.getNormal(ia,sa,ra,h.normal),u.face=h,u.barycoord=d}return u}class bt extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2));function g(x,m,f,C,P,E,U,D,F,O,M){const v=E/F,N=U/O,V=E/2,X=U/2,ne=D/2,j=F+1,ie=O+1;let le=0,J=0;const he=new I;for(let T=0;T<ie;T++){const $=T*N-X;for(let ae=0;ae<j;ae++){const be=ae*v-V;he[x]=be*C,he[m]=$*P,he[f]=ne,c.push(he.x,he.y,he.z),he[x]=0,he[m]=0,he[f]=D>0?1:-1,u.push(he.x,he.y,he.z),d.push(ae/F),d.push(1-T/O),le+=1}}for(let T=0;T<O;T++)for(let $=0;$<F;$++){const ae=h+$+j*T,be=h+$+j*(T+1),Te=h+($+1)+j*(T+1),Le=h+($+1)+j*T;l.push(ae,be,Le),l.push(be,Te,Le),J+=6}o.addGroup(p,J,M),p+=J,h+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function js(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function pn(n){const e={};for(let t=0;t<n.length;t++){const i=js(n[t]);for(const s in i)e[s]=i[s]}return e}function ch(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const Lr={clone:js,merge:pn};var uh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uh,this.fragmentShader=dh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=ch(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class hd extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new I,Vc=new Fe,Hc=new Fe;class _n extends hd{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Vc,Hc),t.subVectors(Hc,Vc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ls=-90,Ds=1;class fh extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(Ls,Ds,e,t);s.layers=this.layers,this.add(s);const r=new _n(Ls,Ds,e,t);r.layers=this.layers,this.add(r);const a=new _n(Ls,Ds,e,t);a.layers=this.layers,this.add(a);const o=new _n(Ls,Ds,e,t);o.layers=this.layers,this.add(o);const l=new _n(Ls,Ds,e,t);l.layers=this.layers,this.add(l);const c=new _n(Ls,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class pd extends cn{constructor(e=[],t=Ys,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hh extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new pd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bt(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:_i});r.uniforms.tEquirect.value=t;const a=new xe(s,r),o=t.minFilter;return t.minFilter===ss&&(t.minFilter=ei),new fh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class On extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ph={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ph)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new On;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class lc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=i}clone(){return new lc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ll extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pl,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new I;class Ba{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ba(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class za extends gs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Is;const cr=new I,Us=new I,Ns=new I,Fs=new Fe,ur=new Fe,md=new At,ca=new I,dr=new I,ua=new I,Gc=new Fe,Ro=new Fe,Wc=new Fe;class Dl extends qt{constructor(e=new za){if(super(),this.isSprite=!0,this.type="Sprite",Is===void 0){Is=new Yt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new mh(t,5);Is.setIndex([0,1,2,0,2,3]),Is.setAttribute("position",new Ba(i,3,0,!1)),Is.setAttribute("uv",new Ba(i,2,3,!1))}this.geometry=Is,this.material=e,this.center=new Fe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Ns.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;da(ca.set(-.5,-.5,0),Ns,a,Us,s,r),da(dr.set(.5,-.5,0),Ns,a,Us,s,r),da(ua.set(.5,.5,0),Ns,a,Us,s,r),Gc.set(0,0),Ro.set(1,0),Wc.set(1,1);let o=e.ray.intersectTriangle(ca,dr,ua,!1,cr);if(o===null&&(da(dr.set(-.5,.5,0),Ns,a,Us,s,r),Ro.set(0,1),o=e.ray.intersectTriangle(ca,ua,dr,!1,cr),o===null))return;const l=e.ray.origin.distanceTo(cr);l<e.near||l>e.far||t.push({distance:l,point:cr.clone(),uv:Un.getInterpolation(cr,ca,dr,ua,Gc,Ro,Wc,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function da(n,e,t,i,s,r){Fs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ur.x=r*Fs.x-s*Fs.y,ur.y=s*Fs.x+r*Fs.y):ur.copy(Fs),n.copy(e),n.x+=ur.x,n.y+=ur.y,n.applyMatrix4(md)}class gh extends cn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=xn,u=xn,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Co=new I,_h=new I,vh=new Qe;class Zi{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Co.subVectors(i,t).cross(_h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Co),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||vh.getNormalMatrix(e),s=this.coplanarPoint(Co).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new Ya,xh=new Fe(.5,.5),fa=new I;class cc{constructor(e=new Zi,t=new Zi,i=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],C=r[12],P=r[13],E=r[14],U=r[15];if(s[0].setComponents(c-a,p-u,f-g,U-C).normalize(),s[1].setComponents(c+a,p+u,f+g,U+C).normalize(),s[2].setComponents(c+o,p+d,f+x,U+P).normalize(),s[3].setComponents(c-o,p-d,f-x,U-P).normalize(),i)s[4].setComponents(l,h,m,E).normalize(),s[5].setComponents(c-l,p-h,f-m,U-E).normalize();else if(s[4].setComponents(c-l,p-h,f-m,U-E).normalize(),t===ti)s[5].setComponents(c+l,p+h,f+m,U+E).normalize();else if(t===Fa)s[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);const t=xh.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gd extends gs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xc=new At,Il=new ac,ha=new Ya,pa=new I;class _d extends qt{constructor(e=new Yt,t=new gd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,e.ray.intersectsSphere(ha)===!1)return;Xc.copy(s).invert(),Il.copy(e.ray).applyMatrix4(Xc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=h,x=p;g<x;g++){const m=c.getX(g);pa.fromBufferAttribute(d,m),qc(pa,m,l,s,e,t,this)}}else{const h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=h,x=p;g<x;g++)pa.fromBufferAttribute(d,g),qc(pa,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function qc(n,e,t,i,s,r,a){const o=Il.distanceSqToPoint(n);if(o<t){const l=new I;Il.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class vd extends cn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xd extends cn{constructor(e,t,i=ds,s,r,a,o=xn,l=xn,c,u=Ar,d=1){if(u!==Ar&&u!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Md extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mi extends Yt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,p=2*d+h,g=i*2+r,x=s+1,m=new I,f=new I;for(let C=0;C<=g;C++){let P=0,E=0,U=0,D=0;if(C<=i){const M=C/i,v=M*Math.PI/2;E=-u-e*Math.cos(v),U=e*Math.sin(v),D=-e*Math.cos(v),P=M*d}else if(C<=i+r){const M=(C-i)/r;E=-u+M*t,U=e,D=0,P=d+M*h}else{const M=(C-i-r)/i,v=M*Math.PI/2;E=u+e*Math.sin(v),U=e*Math.cos(v),D=e*Math.sin(v),P=d+h+M*d}const F=Math.max(0,Math.min(1,P/p));let O=0;C===0?O=.5/s:C===g&&(O=-.5/s);for(let M=0;M<=s;M++){const v=M/s,N=v*Math.PI*2,V=Math.sin(N),X=Math.cos(N);f.x=-U*X,f.y=E,f.z=U*V,o.push(f.x,f.y,f.z),m.set(-U*X,D,U*V),m.normalize(),l.push(m.x,m.y,m.z),c.push(v+O,F)}if(C>0){const M=(C-1)*x;for(let v=0;v<s;v++){const N=M+v,V=M+v+1,X=C*x+v,ne=C*x+v+1;a.push(N,V,X),a.push(V,ne,X)}}}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class An extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],p=[];let g=0;const x=[],m=i/2;let f=0;C(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(p,2));function C(){const E=new I,U=new I;let D=0;const F=(t-e)/i;for(let O=0;O<=r;O++){const M=[],v=O/r,N=v*(t-e)+e;for(let V=0;V<=s;V++){const X=V/s,ne=X*l+o,j=Math.sin(ne),ie=Math.cos(ne);U.x=N*j,U.y=-v*i+m,U.z=N*ie,d.push(U.x,U.y,U.z),E.set(j,F,ie).normalize(),h.push(E.x,E.y,E.z),p.push(X,1-v),M.push(g++)}x.push(M)}for(let O=0;O<s;O++)for(let M=0;M<r;M++){const v=x[M][O],N=x[M+1][O],V=x[M+1][O+1],X=x[M][O+1];(e>0||M!==0)&&(u.push(v,N,X),D+=3),(t>0||M!==r-1)&&(u.push(N,V,X),D+=3)}c.addGroup(f,D,0),f+=D}function P(E){const U=g,D=new Fe,F=new I;let O=0;const M=E===!0?e:t,v=E===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,m*v,0),h.push(0,v,0),p.push(.5,.5),g++;const N=g;for(let V=0;V<=s;V++){const ne=V/s*l+o,j=Math.cos(ne),ie=Math.sin(ne);F.x=M*ie,F.y=m*v,F.z=M*j,d.push(F.x,F.y,F.z),h.push(0,v,0),D.x=j*.5+.5,D.y=ie*.5*v+.5,p.push(D.x,D.y),g++}for(let V=0;V<s;V++){const X=U+V,ne=N+V;E===!0?u.push(ne,ne+1,X):u.push(ne+1,ne,X),O+=3}c.addGroup(f,O,E===!0?1:2),f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _s extends An{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new _s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rs extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<u;f++){const C=f*h-a;for(let P=0;P<c;P++){const E=P*d-r;g.push(E,-C,0),x.push(0,0,1),m.push(P/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let C=0;C<o;C++){const P=C+c*f,E=C+c*(f+1),U=C+1+c*(f+1),D=C+1+c*f;p.push(P,E,D),p.push(E,U,D)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.width,e.height,e.widthSegments,e.heightSegments)}}class $a extends Yt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let d=e;const h=(t-e)/s,p=new I,g=new Fe;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){const f=r+m/i*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let x=0;x<s;x++){const m=x*(i+1);for(let f=0;f<i;f++){const C=f+m,P=C,E=C+i+1,U=C+i+2,D=C+1;o.push(P,E,D),o.push(E,U,D)}}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class mi extends Yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new I,h=new I,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){const C=[],P=f/i;let E=0;f===0&&a===0?E=.5/t:f===i&&l===Math.PI&&(E=-.5/t);for(let U=0;U<=t;U++){const D=U/t;d.x=-e*Math.cos(s+D*r)*Math.sin(a+P*o),d.y=e*Math.cos(a+P*o),d.z=e*Math.sin(s+D*r)*Math.sin(a+P*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(D+E,1-P),C.push(c++)}u.push(C)}for(let f=0;f<i;f++)for(let C=0;C<t;C++){const P=u[f][C+1],E=u[f][C],U=u[f+1][C],D=u[f+1][C+1];(f!==0||a>0)&&p.push(P,E,D),(f!==i-1||l<Math.PI)&&p.push(E,U,D)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vr extends Yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new I,d=new I,h=new I;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const x=g/s*r,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,C=(s+1)*p+g;a.push(x,m,C),a.push(m,f,C)}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Mh extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Sh extends gs{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rd,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class yh extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Eh extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class uc extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ul extends uc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Po=new At,Yc=new I,$c=new I;class Sd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Yc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yc),$c.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($c),t.updateMatrixWorld(),Po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Kc=new At,fr=new I,Lo=new I;class Th extends Sd{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),fr.setFromMatrixPosition(e.matrixWorld),i.position.copy(fr),Lo.copy(i.position),Lo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Lo),i.updateMatrixWorld(),s.makeTranslation(-fr.x,-fr.y,-fr.z),Kc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc,i.coordinateSystem,i.reversedDepth)}}class yd extends uc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class dc extends hd{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bh extends Sd{constructor(){super(new dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nl extends uc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new bh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class wh extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Ed{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const jc=new At;class Ah{constructor(e,t,i=0,s=1/0){this.ray=new ac(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new oc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jc),this}intersectObject(e,t=!0,i=[]){return Fl(e,this,i,t),i.sort(Zc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Fl(e[s],this,i,t);return i.sort(Zc),i}}function Zc(n,e){return n.distance-e.distance}function Fl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Fl(r[a],e,t,!0)}}function Jc(n,e,t,i){const s=Rh(i);switch(t){case td:return n*e;case id:return n*e/s.components*s.byteLength;case ec:return n*e/s.components*s.byteLength;case sd:return n*e*2/s.components*s.byteLength;case tc:return n*e*2/s.components*s.byteLength;case nd:return n*e*3/s.components*s.byteLength;case Fn:return n*e*4/s.components*s.byteLength;case nc:return n*e*4/s.components*s.byteLength;case ya:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ta:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:case rl:return Math.max(n,16)*Math.max(e,8)/4;case nl:case sl:return Math.max(n,8)*Math.max(e,8)/2;case al:case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case El:case Tl:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Rl:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rh(n){switch(n){case si:case Zu:return{byteLength:1,components:1};case br:case Ju:case ni:return{byteLength:2,components:1};case Jl:case Ql:return{byteLength:2,components:4};case ds:case Zl:case pi:return{byteLength:4,components:1};case Qu:case ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jl);function Td(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ch(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){const g=d[h],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){const x=d[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ph=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lh=`#ifdef USE_ALPHAHASH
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
#endif`,Dh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ih=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fh=`#ifdef USE_AOMAP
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
#endif`,Oh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bh=`#ifdef USE_BATCHING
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
#endif`,zh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gh=`#ifdef USE_IRIDESCENCE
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
#endif`,Wh=`#ifdef USE_BUMPMAP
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
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qh=`#define PI 3.141592653589793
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tp=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sp=`uniform bool receiveShadow;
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
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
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
#endif`,Rp=`struct PhysicalMaterial {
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
}`,Cp=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pm=`float getShadowMask() {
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
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pm=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,jm=`#define NORMAL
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
}`,Zm=`#define PHONG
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
}`,Jm=`#define PHONG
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
}`,Qm=`#define STANDARD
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
}`,e0=`#define STANDARD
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
}`,t0=`#define TOON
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
}`,n0=`#define TOON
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
}`,i0=`uniform float size;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,a0=`uniform vec3 color;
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
}`,o0=`uniform float rotation;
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
}`,l0=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Ph,alphahash_pars_fragment:Lh,alphamap_fragment:Dh,alphamap_pars_fragment:Ih,alphatest_fragment:Uh,alphatest_pars_fragment:Nh,aomap_fragment:Fh,aomap_pars_fragment:Oh,batching_pars_vertex:Bh,batching_vertex:zh,begin_vertex:kh,beginnormal_vertex:Vh,bsdfs:Hh,iridescence_fragment:Gh,bumpmap_pars_fragment:Wh,clipping_planes_fragment:Xh,clipping_planes_pars_fragment:qh,clipping_planes_pars_vertex:Yh,clipping_planes_vertex:$h,color_fragment:Kh,color_pars_fragment:jh,color_pars_vertex:Zh,color_vertex:Jh,common:Qh,cube_uv_reflection_fragment:ep,defaultnormal_vertex:tp,displacementmap_pars_vertex:np,displacementmap_vertex:ip,emissivemap_fragment:sp,emissivemap_pars_fragment:rp,colorspace_fragment:ap,colorspace_pars_fragment:op,envmap_fragment:lp,envmap_common_pars_fragment:cp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:yp,envmap_vertex:fp,fog_vertex:hp,fog_pars_vertex:pp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:vp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:Mp,lights_pars_begin:Sp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Tp,lights_phong_fragment:bp,lights_phong_pars_fragment:wp,lights_physical_fragment:Ap,lights_physical_pars_fragment:Rp,lights_fragment_begin:Cp,lights_fragment_maps:Pp,lights_fragment_end:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Up,logdepthbuf_vertex:Np,map_fragment:Fp,map_pars_fragment:Op,map_particle_fragment:Bp,map_particle_pars_fragment:zp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Hp,morphcolor_vertex:Gp,morphnormal_vertex:Wp,morphtarget_pars_vertex:Xp,morphtarget_vertex:qp,normal_fragment_begin:Yp,normal_fragment_maps:$p,normal_pars_fragment:Kp,normal_pars_vertex:jp,normal_vertex:Zp,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:tm,iridescence_pars_fragment:nm,opaque_fragment:im,packing:sm,premultiplied_alpha_fragment:rm,project_vertex:am,dithering_fragment:om,dithering_pars_fragment:lm,roughnessmap_fragment:cm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:fm,shadowmap_vertex:hm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:_m,skinnormal_vertex:vm,specularmap_fragment:xm,specularmap_pars_fragment:Mm,tonemapping_fragment:Sm,tonemapping_pars_fragment:ym,transmission_fragment:Em,transmission_pars_fragment:Tm,uv_pars_fragment:bm,uv_pars_vertex:wm,uv_vertex:Am,worldpos_vertex:Rm,background_vert:Cm,background_frag:Pm,backgroundCube_vert:Lm,backgroundCube_frag:Dm,cube_vert:Im,cube_frag:Um,depth_vert:Nm,depth_frag:Fm,distanceRGBA_vert:Om,distanceRGBA_frag:Bm,equirect_vert:zm,equirect_frag:km,linedashed_vert:Vm,linedashed_frag:Hm,meshbasic_vert:Gm,meshbasic_frag:Wm,meshlambert_vert:Xm,meshlambert_frag:qm,meshmatcap_vert:Ym,meshmatcap_frag:$m,meshnormal_vert:Km,meshnormal_frag:jm,meshphong_vert:Zm,meshphong_frag:Jm,meshphysical_vert:Qm,meshphysical_frag:e0,meshtoon_vert:t0,meshtoon_frag:n0,points_vert:i0,points_frag:s0,shadow_vert:r0,shadow_frag:a0,sprite_vert:o0,sprite_frag:l0},me={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Kn={basic:{uniforms:pn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:pn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:pn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:pn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:pn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Be(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:pn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:pn([me.points,me.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:pn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:pn([me.common,me.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:pn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:pn([me.sprite,me.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:pn([me.common,me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:pn([me.lights,me.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Kn.physical={uniforms:pn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const ma={r:0,b:0,g:0},Yi=new ri,c0=new At;function u0(n,e,t,i,s,r,a){const o=new Be(0);let l=r===!0?0:1,c,u,d=null,h=0,p=null;function g(P){let E=P.isScene===!0?P.background:null;return E&&E.isTexture&&(E=(P.backgroundBlurriness>0?t:e).get(E)),E}function x(P){let E=!1;const U=g(P);U===null?f(o,l):U&&U.isColor&&(f(U,1),E=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(P,E){const U=g(E);U&&(U.isCubeTexture||U.mapping===qa)?(u===void 0&&(u=new xe(new bt(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:js(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,F,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Yi.copy(E.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),u.material.uniforms.envMap.value=U,u.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(c0.makeRotationFromEuler(Yi)),u.material.toneMapped=dt.getTransfer(U.colorSpace)!==gt,(d!==U||h!==U.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=U,h=U.version,p=n.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null)):U&&U.isTexture&&(c===void 0&&(c=new xe(new rs(2,2),new Qt({name:"BackgroundMaterial",uniforms:js(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=U,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=dt.getTransfer(U.colorSpace)!==gt,U.matrixAutoUpdate===!0&&U.updateMatrix(),c.material.uniforms.uvTransform.value.copy(U.matrix),(d!==U||h!==U.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=U,h=U.version,p=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function f(P,E){P.getRGB(ma,fd(n)),i.buffers.color.setClear(ma.r,ma.g,ma.b,E,a)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(P,E=1){o.set(P),l=E,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,f(o,l)},render:x,addToRenderList:m,dispose:C}}function d0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(v,N,V,X,ne){let j=!1;const ie=d(X,V,N);r!==ie&&(r=ie,c(r.object)),j=p(v,X,V,ne),j&&g(v,X,V,ne),ne!==null&&e.update(ne,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,E(v,N,V,X),ne!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function d(v,N,V){const X=V.wireframe===!0;let ne=i[v.id];ne===void 0&&(ne={},i[v.id]=ne);let j=ne[N.id];j===void 0&&(j={},ne[N.id]=j);let ie=j[X];return ie===void 0&&(ie=h(l()),j[X]=ie),ie}function h(v){const N=[],V=[],X=[];for(let ne=0;ne<t;ne++)N[ne]=0,V[ne]=0,X[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:X,object:v,attributes:{},index:null}}function p(v,N,V,X){const ne=r.attributes,j=N.attributes;let ie=0;const le=V.getAttributes();for(const J in le)if(le[J].location>=0){const T=ne[J];let $=j[J];if($===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),T===void 0||T.attribute!==$||$&&T.data!==$.data)return!0;ie++}return r.attributesNum!==ie||r.index!==X}function g(v,N,V,X){const ne={},j=N.attributes;let ie=0;const le=V.getAttributes();for(const J in le)if(le[J].location>=0){let T=j[J];T===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(T=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(T=v.instanceColor));const $={};$.attribute=T,T&&T.data&&($.data=T.data),ne[J]=$,ie++}r.attributes=ne,r.attributesNum=ie,r.index=X}function x(){const v=r.newAttributes;for(let N=0,V=v.length;N<V;N++)v[N]=0}function m(v){f(v,0)}function f(v,N){const V=r.newAttributes,X=r.enabledAttributes,ne=r.attributeDivisors;V[v]=1,X[v]===0&&(n.enableVertexAttribArray(v),X[v]=1),ne[v]!==N&&(n.vertexAttribDivisor(v,N),ne[v]=N)}function C(){const v=r.newAttributes,N=r.enabledAttributes;for(let V=0,X=N.length;V<X;V++)N[V]!==v[V]&&(n.disableVertexAttribArray(V),N[V]=0)}function P(v,N,V,X,ne,j,ie){ie===!0?n.vertexAttribIPointer(v,N,V,ne,j):n.vertexAttribPointer(v,N,V,X,ne,j)}function E(v,N,V,X){x();const ne=X.attributes,j=V.getAttributes(),ie=N.defaultAttributeValues;for(const le in j){const J=j[le];if(J.location>=0){let he=ne[le];if(he===void 0&&(le==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),le==="instanceColor"&&v.instanceColor&&(he=v.instanceColor)),he!==void 0){const T=he.normalized,$=he.itemSize,ae=e.get(he);if(ae===void 0)continue;const be=ae.buffer,Te=ae.type,Le=ae.bytesPerElement,Z=Te===n.INT||Te===n.UNSIGNED_INT||he.gpuType===Zl;if(he.isInterleavedBufferAttribute){const Q=he.data,Me=Q.stride,ye=he.offset;if(Q.isInstancedInterleavedBuffer){for(let Ae=0;Ae<J.locationSize;Ae++)f(J.location+Ae,Q.meshPerAttribute);v.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ae=0;Ae<J.locationSize;Ae++)m(J.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,be);for(let Ae=0;Ae<J.locationSize;Ae++)P(J.location+Ae,$/J.locationSize,Te,T,Me*Le,(ye+$/J.locationSize*Ae)*Le,Z)}else{if(he.isInstancedBufferAttribute){for(let Q=0;Q<J.locationSize;Q++)f(J.location+Q,he.meshPerAttribute);v.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Q=0;Q<J.locationSize;Q++)m(J.location+Q);n.bindBuffer(n.ARRAY_BUFFER,be);for(let Q=0;Q<J.locationSize;Q++)P(J.location+Q,$/J.locationSize,Te,T,$*Le,$/J.locationSize*Q*Le,Z)}}else if(ie!==void 0){const T=ie[le];if(T!==void 0)switch(T.length){case 2:n.vertexAttrib2fv(J.location,T);break;case 3:n.vertexAttrib3fv(J.location,T);break;case 4:n.vertexAttrib4fv(J.location,T);break;default:n.vertexAttrib1fv(J.location,T)}}}}C()}function U(){O();for(const v in i){const N=i[v];for(const V in N){const X=N[V];for(const ne in X)u(X[ne].object),delete X[ne];delete N[V]}delete i[v]}}function D(v){if(i[v.id]===void 0)return;const N=i[v.id];for(const V in N){const X=N[V];for(const ne in X)u(X[ne].object),delete X[ne];delete N[V]}delete i[v.id]}function F(v){for(const N in i){const V=i[N];if(V[v.id]===void 0)continue;const X=V[v.id];for(const ne in X)u(X[ne].object),delete X[ne];delete V[v.id]}}function O(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:M,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfProgram:F,initAttributes:x,enableAttribute:m,disableUnusedAttributes:C}}function f0(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,i,1)}function l(c,u,d,h){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*h[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function h0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==Fn&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){const O=F===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==si&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==pi&&!O)}function l(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,D=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:C,maxVaryings:P,maxFragmentUniforms:E,vertexTextures:U,maxSamples:D}}function p0(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Zi,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const C=r?0:i,P=C*4;let E=f.clippingState||null;l.value=E,E=u(g,h,P,p);for(let U=0;U!==P;++U)E[U]=t[U];f.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const f=p+x*4,C=h.matrixWorldInverse;o.getNormalMatrix(C),(m===null||m.length<f)&&(m=new Float32Array(f));for(let P=0,E=p;P!==x;++P,E+=4)a.copy(d[P]).applyMatrix4(C,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function m0(n){let e=new WeakMap;function t(a,o){return o===Jo?a.mapping=Ys:o===Qo&&(a.mapping=$s),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Jo||o===Qo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new hh(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const ks=4,Qc=[.125,.215,.35,.446,.526,.582],es=20,Do=new dc,eu=new Be;let Io=null,Uo=0,No=0,Fo=!1;const Ji=(1+Math.sqrt(5))/2,Os=1/Ji,tu=[new I(-Ji,Os,0),new I(Ji,Os,0),new I(-Os,0,Ji),new I(Os,0,Ji),new I(0,Ji,-Os),new I(0,Ji,Os),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],g0=new I;class nu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=g0}=r;Io=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Io,Uo,No),this._renderer.xr.enabled=Fo,e.scissorTest=!1,ga(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Io=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:ni,format:Fn,colorSpace:Ks,depthBuffer:!1},s=iu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_0(r)),this._blurMaterial=v0(r,e,t)}return s}_compileMaterial(e){const t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,i,s,r){const l=new _n(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(eu),d.toneMapping=Ni,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const x=new ii({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),m=new xe(new bt,x);let f=!1;const C=e.background;C?C.isColor&&(x.color.copy(C),e.background=null,f=!0):(x.color.copy(eu),f=!0);for(let P=0;P<6;P++){const E=P%3;E===0?(l.up.set(0,c[P],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[P],r.y,r.z)):E===1?(l.up.set(0,0,c[P]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[P],r.z)):(l.up.set(0,c[P],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[P]));const U=this._cubeSize;ga(s,E*U,P>2?U:0,U,U),d.setRenderTarget(s),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=C}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ys||e.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;ga(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Do)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=tu[(s-r-1)%tu.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new xe(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*es-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):es;m>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);const f=[];let C=0;for(let F=0;F<es;++F){const O=F/x,M=Math.exp(-O*O/2);f.push(M),F===0?C+=M:F<m&&(C+=2*M)}for(let F=0;F<f.length;F++)f[F]=f[F]/C;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:P}=this;h.dTheta.value=g,h.mipInt.value=P-i;const E=this._sizeLods[s],U=3*E*(s>P-ks?s-P+ks:0),D=4*(this._cubeSize-E);ga(t,U,D,3*E,2*E),l.setRenderTarget(t),l.render(d,Do)}}function _0(n){const e=[],t=[],i=[];let s=n;const r=n-ks+1+Qc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-ks?l=Qc[a-n+ks-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,x=3,m=2,f=1,C=new Float32Array(x*g*p),P=new Float32Array(m*g*p),E=new Float32Array(f*g*p);for(let D=0;D<p;D++){const F=D%3*2/3-1,O=D>2?0:-1,M=[F,O,0,F+2/3,O,0,F+2/3,O+1,0,F,O,0,F+2/3,O+1,0,F,O+1,0];C.set(M,x*g*D),P.set(h,m*g*D);const v=[D,D,D,D,D,D];E.set(v,f*g*D)}const U=new Yt;U.setAttribute("position",new un(C,x)),U.setAttribute("uv",new un(P,m)),U.setAttribute("faceIndex",new un(E,f)),e.push(U),s>ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function iu(n,e,t){const i=new zn(n,e,t);return i.texture.mapping=qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ga(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function v0(n,e,t){const i=new Float32Array(es),s=new I(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function su(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function ru(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function fc(){return`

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
	`}function x0(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Jo||l===Qo,u=l===Ys||l===$s;if(c||u){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new nu(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new nu(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function M0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Pr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function S0(n,e,t,i){const s={},r=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(d){const h=[],p=d.index,g=d.attributes.position;let x=0;if(p!==null){const C=p.array;x=p.version;for(let P=0,E=C.length;P<E;P+=3){const U=C[P+0],D=C[P+1],F=C[P+2];h.push(U,D,D,F,F,U)}}else if(g!==void 0){const C=g.array;x=g.version;for(let P=0,E=C.length/3-1;P<E;P+=3){const U=P+0,D=P+1,F=P+2;h.push(U,D,D,F,F,U)}}else return;const m=new(od(h)?dd:ud)(h,1);m.version=x;const f=r.get(d);f&&e.remove(f),r.set(d,m)}function u(d){const h=r.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function y0(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,p){n.drawElements(i,p,r,h*a),t.update(p,i,1)}function c(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,h*a,g),t.update(p,i,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function d(h,p,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,h,0,x,0,g);let f=0;for(let C=0;C<g;C++)f+=p[C]*x[C];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function E0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function T0(n,e,t){const i=new WeakMap,s=new Mt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let v=function(){O.dispose(),i.delete(o),o.removeEventListener("dispose",v)};var p=v;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],C=o.morphAttributes.normal||[],P=o.morphAttributes.color||[];let E=0;g===!0&&(E=1),x===!0&&(E=2),m===!0&&(E=3);let U=o.attributes.position.count*E,D=1;U>e.maxTextureSize&&(D=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const F=new Float32Array(U*D*4*d),O=new ld(F,U,D,d);O.type=pi,O.needsUpdate=!0;const M=E*4;for(let N=0;N<d;N++){const V=f[N],X=C[N],ne=P[N],j=U*D*4*N;for(let ie=0;ie<V.count;ie++){const le=ie*M;g===!0&&(s.fromBufferAttribute(V,ie),F[j+le+0]=s.x,F[j+le+1]=s.y,F[j+le+2]=s.z,F[j+le+3]=0),x===!0&&(s.fromBufferAttribute(X,ie),F[j+le+4]=s.x,F[j+le+5]=s.y,F[j+le+6]=s.z,F[j+le+7]=0),m===!0&&(s.fromBufferAttribute(ne,ie),F[j+le+8]=s.x,F[j+le+9]=s.y,F[j+le+10]=s.z,F[j+le+11]=ne.itemSize===4?s.w:1)}}h={count:d,texture:O,size:new Fe(U,D)},i.set(o,h),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function b0(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const bd=new cn,au=new xd(1,1),wd=new ld,Ad=new Zf,Rd=new pd,ou=[],lu=[],cu=new Float32Array(16),uu=new Float32Array(9),du=new Float32Array(4);function tr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=ou[s];if(r===void 0&&(r=new Float32Array(s),ou[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ka(n,e){let t=lu[e];t===void 0&&(t=new Int32Array(e),lu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function w0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function A0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function R0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function C0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function P0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;du.set(i),n.uniformMatrix2fv(this.addr,!1,du),Kt(t,i)}}function L0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;uu.set(i),n.uniformMatrix3fv(this.addr,!1,uu),Kt(t,i)}}function D0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;cu.set(i),n.uniformMatrix4fv(this.addr,!1,cu),Kt(t,i)}}function I0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function U0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function N0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function F0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function O0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function B0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function z0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function k0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function V0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(au.compareFunction=ad,r=au):r=bd,t.setTexture2D(e||r,s)}function H0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ad,s)}function G0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Rd,s)}function W0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||wd,s)}function X0(n){switch(n){case 5126:return w0;case 35664:return A0;case 35665:return R0;case 35666:return C0;case 35674:return P0;case 35675:return L0;case 35676:return D0;case 5124:case 35670:return I0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return z0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return W0}}function q0(n,e){n.uniform1fv(this.addr,e)}function Y0(n,e){const t=tr(e,this.size,2);n.uniform2fv(this.addr,t)}function $0(n,e){const t=tr(e,this.size,3);n.uniform3fv(this.addr,t)}function K0(n,e){const t=tr(e,this.size,4);n.uniform4fv(this.addr,t)}function j0(n,e){const t=tr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Z0(n,e){const t=tr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function J0(n,e){const t=tr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Q0(n,e){n.uniform1iv(this.addr,e)}function eg(n,e){n.uniform2iv(this.addr,e)}function tg(n,e){n.uniform3iv(this.addr,e)}function ng(n,e){n.uniform4iv(this.addr,e)}function ig(n,e){n.uniform1uiv(this.addr,e)}function sg(n,e){n.uniform2uiv(this.addr,e)}function rg(n,e){n.uniform3uiv(this.addr,e)}function ag(n,e){n.uniform4uiv(this.addr,e)}function og(n,e,t){const i=this.cache,s=e.length,r=Ka(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||bd,r[a])}function lg(n,e,t){const i=this.cache,s=e.length,r=Ka(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ad,r[a])}function cg(n,e,t){const i=this.cache,s=e.length,r=Ka(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Rd,r[a])}function ug(n,e,t){const i=this.cache,s=e.length,r=Ka(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wd,r[a])}function dg(n){switch(n){case 5126:return q0;case 35664:return Y0;case 35665:return $0;case 35666:return K0;case 35674:return j0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return Q0;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return ug}}class fg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=X0(t.type)}}class hg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dg(t.type)}}class pg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Oo=/(\w+)(\])?(\[|\.)?/g;function fu(n,e){n.seq.push(e),n.map[e.id]=e}function mg(n,e,t){const i=n.name,s=i.length;for(Oo.lastIndex=0;;){const r=Oo.exec(i),a=Oo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fu(t,c===void 0?new fg(o,n,e):new hg(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new pg(o),fu(t,d)),t=d}}}class wa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);mg(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function hu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const gg=37297;let _g=0;function vg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const pu=new Qe;function xg(n){dt._getMatrix(pu,dt.workingColorSpace,n);const e=`mat3( ${pu.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Na:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vg(n.getShaderSource(e),o)}else return r}function Mg(n,e){const t=xg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sg(n,e){let t;switch(e){case Wu:t="Linear";break;case Xu:t="Reinhard";break;case qu:t="Cineon";break;case Xa:t="ACESFilmic";break;case $u:t="AgX";break;case Ku:t="Neutral";break;case Yu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _a=new I;function yg(){dt.getLuminanceCoefficients(_a);const n=_a.x.toFixed(4),e=_a.y.toFixed(4),t=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function Tg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function gr(n){return n!==""}function gu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _u(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(n){return n.replace(wg,Rg)}const Ag=new Map;function Rg(n,e){let t=et[e];if(t===void 0){const i=Ag.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ol(t)}const Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(n){return n.replace(Cg,Pg)}function Pg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Lg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function Dg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ys:case $s:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ig(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===$s&&(e="ENVMAP_MODE_REFRACTION"),e}function Ug(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gu:e="ENVMAP_BLENDING_MULTIPLY";break;case mf:e="ENVMAP_BLENDING_MIX";break;case gf:e="ENVMAP_BLENDING_ADD";break}return e}function Ng(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Fg(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Lg(t),c=Dg(t),u=Ig(t),d=Ug(t),h=Ng(t),p=Eg(t),g=Tg(r),x=s.createProgram();let m,f,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gr).join(`
`),f.length>0&&(f+=`
`)):(m=[xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),f=[xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?et.tonemapping_pars_fragment:"",t.toneMapping!==Ni?Sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Mg("linearToOutputTexel",t.outputColorSpace),yg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gr).join(`
`)),a=Ol(a),a=gu(a,t),a=_u(a,t),o=Ol(o),o=gu(o,t),o=_u(o,t),a=vu(a),o=vu(o),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const P=C+m+a,E=C+f+o,U=hu(s,s.VERTEX_SHADER,P),D=hu(s,s.FRAGMENT_SHADER,E);s.attachShader(x,U),s.attachShader(x,D),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function F(N){if(n.debug.checkShaderErrors){const V=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(U)||"",ne=s.getShaderInfoLog(D)||"",j=V.trim(),ie=X.trim(),le=ne.trim();let J=!0,he=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,U,D);else{const T=mu(s,U,"vertex"),$=mu(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+j+`
`+T+`
`+$)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(ie===""||le==="")&&(he=!1);he&&(N.diagnostics={runnable:J,programLog:j,vertexShader:{log:ie,prefix:m},fragmentShader:{log:le,prefix:f}})}s.deleteShader(U),s.deleteShader(D),O=new wa(s,x),M=bg(s,x)}let O;this.getUniforms=function(){return O===void 0&&F(this),O};let M;this.getAttributes=function(){return M===void 0&&F(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,gg)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_g++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=D,this}let Og=0;class Bg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new zg(e),t.set(e,i)),i}}class zg{constructor(e){this.id=Og++,this.code=e,this.usedTimes=0}}function kg(n,e,t,i,s,r,a){const o=new oc,l=new Bg,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,N,V,X){const ne=V.fog,j=X.geometry,ie=M.isMeshStandardMaterial?V.environment:null,le=(M.isMeshStandardMaterial?t:e).get(M.envMap||ie),J=le&&le.mapping===qa?le.image.height:null,he=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const T=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,$=T!==void 0?T.length:0;let ae=0;j.morphAttributes.position!==void 0&&(ae=1),j.morphAttributes.normal!==void 0&&(ae=2),j.morphAttributes.color!==void 0&&(ae=3);let be,Te,Le,Z;if(he){const ve=Kn[he];be=ve.vertexShader,Te=ve.fragmentShader}else be=M.vertexShader,Te=M.fragmentShader,l.update(M),Le=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);const Q=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),ye=X.isInstancedMesh===!0,Ae=X.isBatchedMesh===!0,He=!!M.map,ct=!!M.matcap,R=!!le,ft=!!M.aoMap,Ne=!!M.lightMap,Re=!!M.bumpMap,Ee=!!M.normalMap,it=!!M.displacementMap,ge=!!M.emissiveMap,Ge=!!M.metalnessMap,st=!!M.roughnessMap,rt=M.anisotropy>0,w=M.clearcoat>0,_=M.dispersion>0,H=M.iridescence>0,ee=M.sheen>0,re=M.transmission>0,te=rt&&!!M.anisotropyMap,Ue=w&&!!M.clearcoatMap,de=w&&!!M.clearcoatNormalMap,De=w&&!!M.clearcoatRoughnessMap,Ce=H&&!!M.iridescenceMap,ce=H&&!!M.iridescenceThicknessMap,_e=ee&&!!M.sheenColorMap,We=ee&&!!M.sheenRoughnessMap,Ie=!!M.specularMap,A=!!M.specularColorMap,S=!!M.specularIntensityMap,b=re&&!!M.transmissionMap,z=re&&!!M.thicknessMap,q=!!M.gradientMap,oe=!!M.alphaMap,W=M.alphaTest>0,G=!!M.alphaHash,se=!!M.extensions;let pe=Ni;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(pe=n.toneMapping);const Oe={shaderID:he,shaderType:M.type,shaderName:M.name,vertexShader:be,fragmentShader:Te,defines:M.defines,customVertexShaderID:Le,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ae,batchingColor:Ae&&X._colorsTexture!==null,instancing:ye,instancingColor:ye&&X.instanceColor!==null,instancingMorph:ye&&X.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ks,alphaToCoverage:!!M.alphaToCoverage,map:He,matcap:ct,envMap:R,envMapMode:R&&le.mapping,envMapCubeUVHeight:J,aoMap:ft,lightMap:Ne,bumpMap:Re,normalMap:Ee,displacementMap:h&&it,emissiveMap:ge,normalMapObjectSpace:Ee&&M.normalMapType===Mf,normalMapTangentSpace:Ee&&M.normalMapType===rd,metalnessMap:Ge,roughnessMap:st,anisotropy:rt,anisotropyMap:te,clearcoat:w,clearcoatMap:Ue,clearcoatNormalMap:de,clearcoatRoughnessMap:De,dispersion:_,iridescence:H,iridescenceMap:Ce,iridescenceThicknessMap:ce,sheen:ee,sheenColorMap:_e,sheenRoughnessMap:We,specularMap:Ie,specularColorMap:A,specularIntensityMap:S,transmission:re,transmissionMap:b,thicknessMap:z,gradientMap:q,opaque:M.transparent===!1&&M.blending===Ws&&M.alphaToCoverage===!1,alphaMap:oe,alphaTest:W,alphaHash:G,combine:M.combine,mapUv:He&&x(M.map.channel),aoMapUv:ft&&x(M.aoMap.channel),lightMapUv:Ne&&x(M.lightMap.channel),bumpMapUv:Re&&x(M.bumpMap.channel),normalMapUv:Ee&&x(M.normalMap.channel),displacementMapUv:it&&x(M.displacementMap.channel),emissiveMapUv:ge&&x(M.emissiveMap.channel),metalnessMapUv:Ge&&x(M.metalnessMap.channel),roughnessMapUv:st&&x(M.roughnessMap.channel),anisotropyMapUv:te&&x(M.anisotropyMap.channel),clearcoatMapUv:Ue&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:We&&x(M.sheenRoughnessMap.channel),specularMapUv:Ie&&x(M.specularMap.channel),specularColorMapUv:A&&x(M.specularColorMap.channel),specularIntensityMapUv:S&&x(M.specularIntensityMap.channel),transmissionMapUv:b&&x(M.transmissionMap.channel),thicknessMapUv:z&&x(M.thicknessMap.channel),alphaMapUv:oe&&x(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ee||rt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!j.attributes.uv&&(He||oe),fog:!!ne,useFog:M.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:X.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ae,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:He&&M.map.isVideoTexture===!0&&dt.getTransfer(M.map.colorSpace)===gt,decodeVideoTextureEmissive:ge&&M.emissiveMap.isVideoTexture===!0&&dt.getTransfer(M.emissiveMap.colorSpace)===gt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Zt,flipSided:M.side===vn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:se&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&M.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function f(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const N in M.defines)v.push(N),v.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(C(v,M),P(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function C(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function P(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function E(M){const v=g[M.type];let N;if(v){const V=Kn[v];N=Lr.clone(V.uniforms)}else N=M.uniforms;return N}function U(M,v){let N;for(let V=0,X=u.length;V<X;V++){const ne=u[V];if(ne.cacheKey===v){N=ne,++N.usedTimes;break}}return N===void 0&&(N=new Fg(n,v,M,r),u.push(N)),N}function D(M){if(--M.usedTimes===0){const v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function F(M){l.remove(M)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:E,acquireProgram:U,releaseProgram:D,releaseShaderCache:F,programs:u,dispose:O}}function Vg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Hg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Mu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Su(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,h,p,g,x,m){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),e++,f}function o(d,h,p,g,x,m){const f=a(d,h,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(d,h,p,g,x,m){const f=a(d,h,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||Hg),i.length>1&&i.sort(h||Mu),s.length>1&&s.sort(h||Mu)}function u(){for(let d=e,h=n.length;d<h;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Gg(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Su,n.set(i,[a])):s>=r.length?(a=new Su,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Wg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Be};break;case"SpotLight":t={position:new I,direction:new I,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function Xg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let qg=0;function Yg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $g(n){const e=new Wg,t=Xg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const s=new I,r=new At,a=new At;function o(c){let u=0,d=0,h=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,C=0,P=0,E=0,U=0,D=0,F=0;c.sort(Yg);for(let M=0,v=c.length;M<v;M++){const N=c[M],V=N.color,X=N.intensity,ne=N.distance,j=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=V.r*X,d+=V.g*X,h+=V.b*X;else if(N.isLightProbe){for(let ie=0;ie<9;ie++)i.probe[ie].addScaledVector(N.sh.coefficients[ie],X);F++}else if(N.isDirectionalLight){const ie=e.get(N);if(ie.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const le=N.shadow,J=t.get(N);J.shadowIntensity=le.intensity,J.shadowBias=le.bias,J.shadowNormalBias=le.normalBias,J.shadowRadius=le.radius,J.shadowMapSize=le.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=N.shadow.matrix,C++}i.directional[p]=ie,p++}else if(N.isSpotLight){const ie=e.get(N);ie.position.setFromMatrixPosition(N.matrixWorld),ie.color.copy(V).multiplyScalar(X),ie.distance=ne,ie.coneCos=Math.cos(N.angle),ie.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ie.decay=N.decay,i.spot[x]=ie;const le=N.shadow;if(N.map&&(i.spotLightMap[U]=N.map,U++,le.updateMatrices(N),N.castShadow&&D++),i.spotLightMatrix[x]=le.matrix,N.castShadow){const J=t.get(N);J.shadowIntensity=le.intensity,J.shadowBias=le.bias,J.shadowNormalBias=le.normalBias,J.shadowRadius=le.radius,J.shadowMapSize=le.mapSize,i.spotShadow[x]=J,i.spotShadowMap[x]=j,E++}x++}else if(N.isRectAreaLight){const ie=e.get(N);ie.color.copy(V).multiplyScalar(X),ie.halfWidth.set(N.width*.5,0,0),ie.halfHeight.set(0,N.height*.5,0),i.rectArea[m]=ie,m++}else if(N.isPointLight){const ie=e.get(N);if(ie.color.copy(N.color).multiplyScalar(N.intensity),ie.distance=N.distance,ie.decay=N.decay,N.castShadow){const le=N.shadow,J=t.get(N);J.shadowIntensity=le.intensity,J.shadowBias=le.bias,J.shadowNormalBias=le.normalBias,J.shadowRadius=le.radius,J.shadowMapSize=le.mapSize,J.shadowCameraNear=le.camera.near,J.shadowCameraFar=le.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=N.shadow.matrix,P++}i.point[g]=ie,g++}else if(N.isHemisphereLight){const ie=e.get(N);ie.skyColor.copy(N.color).multiplyScalar(X),ie.groundColor.copy(N.groundColor).multiplyScalar(X),i.hemi[f]=ie,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const O=i.hash;(O.directionalLength!==p||O.pointLength!==g||O.spotLength!==x||O.rectAreaLength!==m||O.hemiLength!==f||O.numDirectionalShadows!==C||O.numPointShadows!==P||O.numSpotShadows!==E||O.numSpotMaps!==U||O.numLightProbes!==F)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=P,i.pointShadowMap.length=P,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=P,i.spotLightMatrix.length=E+U-D,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=F,O.directionalLength=p,O.pointLength=g,O.spotLength=x,O.rectAreaLength=m,O.hemiLength=f,O.numDirectionalShadows=C,O.numPointShadows=P,O.numSpotShadows=E,O.numSpotMaps=U,O.numLightProbes=F,i.version=qg++)}function l(c,u){let d=0,h=0,p=0,g=0,x=0;const m=u.matrixWorldInverse;for(let f=0,C=c.length;f<C;f++){const P=c[f];if(P.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(P.isSpotLight){const E=i.spot[p];E.position.setFromMatrixPosition(P.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(P.isRectAreaLight){const E=i.rectArea[g];E.position.setFromMatrixPosition(P.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(P.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(P.width*.5,0,0),E.halfHeight.set(0,P.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(P.isPointLight){const E=i.point[h];E.position.setFromMatrixPosition(P.matrixWorld),E.position.applyMatrix4(m),h++}else if(P.isHemisphereLight){const E=i.hemi[x];E.direction.setFromMatrixPosition(P.matrixWorld),E.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function yu(n){const e=new $g(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Kg(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new yu(n),e.set(s,[o])):r>=a.length?(o=new yu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zg=`uniform sampler2D shadow_pass;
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
}`;function Jg(n,e,t){let i=new cc;const s=new Fe,r=new Fe,a=new Mt,o=new yh({depthPacking:xf}),l=new Eh,c={},u=t.maxTextureSize,d={[Bi]:vn,[vn]:Bi,[Zt]:Zt},h=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:jg,fragmentShader:Zg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Yt;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new xe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let f=this.type;this.render=function(D,F,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;const M=n.getRenderTarget(),v=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),V=n.state;V.setBlending(_i),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const X=f!==fi&&this.type===fi,ne=f===fi&&this.type!==fi;for(let j=0,ie=D.length;j<ie;j++){const le=D[j],J=le.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);const he=J.getFrameExtents();if(s.multiply(he),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,J.mapSize.y=r.y)),J.map===null||X===!0||ne===!0){const $=this.type!==fi?{minFilter:xn,magFilter:xn}:{};J.map!==null&&J.map.dispose(),J.map=new zn(s.x,s.y,$),J.map.texture.name=le.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();const T=J.getViewportCount();for(let $=0;$<T;$++){const ae=J.getViewport($);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),V.viewport(a),J.updateMatrices(le,$),i=J.getFrustum(),E(F,O,J.camera,le,this.type)}J.isPointLightShadow!==!0&&this.type===fi&&C(J,O),J.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(M,v,N)};function C(D,F){const O=e.update(x);h.defines.VSM_SAMPLES!==D.blurSamples&&(h.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new zn(s.x,s.y)),h.uniforms.shadow_pass.value=D.map.texture,h.uniforms.resolution.value=D.mapSize,h.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(F,null,O,h,x,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(F,null,O,p,x,null)}function P(D,F,O,M){let v=null;const N=O.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(N!==void 0)v=N;else if(v=O.isPointLight===!0?l:o,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const V=v.uuid,X=F.uuid;let ne=c[V];ne===void 0&&(ne={},c[V]=ne);let j=ne[X];j===void 0&&(j=v.clone(),ne[X]=j,F.addEventListener("dispose",U)),v=j}if(v.visible=F.visible,v.wireframe=F.wireframe,M===fi?v.side=F.shadowSide!==null?F.shadowSide:F.side:v.side=F.shadowSide!==null?F.shadowSide:d[F.side],v.alphaMap=F.alphaMap,v.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,v.map=F.map,v.clipShadows=F.clipShadows,v.clippingPlanes=F.clippingPlanes,v.clipIntersection=F.clipIntersection,v.displacementMap=F.displacementMap,v.displacementScale=F.displacementScale,v.displacementBias=F.displacementBias,v.wireframeLinewidth=F.wireframeLinewidth,v.linewidth=F.linewidth,O.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const V=n.properties.get(v);V.light=O}return v}function E(D,F,O,M,v){if(D.visible===!1)return;if(D.layers.test(F.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&v===fi)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,D.matrixWorld);const X=e.update(D),ne=D.material;if(Array.isArray(ne)){const j=X.groups;for(let ie=0,le=j.length;ie<le;ie++){const J=j[ie],he=ne[J.materialIndex];if(he&&he.visible){const T=P(D,he,M,v);D.onBeforeShadow(n,D,F,O,X,T,J),n.renderBufferDirect(O,null,X,T,D,J),D.onAfterShadow(n,D,F,O,X,T,J)}}}else if(ne.visible){const j=P(D,ne,M,v);D.onBeforeShadow(n,D,F,O,X,j,null),n.renderBufferDirect(O,null,X,j,D,null),D.onAfterShadow(n,D,F,O,X,j,null)}}const V=D.children;for(let X=0,ne=V.length;X<ne;X++)E(V[X],F,O,M,v)}function U(D){D.target.removeEventListener("dispose",U);for(const O in c){const M=c[O],v=D.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const Qg={[Xo]:qo,[Yo]:jo,[$o]:Zo,[qs]:Ko,[qo]:Xo,[jo]:Yo,[Zo]:$o,[Ko]:qs};function e_(n,e){function t(){let b=!1;const z=new Mt;let q=null;const oe=new Mt(0,0,0,0);return{setMask:function(W){q!==W&&!b&&(n.colorMask(W,W,W,W),q=W)},setLocked:function(W){b=W},setClear:function(W,G,se,pe,Oe){Oe===!0&&(W*=pe,G*=pe,se*=pe),z.set(W,G,se,pe),oe.equals(z)===!1&&(n.clearColor(W,G,se,pe),oe.copy(z))},reset:function(){b=!1,q=null,oe.set(-1,0,0,0)}}}function i(){let b=!1,z=!1,q=null,oe=null,W=null;return{setReversed:function(G){if(z!==G){const se=e.get("EXT_clip_control");G?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),z=G;const pe=W;W=null,this.setClear(pe)}},getReversed:function(){return z},setTest:function(G){G?Q(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(G){q!==G&&!b&&(n.depthMask(G),q=G)},setFunc:function(G){if(z&&(G=Qg[G]),oe!==G){switch(G){case Xo:n.depthFunc(n.NEVER);break;case qo:n.depthFunc(n.ALWAYS);break;case Yo:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case $o:n.depthFunc(n.EQUAL);break;case Ko:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Zo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=G}},setLocked:function(G){b=G},setClear:function(G){W!==G&&(z&&(G=1-G),n.clearDepth(G),W=G)},reset:function(){b=!1,q=null,oe=null,W=null,z=!1}}}function s(){let b=!1,z=null,q=null,oe=null,W=null,G=null,se=null,pe=null,Oe=null;return{setTest:function(ve){b||(ve?Q(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(ve){z!==ve&&!b&&(n.stencilMask(ve),z=ve)},setFunc:function(ve,ze,ke){(q!==ve||oe!==ze||W!==ke)&&(n.stencilFunc(ve,ze,ke),q=ve,oe=ze,W=ke)},setOp:function(ve,ze,ke){(G!==ve||se!==ze||pe!==ke)&&(n.stencilOp(ve,ze,ke),G=ve,se=ze,pe=ke)},setLocked:function(ve){b=ve},setClear:function(ve){Oe!==ve&&(n.clearStencil(ve),Oe=ve)},reset:function(){b=!1,z=null,q=null,oe=null,W=null,G=null,se=null,pe=null,Oe=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,C=null,P=null,E=null,U=null,D=null,F=new Be(0,0,0),O=0,M=!1,v=null,N=null,V=null,X=null,ne=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,le=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(J)[1]),ie=le>=1):J.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),ie=le>=2);let he=null,T={};const $=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),be=new Mt().fromArray($),Te=new Mt().fromArray(ae);function Le(b,z,q,oe){const W=new Uint8Array(4),G=n.createTexture();n.bindTexture(b,G),n.texParameteri(b,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(b,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let se=0;se<q;se++)b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?n.texImage3D(z,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,W):n.texImage2D(z+se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,W);return G}const Z={};Z[n.TEXTURE_2D]=Le(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(qs),Re(!1),Ee(Mc),Q(n.CULL_FACE),ft(_i);function Q(b){u[b]!==!0&&(n.enable(b),u[b]=!0)}function Me(b){u[b]!==!1&&(n.disable(b),u[b]=!1)}function ye(b,z){return d[b]!==z?(n.bindFramebuffer(b,z),d[b]=z,b===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=z),b===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=z),!0):!1}function Ae(b,z){let q=p,oe=!1;if(b){q=h.get(z),q===void 0&&(q=[],h.set(z,q));const W=b.textures;if(q.length!==W.length||q[0]!==n.COLOR_ATTACHMENT0){for(let G=0,se=W.length;G<se;G++)q[G]=n.COLOR_ATTACHMENT0+G;q.length=W.length,oe=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,oe=!0);oe&&n.drawBuffers(q)}function He(b){return g!==b?(n.useProgram(b),g=b,!0):!1}const ct={[Qi]:n.FUNC_ADD,[Zd]:n.FUNC_SUBTRACT,[Jd]:n.FUNC_REVERSE_SUBTRACT};ct[Qd]=n.MIN,ct[ef]=n.MAX;const R={[tf]:n.ZERO,[nf]:n.ONE,[sf]:n.SRC_COLOR,[Go]:n.SRC_ALPHA,[uf]:n.SRC_ALPHA_SATURATE,[lf]:n.DST_COLOR,[af]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[Wo]:n.ONE_MINUS_SRC_ALPHA,[cf]:n.ONE_MINUS_DST_COLOR,[of]:n.ONE_MINUS_DST_ALPHA,[df]:n.CONSTANT_COLOR,[ff]:n.ONE_MINUS_CONSTANT_COLOR,[hf]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(b,z,q,oe,W,G,se,pe,Oe,ve){if(b===_i){x===!0&&(Me(n.BLEND),x=!1);return}if(x===!1&&(Q(n.BLEND),x=!0),b!==jd){if(b!==m||ve!==M){if((f!==Qi||E!==Qi)&&(n.blendEquation(n.FUNC_ADD),f=Qi,E=Qi),ve)switch(b){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFunc(n.ONE,n.ONE);break;case Sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}C=null,P=null,U=null,D=null,F.set(0,0,0),O=0,m=b,M=ve}return}W=W||z,G=G||q,se=se||oe,(z!==f||W!==E)&&(n.blendEquationSeparate(ct[z],ct[W]),f=z,E=W),(q!==C||oe!==P||G!==U||se!==D)&&(n.blendFuncSeparate(R[q],R[oe],R[G],R[se]),C=q,P=oe,U=G,D=se),(pe.equals(F)===!1||Oe!==O)&&(n.blendColor(pe.r,pe.g,pe.b,Oe),F.copy(pe),O=Oe),m=b,M=!1}function Ne(b,z){b.side===Zt?Me(n.CULL_FACE):Q(n.CULL_FACE);let q=b.side===vn;z&&(q=!q),Re(q),b.blending===Ws&&b.transparent===!1?ft(_i):ft(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),r.setMask(b.colorWrite);const oe=b.stencilWrite;o.setTest(oe),oe&&(o.setMask(b.stencilWriteMask),o.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),o.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),ge(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(b){v!==b&&(b?n.frontFace(n.CW):n.frontFace(n.CCW),v=b)}function Ee(b){b!==$d?(Q(n.CULL_FACE),b!==N&&(b===Mc?n.cullFace(n.BACK):b===Kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),N=b}function it(b){b!==V&&(ie&&n.lineWidth(b),V=b)}function ge(b,z,q){b?(Q(n.POLYGON_OFFSET_FILL),(X!==z||ne!==q)&&(n.polygonOffset(z,q),X=z,ne=q)):Me(n.POLYGON_OFFSET_FILL)}function Ge(b){b?Q(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function st(b){b===void 0&&(b=n.TEXTURE0+j-1),he!==b&&(n.activeTexture(b),he=b)}function rt(b,z,q){q===void 0&&(he===null?q=n.TEXTURE0+j-1:q=he);let oe=T[q];oe===void 0&&(oe={type:void 0,texture:void 0},T[q]=oe),(oe.type!==b||oe.texture!==z)&&(he!==q&&(n.activeTexture(q),he=q),n.bindTexture(b,z||Z[b]),oe.type=b,oe.texture=z)}function w(){const b=T[he];b!==void 0&&b.type!==void 0&&(n.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ee(){try{n.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function re(){try{n.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function de(){try{n.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function De(){try{n.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ce(){try{n.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ce(){try{n.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function _e(b){be.equals(b)===!1&&(n.scissor(b.x,b.y,b.z,b.w),be.copy(b))}function We(b){Te.equals(b)===!1&&(n.viewport(b.x,b.y,b.z,b.w),Te.copy(b))}function Ie(b,z){let q=c.get(z);q===void 0&&(q=new WeakMap,c.set(z,q));let oe=q.get(b);oe===void 0&&(oe=n.getUniformBlockIndex(z,b.name),q.set(b,oe))}function A(b,z){const oe=c.get(z).get(b);l.get(z)!==oe&&(n.uniformBlockBinding(z,oe,b.__bindingPointIndex),l.set(z,oe))}function S(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},he=null,T={},d={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,C=null,P=null,E=null,U=null,D=null,F=new Be(0,0,0),O=0,M=!1,v=null,N=null,V=null,X=null,ne=null,be.set(0,0,n.canvas.width,n.canvas.height),Te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:Me,bindFramebuffer:ye,drawBuffers:Ae,useProgram:He,setBlending:ft,setMaterial:Ne,setFlipSided:Re,setCullFace:Ee,setLineWidth:it,setPolygonOffset:ge,setScissorTest:Ge,activeTexture:st,bindTexture:rt,unbindTexture:w,compressedTexImage2D:_,compressedTexImage3D:H,texImage2D:Ce,texImage3D:ce,updateUBOMapping:Ie,uniformBlockBinding:A,texStorage2D:de,texStorage3D:De,texSubImage2D:ee,texSubImage3D:re,compressedTexSubImage2D:te,compressedTexSubImage3D:Ue,scissor:_e,viewport:We,reset:S}}function t_(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap;let d;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return p?new OffscreenCanvas(w,_):Oa("canvas")}function x(w,_,H){let ee=1;const re=rt(w);if((re.width>H||re.height>H)&&(ee=H/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const te=Math.floor(ee*re.width),Ue=Math.floor(ee*re.height);d===void 0&&(d=g(te,Ue));const de=_?g(te,Ue):d;return de.width=te,de.height=Ue,de.getContext("2d").drawImage(w,0,0,te,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+te+"x"+Ue+")."),de}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){n.generateMipmap(w)}function C(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(w,_,H,ee,re=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let te=_;if(_===n.RED&&(H===n.FLOAT&&(te=n.R32F),H===n.HALF_FLOAT&&(te=n.R16F),H===n.UNSIGNED_BYTE&&(te=n.R8)),_===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(te=n.R8UI),H===n.UNSIGNED_SHORT&&(te=n.R16UI),H===n.UNSIGNED_INT&&(te=n.R32UI),H===n.BYTE&&(te=n.R8I),H===n.SHORT&&(te=n.R16I),H===n.INT&&(te=n.R32I)),_===n.RG&&(H===n.FLOAT&&(te=n.RG32F),H===n.HALF_FLOAT&&(te=n.RG16F),H===n.UNSIGNED_BYTE&&(te=n.RG8)),_===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(te=n.RG8UI),H===n.UNSIGNED_SHORT&&(te=n.RG16UI),H===n.UNSIGNED_INT&&(te=n.RG32UI),H===n.BYTE&&(te=n.RG8I),H===n.SHORT&&(te=n.RG16I),H===n.INT&&(te=n.RG32I)),_===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(te=n.RGB8UI),H===n.UNSIGNED_SHORT&&(te=n.RGB16UI),H===n.UNSIGNED_INT&&(te=n.RGB32UI),H===n.BYTE&&(te=n.RGB8I),H===n.SHORT&&(te=n.RGB16I),H===n.INT&&(te=n.RGB32I)),_===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),H===n.UNSIGNED_INT&&(te=n.RGBA32UI),H===n.BYTE&&(te=n.RGBA8I),H===n.SHORT&&(te=n.RGBA16I),H===n.INT&&(te=n.RGBA32I)),_===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),_===n.RGBA){const Ue=re?Na:dt.getTransfer(ee);H===n.FLOAT&&(te=n.RGBA32F),H===n.HALF_FLOAT&&(te=n.RGBA16F),H===n.UNSIGNED_BYTE&&(te=Ue===gt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function E(w,_){let H;return w?_===null||_===ds||_===wr?H=n.DEPTH24_STENCIL8:_===pi?H=n.DEPTH32F_STENCIL8:_===br&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ds||_===wr?H=n.DEPTH_COMPONENT24:_===pi?H=n.DEPTH_COMPONENT32F:_===br&&(H=n.DEPTH_COMPONENT16),H}function U(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==xn&&w.minFilter!==ei?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function D(w){const _=w.target;_.removeEventListener("dispose",D),O(_),_.isVideoTexture&&u.delete(_)}function F(w){const _=w.target;_.removeEventListener("dispose",F),v(_)}function O(w){const _=i.get(w);if(_.__webglInit===void 0)return;const H=w.source,ee=h.get(H);if(ee){const re=ee[_.__cacheKey];re.usedTimes--,re.usedTimes===0&&M(w),Object.keys(ee).length===0&&h.delete(H)}i.remove(w)}function M(w){const _=i.get(w);n.deleteTexture(_.__webglTexture);const H=w.source,ee=h.get(H);delete ee[_.__cacheKey],a.memory.textures--}function v(w){const _=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(_.__webglFramebuffer[ee]))for(let re=0;re<_.__webglFramebuffer[ee].length;re++)n.deleteFramebuffer(_.__webglFramebuffer[ee][re]);else n.deleteFramebuffer(_.__webglFramebuffer[ee]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[ee])}else{if(Array.isArray(_.__webglFramebuffer))for(let ee=0;ee<_.__webglFramebuffer.length;ee++)n.deleteFramebuffer(_.__webglFramebuffer[ee]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ee=0;ee<_.__webglColorRenderbuffer.length;ee++)_.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[ee]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const H=w.textures;for(let ee=0,re=H.length;ee<re;ee++){const te=i.get(H[ee]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove(H[ee])}i.remove(w)}let N=0;function V(){N=0}function X(){const w=N;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),N+=1,w}function ne(w){const _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function j(w,_){const H=i.get(w);if(w.isVideoTexture&&Ge(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&H.__version!==w.version){const ee=w.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,w,_);return}}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+_)}function ie(w,_){const H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){Z(H,w,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+_)}function le(w,_){const H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){Z(H,w,_);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+_)}function J(w,_){const H=i.get(w);if(w.version>0&&H.__version!==w.version){Q(H,w,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+_)}const he={[el]:n.REPEAT,[is]:n.CLAMP_TO_EDGE,[tl]:n.MIRRORED_REPEAT},T={[xn]:n.NEAREST,[_f]:n.NEAREST_MIPMAP_NEAREST,[qr]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[so]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},$={[Sf]:n.NEVER,[Af]:n.ALWAYS,[yf]:n.LESS,[ad]:n.LEQUAL,[Ef]:n.EQUAL,[wf]:n.GEQUAL,[Tf]:n.GREATER,[bf]:n.NOTEQUAL};function ae(w,_){if(_.type===pi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===ei||_.magFilter===so||_.magFilter===qr||_.magFilter===ss||_.minFilter===ei||_.minFilter===so||_.minFilter===qr||_.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,he[_.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,he[_.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,he[_.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,T[_.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,T[_.minFilter]),_.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,$[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===xn||_.minFilter!==qr&&_.minFilter!==ss||_.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function be(w,_){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",D));const ee=_.source;let re=h.get(ee);re===void 0&&(re={},h.set(ee,re));const te=ne(_);if(te!==w.__cacheKey){re[te]===void 0&&(re[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),re[te].usedTimes++;const Ue=re[w.__cacheKey];Ue!==void 0&&(re[w.__cacheKey].usedTimes--,Ue.usedTimes===0&&M(_)),w.__cacheKey=te,w.__webglTexture=re[te].texture}return H}function Te(w,_,H){return Math.floor(Math.floor(w/H)/_)}function Le(w,_,H,ee){const te=w.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,H,ee,_.data);else{te.sort((ce,_e)=>ce.start-_e.start);let Ue=0;for(let ce=1;ce<te.length;ce++){const _e=te[Ue],We=te[ce],Ie=_e.start+_e.count,A=Te(We.start,_.width,4),S=Te(_e.start,_.width,4);We.start<=Ie+1&&A===S&&Te(We.start+We.count-1,_.width,4)===A?_e.count=Math.max(_e.count,We.start+We.count-_e.start):(++Ue,te[Ue]=We)}te.length=Ue+1;const de=n.getParameter(n.UNPACK_ROW_LENGTH),De=n.getParameter(n.UNPACK_SKIP_PIXELS),Ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let ce=0,_e=te.length;ce<_e;ce++){const We=te[ce],Ie=Math.floor(We.start/4),A=Math.ceil(We.count/4),S=Ie%_.width,b=Math.floor(Ie/_.width),z=A,q=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,S),n.pixelStorei(n.UNPACK_SKIP_ROWS,b),t.texSubImage2D(n.TEXTURE_2D,0,S,b,z,q,H,ee,_.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,de),n.pixelStorei(n.UNPACK_SKIP_PIXELS,De),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function Z(w,_,H){let ee=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ee=n.TEXTURE_3D);const re=be(w,_),te=_.source;t.bindTexture(ee,w.__webglTexture,n.TEXTURE0+H);const Ue=i.get(te);if(te.version!==Ue.__version||re===!0){t.activeTexture(n.TEXTURE0+H);const de=dt.getPrimaries(dt.workingColorSpace),De=_.colorSpace===Di?null:dt.getPrimaries(_.colorSpace),Ce=_.colorSpace===Di||de===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let ce=x(_.image,!1,s.maxTextureSize);ce=st(_,ce);const _e=r.convert(_.format,_.colorSpace),We=r.convert(_.type);let Ie=P(_.internalFormat,_e,We,_.colorSpace,_.isVideoTexture);ae(ee,_);let A;const S=_.mipmaps,b=_.isVideoTexture!==!0,z=Ue.__version===void 0||re===!0,q=te.dataReady,oe=U(_,ce);if(_.isDepthTexture)Ie=E(_.format===Rr,_.type),z&&(b?t.texStorage2D(n.TEXTURE_2D,1,Ie,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Ie,ce.width,ce.height,0,_e,We,null));else if(_.isDataTexture)if(S.length>0){b&&z&&t.texStorage2D(n.TEXTURE_2D,oe,Ie,S[0].width,S[0].height);for(let W=0,G=S.length;W<G;W++)A=S[W],b?q&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,A.width,A.height,_e,We,A.data):t.texImage2D(n.TEXTURE_2D,W,Ie,A.width,A.height,0,_e,We,A.data);_.generateMipmaps=!1}else b?(z&&t.texStorage2D(n.TEXTURE_2D,oe,Ie,ce.width,ce.height),q&&Le(_,ce,_e,We)):t.texImage2D(n.TEXTURE_2D,0,Ie,ce.width,ce.height,0,_e,We,ce.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){b&&z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Ie,S[0].width,S[0].height,ce.depth);for(let W=0,G=S.length;W<G;W++)if(A=S[W],_.format!==Fn)if(_e!==null)if(b){if(q)if(_.layerUpdates.size>0){const se=Jc(A.width,A.height,_.format,_.type);for(const pe of _.layerUpdates){const Oe=A.data.subarray(pe*se/A.data.BYTES_PER_ELEMENT,(pe+1)*se/A.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,pe,A.width,A.height,1,_e,Oe)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,A.width,A.height,ce.depth,_e,A.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,Ie,A.width,A.height,ce.depth,0,A.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else b?q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,A.width,A.height,ce.depth,_e,We,A.data):t.texImage3D(n.TEXTURE_2D_ARRAY,W,Ie,A.width,A.height,ce.depth,0,_e,We,A.data)}else{b&&z&&t.texStorage2D(n.TEXTURE_2D,oe,Ie,S[0].width,S[0].height);for(let W=0,G=S.length;W<G;W++)A=S[W],_.format!==Fn?_e!==null?b?q&&t.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,A.width,A.height,_e,A.data):t.compressedTexImage2D(n.TEXTURE_2D,W,Ie,A.width,A.height,0,A.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):b?q&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,A.width,A.height,_e,We,A.data):t.texImage2D(n.TEXTURE_2D,W,Ie,A.width,A.height,0,_e,We,A.data)}else if(_.isDataArrayTexture)if(b){if(z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Ie,ce.width,ce.height,ce.depth),q)if(_.layerUpdates.size>0){const W=Jc(ce.width,ce.height,_.format,_.type);for(const G of _.layerUpdates){const se=ce.data.subarray(G*W/ce.data.BYTES_PER_ELEMENT,(G+1)*W/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,G,ce.width,ce.height,1,_e,We,se)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,_e,We,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,ce.width,ce.height,ce.depth,0,_e,We,ce.data);else if(_.isData3DTexture)b?(z&&t.texStorage3D(n.TEXTURE_3D,oe,Ie,ce.width,ce.height,ce.depth),q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,_e,We,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,ce.width,ce.height,ce.depth,0,_e,We,ce.data);else if(_.isFramebufferTexture){if(z)if(b)t.texStorage2D(n.TEXTURE_2D,oe,Ie,ce.width,ce.height);else{let W=ce.width,G=ce.height;for(let se=0;se<oe;se++)t.texImage2D(n.TEXTURE_2D,se,Ie,W,G,0,_e,We,null),W>>=1,G>>=1}}else if(S.length>0){if(b&&z){const W=rt(S[0]);t.texStorage2D(n.TEXTURE_2D,oe,Ie,W.width,W.height)}for(let W=0,G=S.length;W<G;W++)A=S[W],b?q&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,_e,We,A):t.texImage2D(n.TEXTURE_2D,W,Ie,_e,We,A);_.generateMipmaps=!1}else if(b){if(z){const W=rt(ce);t.texStorage2D(n.TEXTURE_2D,oe,Ie,W.width,W.height)}q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,We,ce)}else t.texImage2D(n.TEXTURE_2D,0,Ie,_e,We,ce);m(_)&&f(ee),Ue.__version=te.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Q(w,_,H){if(_.image.length!==6)return;const ee=be(w,_),re=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+H);const te=i.get(re);if(re.version!==te.__version||ee===!0){t.activeTexture(n.TEXTURE0+H);const Ue=dt.getPrimaries(dt.workingColorSpace),de=_.colorSpace===Di?null:dt.getPrimaries(_.colorSpace),De=_.colorSpace===Di||Ue===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Ce=_.isCompressedTexture||_.image[0].isCompressedTexture,ce=_.image[0]&&_.image[0].isDataTexture,_e=[];for(let G=0;G<6;G++)!Ce&&!ce?_e[G]=x(_.image[G],!0,s.maxCubemapSize):_e[G]=ce?_.image[G].image:_.image[G],_e[G]=st(_,_e[G]);const We=_e[0],Ie=r.convert(_.format,_.colorSpace),A=r.convert(_.type),S=P(_.internalFormat,Ie,A,_.colorSpace),b=_.isVideoTexture!==!0,z=te.__version===void 0||ee===!0,q=re.dataReady;let oe=U(_,We);ae(n.TEXTURE_CUBE_MAP,_);let W;if(Ce){b&&z&&t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,S,We.width,We.height);for(let G=0;G<6;G++){W=_e[G].mipmaps;for(let se=0;se<W.length;se++){const pe=W[se];_.format!==Fn?Ie!==null?b?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,se,0,0,pe.width,pe.height,Ie,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,se,S,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,se,0,0,pe.width,pe.height,Ie,A,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,se,S,pe.width,pe.height,0,Ie,A,pe.data)}}}else{if(W=_.mipmaps,b&&z){W.length>0&&oe++;const G=rt(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,S,G.width,G.height)}for(let G=0;G<6;G++)if(ce){b?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,_e[G].width,_e[G].height,Ie,A,_e[G].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,S,_e[G].width,_e[G].height,0,Ie,A,_e[G].data);for(let se=0;se<W.length;se++){const Oe=W[se].image[G].image;b?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,se+1,0,0,Oe.width,Oe.height,Ie,A,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,se+1,S,Oe.width,Oe.height,0,Ie,A,Oe.data)}}else{b?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,Ie,A,_e[G]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,S,Ie,A,_e[G]);for(let se=0;se<W.length;se++){const pe=W[se];b?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,se+1,0,0,Ie,A,pe.image[G]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,se+1,S,Ie,A,pe.image[G])}}}m(_)&&f(n.TEXTURE_CUBE_MAP),te.__version=re.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Me(w,_,H,ee,re,te){const Ue=r.convert(H.format,H.colorSpace),de=r.convert(H.type),De=P(H.internalFormat,Ue,de,H.colorSpace),Ce=i.get(_),ce=i.get(H);if(ce.__renderTarget=_,!Ce.__hasExternalTextures){const _e=Math.max(1,_.width>>te),We=Math.max(1,_.height>>te);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,te,De,_e,We,_.depth,0,Ue,de,null):t.texImage2D(re,te,De,_e,We,0,Ue,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,re,ce.__webglTexture,0,it(_)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,re,ce.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(w,_,H){if(n.bindRenderbuffer(n.RENDERBUFFER,w),_.depthBuffer){const ee=_.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,te=E(_.stencilBuffer,re),Ue=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=it(_);ge(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,te,_.width,_.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,te,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,te,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,w)}else{const ee=_.textures;for(let re=0;re<ee.length;re++){const te=ee[re],Ue=r.convert(te.format,te.colorSpace),de=r.convert(te.type),De=P(te.internalFormat,Ue,de,te.colorSpace),Ce=it(_);H&&ge(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,De,_.width,_.height):ge(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,De,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,De,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(_.depthTexture);ee.__renderTarget=_,(!ee.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),j(_.depthTexture,0);const re=ee.__webglTexture,te=it(_);if(_.depthTexture.format===Ar)ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(_.depthTexture.format===Rr)ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function He(w){const _=i.get(w),H=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){const ee=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ee){const re=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),_.__depthDisposeCallback=re}_.__boundDepthTexture=ee}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const ee=w.texture.mipmaps;ee&&ee.length>0?Ae(_.__webglFramebuffer[0],w):Ae(_.__webglFramebuffer,w)}else if(H){_.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ee]),_.__webglDepthbuffer[ee]===void 0)_.__webglDepthbuffer[ee]=n.createRenderbuffer(),ye(_.__webglDepthbuffer[ee],w,!1);else{const re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=_.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,te)}}else{const ee=w.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ye(_.__webglDepthbuffer,w,!1);else{const re=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(w,_,H){const ee=i.get(w);_!==void 0&&Me(ee.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&He(w)}function R(w){const _=w.texture,H=i.get(w),ee=i.get(_);w.addEventListener("dispose",F);const re=w.textures,te=w.isWebGLCubeRenderTarget===!0,Ue=re.length>1;if(Ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=_.version,a.memory.textures++),te){H.__webglFramebuffer=[];for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer[de]=[];for(let De=0;De<_.mipmaps.length;De++)H.__webglFramebuffer[de][De]=n.createFramebuffer()}else H.__webglFramebuffer[de]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer=[];for(let de=0;de<_.mipmaps.length;de++)H.__webglFramebuffer[de]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let de=0,De=re.length;de<De;de++){const Ce=i.get(re[de]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&ge(w)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let de=0;de<re.length;de++){const De=re[de];H.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[de]);const Ce=r.convert(De.format,De.colorSpace),ce=r.convert(De.type),_e=P(De.internalFormat,Ce,ce,De.colorSpace,w.isXRRenderTarget===!0),We=it(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,_e,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,H.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),ae(n.TEXTURE_CUBE_MAP,_);for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0)for(let De=0;De<_.mipmaps.length;De++)Me(H.__webglFramebuffer[de][De],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,De);else Me(H.__webglFramebuffer[de],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(_)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let de=0,De=re.length;de<De;de++){const Ce=re[de],ce=i.get(Ce);let _e=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(_e=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,ce.__webglTexture),ae(_e,Ce),Me(H.__webglFramebuffer,w,Ce,n.COLOR_ATTACHMENT0+de,_e,0),m(Ce)&&f(_e)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(de=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ee.__webglTexture),ae(de,_),_.mipmaps&&_.mipmaps.length>0)for(let De=0;De<_.mipmaps.length;De++)Me(H.__webglFramebuffer[De],w,_,n.COLOR_ATTACHMENT0,de,De);else Me(H.__webglFramebuffer,w,_,n.COLOR_ATTACHMENT0,de,0);m(_)&&f(de),t.unbindTexture()}w.depthBuffer&&He(w)}function ft(w){const _=w.textures;for(let H=0,ee=_.length;H<ee;H++){const re=_[H];if(m(re)){const te=C(w),Ue=i.get(re).__webglTexture;t.bindTexture(te,Ue),f(te),t.unbindTexture()}}}const Ne=[],Re=[];function Ee(w){if(w.samples>0){if(ge(w)===!1){const _=w.textures,H=w.width,ee=w.height;let re=n.COLOR_BUFFER_BIT;const te=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(w),de=_.length>1;if(de)for(let Ce=0;Ce<_.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const De=w.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ce=0;Ce<_.length;Ce++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);const ce=i.get(_[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,H,ee,0,0,H,ee,re,n.NEAREST),l===!0&&(Ne.length=0,Re.length=0,Ne.push(n.COLOR_ATTACHMENT0+Ce),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ne.push(te),Re.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Ce=0;Ce<_.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);const ce=i.get(_[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const _=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function it(w){return Math.min(s.maxSamples,w.samples)}function ge(w){const _=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ge(w){const _=a.render.frame;u.get(w)!==_&&(u.set(w,_),w.update())}function st(w,_){const H=w.colorSpace,ee=w.format,re=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==Ks&&H!==Di&&(dt.getTransfer(H)===gt?(ee!==Fn||re!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),_}function rt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=V,this.setTexture2D=j,this.setTexture2DArray=ie,this.setTexture3D=le,this.setTextureCube=J,this.rebindTextures=ct,this.setupRenderTarget=R,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ge}function n_(n,e){function t(i,s=Di){let r;const a=dt.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===Jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ed)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zu)return n.BYTE;if(i===Ju)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===Zl)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===ni)return n.HALF_FLOAT;if(i===td)return n.ALPHA;if(i===nd)return n.RGB;if(i===Fn)return n.RGBA;if(i===Ar)return n.DEPTH_COMPONENT;if(i===Rr)return n.DEPTH_STENCIL;if(i===id)return n.RED;if(i===ec)return n.RED_INTEGER;if(i===sd)return n.RG;if(i===tc)return n.RG_INTEGER;if(i===nc)return n.RGBA_INTEGER;if(i===ya||i===Ea||i===Ta||i===ba)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nl||i===il||i===sl||i===rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===ol||i===ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===al||i===ol)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ll)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cl||i===ul||i===dl||i===fl||i===hl||i===pl||i===ml||i===gl||i===_l||i===vl||i===xl||i===Ml||i===Sl||i===yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===El||i===Tl||i===bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===El)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===Al||i===Rl||i===Cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s_=`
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

}`;class r_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Md(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Qt({vertexShader:i_,fragmentShader:s_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new rs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a_ extends er{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",m=new r_,f={},C=t.getContextAttributes();let P=null,E=null;const U=[],D=[],F=new Fe;let O=null;const M=new _n;M.viewport=new Mt;const v=new _n;v.viewport=new Mt;const N=[M,v],V=new wh;let X=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=U[Z];return Q===void 0&&(Q=new Ao,U[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=U[Z];return Q===void 0&&(Q=new Ao,U[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=U[Z];return Q===void 0&&(Q=new Ao,U[Z]=Q),Q.getHandSpace()};function j(Z){const Q=D.indexOf(Z.inputSource);if(Q===-1)return;const Me=U[Q];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,c||a),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ie(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",le);for(let Z=0;Z<U.length;Z++){const Q=D[Z];Q!==null&&(D[Z]=null,U[Z].disconnect(Q))}X=null,ne=null,m.reset();for(const Z in f)delete f[Z];e.setRenderTarget(P),p=null,h=null,d=null,s=null,E=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(O),e.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",le),C.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(F),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,ye=null,Ae=null;C.depth&&(Ae=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=C.stencil?Rr:Ar,ye=C.stencil?wr:ds);const He={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(He),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new zn(h.textureWidth,h.textureHeight,{format:Fn,type:si,depthTexture:new xd(h.textureWidth,h.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const Me={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new zn(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(Z){for(let Q=0;Q<Z.removed.length;Q++){const Me=Z.removed[Q],ye=D.indexOf(Me);ye>=0&&(D[ye]=null,U[ye].disconnect(Me))}for(let Q=0;Q<Z.added.length;Q++){const Me=Z.added[Q];let ye=D.indexOf(Me);if(ye===-1){for(let He=0;He<U.length;He++)if(He>=D.length){D.push(Me),ye=He;break}else if(D[He]===null){D[He]=Me,ye=He;break}if(ye===-1)break}const Ae=U[ye];Ae&&Ae.connect(Me)}}const J=new I,he=new I;function T(Z,Q,Me){J.setFromMatrixPosition(Q.matrixWorld),he.setFromMatrixPosition(Me.matrixWorld);const ye=J.distanceTo(he),Ae=Q.projectionMatrix.elements,He=Me.projectionMatrix.elements,ct=Ae[14]/(Ae[10]-1),R=Ae[14]/(Ae[10]+1),ft=(Ae[9]+1)/Ae[5],Ne=(Ae[9]-1)/Ae[5],Re=(Ae[8]-1)/Ae[0],Ee=(He[8]+1)/He[0],it=ct*Re,ge=ct*Ee,Ge=ye/(-Re+Ee),st=Ge*-Re;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(st),Z.translateZ(Ge),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ae[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const rt=ct+Ge,w=R+Ge,_=it-st,H=ge+(ye-st),ee=ft*R/w*rt,re=Ne*R/w*rt;Z.projectionMatrix.makePerspective(_,H,ee,re,rt,w),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function $(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,Me=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),V.near=v.near=M.near=Q,V.far=v.far=M.far=Me,(X!==V.near||ne!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),X=V.near,ne=V.far),V.layers.mask=Z.layers.mask|6,M.layers.mask=V.layers.mask&3,v.layers.mask=V.layers.mask&5;const ye=Z.parent,Ae=V.cameras;$(V,ye);for(let He=0;He<Ae.length;He++)$(Ae[He],ye);Ae.length===2?T(V,M,v):V.projectionMatrix.copy(M.projectionMatrix),ae(Z,V,ye)};function ae(Z,Q,Me){Me===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Cr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Z){return f[Z]};let be=null;function Te(Z,Q){if(u=Q.getViewerPose(c||a),g=Q,u!==null){const Me=u.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let ye=!1;Me.length!==V.cameras.length&&(V.cameras.length=0,ye=!0);for(let R=0;R<Me.length;R++){const ft=Me[R];let Ne=null;if(p!==null)Ne=p.getViewport(ft);else{const Ee=d.getViewSubImage(h,ft);Ne=Ee.viewport,R===0&&(e.setRenderTargetTextures(E,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(E))}let Re=N[R];Re===void 0&&(Re=new _n,Re.layers.enable(R),Re.viewport=new Mt,N[R]=Re),Re.matrix.fromArray(ft.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(ft.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),R===0&&(V.matrix.copy(Re.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ye===!0&&V.cameras.push(Re)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const R=d.getDepthInformation(Me[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let R=0;R<Me.length;R++){const ft=Me[R].camera;if(ft){let Ne=f[ft];Ne||(Ne=new Md,f[ft]=Ne);const Re=d.getCameraImage(ft);Ne.sourceTexture=Re}}}}for(let Me=0;Me<U.length;Me++){const ye=D[Me],Ae=U[Me];ye!==null&&Ae!==void 0&&Ae.update(ye,Q,c||a)}be&&be(Z,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Le=new Td;Le.setAnimationLoop(Te),this.setAnimationLoop=function(Z){be=Z},this.dispose=function(){}}}const $i=new ri,o_=new At;function l_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,fd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,C,P,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,E)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,C,P):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===vn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===vn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const C=e.get(f),P=C.envMap,E=C.envMapRotation;P&&(m.envMap.value=P,$i.copy(E),$i.x*=-1,$i.y*=-1,$i.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler($i)),m.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,C,P){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*C,m.scale.value=P*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,C){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===vn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const C=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function c_(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,P){const E=P.program;i.uniformBlockBinding(C,E)}function c(C,P){let E=s[C.id];E===void 0&&(g(C),E=u(C),s[C.id]=E,C.addEventListener("dispose",m));const U=P.program;i.updateUBOMapping(C,U);const D=e.render.frame;r[C.id]!==D&&(h(C),r[C.id]=D)}function u(C){const P=d();C.__bindingPointIndex=P;const E=n.createBuffer(),U=C.__size,D=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,U,D),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,P,E),E}function d(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(C){const P=s[C.id],E=C.uniforms,U=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let D=0,F=E.length;D<F;D++){const O=Array.isArray(E[D])?E[D]:[E[D]];for(let M=0,v=O.length;M<v;M++){const N=O[M];if(p(N,D,M,U)===!0){const V=N.__offset,X=Array.isArray(N.value)?N.value:[N.value];let ne=0;for(let j=0;j<X.length;j++){const ie=X[j],le=x(ie);typeof ie=="number"||typeof ie=="boolean"?(N.__data[0]=ie,n.bufferSubData(n.UNIFORM_BUFFER,V+ne,N.__data)):ie.isMatrix3?(N.__data[0]=ie.elements[0],N.__data[1]=ie.elements[1],N.__data[2]=ie.elements[2],N.__data[3]=0,N.__data[4]=ie.elements[3],N.__data[5]=ie.elements[4],N.__data[6]=ie.elements[5],N.__data[7]=0,N.__data[8]=ie.elements[6],N.__data[9]=ie.elements[7],N.__data[10]=ie.elements[8],N.__data[11]=0):(ie.toArray(N.__data,ne),ne+=le.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(C,P,E,U){const D=C.value,F=P+"_"+E;if(U[F]===void 0)return typeof D=="number"||typeof D=="boolean"?U[F]=D:U[F]=D.clone(),!0;{const O=U[F];if(typeof D=="number"||typeof D=="boolean"){if(O!==D)return U[F]=D,!0}else if(O.equals(D)===!1)return O.copy(D),!0}return!1}function g(C){const P=C.uniforms;let E=0;const U=16;for(let F=0,O=P.length;F<O;F++){const M=Array.isArray(P[F])?P[F]:[P[F]];for(let v=0,N=M.length;v<N;v++){const V=M[v],X=Array.isArray(V.value)?V.value:[V.value];for(let ne=0,j=X.length;ne<j;ne++){const ie=X[ne],le=x(ie),J=E%U,he=J%le.boundary,T=J+he;E+=he,T!==0&&U-T<le.storage&&(E+=U-T),V.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=E,E+=le.storage}}}const D=E%U;return D>0&&(E+=U-D),C.__size=E,C.__cache={},this}function x(C){const P={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(P.boundary=4,P.storage=4):C.isVector2?(P.boundary=8,P.storage=8):C.isVector3||C.isColor?(P.boundary=16,P.storage=12):C.isVector4?(P.boundary=16,P.storage=16):C.isMatrix3?(P.boundary=48,P.storage=48):C.isMatrix4?(P.boundary=64,P.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),P}function m(C){const P=C.target;P.removeEventListener("dispose",m);const E=a.indexOf(P.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function f(){for(const C in s)n.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class Bl{constructor(e={}){const{canvas:t=Wf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const C=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let U=!1;this._outputColorSpace=gn;let D=0,F=0,O=null,M=-1,v=null;const N=new Mt,V=new Mt;let X=null;const ne=new Be(0);let j=0,ie=t.width,le=t.height,J=1,he=null,T=null;const $=new Mt(0,0,ie,le),ae=new Mt(0,0,ie,le);let be=!1;const Te=new cc;let Le=!1,Z=!1;const Q=new At,Me=new I,ye=new Mt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function ct(){return O===null?J:1}let R=i;function ft(y,B){return t.getContext(y,B)}try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jl}`),t.addEventListener("webglcontextlost",q,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",W,!1),R===null){const B="webgl2";if(R=ft(B,y),R===null)throw ft(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ne,Re,Ee,it,ge,Ge,st,rt,w,_,H,ee,re,te,Ue,de,De,Ce,ce,_e,We,Ie,A,S;function b(){Ne=new M0(R),Ne.init(),Ie=new n_(R,Ne),Re=new h0(R,Ne,e,Ie),Ee=new e_(R,Ne),Re.reversedDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),it=new E0(R),ge=new Vg,Ge=new t_(R,Ne,Ee,ge,Re,Ie,it),st=new m0(E),rt=new x0(E),w=new Ch(R),A=new d0(R,w),_=new S0(R,w,it,A),H=new b0(R,_,w,it),ce=new T0(R,Re,Ge),de=new p0(ge),ee=new kg(E,st,rt,Ne,Re,A,de),re=new l_(E,ge),te=new Gg,Ue=new Kg(Ne),Ce=new u0(E,st,rt,Ee,H,p,l),De=new Jg(E,H,Re),S=new c_(R,it,Re,Ee),_e=new f0(R,Ne,it),We=new y0(R,Ne,it),it.programs=ee.programs,E.capabilities=Re,E.extensions=Ne,E.properties=ge,E.renderLists=te,E.shadowMap=De,E.state=Ee,E.info=it}b();const z=new a_(E,R);this.xr=z,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const y=Ne.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ne.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(y){y!==void 0&&(J=y,this.setSize(ie,le,!1))},this.getSize=function(y){return y.set(ie,le)},this.setSize=function(y,B,Y=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=y,le=B,t.width=Math.floor(y*J),t.height=Math.floor(B*J),Y===!0&&(t.style.width=y+"px",t.style.height=B+"px"),this.setViewport(0,0,y,B)},this.getDrawingBufferSize=function(y){return y.set(ie*J,le*J).floor()},this.setDrawingBufferSize=function(y,B,Y){ie=y,le=B,J=Y,t.width=Math.floor(y*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,y,B)},this.getCurrentViewport=function(y){return y.copy(N)},this.getViewport=function(y){return y.copy($)},this.setViewport=function(y,B,Y,K){y.isVector4?$.set(y.x,y.y,y.z,y.w):$.set(y,B,Y,K),Ee.viewport(N.copy($).multiplyScalar(J).round())},this.getScissor=function(y){return y.copy(ae)},this.setScissor=function(y,B,Y,K){y.isVector4?ae.set(y.x,y.y,y.z,y.w):ae.set(y,B,Y,K),Ee.scissor(V.copy(ae).multiplyScalar(J).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(y){Ee.setScissorTest(be=y)},this.setOpaqueSort=function(y){he=y},this.setTransparentSort=function(y){T=y},this.getClearColor=function(y){return y.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(y=!0,B=!0,Y=!0){let K=0;if(y){let k=!1;if(O!==null){const ue=O.texture.format;k=ue===nc||ue===tc||ue===ec}if(k){const ue=O.texture.type,Se=ue===si||ue===ds||ue===br||ue===wr||ue===Jl||ue===Ql,Pe=Ce.getClearColor(),we=Ce.getClearAlpha(),qe=Pe.r,Ye=Pe.g,Ve=Pe.b;Se?(g[0]=qe,g[1]=Ye,g[2]=Ve,g[3]=we,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=qe,x[1]=Ye,x[2]=Ve,x[3]=we,R.clearBufferiv(R.COLOR,0,x))}else K|=R.COLOR_BUFFER_BIT}B&&(K|=R.DEPTH_BUFFER_BIT),Y&&(K|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",q,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",W,!1),Ce.dispose(),te.dispose(),Ue.dispose(),ge.dispose(),st.dispose(),rt.dispose(),H.dispose(),A.dispose(),S.dispose(),ee.dispose(),z.dispose(),z.removeEventListener("sessionstart",ke),z.removeEventListener("sessionend",Ke),yt.stop()};function q(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const y=it.autoReset,B=De.enabled,Y=De.autoUpdate,K=De.needsUpdate,k=De.type;b(),it.autoReset=y,De.enabled=B,De.autoUpdate=Y,De.needsUpdate=K,De.type=k}function W(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function G(y){const B=y.target;B.removeEventListener("dispose",G),se(B)}function se(y){pe(y),ge.remove(y)}function pe(y){const B=ge.get(y).programs;B!==void 0&&(B.forEach(function(Y){ee.releaseProgram(Y)}),y.isShaderMaterial&&ee.releaseShaderCache(y))}this.renderBufferDirect=function(y,B,Y,K,k,ue){B===null&&(B=Ae);const Se=k.isMesh&&k.matrixWorld.determinant()<0,Pe=Rt(y,B,Y,K,k);Ee.setMaterial(K,Se);let we=Y.index,qe=1;if(K.wireframe===!0){if(we=_.getWireframeAttribute(Y),we===void 0)return;qe=2}const Ye=Y.drawRange,Ve=Y.attributes.position;let at=Ye.start*qe,xt=(Ye.start+Ye.count)*qe;ue!==null&&(at=Math.max(at,ue.start*qe),xt=Math.min(xt,(ue.start+ue.count)*qe)),we!==null?(at=Math.max(at,0),xt=Math.min(xt,we.count)):Ve!=null&&(at=Math.max(at,0),xt=Math.min(xt,Ve.count));const Ft=xt-at;if(Ft<0||Ft===1/0)return;A.setup(k,K,Pe,Y,we);let wt,Et=_e;if(we!==null&&(wt=w.get(we),Et=We,Et.setIndex(wt)),k.isMesh)K.wireframe===!0?(Ee.setLineWidth(K.wireframeLinewidth*ct()),Et.setMode(R.LINES)):Et.setMode(R.TRIANGLES);else if(k.isLine){let Xe=K.linewidth;Xe===void 0&&(Xe=1),Ee.setLineWidth(Xe*ct()),k.isLineSegments?Et.setMode(R.LINES):k.isLineLoop?Et.setMode(R.LINE_LOOP):Et.setMode(R.LINE_STRIP)}else k.isPoints?Et.setMode(R.POINTS):k.isSprite&&Et.setMode(R.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))Et.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Xe=k._multiDrawStarts,Dt=k._multiDrawCounts,pt=k._multiDrawCount,Sn=we?w.get(we).bytesPerElement:1,xs=ge.get(K).currentProgram.getUniforms();for(let yn=0;yn<pt;yn++)xs.setValue(R,"_gl_DrawID",yn),Et.render(Xe[yn]/Sn,Dt[yn])}else if(k.isInstancedMesh)Et.renderInstances(at,Ft,k.count);else if(Y.isInstancedBufferGeometry){const Xe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,Xe);Et.renderInstances(at,Ft,Dt)}else Et.render(at,Ft)};function Oe(y,B,Y){y.transparent===!0&&y.side===Zt&&y.forceSinglePass===!1?(y.side=vn,y.needsUpdate=!0,Tt(y,B,Y),y.side=Bi,y.needsUpdate=!0,Tt(y,B,Y),y.side=Zt):Tt(y,B,Y)}this.compile=function(y,B,Y=null){Y===null&&(Y=y),f=Ue.get(Y),f.init(B),P.push(f),Y.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),y!==Y&&y.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();const K=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ue=k.material;if(ue)if(Array.isArray(ue))for(let Se=0;Se<ue.length;Se++){const Pe=ue[Se];Oe(Pe,Y,k),K.add(Pe)}else Oe(ue,Y,k),K.add(ue)}),f=P.pop(),K},this.compileAsync=function(y,B,Y=null){const K=this.compile(y,B,Y);return new Promise(k=>{function ue(){if(K.forEach(function(Se){ge.get(Se).currentProgram.isReady()&&K.delete(Se)}),K.size===0){k(y);return}setTimeout(ue,10)}Ne.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ve=null;function ze(y){ve&&ve(y)}function ke(){yt.stop()}function Ke(){yt.start()}const yt=new Td;yt.setAnimationLoop(ze),typeof self<"u"&&yt.setContext(self),this.setAnimationLoop=function(y){ve=y,z.setAnimationLoop(y),y===null?yt.stop():yt.start()},z.addEventListener("sessionstart",ke),z.addEventListener("sessionend",Ke),this.render=function(y,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(B),B=z.getCamera()),y.isScene===!0&&y.onBeforeRender(E,y,B,O),f=Ue.get(y,P.length),f.init(B),P.push(f),Q.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Te.setFromProjectionMatrix(Q,ti,B.reversedDepth),Z=this.localClippingEnabled,Le=de.init(this.clippingPlanes,Z),m=te.get(y,C.length),m.init(),C.push(m),z.enabled===!0&&z.isPresenting===!0){const ue=E.xr.getDepthSensingMesh();ue!==null&&Ut(ue,B,-1/0,E.sortObjects)}Ut(y,B,0,E.sortObjects),m.finish(),E.sortObjects===!0&&m.sort(he,T),He=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,He&&Ce.addToRenderList(m,y),this.info.render.frame++,Le===!0&&de.beginShadows();const Y=f.state.shadowsArray;De.render(Y,y,B),Le===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,k=m.transmissive;if(f.setupLights(),B.isArrayCamera){const ue=B.cameras;if(k.length>0)for(let Se=0,Pe=ue.length;Se<Pe;Se++){const we=ue[Se];je(K,k,y,we)}He&&Ce.render(y);for(let Se=0,Pe=ue.length;Se<Pe;Se++){const we=ue[Se];en(m,y,we,we.viewport)}}else k.length>0&&je(K,k,y,B),He&&Ce.render(y),en(m,y,B);O!==null&&F===0&&(Ge.updateMultisampleRenderTarget(O),Ge.updateRenderTargetMipmap(O)),y.isScene===!0&&y.onAfterRender(E,y,B),A.resetDefaultState(),M=-1,v=null,P.pop(),P.length>0?(f=P[P.length-1],Le===!0&&de.setGlobalState(E.clippingPlanes,f.state.camera)):f=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function Ut(y,B,Y,K){if(y.visible===!1)return;if(y.layers.test(B.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(B);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Te.intersectsSprite(y)){K&&ye.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Q);const Se=H.update(y),Pe=y.material;Pe.visible&&m.push(y,Se,Pe,Y,ye.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Te.intersectsObject(y))){const Se=H.update(y),Pe=y.material;if(K&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ye.copy(y.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ye.copy(Se.boundingSphere.center)),ye.applyMatrix4(y.matrixWorld).applyMatrix4(Q)),Array.isArray(Pe)){const we=Se.groups;for(let qe=0,Ye=we.length;qe<Ye;qe++){const Ve=we[qe],at=Pe[Ve.materialIndex];at&&at.visible&&m.push(y,Se,at,Y,ye.z,Ve)}}else Pe.visible&&m.push(y,Se,Pe,Y,ye.z,null)}}const ue=y.children;for(let Se=0,Pe=ue.length;Se<Pe;Se++)Ut(ue[Se],B,Y,K)}function en(y,B,Y,K){const k=y.opaque,ue=y.transmissive,Se=y.transparent;f.setupLightsView(Y),Le===!0&&de.setGlobalState(E.clippingPlanes,Y),K&&Ee.viewport(N.copy(K)),k.length>0&&tt(k,B,Y),ue.length>0&&tt(ue,B,Y),Se.length>0&&tt(Se,B,Y),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function je(y,B,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[K.id]===void 0&&(f.state.transmissionRenderTarget[K.id]=new zn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?ni:si,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const ue=f.state.transmissionRenderTarget[K.id],Se=K.viewport||N;ue.setSize(Se.z*E.transmissionResolutionScale,Se.w*E.transmissionResolutionScale);const Pe=E.getRenderTarget(),we=E.getActiveCubeFace(),qe=E.getActiveMipmapLevel();E.setRenderTarget(ue),E.getClearColor(ne),j=E.getClearAlpha(),j<1&&E.setClearColor(16777215,.5),E.clear(),He&&Ce.render(Y);const Ye=E.toneMapping;E.toneMapping=Ni;const Ve=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),f.setupLightsView(K),Le===!0&&de.setGlobalState(E.clippingPlanes,K),tt(y,Y,K),Ge.updateMultisampleRenderTarget(ue),Ge.updateRenderTargetMipmap(ue),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let xt=0,Ft=B.length;xt<Ft;xt++){const wt=B[xt],Et=wt.object,Xe=wt.geometry,Dt=wt.material,pt=wt.group;if(Dt.side===Zt&&Et.layers.test(K.layers)){const Sn=Dt.side;Dt.side=vn,Dt.needsUpdate=!0,Lt(Et,Y,K,Xe,Dt,pt),Dt.side=Sn,Dt.needsUpdate=!0,at=!0}}at===!0&&(Ge.updateMultisampleRenderTarget(ue),Ge.updateRenderTargetMipmap(ue))}E.setRenderTarget(Pe,we,qe),E.setClearColor(ne,j),Ve!==void 0&&(K.viewport=Ve),E.toneMapping=Ye}function tt(y,B,Y){const K=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ue=y.length;k<ue;k++){const Se=y[k],Pe=Se.object,we=Se.geometry,qe=Se.group;let Ye=Se.material;Ye.allowOverride===!0&&K!==null&&(Ye=K),Pe.layers.test(Y.layers)&&Lt(Pe,B,Y,we,Ye,qe)}}function Lt(y,B,Y,K,k,ue){y.onBeforeRender(E,B,Y,K,k,ue),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(E,B,Y,K,y,ue),k.transparent===!0&&k.side===Zt&&k.forceSinglePass===!1?(k.side=vn,k.needsUpdate=!0,E.renderBufferDirect(Y,B,K,k,y,ue),k.side=Bi,k.needsUpdate=!0,E.renderBufferDirect(Y,B,K,k,y,ue),k.side=Zt):E.renderBufferDirect(Y,B,K,k,y,ue),y.onAfterRender(E,B,Y,K,k,ue)}function Tt(y,B,Y){B.isScene!==!0&&(B=Ae);const K=ge.get(y),k=f.state.lights,ue=f.state.shadowsArray,Se=k.state.version,Pe=ee.getParameters(y,k.state,ue,B,Y),we=ee.getProgramCacheKey(Pe);let qe=K.programs;K.environment=y.isMeshStandardMaterial?B.environment:null,K.fog=B.fog,K.envMap=(y.isMeshStandardMaterial?rt:st).get(y.envMap||K.environment),K.envMapRotation=K.environment!==null&&y.envMap===null?B.environmentRotation:y.envMapRotation,qe===void 0&&(y.addEventListener("dispose",G),qe=new Map,K.programs=qe);let Ye=qe.get(we);if(Ye!==void 0){if(K.currentProgram===Ye&&K.lightsStateVersion===Se)return Nt(y,Pe),Ye}else Pe.uniforms=ee.getUniforms(y),y.onBeforeCompile(Pe,E),Ye=ee.acquireProgram(Pe,we),qe.set(we,Ye),K.uniforms=Pe.uniforms;const Ve=K.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ve.clippingPlanes=de.uniform),Nt(y,Pe),K.needsLights=no(y),K.lightsStateVersion=Se,K.needsLights&&(Ve.ambientLightColor.value=k.state.ambient,Ve.lightProbe.value=k.state.probe,Ve.directionalLights.value=k.state.directional,Ve.directionalLightShadows.value=k.state.directionalShadow,Ve.spotLights.value=k.state.spot,Ve.spotLightShadows.value=k.state.spotShadow,Ve.rectAreaLights.value=k.state.rectArea,Ve.ltc_1.value=k.state.rectAreaLTC1,Ve.ltc_2.value=k.state.rectAreaLTC2,Ve.pointLights.value=k.state.point,Ve.pointLightShadows.value=k.state.pointShadow,Ve.hemisphereLights.value=k.state.hemi,Ve.directionalShadowMap.value=k.state.directionalShadowMap,Ve.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ve.spotShadowMap.value=k.state.spotShadowMap,Ve.spotLightMatrix.value=k.state.spotLightMatrix,Ve.spotLightMap.value=k.state.spotLightMap,Ve.pointShadowMap.value=k.state.pointShadowMap,Ve.pointShadowMatrix.value=k.state.pointShadowMatrix),K.currentProgram=Ye,K.uniformsList=null,Ye}function ht(y){if(y.uniformsList===null){const B=y.currentProgram.getUniforms();y.uniformsList=wa.seqWithValue(B.seq,y.uniforms)}return y.uniformsList}function Nt(y,B){const Y=ge.get(y);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Rt(y,B,Y,K,k){B.isScene!==!0&&(B=Ae),Ge.resetTextureUnits();const ue=B.fog,Se=K.isMeshStandardMaterial?B.environment:null,Pe=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ks,we=(K.isMeshStandardMaterial?rt:st).get(K.envMap||Se),qe=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ye=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ve=!!Y.morphAttributes.position,at=!!Y.morphAttributes.normal,xt=!!Y.morphAttributes.color;let Ft=Ni;K.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ft=E.toneMapping);const wt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Et=wt!==void 0?wt.length:0,Xe=ge.get(K),Dt=f.state.lights;if(Le===!0&&(Z===!0||y!==v)){const fn=y===v&&K.id===M;de.setState(K,y,fn)}let pt=!1;K.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Dt.state.version||Xe.outputColorSpace!==Pe||k.isBatchedMesh&&Xe.batching===!1||!k.isBatchedMesh&&Xe.batching===!0||k.isBatchedMesh&&Xe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Xe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Xe.instancing===!1||!k.isInstancedMesh&&Xe.instancing===!0||k.isSkinnedMesh&&Xe.skinning===!1||!k.isSkinnedMesh&&Xe.skinning===!0||k.isInstancedMesh&&Xe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Xe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Xe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Xe.instancingMorph===!1&&k.morphTexture!==null||Xe.envMap!==we||K.fog===!0&&Xe.fog!==ue||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==de.numPlanes||Xe.numIntersection!==de.numIntersection)||Xe.vertexAlphas!==qe||Xe.vertexTangents!==Ye||Xe.morphTargets!==Ve||Xe.morphNormals!==at||Xe.morphColors!==xt||Xe.toneMapping!==Ft||Xe.morphTargetsCount!==Et)&&(pt=!0):(pt=!0,Xe.__version=K.version);let Sn=Xe.currentProgram;pt===!0&&(Sn=Tt(K,B,k));let xs=!1,yn=!1,sr=!1;const It=Sn.getUniforms(),Pn=Xe.uniforms;if(Ee.useProgram(Sn.program)&&(xs=!0,yn=!0,sr=!0),K.id!==M&&(M=K.id,yn=!0),xs||v!==y){Ee.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),It.setValue(R,"projectionMatrix",y.projectionMatrix),It.setValue(R,"viewMatrix",y.matrixWorldInverse);const Mn=It.map.cameraPosition;Mn!==void 0&&Mn.setValue(R,Me.setFromMatrixPosition(y.matrixWorld)),Re.logarithmicDepthBuffer&&It.setValue(R,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&It.setValue(R,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,yn=!0,sr=!0)}if(k.isSkinnedMesh){It.setOptional(R,k,"bindMatrix"),It.setOptional(R,k,"bindMatrixInverse");const fn=k.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),It.setValue(R,"boneTexture",fn.boneTexture,Ge))}k.isBatchedMesh&&(It.setOptional(R,k,"batchingTexture"),It.setValue(R,"batchingTexture",k._matricesTexture,Ge),It.setOptional(R,k,"batchingIdTexture"),It.setValue(R,"batchingIdTexture",k._indirectTexture,Ge),It.setOptional(R,k,"batchingColorTexture"),k._colorsTexture!==null&&It.setValue(R,"batchingColorTexture",k._colorsTexture,Ge));const Ln=Y.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ce.update(k,Y,Sn),(yn||Xe.receiveShadow!==k.receiveShadow)&&(Xe.receiveShadow=k.receiveShadow,It.setValue(R,"receiveShadow",k.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Pn.envMap.value=we,Pn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&B.environment!==null&&(Pn.envMapIntensity.value=B.environmentIntensity),yn&&(It.setValue(R,"toneMappingExposure",E.toneMappingExposure),Xe.needsLights&&Ti(Pn,sr),ue&&K.fog===!0&&re.refreshFogUniforms(Pn,ue),re.refreshMaterialUniforms(Pn,K,J,le,f.state.transmissionRenderTarget[y.id]),wa.upload(R,ht(Xe),Pn,Ge)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(wa.upload(R,ht(Xe),Pn,Ge),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&It.setValue(R,"center",k.center),It.setValue(R,"modelViewMatrix",k.modelViewMatrix),It.setValue(R,"normalMatrix",k.normalMatrix),It.setValue(R,"modelMatrix",k.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const fn=K.uniformsGroups;for(let Mn=0,io=fn.length;Mn<io;Mn++){const Hi=fn[Mn];S.update(Hi,Sn),S.bind(Hi,Sn)}}return Sn}function Ti(y,B){y.ambientLightColor.needsUpdate=B,y.lightProbe.needsUpdate=B,y.directionalLights.needsUpdate=B,y.directionalLightShadows.needsUpdate=B,y.pointLights.needsUpdate=B,y.pointLightShadows.needsUpdate=B,y.spotLights.needsUpdate=B,y.spotLightShadows.needsUpdate=B,y.rectAreaLights.needsUpdate=B,y.hemisphereLights.needsUpdate=B}function no(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(y,B,Y){const K=ge.get(y);K.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ge.get(y.texture).__webglTexture=B,ge.get(y.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Y,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,B){const Y=ge.get(y);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0};const Wr=R.createFramebuffer();this.setRenderTarget=function(y,B=0,Y=0){O=y,D=B,F=Y;let K=!0,k=null,ue=!1,Se=!1;if(y){const we=ge.get(y);if(we.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(R.FRAMEBUFFER,null),K=!1;else if(we.__webglFramebuffer===void 0)Ge.setupRenderTarget(y);else if(we.__hasExternalTextures)Ge.rebindTextures(y,ge.get(y.texture).__webglTexture,ge.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ve=y.depthTexture;if(we.__boundDepthTexture!==Ve){if(Ve!==null&&ge.has(Ve)&&(y.width!==Ve.image.width||y.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(y)}}const qe=y.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Se=!0);const Ye=ge.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ye[B])?k=Ye[B][Y]:k=Ye[B],ue=!0):y.samples>0&&Ge.useMultisampledRTT(y)===!1?k=ge.get(y).__webglMultisampledFramebuffer:Array.isArray(Ye)?k=Ye[Y]:k=Ye,N.copy(y.viewport),V.copy(y.scissor),X=y.scissorTest}else N.copy($).multiplyScalar(J).floor(),V.copy(ae).multiplyScalar(J).floor(),X=be;if(Y!==0&&(k=Wr),Ee.bindFramebuffer(R.FRAMEBUFFER,k)&&K&&Ee.drawBuffers(y,k),Ee.viewport(N),Ee.scissor(V),Ee.setScissorTest(X),ue){const we=ge.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,we.__webglTexture,Y)}else if(Se){const we=B;for(let qe=0;qe<y.textures.length;qe++){const Ye=ge.get(y.textures[qe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+qe,Ye.__webglTexture,Y,we)}}else if(y!==null&&Y!==0){const we=ge.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,we.__webglTexture,Y)}M=-1},this.readRenderTargetPixels=function(y,B,Y,K,k,ue,Se,Pe=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ge.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Se!==void 0&&(we=we[Se]),we){Ee.bindFramebuffer(R.FRAMEBUFFER,we);try{const qe=y.textures[Pe],Ye=qe.format,Ve=qe.type;if(!Re.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=y.width-K&&Y>=0&&Y<=y.height-k&&(y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Pe),R.readPixels(B,Y,K,k,Ie.convert(Ye),Ie.convert(Ve),ue))}finally{const qe=O!==null?ge.get(O).__webglFramebuffer:null;Ee.bindFramebuffer(R.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(y,B,Y,K,k,ue,Se,Pe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ge.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Se!==void 0&&(we=we[Se]),we)if(B>=0&&B<=y.width-K&&Y>=0&&Y<=y.height-k){Ee.bindFramebuffer(R.FRAMEBUFFER,we);const qe=y.textures[Pe],Ye=qe.format,Ve=qe.type;if(!Re.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,at),R.bufferData(R.PIXEL_PACK_BUFFER,ue.byteLength,R.STREAM_READ),y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Pe),R.readPixels(B,Y,K,k,Ie.convert(Ye),Ie.convert(Ve),0);const xt=O!==null?ge.get(O).__webglFramebuffer:null;Ee.bindFramebuffer(R.FRAMEBUFFER,xt);const Ft=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Xf(R,Ft,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,at),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ue),R.deleteBuffer(at),R.deleteSync(Ft),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,B=null,Y=0){const K=Math.pow(2,-Y),k=Math.floor(y.image.width*K),ue=Math.floor(y.image.height*K),Se=B!==null?B.x:0,Pe=B!==null?B.y:0;Ge.setTexture2D(y,0),R.copyTexSubImage2D(R.TEXTURE_2D,Y,0,0,Se,Pe,k,ue),Ee.unbindTexture()};const Xr=R.createFramebuffer(),Yd=R.createFramebuffer();this.copyTextureToTexture=function(y,B,Y=null,K=null,k=0,ue=null){ue===null&&(k!==0?(Pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=k,k=0):ue=0);let Se,Pe,we,qe,Ye,Ve,at,xt,Ft;const wt=y.isCompressedTexture?y.mipmaps[ue]:y.image;if(Y!==null)Se=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,qe=Y.min.x,Ye=Y.min.y,Ve=Y.isBox3?Y.min.z:0;else{const Ln=Math.pow(2,-k);Se=Math.floor(wt.width*Ln),Pe=Math.floor(wt.height*Ln),y.isDataArrayTexture?we=wt.depth:y.isData3DTexture?we=Math.floor(wt.depth*Ln):we=1,qe=0,Ye=0,Ve=0}K!==null?(at=K.x,xt=K.y,Ft=K.z):(at=0,xt=0,Ft=0);const Et=Ie.convert(B.format),Xe=Ie.convert(B.type);let Dt;B.isData3DTexture?(Ge.setTexture3D(B,0),Dt=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ge.setTexture2DArray(B,0),Dt=R.TEXTURE_2D_ARRAY):(Ge.setTexture2D(B,0),Dt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);const pt=R.getParameter(R.UNPACK_ROW_LENGTH),Sn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),xs=R.getParameter(R.UNPACK_SKIP_PIXELS),yn=R.getParameter(R.UNPACK_SKIP_ROWS),sr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,wt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,wt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,qe),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ye),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ve);const It=y.isDataArrayTexture||y.isData3DTexture,Pn=B.isDataArrayTexture||B.isData3DTexture;if(y.isDepthTexture){const Ln=ge.get(y),fn=ge.get(B),Mn=ge.get(Ln.__renderTarget),io=ge.get(fn.__renderTarget);Ee.bindFramebuffer(R.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,io.__webglFramebuffer);for(let Hi=0;Hi<we;Hi++)It&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(y).__webglTexture,k,Ve+Hi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(B).__webglTexture,ue,Ft+Hi)),R.blitFramebuffer(qe,Ye,Se,Pe,at,xt,Se,Pe,R.DEPTH_BUFFER_BIT,R.NEAREST);Ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||ge.has(y)){const Ln=ge.get(y),fn=ge.get(B);Ee.bindFramebuffer(R.READ_FRAMEBUFFER,Xr),Ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,Yd);for(let Mn=0;Mn<we;Mn++)It?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ln.__webglTexture,k,Ve+Mn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ln.__webglTexture,k),Pn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,fn.__webglTexture,ue,Ft+Mn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,fn.__webglTexture,ue),k!==0?R.blitFramebuffer(qe,Ye,Se,Pe,at,xt,Se,Pe,R.COLOR_BUFFER_BIT,R.NEAREST):Pn?R.copyTexSubImage3D(Dt,ue,at,xt,Ft+Mn,qe,Ye,Se,Pe):R.copyTexSubImage2D(Dt,ue,at,xt,qe,Ye,Se,Pe);Ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Pn?y.isDataTexture||y.isData3DTexture?R.texSubImage3D(Dt,ue,at,xt,Ft,Se,Pe,we,Et,Xe,wt.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Dt,ue,at,xt,Ft,Se,Pe,we,Et,wt.data):R.texSubImage3D(Dt,ue,at,xt,Ft,Se,Pe,we,Et,Xe,wt):y.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ue,at,xt,Se,Pe,Et,Xe,wt.data):y.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ue,at,xt,wt.width,wt.height,Et,wt.data):R.texSubImage2D(R.TEXTURE_2D,ue,at,xt,Se,Pe,Et,Xe,wt);R.pixelStorei(R.UNPACK_ROW_LENGTH,pt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Sn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,xs),R.pixelStorei(R.UNPACK_SKIP_ROWS,yn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,sr),ue===0&&B.generateMipmaps&&R.generateMipmap(Dt),Ee.unbindTexture()},this.initRenderTarget=function(y){ge.get(y).__webglFramebuffer===void 0&&Ge.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ge.setTextureCube(y,0):y.isData3DTexture?Ge.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ge.setTexture2DArray(y,0):Ge.setTexture2D(y,0),Ee.unbindTexture()},this.resetState=function(){D=0,F=0,O=null,Ee.reset(),A.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const u_=[{id:"arc-rifle",name:"Arc Rifle",category:"FUZIL",slot:"primary",class:"rifle",description:"Fuzil versátil de precisão",cost:2900,damage:34,regionDamage:{head:102,body:34,legs:27},interval:.12,magazine:25,reserve:75,reloadSeconds:2.3,range:40,recoil:.7,penetration:2,mobility:.93,killReward:150,color:"#c98556",style:"rifle",fireMode:"automatic"},{id:"pulse-rifle",name:"Pulse Rifle",category:"FUZIL",slot:"primary",class:"rifle",description:"Rifle de rajada estável",cost:2650,damage:31,regionDamage:{head:93,body:31,legs:25},interval:.16,magazine:30,reserve:90,reloadSeconds:2.2,range:36,recoil:.48,penetration:2,mobility:.95,killReward:150,color:"#65b7a2",style:"rifle",fireMode:"burst"},{id:"vector-smg",name:"Vector SMG",category:"SMG",slot:"primary",class:"smg",description:"Alta cadência para curta distância",cost:1600,damage:20,regionDamage:{head:60,body:20,legs:16},interval:.075,magazine:30,reserve:90,reloadSeconds:1.9,range:20,recoil:.82,penetration:1,mobility:1.08,killReward:200,color:"#65b7a2",style:"compact",fireMode:"automatic"},{id:"striker-smg",name:"Striker SMG",category:"SMG",slot:"primary",class:"smg",description:"SMG compacta de controle fácil",cost:1250,damage:18,regionDamage:{head:54,body:18,legs:14},interval:.09,magazine:36,reserve:108,reloadSeconds:1.8,range:18,recoil:.62,penetration:1,mobility:1.1,killReward:200,color:"#77aa92",style:"compact",fireMode:"automatic"},{id:"breach-shotgun",name:"Breach Shotgun",category:"ESCOPETA",slot:"primary",class:"shotgun",description:"Potência concentrada em curta distância",cost:1850,damage:72,regionDamage:{head:108,body:72,legs:58},interval:.82,magazine:6,reserve:24,reloadSeconds:2.8,range:12,recoil:.94,penetration:0,mobility:.91,killReward:200,color:"#c17850",style:"rifle",fireMode:"pump"},{id:"longshot-sniper",name:"Longshot",category:"SNIPER",slot:"primary",class:"sniper",description:"Rifle de precisão de alto impacto",cost:4400,damage:95,regionDamage:{head:285,body:95,legs:76},interval:1.1,magazine:5,reserve:15,reloadSeconds:3.2,range:55,recoil:.35,penetration:3,mobility:.78,killReward:100,color:"#d7b95c",style:"sniper",fireMode:"semi"},{id:"scout-sniper",name:"Scout",category:"SNIPER",slot:"primary",class:"sniper",description:"Precisão leve com recarga rápida",cost:2850,damage:68,regionDamage:{head:204,body:68,legs:54},interval:.72,magazine:8,reserve:24,reloadSeconds:2.5,range:48,recoil:.48,penetration:2,mobility:.9,killReward:100,color:"#91a3ab",style:"sniper",fireMode:"semi"},{id:"mortar-lmg",name:"Mortar LMG",category:"PESADA",slot:"primary",class:"heavy",description:"Arma pesada de supressão",cost:3900,damage:29,regionDamage:{head:87,body:29,legs:23},interval:.105,magazine:60,reserve:120,reloadSeconds:4.1,range:32,recoil:1,penetration:2,mobility:.72,killReward:100,color:"#8d9275",style:"rifle",fireMode:"automatic"},{id:"ion-carbine",name:"Ion Carbine",category:"FUZIL",slot:"primary",class:"rifle",description:"Carabina leve de tiro controlado",cost:2350,damage:29,regionDamage:{head:87,body:29,legs:23},interval:.13,magazine:28,reserve:84,reloadSeconds:2.1,range:34,recoil:.54,penetration:1,mobility:1.02,killReward:150,color:"#63a7b4",style:"compact",fireMode:"automatic"},{id:"impact-rifle",name:"Impact Rifle",category:"FUZIL",slot:"primary",class:"rifle",description:"Fuzil pesado de disparo único",cost:3200,damage:42,regionDamage:{head:126,body:42,legs:34},interval:.2,magazine:20,reserve:60,reloadSeconds:2.6,range:44,recoil:.76,penetration:3,mobility:.86,killReward:150,color:"#b8845e",style:"rifle",fireMode:"semi"},{id:"handcannon-pistol",name:"Handcannon",category:"PISTOLA",slot:"secondary",class:"pistol",description:"Revólver pesado e preciso",cost:700,damage:52,regionDamage:{head:156,body:52,legs:42},interval:.42,magazine:6,reserve:24,reloadSeconds:1.7,range:30,recoil:.82,penetration:1,mobility:1.12,killReward:300,color:"#d0ae64",style:"compact",fireMode:"semi"},{id:"sidearm-pistol",name:"Sidearm",category:"PISTOLA",slot:"secondary",class:"pistol",description:"Pistola de serviço gratuita",cost:0,damage:26,regionDamage:{head:78,body:26,legs:21},interval:.24,magazine:12,reserve:36,reloadSeconds:1.4,range:24,recoil:.42,penetration:1,mobility:1.15,killReward:300,color:"#8ca4a1",style:"compact",fireMode:"semi"},{id:"switch-pistol",name:"Switch",category:"PISTOLA",slot:"secondary",class:"pistol",description:"Pistola automática de baixa potência",cost:500,damage:18,regionDamage:{head:54,body:18,legs:14},interval:.1,magazine:20,reserve:60,reloadSeconds:1.6,range:19,recoil:.68,penetration:0,mobility:1.14,killReward:300,color:"#9ca8a0",style:"compact",fireMode:"automatic"},{id:"iron-revolver",name:"Iron Revolver",category:"PISTOLA",slot:"secondary",class:"pistol",description:"Revólver de impacto",cost:850,damage:58,regionDamage:{head:174,body:58,legs:46},interval:.52,magazine:6,reserve:24,reloadSeconds:1.9,range:31,recoil:.92,penetration:1,mobility:1.08,killReward:300,color:"#b38b66",style:"compact",fireMode:"semi"},{id:"field-knife",name:"Field Knife",category:"FACA",slot:"melee",class:"knife",description:"Lâmina de combate para curta distância",cost:0,damage:45,regionDamage:{head:90,body:45,legs:36},interval:.48,magazine:0,reserve:0,reloadSeconds:0,range:2.1,recoil:0,penetration:0,mobility:1.18,killReward:600,color:"#c0d0cc",style:"compact",fireMode:"melee"}],Cd={items:u_},d_=[{id:"competitive",name:"Competitivo",tag:"RANQUEADA",description:"Partidas táticas com progressão de elo e matchmaking por habilidade.",players:"5v5 · bots",duration:"35–50 min",available:!1,locked:!0,lockReason:"Conclua o treino básico para liberar o ranqueado."},{id:"unranked",name:"Não ranqueado",tag:"PADRÃO",description:"Regras táticas completas sem alterar seu ranque.",players:"5v5 · bots",duration:"30–45 min",available:!1},{id:"quick",name:"Partida rápida",tag:"RECOMENDADO",description:"Rounds curtos contra bots para entrar direto na ação.",players:"5v5 · bots",duration:"10–15 min",available:!0},{id:"deathmatch",name:"Mata-mata",tag:"AQUECIMENTO",description:"Confronto livre com respawn e foco em mira.",players:"10 jogadores",duration:"10 min",available:!1},{id:"arms-race",name:"Corrida armamentista",tag:"PROGRESSÃO",description:"Avance pelo arsenal a cada eliminação.",players:"10 jogadores",duration:"12 min",available:!1},{id:"rotation",name:"Modo rotativo",tag:"EVENTO DO DIA",description:"Regras especiais e modificadores temporários.",players:"5v5 · bots",duration:"15 min",available:!1},{id:"training",name:"Treino",tag:"CAMPO DE TESTE",description:"Pratique mira, movimentação e fundamentos de combate.",players:"Solo",duration:"Livre",available:!1},{id:"custom",name:"Personalizada",tag:"SALA LOCAL",description:"Escolha arena e equipe para uma partida local.",players:"5v5 · bots",duration:"Variável",available:!1}],f_={items:d_},h_=800,p_=9e3,m_={win:3e3,lossStreak:[1900,2400,2900],attackPlantLossBonus:1e3},g_={plant:300,defuse:300},__={knife:600,pistol:300,smg:200,shotgun:200,rifle:150,sniper:100,heavy:100},v_=.5,gi={startingCredits:h_,creditCap:p_,roundRewards:m_,objectiveRewards:g_,killRewards:__,sellRefundRatio:v_},nr=n=>Math.min(gi.creditCap,Math.max(0,Math.floor(n)));function hc(n=gi.startingCredits){return{credits:nr(n),inventory:[],previousLoadout:[]}}function x_(n,{won:e,lossStreak:t=0,side:i="defend",planted:s=!1}){let r=e?gi.roundRewards.win:gi.roundRewards.lossStreak[Math.min(Math.max(0,t),gi.roundRewards.lossStreak.length-1)];return!e&&i==="attack"&&s&&(r+=gi.roundRewards.attackPlantLossBonus),{...n,credits:nr(n.credits+r)}}function Pd(n,e){const t=gi.objectiveRewards[e];if(t===void 0)throw new RangeError(`Objetivo desconhecido: ${e}`);return{...n,credits:nr(n.credits+t)}}function M_(n,e){const t=gi.killRewards[e];if(t===void 0)throw new RangeError(`Classe de arma desconhecida: ${e}`);return{...n,credits:nr(n.credits+t)}}function Dr(n,e){if(!e||typeof e.id!="string"||!Number.isFinite(e.cost)||e.cost<0)throw new TypeError("Item de compra inválido.");if(n.inventory.some(i=>i.id===e.id))return{ok:!1,reason:"already-owned",wallet:n};if(e.slot&&n.inventory.some(i=>i.slot===e.slot))return{ok:!1,reason:"slot-occupied",wallet:n};if(n.credits<e.cost)return{ok:!1,reason:"insufficient-credits",wallet:n};const t=[...n.inventory,{id:e.id,cost:e.cost,slot:e.slot}];return{ok:!0,wallet:{...n,credits:nr(n.credits-e.cost),inventory:t,previousLoadout:t.map(i=>({...i}))}}}function S_(n,e){const t=n.inventory.findIndex(a=>a.id===e);if(t<0)return{ok:!1,reason:"not-owned",wallet:n};const[i]=n.inventory.slice(t,t+1),s=n.inventory.filter((a,o)=>o!==t),r=Math.floor(i.cost*gi.sellRefundRatio);return{ok:!0,refund:r,wallet:{...n,credits:nr(n.credits+r),inventory:s}}}function y_(n,e){const t=n.previousLoadout.map(s=>e.find(r=>r.id===s.id));if(t.some(s=>!s))return{ok:!1,reason:"loadout-item-missing",wallet:n};let i={...n,inventory:[]};for(const s of t){const r=Dr(i,s);if(!r.ok)return{ok:!1,reason:r.reason,wallet:n};i=r.wallet}return{ok:!0,wallet:i}}function Ld(n,e){return e?n:{...n,inventory:[]}}function E_(){return hc()}const Eu=32,T_=8,b_=new Set(["kill","headshot","spike-explode","spike-plant","spike-defuse","round-start","round-win","round-lose","death","hurt"]),w_=new Set(["spike-beep"]),Tu={step:90,hit:30,headshot:30,"ui-hover":40,"ui-click":30,hurt:60,knife:80,"shot-pistol":25,"shot-rifle":25,"shot-smg":25,"shot-shotgun":40,"shot-sniper":40,"shot-heavy":25,empty:80,"spike-beep":40},A_=15,Li=n=>n<0?0:n>1?1:n,hr=(n,e)=>typeof n=="number"&&isFinite(n)?n:e,bu=n=>440*Math.pow(2,(n-69)/12),Bo={menu:{bpm:72,padType:"triangle",cutoff:700,padVol:.5,pulseVol:0,pulseNote:45,chords:[[45,52,57],[41,48,53],[48,55,60],[43,50,55]],chordSteps:16},match:{bpm:92,padType:"sawtooth",cutoff:900,padVol:.35,pulseVol:.35,pulseNote:33,chords:[[45,52,57],[45,52,59],[41,48,55],[43,50,57]],chordSteps:16},tension:{bpm:132,padType:"sawtooth",cutoff:1400,padVol:.3,pulseVol:.5,pulseNote:40,chords:[[52,59,64],[52,58,64],[50,57,62],[51,58,63]],chordSteps:16}};function R_(){const n=typeof window<"u"?window.AudioContext||window.webkitAudioContext:null;let e=null,t=null,i=null,s=null,r=null,a=null,o=0,l=!1,c=!0;const u={master:.8,sfx:1,music:.35},d=Object.create(null);let h=null,p=null,g=null;const x=new Set,m=T=>{try{return T()}catch{return}},f=()=>!l&&e&&e.state==="running";function C(){i=e.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=12,i.ratio.value=6,i.attack.value=.003,i.release.value=.2,t=e.createGain(),s=e.createGain(),r=e.createGain(),s.connect(t),r.connect(t),t.connect(i),i.connect(e.destination),P(!0);const T=Math.floor(e.sampleRate*2);a=e.createBuffer(1,T,e.sampleRate);const $=a.getChannelData(0);for(let ae=0;ae<T;ae++)$[ae]=Math.random()*2-1}function P(T){if(!e||!t)return;const $=e.currentTime,ae=(be,Te)=>{T?be.gain.value=Te:be.gain.setTargetAtTime(Te,$,.03)};ae(t,c?Li(u.master):0),ae(s,Li(u.sfx)),ae(r,Li(u.music))}function E(){m(()=>{if(!(l||!n))if(e||(e=new n({latencyHint:"interactive"}),C(),e.onstatechange=()=>{f()&&le()}),e.state!=="running"){const T=e.resume();T&&T.then&&T.then(()=>le()).catch(()=>{})}else le()})}function U(T={}){m(()=>{T.master!=null&&(u.master=Li(hr(T.master,u.master))),T.sfx!=null&&(u.sfx=Li(hr(T.sfx,u.sfx))),T.music!=null&&(u.music=Li(hr(T.music,u.music))),P(!1)})}function D(T){m(()=>{c=!!T,P(!1)})}function F(T){!f()||!T||!T.matrixWorld||m(()=>{const $=T.matrixWorld.elements,ae=e.listener;ae.positionX?(ae.positionX.value=$[12],ae.positionY.value=$[13],ae.positionZ.value=$[14],ae.forwardX.value=-$[8],ae.forwardY.value=-$[9],ae.forwardZ.value=-$[10],ae.upX.value=$[4],ae.upY.value=$[5],ae.upZ.value=$[6]):ae.setPosition&&(ae.setPosition($[12],$[13],$[14]),ae.setOrientation(-$[8],-$[9],-$[10],$[4],$[5],$[6]))})}function O(T,$,ae){const be=e.createGain();be.gain.value=$;let Te=null,Le=s;T&&typeof T.x=="number"&&(Te=e.createPanner(),Te.panningModel="HRTF",Te.distanceModel="inverse",Te.refDistance=3,Te.rolloffFactor=1.3,Te.maxDistance=90,Te.positionX?(Te.positionX.value=T.x,Te.positionY.value=T.y,Te.positionZ.value=T.z):Te.setPosition(T.x,T.y,T.z),Te.connect(s),Le=Te),be.connect(Le);const Z=[],Q={out:be,dest:Le,pending:0,sealed:!1,tailMs:ae,pv:1};function Me(){m(()=>{be.disconnect(),Te&&Te.disconnect();for(const He of Z)He.disconnect()}),o=Math.max(0,o-1)}function ye(){Q.sealed&&Q.pending===0&&!Q.done&&(Q.done=!0,Q.tailMs>0?setTimeout(Me,Q.tailMs):Me())}Q.seal=()=>{Q.sealed=!0,ye()};function Ae(He,ct){Q.pending++,He.onended=()=>{m(()=>{He.disconnect();for(const R of ct)R.disconnect()}),Q.pending--,ye()}}return Q.tone=({type:He="sine",f0:ct,f1:R=ct,t:ft=0,dur:Ne=.1,vol:Re=.5,attack:Ee=.002,lp:it=0,hp:ge=0,detune:Ge=0})=>{const st=e.currentTime+ft,rt=e.createOscillator();rt.type=He;const w=Q.pv;rt.frequency.setValueAtTime(Math.max(10,ct*w),st),R!==ct&&rt.frequency.exponentialRampToValueAtTime(Math.max(10,R*w),st+Ne),Ge&&(rt.detune.value=Ge);const _=e.createGain();_.gain.setValueAtTime(1e-4,st),_.gain.linearRampToValueAtTime(Re,st+Ee),_.gain.exponentialRampToValueAtTime(1e-4,st+Ne);const H=[_];let ee=rt;if(it){const re=e.createBiquadFilter();re.type="lowpass",re.frequency.value=it,re.Q.value=.7,ee.connect(re),ee=re,H.push(re)}if(ge){const re=e.createBiquadFilter();re.type="highpass",re.frequency.value=ge,ee.connect(re),ee=re,H.push(re)}ee.connect(_),_.connect(be),Ae(rt,H),rt.start(st),rt.stop(st+Ne+.03)},Q.noise=({type:He="bandpass",f0:ct=1e3,f1:R=ct,q:ft=.8,t:Ne=0,dur:Re=.1,vol:Ee=.5,attack:it=.001})=>{const ge=e.currentTime+Ne,Ge=e.createBufferSource();Ge.buffer=a,Ge.loop=!0;const st=e.createBiquadFilter();st.type=He,st.Q.value=ft;const rt=Q.pv;st.frequency.setValueAtTime(Math.max(20,ct*rt),ge),R!==ct&&st.frequency.exponentialRampToValueAtTime(Math.max(20,R*rt),ge+Re);const w=e.createGain();w.gain.setValueAtTime(1e-4,ge),w.gain.linearRampToValueAtTime(Ee,ge+it),w.gain.exponentialRampToValueAtTime(1e-4,ge+Re),Ge.connect(st),st.connect(w),w.connect(be),Ae(Ge,[st,w]),Ge.start(ge,Math.random()*1.5),Ge.stop(ge+Re+.03)},Q.echo=({time:He=.1,fb:ct=.4,cutoff:R=1800,wet:ft=.4})=>{const Ne=e.createDelay(1);Ne.delayTime.value=He;const Re=e.createBiquadFilter();Re.type="lowpass",Re.frequency.value=R;const Ee=e.createGain();Ee.gain.value=ct;const it=e.createGain();it.gain.value=ft,be.connect(Ne),Ne.connect(Re),Re.connect(Ee),Ee.connect(Ne),Re.connect(it),it.connect(Le),Z.push(Ne,Re,Ee,it)},Q}const M={},v=(T,$,ae=0)=>{M[T]={fn:$,tail:ae}};v("ui-click",T=>{T.tone({type:"square",f0:1400,f1:900,dur:.04,vol:.18,lp:5e3}),T.noise({type:"highpass",f0:4e3,dur:.015,vol:.12})}),v("ui-hover",T=>{T.tone({type:"sine",f0:1900,dur:.035,vol:.09})}),v("ui-confirm",T=>{T.tone({type:"triangle",f0:660,dur:.12,vol:.28}),T.tone({type:"triangle",f0:990,t:.07,dur:.22,vol:.3})}),v("ui-error",T=>{T.tone({type:"sawtooth",f0:170,f1:150,dur:.12,vol:.28,lp:1200}),T.tone({type:"sawtooth",f0:150,f1:120,t:.14,dur:.18,vol:.28,lp:1e3})}),v("shot-pistol",T=>{T.noise({type:"bandpass",f0:3e3,q:.7,dur:.06,vol:.7}),T.noise({type:"lowpass",f0:1800,f1:400,dur:.12,vol:.4}),T.tone({type:"sine",f0:220,f1:80,dur:.1,vol:.7})}),v("shot-rifle",T=>{T.noise({type:"bandpass",f0:2500,q:.6,dur:.05,vol:.8}),T.noise({type:"lowpass",f0:1400,f1:300,dur:.16,vol:.55}),T.tone({type:"sine",f0:150,f1:45,dur:.18,vol:.85})}),v("shot-smg",T=>{T.noise({type:"bandpass",f0:3600,q:.7,dur:.04,vol:.6}),T.noise({type:"lowpass",f0:2e3,f1:500,dur:.08,vol:.3}),T.tone({type:"sine",f0:190,f1:70,dur:.07,vol:.55})}),v("shot-shotgun",T=>{T.noise({type:"bandpass",f0:2e3,q:.5,dur:.09,vol:.9}),T.noise({type:"lowpass",f0:2200,f1:250,dur:.38,vol:.8}),T.tone({type:"sine",f0:110,f1:32,dur:.32,vol:.95}),T.tone({type:"sawtooth",f0:90,f1:40,dur:.15,vol:.25,lp:400}),T.echo({time:.07,fb:.25,cutoff:1200,wet:.25})},700),v("shot-sniper",T=>{T.noise({type:"bandpass",f0:2200,q:.5,dur:.07,vol:.95}),T.noise({type:"lowpass",f0:1800,f1:200,dur:.5,vol:.7}),T.tone({type:"sine",f0:95,f1:28,dur:.5,vol:1}),T.tone({type:"sine",f0:600,f1:200,dur:.12,vol:.25}),T.echo({time:.11,fb:.45,cutoff:1500,wet:.5})},1600),v("shot-heavy",T=>{T.noise({type:"bandpass",f0:1800,q:.5,dur:.07,vol:.85}),T.noise({type:"lowpass",f0:1200,f1:200,dur:.28,vol:.7}),T.tone({type:"sawtooth",f0:75,f1:33,dur:.3,vol:.5,lp:300}),T.tone({type:"sine",f0:100,f1:30,dur:.3,vol:.9})}),v("knife",T=>{T.noise({type:"bandpass",f0:1500,f1:6e3,q:1.2,dur:.18,vol:.45,attack:.05}),T.tone({type:"sine",f0:3200,f1:2800,t:.14,dur:.05,vol:.12})}),v("reload",T=>{T.noise({type:"bandpass",f0:1800,q:2,dur:.035,vol:.5}),T.tone({type:"square",f0:300,f1:180,dur:.05,vol:.18,lp:1500}),T.noise({type:"bandpass",f0:700,f1:1400,q:1.5,t:.28,dur:.1,vol:.3}),T.noise({type:"bandpass",f0:2400,q:2,t:.5,dur:.04,vol:.55}),T.tone({type:"sine",f0:140,f1:70,t:.5,dur:.09,vol:.5})}),v("empty",T=>{T.noise({type:"bandpass",f0:2800,q:3,dur:.025,vol:.4}),T.tone({type:"square",f0:700,f1:350,dur:.03,vol:.12,lp:2500})}),v("hit",T=>{T.tone({type:"sine",f0:2600,f1:2200,dur:.05,vol:.4}),T.noise({type:"highpass",f0:5e3,dur:.02,vol:.25})}),v("headshot",T=>{T.tone({type:"sine",f0:1760,dur:.5,vol:.35,attack:.001}),T.tone({type:"sine",f0:1760*2.76,dur:.3,vol:.2,attack:.001}),T.tone({type:"sine",f0:1760*5.4,dur:.15,vol:.1,attack:.001}),T.noise({type:"highpass",f0:5e3,dur:.025,vol:.3})}),v("kill",T=>{T.tone({type:"triangle",f0:784,dur:.14,vol:.35}),T.tone({type:"triangle",f0:1175,t:.1,dur:.3,vol:.38}),T.tone({type:"sine",f0:2350,t:.1,dur:.2,vol:.1})}),v("hurt",T=>{T.noise({type:"lowpass",f0:800,f1:200,dur:.22,vol:.6}),T.tone({type:"sine",f0:130,f1:60,dur:.2,vol:.7}),T.tone({type:"sawtooth",f0:200,f1:120,dur:.15,vol:.15,lp:600})}),v("step",(T,$)=>{T.noise({type:"lowpass",f0:500,f1:250,q:.7,dur:.07,vol:.5}),T.tone({type:"sine",f0:90,f1:55,dur:.07,vol:.4})}),v("death",T=>{T.tone({type:"sine",f0:320,f1:40,dur:1.2,vol:.5}),T.tone({type:"sawtooth",f0:160,f1:30,dur:1,vol:.2,lp:500}),T.noise({type:"lowpass",f0:900,f1:80,dur:.9,vol:.5})}),v("ability-dash",T=>{T.noise({type:"bandpass",f0:400,f1:3500,q:1.2,dur:.3,vol:.6,attack:.08}),T.tone({type:"sine",f0:200,f1:600,dur:.25,vol:.2})}),v("ability-slow",T=>{T.tone({type:"sine",f0:420,f1:90,dur:.9,vol:.4,attack:.05}),T.tone({type:"sawtooth",f0:210,f1:60,dur:.9,vol:.15,lp:500,attack:.05}),T.noise({type:"lowpass",f0:1500,f1:100,dur:.8,vol:.2,attack:.05})}),v("ability-heal",T=>{[523,659,784,1047,1319].forEach((ae,be)=>{T.tone({type:"sine",f0:ae,t:be*.08,dur:.35,vol:.28}),T.tone({type:"triangle",f0:ae*2,t:be*.08,dur:.25,vol:.08})})}),v("ability-slash",T=>{T.noise({type:"highpass",f0:2500,f1:9e3,q:.8,dur:.16,vol:.6,attack:.02}),T.tone({type:"sawtooth",f0:1e3,f1:280,dur:.16,vol:.2,lp:3e3}),T.tone({type:"sine",f0:3300,f1:3e3,t:.12,dur:.12,vol:.12})}),v("ability-spin",T=>{for(let $=0;$<4;$++)T.noise({type:"bandpass",f0:500+$*100,f1:1600+$*100,q:1.5,t:$*.17,dur:.2,vol:.4,attack:.05});T.tone({type:"sawtooth",f0:220,f1:520,dur:.7,vol:.12,lp:1200,attack:.1})}),v("ability-beam",T=>{T.tone({type:"sawtooth",f0:220,f1:330,dur:.8,vol:.25,lp:2500,attack:.05}),T.tone({type:"square",f0:222,f1:333,dur:.8,vol:.12,lp:2500,attack:.05}),T.tone({type:"sine",f0:1200,f1:2e3,dur:.7,vol:.15,attack:.1}),T.noise({type:"bandpass",f0:800,f1:4e3,q:1,dur:.7,vol:.2,attack:.1})}),v("spike-plant",T=>{[0,.16,.32].forEach($=>T.tone({type:"square",f0:520,t:$,dur:.09,vol:.2,lp:3e3})),T.noise({type:"bandpass",f0:1200,q:2,t:.5,dur:.05,vol:.5}),T.tone({type:"sine",f0:120,f1:50,t:.5,dur:.3,vol:.7})}),v("spike-defuse",T=>{[600,720,860,1030,1240].forEach(($,ae)=>T.tone({type:"sine",f0:$,t:ae*.11,dur:.1,vol:.28})),T.tone({type:"triangle",f0:1650,t:.6,dur:.35,vol:.3})}),v("spike-beep",(T,$)=>{const ae=Li($),be=900+ae*1100,Te=.13-ae*.07;T.tone({type:"square",f0:be,dur:Te,vol:.2,lp:4e3,attack:.001}),T.tone({type:"sine",f0:be*2,dur:Te*.7,vol:.1,attack:.001})}),v("spike-explode",T=>{T.noise({type:"bandpass",f0:2e3,q:.4,dur:.15,vol:1}),T.noise({type:"lowpass",f0:3200,f1:70,dur:2.2,vol:1}),T.tone({type:"sine",f0:70,f1:18,dur:2,vol:1}),T.tone({type:"sawtooth",f0:55,f1:25,dur:1.4,vol:.3,lp:250}),T.echo({time:.13,fb:.5,cutoff:1200,wet:.5})},2e3),v("round-start",T=>{[[392,0,.22],[392,.2,.22],[587,.4,.7]].forEach(([$,ae,be])=>{T.tone({type:"sawtooth",f0:$,t:ae,dur:be,vol:.22,lp:1800,attack:.02}),T.tone({type:"square",f0:$*1.003,t:ae,dur:be,vol:.1,lp:1500,attack:.02})})}),v("round-win",T=>{[523,659,784,1047].forEach(($,ae)=>{const be=ae===3;T.tone({type:"triangle",f0:$,t:ae*.11,dur:be?.8:.2,vol:.3}),T.tone({type:"sine",f0:$*2,t:ae*.11,dur:be?.6:.15,vol:.08})})}),v("round-lose",T=>{[392,349,311,233].forEach(($,ae)=>{const be=ae===3;T.tone({type:"sawtooth",f0:$,t:ae*.18,dur:be?.9:.25,vol:.2,lp:900,attack:.02})})}),v("buy",T=>{T.tone({type:"sine",f0:1568,dur:.12,vol:.28,attack:.001}),T.tone({type:"sine",f0:2093,t:.06,dur:.3,vol:.28,attack:.001}),T.noise({type:"highpass",f0:6e3,dur:.02,vol:.2})});function N(T,$){f()&&m(()=>{const ae=M[T];if(!ae)return;const be=$||{},Te=performance.now(),Le=Tu[T]!=null?Tu[T]:A_;if(Te-(d[T]||-1e9)<Le)return;const Z=b_.has(T)?Eu+T_:Eu;if(o>=Z)return;d[T]=Te;const Q=Li(hr(be.intensity,1)),Me=w_.has(T)?1:T==="step"?.3+.7*Q:.35+.65*Q;o++;let ye;try{ye=O(be.position,Me,ae.tail),ye.pv=(1+(Math.random()-.5)*.08)*(1+hr(be.variant,0)*.03),ae.fn(ye,Q),ye.seal()}catch{o=Math.max(0,o-1),ye&&m(()=>ye.out.disconnect())}})}function V(T,$,ae,be,Te){const Le=e.createBiquadFilter();Le.type="lowpass",Le.frequency.value=T.cutoff,Le.Q.value=.5;const Z=e.createGain(),Q=Math.min(1.5,Te*.3),Me=Math.min(2,Te*.4);Z.gain.setValueAtTime(1e-4,ae),Z.gain.linearRampToValueAtTime(T.padVol*.12,ae+Q),Z.gain.setValueAtTime(T.padVol*.12,ae+Te-Me),Z.gain.linearRampToValueAtTime(1e-4,ae+Te),Le.connect(Z),Z.connect($);let ye=0;const Ae=[];for(const He of be)for(const ct of[-8,0,8]){const R=e.createOscillator();R.type=T.padType,R.frequency.value=bu(He),R.detune.value=ct,R.connect(Le),ye++,R.onended=()=>{m(()=>R.disconnect()),--ye===0&&m(()=>{Le.disconnect(),Z.disconnect()})},Ae.push(R)}for(const He of Ae)He.start(ae),He.stop(ae+Te+.05)}function X(T,$,ae,be,Te){const Le=e.createOscillator();Le.type="sine",Le.frequency.value=bu(be);const Z=e.createGain(),Q=T.pulseVol*.22*(Te?1:.55);Z.gain.setValueAtTime(1e-4,ae),Z.gain.linearRampToValueAtTime(Q,ae+.01),Z.gain.exponentialRampToValueAtTime(1e-4,ae+.28),Le.connect(Z),Z.connect($),Le.onended=()=>m(()=>{Le.disconnect(),Z.disconnect()}),Le.start(ae),Le.stop(ae+.3)}function ne(){!f()||!p||m(()=>{const T=p,$=T.cfg,ae=60/$.bpm/2,be=e.currentTime+.35;for(T.next<e.currentTime&&(T.next=e.currentTime+.05);T.next<be;){const Te=T.step;if(Te%$.chordSteps===0){const Le=$.chords[Te/$.chordSteps%$.chords.length];V($,T.gain,T.next,Le,ae*$.chordSteps+1.2)}if($.pulseVol>0){const Le=Te%4===0;if(Le||Te%2===0){const Z=$.chords[Math.floor(Te/$.chordSteps)%$.chords.length],Q=$.pulseNote+(Z[0]-45+12)%12%12;X($,T.gain,T.next,Q+(Te%8===6?12:0),Le)}}T.step++,T.next+=ae}})}function j(){g&&(clearInterval(g),g=null)}function ie(T,$){const ae=e.currentTime;m(()=>{T.gain.cancelScheduledValues(ae),T.gain.setValueAtTime(T.gain.value,ae),T.gain.linearRampToValueAtTime(1e-4,ae+$)}),x.add(T),setTimeout(()=>{m(()=>T.disconnect()),x.delete(T)},($+3.2)*1e3)}function le(){f()&&m(()=>{const T=Bo[h]?h:null;if(p&&p.mode===T){T&&!g&&(g=setInterval(ne,100));return}if(p&&(ie(p.gain,1.5),p=null),!T){j();return}const $=e.createGain(),ae=e.currentTime;$.gain.setValueAtTime(1e-4,ae),$.gain.linearRampToValueAtTime(1,ae+1.5),$.connect(r),p={mode:T,cfg:Bo[T],gain:$,step:0,next:ae+.05},g||(g=setInterval(ne,100)),ne()})}function J(T){m(()=>{h=typeof T=="string"&&Bo[T]?T:null,le()})}function he(){m(()=>{l=!0,j(),p=null;const T=e;if(e=null,T){T.onstatechange=null;const $=T.close();$&&$.catch&&$.catch(()=>{})}})}return{unlock:E,setVolumes:U,setListener:F,sfx:N,music:J,setEnabled:D,dispose:he}}const Aa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ir{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const C_=new dc(-1,1,1,-1,0,1);class P_ extends Yt{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}}const L_=new P_;class pc{constructor(e){this._mesh=new xe(L_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,C_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Dd extends ir{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Lr.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new pc(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wu extends ir{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class D_ extends ir{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class I_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Fe);this._width=i.width,this._height=i.height,t=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ni}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dd(Aa),this.copyPass.material.blending=_i,this.clock=new Ed}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}wu!==void 0&&(a instanceof wu?i=!0:a instanceof D_&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class U_ extends ir{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Be}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const N_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class fs extends ir{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Fe(e.x,e.y):new Fe(256,256),this.clearColor=new Be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(r,a,{type:ni}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new zn(r,a,{type:ni});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new zn(r,a,{type:ni});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}const o=N_;this.highPassUniforms=Lr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Fe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Lr.clone(Aa.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:Aa.vertexShader,fragmentShader:Aa.fragmentShader,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Be,this._oldClearAlpha=1,this._basic=new ii,this._fsQuad=new pc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Fe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=fs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=fs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Fe(.5,.5)},direction:{value:new Fe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}fs.BlurDirectionX=new Fe(1,0);fs.BlurDirectionY=new Fe(0,1);const va={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class F_ extends ir{constructor(){super(),this.uniforms=Lr.clone(va.uniforms),this.material=new Mh({name:va.name,uniforms:this.uniforms,vertexShader:va.vertexShader,fragmentShader:va.fragmentShader}),this._fsQuad=new pc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===gt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$u?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ku?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Yu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const _r=sc.clamp,fe=(n,e)=>n+Math.random()*(e-n),O_={name:"AnimeStrikeFXShader",uniforms:{tDiffuse:{value:null},uVignette:{value:.3},uAberration:{value:0},uDamage:{value:0},uHeal:{value:0},uHit:{value:0},uShake:{value:new Fe}},vertexShader:`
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
  `},pr={low:null,medium:{bloomScale:.5,strength:.3,aberration:0,vignette:.28},high:{bloomScale:1,strength:.4,aberration:6e-4,vignette:.3}};function B_(n,e,t){let i=t,s="high",r=!0,a=!1,o=0;const l={damage:0,hit:0,ability:0,heal:0},c={damage:1.5,hit:7,ability:3.2,heal:1.8};let u=0,d=0,h=1;{const O=n.getSize(new Fe);u=O.x||1,d=O.y||1,h=n.getPixelRatio()}let p=null,g=null,x=null,m=null,f=null,C=!1;function P(){if(p)return;const O=new zn(1,1,{type:ni,samples:4});p=new I_(n,O),p.setPixelRatio(h),p.setSize(u,d),g=new U_(e,i),x=new fs(new Fe(u,d),.4,.25,1),m=new Dd(O_),f=new F_,p.addPass(g),p.addPass(x),p.addPass(m),p.addPass(f),E()}function E(){if(!x)return;const M=(pr[s]||pr.high).bloomScale??1,v=Math.max(2,Math.floor(u*h*M)),N=Math.max(2,Math.floor(d*h*M));fs.prototype.setSize.call(x,v,N)}function U(){return r&&pr[s]!==null&&!C}function D(O){for(const M in l)l[M]>0&&(l[M]=Math.max(0,l[M]-c[M]*O))}function F(O=1/60){if(O=_r(O,0,.1),D(O),o+=O,!U()){n.render(e,i);return}P();const M=pr[s],v=m.uniforms,N=a,V=N?.85:.72+.28*Math.sin(o*16);v.uDamage.value=Math.min(1,l.damage)*V,v.uHeal.value=Math.min(1,l.heal),v.uHit.value=Math.min(1,l.hit)*(N?.25:1),v.uVignette.value=M.vignette,v.uAberration.value=N?M.aberration*.5:M.aberration+Math.min(1,l.hit)*.0035;const X=N?0:Math.min(1,l.damage)*.0035;v.uShake.value.set(X?fe(-X,X):0,X?fe(-X,X):0),x.strength=M.strength+Math.min(1,l.ability)*(N?.25:.7),x.radius=.25,x.threshold=1,g.camera=i,p.render(O)}return{render:F,setSize(O,M,v=h){u=Math.max(1,O),d=Math.max(1,M),h=v||1,p&&(p.setPixelRatio(h),p.setSize(u,d),E())},setQuality(O){O in pr&&(s=O,E())},setEnabled(O){r=!!O},setReducedMotion(O){a=!!O},setCamera(O){O&&(i=O)},kick(O,M=1){O in l&&(l[O]=Math.min(1.5,Math.max(l[O],M)))},dispose(){C=!0,p&&(p.dispose(),p=g=x=m=f=null)}}}const bn=1800,zo={low:{cap:350,mult:.4},medium:{cap:1e3,mult:.75},high:{cap:bn,mult:1}},Au=new I(0,0,1),mr=n=>1-(1-n)*(1-n)*(1-n),Ru=new Be,mt=new I,xa=new I,Cu=new ri,Pu=new Fe;function Ki(n){return Ru.set(n??16777215),Ru}function Yn(n,e){const t=[];for(let s=0;s<n;s++)t.push(e(s));let i=0;return{items:t,acquire(){for(let r=0;r<n;r++){const a=(i+r)%n;if(!t[a].active)return i=(a+1)%n,t[a]}const s=t[i];return i=(i+1)%n,s}}}function z_(){const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.75)"),t.addColorStop(.6,"rgba(255,255,255,0.18)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,0.55)";for(const[s,r]of[[60,5],[5,60]])e.beginPath(),e.ellipse(32,32,s/2,r/2,0,0,Math.PI*2),e.fill();const i=new vd(n);return i.colorSpace=gn,i}function ji(n={}){return new ii({color:16777215,transparent:!0,blending:Jn,depthWrite:!1,...n})}const ko=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function k_(n){const e=new On;e.name="vfx-root";let t="high",i=zo.high,s=!1,r=0,a=!1;const o=[],l=A=>(o.push(A),A),c=()=>i.mult*(s?.4:1),u=A=>A<=0?0:Math.max(1,Math.round(A*c())),d=()=>s?.35:1,h=l(z_()),p=new Float32Array(bn*3),g=new Float32Array(bn*3),x=new Float32Array(bn*3),m=new Float32Array(bn),f=new Float32Array(bn*3),C=new Float32Array(bn),P=new Float32Array(bn),E=new Float32Array(bn),U=new Float32Array(bn),D=new Float32Array(bn);let F=0,O=!1;const M=l(new Yt),v=new un(p,3).setUsage(ro),N=new un(x,3).setUsage(ro),V=new un(m,1).setUsage(ro);M.setAttribute("position",v),M.setAttribute("aColor",N),M.setAttribute("aSize",V),M.setDrawRange(0,i.cap);const X=l(new Qt({uniforms:{uScale:{value:600}},vertexShader:`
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
        ${ko}
      }
    `,transparent:!0,blending:Jn,depthWrite:!1})),ne=new _d(M,X);ne.frustumCulled=!1,ne.renderOrder=5,ne.onBeforeRender=(A,S,b)=>{b.isPerspectiveCamera&&(A.getDrawingBufferSize(Pu),X.uniforms.uScale.value=Pu.y/(2*Math.tan(sc.degToRad(b.fov)/2)))},e.add(ne);function j(A,S,b,z,q,oe,W,G,se,pe,Oe,ve=0,ze=0){const ke=F;F=(F+1)%i.cap;const Ke=ke*3;p[Ke]=A,p[Ke+1]=S,p[Ke+2]=b,g[Ke]=z,g[Ke+1]=q,g[Ke+2]=oe,f[Ke]=W,f[Ke+1]=G,f[Ke+2]=se,C[ke]=pe,P[ke]=Oe,E[ke]=0,U[ke]=ve,D[ke]=ze,O=!0}function ie(A,S,b,z){return mt.set(A+fe(-1,1)*z,S+fe(-1,1)*z,b+fe(-1,1)*z).normalize()}function le(){P.fill(0),m.fill(0),x.fill(0),V.needsUpdate=!0,N.needsUpdate=!0,O=!1}function J(A){if(!O)return;let S=!1;const b=bn;for(let z=0;z<b;z++){const q=P[z];if(q<=0)continue;const oe=E[z]+A,W=z*3;if(oe>=q){P[z]=0,m[z]=0,x[W]=x[W+1]=x[W+2]=0;continue}S=!0,E[z]=oe;const G=oe/q,se=1/(1+D[z]*A);g[W]*=se,g[W+1]=g[W+1]*se-U[z]*A,g[W+2]*=se,p[W]+=g[W]*A,p[W+1]+=g[W+1]*A,p[W+2]+=g[W+2]*A;const pe=(1-G)*(1-G);x[W]=f[W]*pe,x[W+1]=f[W+1]*pe,x[W+2]=f[W+2]*pe,m[z]=C[z]*(1-G*.6)}O=S,v.needsUpdate=!0,N.needsUpdate=!0,V.needsUpdate=!0}const he=Yn(12,()=>{const A=l(new za({map:h,transparent:!0,blending:Jn,depthWrite:!1,opacity:0})),S=new Dl(A);return S.visible=!1,S.renderOrder=6,e.add(S),{active:!1,sprite:S,material:A,age:0,dur:.1,size:1,grow:1,opacity:1}});function T(A,S,b,z,q,oe,W=1,G=1.5){const se=he.acquire();se.active=!0,se.age=0,se.dur=q,se.size=z,se.grow=G,se.opacity=W,se.material.color.copy(oe).multiplyScalar(1.6),se.material.rotation=fe(0,Math.PI*2),se.sprite.position.set(A,S,b),se.sprite.scale.setScalar(z),se.sprite.visible=!0}function $(A){for(const S of he.items){if(!S.active)continue;S.age+=A;const b=S.age/S.dur;if(b>=1){S.active=!1,S.sprite.visible=!1;continue}S.material.opacity=S.opacity*(1-b)*(1-b*.5),S.sprite.scale.setScalar(S.size*(1+(S.grow-1)*mr(b)))}}const ae=l(new Yt);ae.setAttribute("position",new St([-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,0,-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5],3)),ae.setAttribute("color",new St([0,0,1,1,0,0,1,1].flatMap(A=>[A,A,A]),3)),ae.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);const be=Yn(40,()=>{const A=l(ji({vertexColors:!0,side:Zt})),S=new xe(ae,A);return S.visible=!1,S.frustumCulled=!1,S.renderOrder=4,e.add(S),{active:!1,mesh:S,material:A,age:0,dur:.12,width:.03,sx:0,sy:0,sz:0,dx:0,dy:0,dz:0,length:1}});function Te(A,S,b,z,q,oe,W,G,se,pe=1.6){const Oe=z-A,ve=q-S,ze=oe-b,ke=Math.hypot(Oe,ve,ze);if(ke<1e-4)return;const Ke=be.acquire();Ke.active=!0,Ke.age=0,Ke.dur=Math.max(.02,G),Ke.width=se,Ke.sx=A,Ke.sy=S,Ke.sz=b,Ke.dx=Oe,Ke.dy=ve,Ke.dz=ze,Ke.length=ke,Ke.material.color.copy(W).multiplyScalar(pe),Ke.material.opacity=1,mt.set(Oe/ke,ve/ke,ze/ke),Ke.mesh.quaternion.setFromUnitVectors(Au,mt),Ke.mesh.visible=!0,Le(Ke)}function Le(A){const S=_r(A.age/A.dur,0,1),b=Math.min(1,S/.7),z=Math.max(0,(S-.3)/.7),q=(b+z)*.5;A.mesh.position.set(A.sx+A.dx*q,A.sy+A.dy*q,A.sz+A.dz*q);const oe=A.width*(1-S*.5);A.mesh.scale.set(oe,oe,Math.max(.001,(b-z)*A.length)),A.material.opacity=1-S*S*.6}function Z(A){for(const S of be.items)if(S.active){if(S.age+=A,S.age>=S.dur){S.active=!1,S.mesh.visible=!1;continue}Le(S)}}const Q=l(new $a(.82,1,56).rotateX(-Math.PI/2)),Me=Yn(24,()=>{const A=l(ji({side:Zt,opacity:0})),S=new xe(Q,A);return S.visible=!1,S.frustumCulled=!1,S.renderOrder=3,e.add(S),{active:!1,mesh:S,material:A,age:0,dur:.5,radius:1,start:.15,alpha:.9}});function ye(A,S,b,z,q,oe,W=.15,G=.9){const se=Me.acquire();se.active=!0,se.age=0,se.dur=Math.max(.05,oe),se.radius=q,se.start=W,se.alpha=G,se.material.color.copy(z).multiplyScalar(1.4),se.mesh.position.set(A,S+.04,b),se.mesh.scale.setScalar(Math.max(.01,q*W)),se.mesh.visible=!0}function Ae(A){for(const S of Me.items){if(!S.active)continue;S.age+=A;const b=S.age/S.dur;if(b>=1){S.active=!1,S.mesh.visible=!1;continue}S.mesh.scale.setScalar(S.radius*(S.start+(1-S.start)*mr(b))),S.material.opacity=S.alpha*Math.pow(1-b,1.3)}}const He=l(new Mi(.3,.9,4,10)),ct=Yn(12,()=>{const A=l(ji({opacity:0})),S=new xe(He,A);return S.visible=!1,S.frustumCulled=!1,S.renderOrder=3,e.add(S),{active:!1,mesh:S,material:A,age:0,dur:.4,delay:0,alpha:.5}});function R(A){for(const S of ct.items){if(!S.active)continue;if(S.delay>0){if(S.delay-=A,S.delay>0)continue;S.mesh.visible=!0}S.age+=A;const b=S.age/S.dur;if(b>=1){S.active=!1,S.mesh.visible=!1;continue}S.material.opacity=S.alpha*(1-b)*(1-b);const z=1-b*.35;S.mesh.scale.set(z,1,z)}}const ft=l(new mi(1,36,20)),Ne=Yn(4,()=>{const A=l(new Qt({uniforms:{uColor:{value:new Be},uAlpha:{value:0},uTime:{value:0}},vertexShader:`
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
          ${ko}
        }
      `,transparent:!0,blending:Jn,depthWrite:!1,side:Zt})),S=new xe(ft,A);return S.visible=!1,S.frustumCulled=!1,S.renderOrder=2,e.add(S),{active:!1,mesh:S,material:A,age:0,dur:1.6,radius:3}});function Re(A){for(const S of Ne.items){if(!S.active)continue;S.age+=A;const b=S.age/S.dur;if(b>=1){S.active=!1,S.mesh.visible=!1;continue}const z=mr(Math.min(1,S.age/.25)),q=s?0:Math.sin(S.age*9)*.025;S.mesh.scale.setScalar(S.radius*(.2+.8*z)*(1+q));const oe=1-_r((b-.7)/.3,0,1);S.material.uniforms.uAlpha.value=oe*Math.min(1,S.age/.12)*(s?.7:1),S.material.uniforms.uTime.value=r}}const Ee=(()=>{const S=Math.PI*140/180,b=[],z=[],q=[];for(let W=0;W<=28;W++){const G=W/28,se=(G-.5)*S,pe=Math.pow(Math.sin(Math.PI*G),.8),Oe=1,ve=1-.34*pe;if(b.push(Math.sin(se)*Oe,0,Math.cos(se)*Oe),b.push(Math.sin(se)*ve,0,Math.cos(se)*ve),z.push(G,0,G,1),W<28){const ze=W*2;q.push(ze,ze+1,ze+2,ze+1,ze+3,ze+2)}}const oe=new Yt;return oe.setAttribute("position",new St(b,3)),oe.setAttribute("uv",new St(z,2)),oe.setIndex(q),l(oe)})(),it=Math.PI*70/180,ge=Yn(5,()=>{const A=l(new Qt({uniforms:{uColor:{value:new Be},uProgress:{value:0}},vertexShader:`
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
          ${ko}
        }
      `,transparent:!0,blending:Jn,depthWrite:!1,side:Zt})),S=new xe(Ee,A);return S.visible=!1,S.frustumCulled=!1,S.renderOrder=4,e.add(S),{active:!1,mesh:S,material:A,age:0,dur:.35}});function Ge(A){for(const S of ge.items){if(!S.active)continue;S.age+=A;const b=S.age/S.dur;if(b>=1){S.active=!1,S.mesh.visible=!1;continue}S.material.uniforms.uProgress.value=b}}const st=l(new An(1,1,1,14,1,!0).rotateX(Math.PI/2).translate(0,0,.5)),rt=Yn(4,()=>{const A=new On;A.visible=!1,A.frustumCulled=!1;const S=l(ji({opacity:.6,side:Zt})),b=l(ji({opacity:1,side:Zt})),z=new xe(st,S),q=new xe(st,b);return z.frustumCulled=q.frustumCulled=!1,z.renderOrder=4,q.renderOrder=5,A.add(z,q),e.add(A),{active:!1,group:A,halo:z,core:q,haloMat:S,coreMat:b,age:0,dur:.5,range:10,width:.3}});function w(A){for(const S of rt.items){if(!S.active)continue;S.age+=A;const b=S.age/S.dur;if(b>=1){S.active=!1,S.group.visible=!1;continue}const z=Math.min(1,S.age/.06),q=s?1:1+.12*Math.sin(S.age*90),oe=S.width*z*(1-b*b*b)*q;S.halo.scale.set(oe*1.6,oe*1.6,S.range),S.core.scale.set(oe*.45,oe*.45,S.range),S.haloMat.opacity=.55*(1-b*b),S.coreMat.opacity=1-b*b*b}}const _=l(new Vr(1,.03,6,56)),H=Yn(9,()=>{const A=l(ji({opacity:0})),S=new xe(_,A);return S.visible=!1,S.frustumCulled=!1,S.renderOrder=4,e.add(S),{active:!1,mesh:S,material:A,age:0,dur:.7,radius:1.4,speed:8,tilt:0}});function ee(A){for(const S of H.items){if(!S.active)continue;S.age+=A;const b=S.age/S.dur;if(b>=1){S.active=!1,S.mesh.visible=!1;continue}const z=S.radius*(.3+.7*mr(Math.min(1,b*1.6)));S.mesh.scale.setScalar(z),S.mesh.rotation.set(Math.PI/2+S.tilt,S.age*S.speed,0,"YXZ"),S.material.opacity=Math.pow(1-b,1.2)}}const re=Yn(6,()=>({active:!1,age:0,dur:1.4,x:0,y:0,z:0,r:1,g:1,b:1,radius:1.2,acc:0}));function te(A){for(const S of re.items)if(S.active){if(S.age+=A,S.age>=S.dur){S.active=!1;continue}for(S.acc+=46*c()*A;S.acc>=1;){S.acc-=1;const b=S.age/S.dur,z=S.age*8+S.acc*3.1,q=S.radius*(.55+.35*Math.sin(S.age*4))*(1-b*.3);j(S.x+Math.cos(z)*q,S.y+.05,S.z+Math.sin(z)*q,-Math.sin(z)*.5,fe(1.6,2.6),Math.cos(z)*.5,S.r*1.4,S.g*1.4,S.b*1.4,fe(.1,.18),fe(.6,.9),0,.4)}}}const Ue=new Be(15691850),de=Yn(3,()=>{const A=l(new za({map:h,transparent:!0,blending:Jn,depthWrite:!1,opacity:0})),S=new Dl(A);S.visible=!1,S.renderOrder=6;const b=[0,1].map(()=>{const z=l(ji({side:Zt,opacity:0})),q=new xe(Q,z);return q.visible=!1,q.frustumCulled=!1,q.renderOrder=3,e.add(q),{mesh:q,mat:z}});return e.add(S),{active:!1,sprite:S,spriteMat:A,rings:b,x:0,y:0,z:0,age:0,fade:1,stopping:!1,gen:0,sparkAcc:0}});let De=0;function Ce(A){A.active=!1,A.sprite.visible=!1;for(const S of A.rings)S.mesh.visible=!1}function ce(A){for(const S of de.items){if(!S.active)continue;if(S.age+=A,S.stopping&&(S.fade-=A/.3,S.fade<=0)){Ce(S);continue}const b=s?.8:.65+.35*Math.abs(Math.sin(S.age*4.2));S.spriteMat.opacity=.8*b*S.fade,S.sprite.scale.setScalar(.9+b*.3);for(let z=0;z<2;z++){const q=S.rings[z],oe=(S.age/1.3+z*.5)%1,W=.25+1.5*mr(oe);q.mesh.scale.setScalar(W),q.mat.opacity=(s?.35:.8)*Math.pow(1-oe,1.4)*S.fade}if(!s)for(S.sparkAcc+=A*6*c();S.sparkAcc>=1;){S.sparkAcc-=1;const z=fe(0,Math.PI*2);j(S.x+Math.cos(z)*.15,S.y+.15,S.z+Math.sin(z)*.15,fe(-.3,.3),fe(.8,1.6),fe(-.3,.3),1.8,.6,.3,fe(.05,.1),fe(.6,1),0,.6)}}}function _e(){a||e.parent!==n&&n.add(e)}_e();function We(){for(const A of he.items)A.active=!1,A.sprite.visible=!1;for(const A of be.items)A.active=!1,A.mesh.visible=!1;for(const A of Me.items)A.active=!1,A.mesh.visible=!1;for(const A of ct.items)A.active=!1,A.mesh.visible=!1;for(const A of Ne.items)A.active=!1,A.mesh.visible=!1;for(const A of ge.items)A.active=!1,A.mesh.visible=!1;for(const A of rt.items)A.active=!1,A.group.visible=!1;for(const A of H.items)A.active=!1,A.mesh.visible=!1;for(const A of re.items)A.active=!1;for(const A of de.items)Ce(A);le()}function Ie(A){return A&&A.lengthSq()>1e-8?mt.copy(A).normalize():mt.set(0,0,1)}return{attach:_e,muzzleFlash(A,S,b){const z=Ki(b),q=Ie(S),oe=q.x,W=q.y,G=q.z,se=z.r,pe=z.g,Oe=z.b,ve=d(),ze=A.x+oe*.12,ke=A.y+W*.12,Ke=A.z+G*.12;T(ze,ke,Ke,fe(.45,.65)*(s?.6:1),.07,z,ve),Te(A.x,A.y,A.z,A.x+oe*.8,A.y+W*.8,A.z+G*.8,z,.06,.13*(s?.6:1),1.8*ve+.3);for(let yt=0,Ut=u(5);yt<Ut;yt++){ie(oe,W,G,.35);const en=fe(4,10);j(ze,ke,Ke,mt.x*en,mt.y*en,mt.z*en,se*2+.4,pe*2+.4,Oe*2+.3,fe(.03,.06),fe(.1,.22),4,3)}},tracer(A,S,b,z=.12){const q=Ki(b);Te(A.x,A.y,A.z,S.x,S.y,S.z,q,z,s?.025:.035)},impact(A,S,b,{kind:z="wall"}={}){const q=Ki(b),oe=q.r,W=q.g,G=q.b,se=S?S.x:0,pe=S?S.y:1,Oe=S?S.z:0,ve=A.x+se*.03,ze=A.y+pe*.03,ke=A.z+Oe*.03;if(z==="flesh"){for(let Ke=0,yt=u(10);Ke<yt;Ke++){ie(se,pe,Oe,.9);const Ut=fe(2,5.5);j(ve,ze,ke,mt.x*Ut,mt.y*Ut+1,mt.z*Ut,oe*1.5+.2,W*1.2,G*1.2,fe(.06,.13),fe(.3,.6),14,.5)}T(ve,ze,ke,.4,.09,q,.7*d())}else{for(let Ke=0,yt=u(8);Ke<yt;Ke++){ie(se,pe,Oe,.7);const Ut=fe(3,8);j(ve,ze,ke,mt.x*Ut,mt.y*Ut,mt.z*Ut,oe*1.2+.7,W*1.2+.6,G*1.2+.5,fe(.035,.07),fe(.2,.42),9,2)}for(let Ke=0,yt=u(4);Ke<yt;Ke++){ie(se,pe,Oe,.5);const Ut=fe(.4,1.3);j(ve,ze,ke,mt.x*Ut,mt.y*Ut+.2,mt.z*Ut,oe*.3+.12,W*.3+.12,G*.3+.12,fe(.22,.4),fe(.5,.85),-.2,2.5)}T(ve,ze,ke,.35,.07,q,.8*d())}},ring(A,S,b=1.1,z=.5){ye(A.x,A.y,A.z,Ki(S),b,z)},burst(A,S,b=12,z=4){const q=Ki(S),oe=q.r,W=q.g,G=q.b;for(let se=0,pe=u(b);se<pe;se++){mt.set(fe(-1,1),fe(-.3,1),fe(-1,1)).normalize();const Oe=z*fe(.4,1);j(A.x,A.y,A.z,mt.x*Oe,mt.y*Oe,mt.z*Oe,oe*1.6,W*1.6,G*1.6,fe(.06,.14),fe(.35,.7),5,1.5)}},abilityEffect(A,S,b,z,{radius:q,range:oe,duration:W}={}){const G=Ki(z),se=G.r,pe=G.g,Oe=G.b,ve=S.x,ze=S.y,ke=S.z,Ke=Ie(b),yt=Ke.x,Ut=Ke.y,en=Ke.z;switch(A){case"dash":{const je=oe??5,tt=W??.45,Lt=Math.hypot(yt,en)||1,Tt=s?3:6;for(let ht=0;ht<Tt;ht++){const Nt=ht/Tt,Rt=ct.acquire();Rt.active=!0,Rt.age=0,Rt.dur=tt*.8,Rt.delay=Nt*tt*.3,Rt.alpha=.45*(s?.6:1),Rt.material.color.copy(G).multiplyScalar(1.3),Rt.mesh.position.set(ve+yt*je*Nt,ze+.9+Ut*je*Nt,ke+en*je*Nt),Rt.mesh.rotation.set(0,Math.atan2(yt,en),0),Rt.mesh.scale.set(1,1,1),Rt.material.opacity=0,Rt.mesh.visible=!1}for(let ht=0,Nt=s?2:5;ht<Nt;ht++){const Rt=fe(-1,1)*.5,Ti=fe(.2,1.6),no=fe(-1,1)*.5,Wr=ve-en/Lt*Rt,Xr=ke+yt/Lt*Rt;Te(Wr,ze+Ti+no*0,Xr,Wr+yt*je,ze+Ti+Ut*je,Xr+en*je,G,tt*.7,fe(.05,.14),1.2)}for(let ht=0,Nt=u(18);ht<Nt;ht++){const Rt=fe(0,1);j(ve+yt*je*Rt,ze+fe(.1,1.7),ke+en*je*Rt,fe(-.5,.5),fe(0,.6),fe(-.5,.5),se*1.5,pe*1.5,Oe*1.5,fe(.06,.12),fe(.3,.6),0,2)}ye(ve,ze,ke,G,1,.35),ye(ve+yt*je,ze+Ut*je,ke+en*je,G,.8,.35);break}case"slow":{const je=q??3,tt=W??1.6,Lt=Ne.acquire();Lt.active=!0,Lt.age=0,Lt.dur=tt,Lt.radius=je,Lt.material.uniforms.uColor.value.copy(G),Lt.material.uniforms.uAlpha.value=0,Lt.mesh.position.set(ve,ze,ke),Lt.mesh.scale.setScalar(.01),Lt.mesh.visible=!0,ye(ve,ze,ke,G,je,.7,.1,.9),ye(ve,ze,ke,G,je*.65,tt*.9,.9,.5);for(let Tt=0,ht=u(18);Tt<ht;Tt++){const Nt=fe(0,Math.PI*2),Rt=je*Math.sqrt(fe(.1,1));j(ve+Math.cos(Nt)*Rt,ze+fe(.1,je*.8),ke+Math.sin(Nt)*Rt,fe(-.2,.2),fe(.1,.5),fe(-.2,.2),se*1.3,pe*1.3,Oe*1.3,fe(.07,.14),fe(.8,1.4),0,.5)}break}case"heal":{const je=re.acquire();je.active=!0,je.age=0,je.acc=0,je.dur=W??1.4,je.x=ve,je.y=ze,je.z=ke,je.r=se,je.g=pe,je.b=Oe,je.radius=q??.9,ye(ve,ze,ke,G,(q??.9)*1.8,.7),ye(ve,ze,ke,G,(q??.9)*1.1,.9,.3,.7),T(ve,ze+.6,ke,1.2,.3,G,.5*d());break}case"slash":{const je=q??2.2,tt=ge.acquire();tt.active=!0,tt.age=0,tt.dur=W??.35,tt.material.uniforms.uColor.value.copy(G),tt.material.uniforms.uProgress.value=0,Cu.set(0,Math.atan2(yt,en),fe(-.5,.5),"YXZ"),tt.mesh.quaternion.setFromEuler(Cu),tt.mesh.position.set(ve,ze+1.1,ke),tt.mesh.scale.setScalar(je),tt.mesh.visible=!0,tt.mesh.updateMatrix();for(let Lt=0,Tt=u(12);Lt<Tt;Lt++){const ht=fe(-it,it);xa.set(Math.sin(ht),0,Math.cos(ht)).applyMatrix4(tt.mesh.matrix),j(xa.x,xa.y,xa.z,yt*fe(1,3)+fe(-1,1),fe(-.5,1),en*fe(1,3)+fe(-1,1),se*1.6+.4,pe*1.6+.4,Oe*1.6+.4,fe(.05,.1),fe(.2,.45),2,2)}break}case"spin":{const je=q??1.4,tt=W??.7,Lt=[.3,.9,1.5];for(let Tt=0;Tt<3;Tt++){const ht=H.acquire();ht.active=!0,ht.age=0,ht.dur=tt,ht.radius=je*(1-Tt*.12),ht.speed=(Tt%2===0?1:-1)*(9+Tt*2),ht.tilt=(Tt-1)*.25,ht.material.color.copy(G).multiplyScalar(1.5),ht.mesh.position.set(ve,ze+Lt[Tt],ke),ht.mesh.visible=!0}ye(ve,ze,ke,G,je*1.3,tt*.8);for(let Tt=0,ht=u(14);Tt<ht;Tt++){const Nt=fe(0,Math.PI*2);j(ve+Math.cos(Nt)*je*.6,ze+fe(.2,1.6),ke+Math.sin(Nt)*je*.6,Math.cos(Nt+1.57)*3,fe(-.3,.6),Math.sin(Nt+1.57)*3,se*1.6,pe*1.6,Oe*1.6,fe(.05,.1),fe(.3,.55),0,2)}break}case"beam":{const je=oe??12,tt=rt.acquire();tt.active=!0,tt.age=0,tt.dur=W??.5,tt.range=je,tt.width=_r(q??.3,.08,1.2),tt.haloMat.color.copy(G).multiplyScalar(1.4),tt.coreMat.color.setRGB(1.6,1.6,1.6),tt.group.position.set(ve,ze,ke),tt.group.quaternion.setFromUnitVectors(Au,Ke),tt.halo.scale.set(.001,.001,je),tt.core.scale.set(.001,.001,je),tt.group.visible=!0,T(ve,ze,ke,1.3,.2,G,.8*d());const Lt=ve+yt*je,Tt=ze+Ut*je,ht=ke+en*je;T(Lt,Tt,ht,1.6,.3,G,.8*d());for(let Nt=0,Rt=u(14);Nt<Rt;Nt++){mt.set(fe(-1,1),fe(-1,1),fe(-1,1)).normalize();const Ti=fe(2,6);j(Lt,Tt,ht,mt.x*Ti,mt.y*Ti,mt.z*Ti,se*1.6+.3,pe*1.6+.3,Oe*1.6+.3,fe(.06,.12),fe(.3,.6),4,2)}break}default:ye(ve,ze,ke,G,q??1.2,.5);break}},death(A,S){const b=Ki(S),z=b.r,q=b.g,oe=b.b,W=A.x,G=A.y,se=A.z;for(let pe=0,Oe=u(30);pe<Oe;pe++){mt.set(fe(-1,1),fe(-.2,1.2),fe(-1,1)).normalize();const ve=fe(2,7);j(W,G+.9,se,mt.x*ve,mt.y*ve,mt.z*ve,z*1.7+.2,q*1.7+.2,oe*1.7+.2,fe(.07,.17),fe(.5,1),7,1.2)}for(let pe=0,Oe=u(8);pe<Oe;pe++)j(W+fe(-.3,.3),G+.3,se+fe(-.3,.3),fe(-.3,.3),fe(1.5,3.5),fe(-.3,.3),1.2,1.2,1.2,fe(.1,.18),fe(.7,1.1),1,.8);T(W,G+.9,se,2.2,.28,b,.85*d(),1.8),ye(W,G,se,b,1.8,.55),ye(W,G,se,b,1.1,.4,.3,.7)},spikeGlow(A){const S=de.acquire();S.active&&Ce(S),S.active=!0,S.stopping=!1,S.fade=1,S.age=0,S.sparkAcc=0,S.gen=++De,S.x=A.x,S.y=A.y,S.z=A.z,S.spriteMat.color.copy(Ue).multiplyScalar(1.5),S.sprite.position.set(S.x,S.y+.25,S.z),S.sprite.visible=!0;for(const z of S.rings)z.mat.color.copy(Ue).multiplyScalar(1.5),z.mesh.position.set(S.x,S.y+.05,S.z),z.mesh.visible=!0;const b=S.gen;return{stop(){S.active&&S.gen===b&&(S.stopping=!0)}}},update(A){if(a)return;const S=_r(A,0,.1);r+=S,J(S),$(S),Z(S),Ae(S),R(S),Re(S),Ge(S),w(S),ee(S),te(S),ce(S)},clear:We,setQuality(A){if(A in zo){t=A,i=zo[A],M.setDrawRange(0,i.cap);for(let S=i.cap;S<bn;S++)P[S]=0,m[S]=0;F>=i.cap&&(F=0),V.needsUpdate=!0}},setReducedMotion(A){s=!!A},get quality(){return t},dispose(){if(!a){We(),a=!0,e.parent&&e.parent.remove(e);for(const A of o)A.dispose();o.length=0}}}}const Vs=[{id:"naruto",name:"Naruto",anime:"NARUTO",role:"Duelista",ability:"Kage Bunshin",detail:"Avanço veloz e clones que confundem a equipe rival.",mark:"螺",color:15764035,kind:"dash"},{id:"gojo",name:"Gojo Satoru",anime:"JUJUTSU KAISEN",role:"Controlador",ability:"Vazio Ilimitado",detail:"Uma zona de energia desacelera inimigos próximos.",mark:"無",color:8440267,kind:"slow"},{id:"mikasa",name:"Mikasa",anime:"ATTACK ON TITAN",role:"Duelista",ability:"Equipamento 3D",detail:"Um impulso aéreo reposiciona você em um instante.",mark:"進",color:11754569,kind:"dash"},{id:"tanjiro",name:"Tanjiro",anime:"DEMON SLAYER",role:"Sentinela",ability:"Respiração da Água",detail:"Recupera parte da vida e lança um corte de água.",mark:"水",color:5548713,kind:"heal"},{id:"zenitsu",name:"Zenitsu",anime:"DEMON SLAYER",role:"Duelista",ability:"Trovão e Relâmpago",detail:"Uma investida elétrica danifica rivais no caminho.",mark:"雷",color:14990675,kind:"slash"},{id:"kakashi",name:"Kakashi",anime:"NARUTO",role:"Iniciador",ability:"Chidori",detail:"Uma investida perfurante atinge o alvo à frente.",mark:"雷",color:9082275,kind:"slash"},{id:"itachi",name:"Itachi",anime:"NARUTO",role:"Controlador",ability:"Tsukuyomi",detail:"Um pulso de genjutsu paralisa inimigos próximos.",mark:"月",color:10963782,kind:"slow"},{id:"luffy",name:"Luffy",anime:"ONE PIECE",role:"Duelista",ability:"Gomu Gomu no Pistol",detail:"Um soco de longo alcance atinge o primeiro rival.",mark:"麦",color:14700101,kind:"beam"},{id:"ichigo",name:"Ichigo",anime:"BLEACH",role:"Duelista",ability:"Getsuga Tenshō",detail:"Uma lâmina de energia atravessa a linha de tiro.",mark:"月",color:15259044,kind:"beam"},{id:"levi",name:"Levi Ackerman",anime:"ATTACK ON TITAN",role:"Duelista",ability:"Corte Giratório",detail:"Gira em alta velocidade, ferindo inimigos ao redor.",mark:"兵",color:7965558,kind:"spin"},{id:"sasuke",name:"Sasuke Uchiha",anime:"NARUTO",role:"Duelista",ability:"Chidori Nagashi",detail:"Uma descarga elétrica atinge rivais na linha de frente.",mark:"写",color:7242918,kind:"slash"},{id:"nezuko",name:"Nezuko",anime:"DEMON SLAYER",role:"Sentinela",ability:"Explosão de Sangue",detail:"Recupera aliados próximos e espalha uma onda ardente.",mark:"禰",color:13003913,kind:"heal"},{id:"rengoku",name:"Rengoku",anime:"DEMON SLAYER",role:"Iniciador",ability:"Nona Forma: Rengoku",detail:"Um corte de fogo avança pela linha de mira.",mark:"炎",color:15043384,kind:"beam"},{id:"zoro",name:"Roronoa Zoro",anime:"ONE PIECE",role:"Duelista",ability:"Oni Giri",detail:"Um avanço de três lâminas atinge o alvo mais próximo.",mark:"刀",color:6726526,kind:"slash"},{id:"goku",name:"Goku",anime:"DRAGON BALL",role:"Duelista",ability:"Kamehameha",detail:"Uma rajada de energia alcança oponentes distantes.",mark:"亀",color:5541085,kind:"beam"}],mc=f_.items,Ir=[{id:"walls",name:"Muralha Maria",place:"MURALHAS · ATTACK ON TITAN",sky:8884875,fog:4938324,ground:5264974,path:7829349,wall:7631975,roof:7754053,accent:14385239,plant:10332555},{id:"leaf",name:"Vila da Folha",place:"KONOHA · NARUTO",sky:8559505,fog:4347210,ground:4740420,path:8418392,wall:8485736,roof:9584438,accent:13916739,plant:13150817},{id:"karakura",name:"Hueco Mundo",place:"PLANO ESPIRITUAL · BLEACH",sky:7505809,fog:3427416,ground:4279634,path:6846330,wall:6780023,roof:4478044,accent:6801083,plant:13868131},{id:"demonfall",name:"Namekusei",place:"PLANÍCIE ALIENÍGENA · DRAGON BALL",sky:7832182,fog:3490615,ground:3753272,path:9007439,wall:6707011,roof:8209721,accent:13202766,plant:8693108},{id:"jujutsu",name:"Shibuya",place:"TÓQUIO · JUJUTSU KAISEN",sky:8096149,fog:3754066,ground:4871515,path:7565675,wall:5858411,roof:3423821,accent:9010378,plant:7911080}],Jt=Cd.items.filter(n=>n.slot!=="melee"),Ra=Cd.items.find(n=>n.slot==="melee"),L=Object.fromEntries(["world","lobby","lobby-layout","menu-nav","modes-screen","mode-grid","party-invite","queue-status","queue-description","queue-timer","queue-cancel","back-to-modes","agents-screen","agent-gallery-host","agent-selection-block","agent-lore-title","agent-lore-copy","agent-stat-health","agent-stat-mobility","agent-stat-utility","maps-screen","map-gallery","map-regenerate","profile-screen","profile-screen-name","profile-avatar","profile-level","profile-xp-fill","profile-xp-label","profile-kills","profile-wins","profile-matches","profile-rounds","profile-last-match","profile-edit","credits-screen","credits-value","buy-open","buy-modal","buy-close","buy-clock","buy-credits","buy-items","buy-rebuy","buy-done","hud","agent-grid","agent-detail","selected-agent-tag","map-select","map-preview","preview-map-name","deploy-button","agent-preview","arsenal-preview","attack-score","defend-score","round-clock","round-phase","health-value","health-fill","armor-value","ammo-value","ammo-reserve","weapon-category","weapon-slot-label","weapon-hud-name","ability-name","ability-cooldown","team-rail-left","team-rail-right","player-agent","crosshair","center-message","kill-feed","interaction","interaction-text","interaction-percent","interaction-fill","objective-status","bottom-objective","objective-marker","pause-button","pause-modal","resume-button","menu-button","round-modal","round-title","round-description","round-countdown","round-kicker","next-round-button","round-menu-button","toast","touch-controls","move-pad","move-thumb","profile-gate","profile-form","profile-input","profile-name","profile-open","settings-open","settings-modal","graphics-quality","mouse-sensitivity","sensitivity-value","arsenal-modal","arsenal-open","arsenal-options","selected-weapon-name","arsenal-confirm"].map(n=>[n.replace(/-([a-z])/g,(e,t)=>t.toUpperCase()),document.getElementById(n)])),Bn=new Bl({canvas:L.world,antialias:!0,powerPreference:"high-performance"});Bn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Bn.setSize(window.innerWidth,window.innerHeight);Bn.shadowMap.enabled=!0;Bn.shadowMap.type=Hu;Bn.outputColorSpace=gn;Bn.toneMapping=Xa;Bn.toneMappingExposure=1.15;const ut=new Ll,nt=new _n(74,window.innerWidth/window.innerHeight,.08,100);nt.rotation.order="YXZ";ut.add(nt);const dn=R_(),Zs=B_(Bn,ut,nt),zi=k_(ut),V_=()=>{dn.unlock(),dn.music(vt?"match":"menu")};["pointerdown","keydown"].forEach(n=>window.addEventListener(n,V_,{once:!0}));document.addEventListener("click",n=>{n.target.closest("button, .mode-card, .agent-card, .map-card")&&dn.sfx("ui-click")});const Lu=new Ed,nn=new Ah,ja=[],gc=[],Bt=[],In=new Set,ka=new Fe,Wn=new Fe,jn={A:new I(-12,0,0),B:new I(12,0,0)},Ma=26;let $e=Vs[0];const Hr=new gh(new Uint8Array([46,51,49,255,104,111,103,255,171,176,165,255,238,235,222,255]),4,1,Fn);Hr.magFilter=xn;Hr.minFilter=xn;Hr.generateMipmaps=!1;Hr.needsUpdate=!0;let Cn=Ir[0],Ot=Jt.find(n=>n.id==="sidearm-pistol")??Jt[0],as=Ot,vr=2,Id=2,os="",ls="medium",cs=1,xr=null,Va=null,Ha=null,Bs=null,zs=null,Wt=null,Ii=null,zl="attack",Vt="attack",kl=[],Ct=null,Js=null,ln=null,Za=!1,vt=!1,kt=!1,Vo=!1,qn=!1,hs=!1,Mr=!1,Si=0,Ga=0,hi=0,Ze="lobby",wn=95,ps=40,Zn=1,Pt={attack:0,defend:0},ki=0,Qn=0,Ur=100,Qs=50,Ei=25,ms=Ot.reserve,Nr=0,Xn=0,Ca=0,Ho=0,Vl=null,Sa=null,ts=null,Fr=!1,Xt={kills:0,wins:0,matches:0,rounds:0,lastMatch:""},Rn=null,lt=hc(),Er=0,Ja=!1,Hl="all",us=!1,Gl=mc.find(n=>n.id==="quick"),Pa=null,La=null,Du=0;const H_=document.querySelector(".setup-panel"),G_=document.querySelector(".setup-row"),Vi=sc.clamp,zt=(n,e)=>n+Math.random()*(e-n),sn=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Ud=n=>n==="attack"?"TR":"CT";function W_(){L.agentGrid.innerHTML=Vs.map((n,e)=>`<button class="agent-card${e===0?" selected":""}" type="button" role="option" aria-selected="${e===0}" data-id="${n.id}" data-mark="${n.mark}" style="--agent-hue:${new Be(n.color).getHSL({}).h*360}"><span class="agent-name">${n.name}</span></button>`).join(""),L.mapSelect.innerHTML=Ir.map(n=>`<option value="${n.id}">${n.name} — ${n.place.split("·")[0].trim()}</option>`).join(""),document.getElementById("roster-count").textContent=`${Vs.length} AGENTES DISPONÍVEIS`,Wl(),Bd(),_c(),Qa(),Nd(),Da(),Hs(),L.agentGrid.addEventListener("click",n=>{const e=n.target.closest(".agent-card");e&&($e=Vs.find(t=>t.id===e.dataset.id)??Vs[0],L.agentGrid.querySelectorAll(".agent-card").forEach(t=>{const i=t===e;t.classList.toggle("selected",i),t.setAttribute("aria-selected",String(i))}),Wl())}),L.mapSelect.addEventListener("change",()=>{Iu(L.mapSelect.value)}),L.mapGallery.addEventListener("click",n=>{const e=n.target.closest("[data-map-id]");e&&Iu(e.dataset.mapId)}),L.mapRegenerate.addEventListener("click",()=>{Za&&to(Cn),Gt("LAYOUT RECONFIGURADO")}),L.modeGrid.addEventListener("click",n=>{const e=n.target.closest("[data-mode-id]");if(!e)return;const t=mc.find(i=>i.id===e.dataset.modeId);if(!t?.available){Gt(t?.lockReason??"ESTE MODO ESTÁ EM PREPARAÇÃO");return}Gl=t,Y_(t)}),L.queueCancel.addEventListener("click",Xl),L.partyInvite.addEventListener("click",()=>Gt("BOT TÁTICO ADICIONADO AO GRUPO LOCAL")),L.backToModes.addEventListener("click",()=>Wa("play")),L.menuNav.addEventListener("click",n=>{const e=n.target.closest("[data-menu-screen], [data-menu-action]");e&&(L.menuNav.querySelectorAll(".menu-nav-button").forEach(t=>{t.classList.toggle("active",t===e),t===e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")}),e.dataset.menuScreen?Wa(e.dataset.menuScreen):e.dataset.menuAction==="arsenal"?L.arsenalOpen.click():e.dataset.menuAction==="settings"?L.settingsOpen.click():e.dataset.menuAction==="exit"&&Gt("OPERAÇÃO LOCAL · FECHE ESTA ABA PARA SAIR"))}),document.querySelectorAll(".side-option").forEach(n=>n.addEventListener("click",()=>{zl=n.dataset.side,document.querySelectorAll(".side-option").forEach(e=>e.classList.toggle("selected",e===n))})),L.profileForm.addEventListener("submit",q_),L.profileOpen.addEventListener("click",()=>{L.profileInput.value=os,L.profileGate.classList.add("is-open"),L.profileInput.focus()}),L.profileEdit.addEventListener("click",()=>L.profileOpen.click()),L.settingsOpen.addEventListener("click",()=>L.settingsModal.classList.remove("hidden")),L.arsenalOpen.addEventListener("click",()=>{as=Ot,Da(),Yl(),L.arsenalModal.classList.remove("hidden")}),L.arsenalOptions.addEventListener("click",n=>{const e=n.target.closest("[data-weapon]");e&&(as=Jt.find(t=>t.id===e.dataset.weapon)??Jt[0],Da(),Yl())}),L.arsenalConfirm.addEventListener("click",()=>{Ui(as),L.arsenalModal.classList.add("hidden")}),L.buyOpen.addEventListener("click",()=>Tr(!0)),L.buyClose.addEventListener("click",()=>Tr(!1)),L.buyDone.addEventListener("click",()=>Tr(!1)),L.buyModal.addEventListener("click",n=>{const e=n.target.closest("[data-buy-action]");if(!e)return;const t=Jt.find(i=>i.id===e.dataset.weaponId);if(t){if(e.dataset.buyAction==="sell"){const i=S_(lt,t.id);if(!i.ok)return;lt=i.wallet,Ot.id===t.id&&Ui(Jt.find(s=>s.id==="sidearm-pistol")),Gt(`VENDA CONFIRMADA · +¢${i.refund}`)}else{const i=Dr(lt,t);if(!i.ok){const s=i.reason==="insufficient-credits"?"CRÉDITOS INSUFICIENTES":i.reason==="slot-occupied"?"VENDA A ARMA ATUAL PARA TROCAR DE SLOT":"ARMA JÁ ADQUIRIDA";Gt(s);return}lt=i.wallet,Ui(t)}ai(),Hs()}}),L.buyModal.querySelector(".buy-categories").addEventListener("click",n=>{const e=n.target.closest("[data-buy-category]");e&&(Hl=e.dataset.buyCategory,L.buyModal.querySelectorAll("[data-buy-category]").forEach(t=>t.classList.toggle("selected",t===e)),Hs())}),L.buyRebuy.addEventListener("click",()=>{const n=y_(lt,Jt);if(!n.ok){Gt(n.reason==="insufficient-credits"?"SALDO INSUFICIENTE PARA RECOMPRAR":"LOADOUT INDISPONÍVEL");return}lt=n.wallet;const e=lt.inventory.find(i=>i.slot==="primary"),t=Jt.find(i=>i.id===e?.id);t&&Ui(t),ai(),Hs()}),document.querySelectorAll("[data-close-modal]").forEach(n=>n.addEventListener("click",()=>{document.getElementById(n.dataset.closeModal).classList.add("hidden")})),L.graphicsQuality.value=ls,L.mouseSensitivity.value=String(Math.round(cs*100)),Uu(),L.graphicsQuality.addEventListener("change",()=>{ls=L.graphicsQuality.value,eo(),localStorage.setItem("anime-strike-graphics",ls)}),L.mouseSensitivity.addEventListener("input",()=>{cs=Number(L.mouseSensitivity.value)/100,Uu(),localStorage.setItem("anime-strike-sensitivity",String(cs))}),L.deployButton.addEventListener("click",Q_),window.addEventListener("resize",uv)}function Wl(){L.selectedAgentTag.textContent=`${$e.name.toUpperCase()} · ${$e.role.toUpperCase()}`,L.agentDetail.querySelector("strong").textContent=$e.ability,L.agentDetail.querySelector(".agent-description").textContent=`${$e.anime} · ${$e.detail}`,L.agentLoreTitle.textContent=`${$e.name.toUpperCase()} · ${$e.role.toUpperCase()}`,L.agentLoreCopy.textContent=$e.detail;const n={dash:[72,96,62],slow:[76,62,94],heal:[88,68,90],slash:[84,88,70],beam:[68,72,89],spin:[86,82,68]}[$e.kind]??[70,70,70];[L.agentStatHealth,L.agentStatMobility,L.agentStatUtility].forEach((e,t)=>{e.style.width=`${n[t]}%`}),Fd($e)}function X_(){try{const n=localStorage.getItem("anime-strike-graphics");["low","medium","high"].includes(n)&&(ls=n);const e=Number(localStorage.getItem("anime-strike-sensitivity"));e>=.25&&e<=1.5&&(cs=e);const t=localStorage.getItem("anime-strike-profile")??"",i=JSON.parse(localStorage.getItem("anime-strike-stats")??"null");i&&typeof i=="object"&&(Xt={...Xt,...i}),/^[A-Za-z0-9_]{3,16}$/.test(t)?(os=t,L.profileName.textContent=t.toUpperCase()):L.profileGate.classList.add("is-open")}catch{L.profileGate.classList.add("is-open")}}function q_(n){n.preventDefault();const e=L.profileInput.value.trim();if(!/^[A-Za-z0-9_]{3,16}$/.test(e)){L.profileInput.setCustomValidity("Use de 3 a 16 letras, números ou _."),L.profileInput.reportValidity();return}L.profileInput.setCustomValidity(""),os=e,L.profileName.textContent=e.toUpperCase();try{localStorage.setItem("anime-strike-profile",e)}catch{}L.profileGate.classList.remove("is-open"),Qa()}function Wa(n){L.lobbyLayout.classList.toggle("hidden",n!=="setup"),L.modesScreen.classList.toggle("hidden",n!=="play");for(const e of[L.agentsScreen,L.mapsScreen,L.profileScreen,L.creditsScreen])e.classList.toggle("hidden",e.id!==`${n}-screen`);n==="agents"?(L.agentGalleryHost.append(L.agentSelectionBlock),Wl()):H_.insertBefore(L.agentSelectionBlock,G_),n==="maps"&&_c(),n==="profile"&&Qa()}function Nd(){L.modeGrid.innerHTML=mc.map((n,e)=>{const t=Xt.modeRecords?.[n.id]??{wins:0,matches:0},i=n.available?"JOGAR":n.locked?"TREINO NECESSÁRIO":"EM DESENVOLVIMENTO";return`<button class="mode-card${n.locked?" locked":""}" type="button" data-mode-id="${n.id}" style="--mode-index:${e}"><span class="mode-tag">${n.tag}</span><span class="mode-card-copy"><strong>${n.name}</strong><small>${n.description}</small></span><span class="mode-meta"><span>${n.players}</span><span>${n.duration}</span><span>RECORDE ${t.wins} V · ${t.matches} J</span></span><span class="mode-cta"><span>${i}</span><span aria-hidden="true">↗</span></span></button>`}).join("")}function Y_(n){Xl(),Du=Date.now(),L.queueDescription.textContent=`Buscando ${n.name.toLowerCase()} com bots locais...`,L.queueTimer.textContent="00:00",L.queueStatus.classList.remove("hidden"),La=window.setInterval(()=>{const e=Math.floor((Date.now()-Du)/1e3);L.queueTimer.textContent=`00:${String(e).padStart(2,"0")}`},1e3),Pa=window.setTimeout(()=>{Xl(),L.queueStatus.classList.add("hidden"),document.querySelector(".game-intro").textContent=`${n.name.toUpperCase()} · ${n.players} · ${n.duration}`,Wa("setup")},850)}function Xl(){Pa!==null&&window.clearTimeout(Pa),La!==null&&window.clearInterval(La),Pa=null,La=null,L.queueStatus.classList.add("hidden")}function Iu(n){Cn=Ir.find(e=>e.id===n)??Ir[0],L.mapSelect.value=Cn.id,Bd(),_c(),Za&&to(Cn)}function _c(){L.mapGallery.innerHTML=Ir.map((n,e)=>`<button class="map-card${n.id===Cn.id?" selected":""}" type="button" data-map-id="${n.id}" aria-pressed="${n.id===Cn.id}" style="--map-accent:#${new Be(n.accent).getHexString()};--map-ground:#${new Be(n.ground).getHexString()}"><span class="map-card-art"><span class="map-card-grid"></span><i class="map-site-mark">A</i><i class="map-site-mark second">B</i><b>0${e+1}</b></span><span class="map-card-copy"><strong>${n.name}</strong><small>${n.place}</small></span></button>`).join("")}function Qa(){const n=Xt.kills*20+Xt.wins*100,e=Math.floor(n/100)+1;L.profileScreenName.textContent=os?os.toUpperCase():"CONVIDADO",L.profileAvatar.textContent=(os||"A").slice(0,1).toUpperCase(),L.profileLevel.textContent=`NÍVEL ${String(e).padStart(2,"0")}`,L.profileXpFill.style.width=`${n%100}%`,L.profileXpLabel.textContent=`${n%100} / 100 XP`,L.profileKills.textContent=Xt.kills,L.profileWins.textContent=Xt.wins,L.profileMatches.textContent=Xt.matches,L.profileRounds.textContent=Xt.rounds,L.profileLastMatch.textContent=Xt.lastMatch||"Nenhuma partida registrada."}function Uu(){L.sensitivityValue.textContent=`${Math.round(cs*100)}%`}function eo(){const n={high:{pixelRatio:2,shadows:!0,mapSize:1536},medium:{pixelRatio:1.5,shadows:!0,mapSize:1024},low:{pixelRatio:1,shadows:!1,mapSize:512}}[ls]??{pixelRatio:1.5,shadows:!0,mapSize:1024};Bn.setPixelRatio(Math.min(window.devicePixelRatio||1,n.pixelRatio)),Bn.setSize(window.innerWidth,window.innerHeight),Zs.setSize(window.innerWidth,window.innerHeight,Bn.getPixelRatio()),Zs.setQuality(ls),zi.setQuality(ls),Bn.shadowMap.enabled=n.shadows,xr&&(xr.castShadow=n.shadows,xr.shadow.mapSize.set(n.mapSize,n.mapSize),xr.shadow.needsUpdate=!0)}function Da(){L.arsenalOptions.innerHTML=Jt.map(n=>`<button class="weapon-option${as.id===n.id?" selected":""}" type="button" role="radio" aria-checked="${as.id===n.id}" data-weapon="${n.id}"><span class="weapon-option-top"><span>${n.category}</span><span>${n.magazine} / ${n.reserve}</span></span><strong>${n.name}</strong><span>${n.description}</span></button>`).join(""),document.getElementById("selected-weapon-name").textContent=Ot.name.toUpperCase()}function Hs(){if(!L.buyItems)return;const n=Jt.filter(e=>Hl==="all"||e.slot===Hl);L.buyItems.innerHTML=n.map(e=>{const t=lt.inventory.some(l=>l.id===e.id),i=lt.credits>=e.cost,s=!t&&lt.inventory.some(l=>l.slot===e.slot),r=t?"sell":"buy",a=t?`VENDER +¢${Math.floor(e.cost*.5)}`:s?"SLOT OCUPADO":e.cost===0?"EQUIPAR":"COMPRAR",o=`${e.damage} DANO · ${e.magazine} NO PENTE · ${e.interval.toFixed(2)}S CADÊNCIA`;return`<article class="buy-item${t?" owned":""}"><div class="buy-item-copy"><span>${e.category} · ${e.fireMode.toUpperCase()}</span><strong>${e.name}</strong><small>${o}<br>RECUO ${Math.round(e.recoil*100)}% · PEN. ${e.penetration}</small></div><div class="buy-item-action"><strong>${e.cost?`¢${e.cost}`:"GRÁTIS"}</strong><button class="${t?"sell":""}" type="button" data-buy-action="${r}" data-weapon-id="${e.id}"${!t&&(!i||s)?" disabled":""}>${a}</button></div></article>`}).join(""),ai()}function ai(){L.creditsValue.textContent=lt.credits.toLocaleString("pt-BR"),L.buyCredits.textContent=lt.credits.toLocaleString("pt-BR")}function Tr(n){us=!!(n&&vt&&Ze==="buy"),L.buyModal.classList.toggle("hidden",!us),us?(Hs(),document.pointerLockElement&&document.exitPointerLock()):vt&&!kt&&!window.matchMedia("(pointer: coarse)").matches&&L.world.requestPointerLock?.()}function Ui(n){const e=n.slot==="primary"?1:n.slot==="secondary"?2:3;vr!==e&&(Id=vr),vr=e,Ot=n,as=n,Ei=n.magazine,ms=n.reserve,rn&&nt.remove(rn),rn=kd(),document.getElementById("weapon-category").textContent=n.category,L.weaponSlotLabel.textContent=String(vr).padStart(2,"0"),document.getElementById("weapon-hud-name").textContent=n.name.toUpperCase(),vs(),Da()}function ql(n){let e;if(n===1){const t=lt.inventory.find(i=>i.slot==="primary");e=Jt.find(i=>i.id===t?.id)}else if(n===2){const t=lt.inventory.find(i=>i.slot==="secondary");e=Jt.find(i=>i.id===t?.id)}else if(n===3)e=Ra;else if(n===4){Gt(Vt==="attack"?"SPIKE · OBJETIVO TR":"SOMENTE TR CARREGA A SPIKE");return}if(!e){Gt("SLOT VAZIO · ABRA A LOJA COM B");return}Ui(e)}function $_(n){const e=[2,...lt.inventory.some(i=>i.slot==="primary")?[1]:[],3],t=Math.max(0,e.indexOf(vr));ql(e[(t+n+e.length)%e.length])}function K_(){Va=new Bl({canvas:L.agentPreview,alpha:!0,antialias:!0}),Ha=new Bl({canvas:L.arsenalPreview,alpha:!0,antialias:!0});for(const i of[Va,Ha])i.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),i.setSize(360,240,!1),i.outputColorSpace=gn,i.toneMapping=Xa,i.toneMappingExposure=1.1;Bs=new Ll,Bs.background=null,Bs.add(new Ul(15331295,2702139,2.7));const n=new Nl(16765354,2.4);n.position.set(-3,5,4),Bs.add(n),Wt=new On,Bs.add(Wt),zs=new Ll,zs.background=null,zs.add(new Ul(15331295,2702139,2.5));const e=new Nl(16765354,2.7);e.position.set(-3,5,4),zs.add(e),Ii=new On,zs.add(Ii);const t=360/240;Ia=new _n(34,t,.1,30),Ia.position.set(0,2.15,6.6),Ia.lookAt(0,1.05,0),Ua=new _n(38,t,.1,30),Ua.position.set(1.8,.95,3.3),Ua.lookAt(0,0,0),Fd($e),Yl()}let Ia=null,Ua=null;function Fd(n){if(!Wt)return;for(const l of[...Wt.children])Wt.remove(l),l.geometry?.dispose(),Array.isArray(l.material)?l.material.forEach(c=>c.dispose()):l.material?.dispose();const e=Je(3557962,.72),t=Je(n.color,.58,.12),i=new xe(new Mi(.34,.64,4,12),e);i.position.y=1.02,i.castShadow=!0,Wt.add(i);const s=new xe(new bt(.51,.42,.2),t);s.position.set(0,1.2,-.16),s.castShadow=!0,Wt.add(s);const r=new xe(new mi(.25,20,14),Je(14990494,.85));r.position.y=1.83,r.castShadow=!0,Wt.add(r);const a=new xe(new mi(.27,16,10),Je(n.color,.84));a.scale.set(1,.7,.97),a.position.set(0,2,-.035),a.castShadow=!0,Wt.add(a);for(const l of[-1,1]){const c=new xe(new _s(.09,.36,6),Je(n.color,.84));c.position.set(l*.17,2.14,-.02),c.rotation.z=l*-.38,Wt.add(c);const u=new xe(new Mi(.12,.43,3,8),Je(2107947,.85));u.position.set(l*.15,.35,0),u.castShadow=!0,Wt.add(u);const d=new xe(new Mi(.09,.42,3,8),e.clone());d.position.set(l*.43,1.08,-.02),d.rotation.z=l*-.15,Wt.add(d)}if(n.id==="mikasa"){const l=new xe(new Vr(.25,.08,8,24),Je(10304822,.7));l.position.y=1.61,Wt.add(l)}if(n.id==="gojo"||n.id==="kakashi"){const l=new xe(new bt(.46,.12,.39),Je(2238251,.48));l.position.set(0,1.86,-.19),Wt.add(l)}if(n.id==="tanjiro"||n.id==="rengoku"){const l=new xe(new bt(.66,.56,.09),Je(n.id==="tanjiro"?3704431:14924389,.78));l.position.set(0,1.16,.17),Wt.add(l)}const o=new xe(new An(.78,.94,.12,32),Je(2634803,.58,.25));o.position.y=-.07,Wt.add(o),zd(Wt)}function Od(n){const e=new On;if(n.slot==="melee"){const d=new xe(new An(.035,.045,.28,8),Je(3160891,.62,.3));d.rotation.x=Math.PI/2,d.position.z=.27,e.add(d);const h=new xe(new bt(.2,.045,.055),Je(9017749,.38,.55));h.position.z=.1,e.add(h);const p=new xe(new _s(.075,.55,4),Je(n.color,.3,.58));return p.rotation.x=-Math.PI/2,p.position.z=-.18,e.add(p),e}const t=n.style==="sniper"?1.34:n.style==="compact"?.82:1,i=Je(n.color,.43,.5),s=Je(2107689,.63,.35),r=new xe(new bt(.2,.18,.62*t),i);r.castShadow=!0,e.add(r);const a=new xe(new An(.034,.045,.59*t,10),s);a.rotation.x=Math.PI/2,a.position.z=-.52*t,e.add(a);const o=new xe(new bt(.14,.13,.32),s);o.position.set(0,-.025,.43),e.add(o);const l=new xe(new bt(.12,.29,.17),s);l.position.set(0,-.22,-.02),l.rotation.x=-.12,e.add(l);const c=new xe(new bt(.12,.22,.14),s);c.position.set(0,-.19,.2),e.add(c);const u=new xe(new bt(.08,n.style==="sniper"?.27:.1,.17),n.style==="sniper"?Je(5076339,.34,.62):i.clone());return u.position.set(0,.13,-.04),e.add(u),e}function Yl(){if(Ii){for(const n of[...Ii.children])Ii.remove(n),n.geometry?.dispose(),n.material?.dispose();Ii.add(Od(as))}}function j_(n){!Va||!Ha||(Wt&&(Wt.rotation.y+=n*.28),Ii&&(Ii.rotation.y=Math.sin(performance.now()*6e-4)*.12),Va.render(Bs,Ia),Ha.render(zs,Ua))}function Bd(){L.previewMapName.textContent=Cn.name.toUpperCase();const n=L.mapPreview,e=new Be(Cn.accent).getHexString();n.style.background=`radial-gradient(ellipse at 48% 50%, #${e}3d, transparent 55%), linear-gradient(145deg, #27332f, #17211f 57%, #121a1c)`}function $n(n){return ut.add(n),gc.push(n),n.userData.blocksVision!==!1&&ja.push(n),n}function Je(n,e=1,t=.02){return new Sh({color:n,gradientMap:Hr,flatShading:!1})}function zd(n){const e=new On;for(const t of n.children){if(!t.isMesh||t.material instanceof ii)continue;const i=new xe(t.geometry,new ii({color:1053973,side:vn}));i.position.copy(t.position),i.rotation.copy(t.rotation),i.scale.copy(t.scale).multiplyScalar(1.045),i.renderOrder=1,i.castShadow=!1,i.receiveShadow=!1,t.renderOrder=2,e.add(i)}n.add(e)}function Z_(){const n=new Float32Array(1260),e=new Float32Array(420*3),t=new Be(15691850),i=new Be(7387300);for(let a=0;a<420;a++){n[a*3]=zt(-30,30),n[a*3+1]=zt(.2,11),n[a*3+2]=zt(-30,30);const o=Math.random()>.72?t:i;e[a*3]=o.r,e[a*3+1]=o.g,e[a*3+2]=o.b}const s=new Yt;s.setAttribute("position",new un(n,3)),s.setAttribute("color",new un(e,3));const r=new gd({size:.075,vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,sizeAttenuation:!0,blending:Jn});Rn=new _d(s,r),Rn.frustumCulled=!1,ut.add(Rn)}function mn(n,e,t,i,s,r,a,o={}){const l=new xe(new bt(i,s,r),Je(a,o.roughness??.9,o.metalness??.02));return l.position.set(n,e,t),l.castShadow=o.castShadow??!0,l.receiveShadow=o.receiveShadow??!0,o.rotation&&(l.rotation.y=o.rotation),l}function tn(n,e,t,i,s,r,a=Cn,o="building"){const l=new Be(r);if(o==="building"){const c=mn(n,s/2,e,t,s,i,l,{castShadow:!0});$n(c);const u=Math.max(.8,s*.2),d=new xe(new _s(Math.max(t,i)*.72,u,4),Je(a.roof,.92));d.rotation.y=Math.PI/4,d.position.set(n,s+u/2-.12,e),d.scale.set(1,1,Math.min(t,i)/Math.max(t,i)),d.castShadow=!0,ut.add(d);const h=mn(n,Math.min(s-.18,2.1),e+i/2+.035,t*.66,.08,.08,a.accent,{castShadow:!1});ut.add(h);const p=Je(a.plant,.4,.1);for(const g of[-.28,.28]){const x=new xe(new bt(.48,.72,.045),p);x.position.set(n+g*t*.65,Math.min(s-.42,1.45),e+i/2+.06),ut.add(x)}}else if(o==="wall"){$n(mn(n,s/2,e,t,s,i,l));const c=mn(n,s+.08,e,t+.2,.16,i+.2,a.accent,{castShadow:!1});ut.add(c)}else{$n(mn(n,s/2,e,t,s,i,l));const c=mn(n-t*.45,s*.58,e,.18,s*.9,i*1.14,a.accent),u=mn(n+t*.45,s*.58,e,.18,s*.9,i*1.14,a.accent),d=mn(n,s*1.02,e,t*1.2,.24,i*1.14,a.accent);ut.add(c,u,d)}}function to(n){Rn&&(Rn.geometry.dispose(),Rn.material.dispose(),Rn=null),ut.clear(),ja.length=0,gc.length=0;const e=new Be(n.sky);ut.background=e,ut.fog=new lc(n.fog,25,66),ut.add(nt);const t=new Ul(15001305,n.ground,2.15);ut.add(t);const i=new Nl(16768957,3.15);xr=i,i.position.set(-14,25,-8),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),i.shadow.camera.left=-34,i.shadow.camera.right=34,i.shadow.camera.top=34,i.shadow.camera.bottom=-34,i.shadow.bias=-4e-4,ut.add(i);const s=new xe(new rs(62,62),Je(n.ground,.98));s.rotation.x=-Math.PI/2,s.position.y=-.12,s.receiveShadow=!0,$n(s);const r=new xe(new rs(23,8),Je(n.path,.95));r.rotation.x=-Math.PI/2,r.position.set(0,-.105,0),r.receiveShadow=!0,ut.add(r);for(let l=-1;l<=1;l++){const c=mn(0,-.09,l*3.5,46,.018,.035,new Be(n.plant).multiplyScalar(.42),{castShadow:!1,receiveShadow:!1});ut.add(c)}const a=new Be(n.wall).multiplyScalar(.76);for(const l of[[0,-28,56,1],[0,28,56,1],[-28,0,1,56],[28,0,1,56]]){const c=mn(l[0],2.2,l[1],l[2],4.4,l[3],a);$n(c)}if(n.id==="walls"){for(const l of[-21,-17,17,21])tn(l,-11,4.5,4.2,zt(3.3,5.1),n.wall,n,"building"),tn(l,11,4.5,4.2,zt(3.2,5.4),n.wall,n,"building");for(const l of[-19,19])tn(l,0,6,2,6.6,a,n,"wall");for(const l of Object.values(jn))for(const[c,u]of[[-4,-4],[4,-4],[-4,4],[4,4]])tn(l.x+c,l.z+u,1.7,1.7,1.25,n.wall,n,"wall")}else if(n.id==="leaf"){for(const l of[-20,-15,15,20])tn(l,-12,4,4.5,zt(4,7),n.wall,n,"building"),tn(l,12,4,4.5,zt(3.5,6),n.wall,n,"building");for(const l of[-8,0,8])tn(l,-8,2.7,1.8,1.3,n.wall,n,"wall");tn(0,-17,8,1.4,4.2,n.wall,n,"gate");for(const l of Object.values(jn))tn(l.x,-4,2.2,2.2,1.5,n.wall,n,"wall"),tn(l.x,4,2.2,2.2,1.5,n.wall,n,"wall")}else if(n.id==="karakura"){for(const l of[-21,-16,16,21]){const c=zt(5,10),u=mn(l,c/2,-12,5,c,5,n.wall);$n(u);const d=mn(l,c/2,-9.44,3.1,c*.72,.05,n.plant,{castShadow:!1,receiveShadow:!1});ut.add(d);const h=mn(l,2,12,4,4,4,n.wall);$n(h)}for(const l of[-7,7]){const c=mn(l,1,0,1.3,2,5,n.path);$n(c)}for(const l of Object.values(jn))for(const[c,u]of[[-4,0],[4,0],[0,-4],[0,4]])tn(l.x+c,l.z+u,2,2,1.5,n.wall,n,"wall")}else if(n.id==="demonfall"){for(const u of[-24,-19,-14,14,19,24])for(const d of[-12,12]){const h=new xe(new An(.18,.34,4.2,8),Je(5061420));h.position.set(u+zt(-.4,.4),2.1,d+zt(-1,1)),h.castShadow=!0,ut.add(h);for(let p=0;p<3;p++){const g=new xe(new _s(1.7-p*.3,2.8,7),Je(p%2?3757122:4612426));g.position.set(h.position.x,3.3+p*1.2,h.position.z),g.castShadow=!0,ut.add(g)}}for(const u of[-11,11]){const d=new xe(new An(.075,.12,4.8,8),Je(5324846));d.position.set(u,2.4,-7),ut.add(d);const h=new xe(new bt(.6,.55,.6),new ii({color:15050075}));h.position.set(u,4.5,-7),ut.add(h);const p=new yd(15178579,.8,9);p.position.set(u,4.6,-7),ut.add(p)}const l=mn(0,.85,-17,10,1.7,2.2,7425594);$n(l);const c=new xe(new An(1.55,1.55,10,10,1,!1,0,Math.PI),Je(10185040));c.rotation.z=Math.PI/2,c.position.set(0,1.65,-17),ut.add(c);for(const u of Object.values(jn))for(const[d,h]of[[-3.5,0],[3.5,0],[0,-3.5],[0,3.5]])tn(u.x+d,u.z+h,2.4,2.4,1.7,n.wall,n,"wall")}else{for(const l of[-22,-17,17,22])tn(l,-13,4.3,4.5,zt(5.5,8),n.wall,n,"building"),tn(l,13,4.3,4.5,zt(5,7.2),n.wall,n,"building");tn(0,-19,9,1.7,3.6,n.wall,n,"gate");for(const l of[-8,8])for(const c of[-8,8]){const u=new xe(new An(.55,.72,3.7,8),Je(n.wall,.8));u.position.set(l,1.85,c),u.castShadow=!0,u.receiveShadow=!0,$n(u);const d=new xe(new An(.82,.82,.24,8),Je(n.accent,.65));d.position.set(l,3.77,c),ut.add(d)}for(const l of Object.values(jn))tn(l.x,-4,2.3,2.3,1.6,n.wall,n,"wall"),tn(l.x,4,2.3,2.3,1.6,n.wall,n,"wall")}for(const l of["A","B"]){const c=jn[l],u=new xe(new $a(2.7,2.84,48),new ii({color:l==="A"?n.accent:n.plant,transparent:!0,opacity:.75,side:Zt}));u.rotation.x=-Math.PI/2,u.position.set(c.x,.025,c.z),ut.add(u);const d=document.createElement("canvas");d.width=128,d.height=128;const h=d.getContext("2d");h.fillStyle="rgba(12,15,15,.72)",h.fillRect(0,0,128,128),h.strokeStyle=l==="A"?`#${new Be(n.accent).getHexString()}`:`#${new Be(n.plant).getHexString()}`,h.lineWidth=5,h.strokeRect(6,6,116,116),h.fillStyle="#f0ede3",h.font="bold 76px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(l,64,68);const p=new Dl(new za({map:new vd(d),transparent:!0,depthTest:!1}));p.scale.set(2.2,2.2,1),p.position.set(c.x,3.5,c.z),p.userData.blocksVision=!1,ut.add(p)}const o=new xe(new rs(62,62),new ii({color:n.accent,transparent:!0,opacity:.025,side:Zt,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=.02,ut.add(o),Za=!0,vt||Z_(),eo(),vt&&Vd()}function J_(n,e){const t=new On;t.userData.agent=n;const i=e===Vt,s=new Be(n.color).lerp(new Be(i?3896684:9588798),.34),r=i?7588790:15562841,a=2107177,o=new xe(new Mi(.33,.64,3,8),Je(s,.72,.08));o.position.y=1.04,o.castShadow=!0,t.add(o);const l=new xe(new bt(.47,.37,.18),Je(n.color,.62,.08));l.position.set(0,1.17,-.225),l.castShadow=!0,t.add(l);const c=new xe(new mi(.22,12,8),Je(14728096,.9));c.scale.set(.89,1.08,.92),c.position.y=1.79,c.castShadow=!0,t.add(c);const u=new xe(new mi(.235,9,6),Je(n.color,.95));u.scale.set(1,.63,1.02),u.position.set(0,1.94,-.012),u.castShadow=!0,t.add(u);for(const[g,x,m]of[[-.14,-.015,-.42],[0,-.07,0],[.14,-.015,.42]]){const f=new xe(new _s(.105,.3,7),Je(n.color,.92));f.position.set(g,2.1,x),f.rotation.z=m,t.add(f)}for(const g of[-.075,.075]){const x=new xe(new bt(.035,.025,.018),Je(2434857,.7));x.position.set(g,1.8,-.195),t.add(x)}for(const g of[-.14,.14]){const x=new xe(new Mi(.105,.46,2,6),Je(a,.85));x.position.set(g,.39,0),x.castShadow=!0,t.add(x);const m=new xe(new mi(.16,8,6),Je(r,.7));m.scale.set(1.2,.82,.9),m.position.set(g*2.05,1.38,0),m.castShadow=!0,t.add(m);const f=new xe(new Mi(.075,.43,2,6),Je(s,.75));f.position.set(g*2.25,1.04,-.05),f.rotation.z=g<0?-.08:.08,t.add(f)}const d=new xe(new bt(.045,.045,.62),Je(n.color,.35,.35));d.position.set(.28,1.05,-.49),t.add(d);const h=new xe(new bt(.53,.11,.33),Je(a,.75));h.position.y=.73,t.add(h);const p=new xe(new mi(.06,8,6),new ii({color:r}));if(p.position.set(0,2.08,0),t.add(p),n.id==="mikasa"||n.id==="levi"){const g=new xe(new Vr(.29,.085,8,22),Je(n.id==="mikasa"?9845300:5399133,.76));g.rotation.x=Math.PI/2,g.position.y=1.61,t.add(g)}else if(n.id==="gojo"||n.id==="kakashi"||n.id==="itachi"){const g=new xe(new bt(.46,.12,.39),Je(n.id==="itachi"?8885152:2238251,.48));g.position.set(0,1.86,-.19),t.add(g)}else if(n.id==="naruto"||n.id==="sasuke"){const g=new xe(new bt(.46,.09,.42),Je(3291968,.45));g.position.set(0,1.96,-.01),t.add(g);const x=new xe(new bt(.17,.065,.025),Je(12630176,.33,.4));x.position.set(0,1.96,-.222),t.add(x)}else if(n.id==="tanjiro"||n.id==="rengoku"||n.id==="zenitsu"){const g=n.id==="tanjiro"?3965806:n.id==="zenitsu"?14862161:13673289,x=new xe(new bt(.72,.7,.13),Je(g,.78));x.position.set(0,1.12,.16),t.add(x)}return zd(t),ut.add(t),t}function kd(){const n=Od(Ot);return n.scale.setScalar(.52),n.position.set(.27,-.23,-.62),nt.add(n),n.userData.baseY=-.23,n}let rn=kd();function Vd(){for(const a of Bt)ut.remove(a.mesh);Bt.length=0,ln&&ut.remove(ln),ln=null;const n=kl.filter(a=>a.team==="ally"),e=kl.filter(a=>a.team==="enemy"),t=Vt==="attack"?n:e,i=Vt==="defend"?n:e,s=Nu(t,"attack"),r=Nu(i,"defend");Bt.push(...s,...r),Ct=Bt.find(a=>a.isPlayer)??null,Js=s.find(a=>a.isPlayer)??s[0],vc(),Gr()}function Nu(n,e){return[...n].sort((i,s)=>Number(s.isPlayer)-Number(i.isPlayer)).map((i,s)=>{const r=(s-2)*3.3+zt(-.65,.65),a=e==="attack"?-20:20,o=J_(i.agent,e);return i.isPlayer&&(o.visible=!1),o.position.set(a+zt(-.5,.5),0,r),{agent:i.agent,side:e,isPlayer:!!i.isPlayer,mesh:o,hp:100,armor:i.isPlayer?Qs:zt(12,35),alive:!0,nextShot:zt(.2,1.4),nextAbility:zt(5,9),slowedUntil:0,dashUntil:0,isSpikeCarrier:!1,step:zt(0,Math.PI*2),guardSite:Math.random()<.5?"A":"B",respawn:0}})}function vc(){const n=Bt.filter(i=>i.side===Vt),e=Bt.filter(i=>i.side!==Vt),t=i=>`<div class="rail-agent${i.alive?"":" dead"}" data-actor="${i.agent.id}"><span class="rail-mark">${i.agent.mark}</span><span class="rail-name">${i.isPlayer?`${i.agent.name} · VOCÊ`:i.agent.name}</span><span class="rail-health">${i.alive?Math.max(0,Math.ceil(i.hp)):"×"}</span></div>`;L.teamRailLeft.innerHTML=n.map(t).join(""),L.teamRailRight.innerHTML=e.map(t).join(""),L.playerAgent.textContent=`${$e.name.toUpperCase()} · ${Ud(Vt)}`,L.abilityName.textContent=$e.ability.toUpperCase(),L.attackScore.textContent=Pt.attack,L.defendScore.textContent=Pt.defend,L.attackScore.parentElement.querySelector("span").textContent=`TR ${Vt==="attack"?"· VOCÊ":""}`,L.defendScore.parentElement.querySelector("span:last-child").textContent=`CT ${Vt==="defend"?"· VOCÊ":""}`}function Q_(){if(!os){L.profileGate.classList.add("is-open"),L.profileInput.focus();return}Za||to(Cn),Pt={attack:0,defend:0},Zn=1,Nr=0,lt=hc(),Er=0,Ja=!1;const n=Jt.find(e=>e.id==="sidearm-pistol")??Jt[0];lt=Dr(lt,n).wallet,Ui(n),ai(),vt=!0,kt=!1,Fr=!1,Rn&&(Rn.visible=!1),L.lobby.classList.add("hidden"),L.hud.classList.remove("hidden"),document.getElementById("ability-hud").classList.remove("hidden"),window.matchMedia("(pointer: coarse)").matches?L.touchControls.classList.remove("hidden"):L.world.requestPointerLock&&L.world.requestPointerLock(),xc()}function ev(){const n=$e,e=Vs.filter(i=>i.id!==n.id);for(let i=e.length-1;i>0;i--){const s=Math.floor(Math.random()*(i+1));[e[i],e[s]]=[e[s],e[i]]}const t=[{agent:n,isPlayer:!0,team:"ally"}];for(const i of e.slice(0,4))t.push({agent:i,isPlayer:!1,team:"ally"});for(const i of e.slice(4,9))t.push({agent:i,isPlayer:!1,team:"enemy"});kl=t}function xc(){if(Zn>12||Pt.attack>=6||Pt.defend>=6){Xd();return}if(Vt=Zn<=6?zl:zl==="attack"?"defend":"attack",Zn===7){lt=E_();const n=Jt.find(e=>e.id==="sidearm-pistol");n&&(lt=Dr(lt,n).wallet),Er=0,Ui(n??Jt[0]),ai(),Gt("TROCA DE LADOS · ECONOMIA REINICIADA")}if(ev(),Vd(),!lt.inventory.some(n=>n.id==="sidearm-pistol")){const n=Jt.find(e=>e.id==="sidearm-pistol");n&&(lt=Dr(lt,n).wallet)}Ur=100,Qs=50,Ei=Ot.magazine,ms=Ot.reserve,Ei=Ot.magazine,ms=Ot.reserve,hs=!1,Ga=0,hi=0,qn=!1,wn=Zn===1||Zn===7?30:20,ps=40,Ja=!1,Js.isSpikeCarrier=!0,Si=.8,Qn=2,Ze="buy",Fr=!1,ki=0,Xn=0,nt.position.set(Vt==="attack"?-20:20,1.68,0),nt.rotation.set(0,Vt==="attack"?-Math.PI/2:Math.PI/2,0),Wn.set(nt.rotation.y,0),rn&&(rn.visible=!0),L.roundClock.textContent=String(wn).padStart(2,"0"),L.roundPhase.textContent="FASE DE COMPRA",L.buyClock.textContent=String(wn).padStart(2,"0"),L.buyModal.classList.add("hidden"),us=!1,L.hud.classList.remove("hidden"),document.getElementById("ability-hud").classList.remove("hidden"),L.roundModal.classList.add("hidden"),Br(`ROUND ${Zn}`,1.7),vs(),Hs(),vc(),Gr(),document.getElementById("ability-cooldown").textContent="PRONTA",window.matchMedia("(pointer: coarse)").matches?L.touchControls.classList.remove("hidden"):L.world.requestPointerLock?.()}function vs(){L.healthValue.textContent=Math.max(0,Math.ceil(Ur)),L.healthFill.style.width=`${Vi(Ur,0,100)}%`,L.armorValue.textContent=Math.max(0,Math.ceil(Qs)),L.ammoValue.textContent=hs?"…":String(Ei).padStart(2,"0"),L.ammoReserve.textContent=ms}function Gr(){const n=Bt.find(e=>e.isSpikeCarrier&&e.alive);if(Ze==="planted"){L.objectiveStatus.textContent=`SPIKE PLANTADA · ${Math.ceil(ps)}S`,L.objectiveMarker.textContent=`◈ SPIKE ${Math.ceil(ps)}S`,L.bottomObjective.classList.add("planted");return}L.bottomObjective.classList.remove("planted"),n?.isPlayer&&Ze==="live"?(L.objectiveStatus.textContent="VOCÊ CARREGA A SPIKE",L.objectiveMarker.textContent="◈ SPIKE · VOCÊ"):n?(L.objectiveStatus.textContent=`SPIKE COM ${n.agent.name.toUpperCase()}`,L.objectiveMarker.textContent=`◈ SPIKE · ${n.agent.name}`):(L.objectiveStatus.textContent="SPIKE NÃO PLANTADA",L.objectiveMarker.textContent="")}function Gs(n){return Object.entries(jn).sort((t,i)=>sn(n,t[1])-sn(n,i[1]))[0]}function tv(n){let e=null,t=1/0;for(const i of Bt){if(!i.alive||i.side===n.side||i===n)continue;const s=sn(n.mesh.position,i.mesh.position);s<t&&(e=i,t=s)}return{target:e,distance:t}}function Fi(n,e){const t=new I().subVectors(e,n),i=t.length();t.normalize(),nn.set(n,t),nn.far=i;const s=nn.intersectObjects(ja,!1);return s.length===0||s[0].distance>i-.45}function nv(n,e,t=15){if(!n.alive||!e.alive)return;const i=n.isPlayer?nt.position.clone():n.mesh.position.clone().add(new I(0,1.55,0)),s=e.mesh.position.clone().add(new I(0,1.25,0)),r=s.sub(i),a=r.length();if(!(a>39||a<.5||!Fi(i,s)))if(r.normalize(),n.isPlayer){nn.set(i,r),nn.far=44;const o=Bt.filter(d=>d.alive&&d.side!==n.side&&d!==n).map(d=>d.mesh),l=nn.intersectObjects(o,!0).find(d=>d.object.parent?.userData.agent||d.object.parent?.parent?.userData.agent||d.object.userData.agent||d.object.parent?.parent?.parent?.userData.agent);if(!l){Oi(i,i.clone().add(r.multiplyScalar(38)),$e.color,.16);return}let c=l.object;for(;c&&!c.userData.agent;)c=c.parent;const u=Bt.find(d=>d.mesh===c);u&&(yi(u,t,n),Oi(i,l.point,$e.color,.19),L.crosshair.style.transform="translate(-50%,-50%) scale(1.45)",setTimeout(()=>{L.crosshair.style.transform="translate(-50%,-50%) scale(1)"},80))}else{const o=Vi(.92-a*.017,.3,.78);Math.random()<o&&yi(e,t*zt(.7,1.15),n),Oi(i,s,n.agent.color,.11),dn.sfx("shot-rifle",{position:n.mesh.position,intensity:.8})}}function Oi(n,e,t,i=.15){zi.tracer(n,e,t,i)}function Nn(n,e,t=1.1,i=.5){zi.ring(n,e,t,i)}function yi(n,e,t){if(!n.alive)return;let i=e;if(n.armor>0){const s=Math.min(n.armor,i*.48);n.armor-=s,i-=s}if(n.hp-=i,n.isPlayer?(dn.sfx("hurt"),Zs.kick("damage",Math.min(1,e/40))):t?.isPlayer&&(dn.sfx("hit"),Zs.kick("hit",.5)),n.isPlayer&&(Ur=n.hp,Qs=n.armor,vs()),n.hp<=0){if(n.hp=0,n.alive=!1,n.mesh.visible=!1,n.respawn=0,zi.death(n.mesh.position.clone().setY(1),n.agent.color),dn.sfx(t?.isPlayer?"kill":"death",{position:n.mesh.position}),n.isPlayer){rn&&(rn.visible=!1),lt=Ld(lt,!1);const s=Jt.find(r=>r.id==="sidearm-pistol");s&&Ui(s),ai(),Br("VOCÊ FOI ELIMINADO",1.3)}t?.isPlayer?(Nr++,lt=M_(lt,Ot.class),ai(),Fu(t.agent.name,n.agent.name,!0)):t&&Fu(t.agent.name,n.agent.name,!1),vc(),Gr()}}function Fu(n,e,t){const i=document.createElement("div");for(i.className="kill-entry",i.innerHTML=`<strong>${Ou(n)}</strong><span class="kill-separator">×</span>${Ou(e)}${t?" · VOCÊ":""}`,L.killFeed.prepend(i);L.killFeed.children.length>4;)L.killFeed.lastElementChild.remove();setTimeout(()=>i.remove(),4600)}function Ou(n){return String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function $l(){if(!vt||kt||!Ct?.alive||Ze!=="live"||Si>0||hs)return;if(Ot.slot==="melee"){Hd(!1);return}if(Ei<=0){Gt("SEM MUNIÇÃO · PRESSIONE R PARA RECARREGAR"),Si=.35;return}Ei--,Si=Ot.interval,dn.sfx(`shot-${{rifle:"rifle",sniper:"sniper",shotgun:"shotgun",smg:"smg",heavy:"heavy"}[Ot.class]??"pistol"}`),nn.setFromCamera(new Fe(0,0),nt),nn.far=44;const n=Bt.filter(s=>s.alive&&s.side!==Vt).map(s=>s.mesh),e=nn.intersectObjects([...ja,...n],!0)[0];let t=null,i=nt.position.clone().addScaledVector(nn.ray.direction,38);if(e){i=e.point.clone();let s=e.object;for(;s&&!s.userData.agent;)s=s.parent;t=Bt.find(r=>r.mesh===s)}if(t){const s=t.mesh.worldToLocal(e.point.clone()),r=s.y>1.58?"head":s.y<.62?"legs":"body",a=Ot.regionDamage?.[r]??Ot.damage,o=Vi(1-Math.max(0,e.distance-12)/Math.max(1,Ot.range)*.42,.58,1);yi(t,a*o,Ct)}Oi(nt.position.clone(),i,$e.color,.11),zi.muzzleFlash(nt.position.clone().addScaledVector(nn.ray.direction,.9),nn.ray.direction.clone(),$e.color),e&&zi.impact(i,nn.ray.direction.clone().negate(),t?$e.color:13421772),t&&(L.crosshair.style.transform="translate(-50%,-50%) scale(1.45)",setTimeout(()=>{L.crosshair.style.transform="translate(-50%,-50%) scale(1)"},80)),rn.position.y=rn.userData.baseY-.035,setTimeout(()=>{rn.position.y=rn.userData.baseY},70),vs()}function Hd(n){if(!vt||kt||!Ct?.alive||Ze!=="live"||Si>0)return;Si=Ra.interval*(n?1.75:1);const e=new I(0,0,-1).applyQuaternion(nt.quaternion);nn.set(nt.position,e),nn.far=Ra.range+(n?.35:0);const t=Bt.filter(s=>s.alive&&s.side!==Vt),i=nn.intersectObjects(t.map(s=>s.mesh),!0).find(s=>s.distance<=nn.far);if(i){let s=i.object;for(;s&&!s.userData.agent;)s=s.parent;const r=t.find(a=>a.mesh===s);if(r){const a=new I(0,0,1).applyQuaternion(r.mesh.quaternion),o=Ct.mesh.position.clone().sub(r.mesh.position).normalize(),l=a.dot(o)<-.45,c=l?220:n?86:Ra.damage;yi(r,c,Ct),Nn(i.point,l?15691850:12636364,.35,.2),L.crosshair.style.transform="translate(-50%,-50%) scale(1.45)",setTimeout(()=>{L.crosshair.style.transform="translate(-50%,-50%) scale(1)"},90)}}rn&&(rn.rotation.x=n?-.7:-.42,setTimeout(()=>{rn&&(rn.rotation.x=0)},n?220:140))}function iv(){hs||Ei===Ot.magazine||ms<=0||Ze!=="live"||!Ct?.alive||(hs=!0,Ga=1.45,Gt("RECARREGANDO..."),dn.sfx("reload"),vs())}function Gd(n=Ct){if(!vt||kt||!n?.alive||Ze!=="live"||!n.isPlayer)return;if(Qn>0){Gt(`HABILIDADE RECARREGANDO · ${Math.ceil(Qn)}S`);return}const e=new I(0,0,-1).applyQuaternion(nt.quaternion),t=Bt.filter(s=>s.alive&&s.side!==n.side),i=nt.position.clone();if(Qn=$e.kind==="slow"?18:15,dn.sfx(`ability-${$e.kind}`),Zs.kick("ability",.8),zi.abilityEffect($e.kind,n.mesh.position.clone(),e.clone().setY(0).normalize(),$e.color,{radius:2,range:12}),$e.kind==="dash"){const r=n.mesh.position.clone().clone().addScaledVector(e,8.5);r.y=0,Or(r),nt.position.x=n.mesh.position.x,nt.position.z=n.mesh.position.z;const a=nt.position.clone().addScaledVector(e,5);Oi(i,a,$e.color,.28),Nn(n.mesh.position.clone(),$e.color,1.2,.38),n.mesh.position.copy(nt.position).setY(0),Gt(`${$e.ability.toUpperCase()} · AVANÇO`)}else if($e.kind==="slow"){Nn(n.mesh.position.clone(),$e.color,1.1,.65);for(const s of t)sn(n.mesh.position,s.mesh.position)<10&&Fi(i,s.mesh.position.clone().add(new I(0,1,0)))&&(s.slowedUntil=Xn+4,Nn(s.mesh.position.clone(),$e.color,.6,.4));Gt(`${$e.ability.toUpperCase()} · ZONA DE CONTROLE`)}else if($e.kind==="heal"){n.hp=Math.min(100,n.hp+36),Ur=n.hp;for(const s of Bt.filter(r=>r.side===n.side&&r.alive&&r!==n&&sn(n.mesh.position,r.mesh.position)<6))s.hp=Math.min(100,s.hp+18);vs(),Nn(n.mesh.position.clone(),$e.color,1.4,.72),Gt(`${$e.ability.toUpperCase()} · VIDA RECUPERADA`)}else if($e.kind==="slash"||$e.kind==="spin"){const s=t.filter(r=>sn(n.mesh.position,r.mesh.position)<($e.kind==="spin"?7.5:15));for(const r of s)($e.kind==="spin"||Math.abs(sv(Math.atan2(r.mesh.position.x-n.mesh.position.x,r.mesh.position.z-n.mesh.position.z),Math.atan2(e.x,e.z)))<.48)&&yi(r,$e.kind==="spin"?51:45,n);Or(n.mesh.position.clone().addScaledVector(e,3.8)),n.mesh.position.copy(nt.position).setY(0),Nn(n.mesh.position.clone(),$e.color,$e.kind==="spin"?3:1.8,.55),Oi(i,i.clone().addScaledVector(e,16),$e.color,.22),Gt(`${$e.ability.toUpperCase()} · CORTE`)}else if($e.kind==="beam"){const s=t.filter(a=>a.mesh.position.clone().add(new I(0,1.3,0)).sub(i).normalize().dot(e)>.86&&sn(n.mesh.position,a.mesh.position)<31&&Fi(i,a.mesh.position.clone().add(new I(0,1.3,0)))).sort((a,o)=>sn(n.mesh.position,a.mesh.position)-sn(n.mesh.position,o.mesh.position))[0],r=s?s.mesh.position.clone().add(new I(0,1.25,0)):i.clone().addScaledVector(e,28);Oi(i,r,$e.color,.38),s&&yi(s,60,n),Gt(`${$e.ability.toUpperCase()} · IMPACTO`)}document.getElementById("ability-cooldown").textContent=`${Math.ceil(Qn)}S`}function sv(n,e){let t=n-e;for(;t<-Math.PI;)t+=Math.PI*2;for(;t>Math.PI;)t-=Math.PI*2;return t}function Or(n){n.x=Vi(n.x,-Ma,Ma),n.z=Vi(n.z,-Ma,Ma);for(const t of gc){if(!t.geometry?.parameters||!t.position||t.rotation.y!==0)continue;const i=t.geometry.parameters.width,s=t.geometry.parameters.depth,r=t.geometry.parameters.height;if(!i||!s||!r||t===ut.children[0])continue;const a=t.position.x-i/2-.48,o=t.position.x+i/2+.48,l=t.position.z-s/2-.48,c=t.position.z+s/2+.48;if(n.x>a&&n.x<o&&n.z>l&&n.z<c){const u=Math.min(n.x-a,o-n.x),d=Math.min(n.z-l,c-n.z);u<d?n.x+=n.x>t.position.x?u:-u:n.z+=n.z>t.position.z?d:-d}}return n}function rv(n,e){n.nextAbility=Xn+zt(13,19);const t=Bt.filter(s=>s.alive&&s.side!==n.side),i=t.filter(s=>sn(n.mesh.position,s.mesh.position)<6.5);if(n.agent.kind==="heal"){const s=Bt.filter(r=>r.side===n.side&&r.alive&&r.hp<72);if(s.length){for(const r of s)r.hp=Math.min(100,r.hp+25);Nn(n.mesh.position.clone(),n.agent.color,1.2,.55)}}else if(n.agent.kind==="dash"){n.dashUntil=Xn+1.8;const s=new I(e.mesh.position.x-n.mesh.position.x,0,e.mesh.position.z-n.mesh.position.z).normalize(),r=n.mesh.position.clone().addScaledVector(s,2.2);Or(r),n.mesh.position.copy(r),Nn(r.clone(),n.agent.color,.7,.38)}else if(n.agent.kind==="slow")for(const s of t)sn(n.mesh.position,s.mesh.position)<10&&Fi(n.mesh.position.clone().add(new I(0,1.5,0)),s.mesh.position.clone().add(new I(0,1.3,0)))&&(s.slowedUntil=Xn+3.5,Nn(s.mesh.position.clone(),n.agent.color,.55,.38));else if(n.agent.kind==="spin"){for(const s of i)yi(s,28,n);Nn(n.mesh.position.clone(),n.agent.color,2.2,.48)}else n.agent.kind==="slash"?sn(n.mesh.position,e.mesh.position)<8&&Fi(n.mesh.position.clone().add(new I(0,1.45,0)),e.mesh.position.clone().add(new I(0,1.3,0)))&&(yi(e,35,n),Nn(e.mesh.position.clone(),n.agent.color,.85,.42)):n.agent.kind==="beam"&&sn(n.mesh.position,e.mesh.position)<30&&Fi(n.mesh.position.clone().add(new I(0,1.5,0)),e.mesh.position.clone().add(new I(0,1.3,0)))&&(yi(e,32,n),Oi(n.mesh.position.clone().add(new I(0,1.5,0)),e.mesh.position.clone().add(new I(0,1.3,0)),n.agent.color,.22))}function av(n){for(const e of Bt){if(!e.alive||e.isPlayer||Ze==="buy"||Ze==="preparation"||Ze==="post")continue;const{target:t,distance:i}=tv(e),s=e.mesh.position,r=t?new I(t.mesh.position.x-s.x,0,t.mesh.position.z-s.z):new I;t&&r.lengthSq()>.01&&(e.mesh.rotation.y=Math.atan2(r.x,r.z));const a=Js?.alive?Js:null;let o;if(e.side==="attack"?e.isSpikeCarrier&&Ze!=="planted"?o=Gs(s)[1]:a&&a!==e&&Ze!=="planted"?o=a.mesh.position:o=jn[e.guardSite]:Ze==="planted"&&ln?o=ln.position:a?o=a.mesh.position:o=jn[e.guardSite],!(t&&i<20&&i>3&&(i<9||Fi(s.clone().add(new I(0,1.5,0)),t.mesh.position.clone().add(new I(0,1.35,0)))))){const c=o.x-s.x,u=o.z-s.z,d=Math.hypot(c,u),h=e.isSpikeCarrier&&Ze!=="planted"?1.75:5.1;if(d>h){let p=e.agent.kind==="dash"?3.35:2.7;Xn<e.slowedUntil&&(p*=.43),Xn<e.dashUntil&&(p*=1.7);const g=Math.min(d-h,p*n);s.add(new I(c/d*g,0,u/d*g)),Or(s),e.mesh.rotation.y=Math.atan2(c,u),e.step+=n*p*5,e.mesh.position.y=Math.abs(Math.sin(e.step))*.045}}t&&i<23&&i>1.1&&Xn>=e.nextShot&&Fi(s.clone().add(new I(0,1.55,0)),t.mesh.position.clone().add(new I(0,1.35,0)))&&(e.nextShot=Xn+zt(.47,1.02),nv(e,t,e.agent.kind==="beam"?17:13),e.mesh.rotation.y=Math.atan2(t.mesh.position.x-s.x,t.mesh.position.z-s.z)),t&&i<25&&Xn>=e.nextAbility&&rv(e,t),e.side==="attack"&&e.isSpikeCarrier&&Ze==="live"&&Gs(s)[0]&&sn(s,Gs(s)[1])<2.2?(e.plantProgress=(e.plantProgress??0)+n,e.plantProgress>=3.4&&Wd(e,Gs(s)[0])):e.plantProgress=0,e.side==="defend"&&Ze==="planted"&&ln&&sn(s,ln.position)<2.4?(e.defuseProgress=(e.defuseProgress??0)+n,e.defuseProgress>3.4&&ns("defend","OS CTs DESARMARAM A SPIKE")):e.defuseProgress=0}}function ov(n){if(!Ct?.alive||Ze==="buy"||Ze==="preparation"||Ze==="post")return;let e=Number(In.has("d")||In.has("arrowright"))-Number(In.has("a")||In.has("arrowleft")),t=Number(In.has("s")||In.has("arrowdown"))-Number(In.has("w")||In.has("arrowup"));e+=ka.x,t+=ka.y;const i=Math.hypot(e,t);i>1&&(e/=i,t/=i);const r=(In.has("shift")?8.1:5.7)*(Ot.mobility??1),a=new I(e,0,t).multiplyScalar(r*n);a.applyAxisAngle(new I(0,1,0),nt.rotation.y);const o=new I(nt.position.x,0,nt.position.z);o.add(a),Or(o),nt.position.x=o.x,nt.position.z=o.z,Ct.mesh.position.set(o.x,0,o.z),Ct.mesh.rotation.y=nt.rotation.y,Ct.step+=i*n*16,rn.position.y=rn.userData.baseY+Math.sin(Ct.step)*i*.012}function lv(n){if(!(Ct?.alive&&Ze!=="preparation"&&Ze!=="post")){L.interaction.classList.remove("visible"),hi=0;return}let t="",i=3,s=!1;if(Ze==="live"&&Vt==="attack"&&Ct.isSpikeCarrier){const[a,o]=Gs(Ct.mesh.position);sn(Ct.mesh.position,o)<3.5&&(t=`PLANTAR SPIKE NO SITE ${a}`,s=qn,i=3,L.interaction.classList.add("visible"))}else Ze==="planted"&&Vt==="defend"&&ln&&sn(Ct.mesh.position,ln.position)<3.5?(t="DESARMAR A SPIKE",s=qn,i=4,L.interaction.classList.add("visible")):L.interaction.classList.remove("visible");if(!t){hi=0;return}L.interactionText.textContent=t,s?hi+=n:hi=Math.max(0,hi-n*1.5);const r=Math.round(Vi(hi/i,0,1)*100);if(L.interactionPercent.textContent=`${r}%`,L.interactionFill.style.width=`${r}%`,hi>=i)if(Ze==="live"){const[a]=Gs(Ct.mesh.position);Wd(Ct,a)}else lt=Pd(lt,"defuse"),ai(),dn.sfx("spike-defuse"),ns("defend","SPIKE DESARMADA · ROUND DOS CTs")}function Wd(n,e){if(Ze!=="live")return;Ze="planted",Ja=!0,n.isPlayer&&(lt=Pd(lt,"plant"),ai()),hi=0,qn=!1,ps=40,ln=new On,ln.position.copy(jn[e]);const t=new xe(new bt(.28,.34,.28),Je(15560778,.42,.45));t.position.y=.32,t.castShadow=!0,ln.add(t);const i=new xe(new An(.025,.025,.3,6),Je(13358779,.35,.6));i.position.set(0,.62,0),ln.add(i);const s=new yd(16738121,1.5,6);s.position.y=.65,ln.add(s),ut.add(ln),n.isSpikeCarrier=!1,Nn(ln.position.clone(),16740426,1.3,.8),Br("SPIKE PLANTADA",2),dn.sfx("spike-plant"),dn.music("tension"),Gt(`SITE ${e} · DEFENDA O OBJETIVO`),Gr()}function ns(n,e){if(Ze==="post"||!vt)return;Ze="post",Pt[n]++;const t=n===Vt,i=Er;Er=t?0:Er+1,lt=x_(lt,{won:t,lossStreak:i,side:Vt,planted:Ja}),lt=Ld(lt,!!Ct?.alive),ai(),L.attackScore.textContent=Pt.attack,L.defendScore.textContent=Pt.defend,ki=5,dn.sfx(t?"round-win":"round-lose"),dn.music("match"),qn=!1,L.interaction.classList.remove("visible"),L.roundTitle.textContent=n===Vt?"ROUND VENCIDO":"ROUND PERDIDO",L.roundKicker.textContent=`${Ud(n)} VENCEU · ROUND ${Zn}`,L.roundDescription.textContent=`${e} · PLACAR ${Pt.attack} — ${Pt.defend}`,L.roundCountdown.textContent="PRÓXIMO ROUND EM 5",L.roundModal.classList.remove("hidden"),L.roundModal.querySelector(".modal-card").classList.toggle("is-victory",n===Vt),document.pointerLockElement&&document.exitPointerLock(),Pt.attack>=6||Pt.defend>=6?(L.roundCountdown.textContent="PARTIDA ENCERRADA",L.nextRoundButton.classList.remove("hidden"),L.nextRoundButton.querySelector("span").textContent="VER RESULTADO",ki=8):L.nextRoundButton.classList.add("hidden")}function Xd(){vt=!1,kt=!0;const n=Pt[Vt]>=6;Xt.kills+=Nr,Xt.wins+=Number(n),Xt.matches++,Xt.rounds+=Pt.attack+Pt.defend,Xt.lastMatch=`${Cn.name} · ${Pt.attack} TR — ${Pt.defend} CT · ${new Date().toLocaleDateString("pt-BR")}`,Xt.modeRecords??={};const e=Xt.modeRecords[Gl.id]??{wins:0,matches:0};e.matches++,e.wins+=Number(n),Xt.modeRecords[Gl.id]=e;try{localStorage.setItem("anime-strike-stats",JSON.stringify(Xt))}catch{}Qa(),Nd(),L.roundKicker.textContent="PARTIDA ENCERRADA",L.roundTitle.textContent=n?"VITÓRIA TOTAL":"FIM DE JOGO",L.roundDescription.textContent=`${n?"Seu esquadrão venceu":"O outro esquadrão venceu"} · Placar final ${Pt.attack} TR — ${Pt.defend} CT · ${Nr} eliminações suas`,L.roundCountdown.textContent="",L.nextRoundButton.classList.remove("hidden"),L.nextRoundButton.querySelector("span").textContent="JOGAR NOVAMENTE",L.roundModal.classList.remove("hidden"),L.touchControls.classList.add("hidden"),document.pointerLockElement&&document.exitPointerLock()}function Br(n,e=1.5){L.centerMessage.textContent=n,L.centerMessage.classList.add("visible"),setTimeout(()=>L.centerMessage.classList.remove("visible"),e*1e3)}function Gt(n){L.toast.textContent=n,L.toast.classList.add("visible"),Ca=2}function Kl(){!vt||kt||(kt=!0,us=!1,L.buyModal.classList.add("hidden"),qn=!1,L.pauseModal.classList.remove("hidden"),document.pointerLockElement&&document.exitPointerLock())}function cv(){vt&&(kt=!1,L.pauseModal.classList.add("hidden"),window.matchMedia("(pointer: coarse)").matches||L.world.requestPointerLock?.())}function Bu(){vt=!1,kt=!1,Ze="lobby",us=!1,L.buyModal.classList.add("hidden"),L.pauseModal.classList.add("hidden"),L.roundModal.classList.add("hidden"),L.hud.classList.add("hidden"),document.getElementById("ability-hud").classList.add("hidden"),L.touchControls.classList.add("hidden"),L.lobby.classList.remove("hidden"),Rn&&(Rn.visible=!0),L.killFeed.innerHTML="",document.pointerLockElement&&document.exitPointerLock()}function uv(){nt.aspect=window.innerWidth/window.innerHeight,nt.updateProjectionMatrix(),eo()}function dv(n){const e=n.key.toLowerCase();if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," "].includes(e)&&n.preventDefault(),In.add(e),e==="b"&&vt&&!kt&&Ze==="buy"&&!n.repeat){Tr(!us);return}if(!(!vt||kt||n.repeat)){if(["1","2","3","4"].includes(e)){ql(Number(e));return}if(e==="z"){ql(Id);return}e==="q"&&Gd(),e==="r"&&iv(),e==="e"&&(qn=!0),e==="escape"&&!document.pointerLockElement&&Kl()}}function fv(n){In.delete(n.key.toLowerCase()),n.key.toLowerCase()==="e"&&(qn=!1)}function hv(n,e){if(!ts){ts={x:n,y:e};return}const t=n-ts.x,i=e-ts.y,s=.004*cs;Wn.x-=t*s,Wn.y=Vi(Wn.y-i*s,-1.18,1.18),nt.rotation.set(Wn.y,Wn.x,0),ts={x:n,y:e}}function pv(){window.addEventListener("keydown",dv),window.addEventListener("keyup",fv),window.addEventListener("blur",()=>{In.clear(),qn=!1}),document.addEventListener("pointerlockchange",()=>{Vo=document.pointerLockElement===L.world,vt&&Ze!=="buy"&&Ze!=="post"&&!Vo&&!kt&&!window.matchMedia("(pointer: coarse)").matches&&Kl()}),document.addEventListener("mousemove",n=>{if(!Vo||kt)return;const e=.00205*cs;Wn.x-=n.movementX*e,Wn.y=Vi(Wn.y-n.movementY*e,-1.18,1.18),nt.rotation.set(Wn.y,Wn.x,0)}),L.world.addEventListener("mousedown",n=>{n.button===2&&Ot.slot==="melee"&&vt&&!kt?Hd(!0):n.button===0&&vt&&!kt&&(Mr=!0,$l())}),L.world.addEventListener("contextmenu",n=>n.preventDefault()),L.world.addEventListener("wheel",n=>{!vt||kt||(n.preventDefault(),$_(n.deltaY>0?1:-1))},{passive:!1}),window.addEventListener("mouseup",n=>{n.button===0&&(Mr=!1)}),L.world.addEventListener("pointerdown",n=>{n.pointerType!=="touch"||!vt||kt||(Sa=n.pointerId,ts={x:n.clientX,y:n.clientY},L.world.setPointerCapture(n.pointerId))}),L.world.addEventListener("pointermove",n=>{n.pointerType==="touch"&&n.pointerId===Sa&&vt&&!kt&&hv(n.clientX,n.clientY)}),L.world.addEventListener("pointerup",n=>{n.pointerId===Sa&&(Sa=null,ts=null)}),L.pauseButton.addEventListener("click",Kl),L.resumeButton.addEventListener("click",cv),L.menuButton.addEventListener("click",Bu),L.roundMenuButton.addEventListener("click",Bu),L.nextRoundButton.addEventListener("click",()=>{vt?(Fr=!0,ki=.1):(Zn=1,Pt={attack:0,defend:0},Nr=0,vt=!0,kt=!1,xc())}),L.movePad.addEventListener("pointerdown",n=>{n.preventDefault(),Vl=n.pointerId,L.movePad.setPointerCapture(n.pointerId),zu(n)}),L.movePad.addEventListener("pointermove",n=>{n.pointerId===Vl&&zu(n)}),L.movePad.addEventListener("pointerup",ku),L.movePad.addEventListener("pointercancel",ku),document.querySelectorAll(".touch-actions button").forEach(n=>{n.addEventListener("pointerdown",t=>{t.preventDefault(),n.dataset.action==="fire"&&(Mr=!0,$l()),n.dataset.action==="interact"&&(qn=!0),n.dataset.action==="skill"&&Gd()});const e=()=>{n.dataset.action==="fire"&&(Mr=!1),n.dataset.action==="interact"&&(qn=!1)};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e),n.addEventListener("pointerleave",e)})}function zu(n){const e=L.movePad.getBoundingClientRect(),t=n.clientX-(e.left+e.width/2),i=n.clientY-(e.top+e.height/2),s=e.width*.34,r=Math.hypot(t,i),a=r>s?s/r:1,o=t*a,l=i*a;L.moveThumb.style.transform=`translate(calc(-50% + ${o}px), calc(-50% + ${l}px))`,ka.set(o/s,l/s)}function ku(){Vl=null,ka.set(0,0),L.moveThumb.style.transform="translate(-50%,-50%)"}function mv(n){if(Ho+=n,!(Ho<.12)){if(Ho=0,L.attackScore.textContent=Pt.attack,L.defendScore.textContent=Pt.defend,Ze==="preparation"?(L.roundClock.textContent=String(Math.max(0,Math.ceil(wn))).padStart(2,"0"),L.roundPhase.textContent="PREPARAÇÃO"):Ze==="live"?(L.roundClock.textContent=String(Math.max(0,Math.ceil(wn))).padStart(2,"0"),L.roundPhase.textContent="ROUND EM ANDAMENTO"):Ze==="planted"?(L.roundClock.textContent=String(Math.max(0,Math.ceil(ps))).padStart(2,"0"),L.roundPhase.textContent="SPIKE ATIVA"):Ze==="post"&&(L.roundClock.textContent=String(Math.max(0,Math.ceil(ki))).padStart(2,"0"),L.roundPhase.textContent="FIM DO ROUND",L.roundCountdown.textContent=vt?`PRÓXIMO ROUND EM ${Math.ceil(ki)}`:""),vt&&Qn>0&&(Qn=Math.max(0,Qn-.12),document.getElementById("ability-cooldown").textContent=Qn>0?`${Math.ceil(Qn)}S`:"PRONTA"),hs){if(Ga-=.12,Ga<=0){hs=!1;const e=Math.min(Ot.magazine-Ei,ms);Ei+=e,ms-=e,Gt("CARREGADOR COMPLETO")}vs()}Ca>0&&(Ca-=.12,Ca<=0&&L.toast.classList.remove("visible")),vt&&Gr();for(const e of Bt){const t=document.querySelector(`[data-actor="${e.agent.id}"]`);if(t){t.classList.toggle("dead",!e.alive);const i=t.querySelector(".rail-health");i&&(i.textContent=e.alive?Math.ceil(e.hp):"×")}}}}function gv(n){zi.update(n)}function qd(){requestAnimationFrame(qd);const n=Math.min(Lu.getDelta(),.04);if(j_(n),!vt){const e=Lu.elapsedTime*.075;nt.position.set(Math.sin(e)*2.4,2.2+Math.sin(e*.65)*.16,20+Math.cos(e)*.7),nt.lookAt(0,1.4,0),Rn&&(Rn.rotation.y+=n*.012)}if(vt&&!kt){if(Xn+=n,Ze==="buy")wn-=n,wn<=0&&(Ze="live",wn=95,Tr(!1),Br("COMBATE",1.1));else if(Ze==="preparation")wn-=n,wn<=0&&(wn=95,Ze="live",Js&&(Js.isSpikeCarrier=!0),Br("COMBATE",1.1));else if(Ze==="post")ki-=n,ki<=0&&!Fr&&(Fr=!0,Pt.attack>=6||Pt.defend>=6?Xd():(Zn++,xc()));else if(Ze==="live"||Ze==="planted"){if(ov(n),Mr&&Si<=0&&$l(),lv(n),av(n),Ze==="live"){wn-=n,wn<=0&&ns("defend","TEMPO ESGOTADO · SPIKE NÃO PLANTADA");const e=Bt.filter(i=>i.side==="attack"&&i.alive).length,t=Bt.filter(i=>i.side==="defend"&&i.alive).length;e===0?ns("defend","EQUIPE TR ELIMINADA"):t===0&&ns("attack","EQUIPE CT ELIMINADA")}else if(Ze==="planted"){ps-=n;const e=Bt.filter(t=>t.side==="defend"&&t.alive).length;ps<=0?ns("attack","SPIKE DETONADA · VITÓRIA TR"):e===0&&ns("attack","SPIKE ARMADA · CTs ELIMINADOS")}}Si=Math.max(0,Si-n),Ct?.alive&&Ct.armor!==Qs&&(Qs=Ct.armor),mv(n)}gv(n),dn.setListener(nt),Zs.render(n)}function _v(){to(Cn),nt.position.set(0,2.2,20),nt.lookAt(0,1.4,0)}X_();K_();eo();W_();Wa("play");pv();L.mapSelect.value=Cn.id;_v();qd();
