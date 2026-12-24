import{loadAsset as Ds,fetchAsset as Ns,mediaSource as wm,published as Ja,prepareCharacter as Tm,retainCharacter as Em}from"./assets-s0jlECsX.js";/* empty css               */import"./pagesSite-DF5cmZBD.js";const Ph="180",qi={ROTATE:0,DOLLY:1,PAN:2},or={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Am=0,Tu=1,Rm=2,kf=1,Nf=2,zi=3,ei=0,pn=1,Wn=2,Ki=0,hr=1,so=2,Eu=3,Da=4,Cm=5,Rs=100,Pm=101,Dm=102,Lm=103,Im=104,km=200,Nm=201,Fm=202,Um=203,yc=204,xc=205,Om=206,Bm=207,Hm=208,zm=209,Vm=210,Gm=211,Wm=212,Xm=213,jm=214,_c=0,bc=1,Mc=2,gr=3,Sc=4,wc=5,Tc=6,Ec=7,Ff=0,qm=1,Km=2,Yi=0,Uf=1,Of=2,Bf=3,Hf=4,zf=5,Vf=6,Gf=7,Au="attached",Ym="detached",Wf=300,vr=301,yr=302,Ac=303,Rc=304,Qa=306,Pi=1e3,Xn=1001,La=1002,Jt=1003,Xf=1004,Yr=1005,dn=1006,pa=1007,fi=1008,ti=1009,jf=1010,qf=1011,ro=1012,Dh=1013,ms=1014,Zn=1015,gi=1016,Lh=1017,Ih=1018,oo=1020,Kf=35902,Yf=35899,$f=1021,Zf=1022,fn=1023,xr=1026,ao=1027,el=1028,kh=1029,Jf=1030,Nh=1031,Fh=1033,ma=33776,ga=33777,va=33778,ya=33779,Cc=35840,Pc=35841,Dc=35842,Lc=35843,Ic=36196,kc=37492,Nc=37496,Fc=37808,Uc=37809,Oc=37810,Bc=37811,Hc=37812,zc=37813,Vc=37814,Gc=37815,Wc=37816,Xc=37817,jc=37818,qc=37819,Kc=37820,Yc=37821,$c=36492,Zc=36494,Jc=36495,Qc=36283,eh=36284,th=36285,nh=36286,lo=2300,co=2301,cl=2302,Ru=2400,Cu=2401,Pu=2402,$m=2500,Zm=0,Qf=1,ih=2,Jm=3200,Qm=3201,Uh=0,e0=1,Ti="",Ut="srgb",Dn="srgb-linear",Ia="linear",bt="srgb",zs=7680,Du=519,t0=512,n0=513,i0=514,ep=515,s0=516,r0=517,o0=518,a0=519,sh=35044,Ls=35048,Lu="300 es",Ei=2e3,ka=2001;class Fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Iu=1234567;const Qr=Math.PI/180,_r=180/Math.PI;function vi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Oh(i,e){return(i%e+e)%e}function l0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function c0(i,e,t){return i!==e?(t-i)/(e-i):0}function eo(i,e,t){return(1-t)*i+t*e}function h0(i,e,t,n){return eo(i,e,1-Math.exp(-t*n))}function u0(i,e=1){return e-Math.abs(Oh(i,e*2)-e)}function d0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function f0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function p0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function m0(i,e){return i+Math.random()*(e-i)}function g0(i){return i*(.5-Math.random())}function v0(i){i!==void 0&&(Iu=i);let e=Iu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y0(i){return i*Qr}function x0(i){return i*_r}function _0(i){return(i&i-1)===0&&i!==0}function b0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function M0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function S0(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ae={DEG2RAD:Qr,RAD2DEG:_r,generateUUID:vi,clamp:nt,euclideanModulo:Oh,mapLinear:l0,inverseLerp:c0,lerp:eo,damp:h0,pingpong:u0,smoothstep:d0,smootherstep:f0,randInt:p0,randFloat:m0,randFloatSpread:g0,seededRandom:v0,degToRad:y0,radToDeg:x0,isPowerOfTwo:_0,ceilPowerOfTwo:b0,floorPowerOfTwo:M0,setQuaternionFromProperEuler:S0,normalize:Mt,denormalize:di};class Me{constructor(e=0,t=0){Me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _t{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==d||l!==f||u!==g){let m=1-a;const p=c*d+l*f+u*g+h*v,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const w=Math.sqrt(b),S=Math.atan2(w,p*x);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w}const y=a*x;if(c=c*m+d*y,l=l*m+f*y,u=u*m+g*y,h=h*m+v*y,m===1-a){const w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ku.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hl.copy(this).projectOnVector(e),this.sub(hl)}reflect(e){return this.sub(hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hl=new C,ku=new _t;class et{constructor(e,t,n,s,r,o,a,c,l){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],b=s[4],y=s[7],w=s[2],S=s[5],T=s[8];return r[0]=o*v+a*x+c*w,r[3]=o*m+a*b+c*S,r[6]=o*p+a*y+c*T,r[1]=l*v+u*x+h*w,r[4]=l*m+u*b+h*S,r[7]=l*p+u*y+h*T,r[2]=d*v+f*x+g*w,r[5]=d*m+f*b+g*S,r[8]=d*p+f*y+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ul.makeScale(e,t)),this}rotate(e){return this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ul=new et;function tp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function w0(){const i=ho("canvas");return i.style.display="block",i}const Nu={};function uo(i){i in Nu||(Nu[i]=!0,console.warn(i))}function T0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Fu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){const i={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return uo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return uo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dn]:{primaries:e,whitePoint:n,transfer:Ia,toXYZ:Fu,fromXYZ:Uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Fu,fromXYZ:Uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}const ht=E0();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Vs;class A0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=ho("canvas")),Vs.width=e.width,Vs.height=e.height;const s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ho("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let R0=0;class Bh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dl(s[o].image)):r.push(dl(s[o]))}else r=dl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?A0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let C0=0;const fl=new C;class qt extends Fs{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=Xn,s=Xn,r=dn,o=fi,a=fn,c=ti,l=qt.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=vi(),this.name="",this.source=new Bh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Wf;qt.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,s=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,y=(f+1)/2,w=(p+1)/2,S=(u+d)/4,T=(h+v)/4,E=(g+m)/4;return b>y&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=T/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=E/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class P0 extends Fs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new qt(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bh(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends P0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class np extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class D0 extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qt{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fr),Ro.subVectors(this.max,Fr),Gs.subVectors(e.a,Fr),Ws.subVectors(e.b,Fr),Xs.subVectors(e.c,Fr),Ji.subVectors(Ws,Gs),Qi.subVectors(Xs,Ws),xs.subVectors(Gs,Xs);let t=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-xs.z,xs.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,xs.z,0,-xs.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-xs.y,xs.x,0];return!pl(t,Gs,Ws,Xs,Ro)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,Gs,Ws,Xs,Ro))?!1:(Co.crossVectors(Ji,Qi),t=[Co.x,Co.y,Co.z],pl(t,Gs,Ws,Xs,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ki=[new C,new C,new C,new C,new C,new C,new C,new C],ii=new C,Ao=new Qt,Gs=new C,Ws=new C,Xs=new C,Ji=new C,Qi=new C,xs=new C,Fr=new C,Ro=new C,Co=new C,_s=new C;function pl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);const a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),c=e.dot(_s),l=t.dot(_s),u=n.dot(_s);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const L0=new Qt,Ur=new C,ml=new C;class _i{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):L0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);const t=Ur.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(ml)),this.expandByPoint(Ur.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ni=new C,gl=new C,Po=new C,es=new C,vl=new C,Do=new C,yl=new C;class Us{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gl.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),es.copy(this.origin).sub(gl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Po),a=es.dot(this.direction),c=-es.dot(Po),l=es.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gl).addScaledVector(Po,d),f}intersectSphere(e,t){Ni.subVectors(e.center,this.origin);const n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){vl.subVectors(t,e),Do.subVectors(n,e),yl.crossVectors(vl,Do);let o=this.direction.dot(yl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,e);const c=a*this.direction.dot(Do.crossVectors(es,Do));if(c<0)return null;const l=a*this.direction.dot(vl.cross(es));if(l<0||c+l>o)return null;const u=-a*es.dot(yl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,g,v,m){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,v,m)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,g=l*u,v=l*h;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,g=l*u,v=l*h;t[0]=d-v*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,f=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-v*h}else if(e.order==="XZY"){const d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I0,e,k0)}lookAt(e,t,n){const s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ts.crossVectors(n,Bn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ts.crossVectors(n,Bn)),ts.normalize(),Lo.crossVectors(Bn,ts),s[0]=ts.x,s[4]=Lo.x,s[8]=Bn.x,s[1]=ts.y,s[5]=Lo.y,s[9]=Bn.y,s[2]=ts.z,s[6]=Lo.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],b=n[7],y=n[11],w=n[15],S=s[0],T=s[4],E=s[8],_=s[12],M=s[1],A=s[5],P=s[9],L=s[13],F=s[2],B=s[6],H=s[10],V=s[14],U=s[3],X=s[7],G=s[11],Y=s[15];return r[0]=o*S+a*M+c*F+l*U,r[4]=o*T+a*A+c*B+l*X,r[8]=o*E+a*P+c*H+l*G,r[12]=o*_+a*L+c*V+l*Y,r[1]=u*S+h*M+d*F+f*U,r[5]=u*T+h*A+d*B+f*X,r[9]=u*E+h*P+d*H+f*G,r[13]=u*_+h*L+d*V+f*Y,r[2]=g*S+v*M+m*F+p*U,r[6]=g*T+v*A+m*B+p*X,r[10]=g*E+v*P+m*H+p*G,r[14]=g*_+v*L+m*V+p*Y,r[3]=x*S+b*M+y*F+w*U,r[7]=x*T+b*A+y*B+w*X,r[11]=x*E+b*P+y*H+w*G,r[15]=x*_+b*L+y*V+w*Y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+v*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*d+s*o*h-n*o*d+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],x=h*m*l-v*d*l+v*c*f-a*m*f-h*c*p+a*d*p,b=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,y=u*v*l-g*h*l+g*a*f-o*v*f-u*a*p+o*h*p,w=g*h*c-u*v*c-g*a*d+o*v*d+u*a*m-o*h*m,S=t*x+n*b+s*y+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=x*T,e[1]=(v*d*r-h*m*r-v*s*f+n*m*f+h*s*p-n*d*p)*T,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*T,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*T,e[4]=b*T,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*T,e[8]=y*T,e[9]=(g*h*r-u*v*r-g*n*f+t*v*f+u*n*p-t*h*p)*T,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*T,e[12]=w*T,e[13]=(u*v*s-g*h*s+g*n*d-t*v*d-u*n*m+t*h*m)*T,e[14]=(g*a*s-o*v*s-g*n*c+t*v*c+o*n*m-t*a*m)*T,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,v=o*u,m=o*h,p=a*h,x=c*l,b=c*u,y=c*h,w=n.x,S=n.y,T=n.z;return s[0]=(1-(v+p))*w,s[1]=(f+y)*w,s[2]=(g-b)*w,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+b)*T,s[9]=(m-x)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=js.set(s[0],s[1],s[2]).length();const o=js.set(s[4],s[5],s[6]).length(),a=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],si.copy(this);const l=1/r,u=1/o,h=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,t.setFromRotationMatrix(si),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ei,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Ei)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ka)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ei,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Ei)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===ka)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const js=new C,si=new je,I0=new C(0,0,0),k0=new C(1,1,1),ts=new C,Lo=new C,Bn=new C,Ou=new je,Bu=new _t;class ni{constructor(e=0,t=0,n=0,s=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class Hh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let N0=0;const Hu=new C,qs=new _t,Fi=new je,Io=new C,Or=new C,F0=new C,U0=new _t,zu=new C(1,0,0),Vu=new C(0,1,0),Gu=new C(0,0,1),Wu={type:"added"},O0={type:"removed"},Ks={type:"childadded",child:null},xl={type:"childremoved",child:null};class kt extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new C,t=new ni,n=new _t,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new et}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(Vu,e)}rotateZ(e){return this.rotateOnAxis(Gu,e)}translateOnAxis(e,t){return Hu.copy(e).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(Vu,e)}translateZ(e){return this.translateOnAxis(Gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Io.copy(e):Io.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Or,Io,this.up):Fi.lookAt(Io,Or,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Fi),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O0),xl.child=e,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,F0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,U0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}kt.DEFAULT_UP=new C(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ri=new C,Ui=new C,_l=new C,Oi=new C,Ys=new C,$s=new C,Xu=new C,bl=new C,Ml=new C,Sl=new C,wl=new tt,Tl=new tt,El=new tt;class bn{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),Ui.subVectors(n,t),_l.subVectors(e,t);const o=ri.dot(ri),a=ri.dot(Ui),c=ri.dot(_l),l=Ui.dot(Ui),u=Ui.dot(_l),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(o,Oi.y),c.addScaledVector(a,Oi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return wl.setScalar(0),Tl.setScalar(0),El.setScalar(0),wl.fromBufferAttribute(e,t),Tl.fromBufferAttribute(e,n),El.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(wl,r.x),o.addScaledVector(Tl,r.y),o.addScaledVector(El,r.z),o}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),Ui.subVectors(e,t),ri.cross(Ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ri.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ys.subVectors(s,n),$s.subVectors(r,n),bl.subVectors(e,n);const c=Ys.dot(bl),l=$s.dot(bl);if(c<=0&&l<=0)return t.copy(n);Ml.subVectors(e,s);const u=Ys.dot(Ml),h=$s.dot(Ml);if(u>=0&&h<=u)return t.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ys,o);Sl.subVectors(e,r);const f=Ys.dot(Sl),g=$s.dot(Sl);if(g>=0&&f<=g)return t.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector($s,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Xu.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Xu,a);const p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(Ys,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class He{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Oh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Al(o,r,e+1/3),this.g=Al(o,r,e),this.b=Al(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){const n=ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return ht.workingToColorSpace(vn.copy(this),e),Math.round(nt(vn.r*255,0,255))*65536+Math.round(nt(vn.g*255,0,255))*256+Math.round(nt(vn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(vn.copy(this),t);const n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Ut){ht.workingToColorSpace(vn.copy(this),e);const t=vn.r,n=vn.g,s=vn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(ko);const n=eo(ns.h,ko.h,t),s=eo(ns.s,ko.s,t),r=eo(ns.l,ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new He;He.NAMES=ip;let B0=0;class Qn extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=hr,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=xc,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yc&&(n.blendSrc=this.blendSrc),this.blendDst!==xc&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class pi extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jt=new C,No=new Me;let H0=0;class wt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sh&&(e.usage=this.usage),e}}class Os extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class sp extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class it extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let z0=0;const Kn=new je,Rl=new kt,Zs=new C,Hn=new Qt,Br=new Qt,nn=new C;class Ht extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tp(e)?sp:Os)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Hn.min,Br.min),Hn.expandByPoint(nn),nn.addVectors(Hn.max,Br.max),Hn.expandByPoint(nn)):(Hn.expandByPoint(Br.min),Hn.expandByPoint(Br.max))}Hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)nn.fromBufferAttribute(a,l),c&&(Zs.fromBufferAttribute(e,l),nn.add(Zs)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new C,c[E]=new C;const l=new C,u=new C,h=new C,d=new Me,f=new Me,g=new Me,v=new C,m=new C;function p(E,_,M){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,_),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(A),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(A),a[E].add(v),a[_].add(v),a[M].add(v),c[E].add(m),c[_].add(m),c[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let E=0,_=x.length;E<_;++E){const M=x[E],A=M.start,P=M.count;for(let L=A,F=A+P;L<F;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const b=new C,y=new C,w=new C,S=new C;function T(E){w.fromBufferAttribute(s,E),S.copy(w);const _=a[E];b.copy(_),b.sub(w.multiplyScalar(w.dot(_))).normalize(),y.crossVectors(S,_);const A=y.dot(c[E])<0?-1:1;o.setXYZW(E,b.x,b.y,b.z,A)}for(let E=0,_=x.length;E<_;++E){const M=x[E],A=M.start,P=M.count;for(let L=A,F=A+P;L<F;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,u=new C,h=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new wt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ju=new je,bs=new Us,Fo=new _i,qu=new C,Uo=new C,Oo=new C,Bo=new C,Cl=new C,Ho=new C,Ku=new C,zo=new C;class Xt extends kt{constructor(e=new Ht,t=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Cl.fromBufferAttribute(h,e),o?Ho.addScaledVector(Cl,u):Ho.addScaledVector(Cl.sub(t),u))}t.add(Ho)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),bs.copy(e.ray).recast(e.near),!(Fo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Fo,qu)===null||bs.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&(ju.copy(r).invert(),bs.copy(e.ray).applyMatrix4(ju),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,w=b;y<w;y+=3){const S=a.getX(y),T=a.getX(y+1),E=a.getX(y+2);s=Vo(this,p,e,n,l,u,h,S,T,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=Vo(this,o,e,n,l,u,h,x,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,w=b;y<w;y+=3){const S=y,T=y+1,E=y+2;s=Vo(this,p,e,n,l,u,h,S,T,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,b=m+1,y=m+2;s=Vo(this,o,e,n,l,u,h,x,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function V0(i,e,t,n,s,r,o,a){let c;if(e.side===pn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ei,a),c===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(zo);return l<t.near||l>t.far?null:{distance:l,point:zo.clone(),object:i}}function Vo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Uo),i.getVertexPosition(c,Oo),i.getVertexPosition(l,Bo);const u=V0(i,e,t,n,Uo,Oo,Bo,Ku);if(u){const h=new C;bn.getBarycoord(Ku,Uo,Oo,Bo,h),s&&(u.uv=bn.getInterpolatedAttribute(s,a,c,l,h,new Me)),r&&(u.uv1=bn.getInterpolatedAttribute(r,a,c,l,h,new Me)),o&&(u.normal=bn.getInterpolatedAttribute(o,a,c,l,h,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new C,materialIndex:0};bn.getNormal(Uo,Oo,Bo,d.normal),u.face=d,u.barycoord=h}return u}class bo extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function g(v,m,p,x,b,y,w,S,T,E,_){const M=y/T,A=w/E,P=y/2,L=w/2,F=S/2,B=T+1,H=E+1;let V=0,U=0;const X=new C;for(let G=0;G<H;G++){const Y=G*A-L;for(let te=0;te<B;te++){const re=te*M-P;X[v]=re*x,X[m]=Y*b,X[p]=F,l.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[p]=S>0?1:-1,u.push(X.x,X.y,X.z),h.push(te/T),h.push(1-G/E),V+=1}}for(let G=0;G<E;G++)for(let Y=0;Y<T;Y++){const te=d+Y+B*G,re=d+Y+B*(G+1),he=d+(Y+1)+B*(G+1),ne=d+(Y+1)+B*G;c.push(te,re,ne),c.push(re,he,ne),U+=6}a.addGroup(f,U,_),f+=U,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function br(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function An(i){const e={};for(let t=0;t<i.length;t++){const n=br(i[t]);for(const s in n)e[s]=n[s]}return e}function G0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const fo={clone:br,merge:An};var W0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=G0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class op extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const is=new C,Yu=new Me,$u=new Me;class _n extends op{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,$u),t.subVectors($u,Yu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Js=-90,Qs=1;class j0 extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(Js,Qs,e,t);s.layers=this.layers,this.add(s);const r=new _n(Js,Qs,e,t);r.layers=this.layers,this.add(r);const o=new _n(Js,Qs,e,t);o.layers=this.layers,this.add(o);const a=new _n(Js,Qs,e,t);a.layers=this.layers,this.add(a);const c=new _n(Js,Qs,e,t);c.layers=this.layers,this.add(c);const l=new _n(Js,Qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ap extends qt{constructor(e=[],t=vr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class q0 extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ap(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bo(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Ki});r.uniforms.tEquirect.value=t;const o=new Xt(s,r),a=t.minFilter;return t.minFilter===fi&&(t.minFilter=dn),new j0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Ai extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const K0={type:"move"};class Pl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ai;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class lp extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Y0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const En=new C;class zh{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new zh(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Zu=new C,Ju=new tt,Qu=new tt,$0=new C,ed=new je,Go=new C,Dl=new _i,td=new je,Ll=new Us;class Di extends Xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Au,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingBox.expandByPoint(Go)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _i),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingSphere.expandByPoint(Go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dl.copy(this.boundingSphere),Dl.applyMatrix4(s),e.ray.intersectsSphere(Dl)!==!1&&(td.copy(s).invert(),Ll.copy(e.ray).applyMatrix4(td),!(this.boundingBox!==null&&Ll.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ll)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ym?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Ju.fromBufferAttribute(s.attributes.skinIndex,e),Qu.fromBufferAttribute(s.attributes.skinWeight,e),Zu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Qu.getComponent(r);if(o!==0){const a=Ju.getComponent(r);ed.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector($0.copy(Zu).applyMatrix4(ed),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Vh extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class gs extends qt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Jt,u=Jt,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const nd=new je,Z0=new je;class Gh{constructor(e=[],t=[]){this.uuid=vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Z0;nd.multiplyMatrices(a,t[r]),nd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Gh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new gs(t,e,e,fn,Zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vh),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Na extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const er=new je,id=new je,Wo=[],sd=new Qt,J0=new je,Hr=new Xt,zr=new _i;class Q0 extends Xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Na(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),sd.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(sd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),zr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),id.multiplyMatrices(n,er),Hr.matrixWorld=id,Hr.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){const c=Wo[o];c.instanceId=r,c.object=this,t.push(c)}Wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gs(new Float32Array(s*this.count),s,this.count,el,Zn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Il=new C,eg=new C,tg=new et;class as{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Il.subVectors(n,t).cross(eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Il),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||tg.getNormalMatrix(e),s=this.coplanarPoint(Il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ms=new _i,ng=new Me(.5,.5),Xo=new C;class Wh{constructor(e=new as,t=new as,n=new as,s=new as,r=new as,o=new as){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ei,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],b=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-o,f-u,p-g,w-x).normalize(),s[1].setComponents(l+o,f+u,p+g,w+x).normalize(),s[2].setComponents(l+a,f+h,p+v,w+b).normalize(),s[3].setComponents(l-a,f-h,p-v,w-b).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,p-m,w-y).normalize();else if(s[4].setComponents(l-c,f-d,p-m,w-y).normalize(),t===Ei)s[5].setComponents(l+c,f+d,p+m,w+y).normalize();else if(t===ka)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);const t=ng.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cp extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fa=new C,Ua=new C,rd=new je,Vr=new Us,jo=new _i,kl=new C,od=new C;class Xh extends kt{constructor(e=new Ht,t=new cp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Fa.fromBufferAttribute(t,s-1),Ua.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Fa.distanceTo(Ua);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;rd.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(rd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=u.getX(v),x=u.getX(v+1),b=qo(this,e,Vr,c,p,x,v);b&&t.push(b)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(f),p=qo(this,e,Vr,c,v,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=qo(this,e,Vr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=qo(this,e,Vr,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function qo(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Fa.fromBufferAttribute(a,s),Ua.fromBufferAttribute(a,r),t.distanceSqToSegment(Fa,Ua,kl,od)>n)return;kl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(kl);if(!(l<e.near||l>e.far))return{distance:l,point:od.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const ad=new C,ld=new C;class ig extends Xh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ad.fromBufferAttribute(t,s),ld.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ad.distanceTo(ld);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sg extends Xh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class hp extends Qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cd=new je,rh=new Us,Ko=new _i,Yo=new C;class rg extends kt{constructor(e=new Ht,t=new hp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,e.ray.intersectsSphere(Ko)===!1)return;cd.copy(s).invert(),rh.copy(e.ray).applyMatrix4(cd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);Yo.fromBufferAttribute(h,m),hd(Yo,m,c,s,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Yo.fromBufferAttribute(h,g),hd(Yo,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function hd(i,e,t,n,s,r,o){const a=rh.distanceSqToPoint(i);if(a<t){const c=new C;rh.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class oh extends qt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jh extends qt{constructor(e,t,n=ms,s,r,o,a=Jt,c=Jt,l,u=xr,h=1){if(u!==xr&&u!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class up extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class po extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new C,u=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qh extends Ht{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new C,d=new Me,f=new C,g=new C,v=new C;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=t;x++){const b=n+x*u*s,y=Math.sin(b),w=Math.cos(b);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*y,h.y=e[S].y,h.z=e[S].x*w,o.push(h.x,h.y,h.z),d.x=x/t,d.y=S/(e.length-1),a.push(d.x,d.y);const T=c[3*S+0]*y,E=c[3*S+1],_=c[3*S+0]*w;l.push(T,E,_)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){const y=b+x*e.length,w=y,S=y+e.length,T=y+e.length+1,E=y+1;r.push(w,S,E),r.push(T,E,S)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qh(e.points,e.segments,e.phiStart,e.phiLength)}}class tl extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const x=p*d-o;for(let b=0;b<l;b++){const y=b*h-r;g.push(y,-x,0),v.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const b=x+l*p,y=x+l*(p+1),w=x+1+l*(p+1),S=x+1+l*p;f.push(b,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Kh extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new C,d=new C,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],b=p/n;let y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){const S=w/t;h.x=-e*Math.cos(s+S*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(s+S*r)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(S+y,1-b),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const b=u[p][x+1],y=u[p][x],w=u[p+1][x],S=u[p+1][x+1];(p!==0||o>0)&&f.push(b,y,S),(p!==n-1||c<Math.PI)&&f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class og extends Qn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new He(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class ag extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ri extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ii extends Ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class dp extends Qn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new He(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class lg extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cg extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function $o(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ug(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ud(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function fp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class Mo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class dg extends Mo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=e,a=2*t-n;break;case Pu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cu:o=e,c=2*n-t;break;case Pu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+x*o[l+w]+b*o[c+w]+y*o[h+w];return r}}class fg extends Mo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}}class pg extends Mo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class bi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lo:t=this.InterpolantFactoryMethodDiscrete;break;case co:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&hg(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{const h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const v=t[h+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=co;class Pr extends bi{constructor(e,t,n){super(e,t,n)}}Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=lo;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;class pp extends bi{constructor(e,t,n,s){super(e,t,n,s)}}pp.prototype.ValueTypeName="color";class Mr extends bi{constructor(e,t,n,s){super(e,t,n,s)}}Mr.prototype.ValueTypeName="number";class mg extends Mo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let u=l+a;l!==u;l+=4)_t.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Sr extends bi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new mg(this.times,this.values,this.getValueSize(),e)}}Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class Dr extends bi{constructor(e,t,n){super(e,t,n)}}Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=lo;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;class wr extends bi{constructor(e,t,n,s){super(e,t,n,s)}}wr.prototype.ValueTypeName="vector";class gg{constructor(e="",t=-1,n=[],s=$m){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=vi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(yg(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(bi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=ug(c);c=ud(c,1,u),l=ud(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Mr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,v){if(f.length!==0){const m=[],p=[];fp(f,m,p,g),m.length!==0&&v.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let x=0;x!==d[g].morphTargets.length;++x){const b=d[g];m.push(b.time),p.push(b.morphTarget===v?1:0)}s.push(new Mr(".morphTargetInfluence["+v+"]",m,p))}c=f.length*o}else{const f=".bones["+t[h].name+"]";n(wr,f+".position",d,"pos",s),n(Sr,f+".quaternion",d,"rot",s),n(wr,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function vg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mr;case"vector":case"vector2":case"vector3":case"vector4":return wr;case"color":return pp;case"quaternion":return Sr;case"bool":case"boolean":return Pr;case"string":return Dr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function yg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=vg(i.type);if(i.times===void 0){const t=[],n=[];fp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ji={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class xg{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const _g=new xg;class Lr{constructor(e){this.manager=e!==void 0?e:_g,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Lr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bi={};class bg extends Error{constructor(e,t){super(e),this.response=t}}class mp extends Lr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ji.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:s});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Bi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){x();function x(){h.read().then(({done:b,value:y})=>{if(b)p.close();else{v+=y.byteLength;const w=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let S=0,T=u.length;S<T;S++){const E=u[S];E.onProgress&&E.onProgress(w)}p.enqueue(y),x()}},b=>{p.error(b)})}}});return new Response(m)}else throw new bg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ji.add(`file:${e}`,l);const u=Bi[e];delete Bi[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=Bi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Bi[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const tr=new WeakMap;class Mg extends Lr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ji.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=tr.get(o);h===void 0&&(h=[],tr.set(o,h)),h.push({onLoad:t,onError:s})}return o}const a=ho("img");function c(){u(),t&&t(this);const h=tr.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}tr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),ji.remove(`image:${e}`);const d=tr.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ji.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class gp extends Lr{constructor(e){super(e)}load(e,t,n,s){const r=new qt,o=new Mg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class nl extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Sg extends nl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Nl=new je,dd=new C,fd=new C;class Yh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wh,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fd),t.updateMatrixWorld(),Nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class wg extends Yh{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=_r*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Tg extends nl{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new wg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const pd=new je,Gr=new C,Fl=new C;class Eg extends Yh{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gr),Fl.copy(n.position),Fl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fl),n.updateMatrixWorld(),s.makeTranslation(-Gr.x,-Gr.y,-Gr.z),pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pd,n.coordinateSystem,n.reversedDepth)}}class Ag extends nl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class So extends op{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Rg extends Yh{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xa extends nl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Rg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class to{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Ul=new WeakMap;class Cg extends Lr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ji.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Ul.has(o)===!0)s&&s(Ul.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ji.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ul.set(c,l),ji.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ji.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Pg extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Dg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const $h="\\[\\]\\.:\\/",Lg=new RegExp("["+$h+"]","g"),Zh="[^"+$h+"]",Ig="[^"+$h.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Zh),Ng=/(WCOD+)?/.source.replace("WCOD",Ig),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),Og=new RegExp("^"+kg+Ng+Fg+Ug+"$"),Bg=["material","materials","bones","map"];class Hg{constructor(e,t,n){const s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class St{constructor(e,t,n){this.path=t,this.parsedPath=n||St.parseTrackName(t),this.node=St.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new St.Composite(e,t,n):new St(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(e){const t=Og.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=St.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}St.Composite=Hg;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const md=new je;class Oa{constructor(e,t,n=0,s=1/0){this.ray=new Us(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Hh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return md.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(e,t=!0,n=[]){return ah(e,this,n,t),n.sort(gd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ah(e[s],this,n,t);return n.sort(gd),n}}function gd(i,e){return i.distance-e.distance}function ah(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)ah(r[o],e,t,!0)}}class vd{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const yd=new C,Zo=new C,nr=new C,ir=new C,Ol=new C,zg=new C,Vg=new C;class Gg{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){yd.subVectors(e,this.start),Zo.subVectors(this.end,this.start);const n=Zo.dot(Zo);let r=Zo.dot(yd)/n;return t&&(r=nt(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=zg,n=Vg){const s=10000000000000001e-32;let r,o;const a=this.start,c=e.start,l=this.end,u=e.end;nr.subVectors(l,a),ir.subVectors(u,c),Ol.subVectors(a,c);const h=nr.dot(nr),d=ir.dot(ir),f=ir.dot(Ol);if(h<=s&&d<=s)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(h<=s)r=0,o=f/d,o=nt(o,0,1);else{const g=nr.dot(Ol);if(d<=s)o=0,r=nt(-g/h,0,1);else{const v=nr.dot(ir),m=h*d-v*v;m!==0?r=nt((v*f-g*d)/m,0,1):r=0,o=(v*r+f)/d,o<0?(o=0,r=nt(-g/h,0,1)):o>1&&(o=1,r=nt((v-g)/h,0,1))}}return t.copy(a).add(nr.multiplyScalar(r)),n.copy(c).add(ir.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Wg extends Fs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function xd(i,e,t,n){const s=Xg(n);switch(t){case $f:return i*e;case el:return i*e/s.components*s.byteLength;case kh:return i*e/s.components*s.byteLength;case Jf:return i*e*2/s.components*s.byteLength;case Nh:return i*e*2/s.components*s.byteLength;case Zf:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case Fh:return i*e*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Lc:return Math.max(i,16)*Math.max(e,8)/4;case Cc:case Dc:return Math.max(i,8)*Math.max(e,8)/2;case Ic:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $c:case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qc:case eh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case th:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xg(i){switch(i){case ti:case jf:return{byteLength:1,components:1};case ro:case qf:case gi:return{byteLength:2,components:1};case Lh:case Ih:return{byteLength:2,components:4};case ms:case Dh:case Zn:return{byteLength:4,components:1};case Kf:case Yf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ph}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ph);function vp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jg(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kg=`#ifdef USE_ALPHAHASH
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
#endif`,Yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tv=`#ifdef USE_BATCHING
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
#endif`,nv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ov=`#ifdef USE_IRIDESCENCE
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
#endif`,av=`#ifdef USE_BUMPMAP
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gv=`#define PI 3.141592653589793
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
} // validated`,vv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yv=`vec3 transformedNormal = objectNormal;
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
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_v=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",wv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kv=`#ifdef USE_GRADIENTMAP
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
}`,Nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ov=`uniform bool receiveShadow;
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
#endif`,Bv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wv=`PhysicalMaterial material;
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
#endif`,Xv=`struct PhysicalMaterial {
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
}`,jv=`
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ny=`#if defined( USE_POINTS_UV )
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
#endif`,iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ry=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`#ifdef USE_MORPHTARGETS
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
#endif`,cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,my=`#ifdef USE_NORMALMAP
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
#endif`,gy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,by=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,My=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ay=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dy=`float getShadowMask() {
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
}`,Ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iy=`#ifdef USE_SKINNING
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
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,Fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,By=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qy=`uniform sampler2D t2D;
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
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
}`,Qy=`#if DEPTH_PACKING == 3200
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
}`,ex=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`uniform float scale;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define MATCAP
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
}`,ux=`#define MATCAP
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
}`,dx=`#define NORMAL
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
}`,fx=`#define NORMAL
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
}`,px=`#define PHONG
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
}`,mx=`#define PHONG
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
}`,gx=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,xx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:qg,alphahash_pars_fragment:Kg,alphamap_fragment:Yg,alphamap_pars_fragment:$g,alphatest_fragment:Zg,alphatest_pars_fragment:Jg,aomap_fragment:Qg,aomap_pars_fragment:ev,batching_pars_vertex:tv,batching_vertex:nv,begin_vertex:iv,beginnormal_vertex:sv,bsdfs:rv,iridescence_fragment:ov,bumpmap_pars_fragment:av,clipping_planes_fragment:lv,clipping_planes_pars_fragment:cv,clipping_planes_pars_vertex:hv,clipping_planes_vertex:uv,color_fragment:dv,color_pars_fragment:fv,color_pars_vertex:pv,color_vertex:mv,common:gv,cube_uv_reflection_fragment:vv,defaultnormal_vertex:yv,displacementmap_pars_vertex:xv,displacementmap_vertex:_v,emissivemap_fragment:bv,emissivemap_pars_fragment:Mv,colorspace_fragment:Sv,colorspace_pars_fragment:wv,envmap_fragment:Tv,envmap_common_pars_fragment:Ev,envmap_pars_fragment:Av,envmap_pars_vertex:Rv,envmap_physical_pars_fragment:Bv,envmap_vertex:Cv,fog_vertex:Pv,fog_pars_vertex:Dv,fog_fragment:Lv,fog_pars_fragment:Iv,gradientmap_pars_fragment:kv,lightmap_pars_fragment:Nv,lights_lambert_fragment:Fv,lights_lambert_pars_fragment:Uv,lights_pars_begin:Ov,lights_toon_fragment:Hv,lights_toon_pars_fragment:zv,lights_phong_fragment:Vv,lights_phong_pars_fragment:Gv,lights_physical_fragment:Wv,lights_physical_pars_fragment:Xv,lights_fragment_begin:jv,lights_fragment_maps:qv,lights_fragment_end:Kv,logdepthbuf_fragment:Yv,logdepthbuf_pars_fragment:$v,logdepthbuf_pars_vertex:Zv,logdepthbuf_vertex:Jv,map_fragment:Qv,map_pars_fragment:ey,map_particle_fragment:ty,map_particle_pars_fragment:ny,metalnessmap_fragment:iy,metalnessmap_pars_fragment:sy,morphinstance_vertex:ry,morphcolor_vertex:oy,morphnormal_vertex:ay,morphtarget_pars_vertex:ly,morphtarget_vertex:cy,normal_fragment_begin:hy,normal_fragment_maps:uy,normal_pars_fragment:dy,normal_pars_vertex:fy,normal_vertex:py,normalmap_pars_fragment:my,clearcoat_normal_fragment_begin:gy,clearcoat_normal_fragment_maps:vy,clearcoat_pars_fragment:yy,iridescence_pars_fragment:xy,opaque_fragment:_y,packing:by,premultiplied_alpha_fragment:My,project_vertex:Sy,dithering_fragment:wy,dithering_pars_fragment:Ty,roughnessmap_fragment:Ey,roughnessmap_pars_fragment:Ay,shadowmap_pars_fragment:Ry,shadowmap_pars_vertex:Cy,shadowmap_vertex:Py,shadowmask_pars_fragment:Dy,skinbase_vertex:Ly,skinning_pars_vertex:Iy,skinning_vertex:ky,skinnormal_vertex:Ny,specularmap_fragment:Fy,specularmap_pars_fragment:Uy,tonemapping_fragment:Oy,tonemapping_pars_fragment:By,transmission_fragment:Hy,transmission_pars_fragment:zy,uv_pars_fragment:Vy,uv_pars_vertex:Gy,uv_vertex:Wy,worldpos_vertex:Xy,background_vert:jy,background_frag:qy,backgroundCube_vert:Ky,backgroundCube_frag:Yy,cube_vert:$y,cube_frag:Zy,depth_vert:Jy,depth_frag:Qy,distanceRGBA_vert:ex,distanceRGBA_frag:tx,equirect_vert:nx,equirect_frag:ix,linedashed_vert:sx,linedashed_frag:rx,meshbasic_vert:ox,meshbasic_frag:ax,meshlambert_vert:lx,meshlambert_frag:cx,meshmatcap_vert:hx,meshmatcap_frag:ux,meshnormal_vert:dx,meshnormal_frag:fx,meshphong_vert:px,meshphong_frag:mx,meshphysical_vert:gx,meshphysical_frag:vx,meshtoon_vert:yx,meshtoon_frag:xx,points_vert:_x,points_frag:bx,shadow_vert:Mx,shadow_frag:Sx,sprite_vert:wx,sprite_frag:Tx},De={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},wi={basic:{uniforms:An([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:An([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new He(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:An([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:An([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:An([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new He(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:An([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:An([De.points,De.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:An([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:An([De.common,De.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:An([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:An([De.sprite,De.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:An([De.common,De.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:An([De.lights,De.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};wi.physical={uniforms:An([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const Jo={r:0,b:0,g:0},Ss=new ni,Ex=new je;function Ax(i,e,t,n,s,r,o){const a=new He(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function v(b){let y=!1;const w=g(b);w===null?p(a,c):w&&w.isColor&&(p(w,1),y=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){const w=g(y);w&&(w.isCubeTexture||w.mapping===Qa)?(u===void 0&&(u=new Xt(new bo(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:br(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ss.copy(y.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(Ss)),u.material.toneMapped=ht.getTransfer(w.colorSpace)!==bt,(h!==w||d!==w.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Xt(new tl(2,2),new rn({name:"BackgroundMaterial",uniforms:br(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ht.getTransfer(w.colorSpace)!==bt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB(Jo,rp(i)),n.buffers.color.setClear(Jo.r,Jo.g,Jo.b,y,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:v,addToRenderList:m,dispose:x}}function Rx(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(M,A,P,L,F){let B=!1;const H=h(L,P,A);r!==H&&(r=H,l(r.object)),B=f(M,L,P,F),B&&g(M,L,P,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(M,A,P,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,A,P){const L=P.wireframe===!0;let F=n[M.id];F===void 0&&(F={},n[M.id]=F);let B=F[A.id];B===void 0&&(B={},F[A.id]=B);let H=B[L];return H===void 0&&(H=d(c()),B[L]=H),H}function d(M){const A=[],P=[],L=[];for(let F=0;F<t;F++)A[F]=0,P[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:L,object:M,attributes:{},index:null}}function f(M,A,P,L){const F=r.attributes,B=A.attributes;let H=0;const V=P.getAttributes();for(const U in V)if(V[U].location>=0){const G=F[U];let Y=B[U];if(Y===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),G===void 0||G.attribute!==Y||Y&&G.data!==Y.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function g(M,A,P,L){const F={},B=A.attributes;let H=0;const V=P.getAttributes();for(const U in V)if(V[U].location>=0){let G=B[U];G===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(G=M.instanceColor));const Y={};Y.attribute=G,G&&G.data&&(Y.data=G.data),F[U]=Y,H++}r.attributes=F,r.attributesNum=H,r.index=L}function v(){const M=r.newAttributes;for(let A=0,P=M.length;A<P;A++)M[A]=0}function m(M){p(M,0)}function p(M,A){const P=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;P[M]=1,L[M]===0&&(i.enableVertexAttribArray(M),L[M]=1),F[M]!==A&&(i.vertexAttribDivisor(M,A),F[M]=A)}function x(){const M=r.newAttributes,A=r.enabledAttributes;for(let P=0,L=A.length;P<L;P++)A[P]!==M[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function b(M,A,P,L,F,B,H){H===!0?i.vertexAttribIPointer(M,A,P,F,B):i.vertexAttribPointer(M,A,P,L,F,B)}function y(M,A,P,L){v();const F=L.attributes,B=P.getAttributes(),H=A.defaultAttributeValues;for(const V in B){const U=B[V];if(U.location>=0){let X=F[V];if(X===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){const G=X.normalized,Y=X.itemSize,te=e.get(X);if(te===void 0)continue;const re=te.buffer,he=te.type,ne=te.bytesPerElement,I=he===i.INT||he===i.UNSIGNED_INT||X.gpuType===Dh;if(X.isInterleavedBufferAttribute){const O=X.data,ie=O.stride,me=X.offset;if(O.isInstancedInterleavedBuffer){for(let Z=0;Z<U.locationSize;Z++)p(U.location+Z,O.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Z=0;Z<U.locationSize;Z++)m(U.location+Z);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Z=0;Z<U.locationSize;Z++)b(U.location+Z,Y/U.locationSize,he,G,ie*ne,(me+Y/U.locationSize*Z)*ne,I)}else{if(X.isInstancedBufferAttribute){for(let O=0;O<U.locationSize;O++)p(U.location+O,X.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let O=0;O<U.locationSize;O++)m(U.location+O);i.bindBuffer(i.ARRAY_BUFFER,re);for(let O=0;O<U.locationSize;O++)b(U.location+O,Y/U.locationSize,he,G,Y*ne,Y/U.locationSize*O*ne,I)}}else if(H!==void 0){const G=H[V];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(U.location,G);break;case 3:i.vertexAttrib3fv(U.location,G);break;case 4:i.vertexAttrib4fv(U.location,G);break;default:i.vertexAttrib1fv(U.location,G)}}}}x()}function w(){E();for(const M in n){const A=n[M];for(const P in A){const L=A[P];for(const F in L)u(L[F].object),delete L[F];delete A[P]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;const A=n[M.id];for(const P in A){const L=A[P];for(const F in L)u(L[F].object),delete L[F];delete A[P]}delete n[M.id]}function T(M){for(const A in n){const P=n[A];if(P[M.id]===void 0)continue;const L=P[M.id];for(const F in L)u(L[F].object),delete L[F];delete P[M.id]}}function E(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Cx(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Px(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ti&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Zn&&!E)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:w,maxSamples:S}}function Dx(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new as,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const x=r?0:n,b=x*4;let y=p.clippingState||null;c.value=y,y=u(g,d,b,f);for(let w=0;w!==b;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==v;++b,y+=4)o.copy(h[b]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Lx(i){let e=new WeakMap;function t(o,a){return a===Ac?o.mapping=vr:a===Rc&&(o.mapping=yr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ac||a===Rc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new q0(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ar=4,_d=[.125,.215,.35,.446,.526,.582],Cs=20,Bl=new So,bd=new He;let Hl=null,zl=0,Vl=0,Gl=!1;const As=(1+Math.sqrt(5))/2,sr=1/As,Md=[new C(-As,sr,0),new C(As,sr,0),new C(-sr,0,As),new C(sr,0,As),new C(0,As,-sr),new C(0,As,sr),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Ix=new C;class lh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Ix}=r;Hl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hl,zl,Vl),this._renderer.xr.enabled=Gl,e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vr||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:gi,format:fn,colorSpace:Dn,depthBuffer:!1},s=Sd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kx(r)),this._blurMaterial=Nx(r,e,t)}return s}_compileMaterial(e){const t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,n,s,r){const c=new _n(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(bd),h.toneMapping=Yi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new pi({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),m=new Xt(new bo,v);let p=!1;const x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,p=!0):(v.color.copy(bd),p=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));const w=this._cubeSize;Qo(s,y*w,b>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===vr||e.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Qo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Bl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Md[(s-r-1)%Md.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Xt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Cs-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Cs;m>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cs}`);const p=[];let x=0;for(let T=0;T<Cs;++T){const E=T/v,_=Math.exp(-E*E/2);p.push(_),T===0?x+=_:T<m&&(x+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const y=this._sizeLods[s],w=3*y*(s>b-ar?s-b+ar:0),S=4*(this._cubeSize-y);Qo(t,w,S,3*y,2*y),c.setRenderTarget(t),c.render(h,Bl)}}function kx(i){const e=[],t=[],n=[];let s=i;const r=i-ar+1+_d.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ar?c=_d[o-i+ar-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),b=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let S=0;S<f;S++){const T=S%3*2/3-1,E=S>2?0:-1,_=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];x.set(_,v*g*S),b.set(d,m*g*S);const M=[S,S,S,S,S,S];y.set(M,p*g*S)}const w=new Ht;w.setAttribute("position",new wt(x,v)),w.setAttribute("uv",new wt(b,m)),w.setAttribute("faceIndex",new wt(y,p)),e.push(w),s>ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sd(i,e,t){const n=new Fn(i,e,t);return n.texture.mapping=Qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Nx(i,e,t){const n=new Float32Array(Cs),s=new C(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function wd(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Td(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
	`}function Fx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ac||c===Rc,u=c===vr||c===yr;if(l||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new lh(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new lh(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ux(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&uo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ox(i,e,t,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let b=0,y=x.length;b<y;b+=3){const w=x[b+0],S=x[b+1],T=x[b+2];d.push(w,S,S,T,T,w)}}else if(g!==void 0){const x=g.array;v=g.version;for(let b=0,y=x.length/3-1;b<y;b+=3){const w=b+0,S=b+1,T=b+2;d.push(w,S,S,T,T,w)}}else return;const m=new(tp(d)?sp:Os)(d,1);m.version=v;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Bx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zx(i,e,t){const n=new WeakMap,s=new tt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let _=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const S=new Float32Array(y*w*4*h),T=new np(S,y,w,h);T.type=Zn,T.needsUpdate=!0;const E=b*4;for(let M=0;M<h;M++){const A=m[M],P=p[M],L=x[M],F=y*w*4*M;for(let B=0;B<A.count;B++){const H=B*E;f===!0&&(s.fromBufferAttribute(A,B),S[F+H+0]=s.x,S[F+H+1]=s.y,S[F+H+2]=s.z,S[F+H+3]=0),g===!0&&(s.fromBufferAttribute(P,B),S[F+H+4]=s.x,S[F+H+5]=s.y,S[F+H+6]=s.z,S[F+H+7]=0),v===!0&&(s.fromBufferAttribute(L,B),S[F+H+8]=s.x,S[F+H+9]=s.y,S[F+H+10]=s.z,S[F+H+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:T,size:new Me(y,w)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Vx(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const yp=new qt,Ed=new jh(1,1),xp=new np,_p=new D0,bp=new ap,Ad=[],Rd=[],Cd=new Float32Array(16),Pd=new Float32Array(9),Dd=new Float32Array(4);function Ir(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function il(i,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function Xx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function jx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function qx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Dd.set(n),i.uniformMatrix2fv(this.addr,!1,Dd),tn(t,n)}}function Kx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Pd.set(n),i.uniformMatrix3fv(this.addr,!1,Pd),tn(t,n)}}function Yx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),tn(t,n)}}function $x(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function Jx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function Qx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function e_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function n_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function i_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function s_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ed.compareFunction=ep,r=Ed):r=yp,t.setTexture2D(e||r,s)}function r_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_p,s)}function o_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bp,s)}function a_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xp,s)}function l_(i){switch(i){case 5126:return Gx;case 35664:return Wx;case 35665:return Xx;case 35666:return jx;case 35674:return qx;case 35675:return Kx;case 35676:return Yx;case 5124:case 35670:return $x;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Qx;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}function c_(i,e){i.uniform1fv(this.addr,e)}function h_(i,e){const t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function u_(i,e){const t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function d_(i,e){const t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function f_(i,e){const t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function p_(i,e){const t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function m_(i,e){const t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function g_(i,e){i.uniform1iv(this.addr,e)}function v_(i,e){i.uniform2iv(this.addr,e)}function y_(i,e){i.uniform3iv(this.addr,e)}function x_(i,e){i.uniform4iv(this.addr,e)}function __(i,e){i.uniform1uiv(this.addr,e)}function b_(i,e){i.uniform2uiv(this.addr,e)}function M_(i,e){i.uniform3uiv(this.addr,e)}function S_(i,e){i.uniform4uiv(this.addr,e)}function w_(i,e,t){const n=this.cache,s=e.length,r=il(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||yp,r[o])}function T_(i,e,t){const n=this.cache,s=e.length,r=il(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_p,r[o])}function E_(i,e,t){const n=this.cache,s=e.length,r=il(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bp,r[o])}function A_(i,e,t){const n=this.cache,s=e.length,r=il(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xp,r[o])}function R_(i){switch(i){case 5126:return c_;case 35664:return h_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return x_;case 5125:return __;case 36294:return b_;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return A_}}class C_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l_(t.type)}}class P_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}}class D_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Wl=/(\w+)(\])?(\[|\.)?/g;function Ld(i,e){i.seq.push(e),i.map[e.id]=e}function L_(i,e,t){const n=i.name,s=n.length;for(Wl.lastIndex=0;;){const r=Wl.exec(n),o=Wl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ld(t,l===void 0?new C_(a,i,e):new P_(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new D_(a),Ld(t,h)),t=h}}}class _a{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);L_(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Id(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const I_=37297;let k_=0;function N_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const kd=new et;function F_(i){ht._getMatrix(kd,ht.workingColorSpace,i);const e=`mat3( ${kd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Ia:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+N_(i.getShaderSource(e),a)}else return r}function U_(i,e){const t=F_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O_(i,e){let t;switch(e){case Uf:t="Linear";break;case Of:t="Reinhard";break;case Bf:t="Cineon";break;case Hf:t="ACESFilmic";break;case Vf:t="AgX";break;case Gf:t="Neutral";break;case zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ea=new C;function B_(){ht.getLuminanceCoefficients(ea);const i=ea.x.toFixed(4),e=ea.y.toFixed(4),t=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function z_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $r(i){return i!==""}function Fd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ud(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(G_,X_)}const W_=new Map;function X_(i,e){let t=ot[e];if(t===void 0){const n=W_.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ch(t)}const j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(j_,q_)}function q_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function K_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function Y_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vr:case yr:e="ENVMAP_TYPE_CUBE";break;case Qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===yr&&(e="ENVMAP_MODE_REFRACTION"),e}function Z_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ff:e="ENVMAP_BLENDING_MULTIPLY";break;case qm:e="ENVMAP_BLENDING_MIX";break;case Km:e="ENVMAP_BLENDING_ADD";break}return e}function J_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Q_(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=K_(t),l=Y_(t),u=$_(t),h=Z_(t),d=J_(t),f=H_(t),g=z_(r),v=s.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($r).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($r).join(`
`),p.length>0&&(p+=`
`)):(m=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),p=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?ot.tonemapping_pars_fragment:"",t.toneMapping!==Yi?O_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,U_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($r).join(`
`)),o=ch(o),o=Fd(o,t),o=Ud(o,t),a=ch(a),a=Fd(a,t),a=Ud(a,t),o=Od(o),a=Od(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=x+m+o,y=x+p+a,w=Id(s,s.VERTEX_SHADER,b),S=Id(s,s.FRAGMENT_SHADER,y);s.attachShader(v,w),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(A){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(v)||"",L=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(S)||"",B=P.trim(),H=L.trim(),V=F.trim();let U=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,S);else{const G=Nd(s,w,"vertex"),Y=Nd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+G+`
`+Y)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||V==="")&&(X=!1);X&&(A.diagnostics={runnable:U,programLog:B,vertexShader:{log:H,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(w),s.deleteShader(S),E=new _a(s,v),_=V_(s,v)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,I_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}let e1=0;class t1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new n1(e),t.set(e,n)),n}}class n1{constructor(e){this.id=e1++,this.code=e,this.usedTimes=0}}function i1(i,e,t,n,s,r,o){const a=new Hh,c=new t1,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,A,P,L){const F=P.fog,B=L.geometry,H=_.isMeshStandardMaterial?P.environment:null,V=(_.isMeshStandardMaterial?t:e).get(_.envMap||H),U=V&&V.mapping===Qa?V.image.height:null,X=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const G=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Y=G!==void 0?G.length:0;let te=0;B.morphAttributes.position!==void 0&&(te=1),B.morphAttributes.normal!==void 0&&(te=2),B.morphAttributes.color!==void 0&&(te=3);let re,he,ne,I;if(X){const at=wi[X];re=at.vertexShader,he=at.fragmentShader}else re=_.vertexShader,he=_.fragmentShader,c.update(_),ne=c.getVertexShaderID(_),I=c.getFragmentShaderID(_);const O=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),me=L.isInstancedMesh===!0,Z=L.isBatchedMesh===!0,$=!!_.map,Te=!!_.matcap,k=!!V,ke=!!_.aoMap,Se=!!_.lightMap,Re=!!_.bumpMap,we=!!_.normalMap,Ye=!!_.displacementMap,ye=!!_.emissiveMap,Ge=!!_.metalnessMap,gt=!!_.roughnessMap,ft=_.anisotropy>0,N=_.clearcoat>0,R=_.dispersion>0,q=_.iridescence>0,oe=_.sheen>0,fe=_.transmission>0,se=ft&&!!_.anisotropyMap,Ue=N&&!!_.clearcoatMap,xe=N&&!!_.clearcoatNormalMap,ze=N&&!!_.clearcoatRoughnessMap,We=q&&!!_.iridescenceMap,_e=q&&!!_.iridescenceThicknessMap,J=oe&&!!_.sheenColorMap,pe=oe&&!!_.sheenRoughnessMap,ve=!!_.specularMap,ge=!!_.specularColorMap,Ne=!!_.specularIntensityMap,z=fe&&!!_.transmissionMap,le=fe&&!!_.thicknessMap,de=!!_.gradientMap,Ce=!!_.alphaMap,ue=_.alphaTest>0,ce=!!_.alphaHash,Le=!!_.extensions;let Ee=Yi;_.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ee=i.toneMapping);const rt={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:he,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:I,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Z,batchingColor:Z&&L._colorsTexture!==null,instancing:me,instancingColor:me&&L.instanceColor!==null,instancingMorph:me&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Dn,alphaToCoverage:!!_.alphaToCoverage,map:$,matcap:Te,envMap:k,envMapMode:k&&V.mapping,envMapCubeUVHeight:U,aoMap:ke,lightMap:Se,bumpMap:Re,normalMap:we,displacementMap:d&&Ye,emissiveMap:ye,normalMapObjectSpace:we&&_.normalMapType===e0,normalMapTangentSpace:we&&_.normalMapType===Uh,metalnessMap:Ge,roughnessMap:gt,anisotropy:ft,anisotropyMap:se,clearcoat:N,clearcoatMap:Ue,clearcoatNormalMap:xe,clearcoatRoughnessMap:ze,dispersion:R,iridescence:q,iridescenceMap:We,iridescenceThicknessMap:_e,sheen:oe,sheenColorMap:J,sheenRoughnessMap:pe,specularMap:ve,specularColorMap:ge,specularIntensityMap:Ne,transmission:fe,transmissionMap:z,thicknessMap:le,gradientMap:de,opaque:_.transparent===!1&&_.blending===hr&&_.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ue,alphaHash:ce,combine:_.combine,mapUv:$&&v(_.map.channel),aoMapUv:ke&&v(_.aoMap.channel),lightMapUv:Se&&v(_.lightMap.channel),bumpMapUv:Re&&v(_.bumpMap.channel),normalMapUv:we&&v(_.normalMap.channel),displacementMapUv:Ye&&v(_.displacementMap.channel),emissiveMapUv:ye&&v(_.emissiveMap.channel),metalnessMapUv:Ge&&v(_.metalnessMap.channel),roughnessMapUv:gt&&v(_.roughnessMap.channel),anisotropyMapUv:se&&v(_.anisotropyMap.channel),clearcoatMapUv:Ue&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:xe&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:J&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:pe&&v(_.sheenRoughnessMap.channel),specularMapUv:ve&&v(_.specularMap.channel),specularColorMapUv:ge&&v(_.specularColorMap.channel),specularIntensityMapUv:Ne&&v(_.specularIntensityMap.channel),transmissionMapUv:z&&v(_.transmissionMap.channel),thicknessMapUv:le&&v(_.thicknessMap.channel),alphaMapUv:Ce&&v(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(we||ft),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&($||Ce),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:$&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===bt,decodeVideoTextureEmissive:ye&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Wn,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Le&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&_.extensions.multiDraw===!0||Z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function p(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)M.push(A),M.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(x(M,_),b(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function x(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function b(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){const M=g[_.type];let A;if(M){const P=wi[M];A=fo.clone(P.uniforms)}else A=_.uniforms;return A}function w(_,M){let A;for(let P=0,L=u.length;P<L;P++){const F=u[P];if(F.cacheKey===M){A=F,++A.usedTimes;break}}return A===void 0&&(A=new Q_(i,M,_,r),u.push(A)),A}function S(_){if(--_.usedTimes===0){const M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),_.destroy()}}function T(_){c.remove(_)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:E}}function s1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function r1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||r1),n.length>1&&n.sort(d||Hd),s.length>1&&s.sort(d||Hd)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function o1(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new zd,i.set(n,[o])):s>=r.length?(o=new zd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function a1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new He};break;case"SpotLight":t={position:new C,direction:new C,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function l1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let c1=0;function h1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function u1(i){const e=new a1,t=l1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);const s=new C,r=new je,o=new je;function a(l){let u=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,b=0,y=0,w=0,S=0,T=0;l.sort(h1);for(let _=0,M=l.length;_<M;_++){const A=l[_],P=A.color,L=A.intensity,F=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=P.r*L,h+=P.g*L,d+=P.b*L;else if(A.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(A.sh.coefficients[H],L);T++}else if(A.isDirectionalLight){const H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const V=A.shadow,U=t.get(A);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=A.shadow.matrix,x++}n.directional[f]=H,f++}else if(A.isSpotLight){const H=e.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(P).multiplyScalar(L),H.distance=F,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,n.spot[v]=H;const V=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,V.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[v]=V.matrix,A.castShadow){const U=t.get(A);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=B,y++}v++}else if(A.isRectAreaLight){const H=e.get(A);H.color.copy(P).multiplyScalar(L),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=H,m++}else if(A.isPointLight){const H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){const V=A.shadow,U=t.get(A);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,U.shadowCameraNear=V.camera.near,U.shadowCameraFar=V.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=H,g++}else if(A.isHemisphereLight){const H=e.get(A);H.skyColor.copy(A.color).multiplyScalar(L),H.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==x||E.numPointShadows!==b||E.numSpotShadows!==y||E.numSpotMaps!==w||E.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,E.directionalLength=f,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=x,E.numPointShadows=b,E.numSpotShadows=y,E.numSpotMaps=w,E.numLightProbes=T,n.version=c1++)}function c(l,u){let h=0,d=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const b=l[p];if(b.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(b.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Vd(i){const e=new u1(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function d1(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Vd(i),e.set(s,[a])):r>=o.length?(a=new Vd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const f1=`void main() {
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
}`;function m1(i,e,t){let n=new Wh;const s=new Me,r=new Me,o=new tt,a=new lg({depthPacking:Qm}),c=new cg,l={},u=t.maxTextureSize,h={[ei]:pn,[pn]:ei,[Wn]:Wn},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:f1,fragmentShader:p1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ht;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Xt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kf;let p=this.type;this.render=function(S,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const _=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ki),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=p!==zi&&this.type===zi,F=p===zi&&this.type!==zi;for(let B=0,H=S.length;B<H;B++){const V=S[B],U=V.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const X=U.getFrameExtents();if(s.multiply(X),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,U.mapSize.y=r.y)),U.map===null||L===!0||F===!0){const Y=this.type!==zi?{minFilter:Jt,magFilter:Jt}:{};U.map!==null&&U.map.dispose(),U.map=new Fn(s.x,s.y,Y),U.map.texture.name=V.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const G=U.getViewportCount();for(let Y=0;Y<G;Y++){const te=U.getViewport(Y);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),P.viewport(o),U.updateMatrices(V,Y),n=U.getFrustum(),y(T,E,U.camera,V,this.type)}U.isPointLightShadow!==!0&&this.type===zi&&x(U,E),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,M,A)};function x(S,T){const E=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Fn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,E,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,E,f,v,null)}function b(S,T,E,_){let M=null;const A=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)M=A;else if(M=E.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const P=M.uuid,L=T.uuid;let F=l[P];F===void 0&&(F={},l[P]=F);let B=F[L];B===void 0&&(B=M.clone(),F[L]=B,T.addEventListener("dispose",w)),M=B}if(M.visible=T.visible,M.wireframe=T.wireframe,_===zi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const P=i.properties.get(M);P.light=E}return M}function y(S,T,E,_,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===zi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);const L=e.update(S),F=S.material;if(Array.isArray(F)){const B=L.groups;for(let H=0,V=B.length;H<V;H++){const U=B[H],X=F[U.materialIndex];if(X&&X.visible){const G=b(S,X,_,M);S.onBeforeShadow(i,S,T,E,L,G,U),i.renderBufferDirect(E,null,L,G,S,U),S.onAfterShadow(i,S,T,E,L,G,U)}}}else if(F.visible){const B=b(S,F,_,M);S.onBeforeShadow(i,S,T,E,L,B,null),i.renderBufferDirect(E,null,L,B,S,null),S.onAfterShadow(i,S,T,E,L,B,null)}}const P=S.children;for(let L=0,F=P.length;L<F;L++)y(P[L],T,E,_,M)}function w(S){S.target.removeEventListener("dispose",w);for(const E in l){const _=l[E],M=S.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}const g1={[_c]:bc,[Mc]:Tc,[Sc]:Ec,[gr]:wc,[bc]:_c,[Tc]:Mc,[Ec]:Sc,[wc]:gr};function v1(i,e){function t(){let z=!1;const le=new tt;let de=null;const Ce=new tt(0,0,0,0);return{setMask:function(ue){de!==ue&&!z&&(i.colorMask(ue,ue,ue,ue),de=ue)},setLocked:function(ue){z=ue},setClear:function(ue,ce,Le,Ee,rt){rt===!0&&(ue*=Ee,ce*=Ee,Le*=Ee),le.set(ue,ce,Le,Ee),Ce.equals(le)===!1&&(i.clearColor(ue,ce,Le,Ee),Ce.copy(le))},reset:function(){z=!1,de=null,Ce.set(-1,0,0,0)}}}function n(){let z=!1,le=!1,de=null,Ce=null,ue=null;return{setReversed:function(ce){if(le!==ce){const Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),le=ce;const Ee=ue;ue=null,this.setClear(Ee)}},getReversed:function(){return le},setTest:function(ce){ce?O(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(ce){de!==ce&&!z&&(i.depthMask(ce),de=ce)},setFunc:function(ce){if(le&&(ce=g1[ce]),Ce!==ce){switch(ce){case _c:i.depthFunc(i.NEVER);break;case bc:i.depthFunc(i.ALWAYS);break;case Mc:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case Sc:i.depthFunc(i.EQUAL);break;case wc:i.depthFunc(i.GEQUAL);break;case Tc:i.depthFunc(i.GREATER);break;case Ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=ce}},setLocked:function(ce){z=ce},setClear:function(ce){ue!==ce&&(le&&(ce=1-ce),i.clearDepth(ce),ue=ce)},reset:function(){z=!1,de=null,Ce=null,ue=null,le=!1}}}function s(){let z=!1,le=null,de=null,Ce=null,ue=null,ce=null,Le=null,Ee=null,rt=null;return{setTest:function(at){z||(at?O(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(at){le!==at&&!z&&(i.stencilMask(at),le=at)},setFunc:function(at,wn,an){(de!==at||Ce!==wn||ue!==an)&&(i.stencilFunc(at,wn,an),de=at,Ce=wn,ue=an)},setOp:function(at,wn,an){(ce!==at||Le!==wn||Ee!==an)&&(i.stencilOp(at,wn,an),ce=at,Le=wn,Ee=an)},setLocked:function(at){z=at},setClear:function(at){rt!==at&&(i.clearStencil(at),rt=at)},reset:function(){z=!1,le=null,de=null,Ce=null,ue=null,ce=null,Le=null,Ee=null,rt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,b=null,y=null,w=null,S=null,T=new He(0,0,0),E=0,_=!1,M=null,A=null,P=null,L=null,F=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,V=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=V>=2);let X=null,G={};const Y=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),re=new tt().fromArray(Y),he=new tt().fromArray(te);function ne(z,le,de,Ce){const ue=new Uint8Array(4),ce=i.createTexture();i.bindTexture(z,ce),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<de;Le++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(le+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return ce}const I={};I[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),O(i.DEPTH_TEST),o.setFunc(gr),Re(!1),we(Tu),O(i.CULL_FACE),ke(Ki);function O(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function ie(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function me(z,le){return h[z]!==le?(i.bindFramebuffer(z,le),h[z]=le,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=le),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Z(z,le){let de=f,Ce=!1;if(z){de=d.get(le),de===void 0&&(de=[],d.set(le,de));const ue=z.textures;if(de.length!==ue.length||de[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Le=ue.length;ce<Le;ce++)de[ce]=i.COLOR_ATTACHMENT0+ce;de.length=ue.length,Ce=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(de)}function $(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const Te={[Rs]:i.FUNC_ADD,[Pm]:i.FUNC_SUBTRACT,[Dm]:i.FUNC_REVERSE_SUBTRACT};Te[Lm]=i.MIN,Te[Im]=i.MAX;const k={[km]:i.ZERO,[Nm]:i.ONE,[Fm]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[Vm]:i.SRC_ALPHA_SATURATE,[Hm]:i.DST_COLOR,[Om]:i.DST_ALPHA,[Um]:i.ONE_MINUS_SRC_COLOR,[xc]:i.ONE_MINUS_SRC_ALPHA,[zm]:i.ONE_MINUS_DST_COLOR,[Bm]:i.ONE_MINUS_DST_ALPHA,[Gm]:i.CONSTANT_COLOR,[Wm]:i.ONE_MINUS_CONSTANT_COLOR,[Xm]:i.CONSTANT_ALPHA,[jm]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(z,le,de,Ce,ue,ce,Le,Ee,rt,at){if(z===Ki){v===!0&&(ie(i.BLEND),v=!1);return}if(v===!1&&(O(i.BLEND),v=!0),z!==Cm){if(z!==m||at!==_){if((p!==Rs||y!==Rs)&&(i.blendEquation(i.FUNC_ADD),p=Rs,y=Rs),at)switch(z){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.ONE,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Da:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Eu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Da:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,b=null,w=null,S=null,T.set(0,0,0),E=0,m=z,_=at}return}ue=ue||le,ce=ce||de,Le=Le||Ce,(le!==p||ue!==y)&&(i.blendEquationSeparate(Te[le],Te[ue]),p=le,y=ue),(de!==x||Ce!==b||ce!==w||Le!==S)&&(i.blendFuncSeparate(k[de],k[Ce],k[ce],k[Le]),x=de,b=Ce,w=ce,S=Le),(Ee.equals(T)===!1||rt!==E)&&(i.blendColor(Ee.r,Ee.g,Ee.b,rt),T.copy(Ee),E=rt),m=z,_=!1}function Se(z,le){z.side===Wn?ie(i.CULL_FACE):O(i.CULL_FACE);let de=z.side===pn;le&&(de=!de),Re(de),z.blending===hr&&z.transparent===!1?ke(Ki):ke(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const Ce=z.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ye(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function we(z){z!==Am?(O(i.CULL_FACE),z!==A&&(z===Tu?i.cullFace(i.BACK):z===Rm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),A=z}function Ye(z){z!==P&&(H&&i.lineWidth(z),P=z)}function ye(z,le,de){z?(O(i.POLYGON_OFFSET_FILL),(L!==le||F!==de)&&(i.polygonOffset(le,de),L=le,F=de)):ie(i.POLYGON_OFFSET_FILL)}function Ge(z){z?O(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function gt(z){z===void 0&&(z=i.TEXTURE0+B-1),X!==z&&(i.activeTexture(z),X=z)}function ft(z,le,de){de===void 0&&(X===null?de=i.TEXTURE0+B-1:de=X);let Ce=G[de];Ce===void 0&&(Ce={type:void 0,texture:void 0},G[de]=Ce),(Ce.type!==z||Ce.texture!==le)&&(X!==de&&(i.activeTexture(de),X=de),i.bindTexture(z,le||I[z]),Ce.type=z,Ce.texture=le)}function N(){const z=G[X];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function We(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(z){re.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),re.copy(z))}function pe(z){he.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),he.copy(z))}function ve(z,le){let de=l.get(le);de===void 0&&(de=new WeakMap,l.set(le,de));let Ce=de.get(z);Ce===void 0&&(Ce=i.getUniformBlockIndex(le,z.name),de.set(z,Ce))}function ge(z,le){const Ce=l.get(le).get(z);c.get(le)!==Ce&&(i.uniformBlockBinding(le,Ce,z.__bindingPointIndex),c.set(le,Ce))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},X=null,G={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,b=null,y=null,w=null,S=null,T=new He(0,0,0),E=0,_=!1,M=null,A=null,P=null,L=null,F=null,re.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:O,disable:ie,bindFramebuffer:me,drawBuffers:Z,useProgram:$,setBlending:ke,setMaterial:Se,setFlipSided:Re,setCullFace:we,setLineWidth:Ye,setPolygonOffset:ye,setScissorTest:Ge,activeTexture:gt,bindTexture:ft,unbindTexture:N,compressedTexImage2D:R,compressedTexImage3D:q,texImage2D:We,texImage3D:_e,updateUBOMapping:ve,uniformBlockBinding:ge,texStorage2D:xe,texStorage3D:ze,texSubImage2D:oe,texSubImage3D:fe,compressedTexSubImage2D:se,compressedTexSubImage3D:Ue,scissor:J,viewport:pe,reset:Ne}}function y1(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,R){return f?new OffscreenCanvas(N,R):ho("canvas")}function v(N,R,q){let oe=1;const fe=ft(N);if((fe.width>q||fe.height>q)&&(oe=q/Math.max(fe.width,fe.height)),oe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const se=Math.floor(oe*fe.width),Ue=Math.floor(oe*fe.height);h===void 0&&(h=g(se,Ue));const xe=R?g(se,Ue):h;return xe.width=se,xe.height=Ue,xe.getContext("2d").drawImage(N,0,0,se,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+se+"x"+Ue+")."),xe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(N,R,q,oe,fe=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let se=R;if(R===i.RED&&(q===i.FLOAT&&(se=i.R32F),q===i.HALF_FLOAT&&(se=i.R16F),q===i.UNSIGNED_BYTE&&(se=i.R8)),R===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.R8UI),q===i.UNSIGNED_SHORT&&(se=i.R16UI),q===i.UNSIGNED_INT&&(se=i.R32UI),q===i.BYTE&&(se=i.R8I),q===i.SHORT&&(se=i.R16I),q===i.INT&&(se=i.R32I)),R===i.RG&&(q===i.FLOAT&&(se=i.RG32F),q===i.HALF_FLOAT&&(se=i.RG16F),q===i.UNSIGNED_BYTE&&(se=i.RG8)),R===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RG8UI),q===i.UNSIGNED_SHORT&&(se=i.RG16UI),q===i.UNSIGNED_INT&&(se=i.RG32UI),q===i.BYTE&&(se=i.RG8I),q===i.SHORT&&(se=i.RG16I),q===i.INT&&(se=i.RG32I)),R===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RGB8UI),q===i.UNSIGNED_SHORT&&(se=i.RGB16UI),q===i.UNSIGNED_INT&&(se=i.RGB32UI),q===i.BYTE&&(se=i.RGB8I),q===i.SHORT&&(se=i.RGB16I),q===i.INT&&(se=i.RGB32I)),R===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),q===i.UNSIGNED_INT&&(se=i.RGBA32UI),q===i.BYTE&&(se=i.RGBA8I),q===i.SHORT&&(se=i.RGBA16I),q===i.INT&&(se=i.RGBA32I)),R===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),R===i.RGBA){const Ue=fe?Ia:ht.getTransfer(oe);q===i.FLOAT&&(se=i.RGBA32F),q===i.HALF_FLOAT&&(se=i.RGBA16F),q===i.UNSIGNED_BYTE&&(se=Ue===bt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(N,R){let q;return N?R===null||R===ms||R===oo?q=i.DEPTH24_STENCIL8:R===Zn?q=i.DEPTH32F_STENCIL8:R===ro&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ms||R===oo?q=i.DEPTH_COMPONENT24:R===Zn?q=i.DEPTH_COMPONENT32F:R===ro&&(q=i.DEPTH_COMPONENT16),q}function w(N,R){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Jt&&N.minFilter!==dn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function S(N){const R=N.target;R.removeEventListener("dispose",S),E(R),R.isVideoTexture&&u.delete(R)}function T(N){const R=N.target;R.removeEventListener("dispose",T),M(R)}function E(N){const R=n.get(N);if(R.__webglInit===void 0)return;const q=N.source,oe=d.get(q);if(oe){const fe=oe[R.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&_(N),Object.keys(oe).length===0&&d.delete(q)}n.remove(N)}function _(N){const R=n.get(N);i.deleteTexture(R.__webglTexture);const q=N.source,oe=d.get(q);delete oe[R.__cacheKey],o.memory.textures--}function M(N){const R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(R.__webglFramebuffer[oe]))for(let fe=0;fe<R.__webglFramebuffer[oe].length;fe++)i.deleteFramebuffer(R.__webglFramebuffer[oe][fe]);else i.deleteFramebuffer(R.__webglFramebuffer[oe]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[oe])}else{if(Array.isArray(R.__webglFramebuffer))for(let oe=0;oe<R.__webglFramebuffer.length;oe++)i.deleteFramebuffer(R.__webglFramebuffer[oe]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let oe=0;oe<R.__webglColorRenderbuffer.length;oe++)R.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[oe]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const q=N.textures;for(let oe=0,fe=q.length;oe<fe;oe++){const se=n.get(q[oe]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(q[oe])}n.remove(N)}let A=0;function P(){A=0}function L(){const N=A;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),A+=1,N}function F(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function B(N,R){const q=n.get(N);if(N.isVideoTexture&&Ge(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){const oe=N.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(q,N,R);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+R)}function H(N,R){const q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){I(q,N,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+R)}function V(N,R){const q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){I(q,N,R);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+R)}function U(N,R){const q=n.get(N);if(N.version>0&&q.__version!==N.version){O(q,N,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+R)}const X={[Pi]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},G={[Jt]:i.NEAREST,[Xf]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[pa]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},Y={[t0]:i.NEVER,[a0]:i.ALWAYS,[n0]:i.LESS,[ep]:i.LEQUAL,[i0]:i.EQUAL,[o0]:i.GEQUAL,[s0]:i.GREATER,[r0]:i.NOTEQUAL};function te(N,R){if(R.type===Zn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===dn||R.magFilter===pa||R.magFilter===Yr||R.magFilter===fi||R.minFilter===dn||R.minFilter===pa||R.minFilter===Yr||R.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,X[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,X[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,X[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,G[R.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,G[R.minFilter]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Y[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Jt||R.minFilter!==Yr&&R.minFilter!==fi||R.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function re(N,R){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",S));const oe=R.source;let fe=d.get(oe);fe===void 0&&(fe={},d.set(oe,fe));const se=F(R);if(se!==N.__cacheKey){fe[se]===void 0&&(fe[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),fe[se].usedTimes++;const Ue=fe[N.__cacheKey];Ue!==void 0&&(fe[N.__cacheKey].usedTimes--,Ue.usedTimes===0&&_(R)),N.__cacheKey=se,N.__webglTexture=fe[se].texture}return q}function he(N,R,q){return Math.floor(Math.floor(N/q)/R)}function ne(N,R,q,oe){const se=N.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,q,oe,R.data);else{se.sort((_e,J)=>_e.start-J.start);let Ue=0;for(let _e=1;_e<se.length;_e++){const J=se[Ue],pe=se[_e],ve=J.start+J.count,ge=he(pe.start,R.width,4),Ne=he(J.start,R.width,4);pe.start<=ve+1&&ge===Ne&&he(pe.start+pe.count-1,R.width,4)===ge?J.count=Math.max(J.count,pe.start+pe.count-J.start):(++Ue,se[Ue]=pe)}se.length=Ue+1;const xe=i.getParameter(i.UNPACK_ROW_LENGTH),ze=i.getParameter(i.UNPACK_SKIP_PIXELS),We=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let _e=0,J=se.length;_e<J;_e++){const pe=se[_e],ve=Math.floor(pe.start/4),ge=Math.ceil(pe.count/4),Ne=ve%R.width,z=Math.floor(ve/R.width),le=ge,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Ne,z,le,de,q,oe,R.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,We)}}function I(N,R,q){let oe=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(oe=i.TEXTURE_3D);const fe=re(N,R),se=R.source;t.bindTexture(oe,N.__webglTexture,i.TEXTURE0+q);const Ue=n.get(se);if(se.version!==Ue.__version||fe===!0){t.activeTexture(i.TEXTURE0+q);const xe=ht.getPrimaries(ht.workingColorSpace),ze=R.colorSpace===Ti?null:ht.getPrimaries(R.colorSpace),We=R.colorSpace===Ti||xe===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let _e=v(R.image,!1,s.maxTextureSize);_e=gt(R,_e);const J=r.convert(R.format,R.colorSpace),pe=r.convert(R.type);let ve=b(R.internalFormat,J,pe,R.colorSpace,R.isVideoTexture);te(oe,R);let ge;const Ne=R.mipmaps,z=R.isVideoTexture!==!0,le=Ue.__version===void 0||fe===!0,de=se.dataReady,Ce=w(R,_e);if(R.isDepthTexture)ve=y(R.format===ao,R.type),le&&(z?t.texStorage2D(i.TEXTURE_2D,1,ve,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,ve,_e.width,_e.height,0,J,pe,null));else if(R.isDataTexture)if(Ne.length>0){z&&le&&t.texStorage2D(i.TEXTURE_2D,Ce,ve,Ne[0].width,Ne[0].height);for(let ue=0,ce=Ne.length;ue<ce;ue++)ge=Ne[ue],z?de&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ge.width,ge.height,J,pe,ge.data):t.texImage2D(i.TEXTURE_2D,ue,ve,ge.width,ge.height,0,J,pe,ge.data);R.generateMipmaps=!1}else z?(le&&t.texStorage2D(i.TEXTURE_2D,Ce,ve,_e.width,_e.height),de&&ne(R,_e,J,pe)):t.texImage2D(i.TEXTURE_2D,0,ve,_e.width,_e.height,0,J,pe,_e.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){z&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,ve,Ne[0].width,Ne[0].height,_e.depth);for(let ue=0,ce=Ne.length;ue<ce;ue++)if(ge=Ne[ue],R.format!==fn)if(J!==null)if(z){if(de)if(R.layerUpdates.size>0){const Le=xd(ge.width,ge.height,R.format,R.type);for(const Ee of R.layerUpdates){const rt=ge.data.subarray(Ee*Le/ge.data.BYTES_PER_ELEMENT,(Ee+1)*Le/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ee,ge.width,ge.height,1,J,rt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ge.width,ge.height,_e.depth,J,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ve,ge.width,ge.height,_e.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ge.width,ge.height,_e.depth,J,pe,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ve,ge.width,ge.height,_e.depth,0,J,pe,ge.data)}else{z&&le&&t.texStorage2D(i.TEXTURE_2D,Ce,ve,Ne[0].width,Ne[0].height);for(let ue=0,ce=Ne.length;ue<ce;ue++)ge=Ne[ue],R.format!==fn?J!==null?z?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ge.width,ge.height,J,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ve,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?de&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ge.width,ge.height,J,pe,ge.data):t.texImage2D(i.TEXTURE_2D,ue,ve,ge.width,ge.height,0,J,pe,ge.data)}else if(R.isDataArrayTexture)if(z){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,ve,_e.width,_e.height,_e.depth),de)if(R.layerUpdates.size>0){const ue=xd(_e.width,_e.height,R.format,R.type);for(const ce of R.layerUpdates){const Le=_e.data.subarray(ce*ue/_e.data.BYTES_PER_ELEMENT,(ce+1)*ue/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,_e.width,_e.height,1,J,pe,Le)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,J,pe,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,_e.width,_e.height,_e.depth,0,J,pe,_e.data);else if(R.isData3DTexture)z?(le&&t.texStorage3D(i.TEXTURE_3D,Ce,ve,_e.width,_e.height,_e.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,J,pe,_e.data)):t.texImage3D(i.TEXTURE_3D,0,ve,_e.width,_e.height,_e.depth,0,J,pe,_e.data);else if(R.isFramebufferTexture){if(le)if(z)t.texStorage2D(i.TEXTURE_2D,Ce,ve,_e.width,_e.height);else{let ue=_e.width,ce=_e.height;for(let Le=0;Le<Ce;Le++)t.texImage2D(i.TEXTURE_2D,Le,ve,ue,ce,0,J,pe,null),ue>>=1,ce>>=1}}else if(Ne.length>0){if(z&&le){const ue=ft(Ne[0]);t.texStorage2D(i.TEXTURE_2D,Ce,ve,ue.width,ue.height)}for(let ue=0,ce=Ne.length;ue<ce;ue++)ge=Ne[ue],z?de&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,J,pe,ge):t.texImage2D(i.TEXTURE_2D,ue,ve,J,pe,ge);R.generateMipmaps=!1}else if(z){if(le){const ue=ft(_e);t.texStorage2D(i.TEXTURE_2D,Ce,ve,ue.width,ue.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,J,pe,_e)}else t.texImage2D(i.TEXTURE_2D,0,ve,J,pe,_e);m(R)&&p(oe),Ue.__version=se.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function O(N,R,q){if(R.image.length!==6)return;const oe=re(N,R),fe=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+q);const se=n.get(fe);if(fe.version!==se.__version||oe===!0){t.activeTexture(i.TEXTURE0+q);const Ue=ht.getPrimaries(ht.workingColorSpace),xe=R.colorSpace===Ti?null:ht.getPrimaries(R.colorSpace),ze=R.colorSpace===Ti||Ue===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);const We=R.isCompressedTexture||R.image[0].isCompressedTexture,_e=R.image[0]&&R.image[0].isDataTexture,J=[];for(let ce=0;ce<6;ce++)!We&&!_e?J[ce]=v(R.image[ce],!0,s.maxCubemapSize):J[ce]=_e?R.image[ce].image:R.image[ce],J[ce]=gt(R,J[ce]);const pe=J[0],ve=r.convert(R.format,R.colorSpace),ge=r.convert(R.type),Ne=b(R.internalFormat,ve,ge,R.colorSpace),z=R.isVideoTexture!==!0,le=se.__version===void 0||oe===!0,de=fe.dataReady;let Ce=w(R,pe);te(i.TEXTURE_CUBE_MAP,R);let ue;if(We){z&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Ne,pe.width,pe.height);for(let ce=0;ce<6;ce++){ue=J[ce].mipmaps;for(let Le=0;Le<ue.length;Le++){const Ee=ue[Le];R.format!==fn?ve!==null?z?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,0,0,Ee.width,Ee.height,ve,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,Ne,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,0,0,Ee.width,Ee.height,ve,ge,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,Ne,Ee.width,Ee.height,0,ve,ge,Ee.data)}}}else{if(ue=R.mipmaps,z&&le){ue.length>0&&Ce++;const ce=ft(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Ne,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(_e){z?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,J[ce].width,J[ce].height,ve,ge,J[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ne,J[ce].width,J[ce].height,0,ve,ge,J[ce].data);for(let Le=0;Le<ue.length;Le++){const rt=ue[Le].image[ce].image;z?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,0,0,rt.width,rt.height,ve,ge,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,Ne,rt.width,rt.height,0,ve,ge,rt.data)}}else{z?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ve,ge,J[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ne,ve,ge,J[ce]);for(let Le=0;Le<ue.length;Le++){const Ee=ue[Le];z?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,0,0,ve,ge,Ee.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,Ne,ve,ge,Ee.image[ce])}}}m(R)&&p(i.TEXTURE_CUBE_MAP),se.__version=fe.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function ie(N,R,q,oe,fe,se){const Ue=r.convert(q.format,q.colorSpace),xe=r.convert(q.type),ze=b(q.internalFormat,Ue,xe,q.colorSpace),We=n.get(R),_e=n.get(q);if(_e.__renderTarget=R,!We.__hasExternalTextures){const J=Math.max(1,R.width>>se),pe=Math.max(1,R.height>>se);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,se,ze,J,pe,R.depth,0,Ue,xe,null):t.texImage2D(fe,se,ze,J,pe,0,Ue,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ye(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,fe,_e.__webglTexture,0,Ye(R)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,fe,_e.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(N,R,q){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){const oe=R.depthTexture,fe=oe&&oe.isDepthTexture?oe.type:null,se=y(R.stencilBuffer,fe),Ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=Ye(R);ye(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,se,R.width,R.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,se,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,se,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,N)}else{const oe=R.textures;for(let fe=0;fe<oe.length;fe++){const se=oe[fe],Ue=r.convert(se.format,se.colorSpace),xe=r.convert(se.type),ze=b(se.internalFormat,Ue,xe,se.colorSpace),We=Ye(R);q&&ye(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,ze,R.width,R.height):ye(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,ze,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ze,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=n.get(R.depthTexture);oe.__renderTarget=R,(!oe.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),B(R.depthTexture,0);const fe=oe.__webglTexture,se=Ye(R);if(R.depthTexture.format===xr)ye(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(R.depthTexture.format===ao)ye(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function $(N){const R=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const oe=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),oe){const fe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,oe.removeEventListener("dispose",fe)};oe.addEventListener("dispose",fe),R.__depthDisposeCallback=fe}R.__boundDepthTexture=oe}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const oe=N.texture.mipmaps;oe&&oe.length>0?Z(R.__webglFramebuffer[0],N):Z(R.__webglFramebuffer,N)}else if(q){R.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[oe]),R.__webglDepthbuffer[oe]===void 0)R.__webglDepthbuffer[oe]=i.createRenderbuffer(),me(R.__webglDepthbuffer[oe],N,!1);else{const fe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=R.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,se)}}else{const oe=N.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),me(R.__webglDepthbuffer,N,!1);else{const fe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(N,R,q){const oe=n.get(N);R!==void 0&&ie(oe.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&$(N)}function k(N){const R=N.texture,q=n.get(N),oe=n.get(R);N.addEventListener("dispose",T);const fe=N.textures,se=N.isWebGLCubeRenderTarget===!0,Ue=fe.length>1;if(Ue||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=R.version,o.memory.textures++),se){q.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer[xe]=[];for(let ze=0;ze<R.mipmaps.length;ze++)q.__webglFramebuffer[xe][ze]=i.createFramebuffer()}else q.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer=[];for(let xe=0;xe<R.mipmaps.length;xe++)q.__webglFramebuffer[xe]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let xe=0,ze=fe.length;xe<ze;xe++){const We=n.get(fe[xe]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ye(N)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let xe=0;xe<fe.length;xe++){const ze=fe[xe];q.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[xe]);const We=r.convert(ze.format,ze.colorSpace),_e=r.convert(ze.type),J=b(ze.internalFormat,We,_e,ze.colorSpace,N.isXRRenderTarget===!0),pe=Ye(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,J,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,q.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),me(q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),te(i.TEXTURE_CUBE_MAP,R);for(let xe=0;xe<6;xe++)if(R.mipmaps&&R.mipmaps.length>0)for(let ze=0;ze<R.mipmaps.length;ze++)ie(q.__webglFramebuffer[xe][ze],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ze);else ie(q.__webglFramebuffer[xe],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(R)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let xe=0,ze=fe.length;xe<ze;xe++){const We=fe[xe],_e=n.get(We);let J=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(J=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,_e.__webglTexture),te(J,We),ie(q.__webglFramebuffer,N,We,i.COLOR_ATTACHMENT0+xe,J,0),m(We)&&p(J)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(xe=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,oe.__webglTexture),te(xe,R),R.mipmaps&&R.mipmaps.length>0)for(let ze=0;ze<R.mipmaps.length;ze++)ie(q.__webglFramebuffer[ze],N,R,i.COLOR_ATTACHMENT0,xe,ze);else ie(q.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,xe,0);m(R)&&p(xe),t.unbindTexture()}N.depthBuffer&&$(N)}function ke(N){const R=N.textures;for(let q=0,oe=R.length;q<oe;q++){const fe=R[q];if(m(fe)){const se=x(N),Ue=n.get(fe).__webglTexture;t.bindTexture(se,Ue),p(se),t.unbindTexture()}}}const Se=[],Re=[];function we(N){if(N.samples>0){if(ye(N)===!1){const R=N.textures,q=N.width,oe=N.height;let fe=i.COLOR_BUFFER_BIT;const se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(N),xe=R.length>1;if(xe)for(let We=0;We<R.length;We++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const ze=N.texture.mipmaps;ze&&ze.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let We=0;We<R.length;We++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[We]);const _e=n.get(R[We]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,q,oe,0,0,q,oe,fe,i.NEAREST),c===!0&&(Se.length=0,Re.length=0,Se.push(i.COLOR_ATTACHMENT0+We),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Se.push(se),Re.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let We=0;We<R.length;We++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[We]);const _e=n.get(R[We]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Ye(N){return Math.min(s.maxSamples,N.samples)}function ye(N){const R=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ge(N){const R=o.render.frame;u.get(N)!==R&&(u.set(N,R),N.update())}function gt(N,R){const q=N.colorSpace,oe=N.format,fe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==Dn&&q!==Ti&&(ht.getTransfer(q)===bt?(oe!==fn||fe!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),R}function ft(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=V,this.setTextureCube=U,this.rebindTextures=Te,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ye}function x1(i,e){function t(n,s=Ti){let r;const o=ht.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===Lh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ih)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jf)return i.BYTE;if(n===qf)return i.SHORT;if(n===ro)return i.UNSIGNED_SHORT;if(n===Dh)return i.INT;if(n===ms)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===$f)return i.ALPHA;if(n===Zf)return i.RGB;if(n===fn)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===ao)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===kh)return i.RED_INTEGER;if(n===Jf)return i.RG;if(n===Nh)return i.RG_INTEGER;if(n===Fh)return i.RGBA_INTEGER;if(n===ma||n===ga||n===va||n===ya)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Dc||n===Lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ic||n===kc||n===Nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ic||n===kc)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fc||n===Uc||n===Oc||n===Bc||n===Hc||n===zc||n===Vc||n===Gc||n===Wc||n===Xc||n===jc||n===qc||n===Kc||n===Yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$c||n===Zc||n===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$c)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===eh||n===th||n===nh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const _1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`;class M1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new up(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new rn({vertexShader:_1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new tl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S1 extends Fs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new M1,p={},x=t.getContextAttributes();let b=null,y=null;const w=[],S=[],T=new Me;let E=null;const _=new _n;_.viewport=new tt;const M=new _n;M.viewport=new tt;const A=[_,M],P=new Pg;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let O=w[I];return O===void 0&&(O=new Pl,w[I]=O),O.getTargetRaySpace()},this.getControllerGrip=function(I){let O=w[I];return O===void 0&&(O=new Pl,w[I]=O),O.getGripSpace()},this.getHand=function(I){let O=w[I];return O===void 0&&(O=new Pl,w[I]=O),O.getHandSpace()};function B(I){const O=S.indexOf(I.inputSource);if(O===-1)return;const ie=w[O];ie!==void 0&&(ie.update(I.inputSource,I.frame,l||o),ie.dispatchEvent({type:I.type,data:I.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",V);for(let I=0;I<w.length;I++){const O=S[I];O!==null&&(S[I]=null,w[I].disconnect(O))}L=null,F=null,m.reset();for(const I in p)delete p[I];e.setRenderTarget(b),f=null,d=null,h=null,s=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",V),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,me=null,Z=null;x.depth&&(Z=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?ao:xr,me=x.stencil?oo:ms);const $={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer($),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Fn(d.textureWidth,d.textureHeight,{format:fn,type:ti,depthTexture:new jh(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Fn(f.framebufferWidth,f.framebufferHeight,{format:fn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(I){for(let O=0;O<I.removed.length;O++){const ie=I.removed[O],me=S.indexOf(ie);me>=0&&(S[me]=null,w[me].disconnect(ie))}for(let O=0;O<I.added.length;O++){const ie=I.added[O];let me=S.indexOf(ie);if(me===-1){for(let $=0;$<w.length;$++)if($>=S.length){S.push(ie),me=$;break}else if(S[$]===null){S[$]=ie,me=$;break}if(me===-1)break}const Z=w[me];Z&&Z.connect(ie)}}const U=new C,X=new C;function G(I,O,ie){U.setFromMatrixPosition(O.matrixWorld),X.setFromMatrixPosition(ie.matrixWorld);const me=U.distanceTo(X),Z=O.projectionMatrix.elements,$=ie.projectionMatrix.elements,Te=Z[14]/(Z[10]-1),k=Z[14]/(Z[10]+1),ke=(Z[9]+1)/Z[5],Se=(Z[9]-1)/Z[5],Re=(Z[8]-1)/Z[0],we=($[8]+1)/$[0],Ye=Te*Re,ye=Te*we,Ge=me/(-Re+we),gt=Ge*-Re;if(O.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(gt),I.translateZ(Ge),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),Z[10]===-1)I.projectionMatrix.copy(O.projectionMatrix),I.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const ft=Te+Ge,N=k+Ge,R=Ye-gt,q=ye+(me-gt),oe=ke*k/N*ft,fe=Se*k/N*ft;I.projectionMatrix.makePerspective(R,q,oe,fe,ft,N),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function Y(I,O){O===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(O.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let O=I.near,ie=I.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),P.near=M.near=_.near=O,P.far=M.far=_.far=ie,(L!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,F=P.far),P.layers.mask=I.layers.mask|6,_.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;const me=I.parent,Z=P.cameras;Y(P,me);for(let $=0;$<Z.length;$++)Y(Z[$],me);Z.length===2?G(P,_,M):P.projectionMatrix.copy(_.projectionMatrix),te(I,P,me)};function te(I,O,ie){ie===null?I.matrix.copy(O.matrixWorld):(I.matrix.copy(ie.matrixWorld),I.matrix.invert(),I.matrix.multiply(O.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(O.projectionMatrix),I.projectionMatrixInverse.copy(O.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=_r*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(I){c=I,d!==null&&(d.fixedFoveation=I),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=I)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(I){return p[I]};let re=null;function he(I,O){if(u=O.getViewerPose(l||o),g=O,u!==null){const ie=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let me=!1;ie.length!==P.cameras.length&&(P.cameras.length=0,me=!0);for(let k=0;k<ie.length;k++){const ke=ie[k];let Se=null;if(f!==null)Se=f.getViewport(ke);else{const we=h.getViewSubImage(d,ke);Se=we.viewport,k===0&&(e.setRenderTargetTextures(y,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(y))}let Re=A[k];Re===void 0&&(Re=new _n,Re.layers.enable(k),Re.viewport=new tt,A[k]=Re),Re.matrix.fromArray(ke.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(ke.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Se.x,Se.y,Se.width,Se.height),k===0&&(P.matrix.copy(Re.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),me===!0&&P.cameras.push(Re)}const Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const k=h.getDepthInformation(ie[0]);k&&k.isValid&&k.texture&&m.init(k,s.renderState)}if(Z&&Z.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let k=0;k<ie.length;k++){const ke=ie[k].camera;if(ke){let Se=p[ke];Se||(Se=new up,p[ke]=Se);const Re=h.getCameraImage(ke);Se.sourceTexture=Re}}}}for(let ie=0;ie<w.length;ie++){const me=S[ie],Z=w[ie];me!==null&&Z!==void 0&&Z.update(me,O,l||o)}re&&re(I,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}const ne=new vp;ne.setAnimationLoop(he),this.setAnimationLoop=function(I){re=I},this.dispose=function(){}}}const ws=new ni,w1=new je;function T1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,rp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),b=x.envMap,y=x.envMapRotation;b&&(m.envMap.value=b,ws.copy(y),ws.x*=-1,ws.y*=-1,ws.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(ws)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E1(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,b){const y=b.program;n.uniformBlockBinding(x,y)}function l(x,b){let y=s[x.id];y===void 0&&(g(x),y=u(x),s[x.id]=y,x.addEventListener("dispose",m));const w=b.program;n.updateUBOMapping(x,w);const S=e.render.frame;r[x.id]!==S&&(d(x),r[x.id]=S)}function u(x){const b=h();x.__bindingPointIndex=b;const y=i.createBuffer(),w=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const b=s[x.id],y=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,T=y.length;S<T;S++){const E=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,M=E.length;_<M;_++){const A=E[_];if(f(A,S,_,w)===!0){const P=A.__offset,L=Array.isArray(A.value)?A.value:[A.value];let F=0;for(let B=0;B<L.length;B++){const H=L[B],V=v(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,P+F,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,F),F+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,b,y,w){const S=x.value,T=b+"_"+y;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{const E=w[T];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return w[T]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function g(x){const b=x.uniforms;let y=0;const w=16;for(let T=0,E=b.length;T<E;T++){const _=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,A=_.length;M<A;M++){const P=_[M],L=Array.isArray(P.value)?P.value:[P.value];for(let F=0,B=L.length;F<B;F++){const H=L[F],V=v(H),U=y%w,X=U%V.boundary,G=U+X;y+=X,G!==0&&w-G<V.storage&&(y+=w-G),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=V.storage}}}const S=y%w;return S>0&&(y+=w-S),x.__size=y,x.__cache={},this}function v(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){const b=x.target;b.removeEventListener("dispose",m);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class A1{constructor(e={}){const{canvas:t=w0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let w=!1;this._outputColorSpace=Ut;let S=0,T=0,E=null,_=-1,M=null;const A=new tt,P=new tt;let L=null;const F=new He(0);let B=0,H=t.width,V=t.height,U=1,X=null,G=null;const Y=new tt(0,0,H,V),te=new tt(0,0,H,V);let re=!1;const he=new Wh;let ne=!1,I=!1;const O=new je,ie=new C,me=new tt,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function Te(){return E===null?U:1}let k=n;function ke(D,j){return t.getContext(D,j)}try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ph}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ue,!1),k===null){const j="webgl2";if(k=ke(j,D),k===null)throw ke(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Se,Re,we,Ye,ye,Ge,gt,ft,N,R,q,oe,fe,se,Ue,xe,ze,We,_e,J,pe,ve,ge,Ne;function z(){Se=new Ux(k),Se.init(),ve=new x1(k,Se),Re=new Px(k,Se,e,ve),we=new v1(k,Se),Re.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),Ye=new Hx(k),ye=new s1,Ge=new y1(k,Se,we,ye,Re,ve,Ye),gt=new Lx(y),ft=new Fx(y),N=new jg(k),ge=new Rx(k,N),R=new Ox(k,N,Ye,ge),q=new Vx(k,R,N,Ye),_e=new zx(k,Re,Ge),xe=new Dx(ye),oe=new i1(y,gt,ft,Se,Re,ge,xe),fe=new T1(y,ye),se=new o1,Ue=new d1(Se),We=new Ax(y,gt,ft,we,q,f,c),ze=new m1(y,q,Re),Ne=new E1(k,Ye,Re,we),J=new Cx(k,Se,Ye),pe=new Bx(k,Se,Ye),Ye.programs=oe.programs,y.capabilities=Re,y.extensions=Se,y.properties=ye,y.renderLists=se,y.shadowMap=ze,y.state=we,y.info=Ye}z();const le=new S1(y,k);this.xr=le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const D=Se.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Se.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(D){D!==void 0&&(U=D,this.setSize(H,V,!1))},this.getSize=function(D){return D.set(H,V)},this.setSize=function(D,j,Q=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=D,V=j,t.width=Math.floor(D*U),t.height=Math.floor(j*U),Q===!0&&(t.style.width=D+"px",t.style.height=j+"px"),this.setViewport(0,0,D,j)},this.getDrawingBufferSize=function(D){return D.set(H*U,V*U).floor()},this.setDrawingBufferSize=function(D,j,Q){H=D,V=j,U=Q,t.width=Math.floor(D*Q),t.height=Math.floor(j*Q),this.setViewport(0,0,D,j)},this.getCurrentViewport=function(D){return D.copy(A)},this.getViewport=function(D){return D.copy(Y)},this.setViewport=function(D,j,Q,ee){D.isVector4?Y.set(D.x,D.y,D.z,D.w):Y.set(D,j,Q,ee),we.viewport(A.copy(Y).multiplyScalar(U).round())},this.getScissor=function(D){return D.copy(te)},this.setScissor=function(D,j,Q,ee){D.isVector4?te.set(D.x,D.y,D.z,D.w):te.set(D,j,Q,ee),we.scissor(P.copy(te).multiplyScalar(U).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(D){we.setScissorTest(re=D)},this.setOpaqueSort=function(D){X=D},this.setTransparentSort=function(D){G=D},this.getClearColor=function(D){return D.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(D=!0,j=!0,Q=!0){let ee=0;if(D){let K=!1;if(E!==null){const be=E.texture.format;K=be===Fh||be===Nh||be===kh}if(K){const be=E.texture.type,Ie=be===ti||be===ms||be===ro||be===oo||be===Lh||be===Ih,Xe=We.getClearColor(),Fe=We.getClearAlpha(),Je=Xe.r,Qe=Xe.g,Ke=Xe.b;Ie?(g[0]=Je,g[1]=Qe,g[2]=Ke,g[3]=Fe,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=Je,v[1]=Qe,v[2]=Ke,v[3]=Fe,k.clearBufferiv(k.COLOR,0,v))}else ee|=k.COLOR_BUFFER_BIT}j&&(ee|=k.DEPTH_BUFFER_BIT),Q&&(ee|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),We.dispose(),se.dispose(),Ue.dispose(),ye.dispose(),gt.dispose(),ft.dispose(),q.dispose(),ge.dispose(),Ne.dispose(),oe.dispose(),le.dispose(),le.removeEventListener("sessionstart",an),le.removeEventListener("sessionend",Bs),vs.stop()};function de(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const D=Ye.autoReset,j=ze.enabled,Q=ze.autoUpdate,ee=ze.needsUpdate,K=ze.type;z(),Ye.autoReset=D,ze.enabled=j,ze.autoUpdate=Q,ze.needsUpdate=ee,ze.type=K}function ue(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ce(D){const j=D.target;j.removeEventListener("dispose",ce),Le(j)}function Le(D){Ee(D),ye.remove(D)}function Ee(D){const j=ye.get(D).programs;j!==void 0&&(j.forEach(function(Q){oe.releaseProgram(Q)}),D.isShaderMaterial&&oe.releaseShaderCache(D))}this.renderBufferDirect=function(D,j,Q,ee,K,be){j===null&&(j=Z);const Ie=K.isMesh&&K.matrixWorld.determinant()<0,Xe=ym(D,j,Q,ee,K);we.setMaterial(ee,Ie);let Fe=Q.index,Je=1;if(ee.wireframe===!0){if(Fe=R.getWireframeAttribute(Q),Fe===void 0)return;Je=2}const Qe=Q.drawRange,Ke=Q.attributes.position;let ct=Qe.start*Je,Tt=(Qe.start+Qe.count)*Je;be!==null&&(ct=Math.max(ct,be.start*Je),Tt=Math.min(Tt,(be.start+be.count)*Je)),Fe!==null?(ct=Math.max(ct,0),Tt=Math.min(Tt,Fe.count)):Ke!=null&&(ct=Math.max(ct,0),Tt=Math.min(Tt,Ke.count));const Ot=Tt-ct;if(Ot<0||Ot===1/0)return;ge.setup(K,ee,Xe,Q,Fe);let Dt,Rt=J;if(Fe!==null&&(Dt=N.get(Fe),Rt=pe,Rt.setIndex(Dt)),K.isMesh)ee.wireframe===!0?(we.setLineWidth(ee.wireframeLinewidth*Te()),Rt.setMode(k.LINES)):Rt.setMode(k.TRIANGLES);else if(K.isLine){let $e=ee.linewidth;$e===void 0&&($e=1),we.setLineWidth($e*Te()),K.isLineSegments?Rt.setMode(k.LINES):K.isLineLoop?Rt.setMode(k.LINE_LOOP):Rt.setMode(k.LINE_STRIP)}else K.isPoints?Rt.setMode(k.POINTS):K.isSprite&&Rt.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)uo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))Rt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const $e=K._multiDrawStarts,Nt=K._multiDrawCounts,vt=K._multiDrawCount,Un=Fe?N.get(Fe).bytesPerElement:1,Hs=ye.get(ee).currentProgram.getUniforms();for(let On=0;On<vt;On++)Hs.setValue(k,"_gl_DrawID",On),Rt.render($e[On]/Un,Nt[On])}else if(K.isInstancedMesh)Rt.renderInstances(ct,Ot,K.count);else if(Q.isInstancedBufferGeometry){const $e=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Nt=Math.min(Q.instanceCount,$e);Rt.renderInstances(ct,Ot,Nt)}else Rt.render(ct,Ot)};function rt(D,j,Q){D.transparent===!0&&D.side===Wn&&D.forceSinglePass===!1?(D.side=pn,D.needsUpdate=!0,Eo(D,j,Q),D.side=ei,D.needsUpdate=!0,Eo(D,j,Q),D.side=Wn):Eo(D,j,Q)}this.compile=function(D,j,Q=null){Q===null&&(Q=D),p=Ue.get(Q),p.init(j),b.push(p),Q.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),D!==Q&&D.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const ee=new Set;return D.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const be=K.material;if(be)if(Array.isArray(be))for(let Ie=0;Ie<be.length;Ie++){const Xe=be[Ie];rt(Xe,Q,K),ee.add(Xe)}else rt(be,Q,K),ee.add(be)}),p=b.pop(),ee},this.compileAsync=function(D,j,Q=null){const ee=this.compile(D,j,Q);return new Promise(K=>{function be(){if(ee.forEach(function(Ie){ye.get(Ie).currentProgram.isReady()&&ee.delete(Ie)}),ee.size===0){K(D);return}setTimeout(be,10)}Se.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let at=null;function wn(D){at&&at(D)}function an(){vs.stop()}function Bs(){vs.start()}const vs=new vp;vs.setAnimationLoop(wn),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(D){at=D,le.setAnimationLoop(D),D===null?vs.stop():vs.start()},le.addEventListener("sessionstart",an),le.addEventListener("sessionend",Bs),this.render=function(D,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(j),j=le.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,j,E),p=Ue.get(D,b.length),p.init(j),b.push(p),O.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),he.setFromProjectionMatrix(O,Ei,j.reversedDepth),I=this.localClippingEnabled,ne=xe.init(this.clippingPlanes,I),m=se.get(D,x.length),m.init(),x.push(m),le.enabled===!0&&le.isPresenting===!0){const be=y.xr.getDepthSensingMesh();be!==null&&al(be,j,-1/0,y.sortObjects)}al(D,j,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(X,G),$=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,$&&We.addToRenderList(m,D),this.info.render.frame++,ne===!0&&xe.beginShadows();const Q=p.state.shadowsArray;ze.render(Q,D,j),ne===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=m.opaque,K=m.transmissive;if(p.setupLights(),j.isArrayCamera){const be=j.cameras;if(K.length>0)for(let Ie=0,Xe=be.length;Ie<Xe;Ie++){const Fe=be[Ie];bu(ee,K,D,Fe)}$&&We.render(D);for(let Ie=0,Xe=be.length;Ie<Xe;Ie++){const Fe=be[Ie];_u(m,D,Fe,Fe.viewport)}}else K.length>0&&bu(ee,K,D,j),$&&We.render(D),_u(m,D,j);E!==null&&T===0&&(Ge.updateMultisampleRenderTarget(E),Ge.updateRenderTargetMipmap(E)),D.isScene===!0&&D.onAfterRender(y,D,j),ge.resetDefaultState(),_=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],ne===!0&&xe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function al(D,j,Q,ee){if(D.visible===!1)return;if(D.layers.test(j.layers)){if(D.isGroup)Q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(j);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||he.intersectsSprite(D)){ee&&me.setFromMatrixPosition(D.matrixWorld).applyMatrix4(O);const Ie=q.update(D),Xe=D.material;Xe.visible&&m.push(D,Ie,Xe,Q,me.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||he.intersectsObject(D))){const Ie=q.update(D),Xe=D.material;if(ee&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),me.copy(D.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),me.copy(Ie.boundingSphere.center)),me.applyMatrix4(D.matrixWorld).applyMatrix4(O)),Array.isArray(Xe)){const Fe=Ie.groups;for(let Je=0,Qe=Fe.length;Je<Qe;Je++){const Ke=Fe[Je],ct=Xe[Ke.materialIndex];ct&&ct.visible&&m.push(D,Ie,ct,Q,me.z,Ke)}}else Xe.visible&&m.push(D,Ie,Xe,Q,me.z,null)}}const be=D.children;for(let Ie=0,Xe=be.length;Ie<Xe;Ie++)al(be[Ie],j,Q,ee)}function _u(D,j,Q,ee){const K=D.opaque,be=D.transmissive,Ie=D.transparent;p.setupLightsView(Q),ne===!0&&xe.setGlobalState(y.clippingPlanes,Q),ee&&we.viewport(A.copy(ee)),K.length>0&&To(K,j,Q),be.length>0&&To(be,j,Q),Ie.length>0&&To(Ie,j,Q),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function bu(D,j,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new Fn(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?gi:ti,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const be=p.state.transmissionRenderTarget[ee.id],Ie=ee.viewport||A;be.setSize(Ie.z*y.transmissionResolutionScale,Ie.w*y.transmissionResolutionScale);const Xe=y.getRenderTarget(),Fe=y.getActiveCubeFace(),Je=y.getActiveMipmapLevel();y.setRenderTarget(be),y.getClearColor(F),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),$&&We.render(Q);const Qe=y.toneMapping;y.toneMapping=Yi;const Ke=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),ne===!0&&xe.setGlobalState(y.clippingPlanes,ee),To(D,Q,ee),Ge.updateMultisampleRenderTarget(be),Ge.updateRenderTargetMipmap(be),Se.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Tt=0,Ot=j.length;Tt<Ot;Tt++){const Dt=j[Tt],Rt=Dt.object,$e=Dt.geometry,Nt=Dt.material,vt=Dt.group;if(Nt.side===Wn&&Rt.layers.test(ee.layers)){const Un=Nt.side;Nt.side=pn,Nt.needsUpdate=!0,Mu(Rt,Q,ee,$e,Nt,vt),Nt.side=Un,Nt.needsUpdate=!0,ct=!0}}ct===!0&&(Ge.updateMultisampleRenderTarget(be),Ge.updateRenderTargetMipmap(be))}y.setRenderTarget(Xe,Fe,Je),y.setClearColor(F,B),Ke!==void 0&&(ee.viewport=Ke),y.toneMapping=Qe}function To(D,j,Q){const ee=j.isScene===!0?j.overrideMaterial:null;for(let K=0,be=D.length;K<be;K++){const Ie=D[K],Xe=Ie.object,Fe=Ie.geometry,Je=Ie.group;let Qe=Ie.material;Qe.allowOverride===!0&&ee!==null&&(Qe=ee),Xe.layers.test(Q.layers)&&Mu(Xe,j,Q,Fe,Qe,Je)}}function Mu(D,j,Q,ee,K,be){D.onBeforeRender(y,j,Q,ee,K,be),D.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),K.onBeforeRender(y,j,Q,ee,D,be),K.transparent===!0&&K.side===Wn&&K.forceSinglePass===!1?(K.side=pn,K.needsUpdate=!0,y.renderBufferDirect(Q,j,ee,K,D,be),K.side=ei,K.needsUpdate=!0,y.renderBufferDirect(Q,j,ee,K,D,be),K.side=Wn):y.renderBufferDirect(Q,j,ee,K,D,be),D.onAfterRender(y,j,Q,ee,K,be)}function Eo(D,j,Q){j.isScene!==!0&&(j=Z);const ee=ye.get(D),K=p.state.lights,be=p.state.shadowsArray,Ie=K.state.version,Xe=oe.getParameters(D,K.state,be,j,Q),Fe=oe.getProgramCacheKey(Xe);let Je=ee.programs;ee.environment=D.isMeshStandardMaterial?j.environment:null,ee.fog=j.fog,ee.envMap=(D.isMeshStandardMaterial?ft:gt).get(D.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&D.envMap===null?j.environmentRotation:D.envMapRotation,Je===void 0&&(D.addEventListener("dispose",ce),Je=new Map,ee.programs=Je);let Qe=Je.get(Fe);if(Qe!==void 0){if(ee.currentProgram===Qe&&ee.lightsStateVersion===Ie)return wu(D,Xe),Qe}else Xe.uniforms=oe.getUniforms(D),D.onBeforeCompile(Xe,y),Qe=oe.acquireProgram(Xe,Fe),Je.set(Fe,Qe),ee.uniforms=Xe.uniforms;const Ke=ee.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ke.clippingPlanes=xe.uniform),wu(D,Xe),ee.needsLights=_m(D),ee.lightsStateVersion=Ie,ee.needsLights&&(Ke.ambientLightColor.value=K.state.ambient,Ke.lightProbe.value=K.state.probe,Ke.directionalLights.value=K.state.directional,Ke.directionalLightShadows.value=K.state.directionalShadow,Ke.spotLights.value=K.state.spot,Ke.spotLightShadows.value=K.state.spotShadow,Ke.rectAreaLights.value=K.state.rectArea,Ke.ltc_1.value=K.state.rectAreaLTC1,Ke.ltc_2.value=K.state.rectAreaLTC2,Ke.pointLights.value=K.state.point,Ke.pointLightShadows.value=K.state.pointShadow,Ke.hemisphereLights.value=K.state.hemi,Ke.directionalShadowMap.value=K.state.directionalShadowMap,Ke.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ke.spotShadowMap.value=K.state.spotShadowMap,Ke.spotLightMatrix.value=K.state.spotLightMatrix,Ke.spotLightMap.value=K.state.spotLightMap,Ke.pointShadowMap.value=K.state.pointShadowMap,Ke.pointShadowMatrix.value=K.state.pointShadowMatrix),ee.currentProgram=Qe,ee.uniformsList=null,Qe}function Su(D){if(D.uniformsList===null){const j=D.currentProgram.getUniforms();D.uniformsList=_a.seqWithValue(j.seq,D.uniforms)}return D.uniformsList}function wu(D,j){const Q=ye.get(D);Q.outputColorSpace=j.outputColorSpace,Q.batching=j.batching,Q.batchingColor=j.batchingColor,Q.instancing=j.instancing,Q.instancingColor=j.instancingColor,Q.instancingMorph=j.instancingMorph,Q.skinning=j.skinning,Q.morphTargets=j.morphTargets,Q.morphNormals=j.morphNormals,Q.morphColors=j.morphColors,Q.morphTargetsCount=j.morphTargetsCount,Q.numClippingPlanes=j.numClippingPlanes,Q.numIntersection=j.numClipIntersection,Q.vertexAlphas=j.vertexAlphas,Q.vertexTangents=j.vertexTangents,Q.toneMapping=j.toneMapping}function ym(D,j,Q,ee,K){j.isScene!==!0&&(j=Z),Ge.resetTextureUnits();const be=j.fog,Ie=ee.isMeshStandardMaterial?j.environment:null,Xe=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Dn,Fe=(ee.isMeshStandardMaterial?ft:gt).get(ee.envMap||Ie),Je=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Qe=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ke=!!Q.morphAttributes.position,ct=!!Q.morphAttributes.normal,Tt=!!Q.morphAttributes.color;let Ot=Yi;ee.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ot=y.toneMapping);const Dt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Rt=Dt!==void 0?Dt.length:0,$e=ye.get(ee),Nt=p.state.lights;if(ne===!0&&(I===!0||D!==M)){const Tn=D===M&&ee.id===_;xe.setState(ee,D,Tn)}let vt=!1;ee.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Nt.state.version||$e.outputColorSpace!==Xe||K.isBatchedMesh&&$e.batching===!1||!K.isBatchedMesh&&$e.batching===!0||K.isBatchedMesh&&$e.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&$e.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&$e.instancing===!1||!K.isInstancedMesh&&$e.instancing===!0||K.isSkinnedMesh&&$e.skinning===!1||!K.isSkinnedMesh&&$e.skinning===!0||K.isInstancedMesh&&$e.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&$e.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&$e.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&$e.instancingMorph===!1&&K.morphTexture!==null||$e.envMap!==Fe||ee.fog===!0&&$e.fog!==be||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==xe.numPlanes||$e.numIntersection!==xe.numIntersection)||$e.vertexAlphas!==Je||$e.vertexTangents!==Qe||$e.morphTargets!==Ke||$e.morphNormals!==ct||$e.morphColors!==Tt||$e.toneMapping!==Ot||$e.morphTargetsCount!==Rt)&&(vt=!0):(vt=!0,$e.__version=ee.version);let Un=$e.currentProgram;vt===!0&&(Un=Eo(ee,j,K));let Hs=!1,On=!1,Nr=!1;const Ft=Un.getUniforms(),jn=$e.uniforms;if(we.useProgram(Un.program)&&(Hs=!0,On=!0,Nr=!0),ee.id!==_&&(_=ee.id,On=!0),Hs||M!==D){we.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ft.setValue(k,"projectionMatrix",D.projectionMatrix),Ft.setValue(k,"viewMatrix",D.matrixWorldInverse);const Ln=Ft.map.cameraPosition;Ln!==void 0&&Ln.setValue(k,ie.setFromMatrixPosition(D.matrixWorld)),Re.logarithmicDepthBuffer&&Ft.setValue(k,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ft.setValue(k,"isOrthographic",D.isOrthographicCamera===!0),M!==D&&(M=D,On=!0,Nr=!0)}if(K.isSkinnedMesh){Ft.setOptional(k,K,"bindMatrix"),Ft.setOptional(k,K,"bindMatrixInverse");const Tn=K.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ft.setValue(k,"boneTexture",Tn.boneTexture,Ge))}K.isBatchedMesh&&(Ft.setOptional(k,K,"batchingTexture"),Ft.setValue(k,"batchingTexture",K._matricesTexture,Ge),Ft.setOptional(k,K,"batchingIdTexture"),Ft.setValue(k,"batchingIdTexture",K._indirectTexture,Ge),Ft.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&Ft.setValue(k,"batchingColorTexture",K._colorsTexture,Ge));const qn=Q.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&_e.update(K,Q,Un),(On||$e.receiveShadow!==K.receiveShadow)&&($e.receiveShadow=K.receiveShadow,Ft.setValue(k,"receiveShadow",K.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(jn.envMap.value=Fe,jn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&j.environment!==null&&(jn.envMapIntensity.value=j.environmentIntensity),On&&(Ft.setValue(k,"toneMappingExposure",y.toneMappingExposure),$e.needsLights&&xm(jn,Nr),be&&ee.fog===!0&&fe.refreshFogUniforms(jn,be),fe.refreshMaterialUniforms(jn,ee,U,V,p.state.transmissionRenderTarget[D.id]),_a.upload(k,Su($e),jn,Ge)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(_a.upload(k,Su($e),jn,Ge),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ft.setValue(k,"center",K.center),Ft.setValue(k,"modelViewMatrix",K.modelViewMatrix),Ft.setValue(k,"normalMatrix",K.normalMatrix),Ft.setValue(k,"modelMatrix",K.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Tn=ee.uniformsGroups;for(let Ln=0,ll=Tn.length;Ln<ll;Ln++){const ys=Tn[Ln];Ne.update(ys,Un),Ne.bind(ys,Un)}}return Un}function xm(D,j){D.ambientLightColor.needsUpdate=j,D.lightProbe.needsUpdate=j,D.directionalLights.needsUpdate=j,D.directionalLightShadows.needsUpdate=j,D.pointLights.needsUpdate=j,D.pointLightShadows.needsUpdate=j,D.spotLights.needsUpdate=j,D.spotLightShadows.needsUpdate=j,D.rectAreaLights.needsUpdate=j,D.hemisphereLights.needsUpdate=j}function _m(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,j,Q){const ee=ye.get(D);ee.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ye.get(D.texture).__webglTexture=j,ye.get(D.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,j){const Q=ye.get(D);Q.__webglFramebuffer=j,Q.__useDefaultFramebuffer=j===void 0};const bm=k.createFramebuffer();this.setRenderTarget=function(D,j=0,Q=0){E=D,S=j,T=Q;let ee=!0,K=null,be=!1,Ie=!1;if(D){const Fe=ye.get(D);if(Fe.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(k.FRAMEBUFFER,null),ee=!1;else if(Fe.__webglFramebuffer===void 0)Ge.setupRenderTarget(D);else if(Fe.__hasExternalTextures)Ge.rebindTextures(D,ye.get(D.texture).__webglTexture,ye.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Ke=D.depthTexture;if(Fe.__boundDepthTexture!==Ke){if(Ke!==null&&ye.has(Ke)&&(D.width!==Ke.image.width||D.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(D)}}const Je=D.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ie=!0);const Qe=ye.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Qe[j])?K=Qe[j][Q]:K=Qe[j],be=!0):D.samples>0&&Ge.useMultisampledRTT(D)===!1?K=ye.get(D).__webglMultisampledFramebuffer:Array.isArray(Qe)?K=Qe[Q]:K=Qe,A.copy(D.viewport),P.copy(D.scissor),L=D.scissorTest}else A.copy(Y).multiplyScalar(U).floor(),P.copy(te).multiplyScalar(U).floor(),L=re;if(Q!==0&&(K=bm),we.bindFramebuffer(k.FRAMEBUFFER,K)&&ee&&we.drawBuffers(D,K),we.viewport(A),we.scissor(P),we.setScissorTest(L),be){const Fe=ye.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,Fe.__webglTexture,Q)}else if(Ie){const Fe=j;for(let Je=0;Je<D.textures.length;Je++){const Qe=ye.get(D.textures[Je]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Je,Qe.__webglTexture,Q,Fe)}}else if(D!==null&&Q!==0){const Fe=ye.get(D.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Fe.__webglTexture,Q)}_=-1},this.readRenderTargetPixels=function(D,j,Q,ee,K,be,Ie,Xe=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ye.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe){we.bindFramebuffer(k.FRAMEBUFFER,Fe);try{const Je=D.textures[Xe],Qe=Je.format,Ke=Je.type;if(!Re.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=D.width-ee&&Q>=0&&Q<=D.height-K&&(D.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Xe),k.readPixels(j,Q,ee,K,ve.convert(Qe),ve.convert(Ke),be))}finally{const Je=E!==null?ye.get(E).__webglFramebuffer:null;we.bindFramebuffer(k.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(D,j,Q,ee,K,be,Ie,Xe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ye.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe)if(j>=0&&j<=D.width-ee&&Q>=0&&Q<=D.height-K){we.bindFramebuffer(k.FRAMEBUFFER,Fe);const Je=D.textures[Xe],Qe=Je.format,Ke=Je.type;if(!Re.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ct),k.bufferData(k.PIXEL_PACK_BUFFER,be.byteLength,k.STREAM_READ),D.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Xe),k.readPixels(j,Q,ee,K,ve.convert(Qe),ve.convert(Ke),0);const Tt=E!==null?ye.get(E).__webglFramebuffer:null;we.bindFramebuffer(k.FRAMEBUFFER,Tt);const Ot=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await T0(k,Ot,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ct),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,be),k.deleteBuffer(ct),k.deleteSync(Ot),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,j=null,Q=0){const ee=Math.pow(2,-Q),K=Math.floor(D.image.width*ee),be=Math.floor(D.image.height*ee),Ie=j!==null?j.x:0,Xe=j!==null?j.y:0;Ge.setTexture2D(D,0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Ie,Xe,K,be),we.unbindTexture()};const Mm=k.createFramebuffer(),Sm=k.createFramebuffer();this.copyTextureToTexture=function(D,j,Q=null,ee=null,K=0,be=null){be===null&&(K!==0?(uo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=K,K=0):be=0);let Ie,Xe,Fe,Je,Qe,Ke,ct,Tt,Ot;const Dt=D.isCompressedTexture?D.mipmaps[be]:D.image;if(Q!==null)Ie=Q.max.x-Q.min.x,Xe=Q.max.y-Q.min.y,Fe=Q.isBox3?Q.max.z-Q.min.z:1,Je=Q.min.x,Qe=Q.min.y,Ke=Q.isBox3?Q.min.z:0;else{const qn=Math.pow(2,-K);Ie=Math.floor(Dt.width*qn),Xe=Math.floor(Dt.height*qn),D.isDataArrayTexture?Fe=Dt.depth:D.isData3DTexture?Fe=Math.floor(Dt.depth*qn):Fe=1,Je=0,Qe=0,Ke=0}ee!==null?(ct=ee.x,Tt=ee.y,Ot=ee.z):(ct=0,Tt=0,Ot=0);const Rt=ve.convert(j.format),$e=ve.convert(j.type);let Nt;j.isData3DTexture?(Ge.setTexture3D(j,0),Nt=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Ge.setTexture2DArray(j,0),Nt=k.TEXTURE_2D_ARRAY):(Ge.setTexture2D(j,0),Nt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);const vt=k.getParameter(k.UNPACK_ROW_LENGTH),Un=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Hs=k.getParameter(k.UNPACK_SKIP_PIXELS),On=k.getParameter(k.UNPACK_SKIP_ROWS),Nr=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Dt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Dt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Je),k.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ke);const Ft=D.isDataArrayTexture||D.isData3DTexture,jn=j.isDataArrayTexture||j.isData3DTexture;if(D.isDepthTexture){const qn=ye.get(D),Tn=ye.get(j),Ln=ye.get(qn.__renderTarget),ll=ye.get(Tn.__renderTarget);we.bindFramebuffer(k.READ_FRAMEBUFFER,Ln.__webglFramebuffer),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,ll.__webglFramebuffer);for(let ys=0;ys<Fe;ys++)Ft&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ye.get(D).__webglTexture,K,Ke+ys),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ye.get(j).__webglTexture,be,Ot+ys)),k.blitFramebuffer(Je,Qe,Ie,Xe,ct,Tt,Ie,Xe,k.DEPTH_BUFFER_BIT,k.NEAREST);we.bindFramebuffer(k.READ_FRAMEBUFFER,null),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||D.isRenderTargetTexture||ye.has(D)){const qn=ye.get(D),Tn=ye.get(j);we.bindFramebuffer(k.READ_FRAMEBUFFER,Mm),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,Sm);for(let Ln=0;Ln<Fe;Ln++)Ft?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qn.__webglTexture,K,Ke+Ln):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qn.__webglTexture,K),jn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tn.__webglTexture,be,Ot+Ln):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Tn.__webglTexture,be),K!==0?k.blitFramebuffer(Je,Qe,Ie,Xe,ct,Tt,Ie,Xe,k.COLOR_BUFFER_BIT,k.NEAREST):jn?k.copyTexSubImage3D(Nt,be,ct,Tt,Ot+Ln,Je,Qe,Ie,Xe):k.copyTexSubImage2D(Nt,be,ct,Tt,Je,Qe,Ie,Xe);we.bindFramebuffer(k.READ_FRAMEBUFFER,null),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else jn?D.isDataTexture||D.isData3DTexture?k.texSubImage3D(Nt,be,ct,Tt,Ot,Ie,Xe,Fe,Rt,$e,Dt.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(Nt,be,ct,Tt,Ot,Ie,Xe,Fe,Rt,Dt.data):k.texSubImage3D(Nt,be,ct,Tt,Ot,Ie,Xe,Fe,Rt,$e,Dt):D.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,be,ct,Tt,Ie,Xe,Rt,$e,Dt.data):D.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,be,ct,Tt,Dt.width,Dt.height,Rt,Dt.data):k.texSubImage2D(k.TEXTURE_2D,be,ct,Tt,Ie,Xe,Rt,$e,Dt);k.pixelStorei(k.UNPACK_ROW_LENGTH,vt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Un),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Hs),k.pixelStorei(k.UNPACK_SKIP_ROWS,On),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Nr),be===0&&j.generateMipmaps&&k.generateMipmap(Nt),we.unbindTexture()},this.initRenderTarget=function(D){ye.get(D).__webglFramebuffer===void 0&&Ge.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Ge.setTextureCube(D,0):D.isData3DTexture?Ge.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Ge.setTexture2DArray(D,0):Ge.setTexture2D(D,0),we.unbindTexture()},this.resetState=function(){S=0,T=0,E=null,we.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const Gd={type:"change"},Qh={type:"start"},Mp={type:"end"},ta=new Us,Wd=new as,R1=Math.cos(70*Ae.DEG2RAD),Kt=new C,In=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xl=1e-6;class C1 extends Wg{constructor(e,t=null){super(e,t),this.state=Et.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qi.ROTATE,MIDDLE:qi.DOLLY,RIGHT:qi.PAN},this.touches={ONE:or.ROTATE,TWO:or.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new _t,this._lastTargetPosition=new C,this._quat=new _t().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vd,this._sphericalDelta=new vd,this._scale=1,this._panOffset=new C,this._rotateStart=new Me,this._rotateEnd=new Me,this._rotateDelta=new Me,this._panStart=new Me,this._panEnd=new Me,this._panDelta=new Me,this._dollyStart=new Me,this._dollyEnd=new Me,this._dollyDelta=new Me,this._dollyDirection=new C,this._mouse=new Me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=D1.bind(this),this._onPointerDown=P1.bind(this),this._onPointerUp=L1.bind(this),this._onContextMenu=B1.bind(this),this._onMouseWheel=N1.bind(this),this._onKeyDown=F1.bind(this),this._onTouchStart=U1.bind(this),this._onTouchMove=O1.bind(this),this._onMouseDown=I1.bind(this),this._onMouseMove=k1.bind(this),this._interceptControlDown=H1.bind(this),this._interceptControlUp=z1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gd),this.update(),this.state=Et.NONE}update(e=null){const t=this.object.position;Kt.copy(t).sub(this.target),Kt.applyQuaternion(this._quat),this._spherical.setFromVector3(Kt),this.autoRotate&&this.state===Et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Kt.setFromSpherical(this._spherical),Kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Kt.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new C(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ta.origin.copy(this.object.position),ta.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ta.direction))<R1?this.object.lookAt(this.target):(Wd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ta.intersectPlane(Wd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xl||this._lastTargetPosition.distanceToSquared(this.target)>Xl?(this.dispatchEvent(Gd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Kt.setFromMatrixColumn(t,0),Kt.multiplyScalar(-e),this._panOffset.add(Kt)}_panUp(e,t){this.screenSpacePanning===!0?Kt.setFromMatrixColumn(t,1):(Kt.setFromMatrixColumn(t,0),Kt.crossVectors(this.object.up,Kt)),Kt.multiplyScalar(e),this._panOffset.add(Kt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Kt.copy(s).sub(this.target);let r=Kt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function P1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function D1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function L1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mp),this.state=Et.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function I1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Et.DOLLY;break;case qi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Et.ROTATE}break;case qi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Et.PAN}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(Qh)}function k1(i){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function N1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE||(i.preventDefault(),this.dispatchEvent(Qh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Mp))}function F1(i){this.enabled!==!1&&this._handleKeyDown(i)}function U1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case or.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Et.TOUCH_ROTATE;break;case or.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case or.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Et.TOUCH_DOLLY_PAN;break;case or.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(Qh)}function O1(i){switch(this._trackPointer(i),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Et.NONE}}function B1(i){this.enabled!==!1&&i.preventDefault()}function H1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function z1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ba={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class kr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const V1=new So(-1,1,1,-1,0,1);class G1 extends Ht{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}}const W1=new G1;class eu{constructor(e){this._mesh=new Xt(W1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,V1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Sp extends kr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fo.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new eu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Xd extends kr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class X1 extends kr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class j1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Me);this._width=n.width,this._height=n.height,t=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sp(ba),this.copyPass.material.blending=Ki,this.clock=new Dg}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xd!==void 0&&(o instanceof Xd?n=!0:o instanceof X1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class q1 extends kr{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new He}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const K1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Tr extends kr{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new He(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(r,o,{type:gi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Fn(r,o,{type:gi});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Fn(r,o,{type:gi});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=K1;this.highPassUniforms=fo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Me(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fo.clone(ba.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader,blending:so,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new He,this._oldClearAlpha=1,this._basic=new pi,this._fsQuad=new eu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Tr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Tr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new rn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}}Tr.BlurDirectionX=new Me(1,0);Tr.BlurDirectionY=new Me(0,1);const na={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Y1 extends kr{constructor(){super(),this.uniforms=fo.clone(na.uniforms),this.material=new ag({name:na.name,uniforms:this.uniforms,vertexShader:na.vertexShader,fragmentShader:na.fragmentShader}),this._fsQuad=new eu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Of?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Gf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===zf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ma=Math.PI*2,Rn=33,jl=.09,tu=i=>i-Math.round(i),Ct=i=>Math.min(1,Math.max(0,i));function xt(i,e,t){const n=Ct((t-i)/(e-i));return n*n*(3-2*n)}function Er(i,e,t){return i.copy(e[0]).multiplyScalar(t.x).addScaledVector(e[1],t.y).addScaledVector(e[2],t.z)}class $1{constructor(e,t,n,s=jl,r=1){this.mesh=e,this.bottom=s,this.span=r;const o=_=>Array.from({length:t.length/3},(M,A)=>_?new C().fromArray(_,A*3):new C);this.rest=o(t),this.normals=o(n),this.points=o(),this.directions=o(),this.stamps=new Uint32Array(this.rest.length);const a=e.geometry.index;for(let _=0;_<a.count;_+=3){const M=[a.getX(_),a.getX(_+1),a.getX(_+2)],A=M.map(P=>this.rest[P]);this.triangles.push({id:_/3,ids:M,p:A,bounds:new Qt().setFromPoints(A),side:Math.sign(A[0].x)})}for(const _ of this.triangles)for(let M=Math.floor(_.bounds.min.y*200);M<=Math.floor(_.bounds.max.y*200);M++){const A=this.bands.get(M)??[];A.push(_),this.bands.set(M,A)}const c=new Qt().setFromPoints(this.rest),l=s===jl?.134:c.min.y+.01,u=s===jl?.925:c.max.y-.1;for(const _ of[-1,1]){const M=[];for(let A=0;A<Rn;A++){const P=Ae.clamp(s+r*A/(Rn-1),l,u),L=new Qt,F=new C;for(const{p:B,bounds:H,side:V}of this.triangles)if(!(V!==_||H.min.y>P||H.max.y<P))for(let U=0;U<3;U++){const X=B[U],G=B[(U+1)%3];X.y>P!=G.y>P&&L.expandByPoint(F.lerpVectors(X,G,(P-X.y)/(G.y-X.y)))}M.push(L.getCenter(F))}for(let A=0;A<Rn;A++){const P=M[A].clone().multiplyScalar(.5).addScaledVector(M[Math.max(0,A-1)],.25).addScaledVector(M[Math.min(Rn-1,A+1)],.25);this.centers.set([P.x,P.z],2*(A+(_>0?Rn:0)))}}const h=this.rest.length,d=new Map,f=new Int32Array(h),g=[];for(let _=0;_<h;_++){const M=this.rest[_],A=`${Math.round(M.x*1e4)},${Math.round(M.y*1e4)},${Math.round(M.z*1e4)}`;let P=d.get(A);P===void 0&&(P=g.length,d.set(A,P),g.push(M)),f[_]=P}const v=g.length,m=new Map,p=Array.from({length:v},()=>[]),x=(_,M)=>{if(_===M)return;const A=_<M?_:M,P=_<M?M:_,L=A*65536+P,F=m.get(L)??0;if(m.set(L,F+1),F===0){const B=g[A].distanceTo(g[P]);p[A].push({to:P,len:B}),p[P].push({to:A,len:B})}};for(const _ of this.triangles){const M=f[_.ids[0]],A=f[_.ids[1]],P=f[_.ids[2]];x(M,A),x(A,P),x(P,M)}const b=new Float32Array(v).fill(1/0),y=[],w=_=>{y.push(_);let M=y.length-1;for(;M>0;){const A=M-1>>1;if(b[y[A]]<=b[y[M]])break;const P=y[A];y[A]=y[M],y[M]=P,M=A}},S=()=>{const _=y[0],M=y.pop();if(y.length>0){y[0]=M;let A=0;const P=y.length;for(;;){let L=A;const F=A*2+1,B=F+1;if(F<P&&b[y[F]]<b[y[L]]&&(L=F),B<P&&b[y[B]]<b[y[L]]&&(L=B),L===A)break;const H=y[A];y[A]=y[L],y[L]=H,A=L}}return _};for(const[_,M]of m){if(M!==1)continue;const A=_%65536,P=(_-A)/65536;b[P]!==0&&(b[P]=0,w(P)),b[A]!==0&&(b[A]=0,w(A))}const T=.018;for(;y.length>0;){const _=S(),M=b[_];if(!(M>=T))for(const A of p[_]){const P=M+A.len;P<b[A.to]&&(b[A.to]=P,w(A.to))}}this.boundaryPin=new Float32Array(h);for(let _=0;_<h;_++){const M=b[f[_]];this.boundaryPin[_]=Number.isFinite(M)?xt(0,T,M):1}this.legRadii=new Float32Array(2*this.radRows*this.radCols);const E=new C;for(let _=0;_<2;_++){const M=_===0?-1:1;for(let A=0;A<this.radRows;A++){const P=this.bottom+A/(this.radRows-1)*(this.span*.94);this.center(M,P,E);for(let L=0;L<this.radCols;L++){const F=L/this.radCols,B=this.project(M,F,P),H=B?Math.hypot(B.bind.x-E.x,B.bind.z-E.z):0;this.legRadii[(_*this.radRows+A)*this.radCols+L]=H}}}}mesh;bottom;span;centers=new Float32Array(4*Rn);triangles=[];rest;normals;boundaryPin;radCols=48;radRows=64;legRadii;points;directions;stamps;frame=1;bands=new Map;radiusAt(e,t,n){const s=e>0?1:0,r=Ct((n-this.bottom)/(this.span*.94))*(this.radRows-1),o=Math.min(this.radRows-2,Math.floor(r)),a=r-o,c=(t-Math.floor(t))*this.radCols,l=Math.floor(c)%this.radCols,u=(l+1)%this.radCols,h=c-Math.floor(c),d=s*this.radRows*this.radCols,f=this.legRadii[d+o*this.radCols+l],g=this.legRadii[d+o*this.radCols+u],v=this.legRadii[d+(o+1)*this.radCols+l],m=this.legRadii[d+(o+1)*this.radCols+u];return(f*(1-h)+g*h)*(1-a)+(v*(1-h)+m*h)*a}center(e,t,n=new C){const s=Ct((t-this.bottom)/this.span)*(Rn-1),r=Math.min(Rn-2,Math.floor(s)),o=s-r,a=2*(r+(e>0?Rn:0)),c=this.centers;return n.set(c[a]+(c[a+2]-c[a])*o,t,c[a+1]+(c[a+3]-c[a+1])*o)}axis=new C;u(e){const t=this.center(e.x,e.y,this.axis),n=Math.atan2(e.x-t.x,e.z-t.z)/Ma+.5;return n-Math.floor(n)}circumference(e){return Ma*Ae.clamp(e.distanceTo(this.center(e.x,e.y,this.axis)),.025,.095)}project(e,t,n){const s=(t-.5)*Ma,r=new Us(this.center(e,n),new C(Math.sin(s),0,Math.cos(s))),o=new C;for(const a of this.bands.get(Math.floor(n*200))??[]){const{p:c,bounds:l}=a;if(a.side*e<=0||n<l.min.y||n>l.max.y||!r.intersectTriangle(c[0],c[1],c[2],!1,o))continue;const u=bn.getBarycoord(o,c[0],c[1],c[2],new C);if(u)return{tri:a,bary:u,bind:o}}return null}beginPose(){this.frame++}vertex(e){if(this.stamps[e]!==this.frame){this.stamps[e]=this.frame;const t=this.mesh.applyBoneTransform(e,this.points[e].copy(this.rest[e]));this.mesh.applyBoneTransform(e,this.directions[e].addVectors(this.rest[e],this.normals[e])).sub(t).normalize()}return this.points[e]}pose(e,t,n){const[s,r,o]=e.tri.ids,a=e.bary;return t.copy(this.vertex(s)).multiplyScalar(a.x).addScaledVector(this.vertex(r),a.y).addScaledVector(this.vertex(o),a.z),n&&n.copy(this.directions[s]).multiplyScalar(a.x).addScaledVector(this.directions[r],a.y).addScaledVector(this.directions[o],a.z).normalize(),t}}function Vt(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)&65535)/65535}const{abs:Cn,max:cn,min:Vi,sin:ai,floor:hi,round:Hi}=Math,Sa=Ae.lerp,wp=.00165;class Z1{constructor(e,t,n,s,r){this.anchor=e,this.strength=s,this.seed=r;const o=g=>Vt(g,r);this.side=Math.sign(e.bind.x),this.u=t.u(e.bind),this.circumference=t.circumference(e.bind),this.phase=Ma*o(11);const a=this.severity=xt(0,1,s);n.lengthSq()<1e-7&&n.set(0,1),n.normalize();const c=Cn(n.x),l=Cn(n.y);this.width=Ae.clamp(1.2*(.0042+.0215*a)*(.62+.6*c)*(.84+.32*o(23)),.014,.032);const u=cn(.028,1.15*(.013+.027*a)*(.87+.4*l)*(.84+.3*o(37))),d=(l>.28?Math.sign(n.y):o(41)<.5?-1:1)*(.18+.24*o(43)),f=Vi(u,.052/(1+Cn(d)));this.upper=f*(1+d),this.lower=f*(1-d),this.height=cn(this.upper,this.lower),this.lean=(.12+.76*c*l)*n.x*(n.y<0?-1:1)+.1*(o(53)-.5),this.curve=.56*(o(59)-.5),this.twist=.66*(o(61)-.5),this.sideBias=.12*n.x+.22*(o(83)-.5),this.runBias=.12*n.y+.3*(o(89)-.5);for(const g of[-1,1])for(let v=-24;v<=24;v++)this.lanes.set(g*50+v,this.runLength(v,g));this.longest=cn(...this.lanes.values())}anchor;strength;seed;side;u;circumference;phase;width;upper;lower;height;lean;lanes=new Map;longest;curve;twist;sideBias;runBias;severity;noise(e,t){const n=hi(e),s=this.seed+t;return Sa(Vt(n,s),Vt(n+1,s),xt(0,1,e-n))*2-1}tip(e){return e<0?this.lower:this.upper}center(e){const t=this.tip(e),n=Ae.clamp(e/t,-1,1),s=this.curve*n*n+this.twist*n*(1-n*n)+.095*(this.noise(n*3.1+this.phase,17)-this.noise(this.phase,17))+.035*(this.noise(n*8.7+this.phase,39)-this.noise(this.phase,39));return Ae.clamp(this.lean*n*t+this.width*s,-.016,.016)}half(e,t){const n=e/this.tip(e),s=this.phase;if(Cn(n)>=1)return 0;const r=-.34+.68*Vt(t<0?67:71,this.seed),o=Cn(n-r)/(n<r?1+r:1-r),a=.58+.86*Vt(n<r?79:73,this.seed)+.1*t+.16*(1-this.strength),c=(.94+.32*this.noise(n*2.7+s,101+23*t)+.17*this.noise(n*6.3+s,151+41*t))*(1+t*this.sideBias),l=(.15+.28*this.severity)*cn(0,this.noise(n*10.7+s,211+59*t)),u=.1*this.noise(e*380+s,263+13*t)+.045*this.noise(e*810+s,307+67*t);return this.width*Math.pow(cn(0,1-o),a)*Ae.clamp(c-l+u,.12,1.35)}border(e,t){return this.center(e)+t*this.half(e,t)}contains(e,t){const n=e.y-this.anchor.bind.y;if(e.x*this.side<=0||Cn(n)>=this.tip(n))return!1;const s=tu(t-this.u)*this.circumference;return s>this.border(n,-1)&&s<this.border(n,1)}runLength(e,t){const n=this.strength,s=e*wp/this.width,r=this.seed,o=(Vt(97,r)<.5?-1:1)*(.4+.16*Vt(t,r+109)),a=Ct(1-Cn(s-.16*ai(this.phase+t))/(.22+.18*n)),c=Ct(1-Cn(s-o)/(.11+.17*n))*xt(.2,.72,n),l=Ct(1-Cn(s+.84*o)/(.1+.1*n))*xt(.62,.96,n),u=cn(a,.86*c,.68*l),h=Vt(e,r+t*31);if(!u||h<.06+.09*(1-n))return 0;const d=.35*h+.65*Vt(hi(e/3),r+t*137);return Vi(.11,Math.pow(u,.55)*(.028+.102*d*d)*(.14+.86*this.severity)*(1+t*this.runBias))}}const ia=8,Bt=1024,ln=241,sa=120;function jd(i){const e=new gs(i,Bt,2*Bt,fn,ti);return e.wrapS=Pi,e.magFilter=dn,e.minFilter=fi,e.generateMipmaps=!0,e.needsUpdate=!0,e}const ra=(i,e)=>4*(e*Bt+(i&Bt-1)),ql=i=>i>0?Bt:0;function qd(i,e,t){for(let n=0;n<6;n++){const s=n%2?e:i,r=n%2?i:e;for(let o=0;o<ln;o++){let a=0;const c=o*ln;for(let l=0;l<t;l++)a+=s[c+l];for(let l=0;l<ln;l++)l+t<ln&&(a+=s[c+l+t]),l>t&&(a-=s[c+l-t-1]),r[l*ln+o]=a/(2*t+1)}}}class J1{constructor(e){this.surface=e}surface;pixels=new Uint8Array(Bt*Bt*8);damageTex=jd(this.pixels);previousDamageTex=jd(new Uint8Array(this.pixels.length));field=new Float32Array(ln*ln);broad=new Float32Array(ln*ln);scratch=new Float32Array(ln*ln);rowAt(e,t){const{bottom:n,span:s}=this.surface;return ql(t)+Vi(Bt-1,hi(Ct((e-n)/s)*Bt))}index(e){return ra(hi(this.surface.u(e)*Bt),this.rowAt(e.y,e.x))}open(e){return this.pixels[this.index(e)]>175}append(e,t){t&&(this.previousDamageTex.image.data.set(this.pixels),this.previousDamageTex.needsUpdate=!0),this.draw(e),this.pressure(e),this.damageTex.needsUpdate=!0}rebuild(e){this.pixels.fill(0);for(const t of e)this.draw(t),this.pressure(t);this.damageTex.needsUpdate=!0}dispose(){this.damageTex.dispose(),this.previousDamageTex.dispose()}draw(e){const t=ql(e.side),n=this.rowAt(e.anchor.bind.y,e.side),s=e.seed,r=Math.ceil(174/this.surface.span);for(let o=cn(t+ia,n-r);o<=Vi(t+Bt-1-ia,n+r);o++){const a=this.surface.bottom+(o-t+.5)/Bt*this.surface.span-e.anchor.bind.y,c=a<0?-1:1,l=e.tip(c),u=Cn(a)-l;if(u>.111)continue;const h=e.center(a),d=e.half(a,-1),f=e.half(a,1),g=e.center(c*l)+.035*u*ai(e.phase)+7e-4*ai(82*u+e.phase),v=e.width+.002,m=hi((e.u+Vi(h-d-.0022,g-v)/e.circumference)*Bt),p=Math.ceil((e.u+cn(h+f+.0022,g+v)/e.circumference)*Bt),x=.21*ai(96*a+e.phase),b=.33*ai(a*131);for(let y=m;y<p;y++){const w=((y+.5)/Bt-e.u)*e.circumference,S=w-h,T=cn(u,Cn(S)-(S<0?d:f));let E=Ct(.5-T/.00115),_=Ct(1-Cn(T-45e-5)/.00165),M=0;if(u>-.038&&Cn(w-g)<v){let F=(w-g)/wp;F+=.18*ai(F*1.53+a*74)+.45*ai(F*.57-a*99+e.phase)+x,F+=.22*ai(F*.81+a*213)*xt(-.025,.035,u);const B=Hi(F),H=e.lanes.get(c*50+B)??0;if(H>.005&&u<H){const V=-.029+.019*Vt(B,c+s+93),U=F-B,X=Vt(hi(B/3),s+c*331),G=a*294+(.38+.54*X)*U*U+.24*ai(1.14*F+e.phase)+b+.12*ai(a*347+F*.52),Y=Vt(B,hi(G)+s),te=(1-xt(.058+.082*X,.39+.07*Y,Cn(U)))*(.6+.4*Y),re=Ct(1-Cn(G-hi(G)-.5)*3.6)*(Y<.21?.05:1),he=xt(V,V+.014,u)*Ct((H-u)/.011)*(.62+.38*X)*(.85+.15*ai(a*178+B*.76));M=cn(te,re)*he*(1-E),E=cn(E,(.46-.42*cn(te,re))*he*(1-.48*Ct(u/H))),_*=1-he}}if(!E&&!_&&!M)continue;const A=ra(y,o),P=this.pixels;P[A]=cn(P[A],Hi(255*E));const L=1-xt(122,250,P[A]);P[A+1]=Vi(Hi(255*L),cn(P[A+1],Hi(255*_))),P[A+2]=Vi(Hi(255*L),cn(P[A+2],Hi(255*M)))}}}pressure(e){const t=hi(e.u*Bt),n=this.rowAt(e.anchor.bind.y,e.side),s=ql(e.side),r=Bt/(1e3*e.circumference),{field:o,broad:a,scratch:c,pixels:l}=this;for(let d=0;d<ln;d++){const f=Ae.clamp(n+Hi((d-sa)*Bt/(1e3*this.surface.span)),s,s+Bt-1);for(let g=0;g<ln;g++){const v=ra(t+Hi((g-sa)*r),f);o[d*ln+g]=Ct((l[v]-122)/133)}}a.set(o),qd(o,c,3),qd(a,c,12);for(let d=0;d<o.length;d++)o[d]=.27*o[d]+.73*a[d];const u=Vi(Bt/2,Math.ceil((1.35*e.width+.055)*1e3*r)),h=Math.ceil(96/this.surface.span);for(let d=cn(s+ia,n-h);d<=Vi(s+Bt-1-ia,n+h);d++){const f=sa+(d-n)*1e3*this.surface.span/Bt,g=hi(f),v=f-g;for(let m=-u;m<=u;m++){const p=sa+m/r,x=hi(p),b=p-x,y=g*ln+x,w=Sa(Sa(o[y],o[y+1],b),Sa(o[y+ln],o[y+ln+1],b),v),S=ra(t+m,d)+3;l[S]=cn(l[S],Hi(255*w))}}}}const Gt=C,Wr=1/120;class Q1{constructor(e,t,n,s,r,o,a=0){this.vertexIds=e,this.influence=s,this.grip=r,this.hole=o,this.rest=t.clone(),this.normal=n.clone().normalize(),this.rBias=a}vertexIds;influence;grip;hole;rest;normal;offset=new Gt;velocity=new Gt;force=new Gt;delta=new Gt;laplace=new Gt;render=new Gt;renderNormal=new Gt;load=1;failure=0;travel=0;along=0;weight=0;crease=0;extension=0;area=0;restArea=0;rBias=0}function Kd(i,e,t){const n=new Gt().subVectors(e,i),s=new Gt().subVectors(t,i),r=n.lengthSq()>1e-12?n.normalize():new Gt(1,0,0),o=new Gt().crossVectors(r,s);o.lengthSq()<1e-12?o.set(0,0,1):o.normalize();const a=new Gt().crossVectors(o,r).normalize();return new et().set(r.x,a.x,o.x,r.y,a.y,o.y,r.z,a.z,o.z)}class eb{constructor(e,t,n,s,r,o,a,c,l,u,h){this.surface=e,this.atlas=t,this.uniforms=n,this.hit=s,this.radius=r,this.limit=o,this.posAttr=a,this.normAttr=c,this.origNorm=l,this.strainAttr=u,this.liftAttr=h,this.anchorBind=s.bind.clone();const[d,f,g]=s.tri.ids;this.axisBind=Er(new Gt,[e.normals[d],e.normals[f],e.normals[g]],s.bary).normalize();const v=e.u(this.anchorBind),m=e.circumference(this.anchorBind),p=new Map,x=new Map,b=new Set,y=S=>{const T=x.get(S);if(T)return T;const E=e.rest[S],_=`${Math.round(E.x*1e5)},${Math.round(E.y*1e5)},${Math.round(E.z*1e5)}`;let M=p.get(_);if(M===void 0){M=this.nodes.length,p.set(_,M);const A=tu(e.u(E)-v),P=A*(m+e.circumference(E))*.5,L=E.distanceTo(this.anchorBind)/r,F=Math.max(L,Math.hypot(P/.88,(E.y-this.anchorBind.y)/1)/r),B=xt(0,.52,Math.cos(A*2*Math.PI)),H=e.boundaryPin[S],V=Math.pow(1-xt(0,1,F),1.2)*B*H,U=(1-xt(.05,.3,L))*B*H,X=e.center(E.x,E.y,this.diff),G=Math.hypot(E.x-X.x,E.z-X.z),Y=e.radiusAt(E.x,e.u(E),E.y),te=Y>.01?Math.min(0,G-Y):0,re=new Q1([S],E,e.normals[S],V,U,t.open(E),te);this.nodes.push(re)}else this.nodes[M].vertexIds.push(S);return x.set(S,this.nodes[M]),this.nodes[M]},w=(S,T)=>{const E=this.nodes.indexOf(S),_=this.nodes.indexOf(T);if(E===_||E<0||_<0)return;const M=Math.min(E,_)*65536+Math.max(E,_);if(!b.has(M)&&(b.add(M),!S.hole&&!T.hole&&!this.crossesHole(S,T))){const A=new Gt().subVectors(T.rest,S.rest);this.edges.push({a:S,b:T,rest:A,length:A.length(),cut:!1})}};for(const S of e.triangles){if(S.side*this.anchorBind.x<=0||S.bounds.distanceToPoint(this.anchorBind)>r*1.05)continue;const T=y(S.ids[0]),E=y(S.ids[1]),_=y(S.ids[2]);if(!(T.influence+E.influence+_.influence))continue;const M={tri:S,ka:T,kb:E,kc:_};this.activeTris.push(M),this.triById.set(S.id,M),w(T,E),w(E,_),w(_,T)}for(const{ka:S,kb:T,kc:E}of this.activeTris){const _=this.cross.crossVectors(this.tmp.subVectors(T.rest,S.rest),this.diff.subVectors(E.rest,S.rest)).length();S.restArea+=_,T.restArea+=_,E.restArea+=_}for(const S of[.15,.32,.53,.74,.91]){const T=e.center(-this.anchorBind.x,S,new Gt);let E=1/0,_=0;for(let M=0;M<8;M++){const A=e.project(-this.anchorBind.x,M/8,S);A&&(E=Math.min(E,T.distanceTo(A.bind)),_++)}_>=6&&this.opposite.push({center:T,r:E})}this.updatePoseFrame()}surface;atlas;uniforms;hit;radius;limit;posAttr;normAttr;origNorm;strainAttr;liftAttr;nodes=[];edges=[];activeTris=[];triById=new Map;opposite=[];anchorBind;axisBind;pullBind=new Gt;pending=0;elapsed=0;lastDistance=0;lastTime=performance.now();loadingRate=0;peak=0;tmp=new Gt;diff=new Gt;cross=new Gt;target=new Gt;poseToBind=new et;bindToPose=new et;tension=0;held=!0;rupturing=!1;maxDisp=0;crossesHole(e,t){if(!this.uniforms.uDamage.value)return!1;const n=e.rest,s=t.rest,r=Math.ceil(n.distanceTo(s)/8e-4);for(let o=1;o<r;o++)if(this.atlas.open(this.tmp.lerpVectors(n,s,o/r)))return!0;return!1}updatePoseFrame(){const{p:e,ids:t}=this.hit.tri,n=Kd(e[0],e[1],e[2]),r=Kd(this.surface.vertex(t[0]),this.surface.vertex(t[1]),this.surface.vertex(t[2])).clone().transpose();this.poseToBind.multiplyMatrices(n,r),this.bindToPose.copy(this.poseToBind).transpose()}offsetAt(e,t){t.setScalar(0);const n=this.triById.get(e.tri.id);return n&&(t.copy(n.ka.delta).multiplyScalar(e.bary.x).addScaledVector(n.kb.delta,e.bary.y).addScaledVector(n.kc.delta,e.bary.z),t.applyMatrix3(this.bindToPose)),t}pinLocal(e){return this.surface.pose(this.hit,e).add(this.offsetAt(this.hit,this.tmp))}drag(e){this.updatePoseFrame();const t=e.clone().applyMatrix3(this.poseToBind),n=performance.now(),s=Math.max(.001,(n-this.lastTime)/1e3);this.lastTime=n;const r=t.length(),o=Math.max(0,r-this.lastDistance)/(s*this.limit);this.loadingRate+=(o-this.loadingRate)*(1-Math.exp(-s/.05)),this.lastDistance=r,this.tension=r/this.limit;const a=1/Math.sqrt(1+1.35*this.tension*this.tension),c=t.dot(this.axisBind)*a;this.pullBind.copy(t).multiplyScalar(a).addScaledVector(this.axisBind,-c);const l=Math.max(0,c)+.003*xt(0,.015,r)+.36*this.pullBind.length();if(this.pullBind.multiplyScalar(1-.12*Ct(this.tension)).addScaledVector(this.axisBind,l).clampLength(0,this.limit*1.25),this.tension<1)return null;const u=xt(.65,7.5,this.loadingRate),h=Ct(.18+.65*u+.16*this.peak+.12*Ct((this.tension-1)*2)),d=(this.surface.u(this.anchorBind)-.5)*Math.PI*2;return{severity:h,dir:new Me(t.x*Math.cos(d)-t.z*Math.sin(d),t.y)}}release(e){if(this.held&&(this.held=!1,this.elapsed=0,this.rupturing=!!e,!!e)){for(const t of this.nodes)t.failure=.045+.16*Ct(Math.abs(t.rest.y-this.anchorBind.y)/e.height)+.022*Vt(Math.floor(t.rest.y*410),e.seed),t.hole=this.atlas.open(t.rest);for(const t of this.edges)t.cut=t.a.hole||t.b.hole||this.crossesHole(t.a,t.b)}}contact(e,t){const n=t.length();if(n<1e-7){t.setScalar(0);return}const s=e.normal,r=Math.min(.0024,.085*n);t.addScaledVector(s,Math.max(0,r-s.dot(t)));const o=xt(2e-4,.005,n),a=this.target.addVectors(e.rest,t),c=e.rest.x,l=this.surface.center(c,a.y,this.diff),u=a.x-l.x,h=a.z-l.z,d=Math.hypot(u,h);if(d>1e-5){const f=Math.atan2(u,h)/(Math.PI*2)+.5,g=this.surface.radiusAt(c,f,a.y),v=g>.01?g+e.rBias+.001*o*Ct(e.influence*6):0;if(d<v){const m=v/d;a.x=l.x+u*m,a.z=l.z+h*m}}for(let f=1;f<this.opposite.length;f++){const g=this.opposite[f-1],v=this.opposite[f],m=this.diff.subVectors(v.center,g.center),p=Ct(this.tmp.subVectors(a,g.center).dot(m)/Math.max(1e-8,m.lengthSq())),x=this.tmp.addScaledVector(m,-p),b=g.r+(v.r-g.r)*p;x.lengthSq()<b*b&&a.addScaledVector(x,b/Math.max(1e-5,x.length())-1)}t.subVectors(a,e.rest),t.addScaledVector(s,Math.max(0,-s.dot(t)))}simulate(e){for(const n of this.nodes){if(!n.influence)continue;const s=n.load=this.held?1:this.rupturing?1-xt(n.failure-.04,n.failure+.065,e):0,r=380+(260+240*n.influence+1250*n.grip-380)*s,o=24+(8+8*n.influence+26*n.grip)*s;n.force.copy(this.pullBind).multiplyScalar(n.travel*s).sub(n.offset).multiplyScalar(r).addScaledVector(n.velocity,-o)}let t=0;for(const{a:n,b:s,rest:r,length:o,cut:a}of this.edges){const c=a?Math.min(n.load,s.load):1;if(!c)continue;const l=this.diff.subVectors(s.offset,n.offset),u=this.tmp.addVectors(r,l),h=Math.max(1e-5,u.length());o>.001&&(t=Math.max(t,h/o-1));const d=u.multiplyScalar((h-o)/h*(h>o?625:135)).addScaledVector(l,26);n.force.addScaledVector(d,c),s.force.addScaledVector(d,-c)}this.peak+=.14*(Ct(t*.4)-this.peak);for(const n of this.nodes){if(!n.influence)continue;const s=n.delta.copy(n.offset).addScaledVector(n.velocity.addScaledVector(n.force,Wr),Wr);this.contact(n,s),s.multiplyScalar(Ct(n.influence*12)),n.velocity.subVectors(s,n.offset).divideScalar(Wr),n.offset.copy(s)}}tick(e){this.elapsed+=e;const t=this.rupturing?.68:.48;if(!this.held&&this.elapsed>t+.22)return!1;this.updatePoseFrame();const n=this.pullBind.clone().projectOnPlane(this.axisBind);n.lengthSq()>1e-10?n.normalize():n.set(1,0,0);const s=new Gt().crossVectors(this.axisBind,n).normalize();for(const d of this.nodes){d.along=this.tmp.subVectors(d.rest,this.anchorBind).dot(n)/this.radius;const f=d.influence*(.38+.54*d.influence)*(1+.14*d.along);d.travel=Ae.lerp(Ct(f),1,d.grip)}for(this.pending+=e;this.pending>=Wr;)this.pending-=Wr,this.simulate(this.elapsed-this.pending);!this.held&&this.elapsed>(this.rupturing?.15:0)&&(this.tension*=Math.exp(-12*e));for(const d of this.nodes){const f=d.along,v=this.tmp.subVectors(d.rest,this.anchorBind).dot(s)/this.radius*9/(.6+Math.abs(f)),m=.5+.38*Math.sin(v)+.12*Math.sin(v*2+.85),p=xt(-.35,.55,f),x=4*d.influence*(1-d.influence)*(1-d.grip)*Ct(this.tension);d.crease=(.5-m)*x*(.45+.3*p),d.delta.copy(d.offset).addScaledVector(d.normal,(55e-5+95e-5*p)*x*m),d.area=0,d.renderNormal.setScalar(0)}for(let d=0;d<2;d++){for(const f of this.nodes)f.laplace.setScalar(0),f.weight=0;for(const{a:f,b:g,length:v,cut:m}of this.edges){if(m)continue;const p=1/Math.max(v,1e-4),x=this.diff.subVectors(g.delta,f.delta);f.laplace.addScaledVector(x,p),g.laplace.addScaledVector(x,-p),f.weight+=p,g.weight+=p}for(const f of this.nodes)f.influence&&f.weight&&f.delta.addScaledVector(f.laplace,.45*Ct(10*f.influence)*(1-.6*f.grip)/f.weight)}this.maxDisp=0;const r=this.held?1:1-xt(t,t+.22,this.elapsed);for(const d of this.nodes){d.influence&&(this.contact(d,d.delta),d.delta.multiplyScalar(r));const f=d.delta.length();f>this.maxDisp&&(this.maxDisp=f),d.render.addVectors(d.rest,d.delta)}for(const{ka:d,kb:f,kc:g}of this.activeTris){const v=this.cross.crossVectors(this.tmp.subVectors(f.render,d.render),this.diff.subVectors(g.render,d.render)),m=v.length();d.area+=m,f.area+=m,g.area+=m,d.renderNormal.add(v),f.renderNormal.add(v),g.renderNormal.add(v)}const o=this.posAttr.array,a=this.normAttr.array,c=this.strainAttr.array,l=this.liftAttr.array,u=xt(4e-4,.01,this.maxDisp);for(const d of this.nodes){const f=d.delta.length();d.extension=d.restArea>1e-10?Ct(1-d.restArea/Math.max(1e-10,d.area))*Ct(d.influence*6)*u:0;const g=Ct(d.influence*4)*r*u;d.renderNormal.lengthSq()>1e-12?(d.renderNormal.normalize(),d.renderNormal.dot(d.normal)<0&&d.renderNormal.negate()):d.renderNormal.copy(d.normal);for(const v of d.vertexIds){const m=v*3;o[m]=d.render.x,o[m+1]=d.render.y,o[m+2]=d.render.z;const p=this.tmp.set(this.origNorm[m],this.origNorm[m+1],this.origNorm[m+2]).lerp(d.renderNormal,g).normalize();a[m]=p.x,a[m+1]=p.y,a[m+2]=p.z;const x=v*2;c[x]=d.extension*r,c[x+1]=d.crease*r,l[v]=f}}this.posAttr.needsUpdate=!0,this.normAttr.needsUpdate=!0,this.strainAttr.needsUpdate=!0,this.liftAttr.needsUpdate=!0,this.uniforms.uGrip.value.set(this.anchorBind.x,this.anchorBind.y,this.anchorBind.z,this.maxDisp>15e-5?this.radius:0);const h=this.triById.get(this.hit.tri.id);return h?this.uniforms.uTravel.value.copy(h.ka.delta).multiplyScalar(this.hit.bary.x).addScaledVector(h.kb.delta,this.hit.bary.y).addScaledVector(h.kc.delta,this.hit.bary.z):this.uniforms.uTravel.value.setScalar(0),!0}dispose(){const e=this.posAttr.array,t=this.normAttr.array,n=this.strainAttr.array,s=this.liftAttr.array;for(const r of this.nodes)for(const o of r.vertexIds){const a=o*3;e[a]=this.surface.rest[o].x,e[a+1]=this.surface.rest[o].y,e[a+2]=this.surface.rest[o].z,t[a]=this.origNorm[a],t[a+1]=this.origNorm[a+1],t[a+2]=this.origNorm[a+2];const c=o*2;n[c]=0,n[c+1]=0,s[o]=0}this.posAttr.needsUpdate=!0,this.normAttr.needsUpdate=!0,this.strainAttr.needsUpdate=!0,this.liftAttr.needsUpdate=!0,this.uniforms.uGrip.value.setScalar(0),this.uniforms.uTravel.value.setScalar(0)}}const $t=C;function Kl(i,e,t){return Er(t,e.tri.ids.map(n=>i.getVertexPosition(n,new $t)),e.bary)}const Yd=new WeakMap;function tb(i,e){if(!i.visible||!["foot_l","foot_r"].some(F=>e.ray.distanceSqToPoint(new $t().setFromMatrixPosition(i.skeleton.getBoneByName(F).matrixWorld))<.32**2)||!e.layers.test(i.layers))return null;const{origin:t,direction:n}=e.ray,s=(Math.abs(n.y)<.9?new $t(0,1,0):new $t(1,0,0)).cross(n).normalize(),r=new $t().crossVectors(n,s),o=i.geometry,a=o.index,{aRestPos:c,aRestNormal:l,uv:u}=o.attributes;let h=Yd.get(o);h||(h={xyz:new Float64Array(3*c.count),seen:new Uint8Array(c.count)},Yd.set(o,h));const{xyz:d,seen:f}=h,g=new $t;f.fill(0);function v(F){const B=a.getX(F),H=B*3;return f[B]||(i.getVertexPosition(B,g).applyMatrix4(i.matrixWorld).sub(t),d[H]=g.dot(s),d[H+1]=g.dot(r),d[H+2]=g.dot(n),f[B]=1),H}const{start:m,count:p}=o.drawRange,x=Math.min(a.count,m+p),b=i.material.side,y=new $t;let w=-1,S=e.far;for(let F=m;F<x;F+=3){const B=v(F),H=v(F+1),V=v(F+2),U=d[H]*d[V+1]-d[H+1]*d[V],X=d[V]*d[B+1]-d[V+1]*d[B],G=d[B]*d[H+1]-d[B+1]*d[H],Y=U+X+G;if(Math.abs(Y)<1e-16||b===ei&&Y>0||b===pn&&Y<0)continue;const te=U/Y,re=X/Y,he=G/Y;if(Math.min(te,re,he)<-1e-7)continue;const ne=te*d[B+2]+re*d[H+2]+he*d[V+2];ne<e.near||ne>=S||(w=F,S=ne,y.set(Math.max(0,te),Math.max(0,re),Math.max(0,he)))}if(w<0)return null;y.divideScalar(y.x+y.y+y.z);const T=[a.getX(w),a.getX(w+1),a.getX(w+2)],E=T.map(F=>new $t().fromBufferAttribute(c,F)),_=new Me;if(u)for(let F=0;F<3;F++){const B=y.getComponent(F);_.x+=u.getX(T[F])*B,_.y+=u.getY(T[F])*B}const M=Er(new $t,E,y),A=Er(new $t,T.map(F=>new $t().fromBufferAttribute(l,F)),y).normalize(),P=w/3;return{foot:!0,tri:{ids:T,p:E,id:P,side:Math.sign(M.x),bounds:new Qt().setFromPoints(E)},bary:y,bind:M,anchorRest:M,normalRest:A,pointWorld:e.ray.at(S,g),uv:_,faceIndex:P}}function nb(i,e){const t=i.clone().sub(e.anchor.bind);return i.x*e.anchor.bind.x>0&&t.lengthSq()+3*t.dot(e.normal)**2<e.radius**2}class ib{constructor(e,t,n,s,r){this.mesh=e,this.hit=t,this.u=n;const{aRestPos:o,aRestNormal:a,_fade:c}=e.geometry.attributes;this.limit=r*s/.175,this.radius=.061*s/.175;const l=new $t,u=new $t;for(let h=0;h<o.count;h++){l.fromBufferAttribute(o,h);const d=c?.033*c.getX(h):s-l.y;if(l.x*t.bind.x<=0||d<.001)continue;l.sub(t.bind);const f=l.length()/this.radius;if(f>=1)continue;u.fromBufferAttribute(a,h);const g=xt(-.25,.55,u.dot(t.normalRest)),v=xt(.001,.033,d),m=(1-f*f)**3*v*g/(1+5*f*f);if(m<1e-6)continue;const p=l.clone().multiplyScalar(-m*(6/(1-f*f)+10/(1+5*f*f))/this.radius**2),x=(d-.001)/.032;!c&&x<1&&(p.y-=6*x*(1-x)/.032*m/v),this.nodes.push({i:h,weight:m,gradient:p})}}mesh;hit;u;held=!0;tension=0;maxDisp=0;maxLift=0;maxStrain=0;offset=new $t;target=new $t;velocity=new $t;nodes=[];radius;limit;drag(e){const{skinIndex:t,skinWeight:n}=this.mesh.geometry.attributes,{skeleton:s,bindMatrixInverse:r,bindMatrix:o}=this.mesh,a=new je,c=new je;c.elements.fill(0),this.hit.tri.ids.forEach((d,f)=>{for(let g=0;g<4;g++){const v=this.hit.bary.getComponent(f)*n.getComponent(d,g);if(!v)continue;const m=t.getComponent(d,g);a.multiplyMatrices(s.bones[m].matrixWorld,s.boneInverses[m]);for(let p=0;p<16;p++)c.elements[p]+=v*a.elements[p]}}),c.premultiply(r).multiply(o);const l=e.clone().applyMatrix3(new et().setFromMatrix4(c).invert());this.tension=l.length()/this.limit;const u=this.hit.normalRest,h=l.dot(u);return this.target.copy(l).addScaledVector(u,-h).multiplyScalar(.48),this.target.addScaledVector(u,.62*l.length()+.23*Math.max(0,h)).multiplyScalar(1/Math.sqrt(1+.76*this.tension**2)),this.tension>=1}tear(e){return{foot:!0,anchor:this.hit,normal:this.hit.normalRest,seed:e,radius:this.radius*(.305+.045*Math.min(1,this.tension-1))}}release(){this.held=!1,this.target.setScalar(0),this.tension=0}tick(e){const t=this.held?54:32,n=this.offset.clone().sub(this.target),s=this.velocity.clone().addScaledVector(n,t).multiplyScalar(e);return this.velocity.addScaledVector(s,-t).multiplyScalar(Math.exp(-t*e)),this.offset.copy(n).add(s).multiplyScalar(Math.exp(-t*e)).add(this.target),!this.held&&this.offset.lengthSq()<1e-9&&this.velocity.lengthSq()<1e-5?!1:(this.write(),!0)}write(){const{position:e,normal:t,aRestPos:n,aRestNormal:s,aStrain:r,aLift:o}=this.mesh.geometry.attributes,a=new $t,c=new $t,l=new $t;this.maxDisp=this.maxLift=this.maxStrain=0;for(const{i:u,weight:h,gradient:d}of this.nodes){a.fromBufferAttribute(n,u),c.fromBufferAttribute(s,u),l.copy(this.offset).multiplyScalar(h);const f=Math.max(0,l.dot(c));l.addScaledVector(c,f-l.dot(c)),a.add(l),e.setXYZ(u,a.x,a.y,a.z),this.maxDisp=Math.max(this.maxDisp,l.length()),a.copy(c).multiplyScalar(Math.max(.28,1+d.dot(this.offset))).addScaledVector(d,-this.offset.dot(c)).normalize(),t.setXYZ(u,a.x,a.y,a.z),o.setX(u,f),r.setXY(u,Math.min(1,l.length()/this.limit*1.45+.38*d.length()*this.offset.length()),Ae.clamp(d.dot(this.offset)*.36,-.45,.45)),this.maxLift=Math.max(this.maxLift,o.getX(u)),this.maxStrain=Math.max(this.maxStrain,r.getX(u))}e.needsUpdate=t.needsUpdate=o.needsUpdate=r.needsUpdate=!0,this.u.uGrip.value.set(...this.hit.bind.toArray(),this.maxDisp?this.radius:0),this.u.uTravel.value.copy(this.offset)}dispose(){this.offset.setScalar(0),this.write(),this.u.uGrip.value.setScalar(0)}}const Yn=C;function nu(i,e,t){const n=i.uHemOffset.value,s=i.uHemGrip.value,r=e*s.y>0?1-xt(0,.34,Math.abs(tu(t-s.x))):0;return i.uHemTop.value+(e<0?n.x:n.y)+s.z*r}function iu(i){return .028+.026*xt(0,.16,i)+.02*xt(.12,.45,i)}function Tp(i,e){const t=Math.max(0,i-e);return Math.min(i,e)-Ae.lerp(.12,iu(t),xt(0,.22,t))}function Ep(i,e,t){if(t<0||t===e)return i;if(i>=t)return e+(i-t);const n=Tp(e,t);if(i<=n)return i;const s=(i-n)/(t-n);return e>t?i+(e-t)*s*s:n+(e-n)*s}function sb(i,e,t){if(t<0||t===e)return i;if(i>=e)return t+(i-e);const n=Tp(e,t);if(i<=n)return i;const s=t-n,r=i-n;return e<=t?n+r*s/(e-n):n+2*r/(1+Math.sqrt(1+4*(e-t)*r/(s*s)))}function Ap(i,e,t){return e-t<=.004||i>t?0:xt(.004,.065,e-t)*(1-xt(.58,1,(t-i)/iu(e-t)))}function Ba(i,e,t,n=!1){const s=e.uHemTop.value;if(!s)return t;const r=t.bind,o=i.u(r),a=nu(e,r.x,o),c=sb(r.y,s,a);return c>a||n&&(a-c<.002||Ap(c,s,a)>.45)?null:c===r.y?t:i.project(r.x,o,c)}function rb(i){return new rn({uniforms:{heightPx:{value:1},age:i.uKnitBreak,visibility:i.uDamage,key:i.uSilkKeyDirView,style:i.uHosieryStyle,sheen:i.uHosierySheen,dyeScale:i.uHosieryDye,yarnColor:i.uHosieryColor,originalLight:i.uOriginalLight,glossScale:i.uGlossScale},transparent:!0,side:Wn,depthWrite:!1,forceSinglePass:!0,vertexShader:`
      uniform float heightPx,visibility;
      uniform vec3 age,key;
      uniform vec4 style,sheen;
      uniform vec3 dyeScale;
      uniform vec4 yarnColor;
      uniform float glossScale, originalLight;
      attribute vec4 yarn;
      attribute vec3 travel, strandDirection;
      attribute vec2 ribbon;
      varying vec4 tint;
      varying float across;
      void main() {
        float localTime=age.x-(.025+.28*yarn.z);
        float show=smoothstep(-.08,-.035,localTime)*visibility;
        float snap=1.-smoothstep(0.,.075,localTime)
          -.19*smoothstep(.045,.085,localTime)*(1.-smoothstep(.085,.17,localTime))
          +.045*smoothstep(.12,.18,localTime)*(1.-smoothstep(.18,.25,localTime));
        vec3 n=normalize(normalMatrix*normal), t=normalize(normalMatrix*strandDirection);
        vec3 p=(modelViewMatrix*vec4(position,1.)).xyz;
        vec3 v=normalize(-p), L=normalize(key);
        float pixel=abs(p.z)*2./(heightPx*abs(projectionMatrix[1][1]));
        float thickness=yarn.x*style.w, clearance=yarn.y;
        float radius=max(thickness+.52*pixel,1.18*pixel);
        float light=clamp(.5+.5*dot(n,L),0.,1.);
        across=ribbon.x;
        float paleShadow=max(originalLight,smoothstep(.26,.62,dot(yarnColor.rgb,vec3(.213,.715,.072)))*yarnColor.w);
        if(ribbon.y<0.) {
          float lift=max(0.,dot(mat3(modelViewMatrix)*travel,n));
          float castClearance=min(clearance+lift,.0028);
          float spread=thickness+.00048+.36*castClearance;
          radius=max(radius,spread);
          float liftFade=1.-smoothstep(.0012,.0060,lift);
          p+=n*.00028-(L-n*dot(n,L))*.65*castClearance;
          vec3 shadowCol=mix(vec3(.028,.009,.018),vec3(.30,.20,.19),paleShadow);
          float shadowCap=mix(.44,.13,paleShadow);
          tint=vec4(shadowCol,show*liftFade*min(shadowCap,mix(1.35,.48,paleShadow)*thickness/radius)*(.55+.45*light));
        } else {
          p+=n*clearance+mat3(modelViewMatrix)*travel*snap;
          vec3 h=normalize(v+L);
          float glint=pow(max(0.,1.-abs(dot(h,t))),5.)*pow(max(0.,dot(n,h)),6.);
          vec3 dye=mix(vec3(.009,.004,.011),vec3(.045,.024,.031),light)*dyeScale;
          if(yarnColor.w>0.) dye=mix(dye,yarnColor.rgb*(.46+.54*light),yarnColor.w);
          if(originalLight>.5) dye=yarnColor.rgb*(.68+.40*light)+vec3(.07,.09,.13)*glint*glossScale;
          dye+=(vec3(.077,.052,.065)*glint*sheen.z+vec3(.45,.43,.52)*sheen.y*glint)*glossScale;
          tint=vec4(dye*yarn.w,show*min(1.,1.75*thickness/radius)*(1.-.7*style.x));
        }
        p+=normalize(cross(v,t)+vec3(1e-8))*((2.*across-1.)*radius);
        gl_Position=projectionMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec4 tint;
      varying float across;
      void main() {
        gl_FragColor=vec4(tint.rgb,tint.a*(1.-abs(2.*across-1.)));
      }`})}class ob{constructor(e,t,n,s){this.surface=e,this.uniforms=t;const r=rb(t);this.object=new Xt(this.geometry,r),this.object.name="TornYarn",this.object.frustumCulled=!1,this.object.renderOrder=5,this.object.onBeforeRender=h=>{r.uniforms.heightPx.value=h.getDrawingBufferSize(this.height).y};for(const h of n)this.build(h,n,s&&h===n[n.length-1]);const o=[],a=[],c=[],l=[];let u=0;for(const{path:h,fresh:d}of this.paths)for(let f=0;f<h.length;f++){const g=h[f];for(let v=0;v<2;v++){for(let p=0;p<2;p++)c.push(g.thickness,g.clearance,d?g.delay:-2,g.brightness),l.push(p,v*2-1);const m=u+v*2;f>0&&(v?o:a).push(m-4,m,m-3,m-3,m,m+1)}u+=4}this.geometry.setAttribute("yarn",new it(c,4)),this.geometry.setAttribute("ribbon",new it(l,2)),this.geometry.setIndex(a.concat(o)),this.fullIndex=this.geometry.index.clone();for(const h of["position","normal","travel","strandDirection"])this.geometry.setAttribute(h,new wt(new Float32Array(u*3),3).setUsage(Ls));e.mesh.add(this.object)}surface;uniforms;paths=[];geometry=new Ht;object;tmp=new Yn;kick=new Yn;tangent=new Yn;join=new Yn;height=new Me;lastTop=0;lastOffset=new Me;lastGrip=new tt;fullIndex;hiddenRoots=0;bridges=0;ends=0;get strands(){return this.paths.length}build(e,t,n){const{side:s,u:r,circumference:o,seed:a}=e,c=(d,f)=>this.surface.project(s,r+d/o,e.anchor.bind.y+f),l=d=>t.some(f=>f!==e&&f.contains(d.bind,this.surface.u(d.bind))),u=(d,f="lip")=>{d.length>1&&this.paths.push({path:d,fresh:n,kind:f})};for(const d of[-1,1]){let f=[];for(let g=0;g<=152;g++){const v=Math.sin(Math.PI*(g/152-.5)),m=e.tip(v)*v,p=c(e.border(m,d),m);if(!p||l(p)){u(f),f=[];continue}const x=.36+.32*Math.sin(221*m+e.phase*d)+.32*Vt(Math.floor(g/3),d+a),b=1-xt(.58,.96,Math.abs(v));f.push({sample:p,thickness:(8e-5+56e-5*x*x)*(.18+.82*b),clearance:48e-5+85e-5*x,delay:.17+.63*Math.abs(v)+.13*x,brightness:.72+.27*x,recoil:.004*x,t:0,point:new Yn,contact:new Yn,normal:new Yn})}u(f)}const h=(d,f,g,v,m,p,x,b)=>{const y=Vt(d,a+21),w=Vt(d,a+43),S=b?1:Math.min(.49,(.002+.022*y*y)/Math.max(.004,Math.abs(v-f))),T=b?28:18,E=Math.sign(v-f),_=[];for(let M=0;M<=T;M++){const A=M/T,P=b?4*A*(1-A):A*A,L=Math.sin(A*(5+7*w)+d)*P,F=b?.25+.65*y:1;let B=f+(v-f)*S*A,H=g+(m-g)*S*A-P*(6e-4+.005*w)*F+.0013*L*F;if(!b){const U=Math.max(0,(A-.54)/.46),X=U*(2.4+2.7*y);B-=E*A*A*A*(.001+.004*w+.0012*L),H+=P*(w-.38)*.016,B+=E*.0024*U*Math.sin(X),H+=(w>.5?1:-1)*.0016*U*(1-Math.cos(X))}const V=c(B,H);if(!V)return;if((!M||b&&M===T)&&l(V)){this.hiddenRoots++;return}_.push({sample:V,thickness:(75e-6+105e-6*w)*(b?1:1-.83*A),clearance:36e-5+P*(55e-5+.0019*y),delay:x,brightness:.56+.36*w,recoil:b?P*.007:0,join:b?void 0:p,t:A,point:new Yn,contact:new Yn,normal:new Yn})}b?this.bridges++:this.ends++,u(_,b?"bridge":"end")};for(let d=0;d<59;d++){const f=d>=48;if(f?d!==50&&d!==51&&d!==55&&Vt(d,a+307)>.86-.64*e.strength:Vt(Math.floor(d/2),a+211)>.46+.5*e.strength)continue;const g=Vt(d,a+73),v=Vt(d,a+4),m=Vt(Math.floor(d/4),a+12),p=(Math.floor(d/4)+.16+.62*m+.052*(d%4)+.038*g)/12,x=f?d%5===0?.98*(g-.5):(d%2===0?1:-1)*(.62+.34*g):-.96+1.92*p,b=e.tip(x)*x,y=Ae.clamp(b+(v-.5)*.011+e.lean*.025,-.98*e.lower,.98*e.upper),w=e.border(b,-1),S=e.border(y,1),T=.31+.38*g,E=c(w+(S-w)*T,b+(y-b)*T);if(!E)continue;const _=.1+.56*Math.abs(x)+.3*v;h(d,w,b,S,y,E,_,f),f||h(d+127,S,y,w,b,E,_,!1)}}refit(){const{uHemTop:e,uHemOffset:t,uHemGrip:n}=this.uniforms;if(this.lastTop===e.value&&this.lastOffset.equals(t.value)&&this.lastGrip.equals(n.value))return;this.lastTop=e.value,this.lastOffset.copy(t.value),this.lastGrip.copy(n.value);const s=this.geometry.index;let r=0,o=0;for(const{path:a,kind:c}of this.paths){for(const u of a)u.worn=Ba(this.surface,this.uniforms,u.sample,!0);let l=c!=="bridge"||a.every(u=>u.worn);for(let u=1;u<a.length;u++,r+=6)if(c==="end"&&!a[u-1].worn&&(l=!1),!(!l||!a[u-1].worn||!a[u].worn))for(let h=0;h<6;h++){const d=this.fullIndex.getX(r+h);s.setX(o,d),s.setX(o+this.fullIndex.count/2,d+2),o++}}s.array.copyWithin(o,this.fullIndex.count/2,this.fullIndex.count/2+o),s.needsUpdate=!0,this.geometry.setDrawRange(0,o*2)}update(e){this.refit();const{position:t,normal:n,travel:s,strandDirection:r}=this.geometry.attributes;let o=0;for(const{path:a,fresh:c}of this.paths){for(const l of a){const u=l.worn??l.sample;this.surface.pose(u,l.contact,l.normal),l.point.copy(l.contact),e&&l.point.add(e.offsetAt(u,this.tmp))}if(c&&a[0].join){const l=Ba(this.surface,this.uniforms,a[0].join,!0)??a[0].worn??a[0].sample;this.surface.pose(l,this.join),e&&this.join.add(e.offsetAt(l,this.tmp))}for(let l=0;l<a.length;l++){const u=a[l],h=u.point,d=u.normal,f=this.tangent.subVectors(a[Math.min(l+1,a.length-1)].point,a[Math.max(0,l-1)].point).normalize();f.lengthSq()||f.set(0,1,0);const g=this.tmp.subVectors(a[Math.min(l+1,a.length-1)].contact,a[Math.max(0,l-1)].contact).normalize();g.lengthSq()||g.copy(f);const v=this.kick.copy(d).multiplyScalar(u.recoil);c&&u.join&&v.lerpVectors(a[0].point,this.join,u.t).sub(h).addScaledVector(d,u.t*.004);for(let m=0;m<4;m++,o++){const p=m<2?u.contact:h,x=m<2?g:f;t.setXYZ(o,p.x,p.y,p.z),n.setXYZ(o,d.x,d.y,d.z),r.setXYZ(o,x.x,x.y,x.z),m<2?s.setXYZ(o,h.x-u.contact.x,h.y-u.contact.y,h.z-u.contact.z):s.setXYZ(o,v.x,v.y,v.z)}}}t.needsUpdate=n.needsUpdate=s.needsUpdate=r.needsUpdate=!0}rootError(){const e=this.geometry.attributes.position;let t=0,n=0;const s=new Yn,r=new Yn;for(const{path:o}of this.paths){const{tri:a,bary:c}=o[0].worn??o[0].sample;r.setScalar(0),a.ids.forEach((l,u)=>r.addScaledVector(this.surface.mesh.getVertexPosition(l,s),c.getComponent(u))),n=Math.max(n,r.distanceTo(s.fromBufferAttribute(e,t+2))),t+=4*o.length}return n}dispose(){this.object.removeFromParent(),this.geometry.dispose(),this.object.material.dispose()}}const un={original:{label:"原版实机",category:"full",swatch:"#39333d",pattern:0,hemTop:0,defaultGloss:.35,style:[0,1,1,1],sheen:[.72,0,1,0],dye:[1,1,1],trim:[1,1,1],tintMix:0},sheer20:{label:"20D 超薄透肉",category:"full",swatch:"#917973",pattern:0,hemTop:0,defaultGloss:.42,style:[.35,1.14,1.22,.67],sheen:[.58,.009,.54,.004],dye:[.78,.79,.86],trim:[1,1,1],tintMix:0},glossy40:{label:"40D 微闪包芯丝",category:"full",swatch:"linear-gradient(115deg,#211d28,#605563,#231f2b)",pattern:0,hemTop:0,defaultGloss:.52,style:[0,.57,.86,.95],sheen:[.61,.012,1.35,.009],dye:[.54,.56,.68],trim:[1,1,1],tintMix:0},velvet80:{label:"80D 哑光天鹅绒",category:"full",swatch:"#211e27",pattern:0,hemTop:0,defaultGloss:.12,style:[0,.047,.26,1.4],sheen:[.98,.001,.075,.008],dye:[.66,.69,.78],trim:[1,1,1],tintMix:0},pearlWhite:{label:"珍珠白丝",category:"full",swatch:"#eee9e0",pattern:0,hemTop:0,defaultGloss:.53,style:[.15,.84,.72,.85],sheen:[.59,.043,1.05,.025],dye:[.84,.82,.79],trim:[.9,.96,1],tintMix:1},nudeSilk:{label:"自然肤丝",category:"full",swatch:"#dcb59d",pattern:0,hemTop:0,defaultGloss:.39,style:[.53,1.25,.61,.56],sheen:[.65,.014,.46,.006],dye:[.71,.47,.35],trim:[1,.91,.85],tintMix:1},smokeGrad:{label:"烟灰渐变",category:"full",swatch:"linear-gradient(#918b95,#24212c)",pattern:1,hemTop:0,defaultGloss:.32,style:[.09,.63,.84,1],sheen:[.64,.041,.78,.012],dye:[.014,.013,.02],trim:[.205,.197,.218],tintMix:.94},amethyst:{label:"紫晶丝缎",category:"full",swatch:"linear-gradient(115deg,#30114f,#8756aa,#351358)",pattern:0,hemTop:0,defaultGloss:.74,style:[.015,.32,.8,1],sheen:[.29,.17,1.45,.025],dye:[.116,.026,.237],trim:[.81,.65,1],tintMix:.98},floralLace:{label:"花卉蕾丝",category:"full",swatch:"#482b41",pattern:2,hemTop:0,defaultGloss:.36,style:[.38,1.25,1.16,.87],sheen:[.54,.042,.88,.01],dye:[.028,.012,.026],trim:[.012,.004,.014],tintMix:.91},diamond:{label:"菱格提花",category:"full",swatch:"#514957",pattern:3,hemTop:0,defaultGloss:.41,style:[.22,.98,1,.96],sheen:[.49,.064,1.14,.013],dye:[.039,.033,.046],trim:[.012,.009,.018],tintMix:.9},fishnet:{label:"细网渔网",category:"full",swatch:"#30252d",pattern:4,hemTop:0,defaultGloss:.28,style:[0,.2,.43,1.22],sheen:[.64,.023,.64,.008],dye:[.012,.008,.013],trim:[.027,.021,.032],tintMix:1},thighHighLace:{label:"蕾丝过膝",category:"thighHigh",swatch:"#382837",pattern:5,hemTop:.635,defaultGloss:.37,style:[.24,1.05,1.05,.89],sheen:[.52,.048,1.05,.011],dye:[.019,.014,.021],trim:[.009,.004,.012],tintMix:.83},thighHighStripe:{label:"双线过膝",category:"thighHigh",swatch:"linear-gradient(#282630 15%,#fff4de 15% 23%,#282630 23% 33%,#fff4de 33% 41%,#282630 41%)",pattern:6,hemTop:.635,defaultGloss:.26,style:[.035,.45,.72,1.18],sheen:[.72,.021,.55,.014],dye:[.021,.02,.027],trim:[.87,.81,.69],tintMix:1},thighHighSatin:{label:"曜黑过膝",category:"thighHigh",swatch:"linear-gradient(110deg,#100e17,#524e62,#15121d)",pattern:7,hemTop:.635,defaultGloss:.72,style:[.06,.54,.71,1.03],sheen:[.29,.119,1.35,.019],dye:[.012,.01,.019],trim:[.005,.004,.009],tintMix:.94},cottonAnkle:{label:"奶油棉短袜",category:"ankle",swatch:"linear-gradient(130deg,#fbf6ec,#e4d9c8 65%,#ebdfcf)",pattern:8,hemTop:.29,defaultGloss:.08,style:[0,.018,.2,1.45],sheen:[.9,.009,.065,.032],dye:[.85,.784,.67],trim:[.68,.59,.47],tintMix:1}},Rp={plain:0,gradient:1,floral:2,diamond:3,fishnet:4},Cp={lace:1,stripe:2,satin:3,rib:4,flat:5},Ha={jersey:[0,"平针"],terry:[1,"毛圈"],honeycomb:[2,"蜂巢"],marl:[3,"混色"],rib:[4,"罗纹"]},Pp={original:un.original,matte:un.velvet80,shimmer:un.glossy40,silk:{sheen:[.23,.25,1.52,.022],defaultGloss:.74},cotton:un.cottonAnkle},za={original:["原版","#39333d"],black:["黑色","#17141c"],pearlWhite:["珍珠白","#eee9e0"],nude:["自然肤","#dcb59d"],smoke:["烟灰","#635e69"],burgundy:["酒红","#791d38"],amethyst:["紫晶","#602c86"]},yn={denier:40,colorId:"original",customHex:"#4a1d32",weave:"plain",finish:"original",length:"full",cuff:"lace",cotton:"jersey"},mo={original:yn,sheer20:{...yn,denier:20,colorId:"black"},glossy40:{...yn,colorId:"black",finish:"shimmer"},velvet80:{...yn,denier:80,colorId:"black",finish:"matte"},pearlWhite:{...yn,colorId:"pearlWhite",finish:"shimmer"},nudeSilk:{...yn,denier:10,colorId:"nude"},smokeGrad:{...yn,colorId:"smoke",weave:"gradient"},amethyst:{...yn,colorId:"amethyst",finish:"silk"},floralLace:{...yn,denier:20,colorId:"burgundy",weave:"floral"},diamond:{...yn,colorId:"smoke",weave:"diamond"},fishnet:{...yn,colorId:"black",weave:"fishnet"},cottonAnkle:{...yn,denier:100,colorId:"custom",customHex:"#ede5d6",finish:"cotton",length:"ankle",cuff:"flat"},thighHighLace:{...yn,colorId:"black",length:"thighHigh"},thighHighStripe:{...yn,colorId:"black",length:"thighHigh",cuff:"stripe",finish:"matte"},thighHighSatin:{...yn,colorId:"black",length:"thighHigh",cuff:"satin",finish:"silk"}},Dp=["original","cottonAnkle","sheer20","thighHighLace","pearlWhite","fishnet"];function Lp(i){const e={...yn,...i};if(!Number.isFinite(e.denier)||!/^#[0-9a-f]{6}$/i.test(e.customHex)||e.colorId!=="custom"&&!Object.hasOwn(za,e.colorId)||!Object.hasOwn(Rp,e.weave)||!Object.hasOwn(Pp,e.finish)||!Object.hasOwn(Ha,e.cotton)||!Object.hasOwn(Cp,e.cuff)||!["full","thighHigh","ankle"].includes(e.length))throw new RangeError("无效的丝袜配置");return e.denier=Ae.clamp(e.denier,10,120),e}function $d(i){const e=Lp(i),t=e.length!=="full",n=Rp[e.weave],s=!t&&!n&&e.denier===40&&e.colorId==="original"&&e.finish==="original";if(s)return{...un.original,cuff:0,calibrated:s};const r=e.denier/40,o=e.finish==="cotton"?[0,.045/Math.max(.65,r),.2,1.24+r*.08]:[.7*Math.max(0,1-r),Math.exp((1-r)*(r<1?.3:2.9)),Math.pow(1.45,1-r),Math.sqrt(r)],{sheen:a,defaultGloss:c}=Pp[e.finish],l=e.colorId==="custom"?e.customHex:za[e.colorId][1],u=new He().setHex(parseInt(l.slice(1),16),Ut),h=e.colorId==="original",d=h?[1,1,1]:[u.r,u.g,u.b];e.cuff==="rib"?u.multiplyScalar(.78):e.cuff==="flat"?u.multiplyScalar(.84):u.lerp(new He(1,.92,.88),.24);const f=[u.r,u.g,u.b];return{calibrated:s,style:o,sheen:a,defaultGloss:c,dye:d,trim:f,tintMix:h?0:1,pattern:n,cuff:t?Cp[e.cuff]:0,hemTop:e.length==="ankle"?.29:t?.635:0}}const yt=512,Xr=38,jr=46,Gn=Math.PI*2,us=i=>Math.min(1,Math.max(0,i)),xn=i=>Math.round(255*us(i));function Va(i,e){const t=new gs(i,yt,yt,fn,ti);return t.name=e,t.wrapS=t.wrapT=Pi,t.minFilter=fi,t.magFilter=dn,t.generateMipmaps=!0,t.anisotropy=8,t.colorSpace=Ti,t.needsUpdate=!0,t}function ab(){const i=yt*yt,e=new Uint8Array(4*i),t=new Uint8Array(4*i),n=new Float32Array(i),s=new Float32Array(i).fill(4),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),c=new Float32Array(i),l=new Uint8Array(i).fill(128);let u=273;const h=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,d=yt/Xr,f=yt/jr;for(let m=0;m<jr;m++)for(let p=0;p<Xr;p++){const x=Gn*h(),b=.27*Math.sin(x),y=.17*Math.cos(2*x),w=.134+.008*Math.sin(Gn*(p*3/Xr+m/jr))+.014*(h()-.5),S=.075*(h()-.5),T=.36+.048*(h()-.5),E=.094+.03*(h()-.5);for(const _ of[-1,1]){let M=function(L,F,B,H,V,U,X){const G=A,Y=P;for(let te=1;te<=8;te++){const re=te/8,he=1-re,ne=G*he**3+3*he*re*(he*(p+_*L+S)+re*(p+_*B+S))+re**3*(p+_*V+S),I=Y*he**3+3*he*re*(he*(m+F)+re*(m+H))+re**3*(m+U),O=ne-A,ie=I-P,me=1/(O*O+ie*ie),Z=we=>X===1?1:1-.55*Math.sin((X===0?1-we:we)*Math.PI/2)**2,$=Z(re-.125),Te=Z(re)-$,k=Math.floor((Math.min(A,ne)-.33)*d),ke=(Math.max(A,ne)+.33)*d,Se=Math.floor((Math.min(P,I)-.33)*f),Re=(Math.max(P,I)+.33)*f;for(let we=Se;we<Re;we++)for(let Ye=k;Ye<ke;Ye++){const ye=(Ye+.5)/d-A,Ge=(we+.5)/f-P,gt=us((ye*O+Ge*ie)*me),ft=ye-gt*O,N=Ge-gt*ie,R=(ft*ft+N*N)/(w*w),q=(we&yt-1)*yt+(Ye&yt-1);if(s[q]=Math.min(s[q],R),R>=1)continue;const oe=$+gt*Te,fe=Math.sqrt(1-R),se=oe*fe;if(X!==1&&(c[q]=Math.max(c[q],(1-oe)*se)),se<=n[q])continue;n[q]=se;const Ue=oe*oe/(se*w*w),xe=gt>0&&gt<1?Te*me*fe:0;r[q]=(O*xe-ft*Ue)*Xr,o[q]=(ie*xe-N*Ue)*jr;const ze=(N*O-ft*ie)*Math.sqrt(me)/w,We=X+(te-1+gt)/8;a[q]=.3*Math.sin(x+3.2*ze+3*We)+.16*Math.cos(7*ze-5*We),l[q]=xn(.5+fe*(b+_*y+.23*a[q]))}A=ne,P=I}},A=p+_*.5,P=m-.085;M(.29,-.085,E-.035,-.05,E,.12,0),M(E+.045,.34,T,.67,T,.85,1),M(T,1.07,.2,1.155,0,1.155,2)}}const g=new tt(0,0,0,0),v=new tt(0,0,0,0);for(let m=0;m<i;m++){const p=(m%yt+.5)/yt,x=(Math.floor(m/yt)+.5)/yt,b=h(),y=m*4;e[y]=xn(n[m]),e[y+1]=xn(.5+a[m]+.28*(b-.5)),e[y+2]=xn(.5+.17*Math.sin(Gn*(3*p+x))*Math.cos(Gn*(p-4*x))+.13*Math.sin(Gn*(9*p-7*x))+.09*Math.cos(Gn*(17*p+11*x))+.12*(h()-.5)),e[y+3]=xn(b);const w=-.095*r[m]/Xr,S=-.095*o[m]/jr,T=.5/Math.hypot(w,S,1);t[y]=xn(.5+w*T),t[y+1]=xn(.5+S*T),t[y+2]=xn(1-.86*c[m]-.16*Math.sin(Math.PI*n[m]));const E=us(Math.sqrt(s[m])/1.62);t[y+3]=xn(E*E*(3-2*E)),g.x+=e[y],g.y+=e[y+1],g.z+=e[y+2],g.w+=e[y+3],v.x+=t[y],v.y+=t[y+1],v.z+=t[y+2],v.w+=t[y+3]}return g.multiplyScalar(1/(255*i)),v.multiplyScalar(1/(255*i)),{fiberTex:Va(e,"Jersey fiber"),fiberNormalTex:Va(t,"Jersey relief"),fiberMean:g,normalMean:v,fibreDye:l}}let lb;function Ip(){return lb??=ab()}const Wt=i=>i-Math.round(i);let Yl;function cb(){if(Yl)return Yl;const i=new Uint8Array(yt*yt*4);let e=7421;const{fibreDye:t}=Ip(),n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=r=>r&yt-1;for(let r=0;r<yt;r++)for(let o=0;o<yt;o++){const a=10*(o+.5)/yt,c=6*(r+.5)/yt,l=Wt(a),u=Wt(c),h=Wt(a-.5),d=Wt(c-.5),f=l*l+3*u*u<h*h+3*d*d,g=Math.abs(f?l:h),v=Math.abs(f?u:d),m=.5-Math.max(g,.5*g+1.5*v),p=us(1-m/.23),x=(r*yt+o)*4;i[x+1]=xn(.12+.81*p*p*(3-2*p)+.055*(n()-.5)),i[x+2]=t[r*yt+o],i[x+3]=xn(.5+.19*Math.sin(Gn*(.5*c+a*.4)+2.3*Math.sin(Gn*(c*2-a*.5)))*Math.cos(Gn*(.7*a-3.5*c))+.17*Math.cos(Gn*(1.1*a+4*c))+.13*(n()-.5))}for(let r=0;r<56;r++)for(let o=0;o<45;o++){const a=(o+.5*(r%2)+.7*n())*yt/45,c=(r+.76*n())*yt/56,l=3.4+2.1*n(),u=4.5+2.3*n(),h=1.3*n()-.42,d=.69+.31*n();for(let f=-7;f<=10;f++)for(let g=-12;g<=12;g++){const v=Math.floor(a)+g,m=Math.floor(c)+f,p=(v+.5-a+(m+.5-c)*h)/l,x=(m+.5-c)/u,b=Math.sqrt(p*p+x*x)-.92,y=us(1-1.86*b*b),w=d*(.2+.8*us(.62+.63*x))*y*y,S=4*(s(m)*yt+s(v));i[S]=Math.max(i[S],xn(w))}}return Yl=Va(i,"Cotton loop, cell and slub")}function hn(i,e){const t=us((Math.abs(i)-e+.003)/.006);return 1-t*t*(3-2*t)}function Zd(i,e){i=Wt(i),e=Wt(e);const t=Math.sqrt(i*i+e*e);if(t>.27)return 0;const n=Math.atan2(e,i)+.32*t,s=.085+.17*(.5+.5*Math.cos(5*n))**.52,r=.063+.103*(.5+.5*Math.cos(5*n+2.65)),o=t<s?.23+.46*hn(Wt(37*t+1.9*Math.sin(5*n)),.16):0,a=Math.sqrt((t-.043)**2+.001*Math.sin(5*n)**2);return Math.max(hn(t-s,.008),.76*hn(t-.83*s,.004),hn(t-r,.006),o,hn(a,.01),hn(t,.024))}function hb(i,e){const t=Wt(i-.22*Math.sin(e*Gn)),n=Wt(2*e-.5),s=Wt(i-.5+.16*n),r=Math.sqrt(s*s+.24*n*n),o=Math.max(hn(Wt((i+e)*16),.095),hn(Wt((i-e)*16),.095));return Math.max(Zd(i,e),Zd(.5-i,e-.5),hn(t,.009),hn(Math.abs(t)-.024,.004),hn(r-.087,.006),hn(r-.062,.004),.19*o)}let $l;function ub(){if($l)return $l;const i=new Uint8Array(yt*yt*4);for(let e=0;e<yt;e++)for(let t=0;t<yt;t++){const n=(t+.5)/yt,s=(e+.5)/yt,r=4*(e*yt+t),o=Math.min(Math.abs(Wt(n+s)),Math.abs(Wt(n-s))),a=Math.floor(2*(n+s))+Math.floor(2*(n-s))&1,c=hn(Wt((n+(2*a-1)*s)*38),.22);i[r]=xn(hb(n,s)),i[r+1]=xn(Math.max(hn(o,.01),.62*hn(o-.036,.004),a*(.075+.12*c)));const l=Math.abs(Wt(n+s)),u=Math.abs(Wt(n-s)),h=us(1-Math.max(l,u)/.105),d=Math.abs(Wt(n+s+.009*Math.sin(Gn*(n-s)))),f=Math.abs(Wt(n-s-.009*Math.sin(Gn*(n+s))));i[r+2]=xn(hn(Math.min(d,f),.031+.036*h));const g=Wt(4*n+.5*(Math.floor(4*s)%2)),v=Wt(4*s-.5);i[r+3]=xn(hn(Math.sqrt(g*g+v*v),.115))}return $l=Va(i,"patternTex")}function Jd(i){const e=i.data.array.constructor,t=i.count,n=i.itemSize,s=i.normalized,r=new e(t*n);let o;i.isInstancedInterleavedBufferAttribute?o=new Na(r,n,s,i.meshPerAttribute):o=new wt(r,n,s);for(let a=0;a<t;a++)o.setX(a,i.getX(a)),n>=2&&o.setY(a,i.getY(a)),n>=3&&o.setZ(a,i.getZ(a)),n>=4&&o.setW(a,i.getW(a));return o}function db(i){const e=i.attributes,t=i.morphTargets,n=new Map;for(const s in e){const r=e[s];r.isInterleavedBufferAttribute&&(n.has(r)||n.set(r,Jd(r)),e[s]=n.get(r))}for(const s in t){const r=t[s];r.isInterleavedBufferAttribute&&(n.has(r)||n.set(r,Jd(r)),t[s]=n.get(r))}}function Qd(i,e){if(e===Zm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ih||e===Qf){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===ih)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const Zl=(()=>{const i=new Uint8Array([255,255,255,255]),e=new gs(i,1,1,fn);return e.needsUpdate=!0,e})(),Be={keyDirView:{value:new C(.42,.55,.72).normalize()},keyDirWorld:{value:new C(.42,.55,.72).normalize()},headForward:{value:new C(0,0,1)},headRight:{value:new C(-1,0,0)},headUp:{value:new C(0,1,0)},headOrigin:{value:new C(0,1.51,0)},camDist:{value:2.6},softLight:{value:.72},backFill:{value:0},dummy:{value:Zl},hairShadowMap:{value:Zl},hairShadowMatrix:{value:new je},hasHairShadow:{value:0},hairShadowStrength:{value:.22},hatShadowMap:{value:Zl},hasHatShadow:{value:0},hatShadowStrength:{value:.16},keyLightColor:{value:new He(16774374).multiplyScalar(.58)}},oa=64;function oi(i){const e=new Uint8Array(oa);for(let n=0;n<oa;n++){const s=(n+.5)/oa;e[n]=Math.round(Ae.clamp(i(s),0,1)*255)}const t=new gs(e,oa,1,el);return t.minFilter=dn,t.magFilter=dn,t.wrapS=Xn,t.wrapT=Xn,t.generateMipmaps=!1,t.needsUpdate=!0,t}const kn=(i,e,t)=>{const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},fb={cloth:oi(i=>.46+.24*kn(.4,.5,i)+.22*kn(.52,.62,i)+.08*kn(.68,.8,i)),stockings:oi(i=>.52+.28*kn(.32,.54,i)+.2*kn(.56,.78,i)),face:oi(i=>.94+.06*kn(.25,.65,i)),skin:oi(i=>.8+.2*kn(.34,.62,i)),hair:oi(i=>.16+.36*kn(.28,.56,i)+.48*kn(.52,.92,i)),metal:oi(i=>.4+.3*kn(.38,.5,i)+.3*kn(.52,.65,i)),eye:oi(i=>.95+.05*kn(.2,.6,i)),irisRing:oi(i=>.95+.05*kn(.2,.6,i)),cornea:oi(()=>1),lashShadow:oi(()=>1),glass:oi(i=>.72+.28*kn(.35,.65,i))};function kp(i){return fb[i]}const pb={cloth:{rim:.22,rimPower:3.4,spec:.1,specColor:16773860,shininess:28},stockings:{rim:.14,rimPower:3,spec:.18,specColor:16771296,shininess:36},face:{rim:.018,rimPower:3.8,spec:0,specColor:16773864,shininess:20},skin:{rim:.025,rimPower:3.5,spec:.05,specColor:16773864,shininess:22},hair:{rim:.043,rimPower:3.2,spec:0,specColor:15591679,shininess:36},metal:{rim:.28,rimPower:2.6,spec:.78,specColor:16773332,shininess:56},eye:{rim:0,rimPower:4,spec:0,specColor:16777215,shininess:64},irisRing:{rim:0,rimPower:4,spec:0,specColor:16777215,shininess:64},cornea:{rim:0,rimPower:4,spec:0,specColor:16777215,shininess:90},lashShadow:{rim:0,rimPower:4,spec:0,specColor:16777215,shininess:16},glass:{rim:.24,rimPower:2.8,spec:.4,specColor:16777215,shininess:48}},mb=`
varying vec2 vGameUv;
varying vec2 vFaceSdfUv;
varying vec3 vGameTangent;
varying vec3 vWorldPos;
`,gb=`
varying vec2 vGameUv;
varying vec2 vFaceSdfUv;
varying vec3 vGameTangent;
varying vec3 vWorldPos;
uniform vec3 uKeyDirView;
uniform vec3 uKeyDirWorld;
uniform vec3 uHeadForward;
uniform vec3 uHeadRight;
uniform vec3 uHeadUp;
uniform vec3 uHeadOrigin;
uniform vec3 uKeyLightColor;
uniform float uStudioFill,uBackFill,uNoseV,uWideBrim;
uniform vec3 uRimLit;
uniform vec3 uRimShadow;
uniform float uRimStrength;
uniform float uRimPower;
uniform vec3 uSpecColor;
uniform float uSpecStrength;
uniform float uShininess;
uniform float uSat;
uniform float uBright;
uniform float uKindHair;
uniform float uKindFace;
uniform float uKindEye;
uniform float uKindCornea;
uniform sampler2D uAnisoMap;
uniform float uHasAniso;
uniform vec3 uKajiya1Inner;
uniform vec3 uKajiya1Edge;
uniform vec3 uKajiya2;
uniform float uKajiya1Strength;
uniform float uKajiya2Strength;
uniform float uKajiya1Shift;
uniform float uKajiya2Shift;
uniform sampler2D uSdfMap;
uniform float uHasSdf;
uniform float uSdfSmooth;
uniform vec3 uSdfDivLineColor;
uniform float uLipPivotV;
uniform float uLipSpecStrength;
uniform sampler2D uDynAoMap;
uniform float uHasDynAo;
uniform float uDynAoStrength;
uniform sampler2D uSdfSpecMap;
uniform float uHasSdfSpec;
uniform sampler2D uMatcapMap;
uniform float uHasMatcap;
uniform vec3 uMatcapColor;
uniform float uMatcapStrength;
uniform sampler2D uEmissiveMap;
uniform float uHasEmissive;
uniform vec3 uEmissiveColor;
uniform float uEmissiveScale;
uniform sampler2D uHairShadowMap;
uniform mat4 uHairShadowMatrix;
uniform float uHasHairShadow;
uniform float uHairShadowStrength;
uniform sampler2D uHatShadowMap;
uniform float uHasHatShadow;
uniform float uHatShadowStrength;
uniform sampler2D uJitter1Map;
uniform sampler2D uJitter2Map;
uniform sampler2D uHairLineMap;
uniform float uHasJitter1;
uniform float uHasJitter2;
uniform float uHasHairLine;
uniform vec3 uLinesColor;
uniform vec3 uScatterColor;
uniform float uHasScatter;
uniform float uScatterStrength;
uniform float uCausticStrength;
uniform float uEyeParallaxStrength;
`,vb=`
float sampleHairOcc(vec3 worldPos) {
  if (uHasHairShadow < 0.5) return 0.0;
  vec4 clip = uHairShadowMatrix * vec4(worldPos + uHeadUp * mix(.010,.004,uStudioFill), 1.0);
  if (clip.w <= 1e-5) return 0.0;
  vec3 ndc = clip.xyz / clip.w;
  vec2 uv = ndc.xy * 0.5 + 0.5;
  float depth = ndc.z * 0.5 + 0.5;
  if (uv.x <= 0.004 || uv.x >= 0.996 || uv.y <= 0.004 || uv.y >= 0.996 || depth >= 0.999) return 0.0;
  vec2 st = vec2(mix(.0030,.0046,uStudioFill));
  float occ = 0.0;
  occ += step(texture2D(uHairShadowMap, uv).r, depth - 0.0012);
  occ += step(texture2D(uHairShadowMap, uv + vec2(st.x, 0.0)).r, depth - 0.0012);
  occ += step(texture2D(uHairShadowMap, uv - vec2(st.x, 0.0)).r, depth - 0.0012);
  occ += step(texture2D(uHairShadowMap, uv + vec2(0.0, st.y)).r, depth - 0.0012);
  occ += step(texture2D(uHairShadowMap, uv - vec2(0.0, st.y)).r, depth - 0.0012);
  occ += step(texture2D(uHairShadowMap, uv + vec2(st.x, st.y) * 0.7).r, depth - 0.0012);
  occ += step(texture2D(uHairShadowMap, uv - vec2(st.x, st.y) * 0.7).r, depth - 0.0012);
  occ += step(texture2D(uHairShadowMap, uv + vec2(st.x, -st.y) * 0.7).r, depth - 0.0012);
  occ += step(texture2D(uHairShadowMap, uv + vec2(-st.x, st.y) * 0.7).r, depth - 0.0012);
  return occ / 9.0;
}

float sampleHatOcc(vec3 worldPos) {
  if (uHasHatShadow < 0.5) return 0.0;
  vec4 clip = uHairShadowMatrix * vec4(worldPos, 1.0);
  if (clip.w <= 1e-5) return 0.0;
  vec3 ndc = clip.xyz / clip.w;
  vec2 uv = ndc.xy * 0.5 + 0.5;
  float depth = ndc.z * 0.5 + 0.5;
  if (uv.x <= 0.004 || uv.x >= 0.996 || uv.y <= 0.004 || uv.y >= 0.996 || depth >= 0.999) return 0.0;
  vec2 st = vec2(0.0045);
  float occ = 0.0;
  occ += step(texture2D(uHatShadowMap, uv).r, depth - 0.0012);
  occ += step(texture2D(uHatShadowMap, uv + vec2(st.x, 0.0)).r, depth - 0.0012);
  occ += step(texture2D(uHatShadowMap, uv - vec2(st.x, 0.0)).r, depth - 0.0012);
  occ += step(texture2D(uHatShadowMap, uv + vec2(0.0, st.y)).r, depth - 0.0012);
  occ += step(texture2D(uHatShadowMap, uv - vec2(0.0, st.y)).r, depth - 0.0012);
  occ += step(texture2D(uHatShadowMap, uv + vec2(st.x, st.y) * 0.7).r, depth - 0.0012);
  occ += step(texture2D(uHatShadowMap, uv - vec2(st.x, st.y) * 0.7).r, depth - 0.0012);
  occ += step(texture2D(uHatShadowMap, uv + vec2(st.x, -st.y) * 0.7).r, depth - 0.0012);
  occ += step(texture2D(uHatShadowMap, uv + vec2(-st.x, st.y) * 0.7).r, depth - 0.0012);
  return occ / 9.0;
}
`,yb=`
#ifdef USE_MAP
  vec2 eyeMapUv = vMapUv;
  {
    vec3 eyeNv = normalize( vNormal );
    vec3 eyeViewPos = -vViewPosition;
    vec3 q0 = dFdx( eyeViewPos );
    vec3 q1 = dFdy( eyeViewPos );
    vec2 st0 = dFdx( vGameUv );
    vec2 st1 = dFdy( vGameUv );
    vec3 q1perp = cross( q1, eyeNv );
    vec3 q0perp = cross( eyeNv, q0 );
    vec3 eyeT = q1perp * st0.x + q0perp * st1.x;
    vec3 eyeB = q1perp * st0.y + q0perp * st1.y;
    float eyeInvMax = inversesqrt( max( dot( eyeT, eyeT ), dot( eyeB, eyeB ) ) + 1e-8 );
    eyeT *= eyeInvMax;
    eyeB *= eyeInvMax;
    vec2 eyeViewTS = vec2( dot( normalize( vViewPosition ), eyeT ), dot( normalize( vViewPosition ), eyeB ) );
    vec2 eyeOff = -eyeViewTS * uEyeParallaxStrength;
    float eyeOffLen = length( eyeOff );
    if ( eyeOffLen > 0.035 ) eyeOff *= 0.035 / eyeOffLen;
    eyeMapUv = clamp( vMapUv + eyeOff, vec2( 0.002 ), vec2( 0.998 ) );
  }
  diffuseColor *= texture2D( map, eyeMapUv );
#endif
`,xb=`
  {
    vec3 toonN = normalize(normal);
    vec3 toonV = normalize(vViewPosition);
    vec3 toonL = normalize(uKeyDirView);

    // 饱和度与明度微调
    float toonLum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
    diffuseColor.rgb = max(vec3(0.0), mix(vec3(toonLum), diffuseColor.rgb, uSat) * uBright);

    // —— Face：真实主光色温/强度 + SDF 柔和分界 + 无损 DynAO + 头轴刘海/帽檐投影 ——
    if (uKindFace > 0.5) {
      vec3 faceBase = diffuseColor.rgb;
      vec2 lHead = vec2(dot(uKeyDirWorld, uHeadRight), dot(uKeyDirWorld, uHeadForward));
      float lLen = max(length(lHead), 1e-4);
      lHead /= lLen;

      vec3 sdfTex = vec3(0.0);
      float sdfLit = 0.0;
      if (uHasSdf > 0.5) {
        vec2 sdfUv = lHead.x > 0.0 ? vec2(1.0 - vFaceSdfUv.x, vFaceSdfUv.y) : vFaceSdfUv;
        sdfTex = texture2D(uSdfMap, sdfUv).rgb;
        // SP 脸部 SDF 双通道编码（uv1）：0.0 背光耳侧 → 0.5 鼻梁 → 1.0 迎光耳侧
        float sdfVal = 0.5 * (sdfTex.r + sdfTex.g);
        float angle = atan(abs(lHead.x), lHead.y) / 3.14159265;
        float threshold = mix(clamp(angle * 1.24, 0.0, 0.92),
          clamp(angle * 1.14 - .019, .018, .963), uStudioFill);
        float softness = mix(clamp(uSdfSmooth, .10, .20), clamp(uSdfSmooth*.58, .045, .105), uStudioFill);
        sdfLit = smoothstep(threshold - softness, threshold + softness, sdfVal);
      } else {
        sdfLit = smoothstep(-0.2, 0.45, dot(toonN, toonL));
      }

      // 恢复左右颊柔和真实几何体积明暗
      float geo = smoothstep(-0.35, 0.80, dot(toonN, toonL));

      // 分界线改为柔和色彩插值（不再用 += 冲白暗部）
      float band = 4.0 * sdfLit * (1.0 - sdfLit);
      vec3 divTint = mix(vec3(1.0), mix(vec3(1.0), uSdfDivLineColor, 0.065), band);

      // 按主光左右方向使用无损 DynAO（眼眶、鼻下、暗侧精致动态遮蔽）
      float aoFactor = 1.0;
      if (uHasDynAo > 0.5) {
        vec3 dao = texture2D(uDynAoMap, vFaceSdfUv).rgb;
        float dynDirAo = lHead.x > 0.0 ? mix(dao.r, dao.b, 0.25) : mix(dao.b, dao.r, 0.25);
        aoFactor = 1.0 - clamp(dynDirAo, 0.0, 1.0) * clamp(uDynAoStrength * 0.20, 0.0, 0.055);
      }

      // 头轴跟随的刘海投影 + 柔和限幅帽檐投影
      float headH = dot(vWorldPos - uHeadOrigin, uHeadUp);
      float hairOcc = sampleHairOcc(vWorldPos);
      // UV1 follows the brow on all faces even when the head pivots differ.
      float brow = 1.-smoothstep(.405,.664,vFaceSdfUv.y);
      float upperMask = mix(smoothstep(.025,.078,headH),brow,uStudioFill);
      float hairShadow = hairOcc * upperMask * uHairShadowStrength;
      float hatOcc = sampleHatOcc(vWorldPos);
      float hatMask = mix(smoothstep(.018,.095,headH),1.-smoothstep(.33,.58,vFaceSdfUv.y),uStudioFill);
      float hatShadow = hatOcc * hatMask * uHatShadowStrength;

      // 额头投影只影响日照项。Face01 图集顶部中间的眼白岛独立受光。
      float keyVis = mix(geo, sdfLit, .38 + .29*uStudioFill) * (1.0 - hairShadow) * (1.0 - hatShadow);
      vec3 bounce = mix(vec3(1.20, 1.075, 1.14), vec3(1.12, 1.025, 1.02), geo);
      gFaceDirectRgb = faceBase * divTint * uKeyLightColor * vec3(.58,.74,.83) * keyVis;
      gFaceIndirectRgb = faceBase * bounce * aoFactor;
      // Cooler under the brim, warm at the edge of the cheek and under the chin.
      // Limit the overlap so cast shadows don't turn the eye sockets black.
      float occlusion=min(.39,1.24*hairShadow+.77*hatShadow);
      float turnAway = 1. - smoothstep(-.76,.53,lHead.y);
      vec3 ambient = mix(vec3(1.025,.946,.991),vec3(.93,.896,1.03),turnAway);
      ambient+=vec3(.074,.057,.042)*smoothstep(.46,.8,vFaceSdfUv.y);
      ambient+=vec3(.074,.052,.04)*uBackFill;
      // Keep the fringe shadow close to the upper lid. The nose shadow
      // follows the light in head space, including a smooth crossing at noon.
      float fringeShade = (1.-smoothstep(.364,.514,vFaceSdfUv.y)) * hairOcc;
      vec2 nose=(vFaceSdfUv-vec2(.5,uNoseV))/.019;
      float noseShade=1.-smoothstep(.61,1.09,length(nose*vec2(.81,1.02)-vec2(.81*lHead.x,.32)));
      vec3 shadeColor = (ambient + vec3(.018,.022,.019)*keyVis)
        * (1.-vec3(.54,.73,.56)*occlusion) * (1.-vec3(.056,.096,.095)*band);
      shadeColor *= vec3(1.047,1.,.964) * (1.-fringeShade*vec3(.08,.13,.094))
        * (1.-vec3(.085,.259,.31)*noseShade);
      shadeColor *= mix(vec3(.95,.91,.935),vec3(1.05,1.015,1.),smoothstep(.09,.81,sdfLit));
      gFaceIndirectRgb=mix(gFaceIndirectRgb,faceBase*shadeColor*aoFactor,uStudioFill);
      gFaceDirectRgb*=1.+.072*uStudioFill;
      if (vGameUv.y < .14 && vGameUv.x > .345 && vGameUv.x < .62) {
        gFaceDirectRgb = vec3(0.);
        gFaceIndirectRgb = mix(vec3(.81,.84,.91), faceBase * 1.48, .42);
      }

      // 鼻梁克制提亮 + 唇部微润高光
      if (uHasSdfSpec > 0.5) {
        float sp = texture2D(uSdfSpecMap, vFaceSdfUv).r;
        totalEmissiveRadiance += vec3(1.0, 0.92, 0.88) * sp * (0.25 + 0.75 * sdfLit) * 0.066
          * (1.0 - hairShadow * 0.5) * (1.0 - hatShadow * 0.5);
        float lipDv = (vFaceSdfUv.y - uLipPivotV) / 0.042;
        float lipV = exp(-lipDv * lipDv);
        float lipU = 1.0 - smoothstep(0.10, 0.20, abs(vFaceSdfUv.x - 0.5));
        float lipMask = lipV * lipU;
        vec3 lipH = normalize(toonL + toonV);
        float lipSp = pow(max(dot(toonN, lipH), 0.0), 38.0);
        float lipSdf = clamp(sdfTex.b, 0.0, 1.0);
        totalEmissiveRadiance += vec3(1.0, 0.84, 0.78) * uLipSpecStrength * lipMask
          * (0.35 + 0.65 * lipSdf) * (0.35 + 0.65 * lipSp) * 0.16 * sdfLit;
      }
      diffuseColor.rgb = faceBase;
    }

    // —— Eye / Cornea：清澈瞳色 + 与脸部统一受光 ——
    vec3 gameEmissive = vec3(0.0);
    if (uHasEmissive > 0.5) {
      gameEmissive = texture2D(uEmissiveMap, vGameUv).rgb * uEmissiveColor;
    }
    if (uKindCornea > 0.5) {
      // 角膜层采用 Additive 叠加：底色清零，保留原材质透明度，仅输出清透玻璃反射与锐利眼神光
      diffuseColor.rgb = vec3(0.0);
      vec3 corneaSpec = vec3(0.0);
      if (uHasMatcap > 0.5) {
        vec2 mcUv = vec2(toonN.x, -toonN.y) * 0.5 + 0.5;
        vec3 mc = texture2D(uMatcapMap, mcUv).rgb;
        corneaSpec += mc * uMatcapColor * uMatcapStrength * 0.11;
      }
      vec3 eyeH = normalize(toonL + toonV);
      float glint = pow(max(dot(toonN, eyeH), 0.0), 420.0);
      float rimGlint = pow(1.0 - clamp(dot(toonN, toonV), 0.0, 1.0), 4.0) * 0.16;
      corneaSpec += vec3(0.96, 0.98, 1.0) * (glint * 0.65 + rimGlint);
      corneaSpec += gameEmissive * 0.1;
      totalEmissiveRadiance += corneaSpec;
    } else if (uKindEye > 0.5) {
      // 瞳孔中心保留原图深色菱形，焦散仅在虹膜下弧。高光锁在眼球 UV，随视线运动。
      vec2 iris = vGameUv - .5;
      float radius = length(iris);
      float ring = smoothstep(.09,.18,radius) * (1. - smoothstep(.34,.49,radius));
      float lower = smoothstep(-.05,.28,iris.y);
      vec3 irisBase = diffuseColor.rgb * vec3(1.04,1.10,1.17);
      irisBase += ring * (vec3(.024,.054,.080) + lower * uCausticStrength * vec3(.033,.055,.075));
      float spot = length(iris - vec2(.145,-.14));
      float aa = max(fwidth(spot),.001);
      float glint = 1. - smoothstep(.043-aa*.5,.043+aa*.5,spot);
      totalEmissiveRadiance += vec3(1.,.99,.96) * glint * 1.65 + gameEmissive * .26;
      vec3 irisTint=mix(irisBase, vec3(dot(irisBase,vec3(.25,.61,.14))),.30);
      irisTint+=vec3(.075,.047,.042)*ring*(.6+.4*lower);
      irisTint*=mix(vec3(1.06,1.,.995),vec3(.82,.82,.93),1.-smoothstep(-.28,.19,iris.y));
      diffuseColor.rgb=mix(irisBase,irisTint,uStudioFill);
    } else if (uHasEmissive > 0.5) {
      totalEmissiveRadiance += gameEmissive * uEmissiveScale;
    }

    // —— 冷暖轮廓光 ——
    float toonNdv = clamp(dot(toonN, toonV), 0.0, 1.0);
    float toonLit = smoothstep(-0.2, 0.45, dot(toonN, toonL));
    float toonRim = pow(1.0 - toonNdv, uRimPower);
    vec3 rimCol = mix(uRimShadow, uRimLit, toonLit);
    totalEmissiveRadiance += rimCol * toonRim * uRimStrength * (1.0 - uKindCornea) * (1.0 - uKindEye);

    // —— 风格化高光 ——
    vec3 toonH = normalize(toonL + toonV);
    float toonSp = pow(max(dot(toonN, toonH), 0.0), uShininess);
    totalEmissiveRadiance += uSpecColor * toonSp * uSpecStrength
      * smoothstep(0.05, 0.45, dot(toonN, toonL))
      * (1.0 - uKindHair) * (1.0 - uKindFace) * (1.0 - uKindCornea) * (1.0 - uKindEye);

    // —— 各向异性高光（Hair: Kajiya-Kay 天使环 + Jitter 打碎 + 发丝线纹 + 逆光散射）——
    if (uHasAniso > 0.5 && uKindHair > 0.5) {
      vec3 T = normalize(vGameTangent - toonN * dot(toonN, vGameTangent) + vec3(1e-5, 0.0, 0.0));
      vec3 an = texture2D(uAnisoMap, vGameUv).rgb;

      // 双层 Jitter 扰动切线偏移，把平滑天使环打碎为自然锯齿状高光带
      float j1Shift = 0.0;
      float j2ShiftL1 = 0.0;
      float j2ShiftL2 = 0.0;
      float j1Amt = 0.0;
      float j2Amt = 0.0;
      if (uHasJitter1 > 0.5) {
        vec3 j1 = texture2D(uJitter1Map, vGameUv * vec2(3.0, 1.0)).xyz * 2.0 - 1.0;
        j1Shift = j1.x + j1.y * 0.5;
        j1Amt = abs(j1.x) + abs(j1.z) * 0.5;
      }
      if (uHasJitter2 > 0.5) {
        vec3 j2a = texture2D(uJitter2Map, vGameUv * vec2(7.0, 1.0)).xyz * 2.0 - 1.0;
        vec3 j2b = texture2D(uJitter2Map, vGameUv * vec2(5.2, 1.0)).xyz * 2.0 - 1.0;
        j2ShiftL1 = j2a.x + j2a.y * 0.45;
        j2ShiftL2 = j2b.x + j2b.y * 0.45;
        j2Amt = abs(j2a.z) + abs(j2b.z);
      }

      vec3 T1 = normalize(T + toonN * (uKajiya1Shift + j1Shift * 0.34 + j2ShiftL1 * 0.12));
      vec3 T2 = normalize(T + toonN * (uKajiya2Shift + j2ShiftL2 * 0.38 + j1Shift * 0.10));
      float d1 = clamp(dot(T1, toonH), -1.0, 1.0);
      float d2 = clamp(dot(T2, toonH), -1.0, 1.0);
      float s1 = sqrt(max(0.0, 1.0 - d1 * d1));
      float s2 = sqrt(max(0.0, 1.0 - d2 * d2));
      float l1 = pow(s1, 34.0) * (an.r * 0.72 + an.g * 0.28);
      float l2 = pow(s2, 58.0) * (an.g * 0.65 + an.b * 0.35);

      // 发丝细线光泽纹理（T_Line_01）
      float lineMask = 0.0;
      if (uHasHairLine > 0.5) {
        vec3 lineTex = texture2D(uHairLineMap, vGameUv * vec2(40.0, 1.0)).rgb;
        lineMask = dot(lineTex, vec3(0.299, 0.587, 0.114));
      }
      float lineFactor = 0.80 + 0.36 * lineMask;
      float jagFactor = 0.86 + 0.28 * clamp(j1Amt + j2Amt, 0.0, 0.9);

      vec3 k1 = mix(uKajiya1Edge, uKajiya1Inner, clamp(an.r * 1.15, 0.0, 1.0));
      float litMask = 0.12 + 0.88 * toonLit;
      totalEmissiveRadiance += k1 * l1 * min(uKajiya1Strength, .38) * .49 * litMask * lineFactor * jagFactor;
      totalEmissiveRadiance += uKajiya2 * l2 * min(uKajiya2Strength, .25) * .54 * litMask * lineFactor * jagFactor;

      if (uHasHairLine > 0.5) {
        totalEmissiveRadiance += uLinesColor * (lineMask * 0.027 * litMask + lineMask * 0.026 * (l1 + l2));
      }

      // 逆光 / 掠射发丝边缘的克制暖色次表面散射透光（Hair01_A02）
      if (uHasScatter > 0.5) {
        float backLit = smoothstep(0.05, 0.85, -dot(toonN, toonL));
        float edge = pow(1.0 - toonNdv, 2.6);
        float scatterMask = edge * (0.30 + 0.70 * backLit) + backLit * edge * 0.35;
        totalEmissiveRadiance += uScatterColor * scatterMask * uScatterStrength * 0.10 * (0.75 + 0.5 * lineMask);
      }
    }
  }
`;function Np(i,e,t){const n=pb[e],s=e==="hair"&&i.name.startsWith("MI_AlfDefault_"),r=t?.params?.scalars??{},o=t?.params?.colors??{},a=(h,d)=>typeof r[h]=="number"?r[h]:d,c=(h,d)=>{const f=o[h];return f?new He().setRGB(f[0],f[1],f[2]):new He().setRGB(d[0],d[1],d[2])},l=t?.textures??{},u={uKeyDirView:Be.keyDirView,uKeyDirWorld:Be.keyDirWorld,uHeadForward:Be.headForward,uHeadRight:Be.headRight,uHeadUp:Be.headUp,uHeadOrigin:Be.headOrigin,uNoseV:{value:/AlfDefault/.test(i.name)?.595:/AshleyDefault/.test(i.name)?.613:/FaessyDefault/.test(i.name)?.563:/RosyDefault/.test(i.name)?.573:.584},uWideBrim:{value:Number(/MuninDefault/.test(i.name))},uKeyLightColor:Be.keyLightColor,uStudioFill:Be.softLight,uBackFill:Be.backFill,uRimLit:{value:new He().setRGB(1,.96,.92)},uRimShadow:{value:new He().setRGB(.76,.74,.88)},uRimStrength:{value:n.rim},uRimPower:{value:n.rimPower},uSpecColor:{value:new He(n.specColor)},uSpecStrength:{value:n.spec},uShininess:{value:n.shininess},uSat:{value:e==="eye"?.94:e==="face"?.91:a("Saturation",1.04)},uBright:{value:e==="face"?1:e==="skin"?.93:a("Brightness",1)},uKindHair:{value:e==="hair"?1:0},uKindFace:{value:e==="face"?1:0},uKindEye:{value:e==="eye"?1:0},uKindCornea:{value:e==="cornea"?1:0},uAnisoMap:{value:l.aniso??Be.dummy.value},uHasAniso:{value:l.aniso?1:0},uKajiya1Inner:{value:c("Kajiya1_Inner Color",[.95,.9,.96])},uKajiya1Edge:{value:c("Kajiya1_Edge Color",[.58,.5,.66])},uKajiya2:{value:c("Kajiya2_Color",[.52,.6,.78])},uKajiya1Strength:{value:a("Kajiya1_Strength",a("Kajiya1 Strength",.28))},uKajiya2Strength:{value:a("Kajiya2_Strength",a("Kajiya2 Strength",.12))},uKajiya1Shift:{value:a("Kajiya1_Specular Shift",-.14)},uKajiya2Shift:{value:a("Kajiya2_Specular Shift",-.34)},uSdfMap:{value:l.sdf??Be.dummy.value},uHasSdf:{value:l.sdf?1:0},uSdfSmooth:{value:a("SDF Shadow Smooth Hard",.09)},uSdfDivLineColor:{value:c("SDF DividingLine Color",[1,.56722,.44792])},uLipPivotV:{value:a("LipSpecularPivotV",.673)},uLipSpecStrength:{value:a("Lip Specular Light Strength",.4)},uDynAoMap:{value:l.dynAO??Be.dummy.value},uHasDynAo:{value:l.dynAO?1:0},uDynAoStrength:{value:a("DynAO Strength",.22)},uSdfSpecMap:{value:l.sdfSpec??Be.dummy.value},uHasSdfSpec:{value:l.sdfSpec?1:0},uMatcapMap:{value:l.matcap??Be.dummy.value},uHasMatcap:{value:l.matcap?1:0},uMatcapColor:{value:c("Matcap Color",[1,1,1])},uMatcapStrength:{value:Math.min(1.6,a("Matcap Intensity Light",1.1)*.5)},uEmissiveMap:{value:l.emissive??Be.dummy.value},uHasEmissive:{value:l.emissive?1:0},uEmissiveColor:{value:c("Emissive Color",[1,1,1])},uEmissiveScale:{value:e==="metal"?.55:.35},uHairShadowMap:Be.hairShadowMap,uHairShadowMatrix:Be.hairShadowMatrix,uHasHairShadow:Be.hasHairShadow,uHairShadowStrength:Be.hairShadowStrength,uHatShadowMap:Be.hatShadowMap,uHasHatShadow:Be.hasHatShadow,uHatShadowStrength:Be.hatShadowStrength,uJitter1Map:{value:l.jitter1??Be.dummy.value},uJitter2Map:{value:l.jitter2??Be.dummy.value},uHairLineMap:{value:l.hairLine??Be.dummy.value},uHasJitter1:{value:l.jitter1?1:0},uHasJitter2:{value:l.jitter2?1:0},uHasHairLine:{value:l.hairLine?1:0},uLinesColor:{value:c("Lines_Color",[.2762,.28718,.38542])},uScatterColor:{value:c("Scatter Color",[.67954,.34786,.26545])},uHasScatter:{value:o["Scatter Color"]?1:0},uScatterStrength:{value:a("Scatter Strength",.5)},uCausticStrength:{value:Ae.clamp(a("Caustic Light Strength",2)*.5,0,1)},uEyeParallaxStrength:{value:.024}};s&&(u.uRimShadow.value.setRGB(.94,.52,.48),u.uKajiya2.value=c("BaseKajiya_Color",[.59,.48,.48])),Zi(i,`toon-v5-${e}${s?"-peach":""}`,h=>{Object.assign(h.uniforms,u);const d=e==="face";h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${d?`#ifndef USE_UV1
attribute vec2 uv1;
#endif
`:""}${mb}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vGameUv = uv;
        vFaceSdfUv = ${d?"uv1":"uv"};
        #ifdef USE_TANGENT
          vGameTangent = normalize(transformedTangent);
        #else
          vGameTangent = vec3(1.0, 0.0, 0.0);
        #endif
        `).replace("#include <project_vertex>",`#include <project_vertex>
        vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        `),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
${gb}
vec3 gFaceDirectRgb;
vec3 gFaceIndirectRgb;
${vb}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${xb}
`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        if (uKindFace > 0.5) {
          // 脸部由受控主光直射（SDF × 几何体积 × 刘海/帽檐投影）与冷暖环境漫反射接管
          reflectedLight.directDiffuse = gFaceDirectRgb;
          reflectedLight.indirectDiffuse = gFaceIndirectRgb;
        } else if (uKindEye > .5) {
          reflectedLight.directDiffuse = diffuseColor.rgb;
          reflectedLight.indirectDiffuse = vec3(0.);
        } else if (uKindHair > .5) {
          // 以主光 Ramp 分层，背部发束受披肩遮挡，保留头发原图的束间深浅。
          float ramp = getGradientIrradiance(normal, uKeyDirView).r;
          ${s?`
          // 阿芙的双马尾没有披肩遮蔽，暗部保留原图的桃粉色与发束层次。
          float shade = ramp * (1. - .18 * sampleHatOcc(vWorldPos));
          vec3 tint = mix(vec3(.56,.39,.45),vec3(1.19,1.04,.97),shade);
          tint += vec3(.10,.065,.055) * (1.-smoothstep(.10,.20,length(vWorldPos-uHeadOrigin)));
          `:`
          float behind = smoothstep(.09,.30,dot(uHeadOrigin-vWorldPos,uHeadForward));
          float hat = sampleHatOcc(vWorldPos);
          float shade = ramp * (1. - .75*behind) * (1. - .26*hat);
          vec3 tint = mix(vec3(.17,.15,.25), vec3(1.20,1.13,1.04), shade);
          // 帽下碎发受脸部反光，卷发低谷用原图明度收窄高光。
          tint *= mix(.81,1.04,smoothstep(.24,.52,diffuseColor.g));
          tint += behind * vec3(.068,.064,.032);
          tint += hat * vec3(.23,.16,.104);
          float nearFace = 1. - smoothstep(.10,.20,length(vWorldPos-uHeadOrigin));
          tint += nearFace * vec3(.12,.102,.068);
          `}
          // Preserve the diffuse hue on back-facing strands. The soft reflection
          // follows the hair volume instead of painting a flat gray rim.
          float hairFacing=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
          float lifted=(.16+.16*uBackFill)*(1.-shade);
          vec3 softTint=tint + vec3(.94,.91,1.08)*lifted +
            vec3(.047,.038,.044)*smoothstep(.10,.72,shade);
          vec3 headLocal=vWorldPos-uHeadOrigin;
          float upperHair=dot(headLocal,uHeadUp);
          float frontFringe=smoothstep(.012,.071,dot(headLocal,uHeadForward));
          float brimEdge=.076-.010*dot(uKeyDirWorld,uHeadUp)
            -.015*dot(uKeyDirWorld,uHeadRight)*dot(headLocal,uHeadRight);
          float accessory=sampleHatOcc(vWorldPos);
          float innerBand=smoothstep(brimEdge-.0018,brimEdge+.0018,upperHair);
          float brim=uWideBrim*frontFringe*innerBand*accessory;
          softTint*=1.-.19*accessory*smoothstep(.03,.10,upperHair);
          softTint*=1.-brim*vec3(.68,.72,.62);
          softTint+=frontFringe*vec3(.078,.043,.037)*(1.-innerBand);
          softTint*=mix(vec3(.88,.85,.93),vec3(1.045,1.01,.99),smoothstep(.26,.73,shade));
          vec3 hairEdge=vec3(.052,.05,.071)*pow(1.-hairFacing,2.6)*(.38+uBackFill);
          reflectedLight.directDiffuse = diffuseColor.rgb * mix(tint,softTint,uStudioFill) + hairEdge*uStudioFill;
          reflectedLight.indirectDiffuse *= .18;
        }
        `),e==="eye"&&(h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",yb))})}function _b(i,e){if(e&&i===e)return"stockings";const t=i.toLowerCase();return/cornea/.test(t)?"cornea":/lashshadow/.test(t)?"lashShadow":/irisring/.test(t)?"irisRing":/pupil|iris|lash/.test(t)?"eye":t.includes("face")||t.endsWith("_special01_a")?"face":t.includes("skin")?"skin":t.includes("hair")?"hair":/equip|sword|revolver|rifle|suitcase|chain|metal|belt|buckle/.test(t)?"metal":/glass|duct|mi_(munin|alf)default_c_body01_c|rosydefault_c_body01_d/.test(t)?"glass":"cloth"}function bb(i){const e=new pi({name:i.name,color:i.color.clone(),map:i.map??null,transparent:!0,opacity:.29,depthWrite:!1,depthTest:i.depthTest,side:i.side,blending:Da,premultipliedAlpha:!0,toneMapped:!0,fog:!1});return Zi(e,"lash-shadow-v1",t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      diffuseColor.rgb = mix(vec3(1.0), diffuseColor.rgb, diffuseColor.a);
      diffuseColor.a = 1.0;
      outgoingLight = diffuseColor.rgb;
      #include <opaque_fragment>
      `)}),e}function su(i,e,t){if(e==="lashShadow")return bb(i);const n=e==="cornea",s=e==="irisRing",r=new dp({name:i.name,color:i.color.clone(),map:n?null:i.map??null,normalMap:i.normalMap??null,normalScale:i.normalScale?i.normalScale.clone():new Me(1,1),emissive:i.emissive?i.emissive.clone():new He(0),emissiveMap:i.emissiveMap??null,emissiveIntensity:i.emissiveIntensity??1,gradientMap:kp(e),opacity:n?.55:s?.6:i.opacity,transparent:n||s?!0:i.transparent,alphaTest:n||s?0:i.alphaTest,side:i.side,depthWrite:n||s?!1:i.depthWrite,depthTest:i.depthTest,blending:n?so:i.blending,vertexColors:i.vertexColors,fog:!1});return r.toneMapped=!0,Np(r,e,t),r}const Mb=`
varying vec2 vGameUv;
varying vec3 vGameTangent;
`,Sb=`
vGameUv = uv;
#ifdef USE_TANGENT
  vGameTangent = normalize(transformedTangent);
#else
  vGameTangent = vec3(1.0, 0.0, 0.0);
#endif
`,wb=`
varying vec2 vGameUv;
varying vec3 vGameTangent;
uniform vec3 uHyKeyDirView;
uniform float uStudioFill,uBackFill;
uniform float uHyKindMetal;
uniform float uHyHat;
uniform float uHyCapeAtlas;
uniform float uHyKindStockings;
uniform float uHyKindGlass;
uniform sampler2D uHyEmissiveMap;
uniform float uHyHasEmissive;
uniform vec3 uHyEmissiveColor;
uniform sampler2D uHyBaseMap;
uniform float uHyHasBaseMap;
uniform vec3 uHyGlassCenterTint;
uniform float uHyGlassParallax;
`,Tb=`
  {
    vec3 hyN = normalize( geometryNormal );
    vec3 hyV = normalize( geometryViewDir );
    vec3 hyL = normalize( uHyKeyDirView );
    float hyNdl = clamp( dot( hyN, hyL ), 0.0, 1.0 );
    float hyNdv = clamp( dot( hyN, hyV ), 0.0, 1.0 );

    // Body01_A 共用衬衣、马甲与金属件，以原图亮度和 M/R 分离材质。
    // B02 交给独立织物着色器，避免通用轮廓和漫反射补光漂白边缘。
    if (uHyKindStockings < .5 && uHyKindGlass < .5) {
      vec3 base = diffuseColor.rgb;
      float lightness = dot(base, vec3(.2126,.7152,.0722));
      float white = smoothstep(.23,.58,lightness) * (1.-metalnessFactor);
      float dark = 1.-smoothstep(.055,.19,lightness);
      float gloss = (1.-smoothstep(.34,.76,roughnessFactor)) * dark;
      float wrap = smoothstep(-.24,.78,dot(hyN,hyL));
      vec3 shade = mix(vec3(.68,.72,.91),vec3(1.10,1.01,.96),wrap);
      vec3 direct = reflectedLight.directDiffuse;
      vec3 indirect = reflectedLight.indirectDiffuse;
      vec3 cloth = (direct + indirect) * shade + base * vec3(.18,.17,.21);
      cloth *= mix(vec3(1.),vec3(1.47,1.39,1.17),dark);
      // 深色精纺与皮革保持低饱和度，原图细条纹仍由漫反射决定。
      float neutral = dark * (1.-smoothstep(.044,.104,base.b-base.r));
      cloth = mix(cloth, vec3(dot(cloth,vec3(.21,.72,.07))), neutral*.18);
      vec3 shirt = base * (mix(vec3(.80,.76,.71),vec3(.90,.81,.70),wrap))
                 + direct * .36 + indirect * .19;
      cloth = mix(cloth, shirt, white);
      vec3 h = normalize(hyL + hyV);
      float specAngle = max(dot(hyN,h),0.);
      float edge = pow(1.-hyNdv,3.6);
      float velvet = uHyHat * dark * (1.-metalnessFactor);
      cloth += velvet * base * vec3(.44,.42,.38) * (.5 + .5*wrap);
      cloth += vec3(.010,.010,.016) * edge * (1. + velvet);
      cloth += gloss * vec3(.35,.31,.28) * pow(specAngle,112.);
      // 紫绸内衬只占 B01 图集左上方。保留压花法线与贴图里的织物渐变。
      float cape = uHyCapeAtlas * (1.-step(.5,vGameUv.x)) * (1.-step(.35,vGameUv.y))
                 * smoothstep(.035,.105,base.b-base.g);
      vec3 silk = base * vec3(.37,.27,.55) * (.21 + .45*wrap);
      float satin = pow(max(0.,1.-abs(dot(hyN,h)-.86)),18.);
      // 压花纹随切线法线转动，掠过天窗时形成一条窄亮带。
      float broad = abs(dot(normalize(vNormal),hyV));
      float silkFold = pow(max(0.,1.-abs(mix(broad,hyNdv,.32)-.60)),14.);
      silk += vec3(.54,.39,.84) * silkFold * smoothstep(.16,.42,base.b);
      silk += vec3(.19,.14,.29) * satin * (.09 + .91*hyNdl);
      cloth = mix(cloth, silk, cape);
      // A material-aware shadow floor retains the red dress, indigo lining
      // and dark wool. Keep smooth metal highlights and authored whites intact.
      float shadeWeight=(1.-wrap)*(.32+.68*dark)*(1.-white);
      vec3 violet=vec3(.22,.19,.265)*cape;
      vec3 coolBounce=base*(vec3(.15,.16,.225)+violet+vec3(.19,.16,.20)*uBackFill);
      vec3 detailFloor=base*vec3(.55,.53,.64)+vec3(.0038,.0036,.0054)*dark;
      detailFloor+=uBackFill*dark*(.42+.58*hyNdv)*vec3(.012,.012,.020);
      vec3 folded=max(cloth+coolBounce*shadeWeight,detailFloor*(.65+.35*hyNdv));
      float wrapCard=smoothstep(-.57,.91,dot(hyN,normalize(vec3(-.64,.48,.84))));
      folded+=uBackFill*dark*mix(vec3(.010,.009,.014),vec3(.028,.026,.036),wrapCard)
        *(.66+.34*hyNdv+.25*edge);
      folded+=base*(vec3(.105,.097,.132)*shadeWeight)*uBackFill;
      // Cool reflected skylight under the hat. Preserve the metallic hatband.
      folded+=uHyHat*dark*hyNdv*vec3(.009,.007,.015)*(1.-metalnessFactor);
      cloth=mix(cloth,folded,uStudioFill*(1.-.64*metalnessFactor));
      reflectedLight.directDiffuse = cloth;
      reflectedLight.indirectDiffuse = vec3(0.);
      reflectedLight.directSpecular *= mix(.68,1.25,gloss);
      // 金属度贴图也编码了披肩压花，限制大面积反光，保留细小峰值。
      vec3 relief = reflectedLight.directSpecular;
      reflectedLight.directSpecular = mix(relief, relief * (.38 + .57*smoothstep(.14,.80,relief.b)), cape);
      reflectedLight.indirectSpecular *= mix(.42,.94,max(metalnessFactor,gloss)) * (1.-.80*cape);
    }

    // —— 原游戏自发光贴图（Equip01_A 等）——
    if ( uHyHasEmissive > 0.5 ) {
      vec3 hyEm = texture2D( uHyEmissiveMap, vGameUv ).rgb * uHyEmissiveColor;
      float hyEmScale = uHyKindMetal > 0.5 ? 1.06 : 0.72;
      totalEmissiveRadiance += hyEm * hyEmScale;
    }

    // —— 水晶饰件（Body01_C）：视图法线近似视差 + 紫蓝内折射晶芒 + 清透边缘高光 ——
    if ( uHyKindGlass > 0.5 ) {
      vec3 hyT = normalize( vGameTangent - hyN * dot( hyN, vGameTangent ) + vec3( 1e-5, 0.0, 0.0 ) );
      vec3 hyB = normalize( cross( hyN, hyT ) );
      vec2 hyViewTS = vec2( dot( hyV, hyT ), dot( hyV, hyB ) );
      vec2 hyGlassUv = vGameUv + hyViewTS * uHyGlassParallax;

      vec3 hyBase = vec3( 1.0 );
      if ( uHyHasBaseMap > 0.5 ) {
        hyBase = texture2D( uHyBaseMap, clamp( hyGlassUv, vec2( 0.002 ), vec2( 0.998 ) ) ).rgb;
        hyBase = mix( vec3( 0.72, 0.76, 1.0 ), hyBase, 0.35 );
      }

      vec2 hyFacetUv = hyGlassUv * vec2( 7.0, 7.0 ) + hyN.xy * 1.35;
      float hyFacetA = 0.5 + 0.5 * sin( hyFacetUv.x * 5.3 + hyFacetUv.y * 3.1 + 0.6 );
      float hyFacetB = 0.5 + 0.5 * sin( hyFacetUv.y * 6.7 - hyFacetUv.x * 2.9 + 1.7 );
      float hyFacet = clamp( hyFacetA * 0.55 + hyFacetB * 0.45, 0.0, 1.0 );

      vec3 hyCenter = uHyGlassCenterTint;
      vec3 hyDeep = mix( vec3( 0.12, 0.10, 0.34 ), hyCenter, 0.55 );
      vec3 hyCrystal = mix( hyDeep, vec3( 0.72, 0.82, 1.0 ), 0.25 + 0.45 * hyFacet + 0.25 * hyNdl );
      hyCrystal *= 0.75 + 0.45 * hyBase;

      // 取代黑底漫反射：透亮紫蓝内折射晶芒
      reflectedLight.directDiffuse = mix( reflectedLight.directDiffuse, hyCrystal * ( 0.50 + 0.50 * hyNdl ), 0.85 );
      reflectedLight.indirectDiffuse = mix( reflectedLight.indirectDiffuse, hyCrystal * ( 0.35 + 0.25 * hyFacet ), 0.72 );

      // 清透边缘高光与切面晶芒
      float hyEdge = pow( 1.0 - hyNdv, 2.6 );
      totalEmissiveRadiance += mix( hyCenter, vec3( 0.86, 0.93, 1.0 ), 0.58 ) * hyEdge * ( 0.32 + 0.25 * hyFacet );
      vec3 hyGlassH = normalize( hyL + hyV );
      float hyGlassSpec = pow( max( dot( hyN, hyGlassH ), 0.0 ), 96.0 );
      totalEmissiveRadiance += vec3( 0.86, 0.93, 1.0 ) * hyGlassSpec * 0.75;
      totalEmissiveRadiance += hyCenter * ( 0.10 + 0.12 * hyFacet ) * hyBase;
    }
  }
`;function ef(i,e,t){const n=i.clone();n.name=i.name,n.aoMap&&(n.aoMap.channel=0,n.aoMapIntensity=.65);const s=e==="metal"?.94:e==="glass"?1.15:e==="stockings"?.12:.52;if(n.envMapIntensity=s,n.map&&(n.map.anisotropy=8),n.toneMapped=!0,e==="glass"&&i.name.startsWith("MI_AlfDefault_")){const h=i.name.endsWith("Duct01_A");return n.roughness=h?.32:.11,n.metalness=0,n.map=null,Zi(n,h?"alf-liquid":"alf-glass",d=>{d.uniforms.uTankMatcap={value:t?.textures?.matcap??Be.dummy.value},d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uTankMatcap;`).replace("#include <opaque_fragment>",`
          float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
          float edge = pow(1.-facing,2.6);
          ${h?`
            // Light passes through more amber liquid along the tube centre.
            vec3 liquid = mix(vec3(.78,.20,.105),diffuseColor.rgb,smoothstep(.05,.94,facing));
            outgoingLight = .24*outgoingLight + .76*liquid + vec3(1.,.51,.48)*(.06+.36*edge);
          `:`
            vec3 reflection = texture2D(uTankMatcap, normal.xy * vec2(.5,-.5) + .5).rgb;
            float strip = pow(max(0.,dot(normal,normalize(vec3(-.48,.39,.78)))),48.);
            outgoingLight = outgoingLight*.23 + reflection*.92 + vec3(1.,.86,.82)*(edge+strip);
            diffuseColor.a = .10 + .35*edge + .16*reflection.r + .22*strip;
          `}
          #include <opaque_fragment>`)}),n}e==="glass"&&(n.transparent=!0,n.depthWrite=!1,n.opacity=.16,n.roughness=.12,n.metalness=.15,n.color.setRGB(.88,.86,1));const r=t?.params?.scalars??{},o=t?.params?.colors??{},a=t?.textures??{},c=(h,d)=>typeof r[h]=="number"?r[h]:d,l=(h,d)=>{const f=o[h];return f?new He().setRGB(f[0],f[1],f[2]):new He().setRGB(d[0],d[1],d[2])},u={uHyKeyDirView:Be.keyDirView,uStudioFill:Be.softLight,uBackFill:Be.backFill,uHyKindMetal:{value:e==="metal"?1:0},uHyHat:{value:/hat01/i.test(i.name)?1:0},uHyCapeAtlas:{value:i.name==="MI_MuninDefault_C_Body01_B01"?1:0},uHyKindStockings:{value:e==="stockings"?1:0},uHyKindGlass:{value:e==="glass"?1:0},uHyEmissiveMap:{value:a.emissive??Be.dummy.value},uHyHasEmissive:{value:a.emissive?1:0},uHyEmissiveColor:{value:l("Emissive Color",[1,1,1])},uHyBaseMap:{value:n.map??Be.dummy.value},uHyHasBaseMap:{value:n.map?1:0},uHyGlassCenterTint:{value:l("Center Color Tint",[.37077,.32716,1])},uHyGlassParallax:{value:c("Parallax Strength",-.04)}};return Zi(n,`hybrid-npr-pbr-v2-${e}`,h=>{Object.assign(h.uniforms,u),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${Mb}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${Sb}`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
${wb}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${Tb}`)}),n.needsUpdate=!0,n}function Eb(i,e=2235176,t){const n=t?.map??null,s=new pi({color:n?16777215:t?.color??e,map:n,alphaTest:t?.alphaTest??0,side:pn,fog:!1,toneMapped:!1});return Zi(s,n?"toon-outline-v3-map":"toon-outline-v3",r=>{r.uniforms.uOutlineWidth={value:i},r.uniforms.uCamDist=Be.camDist,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uOutlineWidth;
uniform float uCamDist;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float distScale = clamp(uCamDist * 0.33, 0.40, 1.0);
        transformed += normalize(normal) * (uOutlineWidth * distScale);
        `),n&&(r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_MAP
          diffuseColor.rgb = mix(diffuseColor.rgb * 0.23, vec3(0.026, 0.018, 0.035), 0.34);
        #endif
        `))}),s}function tf(i,e,t){const n=Eb(e,void 0,t),s=new Di(i.geometry,n);return s.name=`${i.name||"mesh"}_outline`,s.bind(i.skeleton,i.bindMatrix),s.bindMode=i.bindMode,s.position.copy(i.position),s.quaternion.copy(i.quaternion),s.scale.copy(i.scale),s.frustumCulled=!1,s.castShadow=!1,s.receiveShadow=!1,s.visible=!1,i.parent?.add(s),s}const hh=`
  uniform vec4 uContactPoint,uContactNormal,uContactAxis;
  uniform float uFaessySeam;
  float padDistance(vec3 d) {
    float t=dot(d,uContactAxis.xyz), n=dot(d,uContactNormal.xyz);
    return dot(d,d)-.36*t*t+1.5*n*n;
  }
`,Fp=`
  uniform vec3 uDermisColor,uDermisKey,uDermisLight;
  uniform float uKneeHeight,uBare;
  float dermisHash(vec3 p) {
    p=fract(p*vec3(.1031,.11369,.13787));
    p+=dot(p,p.zyx+19.19);
    return fract((p.x+p.y)*p.z);
  }
  // Isotropic, non-periodic grain in 3D. No stocking chart, knitted tile
  // or atlas seams on the skin. Fade out before the cell becomes subpixel.
  float dermisNoise(vec3 p) {
    vec3 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    vec2 a=mix(vec2(dermisHash(i),dermisHash(i+vec3(0,0,1))),
               vec2(dermisHash(i+vec3(1,0,0)),dermisHash(i+vec3(1,0,1))),f.x);
    vec2 b=mix(vec2(dermisHash(i+vec3(0,1,0)),dermisHash(i+vec3(0,1,1))),
               vec2(dermisHash(i+vec3(1,1,0)),dermisHash(i+vec3(1))),f.x);
    vec2 c=mix(a,b,f.y);
    return mix(c.x,c.y,f.z)-.5;
  }
  vec3 softSkin(vec3 surfaceN, vec3 viewPos, vec3 p, vec3 original, float plate, float nailEdge, float detail) {
    vec3 N=normalize(surfaceN), V=normalize(viewPos), L=normalize(uDermisKey);
    vec3 H=normalize(V+L), up=mat3(viewMatrix)*vec3(0.,1.,0.);
    vec3 px=-dFdx(viewPos), py=-dFdy(viewPos);
    float pixel=max(length(px),length(py));
    float soft=dermisNoise(p*104.)*(1.-smoothstep(.0016,.0038,pixel));
    float fine=dermisNoise(p*960.)*(1.-smoothstep(.00017,.00054,pixel));
    float pressure=uContactAxis.w, compression=0., spread=0., shadow=0.;
    if(uContactPoint.w>1.e-6) {
      float radius=max(.001,uContactNormal.w);
      vec3 d=(p-uContactPoint.xyz)/radius;
      float r2=padDistance(d), along=dot(d,uContactAxis.xyz);
      float metered=clamp(uContactPoint.w*3.8/radius,0.,1.);
      float core=exp(-2.60*r2), shoulder=exp(-1.05*r2);
      float dh=uContactPoint.w*((1.65+2.47*r2)*core+.40*(1.-1.05*r2)*shoulder);
      vec3 U=cross(py,N), W=cross(N,px);
      float det=dot(px,U);
      // A compressed skin fold still carries fine surface texture. Keep
      // the relief in material space and fade detail before it aliases.
      float grain=1.9e-5*fine*metered*shoulder*(1.-.6*core);
      vec3 slope=(U*(dFdx(r2)*dh+dFdx(grain))+W*(dFdy(r2)*dh+dFdy(grain)))
        *sign(det)/max(1.e-11,abs(det));
      N=normalize(N-slope*inversesqrt(1.+dot(slope,slope)));
      // Compression persists through recovery. Finger occlusion leaves
      // with the hand and extends under the distal pad, not in a ring.
      compression=metered*core;
      spread=metered*shoulder;
      vec3 trail=d-uContactAxis.xyz*clamp(along,0.,1.62);
      float side2=dot(trail,trail);
      float nearPad=exp(-5.2*r2);
      float fingerShade=exp(-side2/(.13+.24*max(0.,along)))*exp(-1.15*abs(along));
      shadow=pressure*(.39*nearPad+.28*fingerShade);
    }
    float ndv=clamp(dot(N,V),0.,1.);
    float key=smoothstep(-.7,1.,dot(N,L));
    float sky=.5+.5*dot(N,up);
    float side=pow(1.-ndv,2.);
    float knee=1.-smoothstep(.008,.092,abs(p.y-uKneeHeight));
    float toes=detail*smoothstep(.06,.102,p.z);
    float heel=detail*(1.-smoothstep(-.062,-.012,p.z));
    float ankles=1.-smoothstep(.006,.047,abs(p.y-.122));
    float blush=knee*.26+ankles*.12+.33*toes+.23*heel;
    vec3 base=uDermisColor*mix(vec3(1.),vec3(1.10,.80,.80),blush);
    base*=mix(vec3(1.),clamp(original/vec3(.64,.446,.39),vec3(.74),vec3(1.12)),.36*detail*(1.-plate));
    base*=vec3(1.012,.987,.97)+vec3(.029,-.012,-.014)*soft+.025*fine;
    // Nail plates have their own softer transmission, narrow highlight and
    // translucent free margin. Keep the cuticle subtler than the toe pad.
    base=mix(base,uDermisColor*mix(vec3(1.035,.82,.88),vec3(1.10,1.04,1.06),nailEdge),plate);
    vec3 room=mix(vec3(.59,.493,.493),vec3(.993,.967,.95),key);
    room+=sky*vec3(.076,.089,.11)*(1.-.64*key);
    float inner=smoothstep(.04,.87,-sign(p.x)*dot(N,mat3(viewMatrix)*vec3(1.,0.,0.)));
    float shade=1.-.12*inner*smoothstep(.36,.88,p.y)-.065*inner;
    shade*=1.-.15*detail*(1.-smoothstep(.01,.5,sky));
    shade*=1.-.13*side;
    // Blend only broad occlusion from the toe source, never its purple dye.
    float occ=smoothstep(.11,.51,dot(original,vec3(.299,.587,.114)));
    shade*=1.-detail*(1.-plate)*(.13+.14*toes)*(1.-occ);
    float spec=max(0.,dot(N,H));
    vec3 color=base*room*shade;
    color+=vec3(1.,.86,.77)*key*(.054*pow(spec,17.)+.18*plate*pow(spec,48.));
    color+=side*(.011+.031*sky)*vec3(1.,.84,.78);
    // Warm subsurface light at the sides; mild blanching where blood is
    // displaced. Preserve skin grain and the direction of the scene light.
    color*=vec3(1.)+vec3(.064,-.052,-.065)*spread+vec3(.004,.115,.111)*compression;
    color*=vec3(1.)-shadow*vec3(.88,1.,1.04);
    color+=vec3(.014,.008,.006)*spread*(1.-key);
    color+=vec3(.041,.031,.027)*spread*(1.-shadow)*key*pow(spec,36.);
    vec3 stage=clamp(uDermisLight/vec3(.636,.56,.45),vec3(.14),vec3(1.24));
    return color*mix(vec3(1.),stage,.31+.18*key);
  }
`;function Up(i,e){Object.assign(i.uniforms,{uContactPoint:e.uContactPoint,uContactNormal:e.uContactNormal,uContactAxis:e.uContactAxis,uFaessySeam:e.uFaessySeam,uDermisColor:e.uSkinBase,uDermisKey:e.uSilkKeyDirView,uDermisLight:Be.keyLightColor,uBare:e.uBare,uKneeHeight:{value:e.uChartBounds.value.z}})}const Op=`
  if(uFaessySeam<-.5 && abs(position.y-.836)<.021) {
    float relief=1.-smoothstep(.002,.016,abs(position.y-.836));
    transformed.xz+=normal.xz*.0031*relief;
  }
`,Bp=`
  if(uFaessySeam<-.5) {
    // The baked seam has opposed bevels on several adjacent edge rings.
    // Relax the bevel normals as well as the profile when lace is absent.
    float fade=1.-smoothstep(.005,.026,abs(position.y-.836));
    objectNormal.y=mix(objectNormal.y,-.07,fade);
    objectNormal=normalize(objectNormal);
  }
`;function Ab(i,e){Up(i,e),i.vertexShader=`uniform float uFaessySeam;
`+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+Bp).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Op),i.fragmentShader=i.fragmentShader.replace("#include <normal_pars_fragment>",`#include <normal_pars_fragment>
#define SILK_SOFT_SKIN
${hh}
${Fp}`)}function Hp(i){i.fragmentShader=i.fragmentShader.replace("uniform float uKindHair;","const float uKindHair=0.;").replace("uniform float uKindFace;","const float uKindFace=0.;").replace("uniform float uKindEye;","const float uKindEye=0.;")}function zp(i,e,t,n){const s=t==="upper"||t==="sandal";Up(i,e),t==="sandal"&&n&&(Hp(i),Object.assign(i.uniforms,{uSandalSkin:n.map,uSandalOff:n.off}),i.fragmentShader=`uniform sampler2D uSandalSkin; uniform vec2 uSandalOff;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_MAP
          float off=vDermis.x>0. ? uSandalOff.x : uSandalOff.y;
          float exposed=off*(1.-smoothstep(.185,.218,vDermis.y));
          diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(uSandalSkin,vMapUv).rgb,exposed);
        #endif`)),t==="foot"&&(i.vertexShader=`attribute float aToeOcclusion; varying float vToeOcclusion;
`+i.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vToeOcclusion=aToeOcclusion;`),i.fragmentShader=`varying float vToeOcclusion;
`+i.fragmentShader),i.vertexShader=`varying vec3 vDermis; attribute vec4 aPressPose;
`+hh+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+Bp).replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vDermis=${s?"position":"aRestPos"};
    ${Op}`).replace("#include <skinning_vertex>",`
    #include <skinning_vertex>
    // Only the transient contact patch supplies post-skin coordinates.
    if(uContactNormal.w>0. && aPressPose.w<-.5) transformed=aPressPose.xyz;`);const r=t==="upper"?"smoothstep(.813,.832,p.y)*(1.-smoothstep(.912,1.014,p.y))":t==="sandal"?"1.-smoothstep(.875,.968,p.y)":"1.",o=t==="foot"||t==="sandal";i.fragmentShader=i.fragmentShader.replace("#include <normal_pars_fragment>",`#include <normal_pars_fragment>
varying vec3 vDermis;
${hh}
${Fp}`).replace("#include <opaque_fragment>",`
    {
      vec3 p=vDermis;
      float coverage=${r};
      ${t==="leg"?"coverage=uBare;":""}
      ${t==="foot"?"coverage=max(uBare,1.-smoothstep(.052,uFootCut-.002,p.y));":""}
      if(coverage>0.) {
        float digit=${o?"1.-smoothstep(.052,.148,p.y)":"0."};
        float plate=${t==="foot"?"nail":"0."};
        float margin=${t==="foot"?"smoothstep(.058,.075,vMapUv.y)*.59":"0."};
        vec3 skin=softSkin(vNormal,vViewPosition,p,${t==="foot"?"texture2D(map,vMapUv).rgb":"diffuseColor.rgb"},plate,margin,digit);
        ${t==="foot"?`
          vec2 plateUv=clamp((vMapUv-vec2(.4912,.0146))/vec2(.0606,.0586),0.,1.);
          float nailSides=pow(abs(2.*plateUv.x-1.),3.);
          float root=1.-smoothstep(0.,.27,plateUv.y);
          skin*=1.-(1.-plate)*vToeOcclusion*vec3(.32,.43,.40);
          skin*=1.-plate*(.061*nailSides+.044*root);
          skin+=plate*vec3(.044,.036,.032)*exp(-52.*pow(abs(plateUv.x-.33),2.))*(1.-root);
        `:""}
        if(uFaessySeam>.5) skin*=.966+.034*smoothstep(.835,.864,p.y);
        outgoingLight=mix(outgoingLight,skin,coverage);
      }
    }
    #include <opaque_fragment>`)}const nf=new WeakMap;function Zi(i,e,t){const n=i.onBeforeCompile,s=nf.get(i)??[];s.push(e),nf.set(i,s),i.onBeforeCompile=((r,o)=>{n&&n.call(i,r,o),t(r,o)}),i.customProgramCacheKey=()=>s.join("|")}const Rb=(()=>{const i=new Uint8Array([128,128,255,255]),e=new gs(i,1,1,fn);return e.needsUpdate=!0,e})();function Cb(i,{kneeY:e,ankleY:t,originalLight:n,refined:s},r){const o=Ip(),a=un.original;return{uFiberTex:{value:o.fiberTex},uFiberNormalTex:{value:o.fiberNormalTex},uFiberMean:{value:o.fiberMean},uNormalMean:{value:o.normalMean},uCotton:{value:0},uCottonKnit:{value:0},uCottonRibs:{value:68},uFinish:{value:new C},uOriginalReturn:{value:new Me},uHosieryStyle:{value:new tt(...a.style)},uHosierySheen:{value:new tt(...a.sheen)},uHosieryDye:{value:new C(...a.dye)},uPatternTex:{value:ub()},uHosieryPattern:{value:new C(a.pattern,.045,0)},uHosieryColor:{value:new tt(...a.dye,a.tintMix)},uHosieryTrim:{value:new C(...a.trim)},uGlossScale:{value:1},uHemTop:{value:Number(a.hemTop)},uSkinHem:{value:0},uHemOffset:{value:new Me},uHemGrip:{value:new tt},uRainEnabled:{value:0},uRainTime:{value:0},uRainDrops:{value:new tt(0,1,1,0)},uRainSurface:{value:new tt(1,1,1,0)},uLegCenter:{value:i.surface.centers},uChartBounds:{value:new tt(i.surface.bottom,i.surface.span,e,t)},uLightBase:{value:n},uOriginalLight:{value:Number(n)},uSkinBase:{value:new He(r)},damageTex:{value:i.damageTex},previousDamageTex:{value:i.previousDamageTex},uRefined:{value:Number(s)},uBare:{value:0},uContactPoint:{value:new tt(0,0,0,0)},uContactNormal:{value:new tt(0,0,0,0)},uContactAxis:{value:new tt(0,0,0,0)},uFaessySeam:{value:0},uKnitBreak:{value:new C(1,1,0)},uBreakAnchor:{value:new C},uDamage:{value:0},uGrip:{value:new tt},uTravel:{value:new C},uSheer:{value:new Me(.76,.97)},uDetailNormal:{value:Rb},uHasDetailNormal:{value:0},uDetailTile:{value:new Me(42,52)},uSilkKeyDirView:Be.keyDirView,uYarnBounce:Be.backFill}}class Pb{count={value:0};data={value:this.allocate(8)};allocate(e){const t=new gs(new Float32Array(e*8),2,e,fn,Zn);return t.needsUpdate=!0,t}sync(e){e.length>this.data.value.image.height&&(this.data.value.dispose(),this.data.value=this.allocate(e.length*2));const t=this.data.value.image.data;e.forEach((n,s)=>t.set([...n.anchor.bind.toArray(),n.radius,...n.normal.toArray(),n.seed],s*8)),this.count.value=e.length,this.data.value.needsUpdate=!0}apply(e,t=!1){e.uniforms.previousDamageTex=this.data,e.uniforms.uFootHoles=this.count,e.fragmentShader=`uniform int uFootHoles;
`+e.fragmentShader.replace("if(uDamage<=0.) return vec4(0.);","return vec4(0.);").replace("#include <opaque_fragment>",`
        if (uFootHoles>0 && uDamage>0.) {
          float edge=2.;
          for (int i=0;i<uFootHoles;i++) {
            vec4 h=texelFetch(previousDamageTex,ivec2(0,i),0);
            if(h.x*vRestPos.x<=0.) continue;
            vec4 axis=texelFetch(previousDamageTex,ivec2(1,i),0);
            vec3 d=vRestPos-h.xyz;
            float depth=dot(axis.xyz,d);
            float r=sqrt(dot(d,d)+3.*depth*depth)/h.w;
            float fray=.075*sin(610.*d.z+axis.w)+.05*sin(dot(d,vec3(840.,321.,273.)));
            edge=min(edge,r+fray);
          }
          edge+=${t?"1.-vRimBlend":"smoothstep(uFootCut-.012,uFootCut-.002,vRestPos.y)"};
          float dist=edge-sqrt(uDamage);
          float rim=1.-smoothstep(.01,.16,abs(dist));
          if(dist<-.035) discard;
          outgoingLight=mix(outgoingLight,outgoingLight*.54+.04*weaveSheen,rim);
          diffuseColor.a=mix(diffuseColor.a,.99,rim)*smoothstep(-.035,.022,dist);
        }
        #include <opaque_fragment>`)}dispose(){this.data.value.dispose()}}function uh(i){return i.uRainEnabled.value>.5?"rain":i.uCotton.value||i.uHosieryPattern.value.x||i.uHosieryColor.value.w||i.uHemTop.value>0||i.uGlossScale.value!==1?"wardrobe":!1}const ru=`
uniform vec4 uChartBounds; // bind-space bottom, span, knee and ankle (metres)
vec2 HoseChart(vec3 p) {
  float f=clamp((p.y-uChartBounds.x)/uChartBounds.y,0.,1.)*${Rn-1}.;
  int j=min(int(f),${Rn-2});
  int k=j+(p.x>0.?${Rn}:0);
  vec2 r=p.xz-mix(uLegCenter[k],uLegCenter[k+1],f-float(j));
  return vec2(fract(atan(r.x,r.y)*.159154943091895+.5),p.y);
}`,Vp=`
varying vec3 vRestPos;
uniform vec2 uLegCenter[${2*Rn}];
uniform sampler2D uFiberTex;
uniform vec4 uFiberMean;
uniform float uRefined;
uniform vec4 uGrip;
uniform vec3 uTravel;
float silkHash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float silkNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(silkHash(i), silkHash(i + vec2(1.0, 0.0)), u.x),
    mix(silkHash(i + vec2(0.0, 1.0)), silkHash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

${ru}
vec2 periodic(vec2 d) { return vec2(d.x-round(d.x),d.y); }
float skinPores(vec2 skinChart,vec2 dx,vec2 dy,float detail) {
  if(detail<=0.) return 0.;
  if(uRefined>.5) {
    vec2 uv=vec2(cos(skinChart.x*6.2831853),sin(skinChart.x*6.2831853))*53.+skinChart.y*vec2(491.,-344.);
    return detail*.21*(silkNoise(uv)-.5);
  }
  const vec2 fine=vec2(8.,20.), coarse=vec2(2.,5.);
  float a=textureGrad(uFiberTex,skinChart*fine,dx*fine,dy*fine).a;
  float b=textureGrad(uFiberTex,skinChart*coarse,dx*coarse,dy*coarse).a;
  return detail*(.62*a+.38*b-uFiberMean.a);
}
float skinDetail(vec3 px,vec3 py) {
  return 1.-smoothstep(.00018,.00052,max(length(px),length(py)));
}
`,ou=`
uniform float uHemTop;
uniform vec2 uHemOffset;
uniform vec4 uHemGrip;
// The free part of the elastic stays against the leg while a rounded sector
// follows the fingers. Use the same wrapped chart distance as the picker.
float HoseHemArc(float u, float side)
{
  if (side * uHemGrip.y <= 0.) return 0.;
  float distanceU = abs(fract(u - uHemGrip.x + .5) - .5);
  return 1. - smoothstep(0.,.34,distanceU);
}

float HoseHemBell(float x, float width)
{
  return 1. - smoothstep(0., width, abs(x));
}

// The material below the first fold stays against the leg. Above it, extra
// courses pack progressively more densely towards the moving top edge.
float HoseFoldWidth(float travel)
{
  return .028 + .026 * smoothstep(0., .16, travel) + .020 * smoothstep(.12, .45, travel);
}

float HoseMaterialFoldWidth(float travel)
{
  return mix(.120, HoseFoldWidth(travel), smoothstep(0., .22, travel));
}

float HoseMaterialHeight(float y, float top, float hem)
{
  if (hem < 0. || hem == top) return y;
  if (y >= hem) return top + (y - hem);
  float travel = top - hem;
  float baseY = min(top, hem) - HoseMaterialFoldWidth(max(0., travel));
  if (y <= baseY) return y;
  float q = (y - baseY) / (hem - baseY);
  return travel > 0. ? y + travel*q*q : baseY + (top-baseY)*q;
}

float HoseFoldOverlap(float y, float top, float hem)
{
  float travel = top - hem, depth = hem - y;
  if (hem < 0. || travel <= .004 || depth < 0.) return 0.;
  float q = depth / HoseFoldWidth(travel);
  return smoothstep(.004,.065,travel) * (1.-smoothstep(.58,1.,q));
}

float HoseFoldInnerHeight(float materialY, float top, float hem)
{
  float travel = max(0., top-hem);
  return max(hem-HoseFoldWidth(travel),materialY-min(.120,.65*travel));
}

float HoseRollRelief(float y, float top, float hem)
{
  float travel = top - hem, depth = hem - y;
  if (hem < 0. || travel <= .006 || depth < 0.) return 0.;
  float q = depth / HoseFoldWidth(travel);
  if (q >= 1.) return 0.;
  float mass = smoothstep(.006,.155,travel) * (1. + .65*smoothstep(.10,.45,travel));
  return mass * (.0048*HoseHemBell(q-.25,.25)
     + .0033*HoseHemBell(q-.68,.28) - .0010*HoseHemBell(q-.47,.14));
}

// Normal displacement in bind metres. A low, broad skin shoulder meets a
// shallow elastic contact; gathered fabric stays on the covered side.
float HoseHemRelief(float depth, float y, float gather, float arc)
{
  if (depth < -.068 || depth > .078) return 0.;
  float taut = arc * uHemGrip.w;
  float shoulder = 4. * taut * (1.-arc);
  float soft = mix(.44,1.,smoothstep(.42,.59,y));
  // Spread the small skin displacement along the leg so the cuff does not
  // cut a narrow step into its silhouette. Grip adds pressure locally.
  float shoulderWidth = depth < -.018 ? .045 : .029;
  float skin = soft * ((.00110 + .00035*taut) * HoseHemBell(depth+.018,shoulderWidth)
            - (.00155 + .00050*taut) * HoseHemBell(depth-.003,.027));
  // Keep the resting welt thin. Its gathered mass and grip lift remain
  // separate from the skin and cannot fill the contact indentation.
  float cloth = smoothstep(.001,.012,depth);
  float lip = (.00045 + .0028*gather + .0020*taut) * HoseHemBell(depth-.011,.011 + .003*gather);
  float tent = .0056 * taut * arc * HoseHemBell(depth-.012,.033);
  float folds = .0022 * (HoseHemBell(depth-.015-.022*(1.-arc),.006)
             + .55*HoseHemBell(depth-.033-.034*(1.-arc),.008));
  return skin + cloth*(lip + tent) + shoulder*folds;
}
`,Gp=`
uniform float uRainTime, uRainEnabled;
uniform vec4 uRainDrops, uRainSurface;
float rainSat(float x) { return clamp(x,0.,1.); }
vec3 RainSeed(vec2 cell)
{
  vec3 p = fract(cell.xyx * vec3(.1031, .1030, .0973));
  p += dot(p, p.yzx + 33.33);
  return fract((p.xxy + p.yzz) * p.zyx);
}

// Small beads stay pinned to the leg while the larger drops slide past.
vec2 PinnedBeads(vec2 grid, float pixel, vec2 key)
{
  vec3 seed = RainSeed(floor(grid));
  vec2 q = fract(grid) - .5 - (seed.yz - .5) * .68;
  if (uRainDrops.y <= 0.) return vec2(0.);
  float radius = mix(.042, .121, seed.x * seed.x) * uRainDrops.y;
  float aa = max(.001, pixel * .52);
  float fade = (1. - smoothstep(.05, .24, pixel)) *
         smoothstep(.23, .62, fract(seed.x * 13.37 + seed.y * 5.7) + uRainDrops.x);
  float d = length(q);
  float body = 1. - smoothstep(radius - aa, radius + aa, d);
  vec2 glint = q - radius * key;
  float shine = 1. - smoothstep(.12 * radius, .39 * radius + aa, length(glint));
  shine *= rainSat(radius / aa);
  float crescent = smoothstep(.40 * radius, .81 * radius, d) * rainSat(-q.y / radius);
  return vec2(body, shine + .55 * crescent * body) * fade;
}

// Keep absorption in the yarn separate from the light returned by free water.
struct KnitRain
{
  float moisture;
  float film;
  float shadow;
  float reflection;
};

// The hosiery chart wraps once around the leg. Height is in metres.
// halfTS is the light/view half-vector in the across, along and normal frame.
KnitRain RainOnKnit(vec2 chart, float leg, vec2 footprint, vec3 halfTS)
{
  float u = fract(chart.x + (leg < 0. ? .371 : .817));
  float lane = u * 10.;
  float column = floor(lane);
  float h = chart.y * 3.6 + fract(column * .618 + leg * .24);
  vec3 seed = RainSeed(vec2(column + leg * 17., floor(h)));
  float phase = fract((uRainTime * uRainDrops.z + uRainDrops.w) * (.198 + seed.z * .144) + seed.y);
  float gather = smoothstep(.01, .24, phase);
  float travel = rainSat((phase - .17 - .08 * seed.x) * 1.68);
  // Surface tension briefly pins some drops to a course of yarn.
  float hold = .28 + .26 * seed.y;
  float slip = travel + seed.x * .105 * (smoothstep(hold + .09, hold + .24, travel)
                     - smoothstep(hold - .08, hold + .09, travel));
  float slide = slip * slip * (1.42 - .42 * slip);
  float start = .88 - .09 * seed.y;
  float head = start - slide * (.62 + .12 * seed.z);
  float y = fract(h);
  float laneWidth = mix(.026, .046, smoothstep(.12, .70, chart.y));
  float centre = .50 + .43 * (seed.x - .5) + .055 * sin(15.*y + 21.*seed.y)
         + .027 * sin(36.*y + 17.*seed.z);
  float x = (fract(lane) - centre) * laneWidth;
  float dy = (y - head) / 3.6;
  float aa = max(.0001, max(footprint.x * laneWidth * 10., footprint.y) * .55);
  float visible = (1. - smoothstep(.0035, .010, aa)) * smoothstep(.08, .29, seed.x + uRainDrops.x);
  float merged = smoothstep(.033, .063, start - head);
  float dropSize = max(.001, uRainDrops.y);
  if (uRainDrops.y <= 0.) visible = 0.;
  float radius = (.0031 + .0020 * seed.z) * (.42 + .52 * gather + .15 * merged) * dropSize;
  vec2 p = vec2(x * (1. + (.15 + .54 * slip) * rainSat(dy / radius)),
           dy / (1.04 + .73 * slip));
  // A small pinned bead merges into the descending head before it accelerates.
  float d = length(p) - radius;
  vec2 pinned = vec2(x, (y - start + .057) / 3.6);
  float pinRadius = .0021 * dropSize;
  float pin = length(pinned) - pinRadius;
  float join = rainSat(1. - abs(d - pin) / .003);
  float unionD = min(d, pin) - .00075 * join * join;
  float edge = mix(unionD, d, smoothstep(.053, .074, start - head));
  float body = (1. - smoothstep(-aa, aa, edge)) * gather * (1. - smoothstep(.78, .89, phase));
  // A spherical cap bends the highlight with the key light. Flatten the
  // slope along the length of a moving drop and filter subpixel glints.
  vec2 cap = mix(p / radius, pinned / pinRadius, smoothstep(-.001, .001, d - pin) * (1. - merged));
  vec2 slope = cap * vec2(.92, .90 - .18 * slip);
  vec3 dropNormal = vec3(slope, sqrt(rainSat(1. - dot(slope, slope))));
  // The sky gives a short curved catchlight even when the key lies
  // beyond the sides of the cap. Leave the centre optically clear.
  vec2 skyOffset = dropNormal.xy - vec2(.28 * halfTS.x - .18, .43);
  float sky = rainSat(1. - dot(skyOffset * skyOffset, vec2(8., 24.)));
  float detail = rainSat(radius / (aa * 2.4));
  float sparkle = exp2((rainSat(dot(dropNormal, halfTS)) - 1.) * (22. + 50. * detail));
  float rimMask = smoothstep(-.42 * radius, -.04 * radius, edge);
  float focus = rainSat(1. - 3.6 * abs(cap.y + .62 + .11 * halfTS.y - .48 * cap.x * cap.x)
              - 1.22 * abs(cap.x + .24 * halfTS.x));
  float shine = body * ((.44 + .74 * detail) * sparkle + .66 * focus + .76 * sky * sky);

  // Water breaks up behind the moving head. The wider damp mark outlives
  // the small glints, and fades from its oldest end first.
  float age = rainSat(dy * 5. / max(.01, uRainSurface.x));
  float breaks = sin(65.*y + 18.*seed.x + 2.*sin(29.*y + 6.*seed.z));
  float width = mix(.00195, .00045, age) * (1. + .29 * breaks) * uRainDrops.y;
  float reach = max(0., uRainSurface.x - 1.) * .085;
  float trail = smoothstep(0., .008, dy) * smoothstep(0., .05, start + reach - y)
        * smoothstep(0., .025, uRainSurface.x * .235 - dy)
        * (1. - smoothstep(.65, 1., phase + .21 * age));
  float path = trail * (1. - smoothstep(width*.4, width + aa, abs(x)));
  float ridge = path * smoothstep(-.52, .72, breaks) * (1. - age) * detail;
  float wick = trail * (1. - smoothstep(width, width * 3.6 + aa, abs(x)));
  vec2 mist = PinnedBeads(vec2(u * 25., chart.y * 66. + leg), aa * 150.,
               clamp(.55 * halfTS.xy, vec2(-.46), vec2(.46)));

  // Periodic in U, so the mottling meets at the back seam. Only the
  // wettest pockets hold enough surface water for a separate reflection.
  float angle = u * 6.2831853;
  float ripple = sin(chart.y*47. + angle) * sin(chart.y*19. - angle*3.);
  float pool = sin(angle*4. + chart.y*13. + .84*ripple) * sin(angle*2. - chart.y*23.);
  float soak = smoothstep(-.72, .86, pool + .31*ripple);
  KnitRain rain;
  rain.moisture = rainSat(.30 + .60 * soak + visible * .40 * wick) * uRainSurface.y;
  rain.film = rainSat(smoothstep(.66, 1., soak) * .66 + visible * path) * uRainSurface.y;
  rain.shadow = visible * (body * (.045 + .22 * rimMask + .19 * rainSat(cap.y)) + .045 * path)
        + .08 * mist.x;
  rain.reflection = (visible * (shine + .19 * ridge * (1. - body)) + .39 * mist.y) * uRainSurface.z;
  return rain;
}
`,Db=`
${Vp}
uniform sampler2D damageTex,previousDamageTex,uDetailNormal,uFiberNormalTex;
uniform vec4 uHosieryStyle,uHosierySheen,uNormalMean;
uniform vec3 uFinish; // scattered filaments, satin, brushed pile
uniform vec2 uOriginalReturn;
uniform float uCotton,uYarnBounce,uGlossScale;
varying vec3 vWale;
uniform vec3 uKnitBreak,uBreakAnchor,uSilkKeyDirView,uHosieryDye;
uniform vec2 uSheer,uDetailTile;
uniform float uDamage,uHasDetailNormal;
vec2 atlasUV(vec2 c) { return vec2(c.x,((c.y-uChartBounds.x)/uChartBounds.y+step(0.,vRestPos.x))*.5); }

// Elliptical nap along the wale, adapted from Silk & Shade, ToonBody.shader
// (MIT, Copyright (c) 2026 Li ChangLong). Reproject onto each curved yarn.
float knitNap(vec3 n,vec3 wale,vec3 h,float rough) {
  vec3 across=normalize(cross(wale,n)+vec3(1e-8));
  vec2 ha=vec2(dot(h,across),dot(h,cross(n,across)));
  return exp2(-dot(ha*ha,mix(vec2(42.,4.2),vec2(6.,1.6),rough)))*max(0.,dot(n,h));
}

vec4 sampleDamage(vec2 c,vec2 dx,vec2 dy) {
  if(uDamage<=0.) return vec4(0.);
  vec2 uv=atlasUV(c);
  // Guard rows and bounded gradients prevent coarse mips bleeding into the other leg.
  dx=clamp(dx,vec2(-.012),vec2(.012))*vec2(1.,.5/uChartBounds.y);
  dy=clamp(dy,vec2(-.012),vec2(.012))*vec2(1.,.5/uChartBounds.y);
  vec4 now=textureGrad(damageTex,uv,dx,dy);
  if(uKnitBreak.x<.42) {
    vec4 prev=textureGrad(previousDamageTex,uv,dx,dy)*uKnitBreak.z;
    float along=abs(c.y-uBreakAnchor.y)/max(.001,uKnitBreak.y);
    float stagger=fract(floor(c.y*360.)*.618034+floor(c.x*170.)*.137);
    float arrival=.012+.13*min(1.,along)+.05*min(1.,length(vRestPos.xz-uBreakAnchor.xz)*27.)
      +.04*stagger+.15*clamp((along-1.)*.43,0.,1.);
    float pressure=mix(prev.a,now.a,smoothstep(.03,.20,uKnitBreak.x-.13*min(1.,along)));
    now=mix(prev,now,smoothstep(arrival,arrival+.032,uKnitBreak.x));
    now.a=pressure;
  }
  return now*uDamage;
}
float PressureHeight(vec2 uv) {
  float field=sampleDamage(uv,vec2(2.,0.)/1024.,vec2(0.,2.)/1024.).a;
  float groove=1.-smoothstep(0.,.21,abs(field-.38));
  float dome=clamp((field-.36)/.64,0.,1.);
  return .00215*dome-.00085*groove;
}
`,Lb=`
${ou}
uniform sampler2D uPatternTex;
uniform float uCottonKnit,uCottonRibs;
uniform vec3 uHosieryPattern; // weave, material cuff width, cuff style
uniform vec4 uHosieryColor;   // linear albedo and replacement weight
uniform vec3 uHosieryTrim;

// Cuff masks in material space. Return trim coverage, elastic density and
// relief separately so an ivory stripe can stay as opaque as the black welt.
vec3 cuffMasks(vec2 c,vec2 dx,vec2 dy) {
  float d=uHemTop-c.y, aa=max(.00035,abs(dx.y)+abs(dy.y));
  float band=1.-smoothstep(uHosieryPattern.y-aa,uHosieryPattern.y+aa,d);
  if(uHosieryPattern.z==5.) {
    float lip=1.-smoothstep(.0005-aa,.0023+aa,abs(d-.0026));
    float seam=1.-smoothstep(.0004-aa,.0012+aa,abs(d-uHosieryPattern.y+.002));
    return vec3(band*(.48+.28*seam),band,band*(.32*lip+.17*seam));
  }
  if(uHosieryPattern.z==4.) {
    // Two-ply ribs in cylindrical coordinates. Remove stripe contrast past
    // the sampling limit instead of aliasing with the high-frequency yarn.
    float detail=1.-smoothstep(.19,.46,max(abs(dx.x),abs(dy.x))*52.);
    if(uRefined>.5 && uCotton>.5) detail=1.-smoothstep(.105,.305,52.*length(vec2(dx.x,dy.x)));
    float rib=.5+.5*cos(326.725636*c.x)*detail;
    float lip=1.-smoothstep(.001-aa,.003+aa,abs(d-.0035));
    float seam=1.-smoothstep(.001-aa,.002+aa,abs(d-uHosieryPattern.y+.003));
    return vec3(band*(.16+.54*rib+.23*seam),band,band*(.55*rib+.42*lip+.22*seam));
  }
  if(uHosieryPattern.z==1.) {
    vec2 scale=vec2(10.,23.);
    vec4 lace=textureGrad(uPatternTex,c*scale,dx*scale,dy*scale);
    float scallop=.040+.004*cos(62.831853*c.x);
    float edge=1.-smoothstep(.0009-aa,.0009+aa,abs(d-scallop));
    float inset=1.-smoothstep(scallop-aa,scallop+aa,d);
    float welt=1.-smoothstep(.005-aa,.008+aa,d);
    float motif=max(welt,max(edge,inset*max(lace.r,.68*lace.a)));
    return vec3(motif,max(motif,.16*inset),motif);
  }
  if(uHosieryPattern.z==2.) {
    float dist=min(abs(d-.010),abs(d-.025));
    float stripe=1.-smoothstep(.0024-aa,.0024+aa,dist);
    return vec3(stripe,band,.14*stripe);
  }
  float piping=1.-smoothstep(.0007-aa,.0007+aa,abs(d-.037));
  return vec3(band,band,piping);
}
`,Wp=i=>`
  if(uHemTop>0. && aBoundaryPin>0.) {
    float offset=aRestPos.x<0.?uHemOffset.x:uHemOffset.y;
    float sector=HoseHemArc(HoseChart(aRestPos).x,aRestPos.x);
    float top=uHemTop+offset+sector*uHemGrip.z;
    float depth=top-aRestPos.y;
    float relief=HoseHemRelief(depth,aRestPos.y,smoothstep(0.,.24,-offset),sector)
      +HoseRollRelief(aRestPos.y,uHemTop,top);
    transformed+=aRestNormal*(aBoundaryPin*${i?"min(relief,0.)":"relief"});
  }
`,Ib=`
  vec2 skinChart=chart;
  vec2 skinDx=periodic(dFdx(chart)),skinDy=periodic(dFdy(chart));
  float hemHeight=uHemTop,hem=0.,covered=1.,overlap=0.,foldLight=0.,skinContact=0.;
  if(uHemTop>0.) {
    float offset=vRestPos.x<0.?uHemOffset.x:uHemOffset.y;
    float sector=HoseHemArc(chart.x,vRestPos.x);
    hemHeight+=offset+sector*uHemGrip.z;
    hem=hemHeight-chart.y;
    float aa=max(fwidth(hem),.00035);
    covered=smoothstep(-aa,aa,hem);
    float gather=smoothstep(0.,.24,-offset),load=sector*uHemGrip.w;
    float relief=HoseHemRelief(hem,chart.y,gather,sector)+HoseRollRelief(chart.y,uHemTop,hemHeight);
    vec3 U=cross(-dFdy(vViewPosition),silkN),W=cross(silkN,-dFdx(vViewPosition));
    float det=dot(-dFdx(vViewPosition),U),inv=sign(det)/max(abs(det),1e-12);
    vec3 slope=(U*dFdx(relief)+W*dFdy(relief))*inv;
    slope*=inversesqrt(1.+dot(slope,slope));
    silkN=normalize(silkN-mix(.74,.93,smoothstep(-.001,.012,hem))*slope);
    silkNdv=clamp(dot(silkN,silkV),0.,1.);
    sunlight=smoothstep(-.30,.74,dot(silkN,sun));
    skinContact=HoseHemBell(hem+.0005,.0017+.5*aa)*(.28+.08*gather+.10*load);
    float travel=max(0.,uHemTop-hemHeight);
    foldLight=(.035+.14*gather+.07*load)*HoseHemBell(hem-.011,.010+aa)
      -(.025+.16*gather+.10*load)*HoseHemBell(hem-.024,.009+aa)
      -.07*smoothstep(.006,.155,travel)*HoseHemBell(hem/HoseFoldWidth(travel)-.47,.13);
    overlap=HoseFoldOverlap(chart.y,uHemTop,hemHeight);
    chart.y=HoseMaterialHeight(chart.y,uHemTop,hemHeight);
  }`,kb=`
  vec4 wornDamage=sampleDamage(chart,dx,dy);
  float backingTurn=0.,doubleTurn=overlap;
  vec2 innerChart=vec2(chart.x,HoseFoldInnerHeight(chart.y,uHemTop,hemHeight));
  vec2 innerDx=vec2(dx.x,dFdx(innerChart.y)),innerDy=vec2(dy.x,dFdy(innerChart.y));
  if(uHemTop>0. && uDamage>0.) {
    if(overlap>0.) {
      vec4 backing=sampleDamage(innerChart,innerDx,innerDy);
      float cut=wornDamage.r,intact=overlap*(1.-backing.r);
      wornDamage.r*=1.-intact;
      backingTurn=cut*intact/max(.001,1.-wornDamage.r);
      doubleTurn=(1.-cut)*intact/max(.001,1.-wornDamage.r);
      wornDamage.gb=wornDamage.gb*vec2(1.-.55*overlap,1.-overlap)+cut*overlap*backing.gb;
      wornDamage.a*=1.-overlap;
    }
    wornDamage*=covered;
  }`,Nb=`
  float design=uHosieryPattern.x,trimMask=0.,embroidery=0.,welt=0.;
  float pileHeight=0.,pileLight=0.,fuzz=0.;
  if(design==1.) {
    trimMask=smoothstep(-.06,1.65,(chart.y-uChartBounds.w)/(uChartBounds.z-uChartBounds.w));
    baseAlpha*=1.-.26*trimMask;
  } else if(design>=2. && design<=4.) {
    vec2 scale=design==4.?vec2(22.,58.):vec2(6.,14.);
    vec3 tile=textureGrad(uPatternTex,chart*scale,dx*scale,dy*scale).rgb;
    if(design==4.) {
      // Project the cords onto the backing, keeping the centre of a cell
      // clear. The contact fades as soon as the net lifts off the skin.
      vec2 blur=max(vec2(.047),max(abs(dx*scale),abs(dy*scale)));
      float shadow=textureGrad(uPatternTex,chart*scale+vec2(.014,.020),
        vec2(blur.x,0.),vec2(0.,blur.y)).b;
      skinContact+=.33*shadow*covered*(1.-smoothstep(0.,.004,vLift));
      baseAlpha=.96*tile.b*clamp(uHosieryStyle.w/1.22,.45,1.04);
      embroidery=tile.b;
      trimMask=.45*tile.b;
    } else {
      embroidery=design==2.?tile.r:tile.g;
      trimMask=embroidery;
      baseAlpha=mix(baseAlpha,.991,embroidery);
    }
  }
  if(uHemTop>0. && uHosieryPattern.z>0.) {
    vec3 masks=cuffMasks(chart,dx,dy);
    if(backingTurn>.001) masks=mix(masks,cuffMasks(innerChart,innerDx,innerDy),backingTurn);
    welt=masks.y;
    trimMask=trimMask*(1.-welt)+masks.x;
    embroidery=embroidery*(1.-welt)+masks.z;
    baseAlpha=mix(baseAlpha,.993,welt);
    baseAlpha+=doubleTurn*baseAlpha*(1.-baseAlpha);
  }
  if (uCotton>.5 && design!=4.) {
    float cottonOpacity=.999-.012*uHosieryStyle.y-.083*stretchExt*stretchExt;
    baseAlpha=max(baseAlpha,cottonOpacity);
    // Retain the fine V-shaped jersey knit under the coarser yarn. Each
    // construction has its own fibre relief, independently of the cuff.
    fleck+=.27*macroDetail*mass;
    if(uCottonKnit==4.) {
      float footprint=uCottonRibs*length(vec2(dx.x,dy.x));
      float lod=1.-smoothstep(.085,.285,footprint);
      float phase=(.36*grain+.18*sin(510.*chart.y))*
        (1.-smoothstep(.06,.22,max(footprint,81.*length(vec2(dx.y,dy.y)))));
      float rib=cos(6.2831853*uCottonRibs*chart.x+phase)*lod;
      pileHeight=.000095*rib;
      pileLight=.055*rib;
    } else if(uCottonKnit>0.) {
      vec2 tileScale=uCottonKnit==3.?fineScale:vec2(4.,13.);
      vec4 pile=textureGrad(uDetailNormal,chart*tileScale,dx*tileScale,dy*tileScale);
      if(backingTurn>.001)
        pile=mix(pile,textureGrad(uDetailNormal,innerChart*tileScale,innerDx*tileScale,innerDy*tileScale),backingTurn);
      // Projected frequency along both screen axes, including the receding
      // contour. Mips filter the small loops before the envelope fades.
      float footprint=max(length(dx*tileScale),length(dy*tileScale));
      float resolved=1.-smoothstep(.004,.014,footprint);
      if(uCottonKnit==1.) {
        float loops=(pile.r-.46)*resolved;
        pileHeight=.00018*loops;
        pileLight=.212*loops;
        fuzz=.92;
      } else if(uCottonKnit==2.) {
        float cell=(pile.g-.44)*(1.-smoothstep(.026,.058,footprint));
        pileHeight=.00052*cell;
        pileLight=.194*cell;
      } else {
        // Two different staple lengths in the dye, not a raised grid.
        pileLight=.76*(pile.b-.5)+.45*(pile.a-.5);
        fuzz=.23;
      }
    }
    float flatCuff=uHosieryPattern.z==5.?1.:0.;
    pileHeight*=1.-welt*(.88-.26*flatCuff);
    pileLight*=1.-welt*(.88-.26*flatCuff);
  }
  vec3 yarnDye=mix(uHosieryColor.rgb,uHosieryTrim,trimMask);
  if(uCotton>.5 || design>=2. || uHemTop>0.) {
    vec3 U=cross(py,silkN),W=cross(silkN,px);
    float det=dot(px,U);
    float height=design==3.?.00029:.00054;
    float reliefHeight=height*embroidery+pileHeight;
    vec3 relief=(U*dFdx(reliefHeight)+W*dFdy(reliefHeight))*(sign(det)/max(1e-12,abs(det)));
    // The cuff's pattern can continue above the hem in texture space.
    // Apply its perturbed normal only where the stocking actually covers skin.
    silkN=normalize(silkN-covered*relief*inversesqrt(1.+3.*dot(relief,relief)));
    sunlight=smoothstep(-.30,.74,dot(silkN,sun));
  }`,Fb=`
  float tintMix=uHosieryColor.w;
  if(tintMix==0. && (design>0. || uHemTop>0.)) {
    tintMix=trimMask;
    yarnDye=uHosieryTrim;
  }
  float occlusion=1.-inner*(.10+.23*thigh);
  float keyWrap=smoothstep(-.47,1.,dot(silkN,sun));
  vec3 yarnIrradiance=mix(vec3(.30,.27,.35),vec3(.96,.93,.90),keyWrap)
    +vec3(.14,.16,.20)*skylight*(1.-.62*keyWrap)
    +vec3(.11,.085,.065)*(1.-smoothstep(-.85,.15,silkN.y));
  #ifdef LIGHT_STOCKING_BASE
    if (uOriginalLight > .5) {
      // Cool pearl fibre over the warm underlay, retaining the B02 knee gradient.
      yarnDye = diffuseColor.rgb * vec3(.99,1.12,1.16) + vec3(.025,.068,.105);
      if(trimMask>0.) yarnDye=mix(yarnDye,uHosieryTrim,trimMask);
      yarnIrradiance = mix(yarnIrradiance,vec3(1.,.99,1.02),.22);
    }
  #endif
  vec3 dyedThread=yarnDye*yarnIrradiance*occlusion*(.64+.36*silkNdv)
    *(1.+.10*weaveSheen-.14*stretchCrease+.11*embroidery);
  thread=mix(thread,dyedThread,tintMix);`,Ub=`
  // B02 is nearly black. Reconstruct the lit albedo before adding the
  // filament highlights, without multiplying the authored dye twice.
  outgoingLight=mix(outgoingLight*uHosieryDye,dyedThread,tintMix);
  // Replacement dyes bypass the dark B02 reflection. Keep a soft fibre
  // response when the original finish is paired with a different colour.
  if(uHosierySheen.y==0.) reflected+=tintMix*.018*nap*sunlight;
  if(tintMix>0. && design==0. && uHemTop==0.)
    pearl*=mix(vec3(1.),uHosieryTrim,.68);
  float satin=uHosieryPattern.z==3.?welt:0.;
  // A jacquard changes the dominant thread direction. Lace catches light
  // along the raised thread, a satin welt retains its own continuous shine.
  float crossNap=design==3.?knitNap(silkN,cross(silkN,silkLegT),silkH,.48):nap;
  reflected+=(crossNap*.035*embroidery+nap*.105*satin)*(.24+.76*sunlight);
  if(uCotton>.5) {
    // Diffuse bounce from the spun fibres is visible even on very dark cotton.
    outgoingLight+=vec3(.017,.016,.018)*occlusion*(.09+.91*keyWrap*silkNdv);
    outgoingLight*=1.+.20*fleck+.06*embroidery+pileLight;
    outgoingLight+=vec3(.021,.019,.017)*fuzz*(.28+.72*grazing);
    reflected=reflected*.22+.012*grazing*(.5+.5*skylight);
  }
`,Ob=`
  if(uRainEnabled>.5) {
    vec3 across=normalize(cross(silkLegT,silkN)+vec3(1e-8));
    vec3 along=cross(silkN,across);
    vec3 halfTS=vec3(dot(silkH,across),dot(silkH,along),max(0.,dot(silkN,silkH)));
    // Drops move in metres on the visible surface, including the exposed leg.
    KnitRain rain=RainOnKnit(skinChart,sign(vRestPos.x),max(abs(skinDx),abs(skinDy)),halfTS);
    float cloth=clamp(clothAlpha*2.65,0.,1.);
    float warm=clamp((yarnDye.r-yarnDye.b)*2.6,0.,1.);
    float pale=smoothstep(.52,.78,min(yarnDye.r,yarnDye.g));
    float uptake=(.23-.024*pale-.016*warm)*rain.moisture;
    float film=mix(.22,.32+.68*clamp(uHosierySheen.y*3.,0.,1.),cloth)*rain.film;
    float fresnel=.022+.22*pow(1.-silkNdv,4.);
    float filmLight=film*(fresnel+(.078-.046*uHosierySheen.x)*nap)*uRainSurface.z;
    float light=(.48+.52*sunlight)*occlusion;
    vec3 spec=min(outgoingLight,drySpec*clothAlpha);
    vec3 waterTint=mix(vec3(.91,.94,1.),vec3(1.,.94,.90),warm*.6);
    outgoingLight=(outgoingLight-spec)*(1.-cloth*uptake)+spec*(1.+cloth*rain.moisture*.14);
    outgoingLight+=waterTint*filmLight*light;
    outgoingLight=outgoingLight*(1.-rain.shadow)+vec3(.94,.98,1.)*rain.reflection*light;
  }`,Xp=i=>`
      float key=smoothstep(-.45,1.0,dot(N,sun));
      float nh=max(dot(N,silkH),0.);
      #ifdef SILK_SOFT_SKIN
        vec3 flesh=softSkin(N,vViewPosition,vRestPos,vec3(1.),0.,0.,0.);
      #else
      float skyFill=smoothstep(-.35,.95,dot(N,sky));
      float floorBounce=1.-smoothstep(-.85,.15,N.y);
      float ndvAbs=abs(dot(N,silkV));
      float volume=mix(.84,1.03,pow(ndvAbs,.72));
      float blush=knee*(.08+.24*max(0.,vRestNormal.z))+.10*inner*thigh;
      float pores=skinPores(${i?"skinChart,skinDx,skinDy":"chart,dx,dy"},skinDetail(px,py));
      // Match StockingSkinUnderlay (0xe1c2b1 -> linear ~0.75, 0.54, 0.44) with warm daylight studio lighting:
      // warm sun key + neutral-cool sky fill + warm brick bounce so side/backlit skin NEVER turns bruised purple.
      vec3 skinBase=mix(vec3(.75,.54,.44),vec3(.80,.47,.39),blush);
      #ifdef LIGHT_STOCKING_BASE
        skinBase=mix(uSkinBase,vec3(.86,.50,.43),blush);
      #endif
      vec3 litSkin=vec3(.98,.94,.91);
      vec3 shadeSkin=vec3(.68,.54,.52);
      vec3 studioLight=mix(shadeSkin,litSkin,key)+vec3(.13,.13,.15)*skyFill*(1.-.55*key)+vec3(.10,.08,.065)*floorBounce;
      vec3 flesh=skinBase*studioLight*volume;
      flesh*=(1.-inner*(.07+.11*thigh))*(1.+.105*pores+.03*(skinGrain-.5));
      flesh+=vec3(.055,.040,.030)*pow(nh,12.)*key;
      #endif
`,Bb=`
  if(design==4. || (uHemTop>0. && covered<1.)) {
      vec3 N=silkN;
      float skinGrain=silkNoise(vRestPos.xy*180.+vRestPos.z*90.);
${Xp(!0)}
      flesh*=1.-skinContact;
      float cloth=design==4.?diffuseColor.a*covered:covered;
      float layer=design==4.?cloth:cloth*diffuseColor.a;
      float skin=(1.-cloth)*(1.-smoothstep(.0015,.009,vLift));
      diffuseColor.a=layer+skin;
      if(diffuseColor.a<.005) discard;
      outgoingLight=(layer*outgoingLight+skin*flesh)/diffuseColor.a;
  }`,Hb=i=>`
  if(uDamage>0.) {
    vec4 damage=${i?"wornDamage":"sampleDamage(chart,dx,dy)"};
    if(dot(damage,vec4(1.))>0.) {
      float liftDetach=smoothstep(.0015,.009,vLift);
      float skinGrain=silkNoise(vRestPos.xy*180.+vRestPos.z*90.);
      vec3 U=cross(py,silkN),W=cross(silkN,px);
      float det=dot(px,U),inv=sign(det)/max(1e-12,abs(det));
      vec2 chartLight=(dx*dot(U,sun)+dy*dot(W,sun))*inv;
      vec3 slope=vec3(0.);
      if(damage.a>.07) {
        vec2 du=vec2(5.,0.)/1024., dv=vec2(0.,2.)/1024.;
        vec2 g=vec2(PressureHeight(chart+du)-PressureHeight(chart-du),
                    PressureHeight(chart+dv)-PressureHeight(chart-dv))/(2.*vec2(du.x,dv.y));
        slope=(U*dot(g,dx)+W*dot(g,dy))*inv*(1.-liftDetach);
        slope*=inversesqrt(1.+1.15*dot(slope,slope));
      }
      float reliefLight=clamp(-dot(slope,sun),-.55,.55);
      vec3 N=normalize(silkN-slope*mix(.36,1.03,damage.r));
${Xp(i)}      vec2 uv=atlasUV(chart);
      vec2 castOffset=clamp(chartLight*.0018,vec2(-.012),vec2(.012))*vec2(1.,.5/uChartBounds.y);
      float openAround=textureLod(damageTex,uv,3.7).r;
      float lipShadow=damage.r*(1.-textureLod(damageTex,uv+castOffset,2.55).r);
      float contact=(.44*damage.g+.38*damage.r*(1.-openAround)+.82*lipShadow)*(1.-liftDetach);
      float compression=(1.-smoothstep(.0,.17,abs(damage.a-.40)))*(1.-liftDetach);
      float release=smoothstep(.39,.91,damage.a);
      float paleYarn=smoothstep(.16,.52,dot(outgoingLight,vec3(.213,.715,.072)));
      flesh*=1.+damage.r*(.36*reliefLight-.11+.085*release);
      flesh*=1.-vec3(.06,.09,.09)*compression*(1.-.55*paleYarn)
        -mix(vec3(.24,.26,.28),vec3(.06,.085,.095),paleYarn)*contact;
      flesh+=vec3(.042,.028,.020)*smoothstep(.41,.94,damage.a)*pow(nh,16.)*key;

      float rimWeight=macroDetail*clamp(2.*damage.g,0.,1.)*clamp(1.-damage.b,0.,1.);
      float missing=mix(damage.r,smoothstep(.15,.85,damage.r-.24*mass-.06*weaveSheen),rimWeight);
      float rim=damage.g*(1.-missing)*(1.+.18*weaveSheen);
      // Soften rim darkening on tiny trapped scraps surrounded by openings and keep pale/white rolled rims clean & luminous.
      float scrapRelief=1.-.42*smoothstep(.55,.92,openAround);
      vec3 layerYarn=outgoingLight*(1.-mix(.42,.07,paleYarn)*rim*scrapRelief
        -mix(.22,.05,paleYarn)*damage.b-mix(.10,.03,paleYarn)*compression);
      layerYarn+=vec3(.028,.020,.022)*uHosieryDye*rim*clamp(.35+reliefLight,0.,1.)*(.45+.55*key)*uHosierySheen.z${i?"*uGlossScale":""};
      layerYarn+=vec3(.095,.092,.100)*paleYarn*rim*clamp(.42+reliefLight,0.,1.)*(.55+.45*key);
      float opacity=mix(diffuseColor.a,.997,clamp(rim*scrapRelief+.83*damage.b,0.,1.));
      float yarnAlpha=opacity*(1.-missing);${i?`
      if(design==4.) yarnAlpha=baseAlpha*(1.-missing);
      clothAlpha=yarnAlpha*covered;`:""}
      // Resting tears show pressure-relieved skin directly; lifted cloth opens into a true see-through hole.
      float damageReveal=max(missing,smoothstep(0.,.9,damage.a)*.16)*(1.-liftDetach);
      float backing=(1.-yarnAlpha)*damageReveal;
      diffuseColor.a=yarnAlpha+backing;
      if(diffuseColor.a<.005 && liftDetach>.2) discard;
      outgoingLight=(layerYarn*yarnAlpha+flesh*backing)/max(.0001,diffuseColor.a);
    }
  }
`,zb=i=>`
  vec2 chart=HoseChart(vRestPos);${i?Ib:""}
  vec2 dx=periodic(dFdx(chart)), dy=periodic(dFdy(chart));${i?kb:""}
  vec3 px=-dFdx(vViewPosition), py=-dFdy(vViewPosition);
  vec2 repeat=mix(vec2(6.,15.),vec2(3.,8.),uCotton);
  vec2 fineScale=mix(vec2(12.,27.),vec2(5.,12.),uCotton);
  vec2 loops=max(abs(dx),abs(dy))*vec2(38.,46.);
  vec2 footprint=loops*repeat, fineFootprint=loops*fineScale;
  float midPx=max(footprint.x,footprint.y);
  float midDetail=(1.-smoothstep(.36,.66,midPx))*
    (1.-smoothstep(.00072,.00091,min(length(px),length(py))));
  float macroDetail=1.-smoothstep(.19,.415,max(fineFootprint.x,fineFootprint.y));
  float pileFilter=uRefined*max(uCotton,uFinish.z);
  float pixelWidth=max(length(px),length(py));
  if(pileFilter>.5) {
    vec2 size=sqrt(dx*dx+dy*dy)*vec2(38.,46.);
    midPx=max(size.x*repeat.x,size.y*repeat.y);
    midDetail=(1.-smoothstep(.17,.36,midPx))*(1.-smoothstep(.00038,.00075,pixelWidth));
    macroDetail=1.-smoothstep(.145,.325,max(size.x*fineScale.x,size.y*fineScale.y));
  }
  vec4 mid=uFiberMean, fine=uFiberMean;
  vec4 fiberNormal=uNormalMean;
  if(midDetail>0.) mid=textureGrad(uFiberTex,chart*repeat,dx*repeat,dy*repeat);${i?`
  if(backingTurn>.001 && midDetail>0.)
    mid=mix(mid,textureGrad(uFiberTex,innerChart*repeat,innerDx*repeat,innerDy*repeat),backingTurn);`:""}
  if(macroDetail>0.) {
    fine=textureGrad(uFiberTex,chart*fineScale,dx*fineScale,dy*fineScale);
    fiberNormal=textureGrad(uFiberNormalTex,chart*fineScale,dx*fineScale,dy*fineScale);${i?`
    if(backingTurn>.001) {
      fine=mix(fine,textureGrad(uFiberTex,innerChart*fineScale,innerDx*fineScale,innerDy*fineScale),backingTurn);
      fiberNormal=mix(fiberNormal,textureGrad(uFiberNormalTex,innerChart*fineScale,innerDx*fineScale,innerDy*fineScale),backingTurn);
    }`:""}
  }
  // Suppress the regular mid-scale carrier before Nyquist. Dye varies slowly
  // enough to survive another octave. Do not superimpose two grids at macro.
  float midStitch=(1.-smoothstep(.18,.39,midPx))*(1.-macroDetail);
  // The same twist / dye tile bridges smooth distant cloth and resolved
  // stitches. U repeats an integer number of times around each leg.
  vec2 yarnScale=vec2(1.+uCotton,2.);
  vec4 yarn=textureGrad(uFiberTex,chart*yarnScale,dx*yarnScale,dy*yarnScale);${i?`
  if(backingTurn>.001)
    yarn=mix(yarn,textureGrad(uFiberTex,innerChart*yarnScale,innerDx*yarnScale,innerDy*yarnScale),backingTurn);`:""}
  float grain=(yarn.a-uFiberMean.a)*(1.-macroDetail);
  // The alpha tile contains large patches of dye. Distant piled cloth
  // should converge to its mean colour even when a mip still shows those patches.
  if(pileFilter>.5) grain*=mix(.30,.46,uCotton)*(1.-smoothstep(.00035,.00108,pixelWidth));
  float fleck=.68*midDetail*(mid.b-uFiberMean.b)+.17*midStitch*(mid.r-uFiberMean.r)
    +grain*(.41+.28*uFinish.z+.53*uCotton);
  float mass=fine.r-uFiberMean.r;
  float pore=fiberNormal.a-uNormalMean.a;
  float knee=1.-smoothstep(0.,.084,abs(${i?"skinChart":"chart"}.y-uChartBounds.z+.009*inner));
  float ankle=1.-smoothstep(.018,.085,abs(${i?"skinChart":"chart"}.y-uChartBounds.w));
  float front=smoothstep(.04,.90,vRestNormal.z), back=smoothstep(.04,.88,-vRestNormal.z);
  float gathered=.24*knee*back+.18*ankle+.075*inner*thigh;
  float passLight=1.-baseAlpha;
  float thinYarn=1.-smoothstep(.48,1.,uHosieryStyle.w);
  passLight=passLight*uHosieryStyle.y+uHosieryStyle.x*pow(silkNdv,1.28+.37*thinYarn)*(.78+.22*sunlight);
  // Fit stays independent of stitch LOD, including at full-body distance.
  passLight*=1.+(.23*knee*front-gathered)*(1.-.50*thinYarn);
  passLight+=.014*knee*front*silkNdv*min(1.,uHosieryStyle.y);
  passLight*=1.-.22*uFinish.z-.16*uFinish.y;
  passLight*=1.+.21*grain*uHosieryStyle.z-.10*fleck+macroDetail*uHosieryStyle.z*(.26*pore-.49*mass-.075*(fine.b-uFiberMean.b));
  baseAlpha=1.-passLight;

  // The deformed chart already elongates along the pull. Grow apertures from
  // their centres towards the shoulders while preserving dark strand cores.
  float stretchExt=clamp(vStrain.x,0.,1.);
  float stretchCrease=clamp(vStrain.y,-.5,.5);
  float aperture=smoothstep(.48-.41*stretchExt,.94-.31*stretchExt,fiberNormal.a);
  float opening=stretchExt*macroDetail*aperture*(1.-.76*fine.r);
  float thin=stretchExt*(.34+.12*stretchExt)*(1.-macroDetail*.76*fine.r)+.57*opening;
  thin*=min(1.,.44+.78*uHosieryStyle.z);
  float opacityLimit=mix(.999,uSheer.y,smoothstep(.10,.85,uHosieryStyle.y));
  baseAlpha=clamp(baseAlpha*(1.-thin)*(1.+.20*stretchCrease*smoothstep(0.,.08,stretchExt)),.08,opacityLimit);${i?Nb:""}
`,Vb=i=>`
  float nap=knitNap(silkN,silkLegT,silkH,uHosierySheen.x);
  float grazing=pow(1.-silkNdv,2.2)*smoothstep(.0,.29,silkNdv);
  // Satin runs along the wale. A softer shoulder around a narrow core
  // keeps the line continuous over the bend without a hard white stripe.
  float sheen=mix(nap,.52*sqrt(nap)+.94*nap*nap,uFinish.y);
  float reflected=uHosierySheen.y*sheen*(.24+.76*sunlight)+uHosierySheen.w*grazing;
  vec3 pearl=vec3(.98,.93,1.04)*(1.-.43*inner*thigh);
  ${i?Ub:"outgoingLight*=uHosieryDye;"}
  outgoingLight*=1.+.12*fleck-.16*gathered;
  if(uFinish.z>.5) {
    // Soft pile has a broad grazing return and very little frontal shine.
    float pile=(.28+.72*skylight)*(.45+.55*sunlight);
    outgoingLight*=.90+.13*dot(silkLegT,sun)+.15*sunlight+.20*grain;
    reflected+=.049*grazing*pile*(1.+.65*grain);
  }
  vec3 dryDiffuse=outgoingLight;
  if(uFinish.x>.5) {
    // Uneven twists catch only a narrow range of incident angles. Seed
    // identity lives in the chart, never in screen coordinates or time.
    vec2 seeds=mix(yarn.ag,fine.ag,macroDetail);
    vec3 crosswise=normalize(cross(silkLegT,silkN)+vec3(1e-8));
    float tilt=dot(silkH,crosswise)-1.62*(seeds.y-.5);
    float facet=exp2(-52.*tilt*tilt)*smoothstep(.56,.96,seeds.x);
    reflected+=.066*facet*silkKeyNdl*silkNdv*uHosierySheen.z;
  }
  outgoingLight+=pearl*reflected*uGlossScale;
  if(macroDetail>0.) {
    // Invert the screen-to-chart Jacobian, project the course onto the smooth
    // shading plane, then recover the orthogonal wale with chart handedness.
    float orient=sign(dx.x*dy.y-dy.x*dx.y);
    vec3 course=(px*dy.y-py*dx.y)*orient;
    course=normalize(course-silkN*dot(silkN,course)+vec3(1e-12));
    vec3 wale=cross(silkN,course);
    wale*=sign(dot(wale,(py*dx.x-px*dy.x)*orient));
    vec2 slopeXY=(fiberNormal.xy-uNormalMean.xy)*2.;
    vec3 yarnN=normalize(silkN*sqrt(max(.01,1.-dot(slopeXY,slopeXY)))+
      .82*(course*slopeXY.x+wale*slopeXY.y));
    float wrapLight=dot(yarnN-silkN,.52*sun+.29*sky);
    float cavity=fiberNormal.b-uNormalMean.b;
    float filament=fine.g-uFiberMean.g;
    float yarnNap=knitNap(yarnN,wale,silkH,uHosierySheen.x);
    float localNap=knitNap(silkN,wale,silkH,uHosierySheen.x);
    float sparkle=(yarnNap-localNap)*.42+yarnNap*(.38*mass+1.58*filament+.26*(fine.a-uFiberMean.a));
    float reliefGain=mix(.84,.51,uFinish.z);
    ${i?"reliefGain*=1.-.67*fuzz;":""}
    outgoingLight*=1.+macroDetail*reliefGain*(.48*wrapLight+.53*cavity+.24*mass+.16*filament);
    vec3 glint=pearl*(.078*macroDetail*uHosierySheen.z*sunlight*silkNdv*sparkle)*uGlossScale;
    outgoingLight+=max(-.65*outgoingLight,glint);
  }
`;function Gb(i,e){const t=e.uLightBase.value;Zi(i,(t?"silk-chart-light-v4":"silk-chart-v4")+(e.uRefined.value?"-dermis":""),r=>{const o=uh(e),a=o!==!1,c=o==="rain";Object.assign(r.uniforms,e),e.uRefined.value&&Ab(r,e),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vSilkUv,vStrain;
varying vec3 vRestPos,vRestNormal,vWale;
varying float vLift;
attribute vec3 aRestPos,aRestNormal;
attribute vec2 aStrain;
attribute float aLift;`).replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
        // Use the posed knit direction for the broad sheen. Triangle derivatives
        // are reserved for the normals of individually resolved stitches.
        vec3 grain=vec3(0.,1.,0.);
        #ifdef USE_SKINNING
          grain=mat3(skinMatrix)*grain;
        #endif
        vWale=normalMatrix*grain;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vSilkUv=uv; vRestPos=aRestPos; vRestNormal=aRestNormal; vStrain=aStrain; vLift=aLift;`),a&&(r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
          attribute float aBoundaryPin;
          uniform vec2 uLegCenter[${2*Rn}];
          ${ru}
          ${ou}`).replace("#include <begin_vertex>",`#include <begin_vertex>${Wp(!1)}`)),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
${t?`#define LIGHT_STOCKING_BASE
uniform float uOriginalLight;
uniform vec3 uSkinBase;
`:""}${Db}${a?Lb:""}${c?Gp:""}
varying vec2 vSilkUv,vStrain; varying vec3 vRestNormal; varying float vLift;`).replace("#include <map_fragment>",`#include <map_fragment>
        vec3 silkN = normalize(vNormal);
        vec3 silkV = normalize(vViewPosition);
        if (!gl_FrontFacing) silkN = -silkN;
        float silkNdv = clamp(dot(silkN, silkV), 0.0, 1.0);

        // 接入原游戏丝袜针织细节法线（按屏幕微分自动抗摩尔纹，近看细腻经纬纹）
        float weaveSheen = 0.0;
        if (uHasDetailNormal > 0.5 && uCotton < .5) {
          vec2 dUv = vSilkUv * uDetailTile;
          dUv *= mix(1.90,1.27,smoothstep(.5,1.45,uHosieryStyle.w));
          dUv.y += dUv.x * .095;
          // Stocks04_N 每张约 20 列、66 行，按每像素覆盖的线圈数衰减。
          vec2 footprint = max(abs(dFdx(dUv)),abs(dFdy(dUv))) * vec2(20.,66.);
          float detailFade = 1. - smoothstep(.29,.62,max(footprint.x,footprint.y));
          if(uRefined>.5 && uFinish.z>.5) detailFade=1.-smoothstep(.14,.33,max(footprint.x,footprint.y));
          vec3 dn = texture2D(uDetailNormal, dUv).xyz * 2. - 1.;
          // Hand off the authored weave to the resolved yarns at macro distance.
          weaveSheen = dot(dn.xy,vec2(.54,.31)) * detailFade * (1.-.76*uFinish.z) *
            (1.-skinDetail(dFdx(vViewPosition),dFdy(vViewPosition)));
        }

        // 光线穿过纱层、皮肤再返回视点。视角和光路分别控制消光，
        // 原图膝窝与踝部的染色密度在绑定空间随动画移动。
        float knitValue = dot(diffuseColor.rgb, vec3(.213,.715,.072));
        #ifdef LIGHT_STOCKING_BASE
          // Preserve the authored blush for pearl yarn. The dark denier
          // presets expect a near-black base, with the same local shading.
          if (uOriginalLight < .5) {
            diffuseColor.rgb = vec3(.029,.023,.033) * clamp(knitValue/.68,.48,1.30);
            knitValue = dot(diffuseColor.rgb,vec3(.213,.715,.072));
          }
        #endif
        float dye = smoothstep(.006,.060,knitValue);
        float shin = (vRestPos.y-uChartBounds.w)/max(.1,uChartBounds.z-uChartBounds.w);
        float thigh = smoothstep(.75,1.80,shin);
        float density = mix(.225,1.08,thigh) * (.64 + .52*dye) + .10*dye;
        vec3 sun = normalize(uSilkKeyDirView);
        vec3 sky = normalize(mat3(viewMatrix) * vec3(-.86,.43,.8));
        float sunlight = smoothstep(-.30,.74,dot(silkN,sun));
        float skylight = smoothstep(-.15,.92,dot(silkN,sky));
        // 天窗反射将亮弧推向受光侧，腿内侧的互遮挡由绑定空间法线控制。
        float inner = smoothstep(.26,.89,-sign(vRestPos.x)*normalize(vRestNormal).x);
        vec3 windowH = normalize(silkV + .34*sky);
        float arcLight = pow(max(dot(silkN,windowH),0.), 7.);
        float through = density * (1. - (.11 + .23*thigh)*inner) *
          (.32 * pow(silkNdv,5.6) * (.38 + .62*sunlight) + .79 * arcLight * (.66 + .34*skylight));
        through *= smoothstep(.0,.65,silkNdv);
        // The dark original has more coverage above the knee and a lit
        // return on the calf. Keep this calibration off the wardrobe dyes.
        float calf = smoothstep(.04,.37,shin)*(1.-smoothstep(.84,1.17,shin));
        through *= 1. + dot(uOriginalReturn,vec2(thigh,calf*arcLight));
        through *= 1. + .12*weaveSheen;
        float baseAlpha = mix(uSheer.y, uSheer.x, clamp(through,0.,1.));

        #ifdef LIGHT_STOCKING_BASE
          if (uOriginalLight > .5)
            baseAlpha = mix(uSheer.y,uSheer.x,pow(silkNdv,1.65)*(.82+.18*sunlight));
          else
            baseAlpha = mix(.992,uSheer.x,clamp(through,0.,1.));
        #endif
        ${zb(a)}

        diffuseColor.a = baseAlpha;
        // 纤维自身的反射和透过来的底层肤色分开计算。
        vec3 thread = vec3(.0032,.0028,.0040) + diffuseColor.rgb * (.16 + .31*silkNdv);
        thread *= (1. + .22*weaveSheen) * mix(vec3(1.22,.86,.67),vec3(1.,1.03,1.02),thigh);
        thread *= 1. - (.18 + .27*thigh)*inner;
        thread *= 1. + uOriginalReturn.y*vec3(-.04,-.19,-.24)*(1.-.54*thigh*arcLight);
        thread *= 1.0 - 0.14 * stretchCrease;
        thread += vec3(.018,.014,.013) * stretchExt * (.35 + .65*silkNdv) * (.65 + .35*sunlight);${a?Fb:""}
        diffuseColor.rgb = thread;

        // —— 双层各向异性丝绸光泽（主层暖褐柔光 + 副层暗酒红紫窄丝光，克制聚焦于迎光弧面）——
        vec3 silkH = normalize(uSilkKeyDirView + silkV);
        vec3 up = normalize(vWale);
        vec3 silkLegT = normalize(up - silkN * dot(up,silkN) + vec3(1e-5, 0.0, 0.0));
        float silkKeyNdl = clamp(dot(silkN, normalize(uSilkKeyDirView)), 0.0, 1.0);
        vec3 silkT1 = normalize(silkLegT + silkN * (-0.30));
        vec3 silkT2 = normalize(silkLegT + silkN * (-0.18));
        float silkD1 = clamp(dot(silkT1, silkH), -1.0, 1.0);
        float silkD2 = clamp(dot(silkT2, silkH), -1.0, 1.0);
        float silkS1 = sqrt(max(0.0, 1.0 - silkD1 * silkD1));
        float silkS2 = sqrt(max(0.0, 1.0 - silkD2 * silkD2));
        float silkFocus = pow(silkNdv, 1.4) * smoothstep(0.10, 0.75, silkKeyNdl);
        float silkSheen1 = pow(silkS1, 28.0) * silkFocus;
        float silkSheen2 = pow(silkS2, 68.0) * silkFocus;
        float silkEdgeKeep = min(1.,uHosierySheen.z)*uGlossScale*(1.-.72*uFinish.x);
        float silkWeaveMod = 1.0 + clamp(weaveSheen, -1.0, 1.0) * 0.25;
        vec3 silkMainSheen = vec3(0.35, 0.30, 0.28) * silkSheen1 * 0.095;
        vec3 silkSubSheen = vec3(0.40, 0.17, 0.18) * silkSheen2 * 0.085;
        diffuseColor.rgb += (silkMainSheen + silkSubSheen) * silkEdgeKeep * silkWeaveMod * density * .38;
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        if(uHosieryStyle.y!=1.) roughnessFactor=uHosierySheen.x;`).replace("#include <opaque_fragment>",`
        float arc = smoothstep(.15, .91, silkNdv);
        vec3 fiber = mix(vec3(.0034,.0030,.0043), diffuseColor.rgb, arc);
        outgoingLight = fiber * (.72 + .28*sunlight) + outgoingLight * arc * .20 * silkEdgeKeep;

        ${Vb(a)}${a?`
        float clothAlpha=baseAlpha*covered;
        outgoingLight*=1.+foldLight;
        vec3 drySpec=max(vec3(0.),outgoingLight-dryDiffuse*(1.+foldLight));`:""}
        ${Hb(a)}${a?Bb:""}${c?Ob:""}
        // Keep the far side of dark knit readable against a backlit stage.
        // In open weaves the stationary skin is still the principal receiver.
        float darkFiber=1.-smoothstep(.018,.14,dot(outgoingLight,vec3(.2126,.7152,.0722)));
        float yarnCard=smoothstep(-.62,.88,dot(silkN,normalize(vec3(-.78,.26,.61))));
        outgoingLight+=uYarnBounce * vec3(.037,.032,.044) * darkFiber *
          (.43+.57*yarnCard)*(.48+.52*(1.-sunlight))*baseAlpha;
        #include <opaque_fragment>`)});const s=i.customProgramCacheKey;i.customProgramCacheKey=()=>s()+"|"+(uh(e)||"calibrated")}const Wb=`
  if(uRainEnabled>.5 && uGrip.w>0.) {
    vec2 skinFootprint=max(abs(periodic(dFdx(skinChart))),abs(periodic(dFdy(skinChart))));
    float wetReveal=smoothstep(.002,.012,length(uTravel))
      *(1.-smoothstep(.55,1.,length(vRestPos-uGrip.xyz)/uGrip.w));
    if(wetReveal>0. && vRestPos.x*uGrip.x>0.) {
      vec3 key=normalize(uSilkKeyDirView),h=normalize(key+skV);
      vec3 across=normalize(cross(viewMatrix[1].xyz,skN)+vec3(1e-8));
      vec3 halfTS=vec3(dot(h,across),dot(h,cross(skN,across)),max(0.,dot(skN,h)));
      KnitRain drops=RainOnKnit(skinChart,sign(vRestPos.x),skinFootprint,halfTS);
      float light=.48+.52*smoothstep(-.30,.74,dot(skN,key));
      float film=.22*drops.film*(.022+.22*pow(1.-skNdv,4.))*uRainSurface.z;
      outgoingLight*=1.-wetReveal*drops.shadow;
      outgoingLight+=wetReveal*vec3(.94,.98,1.)*(film+drops.reflection)*light;
    }
  }`;function dh(i,e,t=!1){const n=e.uRefined.value>0,s=e.uLightBase.value?"skin-backing-light":"skin-backing-v4";Zi(i,s+(n?"-dermis":""),o=>{const a=e.uRainEnabled.value>.5,{uGrip:c,uTravel:l,uLegCenter:u,uChartBounds:h,uFiberTex:d,uFiberMean:f}=e,{uRainEnabled:g,uRainTime:v,uRainDrops:m,uRainSurface:p,uSilkKeyDirView:x}=e;if(Object.assign(o.uniforms,{uGrip:c,uTravel:l,uLegCenter:u,uChartBounds:h,uFiberTex:d,uFiberMean:f,uRainEnabled:g,uRainTime:v,uRainDrops:m,uRainSurface:p,uSilkKeyDirView:x,uRefined:e.uRefined}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRestPos; attribute vec3 aRestPos;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vRestPos=aRestPos;`),t){const{uSkinHem:b,uHemOffset:y,uHemGrip:w}=e;Object.assign(o.uniforms,{uHemTop:b,uHemOffset:y,uHemGrip:w}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
          attribute float aBoundaryPin;
          attribute vec3 aRestNormal;
          uniform vec2 uLegCenter[${2*Rn}];
          ${ru}
          ${ou}`).replace("#include <begin_vertex>",`#include <begin_vertex>${Wp(!0)}`)}o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${Vp}${a?Gp+`uniform vec3 uSilkKeyDirView;
`:""}`).replace("#include <map_fragment>",`#include <map_fragment>
        vec3 skN = normalize(vNormal);
        vec3 skV = normalize(vViewPosition);
        float skNdv = clamp(dot(skN, skV), 0.0, 1.0);

        // 腿部皮肤自然体积感：中间略亮润、两侧微暖红调过渡
        float sideShade = mix(0.84, 1.03, pow(skNdv, 0.72));
        vec3 warmTint = mix(vec3(0.96, 0.87, 0.86), vec3(1.02, 0.99, 0.98), skNdv);
        float kneeBlush = exp(-pow(abs(vRestPos.y - ${e.uLightBase.value?"uChartBounds.z":"0.53"}) / 0.09, 2.0)) * 0.28;
        diffuseColor.rgb *= sideShade * warmTint;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 0.92, 0.90), kneeBlush);

        // 细微皮肤肌理
        float skinMicro = silkNoise(vRestPos.xy * 180.0 + vRestPos.z * 90.0);
        diffuseColor.rgb *= 0.975 + 0.045 * skinMicro;
        vec2 skinChart=HoseChart(vRestPos);
        float skinLOD=skinDetail(dFdx(vViewPosition),dFdy(vViewPosition));
        float grain=skinPores(skinChart,periodic(dFdx(skinChart)),periodic(dFdy(skinChart)),skinLOD);
        float frontKnee=kneeBlush*skinLOD*smoothstep(.72,1.,cos(6.2831853*(skinChart.x-.5)));
        diffuseColor.rgb *= 1.+.105*grain+vec3(.08,-.065,-.08)*frontKnee;

        // 丝袜离肤拉起时在下方静止腿部皮肤投下柔和遮蔽影（静止态 uGrip.w == 0，零改动）
        if (uGrip.w > 0.0 && vRestPos.x * uGrip.x > 0.0) {
          float gap = length(uTravel);
          vec3 off = vRestPos - uGrip.xyz;
          float sweep = clamp(dot(off, uTravel) / max(1e-5, dot(uTravel, uTravel)), 0.0, 1.0);
          float sep = length(off - uTravel * (0.45 * sweep)) / max(uGrip.w, 1e-4);
          float tentShade = (1.0 - smoothstep(0.10, 0.92, sep)) * smoothstep(0.002, 0.038, gap);
          float limbRoll = (1.0 - smoothstep(0.0, 0.30, skNdv)) * smoothstep(0.002, 0.024, gap);
          diffuseColor.rgb *= 1.0 - vec3(0.18, 0.20, 0.22) * tentShade - vec3(0.32, 0.36, 0.38) * limbRoll;
        }
`),n&&zp(o,e,t?"leg":"foot"),a&&(o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`${Wb}
#include <opaque_fragment>`))});const r=i.customProgramCacheKey;i.customProgramCacheKey=()=>r()+(t?"|leg":"")+(e.uRainEnabled.value>.5?"|rain":"")}const Jl=5e-4,Xb={refined:!1,influenceRadius:.112,tearThreshold:.068,healDuration:.85,sheerFacing:.76,sheerGrazing:.97,detailNormal:null,detailTile:[42,52],bottom:.09,span:1,kneeY:.52,ankleY:.195,hemTop:.635,originalLight:!1},Ql=i=>i<0?-1:1,ec=i=>i<0?0:1,qr=.028;class jb extends J1{constructor(e,t){super(e),this.knit=t}knit;at=new C;axis=new C;cut(e,t){return e.y===t?super.open(e):(this.at.subVectors(e,this.surface.center(e.x,e.y,this.axis)),super.open(this.at.add(this.surface.center(e.x,t,this.axis))))}open(e){const t=this.knit(),n=t.uHemTop.value;if(!n)return super.open(e);const s=nu(t,e.x,this.surface.u(e));if(e.y>s)return!1;const r=Ep(e.y,n,s);return this.cut(e,r)?Ap(e.y,n,s)<.5?!0:this.cut(e,Math.max(s-iu(n-s),r-Math.min(.12,.65*(n-s)))):!1}}function sf(i,e,t){return t===0?i.getX(e):t===1?i.getY(e):t===2?i.getZ(e):i.getW(e)}function jp(i,e){const t=i.getIndex();if(!t)return i;const n=dr(i.getAttribute("position")),s=dr(i.getAttribute("normal")),r=i.getAttribute("skinIndex"),o=i.getAttribute("skinWeight"),a=[],c=new Map;for(const E of Object.keys(i.attributes))E==="position"||E==="normal"||E==="skinIndex"||E==="skinWeight"||(a.push(E),c.set(E,dr(i.getAttribute(E))));const l=n.count,u=Array.from(n.array),h=Array.from(s.array),d=[],f=[];if(r&&o)for(let E=0;E<l;E++)for(let _=0;_<4;_++)d.push(Math.round(sf(r,E,_))),f.push(sf(o,E,_));const g=new Map;for(const E of a)g.set(E,Array.from(c.get(E).array));const v=new Map;let m=l;const p=(E,_)=>{const M=new Map;for(const L of[E,_])for(let F=0;F<4;F++){const B=f[L*4+F]*.5;if(B<=0)continue;const H=d[L*4+F];M.set(H,(M.get(H)??0)+B)}const A=[...M.entries()].sort((L,F)=>F[1]-L[1]).slice(0,4),P=A.reduce((L,F)=>L+F[1],0)||1;for(let L=0;L<4;L++)d.push(A[L]?.[0]??0),f.push((A[L]?.[1]??0)/P)},x=(E,_)=>{const M=Math.min(E,_),A=Math.max(E,_),P=M*65536+A,L=v.get(P);if(L!==void 0)return L;const F=m++;v.set(P,F),u.push((u[E*3]+u[_*3])*.5,(u[E*3+1]+u[_*3+1])*.5,(u[E*3+2]+u[_*3+2])*.5);const B=h[E*3]+h[_*3],H=h[E*3+1]+h[_*3+1],V=h[E*3+2]+h[_*3+2],U=Math.hypot(B,H,V)||1;h.push(B/U,H/U,V/U),r&&o&&p(E,_);for(const X of a){const G=c.get(X),Y=g.get(X),te=G.itemSize;for(let re=0;re<te;re++)Y.push((Y[E*te+re]+Y[_*te+re])*.5)}return F},b=t.count/3,y=new Uint32Array(b*12);let w=0,S=0;for(let E=0;E<b;E++){E*3===i.drawRange.count&&(S=w);const _=t.getX(E*3),M=t.getX(E*3+1),A=t.getX(E*3+2);if(e!==void 0){const B=n.getY(_)<=e,H=n.getY(M)<=e,V=n.getY(A)<=e;if(B&&H&&V){y[w++]=_,y[w++]=M,y[w++]=A;continue}if(B&&H||H&&V||V&&B){const[U,X,G]=V?B?[A,_,M]:[M,A,_]:[_,M,A],Y=x(X,G),te=x(G,U);y.set([U,X,Y,U,Y,te,te,Y,G],w),w+=9;continue}}const P=x(_,M),L=x(M,A),F=x(A,_);y[w++]=_,y[w++]=P,y[w++]=F,y[w++]=P,y[w++]=M,y[w++]=L,y[w++]=F,y[w++]=L,y[w++]=A,y[w++]=P,y[w++]=L,y[w++]=F}const T=new Ht;T.setIndex(new wt(y.subarray(0,w),1)),Number.isFinite(i.drawRange.count)&&T.setDrawRange(0,i.drawRange.count>=t.count?w:S),T.setAttribute("position",new it(u,3).setUsage(Ls)),T.setAttribute("normal",new it(h,3).setUsage(Ls)),r&&o&&(T.setAttribute("skinIndex",new Os(d,4)),T.setAttribute("skinWeight",new it(f,4)));for(const E of a){const _=c.get(E);T.setAttribute(E,new it(g.get(E),_.itemSize))}return T.computeBoundingBox(),T.computeBoundingSphere(),T}function dr(i){if(!i.isInterleavedBufferAttribute)return i;const e=i.count,t=i.itemSize,n=new Float32Array(e*t);for(let s=0;s<e;s++){const r=s*t;t>0&&(n[r]=i.getX(s)),t>1&&(n[r+1]=i.getY(s)),t>2&&(n[r+2]=i.getZ(s)),t>3&&(n[r+3]=i.getW(s))}return new wt(n,t,i.normalized)}function rf(i,e){const t=i.length/3,n=new Map,s=new Array(t);for(let o=0;o<t;o++){const a=o*3,c=`${Math.round(i[a]*2e3)},${Math.round(i[a+1]*2e3)},${Math.round(i[a+2]*2e3)}`;s[o]=c;const l=n.get(c);l?(l[0]+=e[a],l[1]+=e[a+1],l[2]+=e[a+2]):n.set(c,[e[a],e[a+1],e[a+2]])}const r=new Float32Array(i.length);for(let o=0;o<t;o++){const a=n.get(s[o]),c=Math.hypot(a[0],a[1],a[2])||1,l=o*3;r[l]=a[0]/c,r[l+1]=a[1]/c,r[l+2]=a[2]/c}return r}function qb(i){const t=document.createElement("canvas");t.width=t.height=512;const n=t.getContext("2d"),s=i>>16&255,r=i>>8&255,o=i&255;n.fillStyle=`rgb(${s},${r},${o})`,n.fillRect(0,0,512,512);let a=(Math.imul(i>>>0,2654435761)^2654435769)>>>0||1;const c=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296);for(let u=0;u<420;u++){const h=c()*512,d=c()*512,f=10+c()*c()*54,g=c()>.45,v=.02+c()*.035,m=g?Math.min(255,s+18):Math.max(0,s-14),p=g?Math.max(0,r-4):Math.max(0,r-12),x=Math.max(0,o-8),b=n.createRadialGradient(h,d,0,h,d,f);b.addColorStop(0,`rgba(${m},${p},${x},${v})`),b.addColorStop(1,`rgba(${m},${p},${x},0)`),n.fillStyle=b,n.beginPath(),n.arc(h,d,f,0,Math.PI*2),n.fill()}const l=new oh(t);return l.colorSpace=Ut,l.wrapS=l.wrapT=Xn,l.needsUpdate=!0,l}function of(i,e){const t=i.attributes.aRestPos,n=i.index,s=[],r=[],o=[],a=new Map;function c(f,g,v){const m=Math.min(f,g)*t.count+Math.max(f,g);let p=a.get(m);if(p!==void 0)return p;const x=(v-t.getY(f))/(t.getY(g)-t.getY(f));return p=t.count+o.length,o.push({i:p,source:new Map([[f,1-x],[g,x]])}),a.set(m,p),p}for(let f=0;f<n.count;f+=3){const g=e[t.getX(n.getX(f))>0?0:1],v=[];if(!(!g&&f>=i.drawRange.count)){for(let m=0;m<3;m++){const p=n.getX(f+m),x=n.getX(f+(m+1)%3);t.getY(p)>=g&&v.push(p),(t.getY(p)-g)*(t.getY(x)-g)<0&&v.push(c(p,x,g))}for(let m=2;m<v.length;m++)s.push(v[0],v[m-1],v[m]),r.push(f/3)}}const l=new Ht().setIndex(s),u=[];for(const[f,g]of Object.entries(i.attributes)){const v=g,m=v.itemSize,p=f==="skinIndex"?new Os((t.count+o.length)*m,m):new it((t.count+o.length)*m,m);l.setAttribute(f,p);let x=-1;const b=()=>{if(x!==v.version){if(x=v.version,p.array.set(v.array),f!=="skinIndex"&&f!=="skinWeight")for(const{i:y,source:w}of o)for(let S=0;S<m;S++){let T=0;for(const[E,_]of w)T+=_*v.getComponent(E,S);p.setComponent(y,S,T)}p.needsUpdate=!0}};b(),u.push(b)}const{skinIndex:h,skinWeight:d}=l.attributes;for(const{i:f,source:g}of o){const v=new Map;for(const[x,b]of g)for(let y=0;y<4;y++){const w=h.getComponent(x,y);v.set(w,(v.get(w)??0)+d.getComponent(x,y)*b)}const m=[...v].sort((x,b)=>b[1]-x[1]).slice(0,4),p=m.reduce((x,[,b])=>x+b,0);m.forEach(([x,b],y)=>{h.setComponent(f,y,x),d.setComponent(f,y,b/p)})}return{g:l,edge:o,faceMap:r,sync:()=>u.forEach(f=>f())}}class Kb{mesh;geometry;material;options;uniforms;originalDetail;restPos;restNorm;origNorm;rawGeo;rawRestPos;rawRestNorm;positionAttr;normalAttr;strainAttr;liftAttr;indexAttr;vertexCount;underlay=null;underlayGeo=null;underlayPbrMat;underlayToonMat;skinMap;boundMaterials=new Set;variant=!1;gloss=un.original.defaultGloss;hemDrag=null;settling=null;pullState=null;onAudioEvent;onLengthChange;onPullState;seedCounter=0;surface;atlas;tears=[];history=[];redoStack=[];footTears=[];footDamage=new Pb;footPatch;patch=null;yarn=null;preset="original";config=mo.original;nativeGloss=un.original.defaultGloss;glossOverride;repairTime=0;healInProgress=!1;tornThisDrag=!1;constructor(e,t,n=14268841){this.mesh=e,this.rawGeo=e.geometry;const s=dr(this.rawGeo.getAttribute("position")),r=dr(this.rawGeo.getAttribute("normal"));this.rawRestPos=new Float32Array(s.array),this.rawRestNorm=rf(this.rawRestPos,r.array),t?.nativeTopology?(this.geometry=this.rawGeo.clone(),db(this.geometry)):this.geometry=jp(this.rawGeo),this.mesh.geometry=this.geometry,this.material=e.material,this.options={...Xb,...t??{}},this.positionAttr=this.geometry.getAttribute("position"),this.normalAttr=this.geometry.getAttribute("normal"),this.indexAttr=this.geometry.getIndex(),this.vertexCount=this.positionAttr.count,this.restPos=new Float32Array(this.positionAttr.array.length),this.restPos.set(this.positionAttr.array),this.origNorm=new Float32Array(this.normalAttr.array.length),this.origNorm.set(this.normalAttr.array),this.restNorm=rf(this.restPos,this.origNorm),this.strainAttr=new wt(new Float32Array(this.vertexCount*2),2).setUsage(Ls),this.liftAttr=new wt(new Float32Array(this.vertexCount),1).setUsage(Ls),this.geometry.setAttribute("aStrain",this.strainAttr),this.geometry.setAttribute("aLift",this.liftAttr),this.surface=new $1(e,this.restPos,this.restNorm,this.options.bottom,this.options.span),this.geometry.setAttribute("aBoundaryPin",new wt(this.surface.boundaryPin,1)),this.atlas=new jb(this.surface,()=>this.uniforms),this.uniforms=Cb(this.atlas,this.options,n),this.uniforms.uSheer.value.set(this.options.sheerFacing,this.options.sheerGrazing),this.options.detailNormal&&(this.uniforms.uDetailNormal.value=this.options.detailNormal,this.uniforms.uHasDetailNormal.value=1),this.originalDetail=this.uniforms.uDetailNormal.value,this.options.detailTile&&this.uniforms.uDetailTile.value.set(this.options.detailTile[0],this.options.detailTile[1]),this.geometry.setAttribute("aRestPos",new wt(new Float32Array(this.restPos),3)),this.geometry.setAttribute("aRestNormal",new wt(new Float32Array(this.restNorm),3)),this.skinMap=qb(n),this.underlayPbrMat=new Ri({name:"StockingSkinUnderlayPBR",color:16777215,map:this.skinMap,roughness:.56,metalness:0,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}),dh(this.underlayPbrMat,this.uniforms,!0),this.underlayToonMat=new dp({name:"StockingSkinUnderlayToon",color:16777215,map:this.skinMap,gradientMap:kp("skin"),polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}),this.underlayToonMat.toneMapped=!1,Np(this.underlayToonMat,"skin"),dh(this.underlayToonMat,this.uniforms,!0),e.frustumCulled=!1,e.castShadow=!0,e.receiveShadow=!1,e.renderOrder=2,this.applyToMaterial(this.material)}sock;sockMaterials=new Map;ankleLayers=[];ankleVariants=new Map;footMaterials=[];get backing(){return this.underlay}get originalGeometry(){return this.rawGeo}get liningMaterials(){return{pbr:this.underlayPbrMat,toon:this.underlayToonMat}}get skinTexture(){return this.skinMap}registerSkin(...e){this.footMaterials.push(...e)}setVisible(e){!e&&this.mesh.visible&&this.stopPatch(),this.mesh.visible=e,this.uniforms.uBare.value=+!e,this.uniforms.uSkinHem.value=e?this.hemTop:0,this.backing.castShadow=!e}ankleCut=[0,0];setAnkleCut(e,t=[]){const n=[t[0]?e??0:0,t[1]?e??0:0];if(!(n[0]===this.ankleCut[0]&&n[1]===this.ankleCut[1])&&(this.ankleCut=n,this.ankleLayers=[],!!this.underlayGeo)){if(e!==null&&t.some(Boolean)){const s=n.join(",");let r=this.ankleVariants.get(s);if(!r)r=[of(this.geometry,n),of(this.underlayGeo,n)],this.ankleVariants.set(s,r);else for(const o of r)o.sync();this.ankleLayers=r}this.mesh.geometry=this.ankleLayers[0]?.g??this.geometry,this.backing.geometry=this.ankleLayers[1]?.g??this.underlayGeo}}sockMaterial(e){const t=this.sockMaterials.get(e);if(t)return t;const n=e.clone(),s=e.onBeforeCompile,r=e.customProgramCacheKey,o=this.curvedBorder;return n.customProgramCacheKey=()=>r.call(e)+(o?"|sock-border":"|sock"),n.onBeforeCompile=(a,c)=>{s.call(e,a,c),a.vertexShader=`attribute vec4 aKnit; varying vec4 vKnit;
`+a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vKnit=aKnit;`).replace("vec3 grain=vec3(0.,1.,0.);",`
          // Turn the same skinned grain back along the instep.
          float curve=1.5707963*(1.-smoothstep(.012,.124,aRestPos.y))*
            smoothstep(-.032,.06,aRestPos.z);
          vec3 grain=vec3(0.,cos(curve),-sin(curve));`),a.fragmentShader=`varying vec4 vKnit;
`+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          float bend=${o?"vRimBlend":"1.-smoothstep(uFootCut-.062,uFootCut,vRestPos.y)"};
          #ifdef USE_MAP
            // Sample the two atlas islands separately. Interpolating their
            // coordinates would take a detour through unrelated paint.
            vec3 toeDye=texture2D(map,vKnit.zw).rgb*diffuse;
            vec3 rimDye=clamp(diffuseColor.rgb,toeDye*.44,toeDye*1.85+.006);
            diffuseColor.rgb=mix(rimDye,toeDye,bend);
          #endif`).replace("vec2 chart=HoseChart(vRestPos);",`vec2 chart=HoseChart(vRestPos);
          vec2 shift=vKnit.xy-chart;
          chart+=bend*vec2(shift.x-round(shift.x),shift.y);`).replace("vec2 dUv = vSilkUv * uDetailTile;",`vec2 dUv=mix(vSilkUv*uDetailTile,
          vKnit.xy*vec2(10.,11.),bend);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          if(uHosieryStyle.y==1.) roughnessFactor=mix(roughnessFactor,.74,bend);`).replace("#include <normal_fragment_maps>",`vec3 knitBaseNormal=normal;
          #include <normal_fragment_maps>
          normal=normalize(mix(normal,knitBaseNormal,bend));`).replace("#include <opaque_fragment>",`
          // Broad form shadow plus a softer yarn reflection. Both follow
          // the same stage key and gloss control as the stocking leg.
          float instep=pow(max(0.,dot(silkN,silkH)),16.)*silkKeyNdl;
          float keyShape=smoothstep(-.40,.87,dot(silkN,sun));
          float form=mix(.76,1.12,keyShape)+.05*skylight;
          float napLight=(.032*instep+.009*arcLight*sunlight)*
            silkEdgeKeep*(1.-.88*uCotton)*silkWeaveMod;
          outgoingLight=mix(outgoingLight,outgoingLight*form+
            vec3(.98,.92,1.)*napLight,bend);
          #include <opaque_fragment>`),a.uniforms.uFootCut={value:this.footCut},a.fragmentShader=`uniform float uFootCut;
`+a.fragmentShader,o&&(a.vertexShader=`attribute float _fade; varying float vRimBlend;
`+a.vertexShader.replace("vKnit=aKnit;","vKnit=aKnit; vRimBlend=_fade;"),a.fragmentShader=`varying float vRimBlend;
`+a.fragmentShader),this.footDamage.apply(a,o)},this.sockMaterials.set(e,n),n}footCut=0;curvedBorder=!1;createSock(e,t=.175){this.curvedBorder=e.hasAttribute("_fade"),this.footCut=t;const{position:n,normal:s}=e.attributes;e.setAttribute("aRestPos",n.clone()),e.setAttribute("aRestNormal",s.clone());for(const o of["aStrain","aLift","aBoundaryPin"]){const a=o==="aStrain"?2:1;e.setAttribute(o,new wt(new Float32Array(n.count*a),a))}for(const o of this.boundMaterials)this.sockMaterial(o);const r=new Di(e,this.sockMaterial(this.mesh.material));return this.sock=r,r.name="FootStockings",r.castShadow=!0,r.renderOrder=this.mesh.renderOrder,r}applyToMaterial(e){if(!this.boundMaterials.has(e)){if(this.boundMaterials.add(e),e.transparent=!0,e.depthWrite=!0,e.alphaTest=0,e.side=Wn,e.isMeshStandardMaterial){const t=e;t.roughness=Math.max(t.roughness??.8,.78),t.envMapIntensity=Math.min(t.envMapIntensity??.22,.22)}Gb(e,this.uniforms),e.needsUpdate=!0}}get hosieryConfig(){return{...this.config}}get hosieryPreset(){return this.preset}setHosieryPreset(e){if(!Object.hasOwn(un,e))throw new RangeError("未知丝袜质感 "+e);this.config=mo[e],this.preset=e,this.glossOverride=void 0;const t=un[e];if(e==="cottonAnkle")return this.applyHosiery($d(this.config));this.applyHosiery({...t,pattern:t.pattern<=4?t.pattern:0,cuff:t.pattern>4?t.pattern-4:0})}setHosieryConfig(e){const t=Lp({...this.config,...e}),n=$d(t);this.config=t,this.preset=n.calibrated?"original":"custom",this.applyHosiery(n)}applyHosiery(e){const t=this.config.length==="ankle",{ankleY:n,kneeY:s}=this.options,r=t?n+.32*(s-n):e.hemTop?this.options.hemTop:0,{finish:o}=this.config;this.uniforms.uCotton.value=+(o==="cotton"),this.uniforms.uCottonKnit.value=Ha[this.config.cotton][0],this.uniforms.uDetailNormal.value=o==="cotton"?cb():this.originalDetail,this.uniforms.uFinish.value.set(+(o==="shimmer"),+(o==="silk"),+(o==="matte"));const a=this.preset==="original"&&this.options.originalReturn;a?this.uniforms.uOriginalReturn.value.fromArray(a):this.uniforms.uOriginalReturn.value.set(0,0),this.hemTop!==r&&(this.stopPatch(),this.resetHems()),this.uniforms.uHosieryStyle.value.fromArray(e.style),this.uniforms.uHosierySheen.value.fromArray(e.sheen),this.uniforms.uHosieryDye.value.fromArray(e.dye),this.uniforms.uHosieryColor.value.set(e.dye[0],e.dye[1],e.dye[2],e.tintMix),this.uniforms.uHosieryTrim.value.fromArray(e.trim),this.uniforms.uHosieryPattern.value.set(e.pattern,t?.036:.045,e.cuff),this.uniforms.uHemTop.value=r,this.uniforms.uSkinHem.value=this.mesh.visible?r:0,this.onLengthChange?.();const c=this.options.originalLight&&this.config.colorId==="original";this.uniforms.uOriginalLight.value=Number(c),c&&(this.uniforms.uHosieryColor.value.set(.84,.76,.82,1),this.config.finish==="original"&&this.uniforms.uHosierySheen.value.set(.52,.065,1,.034),!e.pattern&&!r&&this.uniforms.uHosieryTrim.value.set(.84,.92,1.1)),this.nativeGloss=e.defaultGloss,this.applyGloss(this.glossOverride??e.defaultGloss)}refreshVariant(){const e=uh(this.uniforms);if(this.variant!==e){this.variant=e;for(const t of this.boundMaterials)t.needsUpdate=!0;for(const t of this.sockMaterials.values())t.needsUpdate=!0}}setGloss(e){Number.isFinite(e)&&(this.glossOverride=e,this.applyGloss(e))}applyGloss(e){const t=this.nativeGloss;this.gloss=Ae.clamp(e,0,1),this.uniforms.uGlossScale.value=this.gloss<=t?this.gloss/t:1+1.2*(this.gloss-t)/(1-t),this.refreshVariant()}getGloss(){return this.gloss}setRainEnabled(e){if(e!==this.uniforms.uRainEnabled.value>.5){this.uniforms.uRainEnabled.value=e?1:0;for(const t of this.footMaterials)t.needsUpdate=!0;this.underlayPbrMat.needsUpdate=this.underlayToonMat.needsUpdate=!0,this.refreshVariant()}}setRainParams(e){const t=this.uniforms.uRainDrops.value,n=this.uniforms.uRainSurface.value,s=(o,a)=>o!==void 0&&Number.isFinite(o)?Ae.clamp(o,0,2):a;e.density!==void 0&&(t.x=s(e.density,t.x+1)-1),t.y=s(e.size,t.y);const r=s(e.speed,t.z);t.w+=this.uniforms.uRainTime.value*(t.z-r),t.z=r,n.x=s(e.trail,n.x),n.y=s(e.moisture,n.y),n.z=s(e.specular,n.z)}getRainState(){const e=this.uniforms.uRainDrops.value,t=this.uniforms.uRainSurface.value;return{enabled:this.uniforms.uRainEnabled.value>.5,density:e.x+1,size:e.y,speed:e.z,trail:t.x,moisture:t.y,specular:t.z}}get hemTop(){return this.uniforms.uHemTop.value}get hemOffsets(){return this.uniforms.uHemOffset.value.toArray()}getHemOffsets(){return this.hemOffsets}isHemDragging(){return this.hemDrag!==null}get pullLimit(){return this.footPatch?.limit??this.options.tearThreshold}setHemOffset(e,t){!Number.isFinite(t)||!this.hemTop||((this.patch||this.hemDrag?.side===e)&&this.stopPatch(),this.uniforms.uHemGrip.value.y===e&&this.clearGrip(),this.uniforms.uHemOffset.value.setComponent(ec(e),this.clampHem(t)))}clampHem(e){const t=this.config.length==="ankle"?Math.max(this.footCut,this.options.ankleY)+.036:.18;return Ae.clamp(e,t-this.hemTop,.03)}clearGrip(){this.settling=null,this.uniforms.uHemGrip.value.setScalar(0)}resetHems(){(this.hemDrag||this.hemTop&&this.patch)&&this.stopPatch(),this.clearGrip(),this.uniforms.uHemOffset.value.setScalar(0)}setRenderMode(e){const t=this.mesh.material;this.applyToMaterial(t),this.sock&&(this.sock.material=this.sockMaterial(t)),this.underlay&&(this.underlay.material=e==="toon"?this.underlayToonMat:this.underlayPbrMat)}attach(){const e=this.geometry.clone();e.deleteAttribute("aStrain"),e.deleteAttribute("aLift");const t=dr(e.getAttribute("position")),n=t.array,s=t.count;for(let o=0;o<s;o++){const a=o*3,c=this.skinInset(o);n[a]=this.restPos[a]-this.restNorm[a]*c,n[a+1]=this.restPos[a+1]-this.restNorm[a+1]*c,n[a+2]=this.restPos[a+2]-this.restNorm[a+2]*c}t.needsUpdate=!0,e.setAttribute("position",t),e.setAttribute("aRestPos",new wt(new Float32Array(this.restPos),3)),e.setAttribute("aRestNormal",new wt(new Float32Array(this.restNorm),3)),e.userData.inlayBorder?.forEach((o,a)=>{const[c,l,u]=e.userData.inlayNormals[a];e.attributes.normal.setXYZ(o,c,l,u),e.attributes.aRestNormal.setXYZ(o,c,l,u)}),this.underlayGeo=e;const r=new Di(e,this.underlayToonMat);r.name="StockingSkinUnderlay",r.bind(this.mesh.skeleton,this.mesh.bindMatrix),r.bindMode=this.mesh.bindMode,r.position.copy(this.mesh.position),r.quaternion.copy(this.mesh.quaternion),r.scale.copy(this.mesh.scale),r.frustumCulled=!1,r.castShadow=!1,r.receiveShadow=!1,r.renderOrder=1,this.mesh.parent?.add(r),this.underlay=r}dispose(){this.stopPatch(),this.setAnkleCut(null);for(const e of this.ankleVariants.values())for(const t of e)t.g.dispose();this.ankleVariants.clear();for(const e of this.sockMaterials.values())e.dispose();this.sockMaterials.clear(),this.footDamage.dispose(),this.sock=void 0,this.boundMaterials.clear(),this.yarn?.dispose(),this.atlas.dispose(),this.underlay?.removeFromParent(),this.underlay=null,this.underlayGeo?.dispose(),this.underlayGeo=null,this.underlayPbrMat.dispose(),this.underlayToonMat.dispose(),this.skinMap.dispose(),this.rawGeo.dispose()}get tearCount(){return this.history.length}get redoCount(){return this.redoStack.length}get healing(){return this.healInProgress}get vertexTotal(){return this.vertexCount}get triangleTotal(){return this.indexAttr.count/3}get underlayGeometry(){return this.underlayGeo}vertexDisplacement(e){const t=this.positionAttr.array,n=e*3;return Math.hypot(t[n]-this.restPos[n],t[n+1]-this.restPos[n+1],t[n+2]-this.restPos[n+2])}shoeRim;exposedRim=new Set;matchExposedShoeRim(e,t){if(!this.shoeRim){const s=a=>this.restPos.subarray(3*a,3*a+3).join(","),r=new Set,o=e.attributes._rim;for(let a=0;a<o.count;a++)o.getX(a)>=0&&r.add(s(o.getX(a)));this.shoeRim=Array.from({length:this.vertexCount},(a,c)=>c).filter(a=>r.has(s(a)))}const n=this.backing.geometry.attributes.position;for(const s of this.shoeRim){const r=+(this.restPos[3*s]<0),o=this.options.nativeTop!==void 0||!this.mesh.visible&&!t[r];if(o===this.exposedRim.has(s))continue;o?this.exposedRim.add(s):this.exposedRim.delete(s);const a=this.skinInset(s);for(let c=0;c<3;c++)n.setComponent(s,c,this.restPos[3*s+c]-this.restNorm[3*s+c]*a);n.needsUpdate=!0}}skinInset(e){if(this.exposedRim.has(e)||this.geometry.userData.inlayBorder?.includes(e))return 0;const t=this.restPos[e*3+1];return this.options.nativeTop?Jl*(1-xt(this.options.nativeTop-.02,this.options.nativeTop,t)):this.uniforms.uFaessySeam.value?Jl*(1-xt(.812,.833,t)):Jl}underlayVertexDisplacement(e){if(!this.underlayGeo)return 0;const t=this.underlayGeo.getAttribute("position").array,n=e*3;if(n+2>=t.length)return 0;const s=this.skinInset(e),r=this.restPos[n]-this.restNorm[n]*s,o=this.restPos[n+1]-this.restNorm[n+1]*s,a=this.restPos[n+2]-this.restNorm[n+2]*s;return Math.hypot(t[n]-r,t[n+1]-o,t[n+2]-a)}pickVertex(e,t){let n=-1,s=1/0;for(let r=0;r<this.vertexCount;r++){const o=r*3,a=this.restPos[o],c=this.restPos[o+1],l=this.restPos[o+2];if(a*e<=0)continue;const u=Math.abs(c-t)-l*.08;u<s&&(s=u,n=r)}return n}getRestPosition(e,t){return t.fromArray(this.restPos,e*3)}getRestNormal(e,t){return t.fromArray(this.restNorm,e*3)}raycast(e){if(!this.mesh.visible)return null;const t=this.sock&&tb(this.sock,e),n=this.legHit(e);return t&&(!n||e.ray.origin.distanceToSquared(t.pointWorld)<e.ray.origin.distanceToSquared(n.pointWorld))?t:n}legHit(e){const t=e.intersectObject(this.mesh,!1)[0];if(t?.faceIndex==null)return null;const n=this.ankleLayers[0]?.faceMap[t.faceIndex]??t.faceIndex,s=this.surface.triangles[n],[r,o,a]=s.ids.map(h=>this.mesh.getVertexPosition(h,new C)),c=bn.getBarycoord(this.mesh.worldToLocal(t.point.clone()),r,o,a,new C);if(!c)return null;const l=Er(new C,s.p,c);if(l.y<this.ankleCut[l.x>0?0:1]||this.hemTop&&this.hemDepth(l)<-qr)return null;const u=s.ids.map(h=>this.getRestNormal(h,new C));return{tri:s,bary:c,bind:l,anchorRest:l,normalRest:Er(new C,u,c).normalize(),faceIndex:n,pointWorld:t.point.clone(),uv:t.uv??new Me}}isInHole3D(e,t=!1){return t?this.footTears.some(n=>nb(e,n)):this.hemTop&&Math.abs(this.hemDepth(e))<=qr?!1:this.atlas.open(e)}hemDepth(e){return nu(this.uniforms,e.x,this.surface.u(e))-e.y}beginPull(e,t){const n=Ql(e.bind.x);this.pullState={mode:t,side:n,height:e.bind.y,active:!0,tension:0,delta:[0,0,0]},this.onPullState?.({...this.pullState}),this.onAudioEvent?.({type:"grab",side:n,mode:t,intensity:0})}reportPull(e){const t=this.pullState;t&&(t.delta=e.toArray(),t.tension=this.getStrain(),this.hemDrag&&(t.height=this.hemTop+this.hemDrag.target-this.hemDrag.depth),this.onPullState?.({...t}),t.tension>0&&this.onAudioEvent?.({type:t.mode==="hem"?"hemSlide":"stretch",side:t.side,mode:t.mode,intensity:t.tension}))}finishPull(e="release",t){const n=this.pullState;n&&(this.pullState=null,this.onPullState?.({...n,active:!1,tension:0,tore:e==="tear"}),this.onAudioEvent?.({type:e,side:n.side,mode:n.mode,intensity:t??n.tension}))}stopPatch(){this.finishPull(),this.footPatch?.dispose(),this.footPatch=void 0,this.hemDrag=null,this.clearGrip(),this.patch?.dispose(),this.patch=null,this.tornThisDrag=!1}startPull(e){if(this.healing)return null;if(e.foot)return!this.sock?.visible||this.isInHole3D(e.bind,!0)?null:(this.stopPatch(),this.footPatch=new ib(this.sock,e,this.uniforms,this.footCut,this.options.tearThreshold),this.beginPull(e,"fabric"),this.footPatch);const t=this.hemTop?this.hemDepth(e.bind):1/0;if(t<-qr||t>qr&&this.atlas.open(e.bind))return null;if(this.stopPatch(),this.surface.beginPose(),t<=qr){const s=Ql(e.bind.x),r=this.surface.u(e.bind),o=this.hemOffsets[ec(s)],a=new C(0,1,0),c=this.surface.project(s,r,e.bind.y-.015),l=this.surface.project(s,r,e.bind.y+.015);c&&l&&this.surface.pose(l,a).sub(this.surface.pose(c,new C)).normalize();const u=e.bind.y+t-this.hemTop;return this.hemDrag={side:s,u:r,axis:a,start:u,target:u,depth:t},this.uniforms.uHemGrip.value.set(r,s,u-o,Math.min(1,Math.abs(u-o)/.026)),this.beginPull(e,"hem"),this.hemDrag}const n=Math.min(t*.94,Ae.lerp(.064,this.options.influenceRadius,xt(.12,.68,e.bind.y)));return this.patch=new eb(this.surface,this.atlas,this.uniforms,e,n,this.options.tearThreshold,this.positionAttr,this.normalAttr,this.origNorm,this.strainAttr,this.liftAttr),this.beginPull(e,"fabric"),this.patch}advanceHem(e,t){const n=this.uniforms.uHemOffset.value,s=ec(e.side),r=e.target-n.getComponent(s),o=Ae.clamp(r,-.032,.032)*Math.exp(-18*t);n.setComponent(s,this.clampHem(e.target-o)),this.uniforms.uHemGrip.value.set(e.u,e.side,o,Math.min(1,Math.abs(o)/.026))}setDragTarget(e){if(this.footPatch?.held){const c=this.footPatch,l=c.drag(e);if(this.reportPull(e),l){const u=c.tear(++this.seedCounter);this.history.push(u),this.footTears.push(u),this.footDamage.sync(this.footTears),this.uniforms.uDamage.value=1,this.redoStack.length=0,c.release(),this.tornThisDrag=!0,this.finishPull("tear",1)}return}if(this.hemDrag){const c=this.hemDrag;c.target=this.clampHem(c.start+e.dot(c.axis)),this.advanceHem(c,0),this.reportPull(e);return}if(!this.patch?.held)return;const t=this.patch.drag(e);if(this.reportPull(e),!t)return;const n=this.patch.hit,s=n.bind,r=this.hemTop?Ep(s.y,this.hemTop,s.y+this.hemDepth(s)):s.y,o=r===s.y?n:this.surface.project(s.x,this.surface.u(s),r);if(!o)return;const a=new Z1(o,this.surface,t.dir,t.severity,++this.seedCounter);this.atlas.append(a,this.tears.length>0),this.uniforms.uKnitBreak.value.set(0,a.height,this.tears.length?1:0),this.uniforms.uBreakAnchor.value.copy(a.anchor.bind),this.tears.push(a),this.history.push(a),this.redoStack.length=0,this.patch.release(a),this.tornThisDrag=!0,this.syncYarn(!0),this.finishPull("tear",t.severity)}release(){if(this.hemDrag){this.advanceHem(this.hemDrag,1/60);const e=this.uniforms.uHemGrip.value;this.settling={elapsed:0,offset:e.z,tension:e.w},this.hemDrag=null}this.patch?.release(),this.footPatch?.release(),this.finishPull(),this.tornThisDrag=!1}getStrain(){return this.hemDrag?this.uniforms.uHemGrip.value.w:Math.min(1,this.footPatch?.tension??this.patch?.tension??0)}getPinWorld(e){if(this.footPatch?.held&&this.sock)return this.sock.localToWorld(Kl(this.sock,this.footPatch.hit,e)),!0;if(this.hemDrag){const{side:t,u:n,target:s,depth:r}=this.hemDrag,o=this.surface.project(t,n,this.hemTop+s-r);return o?(this.mesh.localToWorld(this.surface.pose(o,e)),!0):!1}return this.patch?.held?(this.patch.pinLocal(e),this.mesh.localToWorld(e),!0):!1}syncYarn(e=!1){this.yarn?.dispose(),this.yarn=this.tears.length?new ob(this.surface,this.uniforms,this.tears,e):null,this.uniforms.uDamage.value=this.tearCount?1:0}replay(){this.stopPatch(),this.tears=this.history.filter(e=>!("foot"in e)),this.footTears=this.history.filter(e=>"foot"in e),this.footDamage.sync(this.footTears),this.atlas.rebuild(this.tears),this.uniforms.uKnitBreak.value.set(1,1,0),this.syncYarn()}undoTear(){return this.healing||!this.tearCount?!1:(this.redoStack.push(this.history.pop()),this.replay(),!0)}redoTear(){return this.healing||!this.redoCount?!1:(this.history.push(this.redoStack.pop()),this.replay(),!0)}repairAll(){return this.healing||!this.tearCount?!1:(this.stopPatch(),this.redoStack.length=0,this.repairTime=0,this.healInProgress=!0,this.onAudioEvent?.({type:"repair"}),!0)}reset(){this.resetHems(),this.clearDamage()}clearDamage(){this.history.length=this.redoStack.length=0,this.healInProgress=!1,this.repairTime=0,this.replay()}update(e){if(this.uniforms.uRainEnabled.value>.5&&(this.uniforms.uRainTime.value+=e),this.hemDrag&&this.advanceHem(this.hemDrag,e),this.settling){const n=this.settling,s=23*(n.elapsed+=e);if(s>=8)this.clearGrip();else{const r=(1+s)*Math.exp(-s);this.uniforms.uHemGrip.value.z=n.offset*r,this.uniforms.uHemGrip.value.w=n.tension*r}}if(this.footPatch&&!this.footPatch.tick(e)&&(this.footPatch.dispose(),this.footPatch=void 0),!this.patch&&!this.yarn&&!this.hemDrag&&!this.healing)return;this.surface.beginPose();const t=this.uniforms.uKnitBreak.value;if(t.x=Math.min(1,t.x+e),this.healing&&(this.repairTime+=e/this.options.healDuration,this.uniforms.uDamage.value=1-xt(0,1,this.repairTime),this.repairTime>=1)){this.clearDamage();return}this.patch&&!this.patch.tick(e)&&(this.patch.dispose(),this.patch=null),this.yarn?.update(this.patch)}regionCheck(){let e=0,t=0,n=0,s=0,r=0,o=0;const a=this.patch,c=this.underlayGeo?this.underlayGeo.getAttribute("position").count:0;for(let u=0;u<c;u++)r=Math.max(r,this.underlayVertexDisplacement(u));for(let u=0;u<this.vertexCount;u++){const h=this.vertexDisplacement(u);if(this.surface.boundaryPin[u]===0&&(n++,h>s&&(s=h)),h<1e-6)continue;if(!a){t++;continue}const d=u*3,f=this.restPos[d]-a.hit.bind.x,g=this.restPos[d+1]-a.hit.bind.y,v=this.restPos[d+2]-a.hit.bind.z;(Math.hypot(f,g,v)>a.radius*1.08+1e-4||this.restPos[d]*a.hit.bind.x<0)&&t++}if(a)for(const u of a.nodes)o=Math.max(o,Math.abs(u.crease)),u.delta.length()>=1e-6&&e++;const l=a?.maxDisp??0;return{moved:e,movedOutsideInfluence:t,boundaryCount:n,boundaryMaxDisp:s,underlayMaxDisp:r,fittedMaxDisp:0,crease:o,maxDisp:l,nodes:a?.nodes.length??0,sourceVertices:a?Math.round(a.nodes.length/4):0,transfer:a&&l>.008?255:Math.round(Math.min(1,l/.008)*255)}}getWaveStates(){return this.patch?[{active:this.patch.held,torn:this.patch.rupturing,disp:this.uniforms.uTravel.value.toArray()}]:[]}getTearStates(){return this.history.map(e=>"foot"in e?{foot:!0,anchor:e.anchor.bind.toArray(),rx:e.radius,seed:e.seed,side:Ql(e.anchor.bind.x),healing:this.healing,heal:this.repairTime}:{anchor:e.anchor.bind.toArray(),rx:e.width,run:e.longest,elong:e.height/e.width,healing:this.healing,heal:this.repairTime,seed:e.seed,strength:e.strength,chart:[e.u,e.anchor.bind.y],side:e.side,lanes:[...e.lanes.values()].filter(t=>t>.005).length})}get damageState(){return{age:this.uniforms.uKnitBreak.value.x,previous:this.uniforms.uKnitBreak.value.z,weight:this.uniforms.uDamage.value,bridges:this.yarn?.bridges??0,ends:this.yarn?.ends??0,hiddenRoots:this.yarn?.hiddenRoots??0}}auditDamage(){const e=this.atlas.pixels;let t=0,n=0,s=0,r=0,o=0,a=0,c=0,l=0;for(let h=0;h<e.length;h+=4){if(!(e[h]|e[h+1]|e[h+2]|e[h+3]))continue;l=Math.imul(l^h^e[h]^e[h+1]<<8^e[h+2]<<16^e[h+3]<<24,16777619);const d=this.tears[0]?.side>0;if(h<e.length/2===d&&o++,this.uniforms.uKnitBreak.value.z){const f=this.atlas.previousDamageTex.image.data;f[h+1]>128&&e[h]===255&&e[h+3]>f[h+3]+32&&e[h+3]>154&&c++}e[h]>245&&t++,e[h+1]&&n++,e[h+2]&&s++,e[h+3]&&r++,e[h]===255&&e[h+1]&&a++}const u=this.tears.slice(1).some(h=>{const d=this.tears[0];for(let f=1;f<32;f++){const g=d.anchor.bind.clone().lerp(h.anchor.bind,f/32),v=this.surface.u(g);if(d.contains(g,v)&&h.contains(g,v))return!0}return!1});return{missing:t,rim:n,threads:s,pressure:r,opposite:o,internalRim:a,releasedRim:c,checksum:l,overlap:u,rootError:this.yarn?.rootError()??0}}chartPoint(e,t,n){this.surface.beginPose();const s=this.surface.project(e,t,n);return s?this.surface.pose(s,new C):null}tearAnchorPosition(e,t){const n=this.history[e];if(n&&"foot"in n)return this.sock&&Kl(this.sock,n.anchor,t);const s=n&&Ba(this.surface,this.uniforms,n.anchor);return s?this.surface.pose(s,t):null}anchorWorld(){const e=this.history[0],t=this.footPatch?.hit??(e&&"foot"in e?e.anchor:void 0);if(t&&this.sock)return this.sock.localToWorld(Kl(this.sock,t,new C));if(this.hemDrag){const s=new C;return this.getPinWorld(s)?s:null}const n=this.patch?.hit??(this.tears[0]&&Ba(this.surface,this.uniforms,this.tears[0].anchor));return n?this.mesh.localToWorld(this.surface.pose(n,new C)):null}footState(){const e=this.footPatch;return{held:!!e?.held,maxDisp:e?.maxDisp??0,tears:this.footTears.length,maxLift:e?.maxLift??0,maxStrain:e?.maxStrain??0}}footSamples(e,t="instep"){const n=this.sock;if(!n?.visible)return[];const{index:s,drawRange:r,attributes:{aRestPos:o,aRestNormal:a}}=n.geometry,c={instep:[.07,.08,0,1,0],toe:[.04,.15,0,.5,1],heel:[.06,-.05,0,0,-1],sole:[.01,.09,0,-1,0],ankle:[.143,0,1,0,0]},[l,u,h,d,f]=c[t]??c.instep,g=this.footCut/.175,v=new Map;for(let m=0;m<r.count;m+=3){const p=s.getX(m);(o.getX(p)>0?0:1)!==e||v.has(p)||v.set(p,Math.hypot(o.getY(p)-l*g,o.getZ(p)-u*g)-.044*(a.getY(p)*d+a.getZ(p)*f+Math.abs(a.getX(p))*h))}return[...v].sort((m,p)=>m[1]-p[1]).slice(0,72).map(([m])=>n.getVertexPosition(m,new C).applyMatrix4(n.matrixWorld))}}function Yb(i,e){const t=i.attributes.position,n=e.attributes.position,s=i.attributes.normal,r=e.attributes.normal,o=new C,a=new C,c=new C;for(let l=0;l<t.count;l++)if(!(t.getY(l)<.833)){o.fromBufferAttribute(t,l);for(let u=0;u<n.count;u++)Math.abs(n.getY(u)-o.y)>1e-5||a.fromBufferAttribute(n,u).distanceToSquared(o)>1e-10||(c.fromBufferAttribute(s,l).add(a.fromBufferAttribute(r,u)).normalize(),s.setXYZ(l,c.x,c.y,c.z),r.setXYZ(u,c.x,c.y,c.z))}}function $b(i,e){const t=e.geometry,n=i.attributes.position,s=t.attributes.position,r=s.count-56,o=t.index.count-192,a=Array.from({length:56},(f,g)=>new C().fromBufferAttribute(s,r+g)),c=new Map,l=new C;for(let f=0;f<n.count;f++){l.fromBufferAttribute(n,f);const g=a.findIndex(v=>v.distanceToSquared(l)<1e-12);g>=0&&c.set(g,f)}const u=t.index;if(c.size!==40||u.array.some((f,g)=>f>=r!=g>=o))throw Error("菲斯的四处饰片接缝与原袜面不匹配");i.userData.inlayBorder=[...c.values()],i.userData.inlayNormals=[...c.keys()].map(f=>new C().fromBufferAttribute(t.attributes.normal,r+f).toArray());const h=new Ht;h.setIndex(Array.from(u.array.slice(o),f=>f-r));for(const f of["position","normal","uv","skinIndex","skinWeight"]){const g=t.attributes[f],v=f==="skinIndex"?Uint16Array:Float32Array,m=new wt(new v(56*g.itemSize),g.itemSize);for(let p=0;p<56;p++)for(let x=0;x<g.itemSize;x++)m.setComponent(p,x,g.getComponent(r+p,x));h.setAttribute(f,m)}h.setAttribute("aRestPos",h.attributes.position),h.setAttribute("aRestNormal",h.attributes.normal),h.setAttribute("aBoundaryPin",new it(56,1));const d=new Di(h,e.material);return d.name="FaessyInlays",d.bind(e.skeleton,e.bindMatrix),d.bindMode=e.bindMode,d.position.copy(e.position),d.quaternion.copy(e.quaternion),d.scale.copy(e.scale),d.frustumCulled=!1,d.castShadow=!0,d.visible=!1,d.renderOrder=1,e.parent.add(d),{showLining(f,g){d.material=g,d.visible=f,t.setDrawRange(0,f?o:u.count)},dispose(){d.removeFromParent(),h.dispose()}}}function Zb(i,e,t,n=!1){const s=i.geometry,{position:r,normal:o,uv:a,skinIndex:c,skinWeight:l}=s.attributes,u=s.index,h=[],d=[],f=[],g=[],v=[],m=[],p=[],x=[],b=new Map;function y(_){const M=b.get(_);if(M!==void 0)return M;const A=g.length/3;b.set(_,A);for(let P=0;P<3;P++){const L=o.getComponent(_,P);g.push(r.getComponent(_,P)+4e-4*L),v.push(L)}m.push(a.getX(_),a.getY(_));for(let P=0;P<4;P++){const L=c.getComponent(_,P);p.push(L),x.push(l.getComponent(_,P))}return A}for(let _=0;_<u.count;_+=3){const M=u.getX(_),A=u.getX(_+1),P=u.getX(_+2),L=Math.max(r.getY(M),r.getY(A),r.getY(P));if(L>t||[M,A,P].some(F=>Math.abs(r.getX(F))>.19||Math.abs(r.getZ(F))>.16)){h.push(M,A,P);continue}d.push(M,A,P),!(L<.125)&&f.push(y(M),y(A),y(P))}if(!f.length||!h.length)throw Error("Empty leg or upper body");if(n){s.setIndex(d);const _=jp(s,.22);s.copy(_),s.setIndex(h.concat(Array.from(_.index.array)))}else s.setIndex(h.concat(d));const w=s.index.count,S=new Ht().setIndex(f);S.setAttribute("position",new it(g,3)),S.setAttribute("normal",new it(v,3)),S.setAttribute("uv",new it(m,2)),S.setAttribute("skinIndex",new Os(p,4)),S.setAttribute("skinWeight",new it(x,4));const T=new Ri({name:e,color:3747901,roughness:.8}),E=new Di(S,T);return E.name=e,E.bind(i.skeleton,i.bindMatrix),E.bindMode=i.bindMode,i.parent.add(E),{mesh:E,material:T,original:i,useOriginal(_){s.setDrawRange(0,_?w:h.length)}}}function tc(i){if(/^dyn_cloak_/.test(i))return"cape";if(/^dyn_skirt(front|back|side|_[a-z]_)/.test(i))return"skirt";if(/^dyn_pigtail_/.test(i))return"pigtail";if(/^dyn_hair\w*?_\d/.test(i)||/^dyn_(longhair[0-9]*|hair[1-6]|wavyhair\d*)_/.test(i))return"hair";if(/^dyn_((foot)?belt|ribbon|bow)_/.test(i))return"ribbon"}function Jb(i,e){const{position:t,skinIndex:n,skinWeight:s}=i.geometry.attributes,r=i.skeleton.bones.flatMap((f,g)=>{if(!/^dyn_(side|back)skirt_05_[lr]$/.test(f.name))return[];const v=f.name.includes("back")?new C(0,0,-1):new C(f.name.endsWith("_r")?-1:1,0,0),m=[];for(let p=0;p<t.count;p++){const x=s,b=Math.max(x.getX(p),x.getY(p),x.getZ(p),x.getW(p));for(let y=0;y<4;y++)if(n.getComponent(p,y)===g&&x.getComponent(p,y)===b){const w=new C().fromBufferAttribute(t,p).applyMatrix4(i.bindMatrix).applyMatrix4(i.skeleton.boneInverses[g]);m.push({index:p,weight:b,local:w})}}return[{joint:f,points:m,outward:v,copies:e.get(f.name)}]});if(r.length!==4)throw Error("厄什栗外套末端骨不匹配");const o=new C,a=new C,c=new C,l=new C,u=new C(0,1,0),h=new _t,d=new _t;return()=>{for(const{joint:f,points:g,outward:v,copies:m}of r){l.setFromMatrixPosition(f.matrixWorld);let p=0;for(const{index:x,weight:b,local:y}of g){const w=i.getVertexPosition(x,o).applyMatrix4(i.matrixWorld).y;if(w>=0)continue;a.copy(y).applyMatrix4(f.matrixWorld).sub(l);const S=a.dot(v),T=Math.hypot(S,a.y),E=Ae.clamp((a.y-w/b)/T,-1,1);p=Math.max(p,Math.asin(E)-Math.atan2(a.y,S))}if(!(p<=1e-8)){f.getWorldQuaternion(d).invert(),c.crossVectors(v,u).applyQuaternion(d),h.setFromAxisAngle(c,p);for(const x of m)x.quaternion.multiply(h),x.updateWorldMatrix(!1,!0)}}}}class Qb{constructor(e,t,n,s=!1){this.train=s,this.candidates=t.filter(o=>n.includes(o)||!Array.isArray(o.material)&&(/Body01_B01|AlfDefault_C_(Body01_A|Hat01_A)$|AshleyAssistant_C_Body01_B$/.test(o.material.name)||s&&/RosyDefault_C_Body01_/.test(o.material.name))),this.blockers=t.filter(o=>!this.candidates.includes(o)&&!Array.isArray(o.material)&&!/Body01_B02/.test(o.material.name));for(const[o,a,c]of[["neck_01","head",.105],["pelvis","spine_03",.153],["thigh_l","calf_l",.092],["thigh_r","calf_r",.092],["calf_l","foot_l",.06],["calf_r","foot_r",.06]]){const l=e.get(o)?.[0],u=e.get(a)?.[0];l&&u&&this.guards.push({start:l,end:u,line:new Gg,radius:c})}const r=new Map;for(const[o,a]of e){const c=tc(o),l=a[0],u=l.children.find(f=>f instanceof Vh&&tc(f.name)===c);if(!c||!u||o.endsWith("_end"))continue;const h=o.replace(/_\d\d(_[lrm])?\d*$/,"$1");r.has(h)||r.set(h,r.size*1.74);let d=1;for(let f=l.parent;f&&tc(f.name)===c;f=f.parent)d++;this.nodes.set(o,{kind:c,bone:l,copies:a,tip:u,depth:d,phase:r.get(h),restTip:new C,offset:new C,speed:new C,target:new C})}}train;nodes=new Map;active;breeze=0;time=0;maxAngle=0;angles={};moving=!1;guards=[];candidates;blockers;dispose(){this.reset(),this.nodes.clear(),this.guards.length=this.candidates.length=this.blockers.length=0}get needsUpdate(){return!!(this.breeze||this.maxAngle||this.moving||this.active)}getState(){let e=0;for(const t of this.nodes.values())t.pin&&e++;return{breeze:this.breeze,pinnedCount:e,activeChain:this.active?.bone.name??null,maxAngle:this.maxAngle,angles:{...this.angles}}}setBreeze(e){this.breeze=Ae.clamp(e,0,1)}pick(e){const t=e.intersectObjects(this.candidates,!1)[0];if(!t?.face)return;const n=t.object,{skinIndex:s,skinWeight:r}=n.geometry.attributes;let o,a=1/0;for(const l of[t.face.a,t.face.b,t.face.c])for(let u=0;u<4;u++){const h=r.getComponent(l,u);if(h<.035)continue;const d=n.skeleton.bones[s.getComponent(l,u)],f=this.nodes.get(d.name)??this.nodes.get(d.parent.name);if(!f)continue;const g=new C().setFromMatrixPosition(f.bone.matrixWorld).distanceTo(t.point)-.06*h;g<a&&(a=g,o=f)}if(!o)return;const c=e.intersectObjects(this.blockers.filter(l=>l.visible),!1)[0];if(!c||c.distance>=t.distance-.001)return{node:o,point:t.point}}*samples(e){const t=[...this.nodes.values()].filter(n=>n.kind===e).sort((n,s)=>s.depth-n.depth);for(const n of t)yield new C().setFromMatrixPosition(n.bone.matrixWorld).lerp(new C().setFromMatrixPosition(n.tip.matrixWorld),.45)}start(e){this.active=e,e.target.copy(e.offset),e.pin=void 0,this.moving=!0}drag(e){const t=this.active;t&&t.target.copy(e).clampLength(0,t.kind==="cape"?.145:t.kind==="skirt"?.085:.09)}pin(){return!this.active||this.getState().pinnedCount>=4?!1:(this.active.pin=this.active.target.clone(),this.release(),!0)}release(){this.active&&!this.active.pin&&this.active.target.setScalar(0),this.active=void 0}unpinAll(){for(const e of this.nodes.values())e.pin&&(e.pin=void 0,e.target.setScalar(0))}reset(){this.release(),this.unpinAll(),this.breeze=this.maxAngle=this.time=0,this.moving=!1,this.angles={};for(const e of this.nodes.values())e.offset.setScalar(0),e.speed.setScalar(0)}apply(e){if(!this.needsUpdate)return;this.time+=e,this.maxAngle=0,this.moving=!1,this.angles={};const t=new Map;for(const h of this.nodes.values()){if(!h.target.lengthSq()&&!h.offset.lengthSq()&&!h.speed.lengthSq())continue;const d=Math.max(1,Math.ceil(e*120)),f=e/d,g=this.active===h||h.pin,v=this.train&&h.kind==="skirt",m=g?650:v?190:235,p=Math.exp(-(g?37:v?27:13)*f);for(let b=0;b<d;b++)h.speed.addScaledVector(h.target,m*f).addScaledVector(h.offset,-m*f).multiplyScalar(p),h.offset.addScaledVector(h.speed,f);if(!g&&h.offset.lengthSq()<1e-9&&h.speed.lengthSq()<1e-7){h.offset.setScalar(0),h.speed.setScalar(0);continue}this.moving=!0;let x=h;for(let b=0;b<3&&x;b++){const y=t.get(x)??new C;t.set(x,y.addScaledVector(h.offset,b===0?1:b===1?.78:.36)),x=this.nodes.get(x.bone.parent.name)}}for(const h of this.guards)h.start.getWorldPosition(h.line.start),h.end.getWorldPosition(h.line.end);for(const h of this.nodes.values())h.tip.getWorldPosition(h.restTip);const n=new C,s=new C,r=new _t,o=new C,a=new C,c=new C,l=new C,u=new C;for(const h of this.nodes.values()){const d=t.get(h);if(!d&&!this.breeze)continue;const f=this.time,g=h.phase-.37*h.depth,v=Math.sin(1.85*f+g)+.42*Math.sin(3.17*f+.7*g),m=h.kind==="cape"||h.bone.name.startsWith("dyn_longhair"),p=h.kind==="skirt",x=p?this.train?.007:.03:h.kind==="ribbon"?.086:m?.038:.046;s.set(v,.1*Math.cos(2*f+g),m?-.48-.24*Math.sin(2*f+g):.16*v).multiplyScalar(this.breeze*x*Math.min(1,h.depth/3)),d&&(s.addScaledVector(d,p?1.8:h.kind==="cape"?2.35:4.6),m&&(s.z=Math.min(s.z,.028)));const b=h.bone;b.getWorldPosition(o),b.getWorldQuaternion(r),u.copy(h.tip.position).normalize();const y=h.tip.position.length();a.copy(u).applyQuaternion(r).add(s).setLength(y).add(o);for(const{line:S,radius:T}of this.guards){if(S.closestPointToPoint(a,!0,c),l.subVectors(a,c),l.lengthSq()>=T*T)continue;const E=Math.min(T,S.closestPointToPoint(h.restTip,!0,n).distanceTo(h.restTip));l.lengthSq()<E*E&&a.copy(c).add(l.setLength(E))}n.subVectors(a,o).normalize().applyQuaternion(r.invert()),r.setFromUnitVectors(u,n);const w=Math.min(2*Math.acos(Math.min(1,r.w)),p?this.train?.1:.14:.34);if(!(w<1e-8)){this.maxAngle=Math.max(this.maxAngle,w),this.angles[h.kind]=Math.max(this.angles[h.kind]??0,w),r.setFromAxisAngle(n.set(r.x,r.y,r.z).normalize(),w);for(const S of h.copies)S.quaternion.multiply(r)}}}}class wo extends Lr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sM(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new pM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new gM(t)}),this.register(function(t){return new aM(t)}),this.register(function(t){return new lM(t)}),this.register(function(t){return new cM(t)}),this.register(function(t){return new hM(t)}),this.register(function(t){return new iM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new dM(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new yM(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=to.extractUrlBase(e);o=to.resolveURL(l,this.path)}else o=to.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new mp(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===qp){try{o[lt.KHR_BINARY_GLTF]=new xM(e)}catch(h){s&&s(h);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new LM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case lt.KHR_MATERIALS_UNLIT:o[h]=new nM;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[h]=new _M(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[h]=new bM;break;case lt.KHR_MESH_QUANTIZATION:o[h]=new MM;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function eM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class tM{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new He(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Dn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new xa(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ag(u),l.distance=h;break;case"spot":l=new Tg(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class nM{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return pi}extendParams(e,t,n){const s=[];e.color=new He(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(s)}}class iM{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class sM{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ii}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(r)}}class rM{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ii}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class oM{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ii}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class aM{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ii}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Dn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ut)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class lM{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ii}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class cM{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ii}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(a[0],a[1],a[2],Dn),Promise.all(r)}}class hM{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ii}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class uM{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ii}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(a[0],a[1],a[2],Dn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ut)),Promise.all(r)}}class dM{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ii}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class fM{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ii}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class pM{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class mM{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class gM{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class vM{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}}class yM{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==$n.TRIANGLES&&l.mode!==$n.TRIANGLE_STRIP&&l.mode!==$n.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(const g of h){const v=new je,m=new C,p=new _t,x=new C(1,1,1),b=new Q0(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&x.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,v.compose(m,p,x));for(const y in c)if(y==="_COLOR_0"){const w=c[y];b.instanceColor=new Na(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);kt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const qp="glTF",Kr=12,af={JSON:1313821514,BIN:5130562};class xM{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Kr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Kr,r=new DataView(e,Kr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===af.JSON){const l=new Uint8Array(e,Kr+o,a);this.content=n.decode(l)}else if(c===af.BIN){const l=Kr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class _M{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=fh[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=fh[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[e.attributes[u]],f=fr[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(const g in f.attributes){const v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(f)},a,l,Dn,d)})})}}class bM{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class MM{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}}class Kp extends Mo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,v=g-l,m=-2*f+3*d,p=f-d,x=1-m,b=p-d+h;for(let y=0;y!==a;y++){const w=o[v+y+a],S=o[v+y+c]*u,T=o[g+y+a],E=o[g+y]*u;r[y]=x*w+b*S+m*T+p*E}return r}}const SM=new _t;class wM extends Kp{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return SM.fromArray(r).normalize().toArray(r),r}}const $n={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lf={9728:Jt,9729:dn,9984:Xf,9985:pa,9986:Yr,9987:fi},cf={33071:Xn,33648:La,10497:Pi},nc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},TM={CUBICSPLINE:void 0,LINEAR:co,STEP:lo},ic={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function EM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ri({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),i.DefaultMaterial}function Ts(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function AM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function RM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function CM(i){let e;const t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+sc(t.attributes):e=i.indices+":"+sc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+sc(i.targets[n]);return e}function sc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ph(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function PM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const DM=new je;class LM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new eM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new gp(this.options.manager):this.textureLoader=new Cg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ts(r,a,s),Mi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(to.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=nc[s.type],a=fr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new wt(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=nc[s.type],l=fr[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,m;if(f&&f!==h){const p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let b=t.cache.get(x);b||(v=new l(a,p*f,s.count*f/u),b=new Y0(v,f/u),t.cache.add(x,b)),m=new zh(b,c,d%f/u,g)}else a===null?v=new l(s.count*c):v=new l(a,d,s.count*c),m=new wt(v,c,g);if(s.sparse!==void 0){const p=nc.SCALAR,x=fr[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new x(o[1],b,s.sparse.count*p),S=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,E=w.length;T<E;T++){const _=w[T];if(m.setX(_,S[T*c]),c>=2&&m.setY(_,S[T*c+1]),c>=3&&m.setZ(_,S[T*c+2]),c>=4&&m.setW(_,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return u.magFilter=lf[d.magFilter]||dn,u.minFilter=lf[d.minFilter]||fi,u.wrapS=cf[d.wrapS]||Pi,u.wrapT=cf[d.wrapT]||Pi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Jt&&u.minFilter!==dn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){const m=new qt(v);m.needsUpdate=!0,d(m)}),t.load(to.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Mi(h,o),h.userData.mimeType=o.mimeType||PM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new hp,Qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new cp,Qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ri}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){const h=s[lt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Dn),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Ut)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Wn);const u=r.alphaMode||ic.OPAQUE;if(u===ic.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ic.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==pi&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==pi&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==pi){const h=r.emissiveFactor;a.emissive=new He().setRGB(h[0],h[1],h[2],Dn)}return r.emissiveTexture!==void 0&&o!==pi&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Mi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ts(s,h,r),h})}createUniqueName(e){const t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return hf(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=CM(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=hf(new Ht,l,t),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?EM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const v=u[f],m=o[f];let p;const x=l[f];if(m.mode===$n.TRIANGLES||m.mode===$n.TRIANGLE_STRIP||m.mode===$n.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Di(v,x):new Xt(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===$n.TRIANGLE_STRIP?p.geometry=Qd(p.geometry,Qf):m.mode===$n.TRIANGLE_FAN&&(p.geometry=Qd(p.geometry,ih));else if(m.mode===$n.LINES)p=new ig(v,x);else if(m.mode===$n.LINE_STRIP)p=new Xh(v,x);else if(m.mode===$n.LINE_LOOP)p=new sg(v,x);else if(m.mode===$n.POINTS)p=new rg(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&RM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Mi(p,r),m.extensions&&Ts(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ts(s,h[0],r),h[0];const d=new Ai;r.extensions&&Ts(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _n(Ae.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new So(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Mi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const d=new je;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Gh(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const f=s.channels[h],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let b=0,y=d.length;b<y;b++){const w=d[b],S=f[b],T=g[b],E=v[b],_=m[b];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const M=n._createAnimationTracks(w,S,T,E,_);if(M)for(let A=0;A<M.length;A++)p.push(M[A])}const x=new gg(r,void 0,p);return Mi(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,DM)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Vh:l.length>1?u=new Ai:l.length===1?u=l[0]:u=new kt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Mi(u,r),r.extensions&&Ts(n,u,r),r.matrix!==void 0){const h=new je;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Ai;n.name&&(r.name=s.createUniqueName(n.name)),Mi(r,n),n.extensions&&Ts(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[d,f]of s.associations)(d instanceof Qn||d instanceof qt)&&h.set(d,f);return u.traverse(d=>{const f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];ss[r.path]===ss.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(ss[r.path]){case ss.weights:l=Mr;break;case ss.rotation:l=Sr;break;case ss.translation:case ss.scale:l=wr;break;default:n.itemSize===1?l=Mr:l=wr;break}const u=s.interpolation!==void 0?TM[s.interpolation]:co,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+ss[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ph(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Sr?wM:Kp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function IM(i,e,t){const n=e.attributes,s=new Qt;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){const u=ph(fr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new C,c=new C;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const v=ph(fr[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new _i;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function hf(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=fh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ht.workingColorSpace!==Dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Mi(i,e),IM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?AM(i,e.targets,t):i})}const rr=C;function kM(i){const e=i.geometry,t=e.clone(),{position:n,skinIndex:s,skinWeight:r,uv:o}=t.attributes,a=e.index,c=[],l=new Set,u=m=>new rr().fromBufferAttribute(n,m),h=m=>new rr().setFromMatrixPosition(i.skeleton.boneInverses[m].clone().invert()),d=new Uint8Array(n.count),f=new Map,g=m=>{const p=u(m).toArray().join(",");return f.has(p)||f.set(p,m),f.get(p)};for(let m=3;m<=15;m+=3){const p=h(m),x=p.clone().sub(h(m-1)).normalize(),b=G=>u(G).sub(p).dot(x),y=G=>o.getY(G)<.1,w=[];let S=1/0,T=-1/0;for(let G=0;G<n.count;G++)s.getX(G)===m&&(w.push(G),y(G)?S=Math.min(S,b(G)):T=Math.max(T,b(G)));const E=w.filter(G=>b(G)>S*(m===3?.8:.9)),_=new rr;let M=0;for(const G of E)d[G]=m,!y(G)&&b(G)>T-.0012&&(_.add(u(G)),M++);const A=new Map;for(let G=0;G<a.count;G+=3){const Y=[a.getX(G),a.getX(G+1),a.getX(G+2)],te=Y.findIndex(ne=>d[ne]===m);if(te<0)continue;const re=Y[(te+1)%3],he=Y[(te+2)%3];!d[re]&&!d[he]&&A.set(g(re),g(he))}const P=[...A.keys()];if(!M||P.length<6||P.some(G=>!A.has(A.get(G)))||E.length<P.length*7+1)throw Error("手指末端拓扑与按压手模不匹配");const L=P.reduce((G,Y)=>G.add(u(Y)),new rr).divideScalar(P.length),F=x.clone().multiplyScalar(T-L.clone().sub(p).dot(x)),B=_.divideScalar(M).sub(L).projectOnPlane(x),H=new Map(P.map(G=>[G,u(G).sub(L).projectOnPlane(x)])),V=(G,Y)=>{const te=E.pop();return n.setXYZ(te,G.x,G.y,G.z),o.setXY(te,o.getX(Y),o.getY(Y)),s.setXYZW(te,m,0,0,0),r.setXYZW(te,1,0,0,0),l.add(te),te};let U=new Map(P.map(G=>[G,G]));for(const[G,Y]of[[.2,.995],[.39,.97],[.57,.91],[.72,.81],[.84,.66],[.93,.47],[.982,.25]]){const te=L.clone().addScaledVector(F,G).addScaledVector(B,G*G),re=F.clone().addScaledVector(B,2*G).normalize(),he=new _t().setFromUnitVectors(x,re),ne=new Map(P.map(I=>[I,V(H.get(I).clone().applyQuaternion(he).multiplyScalar(Y).add(te),I)]));for(const[I,O]of A)c.push(U.get(I),U.get(O),ne.get(O),U.get(I),ne.get(O),ne.get(I));U=ne}const X=V(L.add(F).add(B),P[0]);for(const[G,Y]of A)c.push(U.get(G),U.get(Y),X)}for(let m=0;m<a.count;m+=3){const p=a.getX(m),x=a.getX(m+1),b=a.getX(m+2);!d[p]&&!d[x]&&!d[b]&&c.push(p,x,b)}t.setIndex(c),t.computeVertexNormals();const v=t.attributes.normal;for(let m=0;m<n.count;m++){if(l.has(m))continue;const p=new rr().fromBufferAttribute(e.attributes.normal,m),x=f.get(u(m).toArray().join(","));x!==void 0&&p.lerp(new rr().fromBufferAttribute(v,x),.45).normalize(),v.setXYZ(m,p.x,p.y,p.z)}return t}const zt=C,pr=je,zn=Ae.smoothstep,NM={thumb:{flex:[-.13,.25,.32],close:[.55,0,0]},index:{flex:[.024,.106,.085],close:[.036,0,0]},middle:{flex:[1.24,1.61,.94],close:[-.1,-.12,0]},ring:{flex:[1.29,1.63,.98],close:[-.225,-.32,0]},pinky:{flex:[1.32,1.67,.99],close:[-.35,-.45,0]}},mh=.64,FM=new pr().makeRotationZ(mh);function Yp(i,e,t){const n=i.position.clone().sub(e).normalize(),s=new zt(.88,-.47,0).applyQuaternion(i.quaternion).addScaledVector(n,.08).projectOnPlane(t);return s.lengthSq()<.03&&s.set(1,0,0).applyQuaternion(i.quaternion).projectOnPlane(t),s.normalize()}const rc={munin:{yaw:.63,pitch:-.16,roll:.06,height:-.006,along:-.091,thumb:-.39},alf:{yaw:.63,pitch:-.16,roll:.06,height:-.006,along:-.091,thumb:-.435},faessy:{yaw:.465,pitch:-.213,roll:.066,height:-.0068,along:-.088,thumb:-.425},ashley:{yaw:.674,pitch:.023,roll:-.129,height:-.0058,along:-.092,thumb:-.4},rosy:{yaw:.705,pitch:0,roll:.066,height:-.0145,along:-.096,thumb:-.6}};async function UM(){const{scene:i}=await Ds(new wo,"./props/viewer-hand-bare.glb"),e=i.children.find(c=>c instanceof Di);if(!e||e.skeleton.bones.length!==16)throw Error("手模骨骼不完整");const t=e.material,n=su(t,"skin"),s={value:0},r={value:new tt},o={value:new zt};for(const c of[t,n])c.transparent=!0,c.depthWrite=!0,c.side=ei,Zi(c,"viewer-wrist-bare",l=>{const u=`varying float wristFade, handZ;
`;l.vertexShader=u+l.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
handZ=position.z; wristFade=smoothstep(-.117,-.018,handZ);`),l.fragmentShader=u+l.fragmentShader.replace("#include <alphatest_fragment>","diffuseColor.a*=wristFade; if(diffuseColor.a<.003) discard;"),l.vertexShader=`attribute vec2 _palm; varying float palmBlend;
`+l.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
palmBlend=_palm.x;`),l.fragmentShader=`varying float palmBlend;
`+l.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.672,.445,.376),palmBlend);`).replace("#include <normal_fragment_maps>",`vec3 skinNormal=normal;
          #include <normal_fragment_maps>
          normal=normalize(mix(normal,skinNormal,palmBlend));`),Object.assign(l.uniforms,{uPointing:s,uHandTouch:r,uPadNormal:o,uPadKey:Be.keyDirView,uPadLight:Be.keyLightColor}),l.vertexShader=`uniform vec4 uHandTouch; uniform vec3 uPadNormal;
`+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
            if(uHandTouch.w>0.) {
              vec3 n=mat3(viewMatrix)*uPadNormal;
              vec3 delta=mvPosition.xyz-(viewMatrix*vec4(uHandTouch.xyz,1.)).xyz;
              float h=max(0.,dot(delta,n));
              float response=uHandTouch.w*(1.-smoothstep(.003,.013,length(delta)));
              mvPosition.xyz+=response*(.085*(delta-h*n)-.24*h*n);
              gl_Position=projectionMatrix*mvPosition;
            }`),l.fragmentShader=`uniform float uPointing; uniform vec4 uHandTouch; uniform vec3 uPadKey,uPadLight;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
            if(uPointing>.5) {
              // No contribution from the painted plate atlas or its normals.
              vec3 N=normalize(vNormal), V=normalize(vViewPosition), K=normalize(uPadKey);
              vec3 H=normalize(V+K);
              float lit=smoothstep(-.62,1.,dot(N,K));
              float sky=.5+.5*dot(N,mat3(viewMatrix)*vec3(0.,1.,0.));
              float rim=pow(1.-clamp(dot(N,V),0.,1.),2.);
              vec3 delta=-vViewPosition-(viewMatrix*vec4(uHandTouch.xyz,1.)).xyz;
              float r2=dot(delta,delta);
              float pad=exp(-r2*4700.);
              vec3 albedo=vec3(.701,.452,.373)*mix(vec3(1.),vec3(1.04,.84,.85),pad);
              vec3 light=mix(vec3(.47,.378,.373),vec3(1.,.974,.946),lit);
              light+=vec3(.085,.10,.126)*sky*(1.-.74*lit);
              float contact=uHandTouch.w*(.32*exp(-r2*28000.)+.17*pad);
              vec3 base=albedo*light*(1.-.11*rim)*(1.-contact);
              base+=vec3(.061,.051,.046)*lit*pow(max(dot(N,H),0.),21.)*(1.-pad*.7);
              base+=vec3(.021,.014,.011)*rim;
              vec3 stage=clamp(uPadLight/vec3(.636,.56,.45),vec3(.14),vec3(1.24));
              outgoingLight=base*mix(vec3(1.),stage,.31+.18*lit);
            }
            #include <opaque_fragment>`),c===n&&(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
          float key=dot(normal,normalize(uKeyDirView));
          if(uPointing<.5) outgoingLight*=mix(vec3(.68,.57,.56),vec3(.99,.96,.93),smoothstep(-.56,.8,key));
          #include <opaque_fragment>`))});e.frustumCulled=!1,e.renderOrder=9,i.matrixAutoUpdate=!1,i.visible=!1,i.updateMatrixWorld(!0);const a=e.skeleton.bones.slice(1).map(c=>{const l=c.getWorldQuaternion(new _t).invert(),u=c.name.startsWith("thumb"),h=new zt(0,1,0).applyQuaternion(l),d=new zt(1,0,0).applyQuaternion(l),f=Number(c.name.split("_")[1])-1;return{bone:c,axis:h,close:d,thumb:u,level:f,rest:c.quaternion.clone()}});return{scene:i,mesh:e,pbr:t,toon:n,joints:a,pointing:s,touch:r,padNormal:o,gripGeometry:e.geometry}}class OM{constructor(e,t,n){this.shells=e,this.sign=t;for(const s of e){const r=s.geometry.attributes.position;for(const o of s.geometry.index.array)r.getY(o)>n.y*.54&&r.getY(o)<n.y*1.2&&(this.rear=Math.min(this.rear,r.getZ(o)))}if(!Number.isFinite(this.rear))throw Error("未找到鞋后帮");this.toShoe.makeRotationY(.78).setPosition(t*n.x,0,this.rear+.31*n.y),this.toShoe.premultiply(new pr().makeScale(t,1,1)),this.toGrip.copy(this.toShoe).invert(),this.refresh()}shells;sign;grid=new Float32Array(320*320).fill(-1/0);toShoe=new pr;rear=1/0;u(e){return(e+.145)*1e3}v(e){return(e+.03)*1e3}tri=[new zt,new zt,new zt];toGrip=new pr;version=-1;refresh(){let e=0;for(const s of this.shells){const r=s.geometry.attributes.position;r instanceof wt&&(e+=r.version)}if(e===this.version)return;this.version=e,this.grid.fill(-1/0);const{tri:t,toGrip:n}=this;for(const s of this.shells){const{index:r,attributes:{position:o}}=s.geometry;for(let a=0;a<r.count;a+=3){for(let g=0;g<3;g++){const v=t[g].fromBufferAttribute(o,r.getX(a+g)).applyMatrix4(n);v.set(v.x,this.v(v.y),this.u(v.z))}const[c,l,u]=t,h=(l.z-c.z)*(u.y-c.y)-(l.y-c.y)*(u.z-c.z);if(Math.abs(h)<1e-7)continue;const d=Math.min(319,Math.max(c.y,l.y,u.y)),f=Math.min(319,Math.max(c.z,l.z,u.z));for(let g=Math.max(0,Math.ceil(Math.min(c.y,l.y,u.y)));g<=d;g++)for(let v=Math.max(0,Math.ceil(Math.min(c.z,l.z,u.z)));v<=f;v++){const m=((v-c.z)*(u.y-c.y)-(g-c.y)*(u.z-c.z))/h,p=((g-c.y)*(l.z-c.z)-(v-c.z)*(l.y-c.y))/h;if(m<0||p<0||m+p>1)continue;const x=g*320+v;this.grid[x]=Math.max(this.grid[x],c.x+m*(l.x-c.x)+p*(u.x-c.x))}}}}outer(e,t){const n=Math.round(this.v(e)),s=Math.round(this.u(t));if(n<1||n>=319||s<1||s>=319)return-1/0;const r=n*320+s,o=this.grid;return Math.max(o[r],o[r-1],o[r+1],o[r-320],o[r+320])}}class au{constructor(e){this.model=e}model;heels=[];alpha=0;heel;scale=1;approach=rc.munin;ankle=new zt;active;support=new zt;palm=new zt;gripVertex=0;contacts=new Int32Array(5);gap=0;static async load(){return new au(await UM())}prepare(e,t,n){this.heels[e]=new OM(t,e?-1:1,n)}begin(e,t,n,s,r){this.model.pointing.value=this.model.touch.value.w=0,this.model.mesh.geometry=this.model.gripGeometry,this.ankle.copy(n),this.approach=rc[r],this.scale=Ae.clamp(s/.214,.7,1.05),this.heel=this.heels[t],e.add(this.model.scene)}pose(e,t,n,s,r){if(!this.heel)return;this.heel.refresh();const{toShoe:o}=this.heel,a=this.model,{scene:c,mesh:l,joints:u}=a;this.active=a,this.alpha=s,c.visible=this.alpha>0,l.material=a[t],a[t].opacity=this.alpha;const h=.63+.23*zn(n,0,.26)+.036*zn(n,.26,.48)-.041*zn(n,.58,1),d=1-zn(this.ankle.y,.075,.11),f=this.approach,g=f===rc.munin,v=g?(.271+.15*zn(n,.039,.106)-.086*zn(n,.107,.169)+.062*zn(n,.169,.2)-.137*zn(n,.206,.242))*(1-zn(n,.258,.304)):0,m=g?zn(n,.17,.2)*(1-zn(n,.207,.245)):0,p=new _t;for(const{bone:F,axis:B,close:H,thumb:V,level:U,rest:X}of u){const G=F.name.startsWith("pinky"),Y=F.name.startsWith("ring"),te=F.name.startsWith("index"),re=G?1.105+.14*d:Y?1.165+.07*d:te?1.06:1.145,ne=h*(.18+.82*zn(r,(V?.32:te?.09:G?.28:Y?.21:.14)+U*.035,1)),I=V?[f.thumb-v-.85*(.89-h),-.13,-.14][U]:[.42,.88,.46][U]*re;F.quaternion.copy(X).multiply(p.setFromAxisAngle(B,I*ne));const O=V?[.03,.04,.02][U]:U?0:G?-.34:Y?-.225:te?.107:-.105;F.quaternion.multiply(p.setFromAxisAngle(H,O*ne))}c.matrix.identity(),c.updateMatrixWorld(!0);const x=this.scale,b=Math.sin(Math.PI*r),y=new pr().makeRotationFromEuler(new ni(f.pitch-.13*(1-r)+.041*m,f.yaw+.16*(1-r),f.roll-.105*b-.027*m,"YXZ")).scale(new zt(-x,x,x)),w=this.ankle.y*.79+f.height*x,S=f.along*x,T=new zt,E=new zt,_=new Float64Array(5).fill(-1/0);this.contacts.fill(-1);const{position:M,skinIndex:A}=l.geometry.attributes;let P=-1/0;for(let F=0;F<M.count;F++){l.getVertexPosition(F,T).applyMatrix4(y),T.y+=w,T.z+=S;const B=this.heel.outer(T.y,T.z)-T.x,H=Math.floor((A.getX(F)-1)/3);H>=0&&B>_[H]&&(_[H]=B,this.contacts[H]=F),B>P&&(P=B,E.copy(T),this.gripVertex=F)}if(!Number.isFinite(P))throw Error("手模未接触鞋壳");const L=55e-5+.078*x*(1-r)**1.32;this.gap=L*1e3,this.support.copy(E),this.support.x+=P,this.support.applyMatrix4(o).applyMatrix4(e),y.setPosition(P+L,w-x*(.036*(1-r)+.009*b),S-.058*x*(1-r)),y.premultiply(o).premultiply(e),this.palm.set(0,0,.07).applyMatrix4(y),c.matrix.copy(c.parent.matrixWorld).invert().multiply(y),c.updateMatrixWorld(!0)}pointGeometry;fingerTip;point(e,t,n,s,r,o,a){const c=this.model,{scene:l,mesh:u,joints:h}=c;if(l.parent!==e&&e.add(l),this.active=c,this.alpha=zn(o,0,.74),c.touch.value.set(n.x,n.y,n.z,a),c.padNormal.value.copy(s),l.visible=this.alpha>.003,u.material=c[t],c[t].opacity=this.alpha,!c.pointing.value){u.geometry=this.pointGeometry??=kM(u),c.pointing.value=1;const y=new _t;for(const{bone:w,axis:S,close:T,level:E,rest:_}of h){const M=NM[w.name.split("_")[0]];w.quaternion.copy(_).multiply(y.setFromAxisAngle(S,M.flex[E])),w.quaternion.multiply(y.setFromAxisAngle(T,M.close[E]))}}const d=.68,f=Math.cos(d),g=Math.sin(d);if(!this.fingerTip){l.matrix.identity(),l.updateMatrixWorld(!0);const y=new zt,w=u.geometry.attributes.skinIndex,S=new zt(f*Math.cos(mh),-f*Math.sin(mh),g);let T=-1/0;this.fingerTip=new zt;for(const E of u.geometry.index.array){if(w.getX(E)!==6)continue;u.getVertexPosition(E,y);const _=y.dot(S);_>T&&(T=_,this.fingerTip.copy(y))}}const v=Yp(r,n,s),m=v.clone().multiplyScalar(-f).addScaledVector(s,-g),p=v.clone().multiplyScalar(g).addScaledVector(s,-f),x=new zt().crossVectors(m,p).normalize();this.scale=.87;const b=new pr().makeBasis(p,x,m).multiply(FM).scale(new zt().setScalar(this.scale));this.gap=23*(1-o),this.support.copy(n).addScaledVector(s,this.gap*.001),b.setPosition(this.support.clone().sub(this.fingerTip.clone().applyMatrix4(b))),this.palm.set(0,0,.07).applyMatrix4(b),l.matrix.copy(e.matrixWorld).invert().multiply(b),l.updateMatrixWorld(!0)}measureContact(e){if(!this.active?.scene.visible)return null;const{mesh:t}=this.active,n=[this.gripVertex,...this.contacts].map(l=>l<0?null:t.getVertexPosition(l,new zt).applyMatrix4(t.matrixWorld)),s=new bn,r=new zt,o=n.map(()=>1/0);for(const l of e){const u=l.geometry.index,h=new Map,d=f=>{const g=u.getX(f);return h.has(g)||h.set(g,l.getVertexPosition(g,new zt).applyMatrix4(l.matrixWorld)),h.get(g)};for(let f=0;f<u.count;f+=3)s.set(d(f),d(f+1),d(f+2)),n.forEach((g,v)=>{g&&(s.closestPointToPoint(g,r),o[v]=Math.min(o[v],r.distanceToSquared(g)))})}const[a,...c]=o.map(l=>Math.sqrt(l)*1e3);return{contactMm:a,fingerMm:c}}state(){const e=this.active?.joints.find(t=>t.bone.name==="middle_02_r");return{handVisible:!!this.active?.scene.visible,handAlpha:this.alpha,fingerBend:e?.bone.quaternion.angleTo(e.rest)??0,handContact:this.active?this.support.toArray():null,handPalm:this.active?this.palm.toArray():null,handScale:this.scale,handGapMm:this.active?this.gap:null}}hide(){this.alpha=0,this.active=void 0,this.model.pointing.value=this.model.touch.value.w=0,this.model.mesh.geometry=this.model.gripGeometry,this.model.scene.visible=!1,this.model.scene.removeFromParent()}dispose(){this.hide(),this.heels.length=0;const{mesh:e,pbr:t,toon:n}=this.model;e.skeleton.dispose(),e.geometry.dispose(),this.pointGeometry?.dispose(),t.map?.dispose(),t.normalMap?.dispose(),t.dispose(),n.dispose()}}class BM{dirs=Array.from({length:32},(e,t)=>{const n=t*Math.PI/16;return[Math.cos(n),Math.sin(n)]});rows=Array.from({length:20},()=>new Float32Array(32));v=new C;local=new je;sign;constructor(e){this.sign=e?-1:1}sample(e,t,n){const{v:s,dirs:r,rows:o,sign:a}=this;this.local.multiplyMatrices(t,e.matrixWorld);const c=e.geometry.attributes.aRestPos??e.geometry.attributes.position;for(let l=0;l<c.count;l+=n?1:3){if(c.getX(l)*a<=0||n&&(c.getY(l)<.177||c.getY(l)>.255))continue;e.getVertexPosition(l,s).applyMatrix4(this.local);const u=o[Math.round(s.y*100)-6];if(!u)continue;const h=s.x*a-.081,d=s.z+.015;for(let f=0;f<r.length;f++){const g=r[f];u[f]=Math.max(u[f],g[0]*h+g[1]*d)}}}update(e,t,n){for(const s of this.rows)s.fill(0);this.sample(t,e,!1),this.sample(n,e,!0)}fit(e,t,n,s){const{rows:r,sign:o}=this,a=Ae.smoothstep,c=(.48+.52*a(s,0,.048))*(1-a(s,.25,.303)),l=(u,h)=>Math.max(r[u][h],r[u-1][h],r[u+1][h]);for(const u of n){const h=e.getX(u)*o,d=e.getY(u),f=e.getZ(u),g=h-.081,v=f+.015,m=Math.atan2(v*.76,g),p=Math.round(m*16/Math.PI+32)%32,[x,b]=this.dirs[p],y=x*g+b*v,w=Ae.lerp(y,Math.min(y,.029+.007*b*b),a(d,.125,.167)),S=Ae.clamp(d*100-6,1,r.length-3),T=Math.floor(S),E=Ae.lerp(l(T,p),l(T+1,p),S-T),_=.003*a(f,-.033,.003)*(1-a(d,.115,.155)),M=c*a(d,.075,.106)*Ae.clamp(E+.004+_-w,0,.043);t.setXYZ(u,(h+M*x)*o,d,f+M*b)}}}function HM(i,e,t){const n=i.geometry,s=n.attributes.position,r=n.index,o=Array.from({length:32},(x,b)=>[Math.cos(b*Math.PI/16),Math.sin(b*Math.PI/16)]),a=52,c=168,l=i.side?-1:1,u=Array.from({length:c-a+1},()=>new Float32Array(o.length).fill(-1/0)),h=new Set;for(let x=0;x<r.count;x++){let b=r.getX(x),y=r.getX(x%3===2?x-2:x+1);s.getY(b)>s.getY(y)&&([b,y]=[y,b]);const w=b*s.count+y;if(h.has(w))continue;h.add(w);const S=1e3*s.getY(b),T=1e3*s.getY(y);if(!(S===T||S>c||T<a))for(let E=Math.max(a,Math.ceil(S));E<=Math.min(T,c);E++){const _=(E-S)/(T-S),M=Ae.lerp(s.getX(b),s.getX(y),_)*l,A=Ae.lerp(s.getZ(b),s.getZ(y),_),P=u[E-a];for(let L=0;L<o.length;L++){const[F,B]=o[L];P[L]=Math.max(P[L],F*M+B*A)}}}const d=new C,f=t.clone().multiply(e.matrixWorld),g=e.geometry.attributes.aRestPos;let v=0,m=-1/0,p=[];for(let x=0;x<g.count;x++){if(g.getX(x)*l<0)continue;e.getVertexPosition(x,d).applyMatrix4(f);const b=u[Math.round(d.y*1e3)-a];if(b){v++;for(let y=0;y<o.length;y++){const[w,S]=o[y],T=1e3*(w*l*d.x+S*d.z-b[y]);T>m&&(m=T,p=[...d.toArray().map(E=>Math.round(E*1e3)),y])}}}return{n:v,excessMm:v?m:null,peak:p}}const Gi=C,Zr=Ae.smoothstep;function $p(i,e,t,n){const{position:s}=i.attributes,r=i.index,o=[],a=[],c=new Map,l=Array.from({length:s.count},(g,v)=>{const m=new Gi().fromBufferAttribute(s,v),p=m.toArray().map(b=>Math.round(b*1e6)).join(",");let x=c.get(p);return x===void 0?(x=o.push(m)-1,a.push(new Set),c.set(p,x)):s.getY(v)>o[x].y&&o[x].copy(m),x});for(let g=0;g<r.count;g+=3)for(let v=0;v<3;v++){const m=l[r.getX(g+v)],p=l[r.getX(g+(v+1)%3)];m!==p&&(a[m].add(p),a[p].add(m))}const u=new Gi,h=o.map(g=>g.clone());for(let g=0;g<5;g++){for(let v=0;v<o.length;v++){const m=o[v],p=n!==void 0?.4*Zr(e-m.y,.001,.018)*Zr(m.y,n,n+.008):Zr(e-m.y,.001,.034)*(.34+.15*Zr(m.z,.06,.1));if(!p)continue;u.setScalar(0);let x=0,b=1/0;for(const y of a[v]){const w=o[y].distanceTo(m),S=1/Math.max(n===void 0?25e-5:1e-6,w);b=Math.min(b,w),u.addScaledVector(o[y],S),x+=S}x&&(u.multiplyScalar(1/x),n===void 0?h[v].copy(m).lerp(u,p):h[v].copy(u).sub(m).multiplyScalar(p).clampLength(0,.24*b).add(m))}o.forEach((v,m)=>v.copy(h[m]))}o.forEach(g=>{g.y<e-.003&&t(g)}),l.forEach((g,v)=>{const m=o[g];s.getY(v)<e-.001&&(n===void 0||s.getY(v)>n)&&s.setXYZ(v,m.x,m.y,m.z)});const d=o.map(()=>new Gi),f=new Gi;for(let g=0;g<r.count;g+=3){const v=l[r.getX(g)],m=l[r.getX(g+1)],p=l[r.getX(g+2)];u.subVectors(o[m],o[v]).cross(f.subVectors(o[p],o[v])),d[v].add(u),d[m].add(u),d[p].add(u)}d.forEach(g=>g.normalize());for(let g=0;g<3;g++)d.forEach((v,m)=>{u.setScalar(0);for(const p of a[m])u.add(d[p]);h[m].copy(v).lerp(u.normalize(),.56).normalize()}),d.forEach((v,m)=>v.copy(h[m]));return l.map(g=>d[g])}function Zp(i,e,t){const{position:n,normal:s}=e.attributes,r=e.index,o=i.attributes.position,a=new it(3*o.count,3),c=new Map,l=y=>Math.floor(y/.009),u=(y,w,S)=>(y*128+w)*128+S,h=new bn,d=new Qt;function f(y){h.a.fromBufferAttribute(n,r.getX(y)),h.b.fromBufferAttribute(n,r.getX(y+1)),h.c.fromBufferAttribute(n,r.getX(y+2))}for(let y=0;y<r.count;y+=3){f(y),d.makeEmpty().expandByPoint(h.a).expandByPoint(h.b).expandByPoint(h.c);for(let w=l(d.min.x);w<=l(d.max.x);w++)for(let S=l(d.min.y);S<=l(d.max.y);S++)for(let T=l(d.min.z);T<=l(d.max.z);T++){const E=u(w,S,T);c.has(E)||c.set(E,[]),c.get(E).push(y)}}const g=new Gi,v=new Gi,m=new Gi,p=new Gi,x=new Gi,b=new Int32Array(r.count/3);for(let y=0;y<o.count;y++){g.fromBufferAttribute(o,y);const w=t-g.y;if(w<5e-4)continue;let S=.009**2,T=-1;for(let _=l(g.x)-1;_<=l(g.x)+1;_++)for(let M=l(g.y)-1;M<=l(g.y)+1;M++)for(let A=l(g.z)-1;A<=l(g.z)+1;A++){const P=c.get(u(_,M,A));if(P)for(const L of P){if(b[L/3]===y+1)continue;b[L/3]=y+1,f(L),h.closestPointToPoint(g,v);const F=g.distanceToSquared(v);F<S&&(S=F,T=L,m.copy(v))}}if(T<0||(f(T),!h.getBarycoord(m,p)))continue;x.setScalar(0);for(let _=0;_<3;_++)x.addScaledVector(v.fromBufferAttribute(s,r.getX(T+_)),p.getComponent(_));x.normalize();const E=Math.max(0,g.sub(m).dot(x)+.00125)*Zr(w,5e-4,.009);a.setXYZ(y,-x.x*E,-x.y*E,-x.z*E)}i.setAttribute("aKnitContact",a)}const Jn=Ae.smoothstep,oc=(i,e,t=0)=>Jn(i,t,e)*(1-Jn(i,e,1));function zM(i,e,t,n){const s=new C(1,0,0),r=new C(0,1,0);function o(l,u){const h=v=>{const m=l.bones.findIndex(p=>p.name===v+"_"+u);return new C().setFromMatrixPosition(l.boneInverses[m].clone().invert())},d=h("foot"),f=h("ball"),g=f.clone().sub(d);return{ankle:d,ball:f,axis:g,shin:h("calf").sub(d),pitch:Math.atan2(-g.y,Math.hypot(g.x,g.z)),yaw:Math.atan2(g.x,g.z)}}const a=i.geometry.attributes.position;return["l","r"].map((l,u)=>{const h=o(i.skeleton,l),d=o(e,l),f=d.pitch-h.pitch,g=d.yaw-h.yaw,v=h.axis.clone().applyAxisAngle(s,f),m=h.ball.y;function p(B){const H=Jn(B.z,h.ball.z-m,h.ball.z+m);return B.sub(h.ball).applyAxisAngle(s,f*(1-H)).add(v)}const x=t.unshod?.proportions;let b=0,y=1/0,w=-1/0;const S=new C(0,0,1/0),T=new C(0,0,-1/0),E=new C;for(let B=0;B<a.count;B++)(a.getX(B)<0?1:0)===u&&(p(E.fromBufferAttribute(a,B)),b=Math.max(b,-E.y),!(!x||E.y>=0)&&(E.z<S.z&&S.copy(E),E.z>T.z&&T.copy(E),E.z>v.z*.35&&(y=Math.min(y,E.x),w=Math.max(w,E.x))));const _=(d.ankle.y-n)/b,M=new C(t.scale[0],_,_),A=v.clone().normalize(),P=v.length()*_;let L=0;if(x){const B=d.shin.length()*x.lengthPerShin,H=(T.y-S.y)*_;L=Math.sqrt(B*B-H*H)-(T.z-S.z)*_,M.x=B*x.widthPerLength/(w-y)}const F=t.unshod?.taper;return{ankleY:d.ankle.y,place(B){const H=p(B.clone()).multiply(M);return L&&(H.z+=L*Jn(H.dot(A)/P,.29,1)),H.applyAxisAngle(r,g).add(d.ankle)},contour:F?B=>{const H=B.y-d.ankle.y,V=H/(t.cut-.001-d.ankle.y);if(V<=-.2||V>=1)return;const U=B.x-d.ankle.x-d.shin.x*H/d.shin.y,X=B.z-d.ankle.z-d.shin.z*H/d.shin.y,G=Jn(X,-.018,.018);B.x-=U*F.sides*oc(V,.46),B.z-=X*Ae.lerp(F.back*oc(V,.3,-.2),F.front*oc(V,.45),G)}:void 0}})}function VM(i,e,t,n,s){const r=new Ht().setIndex(i.index);r.setAttribute("position",e),r.setAttribute("normal",i.attributes.normal.clone());const{position:o,normal:a}=r.attributes,c=i.attributes.normal,l=new C,u=new C,h=s?void 0:n[0].ankleY,d=!!n[0].contour;if(d)for(let g=0;g<o.count;g++)l.fromBufferAttribute(o,g),n[+(l.x<0)].contour(l),o.setXYZ(g,l.x,l.y,l.z);const f=$p(r,t,()=>{},h);for(let g=0;g<o.count;g++){u.fromBufferAttribute(c,g),l.copy(f[g]),h!==void 0&&(l.dot(u)<.32?l.copy(u):l.lerp(u,.25+.45*Jn(o.getZ(g),.071,.096)));const v=d?Jn(o.getY(g),t-.022,t-.004):Jn(o.getY(g),t-.048,t-.009);l.lerp(u,v).normalize(),a.setXYZ(g,l.x,l.y,l.z)}return r}function Jp(i,e){const{position:t,normal:n}=i.attributes,s=new it(t.count,1),r=.009*e,o=g=>Math.floor(g/r),a=(g,v,m)=>(g*64+v)*64+m,c=[],l=new Map;for(let g=0;g<t.count;g++){if(t.getZ(g)<.066*e)continue;c.push(g);const v=a(o(t.getX(g)),o(t.getY(g)),o(t.getZ(g)));l.has(v)||l.set(v,[]),l.get(v).push(g)}const u=new C,h=u.clone(),d=u.clone(),f=u.clone();for(const g of c){u.fromBufferAttribute(t,g),h.fromBufferAttribute(n,g);let v=0;for(let m=o(u.x)-1;m<=o(u.x)+1;m++)for(let p=o(u.y)-1;p<=o(u.y)+1;p++)for(let x=o(u.z)-1;x<=o(u.z)+1;x++){const b=l.get(a(m,p,x));if(b)for(const y of b){const w=d.fromBufferAttribute(t,y).sub(u).length();if(w>=r||w<2e-4)continue;const S=h.dot(d)/w;if(S<.14)continue;const T=-f.fromBufferAttribute(n,y).dot(d)/w;v=Math.max(v,Jn(S,.14,.87)*Jn(T,.16,.8)*(1-Jn(w,6e-4,r)))}}s.setX(g,v*Jn(t.getZ(g),.069*e,.091*e))}return s}function GM(i,e,t,n,s){const r=[{g:i,free:n},{g:e,free:s}];Zp(r[0].free,r[1].free,t),i.setAttribute("aToeOcclusion",Jp(r[0].free,t/.175));const o=r.map(({g:l,free:u})=>{const{position:h,normal:d,aRestPos:f,aRestNormal:g,aKnitContact:v}=l.attributes,m=[h,d];v&&m.push(v);const p=m.map(w=>w.array.slice()),x=["position","normal","aKnitContact"].slice(0,m.length).map(w=>u.attributes[w].array),b=[f,g],y=[[],[]];for(let w=0;w<h.count;w++)h.getY(w)<t-.001&&y[+(h.getX(w)<0)].push(3*w);return(w,S)=>{for(let T=0;T<m.length;T++){const E=m[T],_=b[T],M=p[T],A=x[T];for(const P of y[w])for(let L=P;L<P+3;L++){const F=M[L]+S*(A[L]-M[L]);E.array[L]=F,_&&(_.array[L]=F)}E.needsUpdate=!0,_&&(_.needsUpdate=!0)}}}),a=[0,0];function c(l,u){if(u!==a[l]){a[l]=u;for(const h of o)h(l,u)}}return{apply:c,soles:r.map(({free:l})=>l.attributes.position)}}async function WM(i,e){const{scene:t}=await Ds(new wo,"./models/"+i+"/continuation.glb"),n=i==="ashley",s=i==="ashley"?"Ashley":i==="alf"?"Alf":"Faessy";if(!n&&i!=="faessy"&&i!=="alf")throw Error("角色没有离线补面");function r(o){const a=t.getObjectByName(o),c=e.skeleton.bones;if(!a?.isSkinnedMesh||a.skeleton.bones.length!==c.length||a.skeleton.bones.some((u,h)=>u.name!==c[h].name||!a.skeleton.boneInverses[h].equals(e.skeleton.boneInverses[h])))throw Error("补面骨架与原身体不一致");const l=a.geometry;if(!n&&l.hasAttribute("_b02")&&l.setAttribute("_rim",l.getAttribute("_b02")),!l.index||!l.attributes._rim||!n&&(!l.morphTargetsRelative||!l.morphAttributes.position?.[0]||!l.morphAttributes.normal?.[0]))throw Error("补面缺少边界或穿鞋形态");if(o.endsWith("_knit")&&(!l.attributes._knit||!l.attributes._fade))throw Error("缺少补面织物坐标");for(const u of[a.material].flat())u.dispose();return a.skeleton.dispose(),l}return{geo:r(s+"_skin"),shell:r(s+"_knit"),character:s,toes:n}}function uf(i,e,t,n){const s=i.attributes,r=e.geometry.attributes,o=[],a=new Set,c=new Set,l=[s.position.clone(),s.normal.clone()],u=[i.morphAttributes.position?.[0],i.morphAttributes.normal?.[0]];function h(y,w,S){for(let T=0;T<s[y].itemSize;T++)s[y].setComponent(w,T,r[y].getComponent(S,T))}i.morphAttributes={};const d=new Qt,f=new C;for(let y=0;y<s.position.count;y++){f.fromBufferAttribute(s.position,y),f.x>0&&d.expandByPoint(f);const w=s._rim.getX(y);if(!(w<0)){if(!Number.isInteger(w)||w>=r.position.count||f.distanceToSquared(new C().fromBufferAttribute(r.position,w))>(t?1e-12:1e-6))throw Error("补面边界与原面位置不一致");o.push([y,w]),(f.x>0?a:c).add(w);for(const S of["position","normal","skinIndex","skinWeight"])h(S,y,w)}}const g=t?48:n==="Alf"?47:35;if(a.size!==g||c.size!==g)throw Error("补面原边不完整");if(t)for(let y=0;y<r.position.count;y++)f.fromBufferAttribute(r.position,y),f.x>0&&f.y<.083&&d.expandByPoint(f);const v=d.getSize(f).multiplyScalar(1e3),m={vertices:s.position.count,triangles:i.index.count/3,lengthMm:v.z,widthMm:v.x,border:[a.size,c.size]};function p(y,w){if(!t)for(let S=0;S<2;S++){const T=S?s.normal:s.position,E=S?s.aRestNormal:s.aRestPos;for(let _=0;_<T.count;_++)if(!(s._rim.getX(_)>=0||+(l[0].getX(_)<0)!==y))for(let M=0;M<3;M++){const A=l[S].getComponent(_,M)+(1-w)*u[S].getComponent(_,M);T.setComponent(_,M,A),E.setComponent(_,M,A)}T.needsUpdate=E.needsUpdate=!0}}const x=new C;function b(y,w){let S=0,T=!1;for(const[E,_]of o)if(w)e.getVertexPosition(_,f).applyMatrix4(e.matrixWorld),y.getVertexPosition(E,x).applyMatrix4(y.matrixWorld),S=Math.max(S,f.distanceTo(x));else for(const M of["position","normal"])f.fromBufferAttribute(r[M],_),f.equals(x.fromBufferAttribute(s[M],E))||(h(M,E,_),T=!0);return T&&(s.position.needsUpdate=s.normal.needsUpdate=!0),S*1e3}return{apply:p,align:b,stats:m,sole:l[0]}}function XM(i,e,t){const{geo:n,shell:s,toes:r,character:o}=i;r&&t.matchExposedShoeRim(s,[!0,!0]);const a=uf(n,t.backing,r,o),c=uf(s,e,r,o);n.setAttribute("aRestPos",n.attributes.position.clone()),n.setAttribute("aRestNormal",n.attributes.normal.clone()),n.setAttribute("aBoundaryPin",new it(n.attributes.position.count,1)),s.setAttribute("aKnit",s.attributes._knit);const{pbr:l,toon:u}=t.liningMaterials,h=new Di(n,l);h.name=o+"Lining",h.renderOrder=t.backing.renderOrder;const d=t.createSock(s),f=[1,1],g={soles:[a.sole,c.sole],apply(m,p){p!==f[m]&&(f[m]=p,a.apply(m,p),c.apply(m,p))}};function v(m,p=!1){const x=a.align(h,p);return m?Math.max(x,c.align(d,p)):x}return{geo:n,shell:s,skin:h,sock:d,pbr:l,toon:u,align:v,release:g,stats:[a.stats,c.stats]}}const Ze=C,qe=Ae.smoothstep,Qp=85e-5;function lu(i){if(!("cut"in i.foot))throw Error("原装边界不能套用共用脚模");return i.foot}const df={munin:{tip:.123,heel:.74,end:.93,rear:.045,opening:.009,height:.203,lift:.082,rise:.093},alf:{tip:.095,heel:.51,end:.68,rear:.05,opening:.014,height:.119,lift:.052,rise:.065},faessy:{tip:.123,heel:.51,end:.68,rear:.066,opening:.018,height:.147,lift:.067,rise:.078},ashley:{tip:.132,heel:.48,end:.69,rear:.061,opening:.012,height:.096,lift:.06,rise:.071},rosy:{tip:.127,heel:.74,end:.94,rear:.049,opening:.011,height:.224,lift:.093,rise:.118}};async function jM(){const[i,e]=await Promise.all([Ds(new wo,"./props/barefoot-base.glb"),Ns("./props/barefoot-meta.json").then(s=>{if(!s.ok)throw Error("脚模参数加载失败");return s.json()})]),t=i.scene.getObjectByName("BareSkin"),n=i.scene.getObjectByName("KnitShell");if(!t||!n)throw Error("脚模缺少皮肤或连趾外壳");return{mesh:t,sock:n,meta:e}}let gh;function qM(i,e,t){if(e.foot.strategy==="assembled")return;const n=i.geometry,s=n.index,{position:r,skinIndex:o,skinWeight:a}=n.attributes,c=e.foot.shellTop,l=e.foot.trimSlot&&i.material.name.endsWith("_"+e.foot.trimSlot),u=Int32Array.from({length:r.count},(y,w)=>w);function h(y){for(;u[y]!==y;)u[y]=u[u[y]],y=u[y];return y}for(let y=0;y<s.count;y+=3){const w=h(s.getX(y));u[h(s.getX(y+1))]=w,u[h(s.getX(y+2))]=w}const d=new Map,f=i.skeleton.bones.map(y=>y.name);for(let y=0;y<r.count;y++){const w=h(y);let S=d.get(w);if(S||(S={foot:0,cuff:0,count:0,top:-1/0,side:Math.sign(r.getX(y))},d.set(w,S)),S.count++,S.top=Math.max(S.top,r.getY(y)),!(S.top>c))for(let T=0;T<4;T++){const E=f[o.getComponent(y,T)],_=a.getComponent(y,T);/^((foot|ball)_[lr]|toe_[lr]_end|dyn_.*foot.*)$/.test(E)?S.foot+=_:/^calf_twist_01_[lr]$/.test(E)&&(S.cuff+=_)}}for(const y of d.values())y.top<=c&&y.foot>y.count*.5&&t.add(y.side);const g=new Set;for(const[y,w]of d)w.top<=c&&(t.has(w.side)&&w.foot+w.cuff>w.count*.5||!l&&(e.foot.strategy==="open"||e.foot.includeCalfTrim))&&g.add(y);const v=new Int8Array(s.count/3).fill(-1),m=[[],[]],p=[[],[]],x=[];for(let y=0;y<s.count;y+=3){const w=h(s.getX(y)),S=d.get(w);if(e.id==="faessy"&&S.count===84&&S.top>.843&&S.top<.85){v[y/3]=3;continue}if(!g.has(w))continue;if(e.id==="rosy"&&[0,1,2].every(E=>{const _=s.getX(y+E),M=n.attributes.uv.getX(_),A=n.attributes.uv.getY(_);return r.getZ(_)>.08&&r.getY(_)<.05&&(M>=.732&&M<=.764&&A>=.965&&A<=.996||M>=.769&&M<=.801&&A>=.772&&A<=.804)})){x.push(y/3);continue}const T=d.get(w).side>0?0:1;if(e.id==="faessy"&&S.top>.14){v[y/3]=4;continue}if(l&&S.top>.18){p[T].push(y/3),v[y/3]=T;continue}v[y/3]=T,m[T].push(s.getX(y),s.getX(y+1),s.getX(y+2))}if(!g.size)return;if(e.id==="ashley"&&m.some(y=>y.length!==2918*3))throw Error("厄什栗鞋底、搭带与扣件的原始三角面不完整");if(x.length&&x.length!==276)throw Error("Rosy nail topology mismatch");const b=vh(n,v);return{mesh:i,triangles:m,trim:l,hide(y,w=!1,S=-1,T=!0,E=!0){for(const _ of x)v[_]=w?2:-1;p.forEach((_,M)=>{for(const A of _)v[A]=M===S?-1:M}),b([...y,!0,!T,!E])}}}function vh(i,e){const t=i.index,n=t.array.slice(),s=i.attributes.position;return r=>{let o=0;for(let a=0;a<n.length;a+=3){const c=e?e[a/3]:s.getX(n[a])>0?0:1;r[c]||(t.array[o]=n[a],t.array[o+1]=n[a+1],t.array[o+2]=n[a+2],o+=3)}t.needsUpdate=!0,i.setDrawRange(0,o)}}class KM extends Di{constructor(e,t,n){const s=new Ht;for(const[r,o]of Object.entries(e.geometry.attributes))s.setAttribute(r,o);s.setIndex(t),super(s,e.material),this.original=e,this.side=n,this.bind(e.skeleton,e.bindMatrix),this.frustumCulled=!1,this.castShadow=e.castShadow,this.matrixAutoUpdate=!1,this.boundingSphere=new _i}original;side;motion=new je;rigid;hold(e){if(!e&&!this.rigid)return;const t=this.original.geometry.attributes;if(e&&!this.rigid){const n=this.skeleton.bones.findIndex(o=>o.name===(this.side?"foot_r":"foot_l")),s=new Os(t.position.count*4,4),r=new it(t.position.count*4,4);for(const o of this.geometry.index.array)s.setX(o,n),r.setX(o,1);this.rigid={index:s,weight:r}}this.geometry.setAttribute("skinIndex",e?this.rigid.index:t.skinIndex),this.geometry.setAttribute("skinWeight",e?this.rigid.weight:t.skinWeight)}collar;wrap;prepareCollar(e){if(this.collar)return;const t=this.original.geometry.attributes.position,n=Array.from(new Set(this.geometry.index.array)).filter(r=>t.getY(r)>(e?.08:.036));if(e&&(this.wrap=new BM(this.side)),!n.length)return;const s=new it(t.count*3,3).setUsage(Ls);for(const r of this.geometry.index.array)s.setXYZ(r,t.getX(r),t.getY(r),t.getZ(r));this.collar={position:s,edge:n,progress:1},this.geometry.setAttribute("position",s)}openCollar(e,t,n,s){const r=this.collar;if(!r||(e>=.305&&(e=1),e===r.progress&&(!this.wrap||e===1)))return;r.progress=e;const o=this.original.geometry.attributes.position,a=r.position;if(this.wrap){e<1&&t&&n&&s&&this.wrap.update(t,n,s),this.wrap.fit(o,a,r.edge,e),a.needsUpdate=!0;return}const c=qe(e,.039,.123)*(1-qe(e,.186,.239)),l=qe(e,.168,.219)*(1-qe(e,.255,.305)),u=qe(e,.048,.12)*(1-qe(e,.206,.256)),h=1-qe(e,.065,.121),d=this.side?-.08:.08;for(const f of r.edge){const g=o.getX(f),v=o.getY(f),m=o.getZ(f),p=qe(v,.084,.149),x=qe(m,-.02,.031),b=.023*x-.017*(1-x),y=qe(v,.036,.055)*(1-qe(v,.094,.15))*qe(m,-.034,-.006),w=qe(v,.08,.114)*(1-qe(v,.128,.154))*(1-qe(m,-.04,-.022)),S=.13*y*u+p*(.16*c+.385*l+.13*h);a.setXYZ(f,g+(g-d)*S,v,m+p*(c*b+l*.36*m+h*.005*x)-.013*h*w)}a.needsUpdate=!0}fade;source;setFade(e){const t=this.original.material;if(e>=1){this.material=t;return}(!this.fade||this.source!==t)&&(this.source=t,this.fade?.dispose(),this.fade=t.clone(),this.fade.onBeforeCompile=t.onBeforeCompile.bind(t),this.fade.customProgramCacheKey=()=>t.customProgramCacheKey()+"|leaving",this.fade.transparent=!0,this.fade.depthWrite=!0),this.fade.opacity=t.opacity*e,this.material=this.fade}disposeShell(){this.rigid&&this.hold(!0),this.fade?.dispose(),this.geometry.dispose()}updateMatrixWorld(e){this.matrix.copy(this.original.matrix),this.matrixWorldNeedsUpdate=!0,super.updateMatrixWorld(e),this.matrixWorld.premultiply(this.motion)}prepareRay(e){this.hold(!1),this.matrixWorld.copy(this.original.matrixWorld),this.bindMatrixInverse.copy(this.original.bindMatrixInverse),this.material=this.original.material,this.boundingSphere.set(e.clone().applyMatrix4(this.matrixWorld.clone().invert()),.27)}}function lr(i,e,t){const n=new Map;for(const[s,r]of i)t<1&&n.set(s,r*(1-t));for(const[s,r]of e)t>0&&n.set(s,(n.get(s)??0)+r*t);return n}function YM(i,e){const{aRestPos:t,skinIndex:n,skinWeight:s,aRestNormal:r,uv:o}=i.attributes,a=i.index;function c(h){const d=new Map;for(let f=0;f<4;f++){const g=s.getComponent(h,f),v=n.getComponent(h,f);g&&d.set(v,(d.get(v)??0)+g)}return{point:new Ze().fromBufferAttribute(t,h),n:new Ze().fromBufferAttribute(r,h),uv:new Me(o.getX(h),o.getY(h)),weights:d,source:new Map([[h,1]])}}function l(h,d,f){return{point:h.point.clone().lerp(d.point,f),n:h.n.clone().lerp(d.n,f),uv:h.uv.clone().lerp(d.uv,f),source:lr(h.source,d.source,f),weights:lr(h.weights,d.weights,f)}}const u=[];for(let h=0;h<a.count;h+=3){const d=[];for(let f=0;f<3;f++){const g=a.getX(h+f),v=a.getX(h+(f+1)%3),m=t.getY(g),p=t.getY(v);m<e!=p<e&&d.push(l(c(g),c(v),(e-m)/(p-m)))}d.length===2&&d[0].point.distanceToSquared(d[1].point)>1e-20&&u.push([d[0],d[1]])}return[1,-1].map(h=>{const d=u.filter(([m,p])=>m.point.x*h>0&&p.point.x*h>0);if(!d.length)throw Error("未找到 B02 脚踝轮廓");const f=new Qt().setFromPoints(d.flat().map(m=>m.point)).getCenter(new Ze),g=d.flat();return{project:m=>{const p=Math.atan2(m.z-f.z,m.x-f.x),x=Math.cos(p),b=Math.sin(p);let y=1/0,w;for(const[S,T]of d){const E=S.point.x-f.x,_=S.point.z-f.z,M=T.point.x-S.point.x,A=T.point.z-S.point.z,P=x*A-b*M;if(Math.abs(P)<1e-12)continue;const L=(E*b-_*x)/P,F=(E*A-_*M)/P;L<-1e-6||L>1.000001||F<=0||F>=y||(y=F,w=l(S,T,Ae.clamp(L,0,1)))}if(!w)throw Error("B02 脚踝轮廓未闭合");return{...w,dx:x,dz:b}},center:f,corners:g}})}function ff(i,e,t,n,s,r,o,a,c,l,u){const h=YM(e,t),d=i.index,{position:f,normal:g,uv:v}=i.attributes;function m(V,U,X,G,Y,te){const re=h[G].project(V);return{v:V,n:U,tex:X,side:G,hit:re,h:V.y-t,sourceWeights:Y,free:te}}const p=Array.from({length:f.count},(V,U)=>{const X=new Ze().fromBufferAttribute(f,U),G=X.x>0?0:1,Y=new Map;for(let ne=0;ne<4;ne++){const I=i.attributes.skinWeight.getComponent(U,ne);if(I>0){const O=s[i.attributes.skinIndex.getComponent(U,ne)];Y.set(O,(Y.get(O)??0)+I)}}const te=new Me(v.getX(U),v.getY(U));r&&(te.y=o.offset[1]+te.y*o.scale[1]);const re=new Ze().fromBufferAttribute(g,U);r&&X.addScaledVector(re,Qp*(1-qe(X.y,.08,.145)));const he=u?.[G].place(X);return m(n(X),re,te,G,Y,he)});if(l&&!r){const V=new Map,U=p.map(({v:X,n:G})=>{const Y=X.toArray().map(re=>Math.round(re*1e6)).join(",");let te=V.get(Y);return te||V.set(Y,te=new Ze),te.add(G),Y});p.forEach(({n:X},G)=>X.copy(V.get(U[G])).normalize())}let x=Array.from(d.array);for(const V of[0,-.009,-.018,-.025,-.035,-.045,-.055]){let U=function(Y,te){const re=Math.min(Y,te)+":"+Math.max(Y,te),he=X.get(re);if(he!==void 0)return he;const ne=p[Y],I=p[te],O=(V-ne.h)/(I.h-ne.h),ie=m(ne.v.clone().lerp(I.v,O),ne.n.clone().lerp(I.n,O),ne.tex.clone().lerp(I.tex,O),ne.side,lr(ne.sourceWeights,I.sourceWeights,O),ne.free?.clone().lerp(I.free,O));ie.h=V,ie.v.y=t+V;const me=p.push(ie)-1;return X.set(re,me),me};const X=new Map,G=[];for(let Y=0;Y<x.length;Y+=3){const te=[],re=[];for(let he=0;he<3;he++){const ne=x[Y+he],I=x[Y+(he+1)%3],O=p[ne].h-V,ie=p[I].h-V;if(O<=0&&te.push(ne),O>=0&&re.push(ne),O*ie<0){const me=U(ne,I);te.push(me),re.push(me)}}for(const he of V===0?[te]:[te,re])for(let ne=2;ne<he.length;ne++)G.push(he[0],he[ne-1],he[ne])}x=G}const b=[];for(let V=0;V<x.length;V+=3){const U=x.slice(V,V+3),X=U.findIndex((ke,Se)=>p[ke].h===0&&p[U[(Se+1)%3]].h===0);if(X<0){b.push(...U);continue}const G=U[X],Y=U[(X+1)%3],te=U[(X+2)%3],re=p[G],he=p[Y],{center:ne,corners:I}=h[re.side],O=re.v.x-ne.x,ie=re.v.z-ne.z,me=he.v.x-re.v.x,Z=he.v.z-re.v.z,$=[];for(const{point:ke}of I){const Se=ke.x-ne.x,Re=ke.z-ne.z,we=(ie*Se-O*Re)/(me*Re-Z*Se);we>1e-7&&we<1-1e-7&&(O+we*me)*Se+(ie+we*Z)*Re>0&&$.push(we)}let Te=G,k=0;for(const ke of[...$.sort((Se,Re)=>Se-Re),1]){if(ke-k<1e-8)continue;const Se=ke===1?Y:p.push(m(re.v.clone().lerp(he.v,ke),re.n.clone().lerp(he.n,ke),re.tex.clone().lerp(he.tex,ke),re.side,lr(re.sourceWeights,he.sourceWeights,ke)))-1;p[Se].h=0,b.push(Te,Se,te),Te=Se,k=ke}}for(let V=0;V<(r?1:l?2:0);V++){const U=new Map,X=new Ze,G=b.length;for(let Y=0;Y<G;Y+=3){const te=[[b[Y],b[Y+1],b[Y+2]]];for(let re=0;re<3;re++){const he=b[Y+re],ne=b[Y+(re+1)%3],I=p[he],O=p[ne];if(r){if(Math.max(I.h,O.h)>-.055||Math.max(I.v.z,O.v.z)<.085*o.scale[2]&&Math.min(I.v.z,O.v.z)>-.006)continue}else if(Math.max(I.h,O.h)>-.015)continue;const ie=X.subVectors(O.v,I.v).lengthSq();if(r){if(ie<.002**2||ie<.0046**2&&I.n.dot(O.n)>.95)continue}else{const k=Math.max(I.v.z,O.v.z)>.081*o.scale[2];if(V&&!k&&ie<.009**2||ie<.0011**2||ie<(k?.0026:.0065)**2&&I.n.dot(O.n)>.962)continue}const me=Math.min(he,ne)*65536+Math.max(he,ne);let Z=U.get(me);if(Z===void 0){const k=(Se,Re)=>(X.subVectors(Re,Se),Se.clone().lerp(Re,.5).addScaledVector(I.n,-X.dot(I.n)/8).addScaledVector(O.n,X.dot(O.n)/8)),ke=k(I.v,O.v);a(ke),Z=p.push(m(ke,I.n.clone().lerp(O.n,.5).normalize(),I.tex.clone().lerp(O.tex,.5),I.side,lr(I.sourceWeights,O.sourceWeights,.5),I.free&&O.free?k(I.free,O.free):void 0))-1,U.set(me,Z)}const $=te.find(k=>k.includes(he)&&k.includes(ne)),Te=$.find(k=>k!==he&&k!==ne);$[0]=he,$[1]=Z,$[2]=Te,te.push([Z,ne,Te])}if(te.length!==1){b[Y]=te[0][0],b[Y+1]=te[0][1],b[Y+2]=te[0][2];for(let re=1;re<te.length;re++)b.push(...te[re])}}}const y=new Map;function w(V){V.forEach((U,X)=>{y.has(U)||y.set(U,y.size),V[X]=y.get(U)})}w(b);const S=Array.from(y.keys(),V=>p[V]),T=S.length,E=new it(T*3,3),_=new it(T*2,2),M=new Os(T*4,4),A=new it(T*4,4),P=new it(T*4,4),L=u?new it(T*3,3):void 0;S.forEach(({v:V,side:U,hit:X,h:G,tex:Y,free:te},re)=>{const he=qe(G,-.055,0),ne=r?0:5e-4,I=-G*Ae.clamp(X.n.y,-.38,.38)*qe(G,-.04,0),O=X.point.x+X.n.x*(I-ne),ie=X.point.z+X.n.z*(I-ne);if(V.x+=(O-V.x)*he,V.z+=(ie-V.z)*he,E.setXYZ(re,V.x,V.y,V.z),L&&u){const Z=(o.unshod?Ae.smootherstep:qe)(G,u[U].ankleY-t,-.001),$=te??V;L.setXYZ(re,Ae.lerp($.x,O,Z),Ae.lerp($.y,V.y,Z),Ae.lerp($.z,ie,Z))}r?(_.setXY(re,X.uv.x,X.uv.y),P.setXYZW(re,Y.x,Y.y,o.atlas[2*U],o.atlas[2*U+1])):_.setXY(re,Y.x,Y.y)}),i.setAttribute("position",E).setAttribute("normal",new it(T*3,3)).setAttribute("uv",_).setAttribute("skinIndex",M).setAttribute("skinWeight",A);function F(V){const U=r?$p(V,t,a):null;r||V.computeVertexNormals();const{normal:X,position:G}=V.attributes,Y=new Map,te=S.slice(0,G.count).map(({h:re},he)=>{if(r||re<=-.055)return"";const ne=[G.getX(he),G.getY(he),G.getZ(he)].map(I=>Math.round(I*1e6)).join(",");return Y.has(ne)||Y.set(ne,new Ze),Y.get(ne).add(new Ze().fromBufferAttribute(X,he)),ne});S.forEach(({h:re,n:he,hit:ne},I)=>{if(I>=G.count)return;const O=U?U[I].clone().lerp(ne.n,qe(re,-.035,0)).normalize():he.clone().lerp(Y.get(te[I])?.normalize()??he,qe(re,-.055,-.025)).lerp(ne.n,qe(re,-.028,0)).normalize();X.setXYZ(I,O.x,O.y,O.z)}),V.computeBoundingSphere(),V.computeBoundingBox()}i.setIndex(b),r&&i.setAttribute("aKnit",P),F(i);const B=L&&u?VM(i,L,t,u,r):void 0;S.forEach(({v:V,h:U,side:X,hit:G,sourceWeights:Y},te)=>{const[re,he]=c[X];let ne=qe(U,-.05,-.006);if(u&&B){const $=Y.get(re);$&&(Y.set(he,(Y.get(he)??0)+$),Y.delete(re)),ne=qe(B.attributes.position.getY(te),u[X].ankleY-.008,t-.003)}const I=lr(Y,G.weights,ne),O=.55*t,ie=qe(V.z,-.014,.018)*(1-qe(-U,.72*O,O));if(!u&&ie&&U<0){const $=(I.get(re)??0)+(I.get(he)??0),Te=G.weights.get(he)??0,k=Ae.lerp(Te,1,qe(-U,0,O)),ke=Ae.lerp(I.get(he)??0,k*$,ie);I.set(he,ke),I.set(re,$-ke)}const me=[...I].sort(($,Te)=>Te[1]-$[1]).slice(0,4),Z=me.reduce(($,[,Te])=>$+Te,0);me.forEach(([$,Te],k)=>{M.setComponent(te,k,$),A.setComponent(te,k,Te/Z)})});const H=S.flatMap(({h:V,hit:U},X)=>V===0?[{i:X,source:U.source}]:[]);for(const V of[0,1])if(!H.some(({i:U})=>S[U].side===V))throw Error("脚模未到达 B02 裁切面");return{seam:H,surface:B}}function yh(i,e,t=!1){const{supports:n,vampStart:s}=e;if(!n.length)return-1/0;const r=(i.z*1e3-s)*.5;if(r<0)return-1/0;const o=Math.min(Math.floor(r),n.length-2),a=Math.min(1,r-o),c=qe(r,0,4);let l=-1/0;for(let u=0;u<n[o].length;u++){const h=2*Math.PI*u/n[o].length,d=Math.cos(h),f=Math.sin(h),g=Ae.lerp(n[o][u],n[o+1][u],a),v=(Math.abs(i.x)*d+i.y*f)*1e3-g+e.clearanceMm;if(r>=4&&(l=Math.max(l,v)),t&&v>-1.5){const m=(v>1.5?v:(v+1.5)**2/6)*c*.001;i.x-=d*m,i.y-=f*m}}return l}function em(i,e){let t=-1/0;for(const[n,s,r]of e.planes)t=Math.max(t,1e3*(Math.abs(i.x)*n+i.z*s)+r+e.clearanceMm);return Math.max(t,yh(i,e))}function $M(i,e,t,n,s){const r=lu(n),o=e.skeleton.bones.map(M=>M.name),a=i.mesh.skeleton.bones.map(M=>{const A=o.indexOf(M.name);return A<0&&/^toe_[lr]_end$/.test(M.name)?o.indexOf("ball_"+M.name[4]):A});if(a.some(M=>M<0))throw Error("角色缺少脚部骨骼");const c=M=>{const A=Math.sign(M.x),[P,L,F]=r.scale,[B,H,V]=r.offset;let U=Math.abs(M.x)*P+B;const X=qe(M.z,.076,.132);r.strategy==="closed"&&(U+=.005*X),M.set(U,L*M.y+H+r.toeRise*X,M.z*F+V);for(const[G,Y,te]of s.planes){const re=M.x*G+M.z*Y+(te+s.clearanceMm)*.001;if(re<=-.002)continue;const he=re>=.002?re:(re+.002)**2/.008;M.x-=G*he,M.z-=Y*he}return yh(M,s,!0),M.x*=A,M},l=M=>{if(em(M,s)<=0)return;const A=Math.sign(M.x);M.x*=A;for(const[P,L,F]of s.planes){const B=Math.max(0,M.x*P+M.z*L+(F+s.clearanceMm)*.001);M.x-=P*B,M.z-=L*B}yh(M,s,!0),M.x*=A},u=["l","r"].map(M=>[o.indexOf("calf_"+M),o.indexOf("foot_"+M)]),h=i.mesh.geometry.clone(),d=i.sock.geometry.clone(),f=n.id!=="ashley",g=r.strategy==="closed"?zM(i.mesh,e.skeleton,r,s.clearanceMm*.001+Qp):void 0,{seam:v,surface:m}=ff(h,t.geometry,r.cut,c,a,!1,r,l,u,f,g),{seam:p,surface:x}=ff(d,t.geometry,r.cut,c,a,!0,r,l,u,f,g);Zp(h,d,r.cut),h.setAttribute("aRestPos",h.attributes.position.clone()),h.setAttribute("aRestNormal",h.attributes.normal.clone());const b=e.skeleton,y=new je,w=new Ze,S=new Ze,T=new Map;function E(M,A,P,L=!1){const{skinIndex:F,skinWeight:B,position:H}=M.attributes;let V=0;for(const{i:U,source:X}of A){w.setScalar(0);for(const[G,Y]of X)w.addScaledVector(P.getVertexPosition(G,S),Y);y.elements.fill(0);for(let G=0;G<4;G++){const Y=B.getComponent(U,G);if(!Y)continue;const te=F.getComponent(U,G);let re=T.get(te);re||(re=new je().multiplyMatrices(b.bones[te].matrixWorld,b.boneInverses[te]).premultiply(e.bindMatrixInverse).multiply(e.bindMatrix),T.set(te,re));for(let he=0;he<16;he++)y.elements[he]+=Y*re.elements[he]}L?V=Math.max(V,w.distanceTo(S.fromBufferAttribute(H,U).applyMatrix4(y))):(w.applyMatrix4(y.invert()),H.setXYZ(U,w.x,w.y,w.z))}return L||(H.needsUpdate=!0),V*1e3}function _(M,A=!1){T.clear();let P=0;for(const[L,F]of t.ankleLayers.entries())A||F.sync(),P=Math.max(P,E(F.g,F.edge,L===0?e:t.backing,A));return P=Math.max(P,E(h,v,t.backing,A)),M?Math.max(P,E(d,p,e,A)):P}return{geo:h,shell:d,align:_,sizing:s,bare:m,sockSurface:x}}function ZM(i,e,t){const n=lu(t),s=i.clone();s.roughness=.56,s.normalScale.setScalar(.26);const r=su(s,"skin");r.toneMapped=!1;const o={value:0};for(const a of[s,r]){a.polygonOffset=!0,a.polygonOffsetFactor=2,a.polygonOffsetUnits=2,dh(a,e.uniforms);const c=a.onBeforeCompile,l=a.customProgramCacheKey;a.customProgramCacheKey=()=>l.call(a)+"|foot-skin",a.onBeforeCompile=(u,h)=>{c.call(a,u,h),u.vertexShader=`attribute vec3 aKnitContact; uniform float uSockOn;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed+=uSockOn*aKnitContact;`),Object.assign(u.uniforms,{uSockOn:o,uFootCut:{value:n.cut},uSkinGain:{value:new Ze(...n.skinGain)},uSkinTexture:{value:e.skinTexture}}),Hp(u),u.fragmentShader=`uniform float uFootCut; uniform vec3 uSkinGain; uniform sampler2D uSkinTexture;
`+u.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          float detail=(1.-smoothstep(.042,uFootCut-.022,vRestPos.y));
          float nail=step(vMapUv.y,.09)*step(.48,vMapUv.x)*step(vMapUv.x,.57);
          vec3 base=texture2D(uSkinTexture,vRestPos.xz*2.+.5).rgb;
          vec3 variation=clamp(diffuseColor.rgb/vec3(.665,.467,.405),vec3(.32),vec3(1.18));
          diffuseColor.rgb=mix(base,base*uSkinGain*variation,detail*.82);
          diffuseColor.rgb=mix(diffuseColor.rgb,base*vec3(1.05,.84,.87),nail);`).replace("#include <normal_fragment_maps>",`vec3 beforeMap=normal;
          #include <normal_fragment_maps>
          normal=normalize(mix(beforeMap,normal,detail));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.34,nail);`).replace("toonSp * uSpecStrength","toonSp * (uSpecStrength+.105*nail)")}}return e.registerSkin(s,r),{pbr:s,toon:r,covered:o}}function JM(i,e,t,n){const{position:s,skinIndex:r,skinWeight:o}=i.attributes,a=i.index,c=new Qt,l=new Ze;let u=-1/0,h=0,d=0;for(let b=0;b<s.count;b++){l.fromBufferAttribute(s,b),u=Math.max(u,em(l,t)),l.x>0&&c.expandByPoint(l);for(let y=0;y<4;y++)e.skeleton.bones[r.getComponent(b,y)].name.startsWith("ball_")&&(h=Math.max(h,o.getComponent(b,y)))}const f=c.getSize(new Ze).multiplyScalar(1e3),g=c.max.z-.019*n/.175,v=new Map,m=[new Ze,new Ze,new Ze];for(let b=0;b<a.count;b+=3){if(s.getX(a.getX(b))<0)continue;m.forEach((w,S)=>{w.fromBufferAttribute(s,a.getX(b+S)),w.y-=n}),d+=m[0].dot(l.crossVectors(m[1],m[2]))/6;const y=[];m.forEach((w,S)=>{const T=m[(S+1)%3];w.z<g!=T.z<g&&(l.copy(w).lerp(T,(g-w.z)/(T.z-w.z)),y.push(Math.round(l.x*1e6)+","+Math.round(l.y*1e6)))}),y.length===2&&y.forEach((w,S)=>{v.has(w)||v.set(w,[]),v.get(w).push(y[1-S])})}const p=new Set;let x=0;for(const b of v.keys())if(!p.has(b)){x++;const y=[b];for(;y.length;){const w=y.pop();p.has(w)||(p.add(w),y.push(...v.get(w)))}}return{vertices:s.count,triangles:a.count/3,lengthMm:f.z,widthMm:f.x,volumeMl:Math.abs(d)*1e6,excessMm:u,ball:h,loops:x}}function pf(){return gh??=jM().catch(i=>{throw gh=void 0,i})}class QM{constructor(e,t,n,s,r,o){if(this.target=e,this.def=n,this.useOriginal=s,this.nativeFoot=r,this.inlays=o,n.foot.strategy==="assembled"||n.foot.strategy==="continuation"){if(this.original=t.map(c=>{const{skinIndex:l,skinWeight:u}=c.geometry.attributes,h=c.skeleton.bones.map(f=>/^(foot(?:_fwd|_bck)?|ball)_[lr]$/.test(f.name)),d=[];for(let f=0;f<l.count;f++)for(let g=0;g<4;g++)if(u.getComponent(f,g)>0&&h[l.getComponent(f,g)]){d.push(f);break}return{mesh:c,indices:d}}),!this.original.some(c=>c.indices.length))throw Error("原装鞋件或骨骼缺失");if(n.foot.strategy==="assembled")return}if(n.foot.nativeFoot&&(!r||!s))throw Error("角色缺少原生足部网格");r&&(this.sandal={map:{value:null},off:{value:new Me}}),this.style=n.defaultStockingsVisible?"socked":"barefoot";const a=new Set;for(const c of t){const l=qM(c,n,a);l&&this.shells.push(l)}}target;def;useOriginal;nativeFoot;inlays;get assembled(){return this.def.foot.strategy==="assembled"}get continuation(){return this.def.foot.strategy==="continuation"}get shell(){const e=this.def.foot;if(e.strategy==="assembled")throw Error("原装着装没有独立鞋壳");return e}get fit(){return lu(this.def)}get hasRelease(){return this.continuation||!this.assembled&&!!this.fit.unshod}get gestureScale(){return this.def.id==="ashley"?1:(this.continuation?.19:this.fit.cut)/.175}original=[];sandal;get mode(){return this.hidden?this.style:"shoes"}get stockingsVisible(){return this.style==="socked"}get sockVisible(){return this.layers?.sock.visible??!1}get exposedFoot(){return!this.stockingsVisible&&this.layers?.skin.visible?this.layers.skin:void 0}progress=0;hand;elapsed=0;exit=0;retreat=0;retreatFrame;reverseFrom=0;reverseTime=0;reach=0;get gaze(){return this.moving<0?0:this.reach*(1-qe(this.exit,0,.43))*(this.returning?1-qe(this.reverseTime,0,.09+.28*this.reverseFrom):1)}get catchPhase(){return qe(this.progress,.095,.17)*(1-qe(this.progress,.32,.5))}bias=0;settlingSide=-1;settlingLift=0;get needsPose(){return this.moving>=0||this.settlingSide>=0||!!this.retreatFrame}get lift(){if(this.moving<0)return this.settlingLift;const e=this.gestureScale,t=df[this.def.id],n=this.progress,s=.024*e*qe(this.reach,.2,.98),r=t.lift*qe(n,0,.17),o=t.rise*qe(n,.15,.32);return s+r+o+.023*qe(n,.42,.91)+.0014*Math.sin(this.elapsed*9)*this.catchPhase}get liftedSide(){return this.moving<0?this.settlingSide:this.moving}ticket=0;drop=0;steps=[0,0];extractionAxis=new Ze(0,1,0);crouchPull=!1;worldToShoe=new je;shoeHull=[[],[]];prepareShoeHull(){if(this.def.id==="ashley"){this.shoeHull=this.shells[0].triangles.map(n=>[...new Set(n)]);return}const e=this.shells[0].mesh.geometry.attributes.position,t=[new Map,new Map];for(let n=0;n<e.count;n++){const s=e.getX(n),r=e.getY(n),o=e.getZ(n);if(r>=.08)continue;const a=Math.floor(s*180)*128+Math.floor(o*180),c=t[s>0?0:1],l=c.get(a);(l===void 0||e.getY(l)>r)&&c.set(a,n)}this.shoeHull=t.map(n=>Array.from(n.values()))}stepHeight(e){const t=this.shells[0].mesh,n=new Ze;t.skeleton.getBoneByName(e?"foot_r":"foot_l").updateWorldMatrix(!0,!0);let r=1/0;for(const o of this.shoeHull[e])r=Math.min(r,t.getVertexPosition(o,n).applyMatrix4(t.matrixWorld).y);return Number.isFinite(r)?r*qe(r,.007,.015):0}freeAmount(e){return this.moving!==e?Number(this.removed[e]):qe(this.progress,.61,1)*(.55+.45*qe(this.exit,0,.36))}releaseAmount(e){return e===this.moving?qe(this.progress,.36,.58):Number(this.removed[e])}solePoints=new WeakMap;get footSurface(){return this.stockingsVisible?this.layers.sock:this.nativeFoot??this.layers.skin}nativeLining;get instep(){if(this.nativeLining)return this.stockingsVisible?this.target:this.nativeLining}get supportMeshes(){return this.instep?[this.footSurface,this.instep]:[this.footSurface]}solePatch(e){const t=this.contactPoints(e,this.footSurface);if(this.instep){const n=this.contactPoints(e,this.instep);for(let s=0;s<t.length;s++)n[s].y<t[s].y&&(t[s]=n[s])}return t}contactPoints(e,t){const n=t===this.footSurface?this.layers.release?.soles[Number(this.stockingsVisible)]:void 0,s=t.geometry,r=t===this.nativeLining?s.attributes.position:n??s.attributes.aRestPos??s.attributes.position;let o=this.solePoints.get(s);if(!o){const l=Array.from({length:2},()=>Array.from({length:3},()=>new Map)),u=this.continuation?null:this.fit;for(let h=0;h<r.count;h++){const d=r.getX(h),f=r.getY(h),g=u?(r.getZ(h)-u.offset[2])/u.scale[2]:r.getZ(h);if(u&&f>u.cut-.05||t===this.instep&&f>this.shell.shellTop||g>=-.012&&g<=.04)continue;const v=l[d>0?0:1][g<0?0:g<.094?1:2],m=n?Math.floor(g*280)+Math.floor(d*280)*128:Math.floor(g*155)+Math.floor(d*105)*128,p=v.get(m);(p===void 0||f<r.getY(p))&&v.set(m,h)}o=l.map(h=>h.map(d=>[...d.values()])),this.solePoints.set(s,o)}const a=new Ze;return t.skeleton.getBoneByName(e?"foot_r":"foot_l").updateWorldMatrix(!0,!0),o[e].map(l=>{const u=new Ze(0,1/0,0);for(const h of l)t.applyBoneTransform(h,a.fromBufferAttribute(r,h)).applyMatrix4(t.matrixWorld),a.y<u.y&&u.copy(a);return u})}poseInHeels(e,t,n){const s=this.liftedSide,r=t==="stand",o=r||t==="squat"&&(this.def.foot.strategy==="closed"||this.continuation),a=this.layers?.release;if(a)for(let c=0;c<2;c++)a.apply(c,this.releaseAmount(c));this.drop=0,o&&(n.position.y=0),this.crouchPull=t==="squat"&&this.hasRelease,s>=0&&(r||t==="sit"||this.crouchPull)&&e.liftShoe(s,this.lift,this.crouchPull),o&&this.def.id!=="ashley"&&this.layers&&(this.removed.some(Boolean)||this.needsSoleContact)?this.groundInHeels(n):this.steps.fill(0)}groundInHeels(e){if(this.drop=0,e.position.y=0,this.steps[0]=this.stepHeight(0),this.steps[1]=this.stepHeight(1),!this.needsSoleContact)return;let t=1/0;for(let n=0;n<2;n++){const s=this.releaseAmount(n);if(!s&&!this.hidden)continue;const r=Math.min(...this.solePatch(n).map(o=>o.y));t=Math.min(t,r),this.hasRelease&&Number.isFinite(r)&&(this.drop=Math.min(this.drop,Math.max(r-25e-5,-.018)*s))}if(this.hidden&&Number.isFinite(t)){const n=Math.min(this.steps[0],this.steps[1]),s=Ae.clamp(t-n-55e-5,this.nativeFoot?0:-.018,.018);this.drop=Ae.lerp(this.drop,s,Math.min(this.freeAmount(0),this.freeAmount(1)))}e.position.y=-this.drop}poseFeet(e,t,n){if(this.assembled){t==="stand"&&(n.position.y=0);return}this.poseInHeels(e,t,n)}layers;removed=[!1,!1];style="socked";shells=[];proxies=[];moving=-1;disposed=!1;dragFabric;returning=!1;desired=0;settledFrom=0;settlingTime=0;renderMode="toon";get loaded(){return!!this.layers}get hidden(){return this.removed.every(Boolean)}get needsSoleContact(){return!this.assembled&&(this.hidden||this.hasRelease&&(this.removed.some(Boolean)||this.moving>=0))}ensureProxies(){if(!this.proxies.length)for(const{mesh:e,triangles:t}of this.shells)t.forEach((n,s)=>{n.length&&this.proxies.push(new KM(e,n,s))})}pick(e){if(this.assembled||this.hidden||this.moving>=0)return;this.ensureProxies();let t;for(const n of this.proxies){if(this.removed[n.side])continue;const s=this.target.skeleton.getBoneByName(n.side?"foot_r":"foot_l"),r=new Ze().setFromMatrixPosition(s.matrixWorld);if(e.ray.distanceSqToPoint(r)>.27**2)continue;n.prepareRay(r);const o=e.intersectObject(n,!1)[0];o&&(!t||o.distance<t.distance)&&(t={side:n.side,point:o.point,distance:o.distance})}return t&&!this.continuation&&!gh&&pf().catch(()=>{}),t}sample(e,t,n){if(this.assembled)return;this.ensureProxies();const s=new Oa,r=new Ze;for(const o of this.proxies){if(o.side!==e||this.removed[e])continue;const a=o.geometry.index;for(let c=0;c<a.count;c+=33){const l=a.getX(c);if(o.geometry.attributes.position.getY(l)>.095)continue;const u=new Ze;r.setScalar(0);for(let f=0;f<3;f++)r.add(o.original.getVertexPosition(a.getX(c+f),u));if(r.multiplyScalar(1/3).applyMatrix4(o.original.matrixWorld).project(t),Math.abs(r.x)>.92||Math.abs(r.y)>.85)continue;s.setFromCamera(new Me(r.x,r.y),t);const h=this.pick(s);if(h?.side!==e)continue;const d=this.sockVisible&&n.raycast(s);if(!(d&&d.foot&&d.pointWorld.distanceTo(s.ray.origin)+.001<h.distance))return r}}}get visibleSides(){if(this.nativeFoot&&!this.stockingsVisible)return[this.removed[0]||this.moving===0,this.removed[1]||this.moving===1];const e=this.layers?.skin,t=[!1,!1];if(e?.visible){const{index:n,attributes:s,drawRange:r}=e.geometry,o=Math.min(n.count,r.start+r.count);for(let a=r.start;a<o&&(t[s.position.getX(n.getX(a))>0?0:1]=!0,!(t[0]&&t[1]));a+=3);}return t}async prepare(e){if(this.assembled||this.layers)return;const[t,n]=await Promise.all([this.continuation?WM(this.def.dir,this.target):pf(),au.load()]);if(this.disposed||this.layers){"geo"in t&&(t.geo.dispose(),t.shell.dispose()),n.dispose();return}this.hand=n;const s="geo"in t?void 0:t.meta.sizing[this.def.id]??await Ns("./models/"+this.def.dir+"/foot.json").then(r=>{if(!r.ok)throw Error("Missing shoe measurements");return r.json()});if(!(this.disposed||this.layers)){this.layers=this.build(t,e,s),this.def.id==="ashley"&&(this.nativeLining=e.backing),this.sandal&&"mesh"in t&&(this.sandal.map.value=t.mesh.material.map),this.def.id==="faessy"&&(e.onLengthChange=()=>this.updateTrim(e)),this.prepareShoeHull(),this.solePatch(0),this.ensureProxies();for(const r of[0,1]){const o=this.proxies.filter(a=>a.side===r);for(const a of o)a.hold(!0),(this.def.id==="munin"||this.def.id==="rosy")&&a.prepareCollar(this.def.id==="rosy");n.prepare(r,o,this.bindAnkle(r))}this.syncLayers(e,this.removed)}}nativeLace=!0;updateTrim(e,t=!1){this.nativeLace=this.stockingsVisible&&e.hosieryConfig.length==="full",this.def.id==="faessy"&&(e.uniforms.uFaessySeam.value=this.nativeLace?1:-1);for(const n of this.shells)n.hide(this.removed.map((s,r)=>s||r===this.moving),t,this.moving,this.nativeLace,this.stockingsVisible)}syncLayers(e,t){if(!this.layers)return;const{skin:n,sock:s,filterSkin:r,filterSock:o,covered:a}=this.layers,c=this.stockingsVisible,l=!!this.useOriginal&&(c||!this.nativeFoot&&t.some(Boolean));this.useOriginal&&(this.useOriginal(!l),e.backing.visible=l,t=[l,l]),this.updateSandalMap();const u=t.map(h=>!h);if(r(u),o(u),n.visible=t.some(Boolean),n.castShadow=!c,a.value=Number(c),s.visible=n.visible&&c,this.updateTrim(e,l),e.setVisible(c),this.continuation){e.matchExposedShoeRim(this.layers.shell,t);for(let h=0;h<2;h++)this.layers.release?.apply(h,this.releaseAmount(h));n.visible&&this.layers.align(c)}else e.setAnkleCut(this.fit.cut,t);this.setRenderMode(this.renderMode)}setStockings(e,t){if(this.assembled){this.style=e?"socked":"barefoot",t.setVisible(e),this.setRenderMode(this.renderMode);return}this.style=e?"socked":"barefoot",this.syncLayers(t,[this.removed[0]||this.moving===0,this.removed[1]||this.moving===1])}bindAnkle(e){const t=this.target.skeleton,n=t.bones.findIndex(s=>s.name===(e?"foot_r":"foot_l"));return new Ze().setFromMatrixPosition(t.boneInverses[n].clone().invert())}warm(e,t){if(this.assembled)return;const n=this.stockingsVisible;try{this.setStockings(!0,e);for(const s of[[!1,!0],[!0,!0]])this.syncLayers(e,s),t();this.begin(0,e),this.reach=1,this.progress=.17,this.tick();for(const s of[!1,!0]){this.setStockings(s,e),this.solePatch(0);for(const r of this.proxies)r.side===0&&r.setFade(.95);t()}}finally{this.stop(),this.settlingSide=-1,this.settlingLift=this.settledFrom=0,this.setStockings(n,e)}}begin(e,t){if(this.assembled)return;this.ensureProxies(),this.retreatFrame=void 0,this.moving=e,this.elapsed=this.exit=this.retreat=this.reach=0,this.dragFabric=t,this.syncLayers(t,[this.removed[0]||e===0,this.removed[1]||e===1]);for(const o of this.proxies)o.side===e&&(o.hold(!0),o.material=o.original.material,o.original.parent.add(o));const n=this.target.skeleton,s=n.bones.findIndex(o=>o.name===(e?"foot_r":"foot_l")),r=new Ze().setFromMatrixPosition(n.boneInverses[s].clone().invert());this.hand.begin(this.target.parent,e,r,this.layers.stats[1].lengthMm*.001,this.def.id)}move(e,t){this.desired=e,this.bias=t}rebound(){this.returning=!0,this.reverseFrom=this.progress,this.reverseTime=0}commit(){this.moving<0||(this.removed[this.moving]=!0,this.exit=Number.EPSILON)}advance(e){if(this.retreatFrame&&(this.retreat+=e,this.retreat>=.2&&(this.retreatFrame=void 0,this.hand?.hide())),this.settlingSide>=0&&(this.settlingTime+=e,this.settlingLift=this.settledFrom*(1-qe(this.settlingTime,0,.34)),this.settlingLift||(this.settlingSide=-1)),!(this.moving<0))if(this.elapsed+=e,this.reach=qe(this.elapsed,0,.27),this.returning){this.reverseTime+=e;const t=.09+.28*this.reverseFrom;if(this.progress=this.reverseFrom*(1-qe(this.reverseTime,0,t)),!this.progress){const n=this.target.skeleton,s=n.bones.findIndex(r=>r.name===(this.moving?"foot_r":"foot_l"));this.retreatFrame=new je().multiplyMatrices(n.bones[s].matrixWorld,n.boneInverses[s]),this.stop(this.dragFabric,!0)}}else{const t=Math.min(this.desired,qe(this.elapsed,.05,.43)),n=e*(3.9-1.45*this.catchPhase);this.progress+=Ae.clamp(t-this.progress,-n,n),this.exit&&this.progress>=.999&&(this.exit+=e,this.exit>=.49&&this.stop())}}slideDirection(e){const t=this.crouchPull?-new Ze(0,0,1).transformDirection(e).y:0,n=1.25*qe(t,.22,.8)*(this.moving?-1:1);return new Ze(Math.sin(n),0,Math.cos(n))}rollCounter(e,t,n){const s=this.progress,r=df[this.def.id],o=this.def.id==="munin",a=this.moving?-1:1,c=qe(s,.01,.196),l=qe(s,.159,.319),u=r.heel*c+(r.end-r.heel)*l,h=r.tip-(r.tip-r.rear)*c-(r.rear-r.opening)*qe(s,.163,.262),d=.017-(o?.008:.003)*Math.sin(Math.PI*c)+(o?.01:.006)*c**3+(r.height-(o?.027:.023))*l,f=c*(1-qe(s,.246,.38)),g=new Ze(1+.13*f,1,1+.073*f),v=new _t().setFromAxisAngle(new Ze(1,0,0),-u),m=new Ze(e.x,.017,r.tip),p=e.clone().sub(new Ze(e.x,d,h)).multiply(g).applyQuaternion(v).add(m),x=qe(s,.315,1);if(x){const b=this.gestureScale,y=this.shell.travel??.157,w=this.bias+.105*a*t,S=e.clone().add(new Ze(w,-y-.01,0)).addScaledVector(this.slideDirection(n),.306*b+.102*t),T=a*Math.sin(11*(s-.28))*(1-x),E=new _t().setFromEuler(new ni(-.14-.08*t,.105*T+.07*a*t,.12*T-.034*a));p.lerp(S,x),v.slerp(E,x)}return new je().compose(p,v,g).multiply(new je().makeTranslation(-e.x,-e.y,-e.z))}heldShoeFrame(){const e=this.target.skeleton,t=this.moving?"r":"l",n=e.bones.findIndex(c=>c.name==="foot_"+t),s=new je().multiplyMatrices(e.bones[n].matrixWorld,e.boneInverses[n]),r=e.bones.findIndex(c=>c.name==="ball_"+t),o=new Ze().setFromMatrixPosition(e.boneInverses[r].clone().invert()),a=this.rollCounter(o,qe(this.exit,0,.49),s);return{frame:s,shoeFrame:s.clone().multiply(a)}}heldSoleY(e){const t=this.shells[0].mesh.geometry.attributes.position,n=this.def.id==="ashley"?e.clone().multiply(this.shells[0].mesh.bindMatrix).elements:e.elements;let s=1/0;for(const r of this.shoeHull[this.moving])s=Math.min(s,n[1]*t.getX(r)+n[5]*t.getY(r)+n[9]*t.getZ(r)+n[13]);return s}keepAboveFloor(e){const t=this.def.id==="ashley";if(t?this.progress===0:this.progress<.31)return;const n=this.heldSoleY(e),s=qe(this.progress,.31,.42);e.elements[13]+=t?Math.max(0,.014*s-n):Math.max(0,.014-n)*s}updateSandalMap(){if(this.sandal)for(let e=0;e<2;e++){const t=this.moving===e?qe(this.progress,0,.22):Number(this.removed[e]);this.sandal.off.value.setComponent(e,t)}}tick(){if(this.layers?.skin.visible&&this.layers.align(this.stockingsVisible),this.retreatFrame){const o=this.reach*(1-qe(this.retreat,0,.2));this.hand?.pose(this.retreatFrame,this.renderMode,0,o,o)}if(this.moving<0)return;this.updateSandalMap();const e=this.progress,t=1-qe(this.exit,.12,.49),{frame:n,shoeFrame:s}=this.heldShoeFrame();this.keepAboveFloor(s),this.extractionAxis.set(0,1,0).transformDirection(s),this.worldToShoe.copy(s).invert();const r=s.clone().multiply(n.invert());for(const o of this.proxies)o.side===this.moving&&(this.def.id==="ashley"&&o.hold(e>0),o.openCollar(e,this.worldToShoe,this.footSurface,this.target),o.motion.copy(r),o.setFade(t),o.updateMatrixWorld(!0));this.hand?.pose(s,this.renderMode,e,t*this.reach,this.reach)}stop(e=this.dragFabric,t=!1){t||(this.hand?.hide(),this.retreatFrame=void 0,this.reach=0),this.exit=this.retreat=0,this.dragFabric=void 0,this.moving>=0&&(this.settlingSide=this.moving,this.settledFrom=this.settlingLift=this.lift,this.settlingTime=0),this.moving=-1,e&&this.syncLayers(e,this.removed),this.returning=!1,this.desired=this.progress=this.bias=0;for(const n of this.proxies)n.removeFromParent(),n.motion.identity(),n.openCollar(1);if(!e)for(const n of this.shells)n.hide(this.removed,!!this.useOriginal&&!!this.layers?.skin.visible,-1,this.nativeLace,this.stockingsVisible)}build(e,t,n){const s=this.target;if(![0,1].every(u=>this.shells.some(h=>h.triangles[u].length)))throw Error("未识别鞋壳");const r="geo"in e?{...XM(e,s,t),sizing:void 0,covered:{value:0}}:this.buildFitted(e,t,n),{skin:o,sock:a,geo:c,shell:l}=r;for(const u of[o,a])u.bind(s.skeleton,s.bindMatrix),u.bindMode=s.bindMode,u.position.copy(s.position),u.quaternion.copy(s.quaternion),u.scale.copy(s.scale),u.frustumCulled=!1,s.parent.add(u);return o.castShadow=!0,{...r,filterSkin:vh(c),filterSock:vh(l)}}buildFitted(e,t,n){const s=this.target,r=$M(e,s,t,this.def,n),{geo:o,shell:a}=r,c=ZM(e.mesh.material,t,this.def),l=new Di(o,c.pbr),u=t.createSock(a,this.fit.cut);l.name="RosySkin";const h=[o,a].map(f=>JM(f,s,r.sizing,this.fit.cut));this.nativeFoot&&o.setAttribute("aToeOcclusion",Jp(o,this.fit.cut/.175));const d=r.bare&&r.sockSurface?GM(o,a,this.fit.cut,r.bare,r.sockSurface):void 0;return{skin:l,sock:u,...c,...r,stats:h,release:d}}bounds(e){const t=new Qt,n=new Ze;if(this.assembled){for(const{mesh:a,indices:c}of this.original)for(const l of c)a.getVertexPosition(l,n).applyMatrix4(a.matrixWorld),e&&n.project(e),t.expandByPoint(n);return[t.min.toArray(),t.max.toArray()]}if(!this.layers)return;const r=this.footSurface,o=[...this.shells.filter(a=>!a.trim).map(a=>a.mesh),...this.proxies.filter(a=>a.parent)];r.visible&&o.push(r),this.instep&&o.push(this.instep);for(const a of o){const{index:c,attributes:l,drawRange:u}=a.geometry,h=new Set;for(let d=0;d<Math.min(c.count,u.count);d++){const f=c.getX(d);h.has(f)||l.position.getY(f)>this.shell.shellTop||(h.add(f),a.getVertexPosition(f,n).applyMatrix4(a.matrixWorld),e&&n.project(e),t.expandByPoint(n))}}return[t.min.toArray(),t.max.toArray()]}profile(e){if(!this.layers||!this.removed[e])return;const t=this.footSurface,n=e?"r":"l",s=t.skeleton.getBoneByName("foot_"+n).getWorldPosition(new Ze),r=t.skeleton.getBoneByName("ball_"+n).getWorldPosition(new Ze).sub(s);r.y=0,r.normalize();const o=new Ze(r.z,0,-r.x),a=new Ze,c=[];let l=1/0,u=-1/0;for(const f of this.supportMeshes){const{position:g}=f.geometry.attributes;for(let v=0;v<g.count;v++){if((g.getX(v)>0?0:1)!==e||(f===this.nativeFoot||f===this.instep)&&g.getY(v)>this.shell.shellTop)continue;f.getVertexPosition(v,a).applyMatrix4(f.matrixWorld);const m=a.y;if(a.sub(s),m>s.y+.04)continue;const p=a.dot(r);l=Math.min(l,p),u=Math.max(u,p),c.push({s:p,height:m,x:a.dot(o)})}}const h=u-l,d=Array.from({length:20},(f,g)=>{const v=c.filter(x=>Math.abs((x.s-l)/h-(g+.5)/20)<.029),m=v.map(x=>x.height*1e3),p=v.map(x=>x.x*1e3);return{low:Math.min(...m),high:Math.max(...m),width:Math.max(...p)-Math.min(...p)}});return{origin:s.toArray(),axis:r.toArray(),start:l,end:u,slices:d}}audit(e=!1){if(!this.layers)return;const{align:t,stats:n,sizing:s,skin:r,sock:o}=this.layers;let a=0,c=0,l=null,u=null,h=null;if(this.moving>=0){const p=this.footSurface,x=this.target.skeleton,b=x.bones.findIndex(ne=>ne.name===(this.moving?"foot_r":"foot_l")),y=new je().multiplyMatrices(x.bones[b].matrixWorld,x.boneInverses[b]),w=new Ze(0,1,0).transformDirection(y),S=this.crouchPull?this.slideDirection(y).transformDirection(y):void 0,T=new Ze,E=new Ze().setFromMatrixPosition(x.boneInverses[b].clone().invert()),_=[],M=[],A=x.bones.findIndex(ne=>ne.name===(this.moving?"ball_r":"ball_l")),P=E.distanceTo(new Ze().setFromMatrixPosition(x.boneInverses[A].clone().invert())),L=x.bones[b].getWorldPosition(new Ze).distanceTo(x.bones[A].getWorldPosition(new Ze));c=1e3*Math.abs(P-L);const F=new Ze,B=new Ze,H=p.geometry.attributes;for(let ne=0;ne<H.position.count;ne++)F.fromBufferAttribute(H.aRestPos??H.position,ne),!(F.y>E.y||(F.x>0?0:1)!==this.moving)&&(B.fromBufferAttribute(H.position,ne),a=Math.max(a,1e3*Math.abs(B.distanceTo(E)-F.distanceTo(E))));let V=1/0,U=-1/0,X=1/0,G=-1/0,Y=-1/0,te=1/0,re=1/0;for(const ne of[...this.supportMeshes,...this.proxies.filter(I=>I.side===this.moving)]){const{index:I,attributes:O,drawRange:ie}=ne.geometry,me=new Set;for(let Z=0;Z<Math.min(I.count,ie.count);Z++){const $=I.getX(Z);if(me.has($)||(O.position.getX($)>0?0:1)!==this.moving||ne===this.nativeFoot&&O.position.getY($)>this.fit.cut||ne===this.instep&&O.position.getY($)>this.shell.shellTop)continue;me.add($);const Te=ne.getVertexPosition($,T).applyMatrix4(ne.matrixWorld).dot(w);if(ne===p||ne===this.instep){V=Math.min(V,Te),X=Math.min(X,T.dot(this.extractionAxis)),S&&(Y=Math.max(Y,T.dot(S)));const k=O.aRestPos??O.position;k.getZ($)<E.z&&k.getY($)<E.y&&_.push(T.clone())}else U=Math.max(U,Te),G=Math.max(G,T.dot(this.extractionAxis)),S&&(te=Math.min(te,T.dot(S))),re=Math.min(re,T.y),O.position.getY($)>(this.continuation?E.y:this.fit.cut)&&O.position.getZ($)<E.z&&M.push(T.clone())}}const he=Math.max(V-U,X-G);if(l=(S?Math.max(he,te-Y):he)*1e3,h=re*1e3,_.length&&M.length){let ne=1/0;for(const I of _)for(const O of M)ne=Math.min(ne,I.distanceToSquared(O));u=Math.sqrt(ne)*1e3}}const d=this.footSurface,f=[0,1].map(p=>{if(!this.removed[p]&&p!==this.moving)return null;const x=[1/0,1/0,1/0],b=new Ze;for(const y of this.supportMeshes){const w=y.geometry.attributes.aRestPos??y.geometry.attributes.position;for(let S=0;S<w.count;S++){if((w.getX(S)>0?0:1)!==p||y===this.nativeFoot&&w.getY(S)>this.fit.cut||y===this.instep&&w.getY(S)>this.shell.shellTop)continue;const T=this.continuation?w.getZ(S):(w.getZ(S)-this.fit.offset[2])/this.fit.scale[2],E=T<-.012?0:T>.094?2:T>.04?1:-1;E>=0&&(x[E]=Math.min(x[E],y.getVertexPosition(S,b).applyMatrix4(y.matrixWorld).y*1e3))}}return x}),g=e&&this.moving>=0&&this.def.id==="munin"&&this.proxies.find(p=>p.side===this.moving&&p.original.material.name.endsWith("_Body01_B01")),v=g?HM(g,d,this.worldToShoe):null,m=["l","r"].map(p=>{const x=d.skeleton.getBoneByName("ball_"+p).getWorldPosition(new Ze).sub(d.skeleton.getBoneByName("foot_"+p).getWorldPosition(new Ze));return Ae.radToDeg(Math.atan2(-x.y,Math.hypot(x.x,x.z)))});return{fit:v,skinIsBareMesh:r.geometry===this.layers.geo,soleHeightsMm:f,stepHeightMm:this.steps.map(p=>p*1e3),rigidFootErrorMm:a,ankleToBallErrorMm:c,bare:n[0],sock:n[1],innerMm:s?.innerMm,separationMm:l,heelRimMm:u,shoeFloorMm:h,contactMm:null,...this.moving>=0?this.hand?.measureContact(this.proxies.filter(p=>p.side===this.moving)):null,...m?{footPitchDeg:m}:{},...this.nativeFoot?{nativeFoot:d===this.nativeFoot,sandalPitchDeg:m}:{},seamMm:r.visible?t(this.stockingsVisible,!0):null}}async set(e,t,n){if(!["shoes","socked","barefoot"].includes(e))throw RangeError("未知足部状态");if(this.assembled)return e==="shoes"&&n===void 0;const s=++this.ticket;if(n!==void 0&&(e=this.style),e!=="shoes"&&!this.layers&&(await this.prepare(t),s!==this.ticket||this.disposed))return!1;e!=="shoes"&&(this.style=e);const r=e!=="shoes";return this.removed=n===void 0?[r,r]:[this.removed[0]||n===0,this.removed[1]||n===1],this.stop(t),!0}setRenderMode(e){this.renderMode=e,this.target.visible=this.stockingsVisible;for(const r of this.proxies)r.material=r.original.material;if(!this.layers)return;const{skin:t,pbr:n,toon:s}=this.layers;t.material=e==="toon"?s:n,this.inlays?.showLining(!this.stockingsVisible,t.material)}placeSupport(e,t){if(!this.original.length)return;const n=new Ze,s=this.visibleSides;let r=1/0;this.moving>=0&&this.def.id==="ashley"&&(this.progress===0?s[this.moving]=!1:this.progress<.31&&(r=this.heldSoleY(this.heldShoeFrame().shoeFrame)));for(const{mesh:o,indices:a}of this.original){const c=o.geometry.attributes.position;for(const l of a)s[+(c.getX(l)<0)]||(r=Math.min(r,o.getVertexPosition(l,n).applyMatrix4(o.matrixWorld).y))}if(s.some(Boolean))for(const o of this.supportMeshes){const a=o===this.nativeLining?o.geometry.attributes.position:o.geometry.attributes.aRestPos;for(let c=0;c<a.count;c++)s[+(a.getX(c)<0)]&&(o===this.instep&&a.getY(c)>this.shell.shellTop||(o.applyBoneTransform(c,n.fromBufferAttribute(a,c)).applyMatrix4(o.matrixWorld),r=Math.min(r,n.y)))}Number.isFinite(r)&&(this.def.id==="ashley"||r<t)&&(e.position.y+=this.def.id==="ashley"?-r:Math.ceil((t-r)*1e6)/1e6,e.updateMatrixWorld(!0))}ground(e){this.def.id!=="ashley"&&this.layers&&this.needsSoleContact?this.groundInHeels(e):e.position.y=this.removed.some(Boolean)?-this.drop:0,e.updateMatrixWorld(!0)}dispose(){this.disposed=!0,this.inlays?.dispose(),this.hand?.dispose(),this.ticket++;for(const r of this.proxies)r.removeFromParent(),r.disposeShell();if(!this.layers)return;const{skin:e,sock:t,pbr:n,toon:s}=this.layers;for(const r of[e,t])r.removeFromParent();for(const r of[this.layers.geo,this.layers.shell])r.dispose();this.continuation||(n.dispose(),s.dispose())}}class eS{constructor(e,t,n,s){this.thigh=e,this.calf=t,this.foot=n,this.side=s}thigh;calf;foot;side;load=new C;target=new C;velocity=new C;catchTime=0;knee=new C;ankle=new C;sole=new _t;bend=new C;upper=0;lower=0;advance(e){const t=2/(this.target.lengthSq()?.085:.155),n=Math.exp(-t*e),s=this.load.clone().sub(this.target),r=this.velocity.clone().addScaledVector(s,t).multiplyScalar(e);return this.velocity.addScaledVector(r,-t).multiplyScalar(n),this.load.copy(s).add(r).multiplyScalar(n).add(this.target),this.catchTime>0&&(this.catchTime-=e)<=0&&this.target.setScalar(0),!this.target.lengthSq()&&this.load.lengthSq()<1e-6&&this.velocity.lengthSq()<1e-4&&(this.load.setScalar(0),this.velocity.setScalar(0)),this.load.length()}snapshot(){const e=this.thigh.getWorldPosition(new C);this.calf.getWorldPosition(this.knee),this.foot.getWorldPosition(this.ankle),this.foot.getWorldQuaternion(this.sole),this.upper=e.distanceTo(this.knee),this.lower=this.knee.distanceTo(this.ankle),this.bend.subVectors(this.knee,e).projectOnPlane(this.ankle.clone().sub(e).normalize()),this.bend.lengthSq()<1e-6&&this.bend.set(0,0,1),this.bend.normalize()}plant(e,t){const n=this.thigh.getWorldPosition(new C),s=this.ankle.clone().sub(n),r=s.length();s.normalize();const o=(this.upper**2-this.lower**2+r*r)/(2*r),a=Math.sqrt(Math.max(0,this.upper**2-o**2)),c=n.clone().addScaledVector(s,o),l=new C(-this.side,0,0),u=this.bend.clone().addScaledVector(l,.13*e+.32*this.load.length()).addScaledVector(this.load,.22).projectOnPlane(s).normalize();if(c.clone().addScaledVector(u,a).sub(this.knee).dot(l)>t&&a>1e-6){const f=l.clone().projectOnPlane(s),g=a*f.length(),v=Ae.clamp((this.knee.clone().sub(c).dot(l)+t)/g,-1,1),m=s.clone().cross(f.normalize());u.dot(m)<0&&m.negate(),u.copy(f).multiplyScalar(v).addScaledVector(m,Math.sqrt(1-v*v))}const d=(f,g,v)=>{const m=f.getWorldPosition(new C),p=g.getWorldPosition(new C).sub(m).normalize(),x=v.clone().sub(m).normalize(),b=new _t().setFromUnitVectors(p,x),y=f.parent.getWorldQuaternion(new _t);f.quaternion.premultiply(y.clone().invert().multiply(b).multiply(y)).normalize()};d(this.thigh,this.calf,c.addScaledVector(u,a)),d(this.calf,this.foot,this.ankle),this.foot.quaternion.copy(this.calf.getWorldQuaternion(new _t)).invert().multiply(this.sole)}}const ac=()=>({active:!1,maxFootDrift:0,maxSoleAngle:0,pelvisDrop:0,kneeShift:0});class tS{constructor(e,t){this.bones=e,this.mesh=t,this.hips=e.get("pelvis"),this.legs=["l","r"].map((n,s)=>new eS(e.get("thigh_"+n)[0],e.get("calf_"+n)[0],e.get("foot_"+n)[0],s?-1:1))}bones;mesh;enabled=!0;diagnostics=ac();legs;hips;pending=!1;dispose(){this.setEnabled(!1),this.diagnostics=ac()}get needsUpdate(){return this.pending||this.diagnostics.active}getDiagnostics(){return{...this.diagnostics}}setEnabled(e){if(this.enabled=e,!e){for(const t of this.legs)t.load.setScalar(0),t.target.setScalar(0),t.velocity.setScalar(0),t.catchTime=0;this.pending=!1}}pull(e){if(!this.enabled)return;const t=this.legs[e.side>0?0:1];if(e.tore)t.catchTime=.085;else{t.catchTime=0;const n=e.active?Ae.smoothstep(e.tension,.06,.96):0;t.target.fromArray(e.delta).applyMatrix3(new et().setFromMatrix4(this.mesh.matrixWorld)).normalize().multiplyScalar(n*(.86+.14*Ae.smoothstep(e.height,.12,.66)))}this.pending=this.legs.some(n=>n.target.lengthSq()>0||n.load.lengthSq()>0)}rollFoot(e,t,n){if(!t&&!n)return;const{skeleton:s}=this.mesh;for(const r of["foot","ball"]){const o=r+(e===0?"_l":"_r"),a=s.bones.findIndex(u=>u.name===o);if(a<0)continue;const c=new C(1,0,0).transformDirection(s.boneInverses[a]),l=new _t().setFromAxisAngle(c,r==="foot"?t:n);for(const u of this.bones.get(o))u.quaternion.multiply(l).normalize()}}liftShoe(e,t,n=!1){if(t<=0||e<0)return;const s=this.legs[n?1-e:e];if(s.snapshot(),n){const r=this.hips[0].getWorldPosition(new C);r.y+=t,this.hips[0].parent.worldToLocal(r);for(const o of this.hips)o.position.copy(r)}else s.ankle.addScaledVector(new C(.24*s.side,1,.16),t),s.bend.lerp(new C(.12*s.side,0,1),Ae.smoothstep(t,0,.1)*.65).normalize();s.plant(0,0);for(const r of[s.thigh,s.calf,s.foot])for(const o of this.bones.get(r.name))o!==r&&o.quaternion.copy(r.quaternion)}apply(e){if(!this.needsUpdate)return;const t=this.diagnostics=ac();if(!this.enabled)return;const[n,s]=this.legs,r=Math.max(n.advance(e),s.advance(e));if(this.pending=this.legs.some(h=>h.target.lengthSq()>0),!r)return;t.active=!0,n.snapshot(),s.snapshot();const o=Math.min(n.upper+n.lower,s.upper+s.lower),a=o*.0052*r,c=this.hips[0].getWorldPosition(new C),l=c.y;c.y-=a,this.hips[0].parent.worldToLocal(c);for(const h of this.hips)h.position.copy(c);t.pelvisDrop=l-this.hips[0].getWorldPosition(c).y;const u=Math.max(0,n.knee.x-s.knee.x-.116*o);for(const h of this.legs){h.plant(r,u*.48);for(const d of[h.thigh,h.calf,h.foot])for(const f of this.bones.get(d.name))f!==d&&f.quaternion.copy(d.quaternion);t.kneeShift=Math.max(t.kneeShift,h.calf.getWorldPosition(c).distanceTo(h.knee));for(const d of this.bones.get(h.foot.name))t.maxFootDrift=Math.max(t.maxFootDrift,d.getWorldPosition(c).distanceTo(h.ankle)),t.maxSoleAngle=Math.max(t.maxSoleAngle,d.getWorldQuaternion(new _t).normalize().angleTo(h.sole.normalize()))}}}const xh={NaturalHugChest:"交臂抱胸",IdleLoop_F:"自然站立",Detail_Loop01:"侧身错步",NaturalAkimbo:"单手叉腰",SitLoop:"坐姿 · 闲坐",SitPlot:"坐姿 · 优雅坐",LieLapPillow:"躺姿 · 卧憩",SquatLoop:"蹲姿 · 下蹲"},_h={LookAtIdleFacial:"自然神态",Default:"平静",Smile01:"微笑",Shy:"害羞",Serious:"认真",Surprise01:"惊讶",ShySP01:"绯红害羞",Pain:"吃痛惊呼",Anger:"嗔怒",Doubt:"疑惑",Worry:"慌张担忧"};async function nS(i){const[e,t]=await Promise.all(["json","bin"].map(async r=>{const o=await Ns(i+"anims/clips."+r);if(!o.ok)throw new Error("动画载入失败 "+o.status);return o})),n=await e.json(),s=new Float32Array(await t.arrayBuffer());if(n.floats!==s.length)throw new Error("动画数据长度不符");return{library:n,samples:s}}const os=Ae.clamp,rs=i=>Ae.smoothstep(i,0,1),Es=Ae.randFloat,mf=new _t,iS=new C(1,1,1);class hs{p=new C;q=new _t;s=new C(1,1,1);copy(e){return this.p.copy(e.p),this.q.copy(e.q),this.s.copy(e.s),this}mix(e,t){this.p.lerp(e.p,t),this.q.slerp(e.q,t),this.s.lerp(e.s,t)}}class sS{constructor(e){this.data=e}data;i=0;j=0;alpha=0;v=new C;q=new _t;seek(e,t,n=!0){const s=e.frames/e.fps,o=(n?t%s/s:os(t/s,0,1))*(e.frames-1);this.i=Math.floor(o),this.j=Math.min(this.i+1,e.frames-1),this.alpha=o-this.i}value(e){return e<0?this.data[-1-e]:Ae.lerp(this.data[e+this.i],this.data[e+this.j],this.alpha)}vector(e,t){t<0?e.fromArray(this.data,-1-t):e.fromArray(this.data,t+3*this.i).lerp(this.v.fromArray(this.data,t+3*this.j),this.alpha)}read(e,[t,n,s],r=!1){t!==null&&this.vector(e.p,t),n!==null&&(e.q.fromArray(this.data,n<0?-1-n:n+4*this.i),r&&e.q.normalize(),n>=0&&this.alpha!==0&&(this.q.fromArray(this.data,n+4*this.j),r&&this.q.normalize(),e.q.slerp(this.q,this.alpha))),s!==null&&this.vector(e.s,s)}}class rS{constructor(e){this.bones=e;const t=e[0];this.rest.p.copy(t.position),this.rest.q.copy(t.quaternion),this.rest.s.copy(t.scale),this.body.copy(this.rest)}bones;rest=new hs;body=new hs;previous=new hs;pose=new hs;sync(){for(const e of this.bones)e.position.copy(this.pose.p),e.quaternion.copy(this.pose.q),e.scale.copy(this.pose.s)}}function oS(i,e,t,n){const s=new Map,r=i?.geometry.morphAttributes.position;if(!r||!i.geometry.morphTargetsRelative)throw new Error("缺少面部相对形变");const o=t.get("face_main").bones[0].getWorldQuaternion(new _t).invert(),{skinIndex:a,skinWeight:c}=i.geometry.attributes,l=new C;for(const u of n){const h=/mouth/i.test(u)?/^(lip|angulusoris|jaw)/:u.startsWith("Eye_Close")?/eyelid/:u.startsWith("Brow_")?/^eyebrow/:null,d=i.morphTargetDictionary?.[u];if(!h||d===void 0)continue;const f=r[d],g=new Map,v=new Map;for(let m=0;m<f.count;m++){l.fromBufferAttribute(f,m);for(let p=0;p<4;p++){const x=c.getComponent(m,p);if(!x)continue;const b=i.skeleton.bones[a.getComponent(m,p)];if(b.parent?.name!=="face_main"||!h.test(b.name))continue;const y=t.get(b.name);g.has(y)||g.set(y,new C),g.get(y).addScaledVector(l,x),v.set(y,(v.get(y)??0)+x)}}for(const[m,p]of g)p.divideScalar(v.get(m)),p.lengthSq()<1e-14&&g.delete(m);if(g.size){for(const m of e){const p=m.morphTargetDictionary?.[u];if(p===void 0)continue;const x=m.geometry,{skinIndex:b,skinWeight:y}=x.attributes,w=m.skeleton.bones.map(E=>g.get(t.get(E.name))),S=x.morphAttributes.position;if(!S?.[p])continue;const T=S[p].clone();for(let E=0;E<T.count;E++){l.fromBufferAttribute(T,E);for(let _=0;_<4;_++){const M=w[b.getComponent(E,_)];M&&l.addScaledVector(M,-y.getComponent(E,_))}T.setXYZ(E,l.x,l.y,l.z)}S[p]=T}for(const m of g.values())m.applyQuaternion(o);s.set(u,g)}}return s}function aS({library:i,samples:e},t,n,s,r){const o=r==="rosy",a=r==="alf"||r==="faessy"||r==="ashley",c=i.actions??xh,{clips:l,aim:u,blinkPeak:h}=i,d=new Map([...t].map(([J,pe])=>[J,new rS(pe)])),f=new Map;for(const J of n)if(J.morphTargetInfluences)for(const[pe,ve]of Object.entries(J.morphTargetDictionary??{}))f.has(pe)||f.set(pe,[]),f.get(pe).push({array:J.morphTargetInfluences,index:ve});const g=oS(s,n,d,new Set(Object.values(l).flatMap(J=>Object.keys(J.weights)))),v=new sS(e),m=new hs,p=new hs,x=Object.fromEntries(Object.entries(l).map(([J,pe])=>{const ve=Object.entries(pe.bones).map(([ge,Ne])=>{const z=d.get(ge);if(!z)throw new Error("动画骨骼缺失 "+ge);let le;if(o&&/^dyn_skirt_[a-z]_/.test(ge)&&J in xh){le=new hs().copy(z.rest);const de=new hs,Ce=Math.min(32,pe.frames);for(let ue=0;ue<Ce;ue++)v.seek(pe,pe.frames*ue/(Ce*pe.fps),!1),v.read(de.copy(z.rest),Ne),le.mix(de,1/(ue+1))}return{name:ge,joint:z,channels:Ne,drape:le}});return[J,{tracks:ve,weights:Object.entries(pe.weights)}]})),b=new Map;let y=Object.keys(c)[0],w="LookAtIdleFacial",S=0,T=0,E=0,_=null,M="",A=0,P=.24,L=1/0,F=1/0,B=[];function H(J){B=J}const V=new Me,U=new Me,X=new Me,G=new Me;function Y(J,pe,ve){G.set((J===0?1:-1)*(.22+.1*ve)*pe,-pe)}const te=new Me,re=new Me;let he=0,ne=0;const I=l.LookAtBlink,O=I.frames/I.fps,ie=h/(I.frames-1)*O,[me,Z,$,Te]={munin:[.88,.86,.56,.52],alf:[.68,.64,.6,.4],ashley:[.51,.62,.55,.28],faessy:[.49,.52,.46,.22],rosy:[.53,.82,.56,.34]}[r],k={Worry:.8,Pain:.78,Anger:.78,Doubt:.84,ShySP01:.75};function ke(J,pe){const ve=pe||r==="alf"?.16:.13,ge=pe||r==="alf"?.41:.31;return rs(J/ve)*(1-rs((J-ve)/(ge-ve)))}let Se=Es(2.8,5.5),Re=!1,we=-1/0,Ye=null,ye=!1;const Ge=new _t,gt=(J,pe)=>b.set(J,(b.get(J)??0)+pe),ft=J=>l[J].posture??"stand";function N(J,pe){if(!Object.hasOwn(c,J)||!l[J])throw new RangeError("未知待机动作 "+J);if(J===y)return ft(J);for(const ge of d.values())ge.previous.copy(ge.body);const ve=_||!l.fold||!l.unfold?void 0:J==="NaturalHugChest"?"fold":y==="NaturalHugChest"?"unfold":void 0;return _=pe||ft(y)!=="stand"||ft(J)!=="stand"?null:{bridge:ve,duration:ve?l[ve].frames/l[ve].fps:.55},y=J,S=0,ft(J)}function R(J,pe){if(!Object.hasOwn(_h,J))throw new RangeError("未知表情 "+J);if(J===w)return;M=w,F=L,L=pe?1/0:0;const ve=J==="Surprise01"||M==="Surprise01";P=ve?.53:.32,A=pe?0:P,ve&&!pe&&(Se=Math.max(Se,E+1.6)),w=J}function q(J,pe,ve){X.set(os(J,-1,1),os(pe,-1,1)),ne=E,te.set(0,0),ve&&(V.copy(X),U.copy(X))}function oe(J){Ye=J<0?null:os(J,0,1),we=-1/0,Re=!1,Se=E+Es(2.8,5.5)}function fe(J){E+=J,S+=J,T+=J,L+=J,F+=J,A=Math.max(0,A-J),_&&S>=_.duration&&(_=null),E>=Se&&Ye===null&&(we=E,Re=!Re&&Math.random()<.1,Se=E+(Re?Es(.38,.5):Es(2.8,5.5))),E>=he&&(te.set(Es(-.065,.065),Es(-.045,.045)),he=E+Es(.65,1.8)),re.copy(X),E-ne>.45&&re.add(te),V.lerp(re,1-Math.exp(-J*16)),U.lerp(X,1-Math.exp(-J*5))}function se(){const J=l[y];v.seek(J,S);for(const pe of d.values())pe.body.copy(pe.rest);for(const{joint:pe,channels:ve,drape:ge}of x[y].tracks)v.read(pe.body,ve,a),ge&&pe.body.mix(ge,y==="IdleLoop_F"?.94:.86);if(_){const{bridge:pe,duration:ve}=_,ge=S/ve;if(pe){v.seek(l[pe],S,!1);for(const Ne of d.values())Ne.pose.copy(Ne.rest);for(const{joint:Ne,channels:z}of x[pe].tracks)v.read(Ne.pose,z,a);for(const Ne of d.values())Ne.body.mix(Ne.pose,rs((1-ge)/.27)),Ne.body.mix(Ne.previous,1-rs(ge/.27))}else for(const Ne of d.values())Ne.body.mix(Ne.previous,1-rs(ge))}for(const pe of d.values())pe.pose.copy(pe.body)}function Ue(J,pe,ve,ge,Ne=!0){if(!ve)return;const z=J==="Surprise01",le=J==="LookAtBlink",de=ve*(k[J]??1),Ce=z?.12*(1-rs((ge-.42)/.63)):0;v.seek(l[J],pe,Ne);for(const{name:ue,joint:ce,channels:Le}of x[J].tracks){let Ee=de;z&&(Ee*=/^(iris|pupil|eyeBall|highlight)/.test(ue)?Te:ue.startsWith("eyebrow")?Z+Ce:me+Ce),v.read(m.copy(p),Le),ce.pose.p.addScaledVector(m.p,Ee),ce.pose.q.premultiply(m.q.slerp(mf,1-Ee)),ce.pose.s.multiply(m.s.lerp(iS,1-Ee))}for(const[ue,ce]of x[J].weights){if(le&&!ue.startsWith("Eye_Close01"))continue;let Le=de;z?Le*=/mouth/i.test(ue)?$+Ce:ue.startsWith("Brow_")?Z+Ce:Math.min(1,me+Ce):ue.startsWith("Eye_Surprise")&&J!=="LookAtIdleFacial"&&(Le*=.72),gt(ue,v.value(ce)*Le)}}function xe(J,pe){for(const[ve,ge]of Object.entries(J.rotations))d.get(ve).pose.q.premultiply(Ge.fromArray(ge).slerp(mf,1-pe));for(const[ve,ge]of Object.entries(J.curves))gt(ve,ge*pe)}function ze(J){J>0&&fe(J),se(),b.clear();const pe=rs(A/P),ve=Math.max(0,1-B.reduce((Ee,rt)=>Ee+rt.weight,0)),ge=Ee=>ve*((w===Ee?1-pe:0)+(M===Ee?pe:0)),Ne=ge("Surprise01")+B.reduce((Ee,rt)=>Ee+(rt.id==="Surprise01"?rt.weight:0),0);pe&&Ue(M,T,pe*ve,F),Ue(w,T,(1-pe)*ve,L);for(const Ee of B)Ue(Ee.id,Ee.seconds,Ee.weight,Ee.seconds,!1);const z=r==="ashley"?ge("LookAtIdleFacial"):0,le=z>0&&l[y].weights.Eye_Close01_L!==void 0;if(z>0){v.seek(l[y],S);for(const[Ee,rt]of x[y].weights)Ye!==null&&Ee.startsWith("Eye_Close")||gt(Ee,v.value(rt)*z)}else r!=="ashley"&&gt("output_mouth_A",.045*ge("LookAtIdleFacial"));let de=0;(w==="Surprise01"||M==="Surprise01"&&pe>0)&&(de=ke(L,w!=="Surprise01")*ve);for(const Ee of B)Ee.id==="Surprise01"&&Ee.weight>.01&&(de=Math.max(de,ke(Ee.seconds,!1)*rs(Ee.weight/.38)));const Ce=E-we,ue=Ye!==null?Ye*ie:!le&&Ce>=0&&Ce<O?Ce:de*ie;ye=ue>0&&ue<O;const ce=Math.max(0,...["Eye_Close01_L","Eye_Close02_L","Eye_Close03_L"].map(Ee=>b.get(Ee)??0));ye&&Ue("LookAtBlink",ue,1-os(ce,0,1),0,!1);const Le=os(Math.max(ce,b.get("Eye_Close01_L")??0),0,1);le&&Le>.001&&(ye=!0);for(const[Ee,rt]of b)if(Ee.startsWith("Eye_")&&!Ee.startsWith("Eye_Close")){const at=Ee.startsWith("Eye_Surprise")?Math.min(1,Le*(1+.7*Ne)):Le;b.set(Ee,rt*(1-at))}for(const[Ee,rt,at]of[["Eye",V,.32],["Head",U,.21]]){const wn=at*(Ee==="Eye"?(1-Le)*(1-.48*Ne):1)*(1+G.y);if(xe(u[Ee][rt.x>0?"L":"R"],Math.abs(rt.x)*wn),xe(u[Ee][rt.y>0?"FU":"FD"],Math.abs(rt.y)*wn),G.y<0){const an=Ee==="Eye"?.84*(1-Le):.64;xe(u[Ee][G.x>0?"L":"R"],Math.abs(G.x)*an),xe(u[Ee].FD,-G.y*an)}}for(const[Ee,rt]of f){const at=os(b.get(Ee)??0,0,1);for(const{array:an,index:Bs}of rt)an[Bs]=at;const wn=g.get(Ee);if(at&&wn)for(const[an,Bs]of wn)an.pose.p.addScaledVector(Bs,at)}for(const Ee of d.values())Ee.sync()}function We(){_=null,E=S=T=A=ne=0,L=F=1/0,he=0,oe(-1),q(0,0,!0)}function _e(){const J=l[y],pe=d.get("head").bones[0],ve=new C().setFromMatrixColumn(pe.matrixWorld,2).normalize(),ge=Object.fromEntries(["pelvis","thigh_l","thigh_r","head","cap_m","dyn_hair_main","hand_l","hand_r","lowerarm_l","lowerarm_r","calf_l","calf_r","foot_l","foot_r"].filter(le=>d.has(le)).map(le=>{const de=d.get(le).bones,Ce=new C().setFromMatrixPosition(de[0].matrixWorld),ue=Math.max(...de.map(ce=>new C().setFromMatrixPosition(ce.matrixWorld).distanceTo(Ce)*1e3));return[le,{xyz:Ce.toArray(),parts:de.length,errorMm:ue}]})),Ne=new Set;for(const[le,de]of g)if((b.get(le)??0)>1e-4)for(const Ce of de.keys())Ne.add(Ce);const z=Object.fromEntries(["head","neck_01","eyeBall_l","eyeBall_r","upeyelid_l","loweyelid_l","iris_l","pupil_l","eyebrow01_r","lipup_m","lipdown_m","angulusoris_l","jaw_02","jaw_01"].filter(le=>d.has(le)).map(le=>{const de=d.get(le).pose;return[le,{position:de.p.toArray(),rotation:de.q.toArray(),scale:de.s.toArray()}]}));return{skirtJoints:x[y].tracks.filter(le=>le.drape).length,skirtDeviation:Math.max(0,...x[y].tracks.map(le=>le.drape?le.joint.body.q.angleTo(le.drape.q)*Ae.RAD2DEG:0)),animation:y,posture:ft(y),expression:w,time:S,faceTime:T,transition:_?.bridge??(_?"fade":null),frames:J.frames,fps:J.fps,tracks:J.tracks,drivenBones:x[y].tracks.length,expressionBones:x[w].tracks.length,blinkBones:x.LookAtBlink.tracks.length,blink:os(b.get("Eye_Close01_L")??0,0,1),blinking:ye&&Ye!==0,autoBlink:Ye===null,nextBlinkIn:Ye===null?Se-E:null,lookAt:{target:X.toArray(),eye:V.toArray(),head:U.toArray(),forward:ve.toArray(),shoe:G.toArray()},aimSources:Object.fromEntries(Object.entries(u).map(([le,de])=>[le,Object.values(de).map(Ce=>Ce.source)])),morphs:Object.fromEntries([...b].filter(([le,de])=>f.has(le)&&de>1e-4)),transforms:z,world:ge,shapeBones:Ne.size,animations:Object.keys(c),expressions:Object.keys(_h),clips:Object.fromEntries(Object.entries(l).map(([le,de])=>[le,{frames:de.frames,fps:de.fps,tracks:de.tracks,drivenBones:x[le].tracks.length,morphs:x[le].weights.length}]))}}return{actions:c,get id(){return y},get posture(){return ft(y)},get blending(){return _!==null},update:ze,reset:We,setAnimation:N,setExpression:R,setTouchLayers:H,setBlink:oe,setLookAt:q,focusShoe:Y,summary:_e}}const cu={id:"munin",name:"Munin",label:"雾宁",subtitle:"丝织工坊",defaultStockingsVisible:!0,defaultAnimation:"NaturalHugChest",views:{full:{pos:[.76,1,3.36],target:[0,.84,0]},face:{pos:[.18,1.54,.78],target:[0,1.48,0]},legs:{pos:[.46,.56,1.24],target:[0,.52,0]}},asset:"Munin",dir:"munin",parts:[{file:"body.glb",label:"Body"},{file:"face.glb",label:"Face"},{file:"hair01.glb",label:"Hair"},{file:"hat01.glb",label:"Hat"}],foot:{strategy:"closed",shellSlots:["Body01_B01","Body01_C"],shellTop:.24,cut:.175,scale:[.954,.91,.969],offset:[.007,.005,.001],toeRise:.005,skinGain:[1,.99,1],atlas:[.06,.932,.378,.932]},fabric:{material:"MI_MuninDefault_C_Body01_B02",underlayColor:14795441,bottom:.09,span:1,hemTop:.635,kneeY:.52,ankleY:.195,originalLight:!1,sheer:[.725,.999],originalReturn:[-.104,.57],detailTile:[25,8]}},lS={id:"alf",name:"Alf",label:"阿芙",subtitle:"丝织工坊",asset:"Alf",dir:"alf",parts:cu.parts.map(i=>({...i})),defaultStockingsVisible:!0,defaultAnimation:"IdleLoop_F",views:{full:{pos:[.68,.88,2.95],target:[0,.72,0]},face:{pos:[.16,1.32,.72],target:[0,1.28,0]},legs:{pos:[.42,.45,1.12],target:[0,.43,0]}},foot:{strategy:"continuation",shellSlots:["Body01_B01"],shellTop:.12,travel:.076,seatSampleMinY:.145},fabric:{cottonRibs:24,material:"MI_AlfDefault_C_Body01_B02",underlayColor:15255992,bottom:.02,span:.96,hemTop:.56,kneeY:.45,ankleY:.14,originalLight:!0,sheer:[.64,.94],detailTile:[24,12]}},lc=cu.parts,cS={strategy:"open",cut:.18,scale:[1,1,1],offset:[0,0,0],toeRise:0,skinGain:[1,1,1],atlas:[.5,.5,.5,.5]},hS={deriveTop:.97,bottom:.1,span:.92,hemTop:.72,kneeY:.618,ankleY:.18,originalLight:!1,sheer:[.65,.97],detailTile:[24,10]},go={munin:cu,alf:lS,ashley:{id:"ashley",name:"Ashley",asset:"Ashley",dir:"ashley",label:"厄什栗",subtitle:"丝织工坊",parts:lc,defaultAnimation:"IdleLoop_F",defaultStockingsVisible:!0,views:{full:{pos:[.72,1.05,3.59],target:[0,.91,0]},face:{pos:[.18,1.658,.87],target:[0,1.598,0]},legs:{pos:[.46,.57,2.05],target:[0,.53,0]}},foot:{strategy:"continuation",shellSlots:["Body01_A"],shellTop:.12,travel:.135,seatSampleMinY:.096},fabric:{material:"MI_AshleyAssistant_C_Socks01_A",underlayColor:14992824,bottom:0,span:.9,hemTop:.72,kneeY:.618,ankleY:.083,originalLight:!1,sheer:[.98,1],detailTile:[24,10],nativeTop:.89183}},faessy:{id:"faessy",name:"Faessy",asset:"Faessy",dir:"faessy",label:"菲斯",subtitle:"丝织工坊",parts:lc,defaultAnimation:"NaturalHugChest",defaultStockingsVisible:!0,views:{full:{pos:[.72,1,3.38],target:[0,.85,0]},face:{pos:[.16,1.59,.81],target:[0,1.53,0]},legs:{pos:[.44,.53,1.92],target:[0,.48,0]}},foot:{strategy:"continuation",shellSlots:["Body01_B01"],shellTop:.29,travel:.136,seatSampleMinY:.19},fabric:{material:"MI_FaessyDefault_C_Body01_B02",underlayColor:14927029,bottom:.04,span:.84,hemTop:.67,kneeY:.576,ankleY:.16,originalLight:!1,sheer:[.67,.98],detailTile:[25,9]}},rosy:{id:"rosy",name:"Rosy",asset:"Rosy",dir:"rosy",label:"红蔷薇",subtitle:"丝织工坊",parts:lc,defaultAnimation:"IdleLoop_F",defaultStockingsVisible:!1,views:{full:{pos:[.7,1.06,3.54],target:[0,.89,0]},face:{pos:[.19,1.61,.83],target:[0,1.55,0]},legs:{pos:[.48,.58,2.05],target:[0,.53,0]}},foot:{...cS,nativeFoot:!0,shellSlots:["Body01_A01"],shellTop:.225,travel:.201},fabric:{...hS,material:"MI_RosyDefault_C_LegHose",underlayColor:14729651}}};async function uS(i){try{const e=async()=>{const c=await Ns(`${i}materials.json`,{cache:"no-cache"});if(!c.ok)throw Error("materials.json "+c.status);return c.json()},n=(await e().catch(e)).materials??{},s=new gp,r=new Map,o=(c,l)=>{const u=`${l}|${c}`;let h=r.get(u);return h||(h=Ds(s,c).catch(()=>Ds(s,c)).then(d=>{d.flipY=!1,d.colorSpace=l==="matcap"||l==="emissive"?Ut:Ti;const f=l==="detailNormal"||l==="jitter1"||l==="jitter2"||l==="hairLine";return d.wrapS=f?Pi:Xn,d.wrapT=f?Pi:Xn,d.anisotropy=4,d.needsUpdate=!0,d}).catch(d=>(console.warn("材质贴图重试失败",l,c,d),null)),r.set(u,h)),h},a={};return await Promise.all(Object.entries(n).map(async([c,l])=>{const u={};await Promise.all(Object.entries(l.textures??{}).map(async([h,d])=>{typeof d=="string"&&(u[h]=await o(d,h))})),a[c]={params:l.params,textures:u}})),a}catch(e){return console.warn("materials.json 载入失败，退回默认风格化参数",e),{}}}async function dS(i,e,t="./models/"){const n=new wo,s=`${t}${i.dir}/`,[r,o,a]=await Promise.all([Promise.all(i.parts.map(I=>Ds(n,s+I.file))),uS(s),nS(s)]),c=new Ai;c.name=`Rig_${i.id}`;const l=[],u=new Map,h=[],d=[],f=[];let g=null,v=null;r.forEach((I,O)=>{const ie=i.parts[O].label;c.add(I.scene),I.scene.traverse(me=>{if(me.isBone){const Z=me;u.has(Z.name)||u.set(Z.name,[]),u.get(Z.name).push(Z),Z.name==="head"&&ie==="Face"&&(v=Z)}else if(me.isSkinnedMesh){const Z=me;Z.frustumCulled=!1,Z.castShadow=!0;const $=Z.material,Te=_b($.name,i.fabric.material);if(/^MI_(Munin|Alf)Default_C_Body01_B01$/.test($.name)&&($.alphaTest=.5),$.name==="MI_AlfDefault_C_Body01_B03"&&($.alphaTest=.33,$.side=Wn),$.name==="MI_AshleyAssistant_C_Body01_B"&&($.side=ei),Te==="glass"&&i.id==="alf"){const Ge=$.name.endsWith("Duct01_A");Z.renderOrder=Ge?1:2,$.transparent=!0,$.depthWrite=!1,$.alphaTest=0,$.opacity=Ge?.84:.22,$.color.set(Ge?16757402:16641262),Ge&&($.emissive.set(16629176),$.emissiveIntensity=.22)}Z.receiveShadow=Te==="cloth"||Te==="metal"||Te==="skin",Te==="cornea"?($.transparent=!0,$.depthWrite=!1,$.blending=so,$.opacity=.25):Te==="lashShadow"&&($.transparent=!0,$.depthWrite=!1,$.blending=Da,$.premultipliedAlpha=!0,$.opacity=.29),Te==="glass"&&(Z.castShadow=!1),$.transparent&&i.id!=="alf"&&i.id!=="munin"&&(Z.castShadow=!1,$.depthWrite=!1),(Te==="cornea"||Te==="lashShadow"||Te==="irisRing")&&(Z.castShadow=!1,Z.renderOrder=Te==="cornea"?4:Te==="lashShadow"?3:2);const k=o[$.name],Se=Te==="cloth"||Te==="metal"||Te==="stockings"||Te==="glass"?ef($,Te,k):su($,Te,k);let Re=null;const we=!$.transparent&&!($.alphaTest>0),Ye=!$.transparent&&$.alphaTest>0;if(!(Te==="face"||Te==="eye"||Te==="irisRing"||Te==="cornea"||Te==="lashShadow"||Te==="glass"||Te==="stockings")&&(we||Ye))if(we){const Ge=Te==="hair"?.0011:Te==="metal"?.001:Te==="skin"?.0011:.0013,gt=Te==="skin"?6044732:Te==="hair"?3091006:1972260;Re=tf(Z,Ge,{map:$.map??null,color:gt})}else Re=tf(Z,9e-4,{map:$.map??null,alphaTest:$.alphaTest,color:1775138});l.push({mesh:Z,pbr:$,toon:Se,outline:Re,kind:Te,part:ie}),Te==="hair"&&(h.push(Z),Z.layers.enable(1)),ie==="Hat"&&(d.push(Z),Z.layers.enable(2)),Te==="face"&&f.push(Z),$.name===i.fabric.material&&(g=Z)}})});let m;if(i.id==="faessy"){const I=l.find(ie=>ie.pbr.name===i.fabric.material).mesh,O=l.find(ie=>ie.part==="Body"&&ie.pbr.name.endsWith("_Skin01_A")).mesh;m=$b(I.geometry,O),Yb(I.geometry,O.geometry)}let p;if(i.fabric.deriveTop){const I=l.find(me=>me.part==="Body"&&me.pbr.name.endsWith("_Skin01_A"));p=Zb(I.mesh,i.fabric.material,i.fabric.deriveTop,i.id==="rosy");const{mesh:O,material:ie}=p;l.push({mesh:O,pbr:ie,toon:ef(ie,"stockings",o[ie.name]),outline:null,kind:"stockings",part:"Body"}),g=O}if(!g)throw new Error(`${i.name}：未找到丝袜网格（${i.fabric.material}）`);v||(v=u.get("head")?.[0]??null);const x=aS(a,u,l.map(I=>I.mesh),f.find(I=>/_Face01_A$/.test(I.material.name))??f[0],i.id);x.setAnimation(i.defaultAnimation,!0);const b=new je,y=new C,w=new C,S=new C,T=new C,E=new C;let _=0;for(const I of u.values())_+=I.length;const M=new Qb(u,l.map(I=>I.mesh),h,i.id==="rosy"),A=i.id==="ashley"?Jb(l.find(I=>I.pbr.name==="MI_AshleyAssistant_C_Body01_B").mesh,u):void 0,P=new tS(u,g),L=new QM(g,i.foot.shellSlots.flatMap(I=>l.filter(O=>O.part==="Body"&&O.pbr.name.endsWith("_"+I)).map(O=>O.mesh)),i,p?.useOriginal,i.foot.strategy!=="assembled"&&i.foot.nativeFoot?p?.original:void 0,m);let F=!0;const B=()=>{(x.blending||i.id==="ashley"&&x.posture!=="sit")&&L.placeSupport(c,e)},H=(I,O=!0)=>{x.focusShoe(L.liftedSide,L.gaze,L.progress),x.update(O?I:0),P.apply(I),L.poseFeet(P,x.posture,c),M.apply(I),c.updateMatrixWorld(!0),B(),x.posture!=="stand"&&A?.(),v&&(b.copy(v.matrixWorld),y.setFromMatrixColumn(b,2).normalize(),w.setFromMatrixColumn(b,1).normalize(),S.setFromMatrixColumn(b,0).normalize(),T.crossVectors(w,y),S.dot(T)<0&&S.negate(),v.getWorldPosition(E),Be.headForward.value.copy(y),Be.headRight.value.copy(w),Be.headUp.value.copy(S),Be.headOrigin.value.copy(E))};function V(){const I=c.matrixWorld.clone().invert(),O=Se=>new C().setFromMatrixPosition(u.get(Se)[0].matrixWorld).applyMatrix4(I),ie=O("pelvis"),me=O("head"),Z=["thigh_l","thigh_r"].map(O),$=["calf_l","calf_r"].map(O),Te=["foot_l","foot_r"].map(O),k=[ie,...["spine_01","spine_02","spine_03"].map(O)];let ke=1/0;if(x.posture==="sit"||i.id==="munin"&&x.id==="LieLapPillow"){const Se=new C;for(const{mesh:Re,pbr:we}of l){if(i.id==="rosy"&&!i.foot.shellSlots.some(Ge=>we.name.endsWith("_"+Ge)))continue;const Ye=Re.geometry.attributes.position,ye=new je().multiplyMatrices(I,Re.matrixWorld);for(let Ge=0;Ge<Ye.count;Ge++)Ye.getY(Ge)<.08&&(ke=Math.min(ke,Re.getVertexPosition(Ge,Se).applyMatrix4(ye).y))}}return{pelvis:ie,head:me,thighs:Z,knees:$,feet:Te,torso:k,soleY:ke}}let U;const X=i.foot.strategy!=="continuation"?[]:l.flatMap(({mesh:I,part:O,pbr:ie})=>{if(O!=="Body"||!/_(?:Skin01_A|Body01_B01|Socks01_A_Waist)$/.test(ie.name))return[];const{position:me,skinIndex:Z,skinWeight:$}=I.geometry.attributes,Te=I.skeleton.bones.map(ke=>/^(?:pelvis|thigh_|dyn_body_thigh)/.test(ke.name)),k=[];for(let ke=0;ke<me.count;ke++){if(me.getY(ke)<.77||me.getY(ke)>1.055)continue;let Se=0;for(let Re=0;Re<4;Re++)Te[Z.getComponent(ke,Re)]&&(Se+=$.getComponent(ke,Re));Se>.45&&k.push(ke)}return[{mesh:I,indices:k}]});function G(){const I=new C,O=[],ie=ne.stockings,me=ie.geometry.attributes.position,Z="seatSampleMinY"in i.foot?i.foot.seatSampleMinY:i.foot.cut;for(let $=0;$<me.count;$++)me.getY($)<Z||me.getY($)>i.fabric.kneeY+.59||(ie.getVertexPosition($,I).applyMatrix4(ie.matrixWorld),O.push(I.clone()));for(const{mesh:$,indices:Te}of X)for(const k of Te)O.push($.getVertexPosition(k,I).applyMatrix4($.matrixWorld).clone());return O}function Y(I,O,ie){const me=G(),Z=Math.min(...O.map(we=>we.z-I.z))-.085;let $=Ae.clamp(Z,.065,.175);const Te=i.id==="alf"?.285:.334;let k=I.y-.09;for(let we=0;we<2;we++){let Ye=1/0;for(const ye of me){const Ge=ye.z-I.z;Math.abs(ye.x-I.x)>Te||Ge>$+.006||Ge<-.231||ye.y>I.y-.215&&ye.y<I.y+.025&&(Ye=Math.min(Ye,ye.y))}Number.isFinite(Ye)&&(k=Ye-.004);for(const ye of me)Math.abs(ye.x-I.x)>Te||ye.y>=k-.006||ye.z<=I.z||(ye.y>k-.152?$=Math.min($,ye.z-I.z-.022):ye.y>k-.45&&($=Math.min($,ye.z-I.z+.043)));$=Math.max(.043,$)}const ke=i.id==="alf"&&x.id==="SitLoop"?.006:.002,Se=Ae.clamp(k-ie+ke,.34,.665),Re=(.225+$)*.5;return c.position.set(-I.x,Se-k,Re-$-I.z),{height:Se,radiusZ:Re,radiusX:Te,front:$}}let te;const re=.08,he=i.id==="faessy"||i.id==="rosy"?l.find(I=>I.part==="Body"&&I.pbr.name.endsWith("_Skin01_A")):void 0,ne={root:c,meshes:l.map(I=>I.mesh),hairMeshes:h,hatMeshes:d,faceMeshes:f,stockings:g,stockingsLook:o[i.fabric.material],nativeLeg:he?.mesh,bindSkin(I){if(!he)return;const O=i.id==="faessy"?"upper":"sandal";for(const ie of[he.pbr,he.toon])Zi(ie,"native-"+O,me=>zp(me,I,O,L.sandal)),ie.needsUpdate=!0},parts:i.parts.map(I=>I.label),boneCount:_,def:i,renderMode:"toon",outlineCount:l.filter(I=>I.outline).length,animation:x,cloth:M,legs:P,footwear:L,setOutlinesVisible(I){F=I;for(const O of l)O.outline&&(O.outline.visible=I&&ne.renderMode==="toon"&&O.mesh.visible)},updatePose:H,ground(){if(A&&x.posture==="squat")return H(0,!1);L.ground(c),B()},capturePosture(){for(const I of ne.meshes)I.boundingSphere&&I.computeBoundingSphere(),I.boundingBox&&I.computeBoundingBox();te=x.posture==="stand"?void 0:V()},get seat(){return U},get minSofaHeight(){return!te||i.id!=="munin"||x.id!=="LieLapPillow"?0:Math.min(...te.torso.map(I=>I.y))-te.soleY-re+.002},seatAudit(){if(!U)return null;const{height:I,radiusX:O,radiusZ:ie}=U,me=G();let Z=1/0,$=0;for(const{x:Te,y:k,z:ke}of me){const Se=Math.hypot(Te/O,ke/ie);Se<.9&&k>I-.055&&(Z=Math.min(Z,k-I));const Re=k>=I*.788?1:k>=I*.68?.943:0;k<I&&Se<Re&&($=Math.max($,Math.min(I-k,(Re-Se)*ie)))}return{gapMm:Z*1e3,legDepthMm:$*1e3,samples:me.length}},fitProp(I){if(U=void 0,c.position.set(0,0,0),c.rotation.y=0,c.updateMatrixWorld(!0),!te)return H(0),new C;const{pelvis:O,head:ie,thighs:me,knees:Z,feet:$,torso:Te,soleY:k}=te;if(I&&x.posture==="sit")U=Y(O,Z,k);else if(I&&x.posture==="lie"){const Se=ie.clone().sub($[0].clone().lerp($[1],.5)),Re=Math.hypot(Se.x,Se.z)>Math.abs(Se.y);if(Re)c.rotation.y=Math.atan2(Se.z,Se.x);else{const ye=Z[0].clone().lerp(Z[1],.5).sub(O);c.rotation.y=-Math.atan2(ye.x,ye.z)}const Ye=new Qt().setFromPoints([ie,...Te,...me,...Z,...$].map(ye=>ye.clone().applyQuaternion(c.quaternion))).getCenter(new C);if(c.position.set(-Ye.x,I.seatY+re-Math.min(...Te.map(ye=>ye.y)),.09*I.size[2]-Ye.z),!Re){const ye=O.clone().applyQuaternion(c.quaternion);c.position.z=.18*I.size[2]-ye.z}}const ke=a.library.clips[x.id].minimumSoleY;return(L.assembled||i.id==="ashley"&&x.posture==="sit")&&ke!==void 0&&(c.position.y=Math.max(c.position.y,e-ke)),H(0),c.localToWorld(O.clone().lerp(ie,.42))},resetPose(){x.reset(),H(0)},setRenderMode(I){ne.renderMode=I;for(const O of l)O.mesh.material=I==="toon"?O.toon:O.pbr,O.mesh.visible=I==="pbr"||O.pbr.name!=="MI_MuninDefault_C_Equip01_A"&&!O.pbr.name.startsWith("MI_RosyDefault_C_Pistol02_"),O.outline&&(O.outline.visible=F&&I==="toon"&&O.mesh.visible);L.setRenderMode(I)},dispose(){L.dispose(),M.dispose(),P.dispose();const I=new Set,O=new Set,ie=new Set;for(const Z of Object.values(o))for(const $ of Object.values(Z.textures??{}))$&&ie.add($);for(const Z of l){I.add(Z.mesh.geometry),O.add(Z.mesh.skeleton);for(const $ of Object.values(Z.pbr))$ instanceof qt&&ie.add($);Z.pbr.dispose(),Z.toon.dispose(),Z.outline&&(Z.outline.removeFromParent(),Z.outline.material.dispose())}for(const Z of I)Z.dispose();for(const Z of O)Z.dispose();const me=new Set;for(const Z of ie)typeof ImageBitmap<"u"&&Z.image instanceof ImageBitmap&&me.add(Z.image),Z.dispose();for(const Z of me)Z.close();c.removeFromParent(),c.clear()}};return ne.setRenderMode("toon"),ne.updatePose(0),ne}const fS=["KeyA","KeyD","KeyW","KeyS","KeyQ","KeyE","ShiftLeft","ShiftRight"],gf=i=>i instanceof HTMLElement&&(i.isContentEditable||!!i.closest("input, select, textarea, [role=textbox]"));class pS{constructor(e,t,n,s,r){this.camera=e,this.controls=t,this.available=n,this.interrupt=s,this.markMoved=r,t.enablePan=!0,t.screenSpacePanning=!0,this.setClassic(!1),t.panSpeed=.94,t.zoomToCursor=!0,t.minDistance=.105,t.maxDistance=7.5,t.minPolarAngle=.035,t.maxPolarAngle=Math.PI-.045,this.button.onclick=()=>this.set(!this.active),t.addEventListener("start",()=>{this.available()&&this.markMoved()});const o=()=>this.held.clear();window.addEventListener("blur",o),document.addEventListener("visibilitychange",o),document.addEventListener("focusin",a=>{gf(a.target)&&o()}),t.domElement?.addEventListener("mousedown",a=>{!this.classic&&a.button===1&&a.preventDefault()}),t.domElement?.addEventListener("auxclick",a=>{!this.classic&&a.button===1&&a.preventDefault()}),window.addEventListener("keyup",a=>this.held.delete(a.code)),window.addEventListener("keydown",a=>{if(!(a.isComposing||a.ctrlKey||a.metaKey||a.altKey||gf(a.target)||!this.available())){if(!a.repeat&&a.code==="KeyC"&&this.set(!this.active),a.code==="Escape"){this.set(!1);return}if(!(!this.active&&(this.classic||a.code==="KeyQ"||a.code==="KeyE"))&&fS.includes(a.code)){if(a.code.startsWith("Shift")){this.held.add(a.code);return}a.preventDefault(),this.interrupt(),this.held.add(a.code)}}})}camera;controls;available;interrupt;markMoved;active=!1;held=new Set;classic=!1;delta=new C;button=document.querySelector("#btn-view-free");setClassic(e){this.classic=e,this.held.clear(),this.controls.mouseButtons.MIDDLE=e?qi.DOLLY:qi.PAN,this.controls.mouseButtons.RIGHT=e?qi.PAN:null,document.querySelector(".hint.standard").textContent=e?"右键平移　·　滚轮缩放　·　拖动鞋子或织物":"中键平移　·　滚轮缩放　·　WASD 移动",document.querySelector("#pan-help").textContent=e?"拖动空白处旋转，右键或 Shift 加左键平移。滚轮向光标位置缩放，双指可缩放和平移。":"拖动空白处旋转，按住中键或 Shift 加左键平移。W/S 前后移动，A/D 横移。滚轮缩放，双指可缩放和平移。",document.querySelector("#press-help").hidden=e}set(e){this.active=e,this.held.clear(),this.button.setAttribute("aria-pressed",String(e)),document.body.classList.toggle("camera-mode",e),e&&this.available()&&(this.interrupt(),this.markMoved())}tick(e){if(!this.held.size)return;if(!this.available()){this.held.clear();return}if(!this.active&&this.classic)return;const t=r=>Number(this.held.has(r));if(this.delta.set(t("KeyD")-t("KeyA"),t("KeyE")-t("KeyQ"),t("KeyS")-t("KeyW")),!this.delta.lengthSq())return;const n=t("ShiftLeft")||t("ShiftRight"),s=this.classic?Math.max(.19,Math.min(this.controls.getDistance(),3)):Math.max(.14,Math.min(this.controls.getDistance()/this.camera.zoom,3));this.delta.normalize().applyQuaternion(this.camera.quaternion).multiplyScalar(e*s*(n?1.45:.48)),this.camera.position.add(this.delta),this.controls.target.add(this.delta),this.markMoved()}}const cr=C;function mS(i,e){const{point:t,normal:n,tangent:s,radius:r,depth:o}=e,a=i.x-t.x,c=i.y-t.y,l=i.z-t.z,u=a*s.x+c*s.y+l*s.z,h=a*n.x+c*n.y+l*n.z,d=(a*a+c*c+l*l-.36*u*u+1.5*h*h)/(r*r);return o*((1+.95*d)*Math.exp(-2.6*d)-.4*d*Math.exp(-1.05*d))}function tm(i,e,t,n){const{position:s,normal:r}=i.geometry.attributes;if(n.fromBufferAttribute(s,e),t&&Math.abs(n.y-.836)<.021){const o=.0031*(1-Ae.smoothstep(Math.abs(n.y-.836),.002,.016));n.x+=r.getX(e)*o,n.z+=r.getZ(e)*o}return i.applyBoneTransform(e,n)}function gS(i,e){const t=i.attributes.aRestPos??i.attributes.position,n=[],s=[],r=[],o=new Map,a=[],c=new Map,l=new Set,u=.084**2,h=new cr;for(let x=0;x<t.count;x++)s.push(h.fromBufferAttribute(t,x).distanceToSquared(e));const d=x=>n[x]??=new cr().fromBufferAttribute(t,x);function f(x,b){const y=Math.min(x,b)*16777216+Math.max(x,b),w=o.get(y);if(w!==void 0)return w;const S=Math.min(s[x],s[b]);if(S>u)return-1;const T=.0023+.21*Math.max(0,Math.sqrt(S)-.026);if(d(x).distanceToSquared(d(b))<=T*T)return-1;const E=s.length;return n[E]=d(x).clone().lerp(d(b),.5),s.push(n[E].distanceToSquared(e)),r.push([x,b]),o.set(y,E),E}function g(x,b,y){let w=[x,b,y];for(let S=0;w.length&&S<7;S++){const T=[];for(let E=0;E<w.length;E+=3){let _=w[E],M=w[E+1],A=w[E+2],P=f(_,M),L=f(M,A),F=f(A,_);if(P<0&&L<0&&F<0){a.push(_,M,A);continue}if(P>=0&&L>=0&&F>=0){T.push(_,P,F,P,M,L,F,L,A,P,L,F);continue}L>=0&&P<0?([_,M,A]=[M,A,_],[P,L]=[L,F]):F>=0&&L<0&&([_,M,A]=[A,_,M],[P,L]=[F,P]),L<0?T.push(_,P,A,P,M,A):(T.push(P,M,L),d(_).distanceToSquared(d(L))<d(A).distanceToSquared(d(P))?T.push(_,P,L,_,L,A):T.push(_,P,A,P,L,A))}w=T}for(const S of w)a.push(S)}const{index:v,drawRange:m}=i,p=Math.min(v.count,m.start+m.count);for(let x=m.start;x<p;x+=3){const b=v.getX(x),y=v.getX(x+1),w=v.getX(x+2);if(Math.min(s[b],s[y],s[w])>u){a.push(b,y,w);continue}for(const T of[b,y,w])d(T),l.add(T);const S=a.length;g(b,y,w),c.set(x/3,[S,a.length])}if(l.size)return{pos:n,edges:r,indices:a,spans:c,corners:l,base:t.count}}function vS(i,e){const t=new Ht,{base:n,edges:s,indices:r}=e,o=[];for(const[u,h]of Object.entries(i.attributes)){const d=h.itemSize,f=new it((n+s.length)*d,d),g="data"in h?h.data:h;let v=-1;const m=()=>{if(g.version!==v){if(v=g.version,!("data"in h)&&!h.normalized)f.array.set(h.array);else for(let p=0;p<n;p++)for(let x=0;x<d;x++)f.setComponent(p,x,h.getComponent(p,x));for(let p=0;p<s.length;p++){const[x,b]=s[p];for(let y=0;y<d;y++)f.setComponent(n+p,y,(f.getComponent(x,y)+f.getComponent(b,y))*.5)}f.needsUpdate=!0}};m(),(u==="position"||u==="normal")&&o.push(m),t.setAttribute(u,f)}const{skinIndex:a,skinWeight:c}=t.attributes;for(let u=0;u<s.length;u++){const h=new Map;for(const g of s[u])for(let v=0;v<4;v++){const m=a.getComponent(g,v),p=c.getComponent(g,v);p>0&&h.set(m,(h.get(m)??0)+p)}const d=[...h].sort((g,v)=>v[1]-g[1]).slice(0,4),f=d.reduce((g,v)=>g+v[1],0)||1;for(let g=0;g<4;g++)a.setComponent(n+u,g,d[g]?.[0]??0),c.setComponent(n+u,g,(d[g]?.[1]??0)/f)}t.setIndex(r),t.setDrawRange(0,r.length);const l=new it((n+s.length)*4,4).setUsage(Ls);return t.setAttribute("aPressPose",l),{g:t,posed:l,dynamic:o}}class hu{constructor(e,t){this.mesh=e,this.patch=t,this.source=e.geometry,this.render=vS(this.source,t),this.depth=new Float32Array(t.base+t.edges.length);for(const n of t.corners)this.points[n]=new cr;for(let n=0;n<t.edges.length;n++)this.points[t.base+n]=new cr}mesh;patch;source;render;points=[];direction=new cr;depth;inverse=new et;static create(e,t){const n=gS(e.geometry,t);if(n)return new hu(e,n)}get added(){return this.patch.edges.length}show(e){this.mesh.geometry=e?this.render.g:this.source}dispose(){this.mesh.geometry===this.render.g&&this.show(!1),this.render.g.dispose()}update(e,t,n){const{corners:s,edges:r,base:o,pos:a}=this.patch,c=this.points,{posed:l,dynamic:u}=this.render;for(const f of u)f();const h=this.direction.copy(t).applyMatrix3(this.inverse.setFromMatrix4(this.mesh.matrixWorld).invert()),d=f=>{const g=c[f],v=this.depth[f]=mS(a[f],e);l.setXYZW(f,g.x-h.x*v,g.y-h.y*v,g.z-h.z*v,-1)};for(const f of s)tm(this.mesh,f,n,c[f]),d(f);for(let f=0;f<r.length;f++){const[g,v]=r[f];c[o+f].copy(c[g]).lerp(c[v],.5),d(o+f)}l.needsUpdate=!0}at(e,t){const{pos:n,indices:s,spans:r}=this.patch,o=r.get(e);if(!o)return;const a=new cr;for(let c=o[0];c<o[1];c+=3){const l=s[c],u=s[c+1],h=s[c+2];if(bn.getBarycoord(t,n[l],n[u],n[h],a)&&Math.min(a.x,a.y,a.z)>-1e-4)return this.depth[l]*a.x+this.depth[u]*a.y+this.depth[h]*a.z}}}const ui=C;function nm(i,e){return[e.backing,i.footwear.exposedFoot,i.nativeLeg].filter(t=>!!t?.visible)}function uu(i,e,t,n=!0){if(e.def.id==="ashley"||e.footwear.stockingsVisible||e.footwear.needsPose)return;const s=nm(e,t),r=i.intersectObjects(s,!1)[0];if(!r?.face||!r.barycoord)return;const o=r.barycoord,a=r.object,c=[r.face.a,r.face.b,r.face.c],l=a.geometry.attributes,u=g=>{const v=new ui,m=new ui;return c.forEach((p,x)=>m.addScaledVector(v.fromBufferAttribute(g,p),o.getComponent(x))),m},h=u(l.aRestPos??l.position);if(a===e.nativeLeg&&(h.y>.953||e.def.id==="faessy"&&h.y<.833))return;if(n){const g=e.meshes.filter(m=>m.visible&&!s.includes(m)),v=i.intersectObjects(g,!1)[0];if(v&&v.distance+5e-4<r.distance)return}const d=a===e.footwear.exposedFoot||a===e.nativeLeg&&"cut"in e.def.foot&&h.y<e.def.foot.cut,f=u(l.aRestNormal??l.normal).normalize();return{mesh:a,ids:c,weights:o,point:h,normal:f,face:r.faceIndex,distance:r.distance,foot:d,world:r.point}}class yS{pointerId=null;anchor;subject;layer;t=0;releaseAt=0;depth=0;contactDepth=0;speed=0;input=.5;radius=.022;centre=new ui;patches=[];count=0;reduced=!1;world=new ui;get held(){return this.pointerId!==null}get active(){return!!this.anchor}begin(e,t,n,s){this.cancel(),this.count++,this.subject=n,this.layer=s,this.anchor=t,this.world.copy(t.world),this.radius=t.foot?.015:.022,this.pointerId=e.pointerId,this.t=0,this.input=e.pressure||.5,this.releaseAt=1/0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches}move(e,t){if(!this.subject||!this.anchor||!this.layer)return;const n=uu(e,this.subject,this.layer);n&&n.point.x*this.anchor.point.x>0&&n.point.distanceTo(this.anchor.point)<.112&&(this.anchor=n,this.input=t.pressure||.5)}release(){this.pointerId=null,this.releaseAt=Math.max(this.t,.165)}cancel(){for(const e of this.patches)e.dispose();this.patches.length=0,this.layer&&(this.layer.uniforms.uContactPoint.value.set(0,0,0,0),this.layer.uniforms.uContactNormal.value.set(0,0,0,0),this.layer.uniforms.uContactAxis.value.set(0,0,0,0)),this.anchor&&this.subject?.footwear.hand?.hide(),this.anchor=this.subject=this.layer=void 0,this.pointerId=null,this.depth=this.speed=this.contactDepth=0}tick(e,t){const n=this.anchor,s=this.subject,r=this.layer;if(!n||!s||!r)return;const{mesh:o,ids:a,weights:c,point:l,normal:u,foot:h}=n;this.t+=e;const d=this.t-this.releaseAt;if(d>.33||s.footwear.stockingsVisible||s.footwear.needsPose)return this.cancel();if(!this.patches.length||l.distanceToSquared(this.centre)>.013**2){for(const P of this.patches)P.dispose();this.patches.length=0,this.centre.copy(l);for(const P of nm(s,r)){const L=hu.create(P,this.centre);L&&this.patches.push(L)}}const f=Ae.smoothstep,g=(h?.0029:.0058)*(.76+.48*this.input);this.radius=Ae.damp(this.radius,h?.015:.022,28,e);const v=this.reduced?+(d<0):f(this.t,0,.065)*(1-f(d,0,.14)),m=d<0?g*(this.reduced?1:f(this.t,.048,.102)):0,p=d<0?62:29;if(this.reduced)this.depth=m;else for(let P=e;P>0;P-=1/180){const L=Math.min(P,.005555555555555556);this.speed+=((m-this.depth)*p*p-2*p*this.speed)*L,this.depth=Math.max(0,this.depth+this.speed*L)}const x=r.uniforms.uFaessySeam.value<-.5,b=new ui(0,1,0).projectOnPlane(u);b.lengthSq()<.01&&b.set(1,0,0).projectOnPlane(u),b.normalize();const y=new ui,w=new ui,S=new ui,T=new ui;this.world.setScalar(0),a.forEach((P,L)=>{const F=c.getComponent(L);tm(o,P,x,T).applyMatrix4(o.matrixWorld),this.world.addScaledVector(T,F),o.getVertexPosition(P,T).applyMatrix4(o.matrixWorld);const B=H=>(S.fromBufferAttribute(o.geometry.attributes.position,P).add(H),o.applyBoneTransform(P,S).applyMatrix4(o.matrixWorld).sub(T));y.addScaledVector(B(u),F),w.addScaledVector(B(b),F)}),y.normalize(),w.projectOnPlane(y).normalize();const E=Yp(t,this.world,y),_=new ui().crossVectors(u,b).multiplyScalar(E.dot(new ui().crossVectors(y,w))).addScaledVector(b,E.dot(w)).normalize(),M={point:l,normal:u,tangent:_,radius:this.radius,depth:this.depth};this.contactDepth=0;for(const P of this.patches)P.update(M,y,x),P.mesh===o&&(this.contactDepth=P.at(n.face,l)??0);this.world.addScaledVector(y,-this.contactDepth);const A=f(v,.75,1)*Math.min(1,this.contactDepth/g);r.uniforms.uContactPoint.value.set(l.x,l.y,l.z,this.depth),r.uniforms.uContactNormal.value.set(u.x,u.y,u.z,this.radius),r.uniforms.uContactAxis.value.set(_.x,_.y,_.z,A),v>0?s.footwear.hand?.point(s.root,s.renderMode,this.world,y,t,v,A):s.footwear.hand?.hide()}draw(e){if(!this.patches.length)return e();try{for(const t of this.patches)t.show(!0);e()}finally{for(const t of this.patches)t.show(!1)}}state(){return{active:this.active,held:this.held,count:this.count,foot:this.anchor?.foot??!1,refinedVertices:this.patches.reduce((e,t)=>e+t.added,0),depthMm:this.depth*1e3,interpolatedMm:this.contactDepth*1e3,contact:this.active?this.world.toArray():null}}}const vf={grab:135,stretchHigh:65,tear:0,hemSlide:0,shoeDrag:135,shoeHeel:65,shoeOff:0,cloth:0,repair:0},xS=i=>typeof i=="string"&&/^[^/\\\x00-\x1f]+\.(wav|ogg|mp3)$/i.test(i);class _S{constructor(e,t){this.character=e,this.changed=t;try{this.enabled=localStorage.getItem("silk.voice.on")==="1";const n=localStorage.getItem("silk.voice.volume");n&&Number.isFinite(Number(n))&&(this.level=Math.min(1,Math.max(0,Number(n))))}catch{}Ns("./voices/manifest.json",{cache:"no-cache"}).then(n=>n.ok?n.json():{}).then(n=>{for(const[s,r]of Object.entries(n??{})){if(s.startsWith("_")||!r||typeof r!="object")continue;const o={},a=n._sources?.[s];typeof a=="string"&&this.sources.set(s,a);const c=n._labels?.[s];c&&typeof c=="object"&&this.labels.set(s,c);for(const l of Object.keys(vf)){const u=r[l];Array.isArray(u)&&(o[l]=[...new Set(u.filter(xS))])}this.banks.set(s,o)}this.changed()}).catch(()=>{})}character;changed;enabled=!1;level=.35;sources=new Map;labels=new Map;banks=new Map;player;releaseSource;timer;afterPlayback;lastAt=-1/0;lastFile="";lastEvent=null;variants=new Map;previewIndex=0;count=0;errors=0;clips(){const e=this.character(),t=e&&this.banks.get(e);return t?[...new Set(Object.values(t).flat())]:[]}clipLabel(e){const t=this.character(),n=t&&this.labels.get(t)?.[e];return typeof n=="string"&&n.trim()?n:e.replace(/\.[^.]+$/,"")}state(){return{voiceVolume:this.level,voiceSource:this.sources.get(this.character())??"",voiceEnabled:this.enabled,voiceCount:this.count,voiceClips:this.clips().length,voiceFile:this.lastFile,voiceEvent:this.lastEvent,voiceErrors:this.errors,voicePlaying:!!this.player&&!this.player.paused,voicePending:this.timer!==void 0||!!this.afterPlayback}}setEnabled(e){this.enabled=e;try{localStorage.setItem("silk.voice.on",e?"1":"0")}catch{}e||this.stop(),this.changed()}setVolume(e){if(!Number.isFinite(e))return;const t=this.level=Math.min(1,Math.max(0,e));try{localStorage.setItem("silk.voice.volume",String(t))}catch{}t?this.player&&(this.player.volume=t):this.stop(),this.changed()}cancelTimer(){window.clearTimeout(this.timer),this.timer=void 0,this.afterPlayback=void 0}stop(){this.cancelTimer(),this.lastAt=-1/0;const e=this.player;this.player=void 0,e?.pause(),this.releaseSource?.(),this.releaseSource=void 0}clear(){this.stop(),this.lastEvent=null,this.lastFile="",this.variants.clear(),this.previewIndex=0}start(e,t,n){const s=wm("./voices/"+e+"/"+encodeURIComponent(n));this.releaseSource=s.dispose;const r=this.player=new Audio(s.url);r.volume=this.level,this.lastAt=performance.now();const o=()=>{if(this.player!==r)return;this.player=void 0,this.releaseSource?.(),this.releaseSource=void 0;const a=this.afterPlayback;this.afterPlayback=void 0,a?.()};r.onended=o,r.play().then(()=>{this.player===r&&(this.lastFile=n,this.lastEvent=t,this.count++)}).catch(()=>{this.player===r&&(this.lastAt=-1/0,this.errors++,o())})}preview(e){const t=this.character(),n=this.clips();if(!t||!n.length||!this.enabled||!this.level)return;this.stop();const s=e??this.previewIndex%n.length;if(!(!Number.isInteger(s)||!n[s]))return this.previewIndex=s+1,this.start(t,"preview",n[s]),{index:s+1,total:n.length}}trigger(e){const t=this.character();if(!t||!this.enabled||!this.level)return;const n=this.banks.get(t)?.[e];if(!n?.length)return;this.cancelTimer();const s=()=>{if(this.timer=void 0,!this.enabled||!this.level||this.character()!==t)return;if(this.player){e==="repair"&&(this.afterPlayback=s);return}const o=e==="repair"?0:e==="tear"||e==="shoeOff"?780:1350;if(performance.now()-this.lastAt<o)return;let a=(this.variants.get(e)??0)%n.length;n.length>1&&n[a]===this.lastFile&&(a=(a+1)%n.length),this.variants.set(e,a+1),this.start(t,e,n[a])},r=e==="repair"&&this.player?Math.max(0,940-(performance.now()-this.lastAt)):vf[e];r>0?this.timer=window.setTimeout(s,r):s()}}const yf={grab:["Shy",1.2],stretchHigh:["Worry",1.4],tear:["Pain",.75],hemSlide:["ShySP01",1.5],shoeDrag:["Shy",1],shoeHeel:["ShySP01",1.4],shoeOff:["ShySP01",2],cloth:["Surprise01",1.1],repair:["Smile01",1.6]},xf=i=>i<=0?0:i>=1?1:i*i*(3-2*i);class bS{constructor(e,t){this.rig=e,this.voice=new _S(()=>e()?.def.id,t)}rig;enabled=!0;voice;lastEvent=null;activeExpression=null;follow=null;angry=!1;started=0;hold=0;releaseAt=1/0;releaseDuration=.52;layers=[];previous=[];state(){const{enabled:e,activeExpression:t,lastEvent:n}=this,s=this.layers.reduce((r,o)=>r+o.weight,0);return{enabled:e,activeExpression:t,lastEvent:n,expressionWeight:s,fading:t!==null&&performance.now()/1e3>=this.releaseAt,...this.voice.state()}}setEnabled(e){this.enabled=e,e||this.stopFace()}trigger(e){if(!Object.hasOwn(yf,e)||!this.rig())return;const t=performance.now()/1e3;if(this.activeExpression&&this.lastEvent===e&&t-this.started<.25||(this.lastEvent=e,this.voice.trigger(e),!this.enabled))return;this.follow=null,e==="tear"&&(this.follow=this.angry?"Anger":"ShySP01",this.angry=!this.angry);const[n,s]=yf[e];this.start(e==="shoeHeel"&&this.rig()?.def.id==="alf"?"Surprise01":n,s,t)}press(){!this.enabled||!this.rig()||(this.lastEvent="skinPress",this.follow=null,this.start("Surprise01",.56,performance.now()/1e3))}start(e,t,n){this.releaseAt=1/0,this.previous=this.layers.filter(s=>s.weight>.001),this.activeExpression=e,this.started=n,this.hold=t}release(){if(!this.activeExpression||this.follow||this.lastEvent==="repair"||this.lastEvent==="tear"||this.lastEvent==="shoeOff")return;const e=this.lastEvent==="shoeDrag"||this.lastEvent==="shoeHeel";this.releaseAt=Math.min(this.releaseAt,Math.max(this.started+.2,performance.now()/1e3+.045)),this.releaseDuration=e?.68:.5}tick(){if(!this.activeExpression)return!1;const e=performance.now()/1e3;this.follow&&e>=this.started+this.hold&&(this.start(this.follow,2,this.started+this.hold),this.follow=null);const t=e-this.started,n=xf(t/(this.activeExpression==="Pain"?.085:.19)),r=(this.lastEvent==="shoeDrag"||this.lastEvent==="shoeHeel")&&this.rig()?.footwear.needsPose;t>=this.hold&&!r&&!Number.isFinite(this.releaseAt)&&(this.releaseAt=this.started+this.hold,this.releaseDuration=.6);const o=1-xf((e-this.releaseAt)/this.releaseDuration);return n===1&&(this.previous=[]),this.layers=this.previous.map(a=>({...a,weight:a.weight*(1-n)*o})),o>0?this.layers.push({id:this.activeExpression,seconds:Math.min(e,this.releaseAt)-this.started,weight:n*o}):this.activeExpression=null,this.rig()?.animation.setTouchLayers(this.layers),!0}stopFace(){if(this.releaseAt=1/0,this.follow=null,this.activeExpression=null,this.previous=[],!this.layers.length)return;this.layers=[];const e=this.rig();e?.animation.setTouchLayers([]),e?.updatePose(0,!1)}clear(){this.stopFace(),this.voice.clear(),this.lastEvent=null}}const aa={id:"atelier-seat",label:"软垫坐凳",file:"",available:!0,seatY:.49,size:[.65,.49,.4]};function MS(){const i=new Ai,e=new Ri({color:4799573,roughness:.88}),t=new Ri({color:12290899,metalness:.66,roughness:.33}),n=new Ri({color:2432298,roughness:.43}),s=new Ri({color:9597834,roughness:.66});function r(l,u,h=64){const d=new qh(l.map(([g,v])=>new Me(g,v)),h),f=new Xt(d,u);return f.castShadow=f.receiveShadow=!0,i.add(f),f}r([[0,.788],[.91,.788],[.965,.8],[.995,.832],[1,.89],[.995,.94],[.977,.974],[.94,.994],[.9,1],[0,1]],e),r([[.994,.866],[1.004,.87],[1.005,.878],[.998,.883]],s),r([[0,.668],[.82,.668],[.88,.698],[.92,.744],[.955,.794],[.95,.81]],n),r([[.86,.681],[.89,.697],[.895,.708],[.887,.713]],t),r([[.94,.761],[.961,.77],[.962,.785],[.958,.792]],t);const o=r([[.04,.023],[.047,.1],[.065,.46],[.083,.52],[.077,.555],[.063,.578],[.085,.637],[.098,.705],[0,.705]],n,16),a=r([[0,0],[.042,0],[.049,.014],[.05,.085],[.047,.107],[0,.107]],t,16),c=r([[.07,.49],[.085,.515],[.085,.53],[.078,.54]],t,16);for(const l of[o,a,c])for(const u of[-1,1])for(const h of[-1,1]){const d=u===1&&h===1?l:l.clone();d!==l&&i.add(d),d.scale.z=1.5,d.position.set(.579*u,0,.49*h),d.rotation.z=.055*u,d.rotation.x=-.047*h}return i}function SS(i){const e=new Ai;e.name="Furniture",i.add(e);const t=new wo,n=new Map,s=MS();s.visible=!1,e.add(s);function r(h){s.scale.set(h.radiusX,h.height,h.radiusZ),s.updateMatrixWorld(!0)}let o=[aa];const a=Ns("./props/manifest.json").then(async h=>{if(!h.ok)return;const d=await h.json();o=[aa,...d.filter(f=>f.id==="sofa-long"&&f.available===!0&&Number.isFinite(f.seatY)&&Array.isArray(f.size)&&f.size.length===3&&f.size.every(g=>Number.isFinite(g)&&g>0))]}).catch(()=>{});async function c(h){const{scene:d}=await Ds(t,"./props/"+h.file);return d.visible=!1,d.traverse(f=>{if(f instanceof Xt){f.castShadow=f.receiveShadow=!0;for(const g of Array.isArray(f.material)?f.material:[f.material])g instanceof Ri&&(g.roughness=Ae.clamp(g.roughness,.45,1),g.envMapIntensity=.75)}}),e.add(d),d}let l=0;async function u(h,d=0){const f=++l;for(const p of e.children)p.visible=!1;if(!h)return null;await a;const g=o.find(p=>p.id===h);if(!g||f!==l)return null;if(g===aa)return s.visible=!0,aa;n.has(h)||n.set(h,c(g).catch(p=>(n.delete(h),console.warn("家具载入失败",h,p),null)));const v=await n.get(h);if(!v||f!==l)return null;const m=Math.max(1,d/g.seatY);return v.scale.setScalar(m),v.position.z=(1-m)*g.size[2]*.5,v.visible=!0,m===1?g:{...g,seatY:g.seatY*m}}return{ready:a,getManifest:()=>o,setProp:u,fitSeat:r}}function _f(i,e){return(i==="sit"?["atelier-seat"]:i==="lie"?["bed-chapter001","sofa-long"]:[]).find(n=>e.some(s=>s.id===n))??null}const bf={studio:{sky:["#4a4650","#34323c","#222029"],key:16773595,fill:10404095,rim:13819135,top:12440831,bounce:9333588,power:[2.65,.68,.64,.64],height:3.5,env:1},sunset:{sky:["#5a3c48","#352736","#1c1622"],key:16758904,fill:13147903,rim:16756882,top:16493972,bounce:12410950,power:[2.8,.56,1.12,.61],height:1.32,env:.68},moonlight:{sky:["#2b3148","#1b1f31","#101320"],key:12113151,fill:6124232,rim:13945087,top:8953822,bounce:5391465,power:[1.76,.41,1.48,.46],height:2.82,env:.42},mirror:{sky:["#332e42","#1e1b29","#12101a"],key:16775152,fill:11839471,rim:12962815,top:11774947,bounce:6838398,power:[2.43,.42,1.78,.48],height:3.16,env:.62}},bh=Ae.radToDeg(Math.atan2(2.6,2.2)),im={time:12,azimuth:bh,lockLight:!1,softLight:.72},Mf=new C(0,1,0);function wS(i,e){function t(S){const T=document.createElement("canvas");T.width=T.height=512;const E=T.getContext("2d"),_=E.createRadialGradient(256,226,12,256,226,360);_.addColorStop(0,S[0]),_.addColorStop(.52,S[1]),_.addColorStop(1,S[2]),E.fillStyle=_,E.fillRect(0,0,512,512);const M=new oh(T);return M.colorSpace=Ut,M}const n=new Map,s=new xa(16773595,2.65);s.position.set(2.6,3.5,2.2);function r(){const S=new lp,T=new Xt(new Kh(12,48,24),new rn({side:pn,depthWrite:!1,toneMapped:!1,uniforms:{sun:{value:s.position.clone().normalize()}},vertexShader:`
        varying vec3 direction;
        void main() {
          direction = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,fragmentShader:`
        varying vec3 direction;
        uniform vec3 sun;
        void main() {
          vec3 d = normalize(direction);
          vec3 sky = mix(vec3(.46,.49,.57), vec3(.54,.79,1.32), max(d.y,0.));
          float windowLight = max(dot(d,normalize(vec3(-1.,.48,.32))),0.);
          sky += vec3(.55,.83,1.35) * pow(windowLight, 7.);
          vec3 ground = mix(vec3(.22,.14,.12),vec3(.68,.37,.21),max(-d.y,0.));
          float a = max(dot(d,sun),0.);
          vec3 light = mix(ground,sky,smoothstep(-.18,.13,d.y));
          light += vec3(1.,.81,.54) * (3.2*pow(a,24.) + 32.*pow(a,620.));
          gl_FragColor = vec4(light,1.);
        }`}));S.add(T);const E=new lh(e),_=E.fromScene(S,.015,.1,30);return T.geometry.dispose(),T.material.dispose(),E.dispose(),_}const o=r();i.environment=o.texture;const a=new Sg(12440831,9333588,.64);i.add(a),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.near=.6,s.shadow.camera.far=7.5,s.shadow.camera.left=-.9,s.shadow.camera.right=.9,s.shadow.camera.top=2,s.shadow.camera.bottom=-.1,s.shadow.camera.updateProjectionMatrix(),s.shadow.bias=-5e-4,s.shadow.normalBias=.004,s.shadow.radius=3,i.add(s);const c=new xa(10404095,.68);c.position.set(-2.3,1.6,2),i.add(c);const l=new xa(13819135,.64);l.position.set(-.6,2.3,-2.5),i.add(l);const u=(()=>{const S=document.createElement("canvas");S.width=S.height=512;const T=S.getContext("2d"),E=T.createRadialGradient(256,256,18,256,256,252);E.addColorStop(0,"rgba(184, 148, 119, 0.88)"),E.addColorStop(.5,"rgba(143, 110, 91, 0.62)"),E.addColorStop(1,"rgba(98, 83, 82, 0)"),T.fillStyle=E,T.fillRect(0,0,512,512);const _=new oh(S);return _.colorSpace=Ut,_})(),h=new Xt(new po(2.3,72),new pi({map:u,transparent:!0,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=-.002,i.add(h);const d=new Xt(new po(2.3,72),new og({color:1841190,opacity:.59,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=-.001,d.receiveShadow=!0,d.renderOrder=1,i.add(d);const f=new TS(i,h,d);let g="studio";const v={...im};let m=!0,p=1;const x=new He,b=new C;function y(S){g=S,n.has(S)||n.set(S,t(bf[S].sky)),i.background=n.get(S),h.material.color.set(S==="mirror"?5261410:16777215),f.enabled=S==="mirror",f.enabled&&(f.blur=2.5)}y("studio");function w(S,T,E){const _=bf[g],M=Math.cos((v.time-12)*Math.PI/12),A=Ae.smoothstep(M,0,1),P=Ae.smoothstep(-M,0,.8),L=1-A-P,F=Ae.degToRad(v.azimuth-bh)+(v.lockLight?T:0);if(s.position.set(2.6,_.height*A+1.02*L+2.65*P,2.2),c.position.set(-2.3,1.6,2),l.position.set(-.6,2.3,-2.5),F)for(const X of[s,c,l])X.position.applyAxisAngle(Mf,F);const B=1-Ae.smoothstep(Math.cos(T-F-Ae.degToRad(bh)),-.88,.52),H=v.softLight*B;Be.softLight.value=v.softLight,Be.backFill.value=H,H>0&&(b.set(-1.1,1.05,2.6).applyAxisAngle(Mf,T),c.position.lerp(b,H*.83)),s.shadow.intensity=1-.22*v.softLight,i.environmentRotation.y=F,i.environmentIntensity=(E?.52:.62)*_.env*(A+.69*L+.36*P);function V(X,G,Y,te){X.setHex(G),L&&X.lerp(x.setHex(Y),L),P&&X.lerp(x.setHex(te),P)}V(s.color,_.key,16755560,10075647),V(c.color,_.fill,13147903,6717393),V(l.color,_.rim,16760469,13221119),V(a.color,_.top,16758171,8822247),V(a.groundColor,_.bounce,11425083,4604011);const U=Number(m);if(p=Ae.damp(p,U,18,S),Math.abs(U-p)<.001&&(p=U),s.intensity=_.power[0]*(A+.86*L+.53*P),c.intensity=_.power[1]*(1-.38*P),l.intensity=_.power[2]*p*(1+.35*P),a.intensity=_.power[3]*(1-.42*P),v.softLight>0){const X=1-.42*P;c.intensity+=.44*H*X,a.intensity+=(.055*v.softLight+.32*H)*X,a.groundColor.lerp(x.setRGB(.55,.48,.52),v.softLight*(.24+.4*B)*X),i.environmentIntensity+=.18*H*X}}return{get floorY(){return h.position.y},keyLight:s,mirror:f,setPreset:y,update:w,setLighting(S){S.time!==void 0&&(v.time=Ae.clamp(S.time,0,24)),S.azimuth!==void 0&&(v.azimuth=Ae.clamp(S.azimuth,0,360)),S.softLight!==void 0&&Number.isFinite(S.softLight)&&(v.softLight=Ae.clamp(S.softLight,0,1)),S.lockLight!==void 0&&(v.lockLight=S.lockLight)},setRimLightEnabled(S){m=S},state:()=>({preset:g,...v,backFill:Be.backFill.value,rimEnabled:m,keyPosition:s.position.toArray(),rimIntensity:l.intensity,mirrorEnabled:f.enabled,mirrorBlur:f.blur,mirrorOpacity:f.opacity})}}class TS{constructor(e,t,n){this.scene=e,this.floor=t,this.shadow=n,this.plane.rotation.x=-Math.PI/2,this.plane.visible=!1,e.add(this.plane)}scene;floor;shadow;enabled=!1;blur=2.5;opacity=.84;camera=new _n;target;direction=new C;savedKey=new C;size=new Me;material=new rn({transparent:!0,depthWrite:!1,uniforms:{reflection:{value:null},radius:{value:new Me},opacity:{value:1}},vertexShader:`
      varying vec4 clip;
      varying vec2 disc;
      void main() {
        disc = uv * 2. - 1.;
        clip = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        gl_Position = clip;
      }`,fragmentShader:`
      varying vec4 clip;
      varying vec2 disc;
      uniform sampler2D reflection;
      uniform vec2 radius;
      uniform float opacity;
      void main() {
        // A reflected camera with an upright basis reverses screen Y.
        vec2 st = .5 + vec2(.5,-.5) * clip.xy / clip.w;
        vec3 light = texture2D(reflection, st).rgb * .2;
        for (int i = 0; i < 12; ++i) {
          float angle = float(i) * 2.39996323;
          vec2 offset = vec2(cos(angle), sin(angle)) * sqrt((float(i)+.5)/12.);
          light += texture2D(reflection, st + radius * offset).rgb * (.8/12.);
        }
        float fade = 1. - smoothstep(.24, .985, length(disc));
        gl_FragColor = vec4(light, opacity * fade);
      }`});plane=new Xt(new po(2.3,96),this.material);render(e,t){const{scene:n,camera:s,plane:r,shadow:o,floor:a}=this;if(r.visible=!1,!this.enabled||!this.opacity||t.position.y<=0)return;const c=e.getDrawingBufferSize(this.size).multiplyScalar(.5).ceil(),l=this.target??=new Fn(c.x,c.y,{type:gi});l.setSize(c.x,c.y);const u=this.material.uniforms;u.reflection.value=l.texture,u.radius.value.set(this.blur/c.x,this.blur/c.y),u.opacity.value=this.opacity,s.copy(t,!1),s.position.y*=-1;const h=t.getWorldDirection(this.direction);h.y*=-1,s.lookAt(h.add(s.position)),s.updateMatrixWorld();const d=e.getRenderTarget(),f=e.shadowMap.autoUpdate,g=a.visible,v=o.visible,m=Be.keyDirView.value;this.savedKey.copy(m);try{a.visible=o.visible=!1,e.shadowMap.autoUpdate=!1,m.copy(Be.keyDirWorld.value).transformDirection(s.matrixWorldInverse),e.setRenderTarget(l),e.render(n,s)}finally{e.setRenderTarget(d),m.copy(this.savedKey),e.shadowMap.autoUpdate=f,a.visible=g,o.visible=v,r.visible=!0}}}const ES=[.606,.512],AS=[1.218,.608],RS=[1.926,.224],CS=[2.25,1.73],PS=[4.08,1.14],DS=[5.32,1.29],LS=[6.71,.33],IS=[7.14,.54],kS=[7.78,.171],NS=[8.051,.246],FS=[8.397,.305],US=[8.802,.89],OS=[9.792,9.68],cc={break:[.1,.406],rip:ES,run:AS,pinch:RS,brush:CS,pull:PS,cotton:DS,relax:LS,fold:IS,pad:kS,tap:NS,creak:FS,slip:US,rain:OS},la=i=>Math.max(0,Math.min(1,i));class BS{constructor(e,t,n){this.ctx=e,this.bank=t,this.master=e.createGain(),this.master.gain.value=n,this.master.connect(e.destination)}ctx;bank;master;rain;motion;level=0;latest;strikes=0;previousTear;tears=0;lastBreak=-1/0;softness=0;cotton=!1;setFabric(e,t){this.cotton=t,this.softness=t?1:la((e-15)/120)}volume(e){this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.012),e||(this.level=0,this.motion=this.fade(this.motion),this.rain=this.fade(this.rain))}sound(e,t,n=1){const s=this.ctx.createBufferSource(),r=this.ctx.createGain();s.buffer=this.bank,s.playbackRate.value=n*(.953+Math.random()*.094),r.gain.value=t,s.connect(r).connect(this.master),s.start(this.ctx.currentTime,cc[e][0],cc[e][1]),this.latest=e,this.strikes++}fade(e){e&&(e.gain.gain.setTargetAtTime(0,this.ctx.currentTime,.019),e.src.stop(this.ctx.currentTime+.13))}sustain(e,t,n,s){const r=this.ctx.currentTime;if(e?.cue!==t){this.fade(e);const o=this.ctx.createBufferSource(),a=this.ctx.createGain();o.buffer=this.bank,o.loop=!0;const[c,l]=cc[t];o.loopStart=c,o.loopEnd=c+l,o.playbackRate.value=s,a.gain.value=0,o.connect(a).connect(this.master),o.start(r,c+l*Math.random()*.85),e={cue:t,src:o,gain:a}}return e.gain.gain.setTargetAtTime(n,r,t==="rain"?.21:.018),e.src.playbackRate.setTargetAtTime(s,r,.037),e}brush(e,t,n){t<.002||(this.level=Math.max(this.level,t),this.motion=this.sustain(this.motion,e,this.level,n))}play(e,t=!1){const n=la("intensity"in e?e.intensity??.45:.45),s=la("speed"in e?e.speed??n:n),r=1.1-.24*this.softness;switch(e.type){case"grip":case"grab":this.sound("pinch",t?.18:.26,t?.89:r);break;case"drag":case"stretch":case"slide":case"hemSlide":{if(this.ctx.currentTime-this.lastBreak<.145)return;const o=e.type==="slide"||e.type==="hemSlide",a=t||this.cotton?"cotton":o?"brush":"pull";this.brush(a,(t?.19:.28)*Math.sqrt(s)*(.4+.6*n),(.75+.45*s+.08*n)*r);break}case"tear":{this.motion=this.fade(this.motion),this.level=0;const o=la("severity"in e?e.severity??n:n),c=(o<.52?["break","run","break"]:["rip","run","rip","break"]).filter(l=>l!==this.previousTear);this.previousTear=c[Math.floor(Math.random()*c.length)],this.lastBreak=this.ctx.currentTime,this.tears++,this.sound(this.previousTear,.51+.31*o,r*(.92+.12*o));break}case"release":this.motion=this.fade(this.motion),this.level=0,this.ctx.currentTime-this.lastBreak>.34&&this.sound("relax",t?.13:.15+.08*n,r);break;case"repair":this.sound("fold",.24,.97);break}}shoe(e,t){if(e==="slide"){this.brush("brush",.19*Math.sqrt(t),.67+.34*t);return}this.motion=this.fade(this.motion),this.level=0,e==="grip"?this.sound("creak",.31,.97):e==="off"?this.sound("slip",.46):this.sound("tap",.17,.84)}press(){this.sound("pad",.24,.98)}tick(e,t){this.motion&&(this.level*=Math.exp(-19*e),this.level<.001?this.motion=this.fade(this.motion):this.motion.gain.gain.setTargetAtTime(this.level,this.ctx.currentTime,.025)),t>0?this.rain=this.sustain(this.rain,"rain",t*.17,1):this.rain&&(this.rain=this.fade(this.rain))}state(){return{cue:this.latest,strikes:this.strikes,tears:this.tears,lastTear:this.previousTear,motion:this.motion?.cue,level:this.level,rain:!!this.rain}}}const no=i=>Math.max(0,Math.min(1,i));function HS(){const i=new AudioBuffer({numberOfChannels:2,length:144e3,sampleRate:48e3});for(let e=0;e<2;e++){const t=i.getChannelData(e);let n=0,s=0,r=0;for(let o=0;o<t.length;o++){const a=Math.random()*2-1;n=.99765*n+a*.099046,s=.963*s+a*.2965164,r=.57*r+a*1.0526913,t[o]=.16*(n+s+r+.1848*a)}}return i}function zS(i,e,t){const n=i.createGain();n.gain.value=e,n.connect(i.destination);function s(m){const p=i.createBufferSource();return p.buffer=t,p.loop=m,p}function r(m,p,x){const b=i.createBiquadFilter();return b.type=m,b.frequency.value=p,b.Q.value=x,b}const o=s(!0),a=i.createGain(),c=i.createGain(),l=[r("bandpass",1600,1.85),r("bandpass",3200,2.25)];for(const m of l)o.connect(m).connect(a);o.connect(r("highpass",980,.7)).connect(c),a.gain.value=c.gain.value=0,a.connect(n),c.connect(n),o.start();function u(m,p,x){const b=i.createGain();return b.gain.setValueAtTime(0,m),b.gain.linearRampToValueAtTime(x,m+Math.min(.006,p*.13)),b.gain.exponentialRampToValueAtTime(1e-5,m+p),b.connect(n),b}function h(m,p,x,b,y){const w=s(!1),S=r(y?"bandpass":"highpass",x,y?4:.7);y&&(S.frequency.setValueAtTime(x,m),S.frequency.exponentialRampToValueAtTime(y,m+p)),w.connect(S).connect(u(m,p,b)),w.start(m,Math.random()*2,p)}function d(m,p,x,b=.065){const y=i.createOscillator();y.frequency.setValueAtTime(p,m),y.frequency.exponentialRampToValueAtTime(p*.38,m+b),y.connect(u(m,b,x)),y.start(m),y.stop(m+b)}let f=0,g=0;function v(m,p=1){const x=i.currentTime,b=no("intensity"in m?m.intensity??.5:.5),y=no("speed"in m?m.speed??b:b);switch(m.type){case"grab":case"grip":d(x,240,.054*p),h(x,.045,2500,.34*p);break;case"slide":case"hemSlide":case"drag":case"stretch":{const w=m.type==="slide"||m.type==="hemSlide";l[0].frequency.setTargetAtTime(w?980:1600+1100*b,x,.025),l[1].frequency.setTargetAtTime(w?2050:2800+1600*b,x,.025),f=Math.max(f,p*(w?.16:.34)*Math.sqrt(y)*(.32+.68*b));break}case"tear":{f=0;const w=.4+.6*no("severity"in m?m.severity??b:b);h(x,.105,4100,.62*w);for(const S of[0,.027,.073,.134])d(x+S,660+Math.random()*640,.065*w,.024),h(x+S,.062,2100+Math.random()*2500,.44*w);break}case"release":f=0,d(x,190+140*b,.043*p),h(x,.09,1850,.17*p);break;case"repair":h(x,.72,1100,.38,7200),h(x+.085,.52,2900,.22,9100)}}return{play:v,volume(m){n.gain.setTargetAtTime(m,i.currentTime,.012)},tick(m,p){const x=i.currentTime;(f||a.gain.value>1e-5)&&(a.gain.setTargetAtTime(f,x,.022),f=f<1e-4?0:f*Math.exp(-16*m)),p!==g&&(c.gain.setTargetAtTime(.034*p,x,.18),g=p),p&&Math.random()<11*m*p&&h(x,.045,2e3+Math.random()*4e3,.064*p)}}}class VS{ctx;engine;workshop;bank;loading;classic=!1;volume=.75;denier=40;cotton=!1;pending;prepare(){this.bank||this.loading||!window.OfflineAudioContext||(this.loading=Ns("./foley/workshop.mp3").then(async e=>{if(!e.ok)throw Error("Unavailable sound bank");this.bank=await new OfflineAudioContext(2,1,48e3).decodeAudioData(await e.arrayBuffer()),this.connect()}).catch(()=>{}).finally(()=>{this.loading=void 0}))}connect(){this.ctx&&(this.classic?this.engine??=zS(this.ctx,this.volume,HS()):this.bank&&!this.workshop&&(this.workshop=new BS(this.ctx,this.bank,this.volume),this.workshop.setFabric(this.denier,this.cotton),this.volume&&this.pending?.(this.workshop),this.pending=void 0))}sampled(e){if(!(!this.volume||!this.ctx||this.classic))if(this.workshop)e(this.workshop);else{const t=performance.now();this.pending=n=>{performance.now()-t<170&&e(n)}}}setClassic(e){this.classic=e,this.pending=void 0,this.connect(),this.setVolume(this.volume)}setFabric(e,t){this.denier=e,this.cotton=t,this.workshop?.setFabric(e,t)}getVolume(){return this.volume}setVolume(e){Number.isFinite(e)&&(this.volume=no(e),this.engine?.volume(this.classic?this.volume:0),this.workshop?.volume(this.classic?0:this.volume))}unlock(){if(!(!this.volume||!window.AudioContext))try{const e=this.ctx??=new AudioContext;this.classic||this.prepare(),this.connect(),e.state==="suspended"&&e.resume().catch(()=>{})}catch{}}handleFabricEvent(e){this.classic?this.volume&&this.ctx?.state==="running"&&this.engine?.play(e):this.sampled(t=>t.play(e))}handleClothEvent(e,t=.45){const n={type:e==="pin"?"grip":e,speed:t,intensity:t};this.classic?this.volume&&this.ctx?.state==="running"&&this.engine?.play(n,.56):this.sampled(s=>s.play(n,!0))}shoe(e,t=.7,n=.65){this.classic?e==="grip"||e==="release"?this.handleClothEvent(e):this.handleFabricEvent({type:"slide",intensity:n,speed:t}):this.sampled(s=>s.shoe(e,t))}press(){this.sampled(e=>e.press())}tick(e,t){this.ctx?.state==="running"&&(this.classic?this.engine:this.workshop)?.tick(e,this.volume?no(t):0)}state(){return this.classic?{classic:!0}:{classic:!1,ready:!!this.bank,...this.workshop?.state()}}}const It=new VS;It.prepare();const ut=document.getElementById("stage"),wa=document.getElementById("loading"),hc=wa.querySelector("span"),ca=document.getElementById("cursor-ring"),uc=document.getElementById("toast"),GS=document.getElementById("view-sub"),Sf=document.getElementById("strain-val"),ha=document.getElementById("strain-bar"),WS=document.getElementById("tear-count"),sm=document.getElementById("fps"),XS=document.getElementById("model-info"),wf=document.getElementById("btn-view-full"),Tf=document.getElementById("btn-view-face"),Mh=document.getElementById("btn-view-legs"),rm=document.getElementById("btn-undo"),om=document.getElementById("btn-redo"),am=document.getElementById("btn-repair"),lm=document.getElementById("btn-reset"),Sh=document.getElementById("chk-sway"),ds=document.querySelector("#hosiery-preset"),Is=document.querySelector("#animation"),vo=document.querySelector("#expression");for(const[i,e]of Object.entries(xh))Is.add(new Option(e,i));const cm=document.querySelector("#natural-face"),wh=document.querySelector("#chk-touch-reaction"),mr=document.querySelector("#chk-voice"),Ta=document.querySelector("#voice-preview"),jS=document.querySelector("#voice-empty"),Th=new Option("选择表情","LookAtIdleFacial");Th.disabled=Th.hidden=!0;vo.add(Th);for(const[i,e]of Object.entries(_h))i!=="LookAtIdleFacial"&&vo.add(new Option(e,i));function sl(i){vo.value=i,cm.setAttribute("aria-pressed",String(i==="LookAtIdleFacial"))}sl("LookAtIdleFacial");const pt=new A1({canvas:ut,antialias:!0,alpha:!1,powerPreference:"high-performance"});pt.setPixelRatio(Math.min(window.devicePixelRatio,2));pt.setSize(window.innerWidth,window.innerHeight,!1);pt.outputColorSpace=Ut;pt.toneMapping=Yi;pt.shadowMap.enabled=!0;pt.shadowMap.type=Nf;const Nn=new lp,Wi=SS(Nn),Li=document.querySelector("#prop-select");let mi="auto",Ea=null,dc=0,Ga=!0;Wi.ready.then(()=>{for(const i of Wi.getManifest())i.id==="atelier-seat"&&Li.add(new Option(i.label,i.id));Li.value=mi});const Yt=wS(Nn,pt),{keyLight:ua}=Yt,Pe=new _n(32,window.innerWidth/window.innerHeight,.02,50);let Xi="munin";function qS(i,e){const t=e.normalize(),n=new C().crossVectors(Pe.up,t).normalize(),s=new C().crossVectors(t,n),r=new C,o=Math.tan(Ae.degToRad(Pe.fov/2)),a=o*Pe.aspect*.88,c=o*(Pe.aspect<.68?.65:.86);let l=-1/0,u=-1/0,h=-1/0,d=-1/0,f=-1/0,g=1/0;for(const m of i.meshes){const p=m.geometry.attributes.position.count;for(let x=0;x<p;x++){m.getVertexPosition(x,r).applyMatrix4(m.matrixWorld);const b=r.dot(t),y=r.dot(s)/c,w=r.dot(n)/a;l=Math.max(l,b-w),u=Math.max(u,b+w),d=Math.max(d,b-y),h=Math.max(h,b+y),f=Math.max(f,b),g=Math.min(g,b)}}const v=n.multiplyScalar((u-l)*a/2).addScaledVector(s,(h-d)*c/2);return{pos:v.clone().addScaledVector(t,Math.max(u+l,h+d)/2),target:v.addScaledVector(t,(f+g)/2),fitted:!0}}function rl(i,e){const{pos:t,target:n}=go[Xi].views[i],s=new C(...t),r=new C(...n);if(i==="full"&&e&&(e.def.id==="ashley"||e.def.id==="alf")&&(e.animation.posture==="sit"||e.animation.posture==="squat"))return qS(e,s.sub(r));if(Pe.aspect<.68){const o=i==="full"?.61:i==="face"?.53:.49;s.sub(r).multiplyScalar(Math.max(1,Math.min(1.55,o/Pe.aspect))).add(r)}return{pos:s,target:r,fitted:!1}}const hm=rl("full");Pe.position.copy(hm.pos);const st=new C1(Pe,ut);st.target.copy(hm.target);st.enableDamping=!0;st.dampingFactor=.08;st.rotateSpeed=.85;st.zoomSpeed=.9;st.update();const KS={name:"SilkStudioGrade",uniforms:{tDiffuse:{value:null},uVignette:{value:.045}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uVignette;
    varying vec2 vUv;
    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 c = max(tex.rgb, vec3(0.0));
      // 线性中间调保持贴图色相，白衣和金属的 HDR 高光平滑滚降。
      vec3 excess = max(c - 0.62, vec3(0.0));
      c = min(c, vec3(0.62)) + 0.38 * (1.0 - exp(-excess / 0.38));
      // 极轻电影暗角
      vec2 p = vUv - 0.5;
      float vig = 1.0 - uVignette * smoothstep(0.08, 0.58, dot(p, p));
      c *= vig;
      gl_FragColor = vec4(c, tex.a);
    }
  `},YS=new Fn(window.innerWidth,window.innerHeight,{type:gi,samples:4}),xi=new j1(pt,YS);let um=0,dm=0;class $S extends q1{render(e,t,n,s,r){super.render(e,t,n,s,r),um=e.info.render.calls,dm=e.info.render.triangles}}const Eh=new $S(Nn,Pe),Wa=new Tr(new Me(window.innerWidth,window.innerHeight),.15,.48,1.2),ZS=new Sp(KS),JS=new Y1;xi.addPass(Eh);xi.addPass(Wa);xi.addPass(ZS);xi.addPass(JS);xi.setPixelRatio(pt.getPixelRatio());xi.setSize(window.innerWidth,window.innerHeight);const da=512,fm=()=>{const i=new jh(da,da);return i.format=xr,i.type=ms,i.minFilter=Jt,i.magFilter=Jt,new Fn(da,da,{minFilter:Jt,magFilter:Jt,depthTexture:i,depthBuffer:!0,stencilBuffer:!1})},fc=fm(),pc=fm(),li=new So(-.28,.28,.28,-.28,.1,2.2);li.layers.set(1);let W=null;const dt=new bS(()=>W,Xa),ls=document.querySelector("#voice-picker");function Xa(){const{voiceClips:i,voiceEnabled:e,voiceVolume:t,voiceSource:n}=dt.voice.state(),s=dt.voice.clips();mr.checked=e,yu.get("voice-volume")?.(t),Ta.hidden=ls.hidden=!i,Ta.disabled=!on||!i||!e||!t,mr.parentElement.title=i?"角色语音开关，音量在互动中调整":"当前角色暂无原声，保留全局语音偏好",Ta.title=e?t?"试听所选片段，随后切换到下一段":"请先调高语音音量":"请先打开右上角语音",mt("voice-source").textContent=i&&n||"角色语音",(ls.dataset.bank!==W?.def.id||ls.options.length!==s.length)&&(ls.replaceChildren(...s.map((r,o)=>{const a=new Option(cs(o+1)+"　"+dt.voice.clipLabel(r),String(o));return Ja||(a.title=r),a})),ls.dataset.bank=W?.def.id??""),jS.hidden=!on||!!i}let ae=null,on=!1,Ar="toon",Si=!0,Ef=-1,Af=-1,Ah=!1,ja=0;const Zt=new Oa,Ci=new Me,Rf=new C,fa=new C;let Ve=null,At=null,Cf=!1,Pf=0,Pt=null;function du(){Pt&&(Pt=null,st.enabled=!0)}const Sn=new yS,yi=new pS(Pe,st,()=>on&&!Ve&&!At&&!Sn.held,du,()=>yo("free"));function qa(){st.enableDamping=!1,st.update(),st.enableDamping=!0}ut.addEventListener("wheel",du,{capture:!0,passive:!0});ut.addEventListener("dblclick",i=>{if(!yi.active||!W||!on||i.button!==0)return;Ps(i.clientX,i.clientY),Zt.setFromCamera(Ci,Pe);const e=Zt.intersectObjects(W.meshes.filter(n=>n.visible),!1)[0];if(!e)return;const t=Pe.position.clone().sub(st.target).clampLength(.32,1.15);fu(e.point.clone().add(t),e.point,.34)});let Df=0;function mn(i){uc.textContent=i,uc.classList.add("show"),window.clearTimeout(Df),Df=window.setTimeout(()=>uc.classList.remove("show"),1600)}function Ps(i,e){const t=ut.getBoundingClientRect();Ci.x=(i-t.left)/t.width*2-1,Ci.y=-((e-t.top)/t.height)*2+1}function Mn(i,e,t,n){ca.style.setProperty("--x",`${i}px`),ca.style.setProperty("--y",`${e}px`),ca.classList.toggle("visible",t),ca.classList.toggle("pulling",n),ut.style.cursor=n?"grabbing":t?"grab":"default"}function fu(i,e,t=.65){if(Pn(),qa(),matchMedia("(prefers-reduced-motion: reduce)").matches){Pt=null,Pe.position.copy(i),st.target.copy(e),st.enabled=!0,st.update();return}Pt={fromPos:Pe.position.clone(),toPos:i.clone(),fromTarget:st.target.clone(),toTarget:e.clone(),t:0,dur:t},st.enabled=!1}function QS(i){if(!Pt)return;Pt.t=Math.min(1,Pt.t+i/Pt.dur);const e=Pt.t*Pt.t*(3-2*Pt.t);Pe.position.lerpVectors(Pt.fromPos,Pt.toPos,e),st.target.lerpVectors(Pt.fromTarget,Pt.toTarget,e),Pe.lookAt(st.target),Pt.t>=1&&(Pt=null,st.enabled=!0,st.update())}function yo(i){wf.classList.toggle("active",i==="full"),Mh.classList.toggle("active",i==="legs"),Tf.classList.toggle("active",i==="face");for(const e of[wf,Tf,Mh])e.setAttribute("aria-pressed",String(e.classList.contains("active")));GS.textContent={full:"全身",face:"面部特写",legs:"腿部特写",free:"自由镜头"}[i]}function ks(i=!1){if(!ae)return;const e=ae.tearCount,t=ae.redoCount;if(!i&&e===Ef&&t===Af)return;Ef=e,Af=t;const n=ae.healing||!on;WS.textContent=String(e),rm.disabled=e===0||n,om.disabled=t===0||n,am.disabled=e===0||n,lm.disabled=n}function xo(i,e=!0){Ar=i,Yt.update(0,st.getAzimuthalAngle(),i==="toon"),W?.setRenderMode(i),ae?.setRenderMode(i),e&&mn(i==="toon"?"风格化渲染":"PBR 材质对照")}function ew(i){const e=pt.getRenderTarget(),t=i.getGloss();try{pt.setRenderTarget(xi.readBuffer);for(const n of["pbr","toon"])xo(n,!1),i.setRainEnabled(!0),pt.compile(Nn,Pe),i.setRainEnabled(!1),i.setGloss(1),pt.compile(i.mesh,Pe,Nn),i.setGloss(t),pt.compile(i.mesh,Pe,Nn)}finally{i.setRainEnabled(!1),i.setGloss(t),xo("toon",!1),pt.setRenderTarget(e)}}const Aa=document.querySelectorAll("[data-character]");let Ra=!1;async function pu(i){if(!Object.hasOwn(go,i))throw new RangeError("未知角色 "+i);if(Ra||on&&i===Xi)return;Ra=!0,Pn(),Rr(),dt.clear(),on=!1,Xa();const e=W,t=ae,n=Ar,s=go[i];for(const a of Aa)a.disabled=!0;hc.textContent=e?`正在切换至 ${s.label} …`:`正在载入 ${s.label} …`,wa.classList.remove("hidden"),fs(),Ve&&ps(new PointerEvent("pointercancel",{pointerId:Ve.pointerId})),Mn(0,0,!1,!1),Pt=null,st.enabled=!1;let r,o;try{Ja&&await Tm(i,f=>{hc.textContent=`正在载入${s.label} · ${f}%`});const a=r=await dS(s,Yt.floorY),c=s.fabric;o=new Kb(a.stockings,{...c,refined:i!=="ashley",nativeTopology:a.footwear.assembled||a.footwear.continuation,sheerFacing:c.sheer[0],sheerGrazing:c.sheer[1],detailNormal:a.stockingsLook?.textures?.detailNormal},c.underlayColor),c.cottonRibs&&(o.uniforms.uCottonRibs.value=c.cottonRibs),i==="faessy"&&(o.uniforms.uFaessySeam.value=1),a.bindSkin(o.uniforms),o.attach();for(const f of["pbr","toon"])a.setRenderMode(f),o.setRenderMode(f);await a.footwear.prepare(o);let l=!1,u=!1;o.onAudioEvent=f=>{if(f.type==="grab"?(l=!1,u=!1):f.type==="tear"||f.type==="repair"?dt.trigger(f.type):f.type==="hemSlide"&&!l?(l=!0,dt.trigger("hemSlide")):f.type==="stretch"&&(!l&&f.intensity>.55?(l=!0,dt.trigger("stretchHigh")):!l&&!u&&f.intensity>.02&&(u=!0,dt.trigger("grab"))),f.type==="stretch"||f.type==="hemSlide"){const g=Ve?Math.max(0,performance.now()-Ve.lastTime-24):1/0,v=i==="ashley"?Ka:Ka*Math.exp(-g/42);It.handleFabricEvent({type:f.type==="stretch"?"stretch":"slide",intensity:f.intensity,speed:v})}else It.handleFabricEvent(f)},o.onPullState=f=>a.legs.pull(f),o.setHosieryPreset("original"),a.setOutlinesVisible(io),a.cloth.setBreeze(e?.cloth.getState().breeze??0),a.legs.setEnabled(Ga),e?.root.removeFromParent(),Nn.add(a.root),W=a,ae=o,ew(o);const h=pt.getRenderTarget();try{pt.setRenderTarget(xi.readBuffer),a.footwear.warm(o,()=>pt.render(Nn,Pe))}finally{pt.setRenderTarget(h)}n!==Ar&&xo(n,!1);const d=t?.getRainState();d&&(o.setRainParams(d),o.setRainEnabled(d.enabled)),Xi=i,yi.setClassic(i==="ashley"),It.setClassic(i==="ashley"),mi!=="none"&&(Li.value=mi="auto"),await Ya(a,!1),Is.replaceChildren(...Object.entries(a.animation.actions).map(([f,g])=>new Option(g,f))),Is.value=s.defaultAnimation,sl("LookAtIdleFacial"),mt("char-name").textContent=s.label,mt("char-role").textContent={munin:"侦探",alf:"女仆",ashley:"灰姑娘",faessy:"招待",rosy:"舞者"}[i],document.title=s.label+" · "+s.subtitle,XS.textContent=`${s.label} · ${W.parts.length} 件 · 织物 ${ae.triangleTotal} 面`;for(const f of Aa){const g=f.dataset.character===i;f.classList.toggle("active",g),f.setAttribute("aria-pressed",String(g))}If(),Oe.setHosieryPreset("original"),Oe.setStockingsVisible(s.defaultStockingsVisible),qa(),Oe.setView("full"),Ah=!1,a.updatePose(0,!1),o.update(0),a.footwear.tick(),$a(0),await new Promise(f=>requestAnimationFrame(()=>f())),$a(0),sm.textContent="-- FPS",Jr=Pa=ja=0,Ca=0,t?.dispose(),e?.dispose(),on=!0,ks(!0),wa.classList.add("hidden")}catch(a){o?.dispose(),r?.dispose(),W=e,ae=t;const c=`载入失败：${a.message}`;throw e?(Nn.add(e.root),Xi=e.def.id,yi.setClassic(Xi==="ashley"),It.setClassic(Xi==="ashley"),e.updatePose(0,!1),xo(n,!1),If(),Lt(),on=!0,wa.classList.add("hidden"),mn(c)):hc.textContent=c,a}finally{Em(W?.def.id),st.enabled=!0,Ra=!1,Xa();for(const a of Aa)a.disabled=!1}}for(const i of Aa)i.onclick=()=>{pu(i.dataset.character).catch(console.error)};function mu(i){if(!ae||ae.healing||W?.def.fabric.wardrobeOnly)return null;const e=ae.raycast(i);return!e||ae.isInHole3D(e.anchorRest,e.foot)?null:e}function Rh(i){const e=mu(i),t=e?void 0:W?.cloth.pick(i);return t&&(!e||i.ray.origin.distanceToSquared(t.point)<i.ray.origin.distanceToSquared(e.pointWorld))?{hit:null,cloth:t}:{hit:e,cloth:void 0}}let Ka=0;window.addEventListener("pointerdown",()=>It.unlock(),{capture:!0});function Pn(){if(!Sn.active)return;const i=Sn.pointerId;Sn.cancel(),i!==null&&(ut.hasPointerCapture(i)&&ut.releasePointerCapture(i),dt.release(),st.enabled=!Pt,Mn(0,0,!1,!1))}function tw(i){if(Sn.held){i.pointerType==="touch"&&i.pointerId!==Sn.pointerId&&Pn();return}if(i.pointerType==="touch"&&Ve?.touch&&i.pointerId!==Ve.pointerId){ps(new PointerEvent("pointercancel",{pointerId:Ve.pointerId}));return}if(sn||At||Ve||i.target!==ut||!on||!ae||(du(),i.button!==0||i.shiftKey||i.ctrlKey||i.metaKey||yi.active))return;Ps(i.clientX,i.clientY),Zt.setFromCamera(Ci,Pe),Pn();const e=W?.footwear.pick(Zt),t=W&&uu(Zt,W,ae);if(W&&t&&(!e||t.distance+5e-4<e.distance)){i.preventDefault(),i.stopPropagation(),ut.setPointerCapture(i.pointerId),st.enabled=!1,Sn.begin(i,t,W,ae),dt.press(),It.press(),Mn(0,0,!1,!1),ut.style.cursor="none";return}const n=e&&W?.footwear.sockVisible?mu(Zt):null;if(e&&W&&!(n?.foot&&n.pointWorld.distanceTo(Zt.ray.origin)+.001<e.distance)){i.stopPropagation(),i.preventDefault(),ut.setPointerCapture(i.pointerId),st.enabled=!1;const d=2*e.distance*Math.tan(Ae.degToRad(Pe.fov/2))/(ut.clientHeight*Pe.zoom);At={pointerId:i.pointerId,side:e.side,x:i.clientX,y:i.clientY,scale:d,progress:0},W.footwear.begin(e.side,ae),dt.trigger("shoeDrag"),It.shoe("grip"),Mn(i.clientX,i.clientY,!0,!0);return}const{hit:s,cloth:r}=Rh(Zt);if(s){if(ae.startPull(s)===null)return}else if(r)W.cloth.start(r.node),dt.trigger("cloth"),Lt(),It.handleClothEvent("grip");else return;i.stopPropagation(),i.preventDefault();try{ut.setPointerCapture(i.pointerId)}catch{}st.enabled=!1;const a=2*Pe.position.distanceTo(s?.pointWorld??r.point)*Math.tan(Ae.degToRad(Pe.fov*.5))/(ut.clientHeight*Pe.zoom),c=new C().setFromMatrixColumn(Pe.matrixWorld,0).normalize(),l=new C().setFromMatrixColumn(Pe.matrixWorld,1).normalize(),u=new je().copy(ae.mesh.matrixWorld).invert();u.setPosition(0,0,0),Ve={touch:i.pointerType==="touch"&&s&&!ae.isHemDragging()?{fullTravel:Ae.clamp(ae.pullLimit/a*1.45,118,205),target:new C,extension:0,at:performance.now()}:void 0,cloth:!!r,lastX:i.clientX,lastY:i.clientY,lastTime:i.timeStamp,pointerId:i.pointerId,startX:i.clientX,startY:i.clientY,worldPerPixel:a,right:c,up:l,toLocal:u},Mn(i.clientX,i.clientY,!0,!0)}function gu(i,e=0){if(!At||!W||!Number.isFinite(i))return;const t=At.progress;At.progress=Ae.clamp(i,0,1),t<.5&&i>=.5&&dt.trigger("shoeHeel"),t>=.5&&i<.5&&dt.trigger("shoeDrag"),W.footwear.move(At.progress,e),It.shoe("slide",Math.min(1,Math.abs(t-At.progress)*9),.28+.48*Math.sin(Math.PI*At.progress))}function pm(i,e){const t=performance.now(),n=Math.min(.06,(t-e.at)/1e3);e.at=t;const s=e.target.length(),r=Math.min(s,e.extension+n*i.pullLimit*3.1);(r||e.extension)&&(i.setDragTarget(e.target.clone().setLength(r)),e.extension=r)}function nw(i){if(!on||!ae)return;if(Sn.held){i.pointerId===Sn.pointerId&&(Ps(i.clientX,i.clientY),Zt.setFromCamera(Ci,Pe),Sn.move(Zt,i));return}if(At&&W){if(i.pointerId!==At.pointerId)return;const t=At,n=i.clientX-t.x,s=i.clientY-t.y;gu(Math.max(Math.hypot(n*.7,s)*t.scale/.105,Math.hypot(n,s)/76),Ae.clamp(n*t.scale,-.014,.014)),Mn(i.clientX,i.clientY,!0,!0);return}if(!Ve&&(yi.active||i.shiftKey||i.ctrlKey||i.metaKey||i.buttons)){Mn(0,0,!1,!1);return}if(Si&&!Ve&&i.target===ut&&(Ps(i.clientX,i.clientY),W?.animation.setLookAt(Ci.x,Ci.y,!1)),Ve&&i.pointerId===Ve.pointerId){const t=i.clientX-Ve.startX,n=i.clientY-Ve.startY,s=new C().addScaledVector(Ve.right,t*Ve.worldPerPixel).addScaledVector(Ve.up,-n*Ve.worldPerPixel);if(Ka=Math.min(1,Math.hypot(i.clientX-Ve.lastX,i.clientY-Ve.lastY)*Ve.worldPerPixel*1e3/Math.max(8,i.timeStamp-Ve.lastTime)),Ve.lastTime=i.timeStamp,Ve.lastX=i.clientX,Ve.lastY=i.clientY,Ve.cloth)W?.cloth.getState().activeChain&&(W.cloth.drag(s),It.handleClothEvent("drag",Ka));else if(Ve.touch){const r=Math.max(0,Math.hypot(t,n)-6);Ve.touch.target.copy(s).applyMatrix4(Ve.toLocal).setLength(ae.pullLimit*Math.min(1.45,r/Ve.touch.fullTravel)),pm(ae,Ve.touch)}else ae.setDragTarget(s.applyMatrix4(Ve.toLocal));Mn(i.clientX,i.clientY,!0,!0);return}if(Ve)return;if(i.target!==ut){Mn(i.clientX,i.clientY,!1,!1);return}const e=performance.now();e-Pf>45&&(Pf=e,Ps(i.clientX,i.clientY),Zt.setFromCamera(Ci,Pe),Cf=!!W?.footwear.pick(Zt)||mu(Zt)!==null||!!(W&&uu(Zt,W,ae,!1))||!!W?.cloth.pick(Zt)),Mn(i.clientX,i.clientY,Cf,!1)}let sn=null;function Rr(){sn&&(sn=null,At?.pointerId===-2&&fs(!1),Lt())}function iw(){if(Pn(),!(!W||!on||Ve||At||sn||W.footwear.hidden||W.footwear.assembled)){if(matchMedia("(prefers-reduced-motion: reduce)").matches){Oe.setShoes(!1);return}sn={side:-1,time:0},Lt()}}function sw(i){if(!sn||!W||!ae||!on)return;const e=W.footwear;if(sn.side<0){if(e.needsPose)return;if(e.hidden)return Rr();sn.side=e.removed[0]?1:0,At={pointerId:-2,side:sn.side,x:0,y:0,scale:0,progress:0},e.begin(sn.side,ae),dt.trigger("shoeDrag"),It.shoe("grip")}const t=sn.time+=i,n=(r,o)=>Ae.smoothstep(t,r,o),s=.165*n(.2,.68)+.16*n(.705,1.085)+.25*n(1.035,1.39)+.425*n(1.35,1.88);gu(Math.min(1,s),.006*(sn.side?-1:1)*Math.sin(s*Math.PI)),t>=1.89&&(sn.side=-1,sn.time=0,fs(!0))}function fs(i=!1){if(!At||!W||!ae)return;const{side:e,pointerId:t,progress:n}=At,s=W;if(At=null,dt.release(),t>=0&&ut.hasPointerCapture(t)&&ut.releasePointerCapture(t),st.enabled=!Pt,Mn(0,0,!1,!1),!i||n<1){s.footwear.rebound(),It.shoe("release");return}s.footwear.commit(),on&&dt.trigger("shoeOff"),It.shoe("off"),sn||mn(e===0?"已脱下左鞋":"已脱下右鞋"),Lt()}function ps(i){if(i.pointerId===Sn.pointerId){if(i.type!=="pointerup")return Pn();Sn.release(),dt.release(),ut.hasPointerCapture(i.pointerId)&&ut.releasePointerCapture(i.pointerId),st.enabled=!Pt,Mn(0,0,!1,!1);return}if(At&&i.pointerId===At.pointerId){fs(i.type==="pointerup");return}if(!(!Ve||!ae)&&!(i.pointerId!==void 0&&i.pointerId!==Ve.pointerId)){Ve.cloth?(W?.cloth.release(),It.handleClothEvent("release")):ae.release(),dt.release(),st.enabled=!0;try{ut.releasePointerCapture(Ve.pointerId)}catch{}Ve=null,Mn(i.clientX,i.clientY,!1,!1)}}window.addEventListener("pointerdown",tw,{capture:!0});window.addEventListener("pointermove",nw,{passive:!0});window.addEventListener("pointerup",ps);window.addEventListener("pointercancel",ps);ut.addEventListener("lostpointercapture",ps);window.addEventListener("pointerleave",()=>{Si&&W?.animation.setLookAt(0,0,!1),Ve||Mn(0,0,!1,!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&Pn()});window.addEventListener("blur",()=>{Pn(),Rr(),dt.clear(),fs(),Ve&&ae&&(Ve.cloth?W?.cloth.release():ae.release(),Ve=null,st.enabled=!0,Mn(0,0,!1,!1))});let mc=Promise.resolve();async function Ya(i,e){Pn();const t=++dc,n=i.animation.posture;Ea=null,Li.removeAttribute("title"),Wi.setProp(null);const s=i.fitProp(null);if(n==="stand"&&i.ground(),e&&n==="stand"&&(Pe.zoom=1,Pe.updateProjectionMatrix(),ol("full")),mi!=="none"&&(mi!=="auto"||n==="sit"||n==="lie")){if(await Wi.ready,t!==dc||i!==W)return;let r=Wi.getManifest();const o=_f(n,r);let a=o,c=null;for(;a;){if(c=await Wi.setProp(a,i.minSofaHeight),t!==dc||i!==W)return;if(c||mi!=="auto")break;r=r.filter(l=>l.id!==a),a=_f(n,r)}c?(Ea=c.id,Li.title=c.label,s.copy(i.fitProp(c)),i.seat?Wi.fitSeat(i.seat):n==="stand"&&i.ground()):o&&mn("家具不可用")}if(e&&n!=="stand"){const{pos:r,target:o,fitted:a}=rl("full",i);a&&s.copy(o),r.sub(o),n==="lie"&&(r.set(.32,1.15,3.35),r.setLength(Math.min(st.maxDistance,Math.max(r.length(),5.5/Pe.aspect))),Ea&&(s.x=0)),Pe.zoom=1,Pe.updateProjectionMatrix(),fu(r.add(s),s),yo("full")}}function ol(i){i==="legs"&&W?.def.fabric.wardrobeOnly&&(i="full"),yi.set(!1);const{pos:e,target:t,fitted:n}=rl(i,W),s=W?.animation.posture;if(W&&!n&&s!=="stand"){const{world:r}=W.animation.summary(),o=new C().fromArray(r.head.xyz);i==="legs"?o.fromArray(r.calf_l.xyz).lerp(new C().fromArray(r.calf_r.xyz),.5):i==="full"&&(o.lerp(new C().fromArray(r.pelvis.xyz),.65),o.y=Math.max(.5,o.y-.1)),e.sub(t).add(o),t.copy(o)}Pe.zoom=1,Pe.updateProjectionMatrix(),fu(e,t),yo(i)}for(const i of["full","face","legs"])document.getElementById("btn-view-"+i).onclick=()=>ol(i);rm.addEventListener("click",()=>{ae?.undoTear()&&(mn("已撤销最近一条破口"),ks(!0))});om.addEventListener("click",()=>{ae?.redoTear()&&(mn("已重做破口"),ks(!0))});am.addEventListener("click",()=>{ae?.repairAll()&&(mn("正在修复…"),ks(!0))});lm.addEventListener("click",()=>{!ae||!W||(dt.clear(),Oe.setTouchReaction(!0),Oe.setFootwear("shoes"),ae.reset(),W.cloth.reset(),W.legs.setEnabled(!1),W.updatePose(0),Oe.setHosieryPreset("original"),Oe.setStockingsVisible(W.def.defaultStockingsVisible),Oe.setRain(!1,{density:1,size:1,speed:1,trail:1,moisture:1,specular:1}),Oe.setStagePreset("studio"),Oe.setMirror(!1,2.5,.84),Oe.setLighting(im),Oe.setBloomEnabled(!0),Oe.setOutlinesEnabled(!0),Oe.setRimLightEnabled(!0),Oe.setAudioVolume(.75),_o("quick"),Pe.zoom=1,Pe.updateProjectionMatrix(),W.animation.setAnimation(W.def.defaultAnimation,!0),W.animation.setExpression("LookAtIdleFacial",!0),Is.value=W.def.defaultAnimation,sl("LookAtIdleFacial"),W.resetPose(),W.capturePosture(),Li.value=mi="auto",Ya(W,!1),Oe.setLegReaction(!0),ol("full"),mn("已重置"),ks(!0))});Sh.addEventListener("change",()=>Oe.setSway(Sh.checked));ds.addEventListener("change",()=>Oe.setHosieryPreset(ds.value));Li.addEventListener("change",()=>{Oe.setProp(Li.value)});Is.addEventListener("change",()=>Oe.setAnimation(Is.value));vo.addEventListener("change",()=>Oe.setExpression(vo.value));cm.onclick=()=>Oe.setExpression("LookAtIdleFacial");wh.onchange=()=>Oe.setTouchReaction(wh.checked);mr.onchange=()=>{Oe.setVoiceEnabled(mr.checked),mr.checked&&on&&W&&!dt.voice.clips().length&&mn(W.def.label+"暂无原声，已保留语音开关")};Ta.onclick=()=>{const i=dt.voice.preview(ls.selectedIndex);i&&(mn(ls.selectedOptions[0].text+"　·　"+i.index+" / "+i.total),ls.selectedIndex=i.index%i.total)};window.addEventListener("resize",()=>{const i=window.innerWidth,e=window.innerHeight,t=Math.min(window.devicePixelRatio,2),n=Pe.aspect;Pe.aspect=i/e,Pe.updateProjectionMatrix(),pt.setPixelRatio(t),pt.setSize(i,e,!1),xi.setPixelRatio(t),xi.setSize(i,e);const s=document.querySelector(".views button.active")?.id.slice(9);on&&s&&!yi.active&&!Pt&&!At&&!Ve&&(n<.68||Pe.aspect<.68)&&ol(s)});let Ca=performance.now(),Pa=0,Jr=0;function rw(i){if(!ae)return;const e=At?.progress??ae.getStrain();!At&&ae.tornThisDrag?(Sf.textContent="已撕裂",ha.style.width="100%",ha.classList.add("hot")):(Sf.textContent=`${Math.round(e*100)}%`,ha.style.width=`${(e*100).toFixed(1)}%`,ha.classList.toggle("hot",e>.72));const n=ae.healing;n!==Ah&&(Ah=n,ks(!0),n||mn("已修复全部破口")),ks(),i&&(Pa++,Jr+=i,Jr>=.5&&(ja=Pa/Jr,sm.textContent=`${ja.toFixed(0)} FPS`,Pa=0,Jr=0))}function mm(i){if(requestAnimationFrame(mm),Ra)return;const e=Ca?Math.max(0,(i-Ca)/1e3):0,t=Math.min(e,.05);if(Ca=i,W&&ae){sw(t),Ve?.touch&&Ve.touch.extension<Ve.touch.target.length()&&pm(ae,Ve.touch);const n=Si&&!ae.healing,s=dt.tick(),r=W.footwear.needsPose;W.footwear.advance(t),(r||n||s||W.legs.needsUpdate||W.cloth.needsUpdate)&&W.updatePose(t,n),It.tick(t,ae.uniforms.uRainEnabled.value*(1+ae.uniforms.uRainDrops.value.x)*.6),ae.update(t),W.footwear.tick(),Sn.tick(t,Pe),r&&!W.footwear.needsPose&&W.footwear.needsSoleContact&&W.animation.posture==="stand"&&W.ground(),rw(e)}if(Ve&&!Ve.cloth&&ae?.getPinWorld(fa)){fa.project(Pe);const n=ut.getBoundingClientRect(),s=n.left+(fa.x*.5+.5)*n.width,r=n.top+(-fa.y*.5+.5)*n.height;Mn(s,r,!0,!0)}yi.tick(t),Pt?QS(t):!Ve&&!At&&!Sn.held&&st.update(),$a(t)}function $a(i,e=Pe,t=st.target){e.updateMatrixWorld();const n=Math.atan2(e.position.x-t.x,e.position.z-t.z);if(Yt.update(i,n,Ar==="toon"),Rf.copy(ua.position).normalize().transformDirection(e.matrixWorldInverse),Be.keyDirView.value.copy(Rf),Be.keyDirWorld.value.copy(ua.position).normalize(),Be.keyLightColor.value.copy(ua.color).multiplyScalar(ua.intensity*.24),Be.camDist.value=e.position.distanceTo(t),Ar==="toon"&&W){const r=Be.headOrigin.value;li.position.copy(r).addScaledVector(Be.keyDirWorld.value,.95),li.lookAt(r),li.updateMatrixWorld(),li.updateProjectionMatrix();const o=pt.shadowMap,a=o.autoUpdate,c=o.needsUpdate,l=Nn.background,u=pt.getRenderTarget();try{o.autoUpdate=o.needsUpdate=!1,Nn.background=null,Be.hasHairShadow.value=Be.hasHatShadow.value=0,Be.hairShadowMap.value=Be.hatShadowMap.value=Be.dummy.value,li.layers.set(1),pt.setRenderTarget(fc),pt.clear(),pt.render(Nn,li),li.layers.set(2),pt.setRenderTarget(pc),pt.clear(),pt.render(Nn,li)}finally{pt.setRenderTarget(u),Nn.background=l,o.autoUpdate=a,o.needsUpdate=c}fc.depthTexture&&(Be.hairShadowMap.value=fc.depthTexture),pc.depthTexture&&(Be.hatShadowMap.value=pc.depthTexture),Be.hairShadowMatrix.value.multiplyMatrices(li.projectionMatrix,li.matrixWorldInverse),Be.hasHairShadow.value=1,Be.hasHatShadow.value=1}else Be.hasHairShadow.value=0,Be.hasHatShadow.value=0;const s=()=>{Yt.mirror.render(pt,e),xi.render()};if(e===Pe)Sn.draw(s);else{Eh.camera=e;try{s()}finally{Eh.camera=Pe}}}requestAnimationFrame(mm);let gc="stockings",io=!0,vu="quick";const mt=i=>document.getElementById(i),Cr=mt("swatches"),Ch=mt("btn-unpin"),Vn=i=>mt(i),yu=new Map,Lf=i=>Math.round(i*100)+"%",cs=i=>String(i).padStart(2,"0"),ow=i=>cs(Math.floor(i))+":"+cs(Math.round(i*60)%60);function ci(i,e,t,n,s=1,r=.01,o=Lf,a=0){const c=document.createElement("label");c.className="control",c.innerHTML=`<span class="scale">${t}<output for="${e}"></output></span>
    <input id="${e}" type="range" min="${a}" max="${s}" step="${r}" aria-label="${t}">`;const l=c.querySelector("input"),u=c.querySelector("output");yu.set(e,h=>{l.value=String(h);const d=Number(l.min);l.style.setProperty("--fill",Lf((h-d)/(s-d))),u.value=o(h)}),l.oninput=()=>n(l.valueAsNumber),mt(i).append(c)}const gm=["original","cottonAnkle","velvet80","thighHighStripe","pearlWhite","diamond"];function _o(i){vu=i;const e=W?.def.fabric.wardrobeOnly?gm:Dp;for(const t of["quick","high","all"])mt("filter-"+t).setAttribute("aria-pressed",String(i===t));for(const t of Cr.querySelectorAll("button")){const n=t.dataset.preset;t.hidden=i==="high"&&un[n].category!=="thighHigh"||i==="quick"&&!e.includes(n)}}function Za(i){return(i.denier??40)>=40&&i.colorId!=="nude"&&i.weave!=="fishnet"&&i.weave!=="floral"&&(i.length==="full"||i.cuff!=="lace")}const xu=new Map;function aw(){ci("denier-control","hosiery-denier","厚度 · 丹尼数",t=>Oe.setHosieryConfig({denier:t}),120,1,t=>t+"D",10);const i=Vn("hosiery-custom-color");i.oninput=()=>Oe.setHosieryConfig({colorId:"custom",customHex:i.value});function e(t,n,s,r){const o=t==="colorId"?"color":t,a=document.createElement("button");a.dataset[o]=String(n),r?(a.style.setProperty("--chip",r),a.title=s,a.setAttribute("aria-label",s)):a.textContent=s,a.onclick=()=>Oe.setHosieryConfig({[t]:n}),xu.set(a,{key:t,value:n}),mt(o+"-options").insertBefore(a,r?i:null)}for(const t of[10,20,40,80,120])e("denier",t,t+"D");for(const t of Object.keys(za)){const[n,s]=za[t];e("colorId",t,n,s)}for(const[t,n]of[["plain","平纹"],["fishnet","渔网"],["diamond","菱格"],["floral","花卉"],["gradient","渐变"]])e("weave",t,n);for(const[t,n]of[["original","原版"],["matte","哑光"],["shimmer","微闪"],["silk","丝光"],["cotton","棉袜"]])e("finish",t,n);for(const t of Object.keys(Ha))e("cotton",t,Ha[t][1]);e("length","full","连裤袜"),e("length","thighHigh","过膝袜"),e("length","ankle","短袜"),e("cuff","flat","平口"),e("cuff","lace","蕾丝"),e("cuff","stripe","双线"),e("cuff","satin","缎面"),e("cuff","rib","罗纹")}function Lt(){const i=W?.footwear,e=!!W?.def.fabric.wardrobeOnly,t=i?.removed.some(Boolean)&&!i.hidden;mt("shoe-status").textContent=sn?"正在脱鞋":t?i?.removed[0]?"左鞋已脱":"右鞋已脱":"鞋子";for(const l of document.querySelectorAll("[data-shoes]"))l.setAttribute("aria-pressed",t?"mixed":String(l.dataset.shoes==="off"==!!i?.hidden));for(const l of document.querySelectorAll("[data-stockings]"))l.setAttribute("aria-pressed",String(l.dataset.stockings==="on"===(i?.stockingsVisible??!0)));const n=Yt.state();for(const l of document.querySelectorAll("[data-stage]"))l.setAttribute("aria-pressed",String(n.preset===l.dataset.stage));for(const l of Cr.querySelectorAll("button"))l.setAttribute("aria-pressed",String(i?.stockingsVisible!==!1&&l.dataset.preset===ds.value));const s=ae?.hosieryConfig??mo.original;It.setFabric(s.denier,s.finish==="cotton");for(const[l,{key:u,value:h}]of xu)l.setAttribute("aria-pressed",String(!l.hidden&&s[u]===h));const r=Vn("hosiery-custom-color");r.value=s.customHex,r.classList.toggle("active",s.colorId==="custom"),mt("cotton-options").hidden=s.finish!=="cotton",mt("cuff-options").hidden=s.length==="full",mt("hem-row").hidden=e||s.length==="full";const o=ae?.getRainState(),a={"hosiery-denier":s.denier,gloss:ae?.getGloss()??.35,time:n.time,azimuth:n.azimuth,"mirror-blur":n.mirrorBlur,"mirror-opacity":n.mirrorOpacity,"soft-light":n.softLight,"voice-volume":dt.voice.state().voiceVolume,volume:It.getVolume(),breeze:W?.cloth.getState().breeze??0};for(const[l,u]of yu)u(a[l]??o?.[l.slice(5)]??1);Vn("chk-rain").checked=!!o?.enabled,mt("rain-controls").hidden=!o?.enabled,Vn("chk-lock-light").checked=n.lockLight,Vn("chk-mirror").checked=n.mirrorEnabled,mt("mirror-controls").hidden=!n.mirrorEnabled,Vn("chk-rim").checked=n.rimEnabled,Vn("chk-bloom").checked=Wa.enabled,Vn("chk-outlines").checked=io,Vn("chk-leg-reaction").checked=Ga,Vn("chk-leg-reaction").disabled=!!W&&W.animation.posture!=="stand";const c=W?.cloth.getState().pinnedCount??0;Ch.disabled=!c,Ch.textContent="松开固定点 · "+c}function If(){const i=!!W?.def.fabric.wardrobeOnly;mt("shoe-status").parentElement.hidden=!!W?.footwear.assembled,mt("stockings-visibility").hidden=i,mt("damage-controls").hidden=i,mt("fabric-help").hidden=i,mt("outfit-help").hidden=!i,Vn("chk-leg-reaction").parentElement.hidden=i,Mh.hidden=i;const e=i?gm:Dp,t=Object.keys(un).filter(s=>!i||Za(mo[s])),n=W?.def.fabric.originalLight?"#e6d7df":un.original.swatch;mt("color-options").querySelector('[data-color="original"]').style.setProperty("--chip",n),Vn("hosiery-denier").min=i?"40":"10";for(const[s,{key:r,value:o}]of xu)s.hidden=i&&!Za({[r]:o});ds.replaceChildren(...t.map(s=>new Option(un[s].label,s))),ds.value=ae?.hosieryPreset??"original",Cr.replaceChildren(),mt("filter-all").querySelector("b").textContent=String(t.length),mt("filter-high").querySelector("b").textContent=String(t.filter(s=>un[s].category==="thighHigh").length);for(const s of[...e,...t.filter(r=>!e.includes(r))]){const r=un[s],o=document.createElement("button"),a=document.createElement("i");a.style.background=s==="original"?n:r.swatch,o.append(a,r.label),o.dataset.preset=s,o.onclick=()=>Oe.setHosieryPreset(s),Cr.append(o)}_o(vu)}function lw(){for(const l of document.querySelectorAll("[data-shoes]"))l.onclick=()=>l.dataset.shoes==="off"?iw():void Oe.setShoes(!0).catch(u=>mn(u.message));for(const l of document.querySelectorAll("[data-stockings]"))l.onclick=()=>Oe.setStockingsVisible(l.dataset.stockings==="on");aw();for(const l of document.querySelectorAll("[role=tab]"))l.onclick=()=>Oe.setTab(l.id.slice(4));for(const l of document.querySelectorAll("[data-stage]"))l.onclick=()=>Oe.setStagePreset(l.dataset.stage);for(const l of["quick","all","high"])mt("filter-"+l).onclick=()=>_o(l);mt("btn-hem-reset").onclick=()=>Oe.resetHems(),mt("btn-screenshot").onclick=vm,mt("btn-hide-hud").onclick=()=>Oe.setHudHidden(!0),mt("btn-show-hud").onclick=()=>Oe.setHudHidden(!1),Ch.onclick=()=>Oe.unpinAll(),ci("gloss-control","gloss","光泽度",Oe.setGloss);const i={density:"雨滴密度",size:"雨滴大小",speed:"流动速度",trail:"水痕长度",moisture:"湿润程度",specular:"高光强度"};for(const[l,u]of Object.entries(i))ci("rain-controls","rain-"+l,u,h=>Oe.setRainParams({[l]:h}),2);ci("light-controls","time","时间",l=>Oe.setLighting({time:l}),24,1/60,ow),ci("light-controls","azimuth","光线方向",l=>Oe.setLighting({azimuth:l}),360,.01,l=>Math.round(l)+"°"),ci("light-controls","soft-light","柔光补偿",l=>Oe.setLighting({softLight:l})),ci("mirror-controls","mirror-blur","倒影模糊",l=>Oe.setMirror(Yt.mirror.enabled,l),10,.1,l=>l.toFixed(1)),ci("mirror-controls","mirror-opacity","倒影浓度",l=>Oe.setMirror(Yt.mirror.enabled,void 0,l)),ci("sound-controls","voice-volume","语音音量",Oe.setVoiceVolume),ci("sound-controls","volume","织物与雨声",Oe.setAudioVolume),ci("interaction-controls","breeze","微风吹拂",Oe.setBreeze);const e={rain:Oe.setRain,"lock-light":l=>Oe.setLighting({lockLight:l}),mirror:Oe.setMirror,bloom:Oe.setBloomEnabled,outlines:Oe.setOutlinesEnabled,rim:Oe.setRimLightEnabled,"leg-reaction":Oe.setLegReaction};for(const[l,u]of Object.entries(e)){const h=Vn("chk-"+l);h.onchange=()=>u(h.checked)}Oe.setTab("stockings"),Xa(),Lt();const t=mt("workbench"),n=mt("panel-toggle"),s=mt("instructions"),r=mt("btn-help"),o=matchMedia("(max-width: 860px), (max-height: 500px)");function a(l){s.hidden=!l,r.setAttribute("aria-expanded",String(l))}function c(l){t.hidden=!l,n.setAttribute("aria-expanded",String(l)),n.setAttribute("aria-label",l?"收起设置":"展开设置"),n.querySelector("span").textContent=l?"收起":"设置",l&&o.matches&&a(!1)}c(!o.matches),o.addEventListener("change",()=>c(!o.matches)),n.onclick=()=>c(t.hidden),r.onclick=()=>{s.hidden&&o.matches&&c(!1),a(s.hidden)},document.addEventListener("keydown",l=>{l.key==="Escape"&&(s.hidden?o.matches&&c(!1):a(!1))}),ut.addEventListener("pointerdown",()=>a(!1))}function vm(){const i=new Date,e=document.createElement("a");e.download=Xi+"-silk-"+i.getFullYear()+cs(i.getMonth()+1)+cs(i.getDate())+"-"+cs(i.getHours())+cs(i.getMinutes())+cs(i.getSeconds())+".png",e.href=Oe.captureCleanDataUrl(),e.click(),mn("已保存高清截图")}window.addEventListener("keydown",i=>{i.repeat||i.ctrlKey||i.metaKey||i.altKey||i.isComposing||(i.code==="KeyF"&&Ve?.cloth&&W?.cloth.getState().activeChain&&(W.cloth.pin()?(It.handleClothEvent("pin"),mn("已固定"),Lt()):mn("最多固定 4 处")),i.code==="Escape"&&(Pn(),Rr()),i.code==="KeyH"&&Oe.setHudHidden(!document.body.classList.contains("hud-hidden")),i.code==="KeyP"&&!i.target?.matches("input,select,textarea,[contenteditable]")&&vm())});const Oe={setCharacter:pu,setTouchReaction(i){wh.checked=i,dt.setEnabled(i)},setVoiceEnabled(i){mr.checked=i,dt.voice.setEnabled(i)},triggerTouchReaction(i){dt.trigger(i)},setVoiceVolume(i){dt.voice.setVolume(i)},setGloss(i){Oe.setStockingsVisible(!0),ae?.setGloss(i),Lt()},setRain(i,e){typeof i=="object"&&(e=i,i=i.enabled??!0),e&&ae?.setRainParams(e),ae?.setRainEnabled(i),Lt()},setRainParams(i){ae?.setRainParams(i),Lt()},setHemOffset(i,e){ae?.setHemOffset(i==="left"?1:i==="right"?-1:i,e)},getHemOffsets(){return ae?.hemOffsets},resetHems(){ae?.resetHems()},setStagePreset(i){Yt.setPreset(i),Lt()},setLighting(i,e,t){Yt.setLighting(typeof i=="number"?{time:i,azimuth:e,lockLight:t}:i),Lt()},setMirror(i,e,t){typeof i=="object"&&({blur:e,opacity:t}=i,i=i.enabled),Yt.mirror.enabled=i,e!==void 0&&(Yt.mirror.blur=Ae.clamp(e,0,10)),t!==void 0&&(Yt.mirror.opacity=Ae.clamp(t,0,1)),Lt()},setBloomEnabled(i){Wa.enabled=i,Lt()},setOutlinesEnabled(i){io=i,W?.setOutlinesVisible(i),Lt()},setRimLightEnabled(i){Yt.setRimLightEnabled(i),Lt()},setBreeze(i){W?.cloth.setBreeze(i),Lt()},setLegReaction(i){Ga=i,W?.legs.setEnabled(i&&W.animation.posture==="stand"),Lt()},setAudioVolume(i){It.setVolume(i),navigator.userActivation.isActive&&It.unlock(),Lt()},audioEvent(i){It.handleFabricEvent(i)},setTab(i){gc=i;for(const e of document.querySelectorAll("[role=tab]")){const t=e.id.slice(4);e.setAttribute("aria-selected",String(i===t)),mt(t).hidden=i!==t}document.querySelector(".content").scrollTop=0},setHudHidden(i){document.body.classList.toggle("hud-hidden",i),i&&document.activeElement?.blur()},captureCleanDataUrl(){return $a(0),ut.toDataURL("image/png")},unpinAll(){W?.cloth.unpinAll(),Lt()},legDiagnostics(){return W?.legs.getDiagnostics()},clothState(){return W?.cloth.getState()},dragClothSample(i="cape"){if(!W)return null;const e=new Oa;for(const t of W.cloth.samples(i)){const n=t.project(Pe);if(!(Math.abs(n.x)>.96||Math.abs(n.y)>.96||n.z>1)&&(e.setFromCamera(new Me(n.x,n.y),Pe),Rh(e).cloth?.node.kind===i))return[(n.x*.5+.5)*ut.clientWidth,(.5-n.y*.5)*ut.clientHeight]}return null},get ready(){return on},summary(){return!W||!ae?null:{character:Xi,characters:Object.keys(go),renderMode:Ar,outlines:io&&W.renderMode==="toon"?W.outlineCount:0,parts:W.parts,meshCount:W.meshes.length,surfaces:W.meshes.map(({material:i,geometry:e,visible:t})=>({name:i.name,visible:t,vertices:e.attributes.position.count,triangles:(e.index?.count??e.attributes.position.count)/3})),boneCount:W.boneCount,separateUnderlayGeometry:ae.underlayGeometry!==null&&ae.underlayGeometry!==ae.geometry,stockings:{material:W.stockings.material.name,vertices:ae.vertexTotal,triangles:ae.triangleTotal,hasDetailNormal:ae.uniforms.uHasDetailNormal.value>.5,presets:Array.from(ds.options,i=>i.value)}}},chartScreenPoint(i,e,t){const n=ae?.chartPoint(i,e,t);return!n||!ae?null:(ae.mesh.localToWorld(n).project(Pe),[(n.x*.5+.5)*ut.clientWidth,(.5-n.y*.5)*ut.clientHeight])},auditDamage(){return ae?.auditDamage()},focusKnit(i,e,t){if(!ae||W?.def.fabric.wardrobeOnly)return;const n=t&&ae.chartPoint(...t),s=n?ae.mesh.localToWorld(n):ae.anchorWorld();s&&(Pt=null,st.target.copy(s),Pe.position.copy(s).addScaledVector(new C(...i).normalize(),.5),Pe.zoom=Math.tan(Ae.degToRad(Pe.fov*.5))/e,Pe.updateProjectionMatrix(),Pe.lookAt(s),Pe.updateMatrixWorld())},setView(i){i==="legs"&&W?.def.fabric.wardrobeOnly&&(i="full"),Pt=null,st.enabled=!0,Pe.zoom=1,Pe.updateProjectionMatrix(),yi.set(!1),qa();const e=rl(i,W);Pe.position.copy(e.pos),st.target.copy(e.target),st.update(),yo(i)},setCamera(i,e){yo("free"),Pt=null,st.enabled=!0,Pe.zoom=1,Pe.updateProjectionMatrix(),qa(),Pe.position.set(i[0],i[1],i[2]),st.target.set(e[0],e[1],e[2]),st.update()},setRenderMode(i){xo(i,!1)},setHosieryConfig(i){if(ae){if(W?.def.fabric.wardrobeOnly){const e=ae.hosieryConfig;if(i.length&&i.length!=="full"&&!i.cuff&&e.cuff==="lace"&&(i={...i,cuff:"flat"}),!Za({...e,...i}))return}Oe.setStockingsVisible(!0),ae.setHosieryConfig(i),ds.value=ae.hosieryPreset,ae.hosieryConfig.length!=="thighHigh"&&vu==="high"&&_o("all"),Lt()}},setHosieryPreset(i){!ae||!Object.hasOwn(un,i)||W?.def.fabric.wardrobeOnly&&!Za(mo[i])||(i==="original"&&dt.clear(),Oe.setStockingsVisible(!0),ae.setHosieryPreset(i),ds.value=i,Cr.querySelector('[data-preset="'+i+'"]')?.hidden&&_o("all"),Lt(),gc==="stockings"&&Cr.querySelector("[aria-pressed=true]")?.scrollIntoView({block:"nearest"}))},setSway(i){Si=i,Sh.checked=i},resetPose(){Pn(),dt.clear(),W?.resetPose()},seatAudit(){return W?.seatAudit()},setFreeCamera(i){yi.set(i)},setShoeDragProgress(i,e){if(!W||W.footwear.assembled||!ae||Ve||sn||!on||i!==0&&i!==1||W.footwear.removed[i]||!Number.isFinite(e))return!1;if(!At){if(W.footwear.needsPose)return!1;Pn(),At={pointerId:-1,side:i,x:0,y:0,scale:0,progress:0},W.footwear.begin(i,ae),dt.trigger("shoeDrag")}return At.side!==i?!1:(gu(e),!0)},releaseShoeDrag(i=!0){fs(i)},sockScreenPoint(i,e="instep"){if(!ae||!W)return null;Pe.updateMatrixWorld();const t=new Oa,n=ut.getBoundingClientRect();for(const s of ae.footSamples(i,e)){const r=s.clone().project(Pe);if(Math.abs(r.x)>.93||Math.abs(r.y)>.91||r.z>1)continue;t.setFromCamera(new Me(r.x,r.y),Pe);const o=Rh(t).hit;if(!o?.foot||(o.bind.x>0?0:1)!==i||o.pointWorld.distanceTo(s)>.008)continue;const a=W.footwear.pick(t);if(!(a&&a.distance<=o.pointWorld.distanceTo(t.ray.origin)+.001))return{x:n.left+(1+r.x)*n.width/2,y:n.top+(1-r.y)*n.height/2,world:o.pointWorld.toArray(),bind:o.bind.toArray(),pixelsPerMeter:n.height*Pe.zoom/(2*Pe.position.distanceTo(o.pointWorld)*Math.tan(Ae.degToRad(Pe.fov/2)))}}return null},shoeScreenPoint(i){Pe.updateMatrixWorld();const e=ae&&W?.footwear.sample(i,Pe,ae);if(!e)return null;const t=ut.getBoundingClientRect();return[t.left+(1+e.x)*t.width/2,t.top+(1-e.y)*t.height/2]},reviewBounds(){if(!W)return;Pe.updateMatrixWorld();const i=new C,e=n=>{let s=1/0,r=-1/0;for(const o of n)for(let a=0;a<o.geometry.attributes.position.count;a++)o.getVertexPosition(a,i).applyMatrix4(o.matrixWorld).project(Pe),s=Math.min(s,i.y),r=Math.max(r,i.y);return[s,r]},t=W.footwear.bounds(Pe);return{head:e([...W.hatMeshes,...W.hairMeshes]),face:e(W.faceMeshes),feet:[t[0][1],t[1][1]]}},footBounds(i=!1){return Pe.updateMatrixWorld(),W?.footwear.bounds(i?Pe:void 0)},footAudit(i=!1){return W?.footwear.audit(i)},footProfile(i=0){return W?.footwear.profile(i)},setStockingsVisible(i){if(!W||!ae||W.def.fabric.wardrobeOnly||W.footwear.stockingsVisible===i)return;Pn(),Ve&&!Ve.cloth&&ps(new PointerEvent("pointercancel",{pointerId:Ve.pointerId})),W.footwear.setStockings(i,ae),(W.animation.posture==="stand"||W.animation.posture==="squat"&&(W.def.foot.strategy==="closed"||W.footwear.continuation))&&W.footwear.needsSoleContact&&W.ground(),Lt()},async setShoes(i){await Oe.setFootwear(i?"shoes":W?.footwear.stockingsVisible?"socked":"barefoot")},async setFootwear(i){if(!W||!ae||W.footwear.assembled)return;Pn(),Rr();const e=W;Ve&&!Ve.cloth&&ps(new PointerEvent("pointercancel",{pointerId:Ve.pointerId})),fs(),await e.footwear.set(i,ae),e===W&&(e.updatePose(0),e.footwear.tick(),e.animation.posture==="stand"&&e.ground(),Lt())},async setProp(i){if(i!=="auto"&&i!=="none"){if(await Wi.ready,!Wi.getManifest().some(t=>t.id===i)){mn("家具不可用");return}if(W&&i.startsWith("bed")&&!Object.hasOwn(W.animation.actions,"LieLapPillow")){mn("当前服装没有对应的躺姿");return}}if(Li.value=mi=i,!W)return;const e=W.animation.posture;if(i==="none"&&(e==="sit"||e==="lie"))Oe.setAnimation(W.def.defaultAnimation);else if(i!=="auto"&&i!=="none"&&(e==="stand"||e==="squat"))Oe.setAnimation(i.startsWith("bed")?"LieLapPillow":"SitLoop");else{await Ya(W,e!=="stand");return}await mc},setAnimation(i){if(!W)return;const e=W.animation.posture,t=W.animation.id!==i,n=W.animation.setAnimation(i,!Si);return Is.value=i,t&&(Pn(),Rr()),t&&(n!=="stand"||e!=="stand")?(fs(),Ve&&ps(new PointerEvent("pointercancel",{pointerId:Ve.pointerId})),W.legs.setEnabled(Ga&&n==="stand"),W.updatePose(0),W.capturePosture(),(n==="stand"||n==="squat")&&mi!=="none"&&(Li.value=mi="auto"),mc=Ya(W,!0),Lt()):(W.updatePose(0),t&&n==="stand"&&W.ground()),n},setExpression(i){W&&(dt.clear(),W.animation.setExpression(i,!Si),sl(i),W.updatePose(0))},setBlink(i){W?.animation.setBlink(i),W?.updatePose(0)},setLookAt(i,e){W?.animation.setLookAt(i,e,!Si),W?.updatePose(0)},animationSummary(){return W?{...W.animation.summary(),frozen:!Si||!!ae?.healing}:null},async sampleBodyFrame(i){const e=W;if(!e||Si||!Number.isInteger(i))throw Error("请先暂停动作并选择原片帧号");if(await mc,e!==W||Si)throw Error("角色或播放状态已变化");const{frames:t,fps:n}=e.animation.summary();if(i<0||i>=t)throw RangeError("帧号超出动作范围");e.animation.reset();const s=Math.min(i/Math.max(1,t-1),1-Number.EPSILON)*t/n;e.animation.update(s),e.updatePose(0),e.footwear.tick()},pickVertex(i,e){return ae?ae.pickVertex(i,e):-1},screenOfVertex(i){if(!ae)return[0,0];const e=new C;ae.mesh.getVertexPosition(i,e),ae.mesh.localToWorld(e),e.project(Pe);const t=ut.getBoundingClientRect();return[t.left+(e.x*.5+.5)*t.width,t.top+(-e.y*.5+.5)*t.height]},regionCheck(){return ae?ae.regionCheck():null},tearScreenPoint(i){if(!ae)return null;const e=new C;if(!ae.tearAnchorPosition(i,e))return null;ae.mesh.localToWorld(e),e.project(Pe);const t=ut.getBoundingClientRect();return[t.left+(e.x*.5+.5)*t.width,t.top+(-e.y*.5+.5)*t.height]},stockingAtScreen(i,e){return ae?(Ps(i,e),Zt.setFromCamera(Ci,Pe),!!ae.raycast(Zt)):!1},isHoleAtScreen(i,e){if(!ae)return!1;Ps(i,e),Zt.setFromCamera(Ci,Pe);const t=ae.raycast(Zt);return t?ae.isInHole3D(t.anchorRest,t.foot):!1},state(){return ae?{character:Xi,footwear:W?.footwear.mode??"shoes",shoesRemoved:W?[...W.footwear.removed]:[!1,!1],shoeDragging:!!At,skinPress:Sn.state(),nativeLace:ae?.uniforms.uFaessySeam.value===1,shoeAssist:!!sn,shoeMoving:!!W?.footwear.needsPose,handStyle:"bare",...W?.footwear.hand?.state(),shoeDragProgress:W?.footwear.progress??0,footKnit:ae.footState(),barefootLoaded:W?.footwear.loaded??!1,footSkinVisible:W?.footwear.visibleSides??[!1,!1],shoesHidden:W?.footwear.hidden??!1,stockingsVisible:W?.footwear.stockingsVisible??!0,legStockingsVisible:W?.stockings.visible??!1,sockVisible:W?.footwear.sockVisible??!1,shoeProgress:W?.footwear.progress??0,posture:W?.animation.posture,prop:Ea,propMode:mi,seat:W?.seat,characterOffset:W?.root.position.toArray(),hemTop:ae.hemTop,fps:Number(ja.toFixed(1)),hosieryPreset:ae.hosieryPreset,hosieryConfig:ae.hosieryConfig,gloss:ae.getGloss(),hemOffsets:ae.hemOffsets,hemDragging:ae.isHemDragging(),rain:ae.getRainState(),stage:Yt.state().preset,lighting:Yt.state(),mirrorEnabled:Yt.mirror.enabled,mirrorBlur:Yt.mirror.blur,mirrorOpacity:Yt.mirror.opacity,bloom:Wa.enabled,outlines:io,legReaction:W?.legs.enabled,cloth:W?.cloth.getState(),audioVolume:It.getVolume(),foley:It.state(),tab:gc,touchReaction:dt.state(),hudHidden:document.body.classList.contains("hud-hidden"),tears:ae.getTearStates(),damage:ae.damageState,redoCount:ae.redoCount,waves:ae.getWaveStates(),strain:ae.getStrain(),healing:ae.healing,camera:{moving:Pt!==null,free:yi.active,pos:Pe.position.toArray().map(i=>Number(i.toFixed(4))),target:st.target.toArray().map(i=>Number(i.toFixed(4)))},renderInfo:{memory:{...pt.info.memory},programs:pt.info.programs?.length??0,calls:um,triangles:dm}}:null}};Ja||(window.__fabric=Oe);lw();const cw=Ja?null:new URLSearchParams(location.search),vc=cw?.get("character");pu(vc&&Object.hasOwn(go,vc)?vc:"munin").catch(console.error);
