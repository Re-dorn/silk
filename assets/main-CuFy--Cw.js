import{loadAsset as so,fetchAsset as pr,mediaSource as Fp,published as ah,prepareCharacter as Up,retainCharacter as Op}from"./assets-CMn8LM36.js";/* empty css               */import"./pagesSite-DF5cmZBD.js";const lh="180",xs={ROTATE:0,DOLLY:1,PAN:2},Xs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bp=0,Jh=1,Hp=2,af=1,lf=2,Li=3,qn=0,cn=1,In=2,Fi=0,qs=1,Gr=2,Qh=3,ya=4,zp=5,ys=100,Vp=101,Gp=102,Wp=103,Xp=104,jp=200,qp=201,Yp=202,Kp=203,Zl=204,Jl=205,$p=206,Zp=207,Jp=208,Qp=209,em=210,tm=211,nm=212,im=213,sm=214,Ql=0,ec=1,tc=2,Zs=3,nc=4,ic=5,sc=6,rc=7,cf=0,rm=1,om=2,Ui=0,hf=1,uf=2,df=3,ff=4,pf=5,mf=6,gf=7,eu="attached",am="detached",vf=300,Js=301,Qs=302,oc=303,ac=304,Fa=306,Mi=1e3,Un=1001,_a=1002,jt=1003,yf=1004,Nr=1005,rn=1006,Qo=1007,oi=1008,Yn=1009,_f=1010,xf=1011,Wr=1012,ch=1013,ts=1014,Xn=1015,ci=1016,hh=1017,uh=1018,Xr=1020,Mf=35902,Sf=35899,bf=1021,wf=1022,on=1023,er=1026,jr=1027,Ua=1028,dh=1029,Tf=1030,fh=1031,ph=1033,ea=33776,ta=33777,na=33778,ia=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37808,gc=37809,vc=37810,yc=37811,_c=37812,xc=37813,Mc=37814,Sc=37815,bc=37816,wc=37817,Tc=37818,Ec=37819,Ac=37820,Rc=37821,Cc=36492,Pc=36494,Dc=36495,Lc=36283,Ic=36284,Nc=36285,kc=36286,qr=2300,Yr=2301,qa=2302,tu=2400,nu=2401,iu=2402,lm=2500,cm=0,Ef=1,Fc=2,hm=3200,um=3201,mh=0,dm=1,vi="",kt="srgb",_n="srgb-linear",xa="linear",mt="srgb",As=7680,su=519,fm=512,pm=513,mm=514,Af=515,gm=516,vm=517,ym=518,_m=519,Uc=35044,tr=35048,ru="300 es",yi=2e3,Ma=2001;class bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ou=1234567;const Ur=Math.PI/180,nr=180/Math.PI;function hi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function gh(i,e){return(i%e+e)%e}function xm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mm(i,e,t){return i!==e?(t-i)/(e-i):0}function Or(i,e,t){return(1-t)*i+t*e}function Sm(i,e,t,n){return Or(i,e,1-Math.exp(-t*n))}function bm(i,e=1){return e-Math.abs(gh(i,e*2)-e)}function wm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Em(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Am(i,e){return i+Math.random()*(e-i)}function Rm(i){return i*(.5-Math.random())}function Cm(i){i!==void 0&&(ou=i);let e=ou+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pm(i){return i*Ur}function Dm(i){return i*nr}function Lm(i){return(i&i-1)===0&&i!==0}function Im(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function km(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Te={DEG2RAD:Ur,RAD2DEG:nr,generateUUID:hi,clamp:Qe,euclideanModulo:gh,mapLinear:xm,inverseLerp:Mm,lerp:Or,damp:Sm,pingpong:bm,smoothstep:wm,smootherstep:Tm,randInt:Em,randFloat:Am,randFloatSpread:Rm,seededRandom:Cm,degToRad:Pm,radToDeg:Dm,isPowerOfTwo:Lm,ceilPowerOfTwo:Im,floorPowerOfTwo:Nm,setQuaternionFromProperEuler:km,normalize:gt,denormalize:ri};class fe{constructor(e=0,t=0){fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==d||c!==f||u!==g){let m=1-a;const p=l*d+c*f+u*g+h*v,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const w=Math.sqrt(_),x=Math.atan2(w,p*M);m=Math.sin(m*x)/w,a=Math.sin(a*x)/w}const y=a*M;if(l=l*m+d*y,c=c*m+f*y,u=u*m+g*y,h=h*m+v*y,m===1-a){const w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(au.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ya.copy(this).projectOnVector(e),this.sub(Ya)}reflect(e){return this.sub(Ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ya=new P,au=new Rt;class Je{constructor(e,t,n,s,r,o,a,l,c){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],_=s[4],y=s[7],w=s[2],x=s[5],A=s[8];return r[0]=o*v+a*M+l*w,r[3]=o*m+a*_+l*x,r[6]=o*p+a*y+l*A,r[1]=c*v+u*M+h*w,r[4]=c*m+u*_+h*x,r[7]=c*p+u*y+h*A,r[2]=d*v+f*M+g*w,r[5]=d*m+f*_+g*x,r[8]=d*p+f*y+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ka.makeScale(e,t)),this}rotate(e){return this.premultiply(Ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ka=new Je;function Rf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fm(){const i=Kr("canvas");return i.style.display="block",i}const lu={};function $r(i){i in lu||(lu[i]=!0,console.warn(i))}function Um(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const cu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Om(){const i={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_n]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}const ht=Om();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Rs;class Bm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=Kr("canvas")),Rs.width=e.width,Rs.height=e.height;const s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Kr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hm=0;class vh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($a(s[o].image)):r.push($a(s[o]))}else r=$a(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function $a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zm=0;const Za=new P;class Gt extends bs{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=Un,s=Un,r=rn,o=oi,a=on,l=Yn,c=Gt.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=hi(),this.name="",this.source=new vh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Za).x}get height(){return this.source.getSize(Za).y}get depth(){return this.source.getSize(Za).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mi:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mi:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=vf;Gt.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,s=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,y=(f+1)/2,w=(p+1)/2,x=(u+d)/4,A=(h+v)/4,R=(g+m)/4;return _>y&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=x/n,r=A/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=x/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=R/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vm extends bs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Gt(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new vh(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends Vm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Cf extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gm extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),uo.subVectors(this.max,Mr),Cs.subVectors(e.a,Mr),Ps.subVectors(e.b,Mr),Ds.subVectors(e.c,Mr),Hi.subVectors(Ps,Cs),zi.subVectors(Ds,Ps),as.subVectors(Cs,Ds);let t=[0,-Hi.z,Hi.y,0,-zi.z,zi.y,0,-as.z,as.y,Hi.z,0,-Hi.x,zi.z,0,-zi.x,as.z,0,-as.x,-Hi.y,Hi.x,0,-zi.y,zi.x,0,-as.y,as.x,0];return!Ja(t,Cs,Ps,Ds,uo)||(t=[1,0,0,0,1,0,0,0,1],!Ja(t,Cs,Ps,Ds,uo))?!1:(fo.crossVectors(Hi,zi),t=[fo.x,fo.y,fo.z],Ja(t,Cs,Ps,Ds,uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ti=[new P,new P,new P,new P,new P,new P,new P,new P],$n=new P,ho=new hn,Cs=new P,Ps=new P,Ds=new P,Hi=new P,zi=new P,as=new P,Mr=new P,uo=new P,fo=new P,ls=new P;function Ja(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);const a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Wm=new hn,Sr=new P,Qa=new P;class di{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);const t=Sr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(Qa)),this.expandByPoint(Sr.copy(e.center).sub(Qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ei=new P,el=new P,po=new P,Vi=new P,tl=new P,mo=new P,nl=new P;class ws{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){el.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(el);const r=e.distanceTo(t)*.5,o=-this.direction.dot(po),a=Vi.dot(this.direction),l=-Vi.dot(po),c=Vi.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(el).addScaledVector(po,d),f}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);const n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){tl.subVectors(t,e),mo.subVectors(n,e),nl.crossVectors(tl,mo);let o=this.direction.dot(nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,e);const l=a*this.direction.dot(mo.crossVectors(Vi,mo));if(l<0)return null;const c=a*this.direction.dot(tl.cross(Vi));if(c<0||l+c>o)return null;const u=-a*Vi.dot(nl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fe{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,g,v,m){Fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,v,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,v=c*h;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-v*h}else if(e.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,jm)}lookAt(e,t,n){const s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Gi.crossVectors(n,Dn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Gi.crossVectors(n,Dn)),Gi.normalize(),go.crossVectors(Dn,Gi),s[0]=Gi.x,s[4]=go.x,s[8]=Dn.x,s[1]=Gi.y,s[5]=go.y,s[9]=Dn.y,s[2]=Gi.z,s[6]=go.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],_=n[7],y=n[11],w=n[15],x=s[0],A=s[4],R=s[8],S=s[12],b=s[1],T=s[5],D=s[9],N=s[13],I=s[2],O=s[6],F=s[10],G=s[14],U=s[3],z=s[7],B=s[11],q=s[15];return r[0]=o*x+a*b+l*I+c*U,r[4]=o*A+a*T+l*O+c*z,r[8]=o*R+a*D+l*F+c*B,r[12]=o*S+a*N+l*G+c*q,r[1]=u*x+h*b+d*I+f*U,r[5]=u*A+h*T+d*O+f*z,r[9]=u*R+h*D+d*F+f*B,r[13]=u*S+h*N+d*G+f*q,r[2]=g*x+v*b+m*I+p*U,r[6]=g*A+v*T+m*O+p*z,r[10]=g*R+v*D+m*F+p*B,r[14]=g*S+v*N+m*G+p*q,r[3]=M*x+_*b+y*I+w*U,r[7]=M*A+_*T+y*O+w*z,r[11]=M*R+_*D+y*F+w*B,r[15]=M*S+_*N+y*G+w*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=h*m*c-v*d*c+v*l*f-a*m*f-h*l*p+a*d*p,_=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,y=u*v*c-g*h*c+g*a*f-o*v*f-u*a*p+o*h*p,w=g*h*l-u*v*l-g*a*d+o*v*d+u*a*m-o*h*m,x=t*M+n*_+s*y+r*w;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/x;return e[0]=M*A,e[1]=(v*d*r-h*m*r-v*s*f+n*m*f+h*s*p-n*d*p)*A,e[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*A,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*A,e[4]=_*A,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*A,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*A,e[8]=y*A,e[9]=(g*h*r-u*v*r-g*n*f+t*v*f+u*n*p-t*h*p)*A,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*A,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*A,e[12]=w*A,e[13]=(u*v*s-g*h*s+g*n*d-t*v*d-u*n*m+t*h*m)*A,e[14]=(g*a*s-o*v*s-g*n*l+t*v*l+o*n*m-t*a*m)*A,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,v=o*u,m=o*h,p=a*h,M=l*c,_=l*u,y=l*h,w=n.x,x=n.y,A=n.z;return s[0]=(1-(v+p))*w,s[1]=(f+y)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(f-y)*x,s[5]=(1-(d+p))*x,s[6]=(m+M)*x,s[7]=0,s[8]=(g+_)*A,s[9]=(m-M)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ls.set(s[0],s[1],s[2]).length();const o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zn.copy(this);const c=1/r,u=1/o,h=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,t.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=yi,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===yi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ma)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=yi,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===yi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ma)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ls=new P,Zn=new Fe,Xm=new P(0,0,0),jm=new P(1,1,1),Gi=new P,go=new P,Dn=new P,uu=new Fe,du=new Rt;class Kn{constructor(e=0,t=0,n=0,s=Kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kn.DEFAULT_ORDER="XYZ";class yh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qm=0;const fu=new P,Is=new Rt,Ai=new Fe,vo=new P,br=new P,Ym=new P,Km=new Rt,pu=new P(1,0,0),mu=new P(0,1,0),gu=new P(0,0,1),vu={type:"added"},$m={type:"removed"},Ns={type:"childadded",child:null},il={type:"childremoved",child:null};class Lt extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new P,t=new Kn,n=new Rt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Je}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(pu,e)}rotateY(e){return this.rotateOnAxis(mu,e)}rotateZ(e){return this.rotateOnAxis(gu,e)}translateOnAxis(e,t){return fu.copy(e).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pu,e)}translateY(e){return this.translateOnAxis(mu,e)}translateZ(e){return this.translateOnAxis(gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vo.copy(e):vo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(br,vo,this.up):Ai.lookAt(vo,br,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(Ai),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vu),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($m),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vu),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,Ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Lt.DEFAULT_UP=new P(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new P,Ri=new P,sl=new P,Ci=new P,ks=new P,Fs=new P,yu=new P,rl=new P,ol=new P,al=new P,ll=new tt,cl=new tt,hl=new tt;class En{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Ri.subVectors(n,t),sl.subVectors(e,t);const o=Jn.dot(Jn),a=Jn.dot(Ri),l=Jn.dot(sl),c=Ri.dot(Ri),u=Ri.dot(sl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),hl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(hl,r.z),o}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Ri.subVectors(e,t),Jn.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Jn.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return En.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;ks.subVectors(s,n),Fs.subVectors(r,n),rl.subVectors(e,n);const l=ks.dot(rl),c=Fs.dot(rl);if(l<=0&&c<=0)return t.copy(n);ol.subVectors(e,s);const u=ks.dot(ol),h=Fs.dot(ol);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ks,o);al.subVectors(e,r);const f=ks.dot(al),g=Fs.dot(al);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Fs,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return yu.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(yu,a);const p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(ks,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},yo={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=gh(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ul(o,r,e+1/3),this.g=ul(o,r,e),this.b=ul(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=Pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return ht.workingToColorSpace(dn.copy(this),e),Math.round(Qe(dn.r*255,0,255))*65536+Math.round(Qe(dn.g*255,0,255))*256+Math.round(Qe(dn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(dn.copy(this),t);const n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=kt){ht.workingToColorSpace(dn.copy(this),e);const t=dn.r,n=dn.g,s=dn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(yo);const n=Or(Wi.h,yo.h,t),s=Or(Wi.s,yo.s,t),r=Or(Wi.l,yo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Le;Le.NAMES=Pf;let Zm=0;class jn extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=qs,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=Jl,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zl&&(n.blendSrc=this.blendSrc),this.blendDst!==Jl&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ai extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zt=new P,_o=new fe;let Jm=0;class Tt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uc&&(e.usage=this.usage),e}}class Ts extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Df extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Qm=0;const Hn=new Fe,dl=new Lt,Us=new P,Ln=new hn,wr=new hn,Zt=new P;class $t extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rf(e)?Df:Ts)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return dl.lookAt(e),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Ln.min,wr.min),Ln.expandByPoint(Zt),Zt.addVectors(Ln.max,wr.max),Ln.expandByPoint(Zt)):(Ln.expandByPoint(wr.min),Ln.expandByPoint(wr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Zt.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(e,c),Zt.add(Us)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;const c=new P,u=new P,h=new P,d=new fe,f=new fe,g=new fe,v=new P,m=new P;function p(R,S,b){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(T),a[R].add(v),a[S].add(v),a[b].add(v),l[R].add(m),l[S].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,S=M.length;R<S;++R){const b=M[R],T=b.start,D=b.count;for(let N=T,I=T+D;N<I;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const _=new P,y=new P,w=new P,x=new P;function A(R){w.fromBufferAttribute(s,R),x.copy(w);const S=a[R];_.copy(S),_.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(x,S);const T=y.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,T)}for(let R=0,S=M.length;R<S;++R){const b=M[R],T=b.start,D=b.count;for(let N=T,I=T+D;N<I;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Tt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _u=new Fe,cs=new ws,xo=new di,xu=new P,Mo=new P,So=new P,bo=new P,fl=new P,wo=new P,Mu=new P,To=new P;class Ht extends Lt{constructor(e=new $t,t=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(fl.fromBufferAttribute(h,e),o?wo.addScaledVector(fl,u):wo.addScaledVector(fl.sub(t),u))}t.add(wo)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(xo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(xo,xu)===null||cs.origin.distanceToSquared(xu)>(e.far-e.near)**2))&&(_u.copy(r).invert(),cs.copy(e.ray).applyMatrix4(_u),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=_;y<w;y+=3){const x=a.getX(y),A=a.getX(y+1),R=a.getX(y+2);s=Eo(this,p,e,n,c,u,h,x,A,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=Eo(this,o,e,n,c,u,h,M,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=_;y<w;y+=3){const x=y,A=y+1,R=y+2;s=Eo(this,p,e,n,c,u,h,x,A,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,_=m+1,y=m+2;s=Eo(this,o,e,n,c,u,h,M,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function eg(i,e,t,n,s,r,o,a){let l;if(e.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===qn,a),l===null)return null;To.copy(a),To.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(To);return c<t.near||c>t.far?null:{distance:c,point:To.clone(),object:i}}function Eo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Mo),i.getVertexPosition(l,So),i.getVertexPosition(c,bo);const u=eg(i,e,t,n,Mo,So,bo,Mu);if(u){const h=new P;En.getBarycoord(Mu,Mo,So,bo,h),s&&(u.uv=En.getInterpolatedAttribute(s,a,l,c,h,new fe)),r&&(u.uv1=En.getInterpolatedAttribute(r,a,l,c,h,new fe)),o&&(u.normal=En.getInterpolatedAttribute(o,a,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new P,materialIndex:0};En.getNormal(Mo,So,bo,d.normal),u.face=d,u.barycoord=h}return u}class ro extends $t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function g(v,m,p,M,_,y,w,x,A,R,S){const b=y/A,T=w/R,D=y/2,N=w/2,I=x/2,O=A+1,F=R+1;let G=0,U=0;const z=new P;for(let B=0;B<F;B++){const q=B*T-N;for(let oe=0;oe<O;oe++){const ae=oe*b-D;z[v]=ae*M,z[m]=q*_,z[p]=I,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[p]=x>0?1:-1,u.push(z.x,z.y,z.z),h.push(oe/A),h.push(1-B/R),G+=1}}for(let B=0;B<R;B++)for(let q=0;q<A;q++){const oe=d+q+O*B,ae=d+q+O*(B+1),ne=d+(q+1)+O*(B+1),J=d+(q+1)+O*B;l.push(oe,ae,J),l.push(ae,ne,J),U+=6}a.addGroup(f,U,S),f+=U,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ir(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function vn(i){const e={};for(let t=0;t<i.length;t++){const n=ir(i[t]);for(const s in n)e[s]=n[s]}return e}function tg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Zr={clone:ir,merge:vn};var ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ng,this.fragmentShader=ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class If extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new P,Su=new fe,bu=new fe;class pn extends If{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Su,bu),t.subVectors(bu,Su)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Os=-90,Bs=1;class sg extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(Os,Bs,e,t);s.layers=this.layers,this.add(s);const r=new pn(Os,Bs,e,t);r.layers=this.layers,this.add(r);const o=new pn(Os,Bs,e,t);o.layers=this.layers,this.add(o);const a=new pn(Os,Bs,e,t);a.layers=this.layers,this.add(a);const l=new pn(Os,Bs,e,t);l.layers=this.layers,this.add(l);const c=new pn(Os,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Nf extends Gt{constructor(e=[],t=Js,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rg extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Nf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ro(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Fi});r.uniforms.tEquirect.value=t;const o=new Ht(s,r),a=t.minFilter;return t.minFilter===oi&&(t.minFilter=rn),new sg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class _i extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const og={type:"move"};class pl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(og)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class kf extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ag{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uc,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const gn=new P;class _h{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _h(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const wu=new P,Tu=new tt,Eu=new tt,lg=new P,Au=new Fe,Ao=new P,ml=new di,Ru=new Fe,gl=new ws;class ns extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eu,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ao),this.boundingBox.expandByPoint(Ao)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ao),this.boundingSphere.expandByPoint(Ao)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(s),e.ray.intersectsSphere(ml)!==!1&&(Ru.copy(s).invert(),gl.copy(e.ray).applyMatrix4(Ru),!(this.boundingBox!==null&&gl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===am?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Tu.fromBufferAttribute(s.attributes.skinIndex,e),Eu.fromBufferAttribute(s.attributes.skinWeight,e),wu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Eu.getComponent(r);if(o!==0){const a=Tu.getComponent(r);Au.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(lg.copy(wu).applyMatrix4(Au),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class xh extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ss extends Gt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=jt,u=jt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Cu=new Fe,cg=new Fe;class Mh{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:cg;Cu.multiplyMatrices(a,t[r]),Cu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Mh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ss(t,e,e,on,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new xh),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Oc extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hs=new Fe,Pu=new Fe,Ro=[],Du=new hn,hg=new Fe,Tr=new Ht,Er=new di;class ug extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Du.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Du)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Er.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),e.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),Pu.multiplyMatrices(n,Hs),Tr.matrixWorld=Pu,Tr.raycast(e,Ro);for(let o=0,a=Ro.length;o<a;o++){const l=Ro[o];l.instanceId=r,l.object=this,t.push(l)}Ro.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Oc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(s*this.count),s,this.count,Ua,Xn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vl=new P,dg=new P,fg=new Je;class qi{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=vl.subVectors(n,t).cross(dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(vl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||fg.getNormalMatrix(e),s=this.coplanarPoint(vl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hs=new di,pg=new fe(.5,.5),Co=new P;class Sh{constructor(e=new qi,t=new qi,n=new qi,s=new qi,r=new qi,o=new qi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],M=r[12],_=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-u,p-g,w-M).normalize(),s[1].setComponents(c+o,f+u,p+g,w+M).normalize(),s[2].setComponents(c+a,f+h,p+v,w+_).normalize(),s[3].setComponents(c-a,f-h,p-v,w-_).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,p-m,w-y).normalize();else if(s[4].setComponents(c-l,f-d,p-m,w-y).normalize(),t===yi)s[5].setComponents(c+l,f+d,p+m,w+y).normalize();else if(t===Ma)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);const t=pg.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Co.x=s.normal.x>0?e.max.x:e.min.x,Co.y=s.normal.y>0?e.max.y:e.min.y,Co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ff extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Sa=new P,ba=new P,Lu=new Fe,Ar=new ws,Po=new di,yl=new P,Iu=new P;class bh extends Lt{constructor(e=new $t,t=new Ff){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Sa.fromBufferAttribute(t,s-1),ba.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sa.distanceTo(ba);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;Lu.copy(s).invert(),Ar.copy(e.ray).applyMatrix4(Lu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=u.getX(v),M=u.getX(v+1),_=Do(this,e,Ar,l,p,M,v);_&&t.push(_)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(f),p=Do(this,e,Ar,l,v,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=Do(this,e,Ar,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Do(this,e,Ar,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Do(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Sa.fromBufferAttribute(a,s),ba.fromBufferAttribute(a,r),t.distanceSqToSegment(Sa,ba,yl,Iu)>n)return;yl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(yl);if(!(c<e.near||c>e.far))return{distance:c,point:Iu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Nu=new P,ku=new P;class mg extends bh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nu.fromBufferAttribute(t,s),ku.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nu.distanceTo(ku);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gg extends bh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Uf extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fu=new Fe,Bc=new ws,Lo=new di,Io=new P;class vg extends Lt{constructor(e=new $t,t=new Uf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;Fu.copy(s).invert(),Bc.copy(e.ray).applyMatrix4(Fu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);Io.fromBufferAttribute(h,m),Uu(Io,m,l,s,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Io.fromBufferAttribute(h,g),Uu(Io,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Uu(i,e,t,n,s,r,o){const a=Bc.distanceSqToPoint(i);if(a<t){const l=new P;Bc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Hc extends Gt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wh extends Gt{constructor(e,t,n=ts,s,r,o,a=jt,l=jt,c,u=er,h=1){if(u!==er&&u!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Of extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Jr extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new P,u=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Th extends $t{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,h=new P,d=new fe,f=new P,g=new P,v=new P;let m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=t;M++){const _=n+M*u*s,y=Math.sin(_),w=Math.cos(_);for(let x=0;x<=e.length-1;x++){h.x=e[x].x*y,h.y=e[x].y,h.z=e[x].x*w,o.push(h.x,h.y,h.z),d.x=M/t,d.y=x/(e.length-1),a.push(d.x,d.y);const A=l[3*x+0]*y,R=l[3*x+1],S=l[3*x+0]*w;c.push(A,R,S)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){const y=_+M*e.length,w=y,x=y+e.length,A=y+e.length+1,R=y+1;r.push(w,x,R),r.push(A,R,x)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.points,e.segments,e.phiStart,e.phiLength)}}class Oa extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const M=p*d-o;for(let _=0;_<c;_++){const y=_*h-r;g.push(y,-M,0),v.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const _=M+c*p,y=M+c*(p+1),w=M+1+c*(p+1),x=M+1+c*p;f.push(_,y,x),f.push(y,w,x)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.width,e.height,e.widthSegments,e.heightSegments)}}class Eh extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new P,d=new P,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],_=p/n;let y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){const x=w/t;h.x=-e*Math.cos(s+x*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+x*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(x+y,1-_),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const _=u[p][M+1],y=u[p][M],w=u[p+1][M],x=u[p+1][M+1];(p!==0||o>0)&&f.push(_,y,x),(p!==n-1||l<Math.PI)&&f.push(y,w,x)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yg extends jn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Le(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class _g extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xi extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bi extends xi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bf extends jn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class xg extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mg extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function No(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bg(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ou(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Hf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class oo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class wg extends oo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nu:r=e,a=2*t-n;break;case iu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nu:o=e,l=2*n-t;break;case iu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+M*o[c+w]+_*o[l+w]+y*o[h+w];return r}}class Tg extends oo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}}class Eg extends oo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class fi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=No(t,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case Yr:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return Yr;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Sg(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{const h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const v=t[h+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Yr;class mr extends fi{constructor(e,t,n){super(e,t,n)}}mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=qr;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;class zf extends fi{constructor(e,t,n,s){super(e,t,n,s)}}zf.prototype.ValueTypeName="color";class sr extends fi{constructor(e,t,n,s){super(e,t,n,s)}}sr.prototype.ValueTypeName="number";class Ag extends oo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let c=e*a;for(let u=c+a;c!==u;c+=4)Rt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class rr extends fi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ag(this.times,this.values,this.getValueSize(),e)}}rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;class gr extends fi{constructor(e,t,n){super(e,t,n)}}gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=qr;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;class or extends fi{constructor(e,t,n,s){super(e,t,n,s)}}or.prototype.ValueTypeName="vector";class Rg{constructor(e="",t=-1,n=[],s=lm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Pg(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(fi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=bg(l);l=Ou(l,1,u),c=Ou(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new sr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,v){if(f.length!==0){const m=[],p=[];Hf(f,m,p,g),m.length!==0&&v.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){const _=d[g];m.push(_.time),p.push(_.morphTarget===v?1:0)}s.push(new sr(".morphTargetInfluence["+v+"]",m,p))}l=f.length*o}else{const f=".bones["+t[h].name+"]";n(or,f+".position",d,"pos",s),n(rr,f+".quaternion",d,"rot",s),n(or,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Cg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return sr;case"vector":case"vector2":case"vector3":case"vector4":return or;case"color":return zf;case"quaternion":return rr;case"bool":case"boolean":return mr;case"string":return gr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Pg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Cg(i.type);if(i.times===void 0){const t=[],n=[];Hf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Dg{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Lg=new Dg;class vr{constructor(e){this.manager=e!==void 0?e:Lg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}vr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Pi={};class Ig extends Error{constructor(e,t){super(e),this.response=t}}class Vf extends vr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ki.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:n,onError:s});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Pi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){M();function M(){h.read().then(({done:_,value:y})=>{if(_)p.close();else{v+=y.byteLength;const w=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let x=0,A=u.length;x<A;x++){const R=u[x];R.onProgress&&R.onProgress(w)}p.enqueue(y),M()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Ig(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ki.add(`file:${e}`,c);const u=Pi[e];delete Pi[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=Pi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Pi[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const zs=new WeakMap;class Ng extends vr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ki.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=zs.get(o);h===void 0&&(h=[],zs.set(o,h)),h.push({onLoad:t,onError:s})}return o}const a=Kr("img");function l(){u(),t&&t(this);const h=zs.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}zs.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ki.remove(`image:${e}`);const d=zs.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}zs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ki.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class Gf extends vr{constructor(e){super(e)}load(e,t,n,s){const r=new Gt,o=new Ng(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ba extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class kg extends Ba{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const _l=new Fe,Bu=new P,Hu=new P;class Ah{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sh,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),Hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hu),t.updateMatrixWorld(),_l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Fg extends Ah{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=nr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Ug extends Ba{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const zu=new Fe,Rr=new P,xl=new P;class Og extends Ah{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Rr),xl.copy(n.position),xl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(xl),n.updateMatrixWorld(),s.makeTranslation(-Rr.x,-Rr.y,-Rr.z),zu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu,n.coordinateSystem,n.reversedDepth)}}class Bg extends Ba{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Og}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ao extends If{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hg extends Ah{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sa extends Ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Hg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Br{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Ml=new WeakMap;class zg extends vr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ki.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Ml.has(o)===!0)s&&s(Ml.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ki.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ml.set(l,c),ki.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ki.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Vg extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Gg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Rh="\\[\\]\\.:\\/",Wg=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",Xg="[^"+Rh.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Ch),qg=/(WCOD+)?/.source.replace("WCOD",Xg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),$g=new RegExp("^"+jg+qg+Yg+Kg+"$"),Zg=["material","materials","bones","map"];class Jg{constructor(e,t,n){const s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class vt{constructor(e,t,n){this.path=t,this.parsedPath=n||vt.parseTrackName(t),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new vt.Composite(e,t,n):new vt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(e){const t=$g.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=vt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[s];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=Jg;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Vu=new Fe;class wa{constructor(e,t,n=0,s=1/0){this.ray=new ws(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new yh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vu),this}intersectObject(e,t=!0,n=[]){return zc(e,this,n,t),n.sort(Gu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zc(e[s],this,n,t);return n.sort(Gu),n}}function Gu(i,e){return i.distance-e.distance}function zc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)zc(r[o],e,t,!0)}}class Wu{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Xu=new P,ko=new P,Vs=new P,Gs=new P,Sl=new P,Qg=new P,e0=new P;class t0{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Xu.subVectors(e,this.start),ko.subVectors(this.end,this.start);const n=ko.dot(ko);let r=ko.dot(Xu)/n;return t&&(r=Qe(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Qg,n=e0){const s=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,u=e.end;Vs.subVectors(c,a),Gs.subVectors(u,l),Sl.subVectors(a,l);const h=Vs.dot(Vs),d=Gs.dot(Gs),f=Gs.dot(Sl);if(h<=s&&d<=s)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(h<=s)r=0,o=f/d,o=Qe(o,0,1);else{const g=Vs.dot(Sl);if(d<=s)o=0,r=Qe(-g/h,0,1);else{const v=Vs.dot(Gs),m=h*d-v*v;m!==0?r=Qe((v*f-g*d)/m,0,1):r=0,o=(v*r+f)/d,o<0?(o=0,r=Qe(-g/h,0,1)):o>1&&(o=1,r=Qe((v-g)/h,0,1))}}return t.copy(a).add(Vs.multiplyScalar(r)),n.copy(l).add(Gs.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class n0 extends bs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function ju(i,e,t,n){const s=i0(n);switch(t){case bf:return i*e;case Ua:return i*e/s.components*s.byteLength;case dh:return i*e/s.components*s.byteLength;case Tf:return i*e*2/s.components*s.byteLength;case fh:return i*e*2/s.components*s.byteLength;case wf:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case ph:return i*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(e,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(e,8)/2;case dc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Pc:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i0(i){switch(i){case Yn:case _f:return{byteLength:1,components:1};case Wr:case xf:case ci:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case ts:case ch:case Xn:return{byteLength:4,components:1};case Mf:case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lh);function Wf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function s0(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,p0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,C0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ev=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nv=`PhysicalMaterial material;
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
#endif`,iv=`struct PhysicalMaterial {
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
}`,sv=`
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
#endif`,rv=`#if defined( RE_IndirectDiffuse )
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
#endif`,ov=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pv=`#if defined( USE_POINTS_UV )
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
#endif`,mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_v=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`#ifdef USE_MORPHTARGETS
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
#endif`,Mv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Av=`#ifdef USE_NORMALMAP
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
#endif`,Rv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gv=`float getShadowMask() {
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
}`,Wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xv=`#ifdef USE_SKINNING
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
#endif`,jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,Yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jv=`#ifdef USE_TRANSMISSION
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
#endif`,Qv=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ry=`uniform sampler2D t2D;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`#include <common>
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
}`,uy=`#if DEPTH_PACKING == 3200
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
}`,dy=`#define DISTANCE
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
}`,fy=`#define DISTANCE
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,my=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`uniform float scale;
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
}`,vy=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,_y=`uniform vec3 diffuse;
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
}`,xy=`#define LAMBERT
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
}`,My=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,wy=`#define NORMAL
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
}`,Ty=`#define NORMAL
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
}`,Ey=`#define PHONG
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
}`,Ay=`#define PHONG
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
}`,Ry=`#define STANDARD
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
}`,Cy=`#define STANDARD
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
}`,Py=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Ly=`uniform float size;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,ky=`uniform vec3 color;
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
}`,Fy=`uniform float rotation;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:r0,alphahash_pars_fragment:o0,alphamap_fragment:a0,alphamap_pars_fragment:l0,alphatest_fragment:c0,alphatest_pars_fragment:h0,aomap_fragment:u0,aomap_pars_fragment:d0,batching_pars_vertex:f0,batching_vertex:p0,begin_vertex:m0,beginnormal_vertex:g0,bsdfs:v0,iridescence_fragment:y0,bumpmap_pars_fragment:_0,clipping_planes_fragment:x0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:b0,color_fragment:w0,color_pars_fragment:T0,color_pars_vertex:E0,color_vertex:A0,common:R0,cube_uv_reflection_fragment:C0,defaultnormal_vertex:P0,displacementmap_pars_vertex:D0,displacementmap_vertex:L0,emissivemap_fragment:I0,emissivemap_pars_fragment:N0,colorspace_fragment:k0,colorspace_pars_fragment:F0,envmap_fragment:U0,envmap_common_pars_fragment:O0,envmap_pars_fragment:B0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:Z0,envmap_vertex:z0,fog_vertex:V0,fog_pars_vertex:G0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:q0,lights_lambert_fragment:Y0,lights_lambert_pars_fragment:K0,lights_pars_begin:$0,lights_toon_fragment:J0,lights_toon_pars_fragment:Q0,lights_phong_fragment:ev,lights_phong_pars_fragment:tv,lights_physical_fragment:nv,lights_physical_pars_fragment:iv,lights_fragment_begin:sv,lights_fragment_maps:rv,lights_fragment_end:ov,logdepthbuf_fragment:av,logdepthbuf_pars_fragment:lv,logdepthbuf_pars_vertex:cv,logdepthbuf_vertex:hv,map_fragment:uv,map_pars_fragment:dv,map_particle_fragment:fv,map_particle_pars_fragment:pv,metalnessmap_fragment:mv,metalnessmap_pars_fragment:gv,morphinstance_vertex:vv,morphcolor_vertex:yv,morphnormal_vertex:_v,morphtarget_pars_vertex:xv,morphtarget_vertex:Mv,normal_fragment_begin:Sv,normal_fragment_maps:bv,normal_pars_fragment:wv,normal_pars_vertex:Tv,normal_vertex:Ev,normalmap_pars_fragment:Av,clearcoat_normal_fragment_begin:Rv,clearcoat_normal_fragment_maps:Cv,clearcoat_pars_fragment:Pv,iridescence_pars_fragment:Dv,opaque_fragment:Lv,packing:Iv,premultiplied_alpha_fragment:Nv,project_vertex:kv,dithering_fragment:Fv,dithering_pars_fragment:Uv,roughnessmap_fragment:Ov,roughnessmap_pars_fragment:Bv,shadowmap_pars_fragment:Hv,shadowmap_pars_vertex:zv,shadowmap_vertex:Vv,shadowmask_pars_fragment:Gv,skinbase_vertex:Wv,skinning_pars_vertex:Xv,skinning_vertex:jv,skinnormal_vertex:qv,specularmap_fragment:Yv,specularmap_pars_fragment:Kv,tonemapping_fragment:$v,tonemapping_pars_fragment:Zv,transmission_fragment:Jv,transmission_pars_fragment:Qv,uv_pars_fragment:ey,uv_pars_vertex:ty,uv_vertex:ny,worldpos_vertex:iy,background_vert:sy,background_frag:ry,backgroundCube_vert:oy,backgroundCube_frag:ay,cube_vert:ly,cube_frag:cy,depth_vert:hy,depth_frag:uy,distanceRGBA_vert:dy,distanceRGBA_frag:fy,equirect_vert:py,equirect_frag:my,linedashed_vert:gy,linedashed_frag:vy,meshbasic_vert:yy,meshbasic_frag:_y,meshlambert_vert:xy,meshlambert_frag:My,meshmatcap_vert:Sy,meshmatcap_frag:by,meshnormal_vert:wy,meshnormal_frag:Ty,meshphong_vert:Ey,meshphong_frag:Ay,meshphysical_vert:Ry,meshphysical_frag:Cy,meshtoon_vert:Py,meshtoon_frag:Dy,points_vert:Ly,points_frag:Iy,shadow_vert:Ny,shadow_frag:ky,sprite_vert:Fy,sprite_frag:Uy},Me={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},gi={basic:{uniforms:vn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:vn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Le(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:vn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:vn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:vn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Le(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:vn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:vn([Me.points,Me.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:vn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:vn([Me.common,Me.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:vn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:vn([Me.sprite,Me.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:vn([Me.common,Me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:vn([Me.lights,Me.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};gi.physical={uniforms:vn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Fo={r:0,b:0,g:0},us=new Kn,Oy=new Fe;function By(i,e,t,n,s,r,o){const a=new Le(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1;const w=g(_);w===null?p(a,l):w&&w.isColor&&(p(w,1),y=!0);const x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){const w=g(y);w&&(w.isCubeTexture||w.mapping===Fa)?(u===void 0&&(u=new Ht(new ro(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:ir(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(x,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),us.copy(y.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(us)),u.material.toneMapped=ht.getTransfer(w.colorSpace)!==mt,(h!==w||d!==w.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ht(new Oa(2,2),new en({name:"BackgroundMaterial",uniforms:ir(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ht.getTransfer(w.colorSpace)!==mt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(Fo,Lf(i)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,y,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:v,addToRenderList:m,dispose:M}}function Hy(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(b,T,D,N,I){let O=!1;const F=h(N,D,T);r!==F&&(r=F,c(r.object)),O=f(b,N,D,I),O&&g(b,N,D,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(b,T,D,N),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,T,D){const N=D.wireframe===!0;let I=n[b.id];I===void 0&&(I={},n[b.id]=I);let O=I[T.id];O===void 0&&(O={},I[T.id]=O);let F=O[N];return F===void 0&&(F=d(l()),O[N]=F),F}function d(b){const T=[],D=[],N=[];for(let I=0;I<t;I++)T[I]=0,D[I]=0,N[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:N,object:b,attributes:{},index:null}}function f(b,T,D,N){const I=r.attributes,O=T.attributes;let F=0;const G=D.getAttributes();for(const U in G)if(G[U].location>=0){const B=I[U];let q=O[U];if(q===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),B===void 0||B.attribute!==q||q&&B.data!==q.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function g(b,T,D,N){const I={},O=T.attributes;let F=0;const G=D.getAttributes();for(const U in G)if(G[U].location>=0){let B=O[U];B===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(B=b.instanceColor));const q={};q.attribute=B,B&&B.data&&(q.data=B.data),I[U]=q,F++}r.attributes=I,r.attributesNum=F,r.index=N}function v(){const b=r.newAttributes;for(let T=0,D=b.length;T<D;T++)b[T]=0}function m(b){p(b,0)}function p(b,T){const D=r.newAttributes,N=r.enabledAttributes,I=r.attributeDivisors;D[b]=1,N[b]===0&&(i.enableVertexAttribArray(b),N[b]=1),I[b]!==T&&(i.vertexAttribDivisor(b,T),I[b]=T)}function M(){const b=r.newAttributes,T=r.enabledAttributes;for(let D=0,N=T.length;D<N;D++)T[D]!==b[D]&&(i.disableVertexAttribArray(D),T[D]=0)}function _(b,T,D,N,I,O,F){F===!0?i.vertexAttribIPointer(b,T,D,I,O):i.vertexAttribPointer(b,T,D,N,I,O)}function y(b,T,D,N){v();const I=N.attributes,O=D.getAttributes(),F=T.defaultAttributeValues;for(const G in O){const U=O[G];if(U.location>=0){let z=I[G];if(z===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(z=b.instanceColor)),z!==void 0){const B=z.normalized,q=z.itemSize,oe=e.get(z);if(oe===void 0)continue;const ae=oe.buffer,ne=oe.type,J=oe.bytesPerElement,W=ne===i.INT||ne===i.UNSIGNED_INT||z.gpuType===ch;if(z.isInterleavedBufferAttribute){const te=z.data,re=te.stride,me=z.offset;if(te.isInstancedInterleavedBuffer){for(let pe=0;pe<U.locationSize;pe++)p(U.location+pe,te.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let pe=0;pe<U.locationSize;pe++)m(U.location+pe);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let pe=0;pe<U.locationSize;pe++)_(U.location+pe,q/U.locationSize,ne,B,re*J,(me+q/U.locationSize*pe)*J,W)}else{if(z.isInstancedBufferAttribute){for(let te=0;te<U.locationSize;te++)p(U.location+te,z.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let te=0;te<U.locationSize;te++)m(U.location+te);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let te=0;te<U.locationSize;te++)_(U.location+te,q/U.locationSize,ne,B,q*J,q/U.locationSize*te*J,W)}}else if(F!==void 0){const B=F[G];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(U.location,B);break;case 3:i.vertexAttrib3fv(U.location,B);break;case 4:i.vertexAttrib4fv(U.location,B);break;default:i.vertexAttrib1fv(U.location,B)}}}}M()}function w(){R();for(const b in n){const T=n[b];for(const D in T){const N=T[D];for(const I in N)u(N[I].object),delete N[I];delete T[D]}delete n[b]}}function x(b){if(n[b.id]===void 0)return;const T=n[b.id];for(const D in T){const N=T[D];for(const I in N)u(N[I].object),delete N[I];delete T[D]}delete n[b.id]}function A(b){for(const T in n){const D=n[T];if(D[b.id]===void 0)continue;const N=D[b.id];for(const I in N)u(N[I].object),delete N[I];delete D[b.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:x,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function zy(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Vy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==on&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Yn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Xn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:w,maxSamples:x}}function Gy(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new qi,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const M=r?0:n,_=M*4;let y=p.clippingState||null;l.value=y,y=u(g,d,_,f);for(let w=0;w!==_;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==v;++_,y+=4)o.copy(h[_]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Wy(i){let e=new WeakMap;function t(o,a){return a===oc?o.mapping=Js:a===ac&&(o.mapping=Qs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===oc||a===ac)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new rg(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const js=4,qu=[.125,.215,.35,.446,.526,.582],_s=20,bl=new ao,Yu=new Le;let wl=null,Tl=0,El=0,Al=!1;const ms=(1+Math.sqrt(5))/2,Ws=1/ms,Ku=[new P(-ms,Ws,0),new P(ms,Ws,0),new P(-Ws,0,ms),new P(Ws,0,ms),new P(0,ms,-Ws),new P(0,ms,Ws),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Xy=new P;class Vc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Xy}=r;wl=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wl,Tl,El),this._renderer.xr.enabled=Al,e.scissorTest=!1,Uo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wl=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:ci,format:on,colorSpace:_n,depthBuffer:!1},s=$u(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jy(r)),this._blurMaterial=qy(r,e,t)}return s}_compileMaterial(e){const t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,bl)}_sceneToCubeUV(e,t,n,s,r){const l=new pn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Yu),h.toneMapping=Ui,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new ai({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new Ht(new ro,v);let p=!1;const M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,p=!0):(v.color.copy(Yu),p=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));const w=this._cubeSize;Uo(s,y*w,_>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Js||e.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Uo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,bl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ku[(s-r-1)%Ku.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ht(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*_s-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):_s;m>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);const p=[];let M=0;for(let A=0;A<_s;++A){const R=A/v,S=Math.exp(-R*R/2);p.push(S),A===0?M+=S:A<m&&(M+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const y=this._sizeLods[s],w=3*y*(s>_-js?s-_+js:0),x=4*(this._cubeSize-y);Uo(t,w,x,3*y,2*y),l.setRenderTarget(t),l.render(h,bl)}}function jy(i){const e=[],t=[],n=[];let s=i;const r=i-js+1+qu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-js?l=qu[o-i+js-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let x=0;x<f;x++){const A=x%3*2/3-1,R=x>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];M.set(S,v*g*x),_.set(d,m*g*x);const b=[x,x,x,x,x,x];y.set(b,p*g*x)}const w=new $t;w.setAttribute("position",new Tt(M,v)),w.setAttribute("uv",new Tt(_,m)),w.setAttribute("faceIndex",new Tt(y,p)),e.push(w),s>js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $u(i,e,t){const n=new Rn(i,e,t);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function qy(i,e,t){const n=new Float32Array(_s),s=new P(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Zu(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Ju(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function Yy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===oc||l===ac,u=l===Js||l===Qs;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Vc(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Vc(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ky(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&$r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $y(i,e,t,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let _=0,y=M.length;_<y;_+=3){const w=M[_+0],x=M[_+1],A=M[_+2];d.push(w,x,x,A,A,w)}}else if(g!==void 0){const M=g.array;v=g.version;for(let _=0,y=M.length/3-1;_<y;_+=3){const w=_+0,x=_+1,A=_+2;d.push(w,x,x,A,A,w)}}else return;const m=new(Rf(d)?Df:Ts)(d,1);m.version=v;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Zy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Jy(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qy(i,e,t){const n=new WeakMap,s=new tt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;f===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const x=new Float32Array(y*w*4*h),A=new Cf(x,y,w,h);A.type=Xn,A.needsUpdate=!0;const R=_*4;for(let b=0;b<h;b++){const T=m[b],D=p[b],N=M[b],I=y*w*4*b;for(let O=0;O<T.count;O++){const F=O*R;f===!0&&(s.fromBufferAttribute(T,O),x[I+F+0]=s.x,x[I+F+1]=s.y,x[I+F+2]=s.z,x[I+F+3]=0),g===!0&&(s.fromBufferAttribute(D,O),x[I+F+4]=s.x,x[I+F+5]=s.y,x[I+F+6]=s.z,x[I+F+7]=0),v===!0&&(s.fromBufferAttribute(N,O),x[I+F+8]=s.x,x[I+F+9]=s.y,x[I+F+10]=s.z,x[I+F+11]=N.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new fe(y,w)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function e_(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Xf=new Gt,Qu=new wh(1,1),jf=new Cf,qf=new Gm,Yf=new Nf,ed=[],td=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function yr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ha(i,e){let t=td[e];t===void 0&&(t=new Int32Array(e),td[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function t_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function n_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function i_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function s_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function r_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),Kt(t,n)}}function o_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),Kt(t,n)}}function a_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),Kt(t,n)}}function l_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function c_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function h_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function u_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function d_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function f_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function p_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function m_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function g_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qu.compareFunction=Af,r=Qu):r=Xf,t.setTexture2D(e||r,s)}function v_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qf,s)}function y_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Yf,s)}function __(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jf,s)}function x_(i){switch(i){case 5126:return t_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return __}}function M_(i,e){i.uniform1fv(this.addr,e)}function S_(i,e){const t=yr(e,this.size,2);i.uniform2fv(this.addr,t)}function b_(i,e){const t=yr(e,this.size,3);i.uniform3fv(this.addr,t)}function w_(i,e){const t=yr(e,this.size,4);i.uniform4fv(this.addr,t)}function T_(i,e){const t=yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function E_(i,e){const t=yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function A_(i,e){const t=yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function R_(i,e){i.uniform1iv(this.addr,e)}function C_(i,e){i.uniform2iv(this.addr,e)}function P_(i,e){i.uniform3iv(this.addr,e)}function D_(i,e){i.uniform4iv(this.addr,e)}function L_(i,e){i.uniform1uiv(this.addr,e)}function I_(i,e){i.uniform2uiv(this.addr,e)}function N_(i,e){i.uniform3uiv(this.addr,e)}function k_(i,e){i.uniform4uiv(this.addr,e)}function F_(i,e,t){const n=this.cache,s=e.length,r=Ha(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Xf,r[o])}function U_(i,e,t){const n=this.cache,s=e.length,r=Ha(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qf,r[o])}function O_(i,e,t){const n=this.cache,s=e.length,r=Ha(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Yf,r[o])}function B_(i,e,t){const n=this.cache,s=e.length,r=Ha(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||jf,r[o])}function H_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return b_;case 35666:return w_;case 35674:return T_;case 35675:return E_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return P_;case 35669:case 35673:return D_;case 5125:return L_;case 36294:return I_;case 36295:return N_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}class z_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x_(t.type)}}class V_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H_(t.type)}}class G_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Rl=/(\w+)(\])?(\[|\.)?/g;function rd(i,e){i.seq.push(e),i.map[e.id]=e}function W_(i,e,t){const n=i.name,s=n.length;for(Rl.lastIndex=0;;){const r=Rl.exec(n),o=Rl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rd(t,c===void 0?new z_(a,i,e):new V_(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new G_(a),rd(t,h)),t=h}}}class ra{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);W_(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function od(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const X_=37297;let j_=0;function q_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ad=new Je;function Y_(i){ht._getMatrix(ad,ht.workingColorSpace,i);const e=`mat3( ${ad.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ld(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+q_(i.getShaderSource(e),a)}else return r}function K_(i,e){const t=Y_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $_(i,e){let t;switch(e){case hf:t="Linear";break;case uf:t="Reinhard";break;case df:t="Cineon";break;case ff:t="ACESFilmic";break;case mf:t="AgX";break;case gf:t="Neutral";break;case pf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oo=new P;function Z_(){ht.getLuminanceCoefficients(Oo);const i=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function Q_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ex(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function kr(i){return i!==""}function cd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(i){return i.replace(tx,ix)}const nx=new Map;function ix(i,e){let t=rt[e];if(t===void 0){const n=nx.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gc(t)}const sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(sx,rx)}function rx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ox(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===af?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function ax(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case Qs:e="ENVMAP_TYPE_CUBE";break;case Fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qs&&(e="ENVMAP_MODE_REFRACTION"),e}function cx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cf:e="ENVMAP_BLENDING_MULTIPLY";break;case rm:e="ENVMAP_BLENDING_MIX";break;case om:e="ENVMAP_BLENDING_ADD";break}return e}function hx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ux(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ox(t),c=ax(t),u=lx(t),h=cx(t),d=hx(t),f=J_(t),g=Q_(r),v=s.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(kr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(m=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ui?$_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,K_("linearToOutputTexel",t.outputColorSpace),Z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),o=Gc(o),o=cd(o,t),o=hd(o,t),a=Gc(a),a=cd(a,t),a=hd(a,t),o=ud(o),a=ud(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+m+o,y=M+p+a,w=od(s,s.VERTEX_SHADER,_),x=od(s,s.FRAGMENT_SHADER,y);s.attachShader(v,w),s.attachShader(v,x),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(T){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(x)||"",O=D.trim(),F=N.trim(),G=I.trim();let U=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,x);else{const B=ld(s,w,"vertex"),q=ld(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+B+`
`+q)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||G==="")&&(z=!1);z&&(T.diagnostics={runnable:U,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(w),s.deleteShader(x),R=new ra(s,v),S=ex(s,v)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,X_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=x,this}let dx=0;class fx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new px(e),t.set(e,n)),n}}class px{constructor(e){this.id=dx++,this.code=e,this.usedTimes=0}}function mx(i,e,t,n,s,r,o){const a=new yh,l=new fx,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,T,D,N){const I=D.fog,O=N.geometry,F=S.isMeshStandardMaterial?D.environment:null,G=(S.isMeshStandardMaterial?t:e).get(S.envMap||F),U=G&&G.mapping===Fa?G.image.height:null,z=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const B=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,q=B!==void 0?B.length:0;let oe=0;O.morphAttributes.position!==void 0&&(oe=1),O.morphAttributes.normal!==void 0&&(oe=2),O.morphAttributes.color!==void 0&&(oe=3);let ae,ne,J,W;if(z){const ft=gi[z];ae=ft.vertexShader,ne=ft.fragmentShader}else ae=S.vertexShader,ne=S.fragmentShader,l.update(S),J=l.getVertexShaderID(S),W=l.getFragmentShaderID(S);const te=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),me=N.isInstancedMesh===!0,pe=N.isBatchedMesh===!0,Oe=!!S.map,We=!!S.matcap,k=!!G,Ye=!!S.aoMap,Ve=!!S.lightMap,He=!!S.bumpMap,Ee=!!S.normalMap,ut=!!S.displacementMap,Re=!!S.emissiveMap,$e=!!S.metalnessMap,ge=!!S.roughnessMap,ve=S.anisotropy>0,L=S.clearcoat>0,E=S.dispersion>0,V=S.iridescence>0,Q=S.sheen>0,$=S.transmission>0,Y=ve&&!!S.anisotropyMap,xe=L&&!!S.clearcoatMap,le=L&&!!S.clearcoatNormalMap,Ae=L&&!!S.clearcoatRoughnessMap,Ne=V&&!!S.iridescenceMap,ue=V&&!!S.iridescenceThicknessMap,we=Q&&!!S.sheenColorMap,Ke=Q&&!!S.sheenRoughnessMap,Be=!!S.specularMap,Se=!!S.specularColorMap,it=!!S.specularIntensityMap,H=$&&!!S.transmissionMap,de=$&&!!S.thicknessMap,ye=!!S.gradientMap,Ie=!!S.alphaMap,ce=S.alphaTest>0,se=!!S.alphaHash,Ue=!!S.extensions;let et=Ui;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(et=i.toneMapping);const Et={shaderID:z,shaderType:S.type,shaderName:S.name,vertexShader:ae,fragmentShader:ne,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:W,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:pe,batchingColor:pe&&N._colorsTexture!==null,instancing:me,instancingColor:me&&N.instanceColor!==null,instancingMorph:me&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:_n,alphaToCoverage:!!S.alphaToCoverage,map:Oe,matcap:We,envMap:k,envMapMode:k&&G.mapping,envMapCubeUVHeight:U,aoMap:Ye,lightMap:Ve,bumpMap:He,normalMap:Ee,displacementMap:d&&ut,emissiveMap:Re,normalMapObjectSpace:Ee&&S.normalMapType===dm,normalMapTangentSpace:Ee&&S.normalMapType===mh,metalnessMap:$e,roughnessMap:ge,anisotropy:ve,anisotropyMap:Y,clearcoat:L,clearcoatMap:xe,clearcoatNormalMap:le,clearcoatRoughnessMap:Ae,dispersion:E,iridescence:V,iridescenceMap:Ne,iridescenceThicknessMap:ue,sheen:Q,sheenColorMap:we,sheenRoughnessMap:Ke,specularMap:Be,specularColorMap:Se,specularIntensityMap:it,transmission:$,transmissionMap:H,thicknessMap:de,gradientMap:ye,opaque:S.transparent===!1&&S.blending===qs&&S.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ce,alphaHash:se,combine:S.combine,mapUv:Oe&&v(S.map.channel),aoMapUv:Ye&&v(S.aoMap.channel),lightMapUv:Ve&&v(S.lightMap.channel),bumpMapUv:He&&v(S.bumpMap.channel),normalMapUv:Ee&&v(S.normalMap.channel),displacementMapUv:ut&&v(S.displacementMap.channel),emissiveMapUv:Re&&v(S.emissiveMap.channel),metalnessMapUv:$e&&v(S.metalnessMap.channel),roughnessMapUv:ge&&v(S.roughnessMap.channel),anisotropyMapUv:Y&&v(S.anisotropyMap.channel),clearcoatMapUv:xe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&v(S.sheenRoughnessMap.channel),specularMapUv:Be&&v(S.specularMap.channel),specularColorMapUv:Se&&v(S.specularColorMap.channel),specularIntensityMapUv:it&&v(S.specularIntensityMap.channel),transmissionMapUv:H&&v(S.transmissionMap.channel),thicknessMapUv:de&&v(S.thicknessMap.channel),alphaMapUv:Ie&&v(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ee||ve),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Oe||Ie),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:re,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:oe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Oe&&S.map.isVideoTexture===!0&&ht.getTransfer(S.map.colorSpace)===mt,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&ht.getTransfer(S.emissiveMap.colorSpace)===mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===In,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ue&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&S.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const T in S.defines)b.push(T),b.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(M(b,S),_(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function _(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const b=g[S.type];let T;if(b){const D=gi[b];T=Zr.clone(D.uniforms)}else T=S.uniforms;return T}function w(S,b){let T;for(let D=0,N=u.length;D<N;D++){const I=u[D];if(I.cacheKey===b){T=I,++T.usedTimes;break}}return T===void 0&&(T=new ux(i,b,S,r),u.push(T)),T}function x(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:x,releaseShaderCache:A,programs:u,dispose:R}}function gx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function vx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||vx),n.length>1&&n.sort(d||fd),s.length>1&&s.sort(d||fd)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function yx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new pd,i.set(n,[o])):s>=r.length?(o=new pd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _x(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Le};break;case"SpotLight":t={position:new P,direction:new P,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function xx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Mx=0;function Sx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bx(i){const e=new _x,t=xx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const s=new P,r=new Fe,o=new Fe;function a(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,_=0,y=0,w=0,x=0,A=0;c.sort(Sx);for(let S=0,b=c.length;S<b;S++){const T=c[S],D=T.color,N=T.intensity,I=T.distance,O=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=D.r*N,h+=D.g*N,d+=D.b*N;else if(T.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(T.sh.coefficients[F],N);A++}else if(T.isDirectionalLight){const F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const G=T.shadow,U=t.get(T);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=T.shadow.matrix,M++}n.directional[f]=F,f++}else if(T.isSpotLight){const F=e.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(D).multiplyScalar(N),F.distance=I,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,n.spot[v]=F;const G=T.shadow;if(T.map&&(n.spotLightMap[w]=T.map,w++,G.updateMatrices(T),T.castShadow&&x++),n.spotLightMatrix[v]=G.matrix,T.castShadow){const U=t.get(T);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=O,y++}v++}else if(T.isRectAreaLight){const F=e.get(T);F.color.copy(D).multiplyScalar(N),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=F,m++}else if(T.isPointLight){const F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){const G=T.shadow,U=t.get(T);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,U.shadowCameraNear=G.camera.near,U.shadowCameraFar=G.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=T.shadow.matrix,_++}n.point[g]=F,g++}else if(T.isHemisphereLight){const F=e.get(T);F.skyColor.copy(T.color).multiplyScalar(N),F.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+w-x,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=A,n.version=Mx++)}function l(c,u){let h=0,d=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const _=c[p];if(_.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(_.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function md(i){const e=new bx(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function wx(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new md(i),e.set(s,[a])):r>=o.length?(a=new md(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ex=`uniform sampler2D shadow_pass;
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
}`;function Ax(i,e,t){let n=new Sh;const s=new fe,r=new fe,o=new tt,a=new xg({depthPacking:um}),l=new Mg,c={},u=t.maxTextureSize,h={[qn]:cn,[cn]:qn,[In]:In},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Tx,fragmentShader:Ex}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new $t;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=af;let p=this.type;this.render=function(x,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Fi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=p!==Li&&this.type===Li,I=p===Li&&this.type!==Li;for(let O=0,F=x.length;O<F;O++){const G=x[O],U=G.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const z=U.getFrameExtents();if(s.multiply(z),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,U.mapSize.y=r.y)),U.map===null||N===!0||I===!0){const q=this.type!==Li?{minFilter:jt,magFilter:jt}:{};U.map!==null&&U.map.dispose(),U.map=new Rn(s.x,s.y,q),U.map.texture.name=G.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const B=U.getViewportCount();for(let q=0;q<B;q++){const oe=U.getViewport(q);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),D.viewport(o),U.updateMatrices(G,q),n=U.getFrustum(),y(A,R,U.camera,G,this.type)}U.isPointLightShadow!==!0&&this.type===Li&&M(U,R),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,T)};function M(x,A){const R=e.update(v);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Rn(s.x,s.y)),d.uniforms.shadow_pass.value=x.map.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,v,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(A,null,R,f,v,null)}function _(x,A,R,S){let b=null;const T=R.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(T!==void 0)b=T;else if(b=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const D=b.uuid,N=A.uuid;let I=c[D];I===void 0&&(I={},c[D]=I);let O=I[N];O===void 0&&(O=b.clone(),I[N]=O,A.addEventListener("dispose",w)),b=O}if(b.visible=A.visible,b.wireframe=A.wireframe,S===Li?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=i.properties.get(b);D.light=R}return b}function y(x,A,R,S,b){if(x.visible===!1)return;if(x.layers.test(A.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&b===Li)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,x.matrixWorld);const N=e.update(x),I=x.material;if(Array.isArray(I)){const O=N.groups;for(let F=0,G=O.length;F<G;F++){const U=O[F],z=I[U.materialIndex];if(z&&z.visible){const B=_(x,z,S,b);x.onBeforeShadow(i,x,A,R,N,B,U),i.renderBufferDirect(R,null,N,B,x,U),x.onAfterShadow(i,x,A,R,N,B,U)}}}else if(I.visible){const O=_(x,I,S,b);x.onBeforeShadow(i,x,A,R,N,O,null),i.renderBufferDirect(R,null,N,O,x,null),x.onAfterShadow(i,x,A,R,N,O,null)}}const D=x.children;for(let N=0,I=D.length;N<I;N++)y(D[N],A,R,S,b)}function w(x){x.target.removeEventListener("dispose",w);for(const R in c){const S=c[R],b=x.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Rx={[Ql]:ec,[tc]:sc,[nc]:rc,[Zs]:ic,[ec]:Ql,[sc]:tc,[rc]:nc,[ic]:Zs};function Cx(i,e){function t(){let H=!1;const de=new tt;let ye=null;const Ie=new tt(0,0,0,0);return{setMask:function(ce){ye!==ce&&!H&&(i.colorMask(ce,ce,ce,ce),ye=ce)},setLocked:function(ce){H=ce},setClear:function(ce,se,Ue,et,Et){Et===!0&&(ce*=et,se*=et,Ue*=et),de.set(ce,se,Ue,et),Ie.equals(de)===!1&&(i.clearColor(ce,se,Ue,et),Ie.copy(de))},reset:function(){H=!1,ye=null,Ie.set(-1,0,0,0)}}}function n(){let H=!1,de=!1,ye=null,Ie=null,ce=null;return{setReversed:function(se){if(de!==se){const Ue=e.get("EXT_clip_control");se?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),de=se;const et=ce;ce=null,this.setClear(et)}},getReversed:function(){return de},setTest:function(se){se?te(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(se){ye!==se&&!H&&(i.depthMask(se),ye=se)},setFunc:function(se){if(de&&(se=Rx[se]),Ie!==se){switch(se){case Ql:i.depthFunc(i.NEVER);break;case ec:i.depthFunc(i.ALWAYS);break;case tc:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=se}},setLocked:function(se){H=se},setClear:function(se){ce!==se&&(de&&(se=1-se),i.clearDepth(se),ce=se)},reset:function(){H=!1,ye=null,Ie=null,ce=null,de=!1}}}function s(){let H=!1,de=null,ye=null,Ie=null,ce=null,se=null,Ue=null,et=null,Et=null;return{setTest:function(ft){H||(ft?te(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(ft){de!==ft&&!H&&(i.stencilMask(ft),de=ft)},setFunc:function(ft,wi,pi){(ye!==ft||Ie!==wi||ce!==pi)&&(i.stencilFunc(ft,wi,pi),ye=ft,Ie=wi,ce=pi)},setOp:function(ft,wi,pi){(se!==ft||Ue!==wi||et!==pi)&&(i.stencilOp(ft,wi,pi),se=ft,Ue=wi,et=pi)},setLocked:function(ft){H=ft},setClear:function(ft){Et!==ft&&(i.clearStencil(ft),Et=ft)},reset:function(){H=!1,de=null,ye=null,Ie=null,ce=null,se=null,Ue=null,et=null,Et=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,_=null,y=null,w=null,x=null,A=new Le(0,0,0),R=0,S=!1,b=null,T=null,D=null,N=null,I=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,G=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=G>=1):U.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=G>=2);let z=null,B={};const q=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),ae=new tt().fromArray(q),ne=new tt().fromArray(oe);function J(H,de,ye,Ie){const ce=new Uint8Array(4),se=i.createTexture();i.bindTexture(H,se),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<ye;Ue++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(de+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return se}const W={};W[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(Zs),He(!1),Ee(Jh),te(i.CULL_FACE),Ye(Fi);function te(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function re(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function me(H,de){return h[H]!==de?(i.bindFramebuffer(H,de),h[H]=de,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=de),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=de),!0):!1}function pe(H,de){let ye=f,Ie=!1;if(H){ye=d.get(de),ye===void 0&&(ye=[],d.set(de,ye));const ce=H.textures;if(ye.length!==ce.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Ue=ce.length;se<Ue;se++)ye[se]=i.COLOR_ATTACHMENT0+se;ye.length=ce.length,Ie=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(ye)}function Oe(H){return g!==H?(i.useProgram(H),g=H,!0):!1}const We={[ys]:i.FUNC_ADD,[Vp]:i.FUNC_SUBTRACT,[Gp]:i.FUNC_REVERSE_SUBTRACT};We[Wp]=i.MIN,We[Xp]=i.MAX;const k={[jp]:i.ZERO,[qp]:i.ONE,[Yp]:i.SRC_COLOR,[Zl]:i.SRC_ALPHA,[em]:i.SRC_ALPHA_SATURATE,[Jp]:i.DST_COLOR,[$p]:i.DST_ALPHA,[Kp]:i.ONE_MINUS_SRC_COLOR,[Jl]:i.ONE_MINUS_SRC_ALPHA,[Qp]:i.ONE_MINUS_DST_COLOR,[Zp]:i.ONE_MINUS_DST_ALPHA,[tm]:i.CONSTANT_COLOR,[nm]:i.ONE_MINUS_CONSTANT_COLOR,[im]:i.CONSTANT_ALPHA,[sm]:i.ONE_MINUS_CONSTANT_ALPHA};function Ye(H,de,ye,Ie,ce,se,Ue,et,Et,ft){if(H===Fi){v===!0&&(re(i.BLEND),v=!1);return}if(v===!1&&(te(i.BLEND),v=!0),H!==zp){if(H!==m||ft!==S){if((p!==ys||y!==ys)&&(i.blendEquation(i.FUNC_ADD),p=ys,y=ys),ft)switch(H){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ya:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ya:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,_=null,w=null,x=null,A.set(0,0,0),R=0,m=H,S=ft}return}ce=ce||de,se=se||ye,Ue=Ue||Ie,(de!==p||ce!==y)&&(i.blendEquationSeparate(We[de],We[ce]),p=de,y=ce),(ye!==M||Ie!==_||se!==w||Ue!==x)&&(i.blendFuncSeparate(k[ye],k[Ie],k[se],k[Ue]),M=ye,_=Ie,w=se,x=Ue),(et.equals(A)===!1||Et!==R)&&(i.blendColor(et.r,et.g,et.b,Et),A.copy(et),R=Et),m=H,S=!1}function Ve(H,de){H.side===In?re(i.CULL_FACE):te(i.CULL_FACE);let ye=H.side===cn;de&&(ye=!ye),He(ye),H.blending===qs&&H.transparent===!1?Ye(Fi):Ye(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ie=H.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Re(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(H){b!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),b=H)}function Ee(H){H!==Bp?(te(i.CULL_FACE),H!==T&&(H===Jh?i.cullFace(i.BACK):H===Hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),T=H}function ut(H){H!==D&&(F&&i.lineWidth(H),D=H)}function Re(H,de,ye){H?(te(i.POLYGON_OFFSET_FILL),(N!==de||I!==ye)&&(i.polygonOffset(de,ye),N=de,I=ye)):re(i.POLYGON_OFFSET_FILL)}function $e(H){H?te(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function ge(H){H===void 0&&(H=i.TEXTURE0+O-1),z!==H&&(i.activeTexture(H),z=H)}function ve(H,de,ye){ye===void 0&&(z===null?ye=i.TEXTURE0+O-1:ye=z);let Ie=B[ye];Ie===void 0&&(Ie={type:void 0,texture:void 0},B[ye]=Ie),(Ie.type!==H||Ie.texture!==de)&&(z!==ye&&(i.activeTexture(ye),z=ye),i.bindTexture(H,de||W[H]),Ie.type=H,Ie.texture=de)}function L(){const H=B[z];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ae(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ne(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(H){ae.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ae.copy(H))}function Ke(H){ne.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ne.copy(H))}function Be(H,de){let ye=c.get(de);ye===void 0&&(ye=new WeakMap,c.set(de,ye));let Ie=ye.get(H);Ie===void 0&&(Ie=i.getUniformBlockIndex(de,H.name),ye.set(H,Ie))}function Se(H,de){const Ie=c.get(de).get(H);l.get(de)!==Ie&&(i.uniformBlockBinding(de,Ie,H.__bindingPointIndex),l.set(de,Ie))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},z=null,B={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,_=null,y=null,w=null,x=null,A=new Le(0,0,0),R=0,S=!1,b=null,T=null,D=null,N=null,I=null,ae.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:re,bindFramebuffer:me,drawBuffers:pe,useProgram:Oe,setBlending:Ye,setMaterial:Ve,setFlipSided:He,setCullFace:Ee,setLineWidth:ut,setPolygonOffset:Re,setScissorTest:$e,activeTexture:ge,bindTexture:ve,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:Ne,texImage3D:ue,updateUBOMapping:Be,uniformBlockBinding:Se,texStorage2D:le,texStorage3D:Ae,texSubImage2D:Q,texSubImage3D:$,compressedTexSubImage2D:Y,compressedTexSubImage3D:xe,scissor:we,viewport:Ke,reset:it}}function Px(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return f?new OffscreenCanvas(L,E):Kr("canvas")}function v(L,E,V){let Q=1;const $=ve(L);if(($.width>V||$.height>V)&&(Q=V/Math.max($.width,$.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Y=Math.floor(Q*$.width),xe=Math.floor(Q*$.height);h===void 0&&(h=g(Y,xe));const le=E?g(Y,xe):h;return le.width=Y,le.height=xe,le.getContext("2d").drawImage(L,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Y+"x"+xe+")."),le}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,E,V,Q,$=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Y=E;if(E===i.RED&&(V===i.FLOAT&&(Y=i.R32F),V===i.HALF_FLOAT&&(Y=i.R16F),V===i.UNSIGNED_BYTE&&(Y=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.R8UI),V===i.UNSIGNED_SHORT&&(Y=i.R16UI),V===i.UNSIGNED_INT&&(Y=i.R32UI),V===i.BYTE&&(Y=i.R8I),V===i.SHORT&&(Y=i.R16I),V===i.INT&&(Y=i.R32I)),E===i.RG&&(V===i.FLOAT&&(Y=i.RG32F),V===i.HALF_FLOAT&&(Y=i.RG16F),V===i.UNSIGNED_BYTE&&(Y=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RG8UI),V===i.UNSIGNED_SHORT&&(Y=i.RG16UI),V===i.UNSIGNED_INT&&(Y=i.RG32UI),V===i.BYTE&&(Y=i.RG8I),V===i.SHORT&&(Y=i.RG16I),V===i.INT&&(Y=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),V===i.UNSIGNED_INT&&(Y=i.RGB32UI),V===i.BYTE&&(Y=i.RGB8I),V===i.SHORT&&(Y=i.RGB16I),V===i.INT&&(Y=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),V===i.UNSIGNED_INT&&(Y=i.RGBA32UI),V===i.BYTE&&(Y=i.RGBA8I),V===i.SHORT&&(Y=i.RGBA16I),V===i.INT&&(Y=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),E===i.RGBA){const xe=$?xa:ht.getTransfer(Q);V===i.FLOAT&&(Y=i.RGBA32F),V===i.HALF_FLOAT&&(Y=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Y=xe===mt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(L,E){let V;return L?E===null||E===ts||E===Xr?V=i.DEPTH24_STENCIL8:E===Xn?V=i.DEPTH32F_STENCIL8:E===Wr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ts||E===Xr?V=i.DEPTH_COMPONENT24:E===Xn?V=i.DEPTH_COMPONENT32F:E===Wr&&(V=i.DEPTH_COMPONENT16),V}function w(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==jt&&L.minFilter!==rn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function x(L){const E=L.target;E.removeEventListener("dispose",x),R(E),E.isVideoTexture&&u.delete(E)}function A(L){const E=L.target;E.removeEventListener("dispose",A),b(E)}function R(L){const E=n.get(L);if(E.__webglInit===void 0)return;const V=L.source,Q=d.get(V);if(Q){const $=Q[E.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(L),Object.keys(Q).length===0&&d.delete(V)}n.remove(L)}function S(L){const E=n.get(L);i.deleteTexture(E.__webglTexture);const V=L.source,Q=d.get(V);delete Q[E.__cacheKey],o.memory.textures--}function b(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let $=0;$<E.__webglFramebuffer[Q].length;$++)i.deleteFramebuffer(E.__webglFramebuffer[Q][$]);else i.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=L.textures;for(let Q=0,$=V.length;Q<$;Q++){const Y=n.get(V[Q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(V[Q])}n.remove(L)}let T=0;function D(){T=0}function N(){const L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function I(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function O(L,E){const V=n.get(L);if(L.isVideoTexture&&$e(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const Q=L.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(V,L,E);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function F(L,E){const V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){W(V,L,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function G(L,E){const V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){W(V,L,E);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function U(L,E){const V=n.get(L);if(L.version>0&&V.__version!==L.version){te(V,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}const z={[Mi]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},B={[jt]:i.NEAREST,[yf]:i.NEAREST_MIPMAP_NEAREST,[Nr]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},q={[fm]:i.NEVER,[_m]:i.ALWAYS,[pm]:i.LESS,[Af]:i.LEQUAL,[mm]:i.EQUAL,[ym]:i.GEQUAL,[gm]:i.GREATER,[vm]:i.NOTEQUAL};function oe(L,E){if(E.type===Xn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===rn||E.magFilter===Qo||E.magFilter===Nr||E.magFilter===oi||E.minFilter===rn||E.minFilter===Qo||E.minFilter===Nr||E.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,z[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,z[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,z[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,B[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,B[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,q[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===jt||E.minFilter!==Nr&&E.minFilter!==oi||E.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ae(L,E){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",x));const Q=E.source;let $=d.get(Q);$===void 0&&($={},d.set(Q,$));const Y=I(E);if(Y!==L.__cacheKey){$[Y]===void 0&&($[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),$[Y].usedTimes++;const xe=$[L.__cacheKey];xe!==void 0&&($[L.__cacheKey].usedTimes--,xe.usedTimes===0&&S(E)),L.__cacheKey=Y,L.__webglTexture=$[Y].texture}return V}function ne(L,E,V){return Math.floor(Math.floor(L/V)/E)}function J(L,E,V,Q){const Y=L.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,Q,E.data);else{Y.sort((ue,we)=>ue.start-we.start);let xe=0;for(let ue=1;ue<Y.length;ue++){const we=Y[xe],Ke=Y[ue],Be=we.start+we.count,Se=ne(Ke.start,E.width,4),it=ne(we.start,E.width,4);Ke.start<=Be+1&&Se===it&&ne(Ke.start+Ke.count-1,E.width,4)===Se?we.count=Math.max(we.count,Ke.start+Ke.count-we.start):(++xe,Y[xe]=Ke)}Y.length=xe+1;const le=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ue=0,we=Y.length;ue<we;ue++){const Ke=Y[ue],Be=Math.floor(Ke.start/4),Se=Math.ceil(Ke.count/4),it=Be%E.width,H=Math.floor(Be/E.width),de=Se,ye=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,it),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,it,H,de,ye,V,Q,E.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function W(L,E,V){let Q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=i.TEXTURE_3D);const $=ae(L,E),Y=E.source;t.bindTexture(Q,L.__webglTexture,i.TEXTURE0+V);const xe=n.get(Y);if(Y.version!==xe.__version||$===!0){t.activeTexture(i.TEXTURE0+V);const le=ht.getPrimaries(ht.workingColorSpace),Ae=E.colorSpace===vi?null:ht.getPrimaries(E.colorSpace),Ne=E.colorSpace===vi||le===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ue=v(E.image,!1,s.maxTextureSize);ue=ge(E,ue);const we=r.convert(E.format,E.colorSpace),Ke=r.convert(E.type);let Be=_(E.internalFormat,we,Ke,E.colorSpace,E.isVideoTexture);oe(Q,E);let Se;const it=E.mipmaps,H=E.isVideoTexture!==!0,de=xe.__version===void 0||$===!0,ye=Y.dataReady,Ie=w(E,ue);if(E.isDepthTexture)Be=y(E.format===jr,E.type),de&&(H?t.texStorage2D(i.TEXTURE_2D,1,Be,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Be,ue.width,ue.height,0,we,Ke,null));else if(E.isDataTexture)if(it.length>0){H&&de&&t.texStorage2D(i.TEXTURE_2D,Ie,Be,it[0].width,it[0].height);for(let ce=0,se=it.length;ce<se;ce++)Se=it[ce],H?ye&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Se.width,Se.height,we,Ke,Se.data):t.texImage2D(i.TEXTURE_2D,ce,Be,Se.width,Se.height,0,we,Ke,Se.data);E.generateMipmaps=!1}else H?(de&&t.texStorage2D(i.TEXTURE_2D,Ie,Be,ue.width,ue.height),ye&&J(E,ue,we,Ke)):t.texImage2D(i.TEXTURE_2D,0,Be,ue.width,ue.height,0,we,Ke,ue.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){H&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Be,it[0].width,it[0].height,ue.depth);for(let ce=0,se=it.length;ce<se;ce++)if(Se=it[ce],E.format!==on)if(we!==null)if(H){if(ye)if(E.layerUpdates.size>0){const Ue=ju(Se.width,Se.height,E.format,E.type);for(const et of E.layerUpdates){const Et=Se.data.subarray(et*Ue/Se.data.BYTES_PER_ELEMENT,(et+1)*Ue/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,et,Se.width,Se.height,1,we,Et)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,ue.depth,we,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Be,Se.width,Se.height,ue.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,ue.depth,we,Ke,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Be,Se.width,Se.height,ue.depth,0,we,Ke,Se.data)}else{H&&de&&t.texStorage2D(i.TEXTURE_2D,Ie,Be,it[0].width,it[0].height);for(let ce=0,se=it.length;ce<se;ce++)Se=it[ce],E.format!==on?we!==null?H?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Se.width,Se.height,we,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Be,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ye&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Se.width,Se.height,we,Ke,Se.data):t.texImage2D(i.TEXTURE_2D,ce,Be,Se.width,Se.height,0,we,Ke,Se.data)}else if(E.isDataArrayTexture)if(H){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Be,ue.width,ue.height,ue.depth),ye)if(E.layerUpdates.size>0){const ce=ju(ue.width,ue.height,E.format,E.type);for(const se of E.layerUpdates){const Ue=ue.data.subarray(se*ce/ue.data.BYTES_PER_ELEMENT,(se+1)*ce/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ue.width,ue.height,1,we,Ke,Ue)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,we,Ke,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,ue.width,ue.height,ue.depth,0,we,Ke,ue.data);else if(E.isData3DTexture)H?(de&&t.texStorage3D(i.TEXTURE_3D,Ie,Be,ue.width,ue.height,ue.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,we,Ke,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Be,ue.width,ue.height,ue.depth,0,we,Ke,ue.data);else if(E.isFramebufferTexture){if(de)if(H)t.texStorage2D(i.TEXTURE_2D,Ie,Be,ue.width,ue.height);else{let ce=ue.width,se=ue.height;for(let Ue=0;Ue<Ie;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,Be,ce,se,0,we,Ke,null),ce>>=1,se>>=1}}else if(it.length>0){if(H&&de){const ce=ve(it[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Be,ce.width,ce.height)}for(let ce=0,se=it.length;ce<se;ce++)Se=it[ce],H?ye&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,we,Ke,Se):t.texImage2D(i.TEXTURE_2D,ce,Be,we,Ke,Se);E.generateMipmaps=!1}else if(H){if(de){const ce=ve(ue);t.texStorage2D(i.TEXTURE_2D,Ie,Be,ce.width,ce.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Ke,ue)}else t.texImage2D(i.TEXTURE_2D,0,Be,we,Ke,ue);m(E)&&p(Q),xe.__version=Y.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function te(L,E,V){if(E.image.length!==6)return;const Q=ae(L,E),$=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);const Y=n.get($);if($.version!==Y.__version||Q===!0){t.activeTexture(i.TEXTURE0+V);const xe=ht.getPrimaries(ht.workingColorSpace),le=E.colorSpace===vi?null:ht.getPrimaries(E.colorSpace),Ae=E.colorSpace===vi||xe===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Ne=E.isCompressedTexture||E.image[0].isCompressedTexture,ue=E.image[0]&&E.image[0].isDataTexture,we=[];for(let se=0;se<6;se++)!Ne&&!ue?we[se]=v(E.image[se],!0,s.maxCubemapSize):we[se]=ue?E.image[se].image:E.image[se],we[se]=ge(E,we[se]);const Ke=we[0],Be=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),it=_(E.internalFormat,Be,Se,E.colorSpace),H=E.isVideoTexture!==!0,de=Y.__version===void 0||Q===!0,ye=$.dataReady;let Ie=w(E,Ke);oe(i.TEXTURE_CUBE_MAP,E);let ce;if(Ne){H&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,it,Ke.width,Ke.height);for(let se=0;se<6;se++){ce=we[se].mipmaps;for(let Ue=0;Ue<ce.length;Ue++){const et=ce[Ue];E.format!==on?Be!==null?H?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,0,0,et.width,et.height,Be,et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,it,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,0,0,et.width,et.height,Be,Se,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue,it,et.width,et.height,0,Be,Se,et.data)}}}else{if(ce=E.mipmaps,H&&de){ce.length>0&&Ie++;const se=ve(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,it,se.width,se.height)}for(let se=0;se<6;se++)if(ue){H?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,we[se].width,we[se].height,Be,Se,we[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,it,we[se].width,we[se].height,0,Be,Se,we[se].data);for(let Ue=0;Ue<ce.length;Ue++){const Et=ce[Ue].image[se].image;H?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,0,0,Et.width,Et.height,Be,Se,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,it,Et.width,Et.height,0,Be,Se,Et.data)}}else{H?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Be,Se,we[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,it,Be,Se,we[se]);for(let Ue=0;Ue<ce.length;Ue++){const et=ce[Ue];H?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,0,0,Be,Se,et.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ue+1,it,Be,Se,et.image[se])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),Y.__version=$.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function re(L,E,V,Q,$,Y){const xe=r.convert(V.format,V.colorSpace),le=r.convert(V.type),Ae=_(V.internalFormat,xe,le,V.colorSpace),Ne=n.get(E),ue=n.get(V);if(ue.__renderTarget=E,!Ne.__hasExternalTextures){const we=Math.max(1,E.width>>Y),Ke=Math.max(1,E.height>>Y);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,Y,Ae,we,Ke,E.depth,0,xe,le,null):t.texImage2D($,Y,Ae,we,Ke,0,xe,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Re(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,$,ue.__webglTexture,0,ut(E)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,$,ue.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(L,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){const Q=E.depthTexture,$=Q&&Q.isDepthTexture?Q.type:null,Y=y(E.stencilBuffer,$),xe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=ut(E);Re(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Y,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Y,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Y,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,L)}else{const Q=E.textures;for(let $=0;$<Q.length;$++){const Y=Q[$],xe=r.convert(Y.format,Y.colorSpace),le=r.convert(Y.type),Ae=_(Y.internalFormat,xe,le,Y.colorSpace),Ne=ut(E);V&&Re(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Ae,E.width,E.height):Re(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Ae,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);const $=Q.__webglTexture,Y=ut(E);if(E.depthTexture.format===er)Re(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(E.depthTexture.format===jr)Re(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Oe(L){const E=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const Q=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){const $=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",$)};Q.addEventListener("dispose",$),E.__depthDisposeCallback=$}E.__boundDepthTexture=Q}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Q=L.texture.mipmaps;Q&&Q.length>0?pe(E.__webglFramebuffer[0],L):pe(E.__webglFramebuffer,L)}else if(V){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=i.createRenderbuffer(),me(E.__webglDepthbuffer[Q],L,!1);else{const $=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Y)}}else{const Q=L.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),me(E.__webglDepthbuffer,L,!1);else{const $=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(L,E,V){const Q=n.get(L);E!==void 0&&re(Q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Oe(L)}function k(L){const E=L.texture,V=n.get(L),Q=n.get(E);L.addEventListener("dispose",A);const $=L.textures,Y=L.isWebGLCubeRenderTarget===!0,xe=$.length>1;if(xe||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=E.version,o.memory.textures++),Y){V.__webglFramebuffer=[];for(let le=0;le<6;le++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[le]=[];for(let Ae=0;Ae<E.mipmaps.length;Ae++)V.__webglFramebuffer[le][Ae]=i.createFramebuffer()}else V.__webglFramebuffer[le]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let le=0;le<E.mipmaps.length;le++)V.__webglFramebuffer[le]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(xe)for(let le=0,Ae=$.length;le<Ae;le++){const Ne=n.get($[le]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Re(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let le=0;le<$.length;le++){const Ae=$[le];V.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[le]);const Ne=r.convert(Ae.format,Ae.colorSpace),ue=r.convert(Ae.type),we=_(Ae.internalFormat,Ne,ue,Ae.colorSpace,L.isXRRenderTarget===!0),Ke=ut(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,we,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,V.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),me(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),oe(i.TEXTURE_CUBE_MAP,E);for(let le=0;le<6;le++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ae=0;Ae<E.mipmaps.length;Ae++)re(V.__webglFramebuffer[le][Ae],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae);else re(V.__webglFramebuffer[le],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let le=0,Ae=$.length;le<Ae;le++){const Ne=$[le],ue=n.get(Ne);let we=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(we=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ue.__webglTexture),oe(we,Ne),re(V.__webglFramebuffer,L,Ne,i.COLOR_ATTACHMENT0+le,we,0),m(Ne)&&p(we)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Q.__webglTexture),oe(le,E),E.mipmaps&&E.mipmaps.length>0)for(let Ae=0;Ae<E.mipmaps.length;Ae++)re(V.__webglFramebuffer[Ae],L,E,i.COLOR_ATTACHMENT0,le,Ae);else re(V.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,le,0);m(E)&&p(le),t.unbindTexture()}L.depthBuffer&&Oe(L)}function Ye(L){const E=L.textures;for(let V=0,Q=E.length;V<Q;V++){const $=E[V];if(m($)){const Y=M(L),xe=n.get($).__webglTexture;t.bindTexture(Y,xe),p(Y),t.unbindTexture()}}}const Ve=[],He=[];function Ee(L){if(L.samples>0){if(Re(L)===!1){const E=L.textures,V=L.width,Q=L.height;let $=i.COLOR_BUFFER_BIT;const Y=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(L),le=E.length>1;if(le)for(let Ne=0;Ne<E.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);const Ae=L.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ne=0;Ne<E.length;Ne++){if(L.resolveDepthBuffer&&(L.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Ne]);const ue=n.get(E[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,$,i.NEAREST),l===!0&&(Ve.length=0,He.length=0,Ve.push(i.COLOR_ATTACHMENT0+Ne),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ve.push(Y),He.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,He)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Ne=0;Ne<E.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Ne]);const ue=n.get(E[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ut(L){return Math.min(s.maxSamples,L.samples)}function Re(L){const E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function $e(L){const E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function ge(L,E){const V=L.colorSpace,Q=L.format,$=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==_n&&V!==vi&&(ht.getTransfer(V)===mt?(Q!==on||$!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function ve(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=U,this.rebindTextures=We,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Re}function Dx(i,e){function t(n,s=vi){let r;const o=ht.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_f)return i.BYTE;if(n===xf)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===ch)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===bf)return i.ALPHA;if(n===wf)return i.RGB;if(n===on)return i.RGBA;if(n===er)return i.DEPTH_COMPONENT;if(n===jr)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===dh)return i.RED_INTEGER;if(n===Tf)return i.RG;if(n===fh)return i.RG_INTEGER;if(n===ph)return i.RGBA_INTEGER;if(n===ea||n===ta||n===na||n===ia)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===fc)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mc||n===gc||n===vc||n===yc||n===_c||n===xc||n===Mc||n===Sc||n===bc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Pc||n===Dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Ic||n===Nc||n===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`;class Nx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Of(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new en({vertexShader:Lx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Oa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kx extends bs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Nx,p={},M=t.getContextAttributes();let _=null,y=null;const w=[],x=[],A=new fe;let R=null;const S=new pn;S.viewport=new tt;const b=new pn;b.viewport=new tt;const T=[S,b],D=new Vg;let N=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let te=w[W];return te===void 0&&(te=new pl,w[W]=te),te.getTargetRaySpace()},this.getControllerGrip=function(W){let te=w[W];return te===void 0&&(te=new pl,w[W]=te),te.getGripSpace()},this.getHand=function(W){let te=w[W];return te===void 0&&(te=new pl,w[W]=te),te.getHandSpace()};function O(W){const te=x.indexOf(W.inputSource);if(te===-1)return;const re=w[te];re!==void 0&&(re.update(W.inputSource,W.frame,c||o),re.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let W=0;W<w.length;W++){const te=x[W];te!==null&&(x[W]=null,w[W].disconnect(te))}N=null,I=null,m.reset();for(const W in p)delete p[W];e.setRenderTarget(_),f=null,d=null,h=null,s=null,y=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,me=null,pe=null;M.depth&&(pe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=M.stencil?jr:er,me=M.stencil?Xr:ts);const Oe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Rn(d.textureWidth,d.textureHeight,{format:on,type:Yn,depthTexture:new wh(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const re={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Rn(f.framebufferWidth,f.framebufferHeight,{format:on,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(W){for(let te=0;te<W.removed.length;te++){const re=W.removed[te],me=x.indexOf(re);me>=0&&(x[me]=null,w[me].disconnect(re))}for(let te=0;te<W.added.length;te++){const re=W.added[te];let me=x.indexOf(re);if(me===-1){for(let Oe=0;Oe<w.length;Oe++)if(Oe>=x.length){x.push(re),me=Oe;break}else if(x[Oe]===null){x[Oe]=re,me=Oe;break}if(me===-1)break}const pe=w[me];pe&&pe.connect(re)}}const U=new P,z=new P;function B(W,te,re){U.setFromMatrixPosition(te.matrixWorld),z.setFromMatrixPosition(re.matrixWorld);const me=U.distanceTo(z),pe=te.projectionMatrix.elements,Oe=re.projectionMatrix.elements,We=pe[14]/(pe[10]-1),k=pe[14]/(pe[10]+1),Ye=(pe[9]+1)/pe[5],Ve=(pe[9]-1)/pe[5],He=(pe[8]-1)/pe[0],Ee=(Oe[8]+1)/Oe[0],ut=We*He,Re=We*Ee,$e=me/(-He+Ee),ge=$e*-He;if(te.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ge),W.translateZ($e),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),pe[10]===-1)W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const ve=We+$e,L=k+$e,E=ut-ge,V=Re+(me-ge),Q=Ye*k/L*ve,$=Ve*k/L*ve;W.projectionMatrix.makePerspective(E,V,Q,$,ve,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function q(W,te){te===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(te.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let te=W.near,re=W.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(re=m.depthFar)),D.near=b.near=S.near=te,D.far=b.far=S.far=re,(N!==D.near||I!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,I=D.far),D.layers.mask=W.layers.mask|6,S.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;const me=W.parent,pe=D.cameras;q(D,me);for(let Oe=0;Oe<pe.length;Oe++)q(pe[Oe],me);pe.length===2?B(D,S,b):D.projectionMatrix.copy(S.projectionMatrix),oe(W,D,me)};function oe(W,te,re){re===null?W.matrix.copy(te.matrixWorld):(W.matrix.copy(re.matrixWorld),W.matrix.invert(),W.matrix.multiply(te.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=nr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(W){return p[W]};let ae=null;function ne(W,te){if(u=te.getViewerPose(c||o),g=te,u!==null){const re=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let me=!1;re.length!==D.cameras.length&&(D.cameras.length=0,me=!0);for(let k=0;k<re.length;k++){const Ye=re[k];let Ve=null;if(f!==null)Ve=f.getViewport(Ye);else{const Ee=h.getViewSubImage(d,Ye);Ve=Ee.viewport,k===0&&(e.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(y))}let He=T[k];He===void 0&&(He=new pn,He.layers.enable(k),He.viewport=new tt,T[k]=He),He.matrix.fromArray(Ye.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Ye.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),k===0&&(D.matrix.copy(He.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),me===!0&&D.cameras.push(He)}const pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const k=h.getDepthInformation(re[0]);k&&k.isValid&&k.texture&&m.init(k,s.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let k=0;k<re.length;k++){const Ye=re[k].camera;if(Ye){let Ve=p[Ye];Ve||(Ve=new Of,p[Ye]=Ve);const He=h.getCameraImage(Ye);Ve.sourceTexture=He}}}}for(let re=0;re<w.length;re++){const me=x[re],pe=w[re];me!==null&&pe!==void 0&&pe.update(me,te,c||o)}ae&&ae(W,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const J=new Wf;J.setAnimationLoop(ne),this.setAnimationLoop=function(W){ae=W},this.dispose=function(){}}}const ds=new Kn,Fx=new Fe;function Ux(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),_=M.envMap,y=M.envMapRotation;_&&(m.envMap.value=_,ds.copy(y),ds.x*=-1,ds.y*=-1,ds.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),m.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(ds)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ox(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const y=_.program;n.uniformBlockBinding(M,y)}function c(M,_){let y=s[M.id];y===void 0&&(g(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",m));const w=_.program;n.updateUBOMapping(M,w);const x=e.render.frame;r[M.id]!==x&&(d(M),r[M.id]=x)}function u(M){const _=h();M.__bindingPointIndex=_;const y=i.createBuffer(),w=M.__size,x=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const _=s[M.id],y=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let x=0,A=y.length;x<A;x++){const R=Array.isArray(y[x])?y[x]:[y[x]];for(let S=0,b=R.length;S<b;S++){const T=R[S];if(f(T,x,S,w)===!0){const D=T.__offset,N=Array.isArray(T.value)?T.value:[T.value];let I=0;for(let O=0;O<N.length;O++){const F=N[O],G=v(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+I,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):(F.toArray(T.__data,I),I+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,_,y,w){const x=M.value,A=_+"_"+y;if(w[A]===void 0)return typeof x=="number"||typeof x=="boolean"?w[A]=x:w[A]=x.clone(),!0;{const R=w[A];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return w[A]=x,!0}else if(R.equals(x)===!1)return R.copy(x),!0}return!1}function g(M){const _=M.uniforms;let y=0;const w=16;for(let A=0,R=_.length;A<R;A++){const S=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,T=S.length;b<T;b++){const D=S[b],N=Array.isArray(D.value)?D.value:[D.value];for(let I=0,O=N.length;I<O;I++){const F=N[I],G=v(F),U=y%w,z=U%G.boundary,B=U+z;y+=z,B!==0&&w-B<G.storage&&(y+=w-B),D.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=G.storage}}}const x=y%w;return x>0&&(y+=w-x),M.__size=y,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Bx{constructor(e={}){const{canvas:t=Fm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let w=!1;this._outputColorSpace=kt;let x=0,A=0,R=null,S=-1,b=null;const T=new tt,D=new tt;let N=null;const I=new Le(0);let O=0,F=t.width,G=t.height,U=1,z=null,B=null;const q=new tt(0,0,F,G),oe=new tt(0,0,F,G);let ae=!1;const ne=new Sh;let J=!1,W=!1;const te=new Fe,re=new P,me=new tt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function We(){return R===null?U:1}let k=n;function Ye(C,X){return t.getContext(C,X)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lh}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ce,!1),k===null){const X="webgl2";if(k=Ye(X,C),k===null)throw Ye(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ve,He,Ee,ut,Re,$e,ge,ve,L,E,V,Q,$,Y,xe,le,Ae,Ne,ue,we,Ke,Be,Se,it;function H(){Ve=new Ky(k),Ve.init(),Be=new Dx(k,Ve),He=new Vy(k,Ve,e,Be),Ee=new Cx(k,Ve),He.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),ut=new Jy(k),Re=new gx,$e=new Px(k,Ve,Ee,Re,He,Be,ut),ge=new Wy(y),ve=new Yy(y),L=new s0(k),Se=new Hy(k,L),E=new $y(k,L,ut,Se),V=new e_(k,E,L,ut),ue=new Qy(k,He,$e),le=new Gy(Re),Q=new mx(y,ge,ve,Ve,He,Se,le),$=new Ux(y,Re),Y=new yx,xe=new wx(Ve),Ne=new By(y,ge,ve,Ee,V,f,l),Ae=new Ax(y,V,He),it=new Ox(k,ut,He,Ee),we=new zy(k,Ve,ut),Ke=new Zy(k,Ve,ut),ut.programs=Q.programs,y.capabilities=He,y.extensions=Ve,y.properties=Re,y.renderLists=Y,y.shadowMap=Ae,y.state=Ee,y.info=ut}H();const de=new kx(y,k);this.xr=de,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const C=Ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(F,G,!1))},this.getSize=function(C){return C.set(F,G)},this.setSize=function(C,X,Z=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,G=X,t.width=Math.floor(C*U),t.height=Math.floor(X*U),Z===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(F*U,G*U).floor()},this.setDrawingBufferSize=function(C,X,Z){F=C,G=X,U=Z,t.width=Math.floor(C*Z),t.height=Math.floor(X*Z),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(q)},this.setViewport=function(C,X,Z,ee){C.isVector4?q.set(C.x,C.y,C.z,C.w):q.set(C,X,Z,ee),Ee.viewport(T.copy(q).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(oe)},this.setScissor=function(C,X,Z,ee){C.isVector4?oe.set(C.x,C.y,C.z,C.w):oe.set(C,X,Z,ee),Ee.scissor(D.copy(oe).multiplyScalar(U).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(C){Ee.setScissorTest(ae=C)},this.setOpaqueSort=function(C){z=C},this.setTransparentSort=function(C){B=C},this.getClearColor=function(C){return C.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,Z=!0){let ee=0;if(C){let j=!1;if(R!==null){const he=R.texture.format;j=he===ph||he===fh||he===dh}if(j){const he=R.texture.type,be=he===Yn||he===ts||he===Wr||he===Xr||he===hh||he===uh,ke=Ne.getClearColor(),Ce=Ne.getClearAlpha(),Xe=ke.r,Ze=ke.g,ze=ke.b;be?(g[0]=Xe,g[1]=Ze,g[2]=ze,g[3]=Ce,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=Xe,v[1]=Ze,v[2]=ze,v[3]=Ce,k.clearBufferiv(k.COLOR,0,v))}else ee|=k.COLOR_BUFFER_BIT}X&&(ee|=k.DEPTH_BUFFER_BIT),Z&&(ee|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ne.dispose(),Y.dispose(),xe.dispose(),Re.dispose(),ge.dispose(),ve.dispose(),V.dispose(),Se.dispose(),it.dispose(),Q.dispose(),de.dispose(),de.removeEventListener("sessionstart",pi),de.removeEventListener("sessionend",jh),rs.stop()};function ye(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const C=ut.autoReset,X=Ae.enabled,Z=Ae.autoUpdate,ee=Ae.needsUpdate,j=Ae.type;H(),ut.autoReset=C,Ae.enabled=X,Ae.autoUpdate=Z,Ae.needsUpdate=ee,Ae.type=j}function ce(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function se(C){const X=C.target;X.removeEventListener("dispose",se),Ue(X)}function Ue(C){et(C),Re.remove(C)}function et(C){const X=Re.get(C).programs;X!==void 0&&(X.forEach(function(Z){Q.releaseProgram(Z)}),C.isShaderMaterial&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,Z,ee,j,he){X===null&&(X=pe);const be=j.isMesh&&j.matrixWorld.determinant()<0,ke=Pp(C,X,Z,ee,j);Ee.setMaterial(ee,be);let Ce=Z.index,Xe=1;if(ee.wireframe===!0){if(Ce=E.getWireframeAttribute(Z),Ce===void 0)return;Xe=2}const Ze=Z.drawRange,ze=Z.attributes.position;let lt=Ze.start*Xe,_t=(Ze.start+Ze.count)*Xe;he!==null&&(lt=Math.max(lt,he.start*Xe),_t=Math.min(_t,(he.start+he.count)*Xe)),Ce!==null?(lt=Math.max(lt,0),_t=Math.min(_t,Ce.count)):ze!=null&&(lt=Math.max(lt,0),_t=Math.min(_t,ze.count));const Ft=_t-lt;if(Ft<0||Ft===1/0)return;Se.setup(j,ee,ke,Z,Ce);let Ct,bt=we;if(Ce!==null&&(Ct=L.get(Ce),bt=Ke,bt.setIndex(Ct)),j.isMesh)ee.wireframe===!0?(Ee.setLineWidth(ee.wireframeLinewidth*We()),bt.setMode(k.LINES)):bt.setMode(k.TRIANGLES);else if(j.isLine){let Ge=ee.linewidth;Ge===void 0&&(Ge=1),Ee.setLineWidth(Ge*We()),j.isLineSegments?bt.setMode(k.LINES):j.isLineLoop?bt.setMode(k.LINE_LOOP):bt.setMode(k.LINE_STRIP)}else j.isPoints?bt.setMode(k.POINTS):j.isSprite&&bt.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)$r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))bt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Ge=j._multiDrawStarts,It=j._multiDrawCounts,dt=j._multiDrawCount,Cn=Ce?L.get(Ce).bytesPerElement:1,Es=Re.get(ee).currentProgram.getUniforms();for(let Pn=0;Pn<dt;Pn++)Es.setValue(k,"_gl_DrawID",Pn),bt.render(Ge[Pn]/Cn,It[Pn])}else if(j.isInstancedMesh)bt.renderInstances(lt,Ft,j.count);else if(Z.isInstancedBufferGeometry){const Ge=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,It=Math.min(Z.instanceCount,Ge);bt.renderInstances(lt,Ft,It)}else bt.render(lt,Ft)};function Et(C,X,Z){C.transparent===!0&&C.side===In&&C.forceSinglePass===!1?(C.side=cn,C.needsUpdate=!0,co(C,X,Z),C.side=qn,C.needsUpdate=!0,co(C,X,Z),C.side=In):co(C,X,Z)}this.compile=function(C,X,Z=null){Z===null&&(Z=C),p=xe.get(Z),p.init(X),_.push(p),Z.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),C!==Z&&C.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const ee=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const he=j.material;if(he)if(Array.isArray(he))for(let be=0;be<he.length;be++){const ke=he[be];Et(ke,Z,j),ee.add(ke)}else Et(he,Z,j),ee.add(he)}),p=_.pop(),ee},this.compileAsync=function(C,X,Z=null){const ee=this.compile(C,X,Z);return new Promise(j=>{function he(){if(ee.forEach(function(be){Re.get(be).currentProgram.isReady()&&ee.delete(be)}),ee.size===0){j(C);return}setTimeout(he,10)}Ve.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ft=null;function wi(C){ft&&ft(C)}function pi(){rs.stop()}function jh(){rs.start()}const rs=new Wf;rs.setAnimationLoop(wi),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(C){ft=C,de.setAnimationLoop(C),C===null?rs.stop():rs.start()},de.addEventListener("sessionstart",pi),de.addEventListener("sessionend",jh),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(X),X=de.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,X,R),p=xe.get(C,_.length),p.init(X),_.push(p),te.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ne.setFromProjectionMatrix(te,yi,X.reversedDepth),W=this.localClippingEnabled,J=le.init(this.clippingPlanes,W),m=Y.get(C,M.length),m.init(),M.push(m),de.enabled===!0&&de.isPresenting===!0){const he=y.xr.getDepthSensingMesh();he!==null&&Xa(he,X,-1/0,y.sortObjects)}Xa(C,X,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(z,B),Oe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Oe&&Ne.addToRenderList(m,C),this.info.render.frame++,J===!0&&le.beginShadows();const Z=p.state.shadowsArray;Ae.render(Z,C,X),J===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=m.opaque,j=m.transmissive;if(p.setupLights(),X.isArrayCamera){const he=X.cameras;if(j.length>0)for(let be=0,ke=he.length;be<ke;be++){const Ce=he[be];Yh(ee,j,C,Ce)}Oe&&Ne.render(C);for(let be=0,ke=he.length;be<ke;be++){const Ce=he[be];qh(m,C,Ce,Ce.viewport)}}else j.length>0&&Yh(ee,j,C,X),Oe&&Ne.render(C),qh(m,C,X);R!==null&&A===0&&($e.updateMultisampleRenderTarget(R),$e.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(y,C,X),Se.resetDefaultState(),S=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],J===!0&&le.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Xa(C,X,Z,ee){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ne.intersectsSprite(C)){ee&&me.setFromMatrixPosition(C.matrixWorld).applyMatrix4(te);const be=V.update(C),ke=C.material;ke.visible&&m.push(C,be,ke,Z,me.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ne.intersectsObject(C))){const be=V.update(C),ke=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),me.copy(C.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),me.copy(be.boundingSphere.center)),me.applyMatrix4(C.matrixWorld).applyMatrix4(te)),Array.isArray(ke)){const Ce=be.groups;for(let Xe=0,Ze=Ce.length;Xe<Ze;Xe++){const ze=Ce[Xe],lt=ke[ze.materialIndex];lt&&lt.visible&&m.push(C,be,lt,Z,me.z,ze)}}else ke.visible&&m.push(C,be,ke,Z,me.z,null)}}const he=C.children;for(let be=0,ke=he.length;be<ke;be++)Xa(he[be],X,Z,ee)}function qh(C,X,Z,ee){const j=C.opaque,he=C.transmissive,be=C.transparent;p.setupLightsView(Z),J===!0&&le.setGlobalState(y.clippingPlanes,Z),ee&&Ee.viewport(T.copy(ee)),j.length>0&&lo(j,X,Z),he.length>0&&lo(he,X,Z),be.length>0&&lo(be,X,Z),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Yh(C,X,Z,ee){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new Rn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?ci:Yn,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));const he=p.state.transmissionRenderTarget[ee.id],be=ee.viewport||T;he.setSize(be.z*y.transmissionResolutionScale,be.w*y.transmissionResolutionScale);const ke=y.getRenderTarget(),Ce=y.getActiveCubeFace(),Xe=y.getActiveMipmapLevel();y.setRenderTarget(he),y.getClearColor(I),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Oe&&Ne.render(Z);const Ze=y.toneMapping;y.toneMapping=Ui;const ze=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),J===!0&&le.setGlobalState(y.clippingPlanes,ee),lo(C,Z,ee),$e.updateMultisampleRenderTarget(he),$e.updateRenderTargetMipmap(he),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let _t=0,Ft=X.length;_t<Ft;_t++){const Ct=X[_t],bt=Ct.object,Ge=Ct.geometry,It=Ct.material,dt=Ct.group;if(It.side===In&&bt.layers.test(ee.layers)){const Cn=It.side;It.side=cn,It.needsUpdate=!0,Kh(bt,Z,ee,Ge,It,dt),It.side=Cn,It.needsUpdate=!0,lt=!0}}lt===!0&&($e.updateMultisampleRenderTarget(he),$e.updateRenderTargetMipmap(he))}y.setRenderTarget(ke,Ce,Xe),y.setClearColor(I,O),ze!==void 0&&(ee.viewport=ze),y.toneMapping=Ze}function lo(C,X,Z){const ee=X.isScene===!0?X.overrideMaterial:null;for(let j=0,he=C.length;j<he;j++){const be=C[j],ke=be.object,Ce=be.geometry,Xe=be.group;let Ze=be.material;Ze.allowOverride===!0&&ee!==null&&(Ze=ee),ke.layers.test(Z.layers)&&Kh(ke,X,Z,Ce,Ze,Xe)}}function Kh(C,X,Z,ee,j,he){C.onBeforeRender(y,X,Z,ee,j,he),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(y,X,Z,ee,C,he),j.transparent===!0&&j.side===In&&j.forceSinglePass===!1?(j.side=cn,j.needsUpdate=!0,y.renderBufferDirect(Z,X,ee,j,C,he),j.side=qn,j.needsUpdate=!0,y.renderBufferDirect(Z,X,ee,j,C,he),j.side=In):y.renderBufferDirect(Z,X,ee,j,C,he),C.onAfterRender(y,X,Z,ee,j,he)}function co(C,X,Z){X.isScene!==!0&&(X=pe);const ee=Re.get(C),j=p.state.lights,he=p.state.shadowsArray,be=j.state.version,ke=Q.getParameters(C,j.state,he,X,Z),Ce=Q.getProgramCacheKey(ke);let Xe=ee.programs;ee.environment=C.isMeshStandardMaterial?X.environment:null,ee.fog=X.fog,ee.envMap=(C.isMeshStandardMaterial?ve:ge).get(C.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Xe===void 0&&(C.addEventListener("dispose",se),Xe=new Map,ee.programs=Xe);let Ze=Xe.get(Ce);if(Ze!==void 0){if(ee.currentProgram===Ze&&ee.lightsStateVersion===be)return Zh(C,ke),Ze}else ke.uniforms=Q.getUniforms(C),C.onBeforeCompile(ke,y),Ze=Q.acquireProgram(ke,Ce),Xe.set(Ce,Ze),ee.uniforms=ke.uniforms;const ze=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=le.uniform),Zh(C,ke),ee.needsLights=Lp(C),ee.lightsStateVersion=be,ee.needsLights&&(ze.ambientLightColor.value=j.state.ambient,ze.lightProbe.value=j.state.probe,ze.directionalLights.value=j.state.directional,ze.directionalLightShadows.value=j.state.directionalShadow,ze.spotLights.value=j.state.spot,ze.spotLightShadows.value=j.state.spotShadow,ze.rectAreaLights.value=j.state.rectArea,ze.ltc_1.value=j.state.rectAreaLTC1,ze.ltc_2.value=j.state.rectAreaLTC2,ze.pointLights.value=j.state.point,ze.pointLightShadows.value=j.state.pointShadow,ze.hemisphereLights.value=j.state.hemi,ze.directionalShadowMap.value=j.state.directionalShadowMap,ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ze.spotShadowMap.value=j.state.spotShadowMap,ze.spotLightMatrix.value=j.state.spotLightMatrix,ze.spotLightMap.value=j.state.spotLightMap,ze.pointShadowMap.value=j.state.pointShadowMap,ze.pointShadowMatrix.value=j.state.pointShadowMatrix),ee.currentProgram=Ze,ee.uniformsList=null,Ze}function $h(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=ra.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Zh(C,X){const Z=Re.get(C);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.batchingColor=X.batchingColor,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.instancingMorph=X.instancingMorph,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}function Pp(C,X,Z,ee,j){X.isScene!==!0&&(X=pe),$e.resetTextureUnits();const he=X.fog,be=ee.isMeshStandardMaterial?X.environment:null,ke=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:_n,Ce=(ee.isMeshStandardMaterial?ve:ge).get(ee.envMap||be),Xe=ee.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ze=!!Z.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ze=!!Z.morphAttributes.position,lt=!!Z.morphAttributes.normal,_t=!!Z.morphAttributes.color;let Ft=Ui;ee.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ft=y.toneMapping);const Ct=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,bt=Ct!==void 0?Ct.length:0,Ge=Re.get(ee),It=p.state.lights;if(J===!0&&(W===!0||C!==b)){const mn=C===b&&ee.id===S;le.setState(ee,C,mn)}let dt=!1;ee.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==It.state.version||Ge.outputColorSpace!==ke||j.isBatchedMesh&&Ge.batching===!1||!j.isBatchedMesh&&Ge.batching===!0||j.isBatchedMesh&&Ge.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ge.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ge.instancing===!1||!j.isInstancedMesh&&Ge.instancing===!0||j.isSkinnedMesh&&Ge.skinning===!1||!j.isSkinnedMesh&&Ge.skinning===!0||j.isInstancedMesh&&Ge.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ge.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ge.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ge.instancingMorph===!1&&j.morphTexture!==null||Ge.envMap!==Ce||ee.fog===!0&&Ge.fog!==he||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==le.numPlanes||Ge.numIntersection!==le.numIntersection)||Ge.vertexAlphas!==Xe||Ge.vertexTangents!==Ze||Ge.morphTargets!==ze||Ge.morphNormals!==lt||Ge.morphColors!==_t||Ge.toneMapping!==Ft||Ge.morphTargetsCount!==bt)&&(dt=!0):(dt=!0,Ge.__version=ee.version);let Cn=Ge.currentProgram;dt===!0&&(Cn=co(ee,X,j));let Es=!1,Pn=!1,xr=!1;const Nt=Cn.getUniforms(),On=Ge.uniforms;if(Ee.useProgram(Cn.program)&&(Es=!0,Pn=!0,xr=!0),ee.id!==S&&(S=ee.id,Pn=!0),Es||b!==C){Ee.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Nt.setValue(k,"projectionMatrix",C.projectionMatrix),Nt.setValue(k,"viewMatrix",C.matrixWorldInverse);const Mn=Nt.map.cameraPosition;Mn!==void 0&&Mn.setValue(k,re.setFromMatrixPosition(C.matrixWorld)),He.logarithmicDepthBuffer&&Nt.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Nt.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Pn=!0,xr=!0)}if(j.isSkinnedMesh){Nt.setOptional(k,j,"bindMatrix"),Nt.setOptional(k,j,"bindMatrixInverse");const mn=j.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Nt.setValue(k,"boneTexture",mn.boneTexture,$e))}j.isBatchedMesh&&(Nt.setOptional(k,j,"batchingTexture"),Nt.setValue(k,"batchingTexture",j._matricesTexture,$e),Nt.setOptional(k,j,"batchingIdTexture"),Nt.setValue(k,"batchingIdTexture",j._indirectTexture,$e),Nt.setOptional(k,j,"batchingColorTexture"),j._colorsTexture!==null&&Nt.setValue(k,"batchingColorTexture",j._colorsTexture,$e));const Bn=Z.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&ue.update(j,Z,Cn),(Pn||Ge.receiveShadow!==j.receiveShadow)&&(Ge.receiveShadow=j.receiveShadow,Nt.setValue(k,"receiveShadow",j.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(On.envMap.value=Ce,On.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&X.environment!==null&&(On.envMapIntensity.value=X.environmentIntensity),Pn&&(Nt.setValue(k,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&Dp(On,xr),he&&ee.fog===!0&&$.refreshFogUniforms(On,he),$.refreshMaterialUniforms(On,ee,U,G,p.state.transmissionRenderTarget[C.id]),ra.upload(k,$h(Ge),On,$e)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ra.upload(k,$h(Ge),On,$e),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Nt.setValue(k,"center",j.center),Nt.setValue(k,"modelViewMatrix",j.modelViewMatrix),Nt.setValue(k,"normalMatrix",j.normalMatrix),Nt.setValue(k,"modelMatrix",j.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const mn=ee.uniformsGroups;for(let Mn=0,ja=mn.length;Mn<ja;Mn++){const os=mn[Mn];it.update(os,Cn),it.bind(os,Cn)}}return Cn}function Dp(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Lp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,X,Z){const ee=Re.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Re.get(C.texture).__webglTexture=X,Re.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Z,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const Z=Re.get(C);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0};const Ip=k.createFramebuffer();this.setRenderTarget=function(C,X=0,Z=0){R=C,x=X,A=Z;let ee=!0,j=null,he=!1,be=!1;if(C){const Ce=Re.get(C);if(Ce.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(k.FRAMEBUFFER,null),ee=!1;else if(Ce.__webglFramebuffer===void 0)$e.setupRenderTarget(C);else if(Ce.__hasExternalTextures)$e.rebindTextures(C,Re.get(C.texture).__webglTexture,Re.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ze=C.depthTexture;if(Ce.__boundDepthTexture!==ze){if(ze!==null&&Re.has(ze)&&(C.width!==ze.image.width||C.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(C)}}const Xe=C.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(be=!0);const Ze=Re.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[X])?j=Ze[X][Z]:j=Ze[X],he=!0):C.samples>0&&$e.useMultisampledRTT(C)===!1?j=Re.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?j=Ze[Z]:j=Ze,T.copy(C.viewport),D.copy(C.scissor),N=C.scissorTest}else T.copy(q).multiplyScalar(U).floor(),D.copy(oe).multiplyScalar(U).floor(),N=ae;if(Z!==0&&(j=Ip),Ee.bindFramebuffer(k.FRAMEBUFFER,j)&&ee&&Ee.drawBuffers(C,j),Ee.viewport(T),Ee.scissor(D),Ee.setScissorTest(N),he){const Ce=Re.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ce.__webglTexture,Z)}else if(be){const Ce=X;for(let Xe=0;Xe<C.textures.length;Xe++){const Ze=Re.get(C.textures[Xe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Xe,Ze.__webglTexture,Z,Ce)}}else if(C!==null&&Z!==0){const Ce=Re.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ce.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(C,X,Z,ee,j,he,be,ke=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Ce=Ce[be]),Ce){Ee.bindFramebuffer(k.FRAMEBUFFER,Ce);try{const Xe=C.textures[ke],Ze=Xe.format,ze=Xe.type;if(!He.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-ee&&Z>=0&&Z<=C.height-j&&(C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ke),k.readPixels(X,Z,ee,j,Be.convert(Ze),Be.convert(ze),he))}finally{const Xe=R!==null?Re.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(k.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(C,X,Z,ee,j,he,be,ke=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Ce=Ce[be]),Ce)if(X>=0&&X<=C.width-ee&&Z>=0&&Z<=C.height-j){Ee.bindFramebuffer(k.FRAMEBUFFER,Ce);const Xe=C.textures[ke],Ze=Xe.format,ze=Xe.type;if(!He.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,lt),k.bufferData(k.PIXEL_PACK_BUFFER,he.byteLength,k.STREAM_READ),C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ke),k.readPixels(X,Z,ee,j,Be.convert(Ze),Be.convert(ze),0);const _t=R!==null?Re.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(k.FRAMEBUFFER,_t);const Ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Um(k,Ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,lt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,he),k.deleteBuffer(lt),k.deleteSync(Ft),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,Z=0){const ee=Math.pow(2,-Z),j=Math.floor(C.image.width*ee),he=Math.floor(C.image.height*ee),be=X!==null?X.x:0,ke=X!==null?X.y:0;$e.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,be,ke,j,he),Ee.unbindTexture()};const Np=k.createFramebuffer(),kp=k.createFramebuffer();this.copyTextureToTexture=function(C,X,Z=null,ee=null,j=0,he=null){he===null&&(j!==0?($r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=j,j=0):he=0);let be,ke,Ce,Xe,Ze,ze,lt,_t,Ft;const Ct=C.isCompressedTexture?C.mipmaps[he]:C.image;if(Z!==null)be=Z.max.x-Z.min.x,ke=Z.max.y-Z.min.y,Ce=Z.isBox3?Z.max.z-Z.min.z:1,Xe=Z.min.x,Ze=Z.min.y,ze=Z.isBox3?Z.min.z:0;else{const Bn=Math.pow(2,-j);be=Math.floor(Ct.width*Bn),ke=Math.floor(Ct.height*Bn),C.isDataArrayTexture?Ce=Ct.depth:C.isData3DTexture?Ce=Math.floor(Ct.depth*Bn):Ce=1,Xe=0,Ze=0,ze=0}ee!==null?(lt=ee.x,_t=ee.y,Ft=ee.z):(lt=0,_t=0,Ft=0);const bt=Be.convert(X.format),Ge=Be.convert(X.type);let It;X.isData3DTexture?($e.setTexture3D(X,0),It=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?($e.setTexture2DArray(X,0),It=k.TEXTURE_2D_ARRAY):($e.setTexture2D(X,0),It=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);const dt=k.getParameter(k.UNPACK_ROW_LENGTH),Cn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Es=k.getParameter(k.UNPACK_SKIP_PIXELS),Pn=k.getParameter(k.UNPACK_SKIP_ROWS),xr=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ct.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ze),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ze);const Nt=C.isDataArrayTexture||C.isData3DTexture,On=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const Bn=Re.get(C),mn=Re.get(X),Mn=Re.get(Bn.__renderTarget),ja=Re.get(mn.__renderTarget);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,ja.__webglFramebuffer);for(let os=0;os<Ce;os++)Nt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Re.get(C).__webglTexture,j,ze+os),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Re.get(X).__webglTexture,he,Ft+os)),k.blitFramebuffer(Xe,Ze,be,ke,lt,_t,be,ke,k.DEPTH_BUFFER_BIT,k.NEAREST);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||Re.has(C)){const Bn=Re.get(C),mn=Re.get(X);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Np),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,kp);for(let Mn=0;Mn<Ce;Mn++)Nt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bn.__webglTexture,j,ze+Mn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Bn.__webglTexture,j),On?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mn.__webglTexture,he,Ft+Mn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mn.__webglTexture,he),j!==0?k.blitFramebuffer(Xe,Ze,be,ke,lt,_t,be,ke,k.COLOR_BUFFER_BIT,k.NEAREST):On?k.copyTexSubImage3D(It,he,lt,_t,Ft+Mn,Xe,Ze,be,ke):k.copyTexSubImage2D(It,he,lt,_t,Xe,Ze,be,ke);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else On?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(It,he,lt,_t,Ft,be,ke,Ce,bt,Ge,Ct.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(It,he,lt,_t,Ft,be,ke,Ce,bt,Ct.data):k.texSubImage3D(It,he,lt,_t,Ft,be,ke,Ce,bt,Ge,Ct):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,he,lt,_t,be,ke,bt,Ge,Ct.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,he,lt,_t,Ct.width,Ct.height,bt,Ct.data):k.texSubImage2D(k.TEXTURE_2D,he,lt,_t,be,ke,bt,Ge,Ct);k.pixelStorei(k.UNPACK_ROW_LENGTH,dt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Cn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Es),k.pixelStorei(k.UNPACK_SKIP_ROWS,Pn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,xr),he===0&&X.generateMipmaps&&k.generateMipmap(It),Ee.unbindTexture()},this.initRenderTarget=function(C){Re.get(C).__webglFramebuffer===void 0&&$e.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?$e.setTextureCube(C,0):C.isData3DTexture?$e.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?$e.setTexture2DArray(C,0):$e.setTexture2D(C,0),Ee.unbindTexture()},this.resetState=function(){x=0,A=0,R=null,Ee.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const gd={type:"change"},Dh={type:"start"},Kf={type:"end"},Bo=new ws,vd=new qi,Hx=Math.cos(70*Te.DEG2RAD),Wt=new P,Sn=2*Math.PI,Mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cl=1e-6;class zx extends n0{constructor(e,t=null){super(e,t),this.state=Mt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:Xs.ROTATE,TWO:Xs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Rt,this._lastTargetPosition=new P,this._quat=new Rt().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wu,this._sphericalDelta=new Wu,this._scale=1,this._panOffset=new P,this._rotateStart=new fe,this._rotateEnd=new fe,this._rotateDelta=new fe,this._panStart=new fe,this._panEnd=new fe,this._panDelta=new fe,this._dollyStart=new fe,this._dollyEnd=new fe,this._dollyDelta=new fe,this._dollyDirection=new P,this._mouse=new fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gx.bind(this),this._onPointerDown=Vx.bind(this),this._onPointerUp=Wx.bind(this),this._onContextMenu=Zx.bind(this),this._onMouseWheel=qx.bind(this),this._onKeyDown=Yx.bind(this),this._onTouchStart=Kx.bind(this),this._onTouchMove=$x.bind(this),this._onMouseDown=Xx.bind(this),this._onMouseMove=jx.bind(this),this._interceptControlDown=Jx.bind(this),this._interceptControlUp=Qx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gd),this.update(),this.state=Mt.NONE}update(e=null){const t=this.object.position;Wt.copy(t).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===Mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Wt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Bo.origin.copy(this.object.position),Bo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bo.direction))<Hx?this.object.lookAt(this.target):(vd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bo.intersectPlane(vd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cl||this._lastTargetPosition.distanceToSquared(this.target)>Cl?(this.dispatchEvent(gd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Sn/60*this.autoRotateSpeed*e:Sn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wt.setFromMatrixColumn(t,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,t){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(t,1):(Wt.setFromMatrixColumn(t,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Wt.copy(s).sub(this.target);let r=Wt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Vx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Gx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Wx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kf),this.state=Mt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Xx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Mt.DOLLY;break;case xs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Mt.ROTATE}break;case xs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Mt.PAN}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(Dh)}function jx(i){switch(this.state){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function qx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Mt.NONE||(i.preventDefault(),this.dispatchEvent(Dh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Kf))}function Yx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Kx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Mt.TOUCH_ROTATE;break;case Xs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Mt.TOUCH_PAN;break;default:this.state=Mt.NONE}break;case 2:switch(this.touches.TWO){case Xs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Mt.TOUCH_DOLLY_PAN;break;case Xs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Mt.TOUCH_DOLLY_ROTATE;break;default:this.state=Mt.NONE}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(Dh)}function $x(i){switch(this._trackPointer(i),this.state){case Mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Mt.NONE}}function Zx(i){this.enabled!==!1&&i.preventDefault()}function Jx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const oa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class _r{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const eM=new ao(-1,1,1,-1,0,1);class tM extends $t{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}const nM=new tM;class Lh{constructor(e){this._mesh=new Ht(nM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,eM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $f extends _r{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zr.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Lh(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class yd extends _r{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class iM extends _r{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class sM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new fe);this._width=n.width,this._height=n.height,t=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ci}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $f(oa),this.copyPass.material.blending=Fi,this.clock=new Gg}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}yd!==void 0&&(o instanceof yd?n=!0:o instanceof iM&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class rM extends _r{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Le}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const oM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ar extends _r{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,o,{type:ci}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Rn(r,o,{type:ci});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Rn(r,o,{type:ci});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=oM;this.highPassUniforms=Zr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new fe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zr.clone(oa.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:oa.vertexShader,fragmentShader:oa.fragmentShader,blending:Gr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new ai,this._fsQuad=new Lh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new fe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ar.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ar.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new en({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ar.BlurDirectionX=new fe(1,0);ar.BlurDirectionY=new fe(0,1);const Ho={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class aM extends _r{constructor(){super(),this.uniforms=Zr.clone(Ho.uniforms),this.material=new _g({name:Ho.name,uniforms:this.uniforms,vertexShader:Ho.vertexShader,fragmentShader:Ho.fragmentShader}),this._fsQuad=new Lh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===df?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ff?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function lM(i,e,t,n){const s=i.geometry,{position:r,normal:o,uv:a,skinIndex:l,skinWeight:c}=s.attributes,u=s.index,h=[],d=[],f=[],g=[],v=[],m=[],p=[],M=[],_=i.skeleton.bones.map(T=>T.name),y=_.map((T,D)=>{const N=_.indexOf(T.replace(/_r$/,"_l"));return N<0?D:N}),w=new Map,x=[];if(n)for(let T=0;T<r.count;T++)r.getX(T)>0&&Math.abs(r.getY(T)-.349)<.002&&x.push(T);function A(T,D=!1){const N=D?-T-1:T,I=w.get(N);if(I!==void 0)return I;if(D&&r.getY(T)>.34){const F=new P().fromBufferAttribute(r,T);F.x*=-1;let G=-1,U=.002;for(const z of x){const B=F.distanceTo(new P().fromBufferAttribute(r,z));B<U&&(G=z,U=B)}if(G<0)throw Error("Ashley calf ring mismatch");return A(G)}const O=g.length/3;w.set(N,O);for(let F=0;F<3;F++){const G=D&&!F?-1:1,U=o.getComponent(T,F);g.push(G*(r.getComponent(T,F)+4e-4*U)),v.push(G*U)}m.push(a.getX(T),a.getY(T));for(let F=0;F<4;F++){const G=l.getComponent(T,F);p.push(D?y[G]:G),M.push(c.getComponent(T,F))}return O}for(let T=0;T<u.count;T+=3){const D=u.getX(T),N=u.getX(T+1),I=u.getX(T+2),O=Math.max(r.getY(D),r.getY(N),r.getY(I));if(O>t||[D,N,I].some(G=>Math.abs(r.getX(G))>.19||Math.abs(r.getZ(G))>.16)){h.push(D,N,I);continue}if(d.push(D,N,I),O<.125)continue;const F=n&&O<.36&&Math.min(r.getY(D),r.getY(N),r.getY(I))<.34;F&&r.getX(D)>0||(f.push(A(D),A(N),A(I)),F&&f.push(A(D,!0),A(I,!0),A(N,!0)))}if(!f.length||!h.length)throw Error("Empty leg or upper body");s.setIndex(h.concat(d));const R=new $t().setIndex(f);R.setAttribute("position",new at(g,3)),R.setAttribute("normal",new at(v,3)),R.setAttribute("uv",new at(m,2)),R.setAttribute("skinIndex",new Ts(p,4)),R.setAttribute("skinWeight",new at(M,4));const S=new xi({name:e,color:3747901,roughness:.8}),b=new ns(R,S);return b.name=e,b.bind(i.skeleton,i.bindMatrix),b.bindMode=i.bindMode,i.parent.add(b),{mesh:b,material:S,useOriginal(T){s.setDrawRange(0,T?u.count:h.length)}}}function Pl(i){if(/^dyn_cloak_/.test(i))return"cape";if(/^dyn_skirt(front|back|side|_[a-z]_)/.test(i))return"skirt";if(/^dyn_pigtail_/.test(i))return"pigtail";if(/^dyn_hair\w*?_\d/.test(i)||/^dyn_(longhair[0-9]*|hair[1-6]|wavyhair\d*)_/.test(i))return"hair";if(/^dyn_((foot)?belt|ribbon|bow)_/.test(i))return"ribbon"}class cM{constructor(e,t,n,s=!1){this.train=s,this.candidates=t.filter(o=>n.includes(o)||!Array.isArray(o.material)&&(/Body01_B01|AlfDefault_C_(Body01_A|Hat01_A)$/.test(o.material.name)||s&&/RosyDefault_C_Body01_/.test(o.material.name))),this.blockers=t.filter(o=>!this.candidates.includes(o)&&!Array.isArray(o.material)&&!/Body01_B02/.test(o.material.name));for(const[o,a,l]of[["neck_01","head",.105],["pelvis","spine_03",.153],["thigh_l","calf_l",.092],["thigh_r","calf_r",.092],["calf_l","foot_l",.06],["calf_r","foot_r",.06]]){const c=e.get(o)?.[0],u=e.get(a)?.[0];c&&u&&this.guards.push({start:c,end:u,line:new t0,radius:l})}const r=new Map;for(const[o,a]of e){const l=Pl(o),c=a[0],u=c.children.find(f=>f instanceof xh&&Pl(f.name)===l);if(!l||!u||o.endsWith("_end"))continue;const h=o.replace(/_\d\d(_[lrm])?\d*$/,"$1");r.has(h)||r.set(h,r.size*1.74);let d=1;for(let f=c.parent;f&&Pl(f.name)===l;f=f.parent)d++;this.nodes.set(o,{kind:l,bone:c,copies:a,tip:u,depth:d,phase:r.get(h),restTip:new P,offset:new P,speed:new P,target:new P})}}train;nodes=new Map;active;breeze=0;time=0;maxAngle=0;angles={};moving=!1;guards=[];candidates;blockers;dispose(){this.reset(),this.nodes.clear(),this.guards.length=this.candidates.length=this.blockers.length=0}get needsUpdate(){return!!(this.breeze||this.maxAngle||this.moving||this.active)}getState(){let e=0;for(const t of this.nodes.values())t.pin&&e++;return{breeze:this.breeze,pinnedCount:e,activeChain:this.active?.bone.name??null,maxAngle:this.maxAngle,angles:{...this.angles}}}setBreeze(e){this.breeze=Te.clamp(e,0,1)}pick(e){const t=e.intersectObjects(this.candidates,!1)[0];if(!t?.face)return;const n=t.object,{skinIndex:s,skinWeight:r}=n.geometry.attributes;let o,a=1/0;for(const c of[t.face.a,t.face.b,t.face.c])for(let u=0;u<4;u++){const h=r.getComponent(c,u);if(h<.035)continue;const d=n.skeleton.bones[s.getComponent(c,u)],f=this.nodes.get(d.name)??this.nodes.get(d.parent.name);if(!f)continue;const g=new P().setFromMatrixPosition(f.bone.matrixWorld).distanceTo(t.point)-.06*h;g<a&&(a=g,o=f)}if(!o)return;const l=e.intersectObjects(this.blockers.filter(c=>c.visible),!1)[0];if(!l||l.distance>=t.distance-.001)return{node:o,point:t.point}}*samples(e){const t=[...this.nodes.values()].filter(n=>n.kind===e).sort((n,s)=>s.depth-n.depth);for(const n of t)yield new P().setFromMatrixPosition(n.bone.matrixWorld).lerp(new P().setFromMatrixPosition(n.tip.matrixWorld),.45)}start(e){this.active=e,e.target.copy(e.offset),e.pin=void 0,this.moving=!0}drag(e){const t=this.active;t&&t.target.copy(e).clampLength(0,t.kind==="cape"?.145:t.kind==="skirt"?.085:.09)}pin(){return!this.active||this.getState().pinnedCount>=4?!1:(this.active.pin=this.active.target.clone(),this.release(),!0)}release(){this.active&&!this.active.pin&&this.active.target.setScalar(0),this.active=void 0}unpinAll(){for(const e of this.nodes.values())e.pin&&(e.pin=void 0,e.target.setScalar(0))}reset(){this.release(),this.unpinAll(),this.breeze=this.maxAngle=this.time=0,this.moving=!1,this.angles={};for(const e of this.nodes.values())e.offset.setScalar(0),e.speed.setScalar(0)}apply(e){if(!this.needsUpdate)return;this.time+=e,this.maxAngle=0,this.moving=!1,this.angles={};const t=new Map;for(const h of this.nodes.values()){if(!h.target.lengthSq()&&!h.offset.lengthSq()&&!h.speed.lengthSq())continue;const d=Math.max(1,Math.ceil(e*120)),f=e/d,g=this.active===h||h.pin,v=this.train&&h.kind==="skirt",m=g?650:v?190:235,p=Math.exp(-(g?37:v?27:13)*f);for(let _=0;_<d;_++)h.speed.addScaledVector(h.target,m*f).addScaledVector(h.offset,-m*f).multiplyScalar(p),h.offset.addScaledVector(h.speed,f);if(!g&&h.offset.lengthSq()<1e-9&&h.speed.lengthSq()<1e-7){h.offset.setScalar(0),h.speed.setScalar(0);continue}this.moving=!0;let M=h;for(let _=0;_<3&&M;_++){const y=t.get(M)??new P;t.set(M,y.addScaledVector(h.offset,_===0?1:_===1?.78:.36)),M=this.nodes.get(M.bone.parent.name)}}for(const h of this.guards)h.start.getWorldPosition(h.line.start),h.end.getWorldPosition(h.line.end);for(const h of this.nodes.values())h.tip.getWorldPosition(h.restTip);const n=new P,s=new P,r=new Rt,o=new P,a=new P,l=new P,c=new P,u=new P;for(const h of this.nodes.values()){const d=t.get(h);if(!d&&!this.breeze)continue;const f=this.time,g=h.phase-.37*h.depth,v=Math.sin(1.85*f+g)+.42*Math.sin(3.17*f+.7*g),m=h.kind==="cape"||h.bone.name.startsWith("dyn_longhair"),p=h.kind==="skirt",M=p?this.train?.007:.03:h.kind==="ribbon"?.086:m?.038:.046;s.set(v,.1*Math.cos(2*f+g),m?-.48-.24*Math.sin(2*f+g):.16*v).multiplyScalar(this.breeze*M*Math.min(1,h.depth/3)),d&&(s.addScaledVector(d,p?1.8:h.kind==="cape"?2.35:4.6),m&&(s.z=Math.min(s.z,.028)));const _=h.bone;_.getWorldPosition(o),_.getWorldQuaternion(r),u.copy(h.tip.position).normalize();const y=h.tip.position.length();a.copy(u).applyQuaternion(r).add(s).setLength(y).add(o);for(const{line:x,radius:A}of this.guards){if(x.closestPointToPoint(a,!0,l),c.subVectors(a,l),c.lengthSq()>=A*A)continue;const R=Math.min(A,x.closestPointToPoint(h.restTip,!0,n).distanceTo(h.restTip));c.lengthSq()<R*R&&a.copy(l).add(c.setLength(R))}n.subVectors(a,o).normalize().applyQuaternion(r.invert()),r.setFromUnitVectors(u,n);const w=Math.min(2*Math.acos(Math.min(1,r.w)),p?this.train?.1:.14:.34);if(!(w<1e-8)){this.maxAngle=Math.max(this.maxAngle,w),this.angles[h.kind]=Math.max(this.angles[h.kind]??0,w),r.setFromAxisAngle(n.set(r.x,r.y,r.z).normalize(),w);for(const x of h.copies)x.quaternion.multiply(r)}}}}function _d(i,e){if(e===cm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Fc||e===Ef){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Fc)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class za extends vr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new xM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new gM(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new SM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new RM(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Br.extractUrlBase(e);o=Br.resolveURL(c,this.path)}else o=Br.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Vf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Zf){try{o[ot.KHR_BINARY_GLTF]=new CM(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new VM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ot.KHR_MATERIALS_UNLIT:o[h]=new dM;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[h]=new PM(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[h]=new DM;break;case ot.KHR_MESH_QUANTIZATION:o[h]=new LM;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function hM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class uM{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Le(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],_n);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new sa(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bg(u),c.distance=h;break;case"spot":c=new Ug(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class dM{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return ai}extendParams(e,t,n){const s=[];e.color=new Le(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],_n),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}}class fM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class pM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(a,a)}return Promise.all(r)}}class mM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class gM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class vM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],_n)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,kt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class yM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class _M{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(a[0],a[1],a[2],_n),Promise.all(r)}}class xM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class MM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(a[0],a[1],a[2],_n),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,kt)),Promise.all(r)}}class SM{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class bM{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class wM{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class TM{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class EM{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class AM{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}}class RM{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Gn.TRIANGLES&&c.mode!==Gn.TRIANGLE_STRIP&&c.mode!==Gn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const g of h){const v=new Fe,m=new P,p=new Rt,M=new P(1,1,1),_=new ug(g.geometry,g.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&M.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,v.compose(m,p,M));for(const y in l)if(y==="_COLOR_0"){const w=l[y];_.instanceColor=new Oc(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Lt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const Zf="glTF",Cr=12,xd={JSON:1313821514,BIN:5130562};class CM{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Cr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Cr,r=new DataView(e,Cr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===xd.JSON){const c=new Uint8Array(e,Cr+o,a);this.content=n.decode(c)}else if(l===xd.BIN){const c=Cr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class PM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const h=Wc[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=Wc[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[e.attributes[u]],f=Ks[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(const g in f.attributes){const v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}h(f)},a,c,_n,d)})})}}class DM{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class LM{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}}class Jf extends oo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,v=g-c,m=-2*f+3*d,p=f-d,M=1-m,_=p-d+h;for(let y=0;y!==a;y++){const w=o[v+y+a],x=o[v+y+l]*u,A=o[g+y+a],R=o[g+y]*u;r[y]=M*w+_*x+m*A+p*R}return r}}const IM=new Rt;class NM extends Jf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return IM.fromArray(r).normalize().toArray(r),r}}const Gn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ks={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Md={9728:jt,9729:rn,9984:yf,9985:Qo,9986:Nr,9987:oi},Sd={33071:Un,33648:_a,10497:Mi},Dl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},kM={CUBICSPLINE:void 0,LINEAR:Yr,STEP:qr},Ll={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function FM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new xi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),i.DefaultMaterial}function fs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function UM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function OM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function BM(i){let e;const t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Il(t.attributes):e=i.indices+":"+Il(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Il(i.targets[n]);return e}function Il(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function HM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const zM=new Fe;class VM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Gf(this.options.manager):this.textureLoader=new zg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return fs(r,a,s),mi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Br.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Dl[s.type],a=Ks[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Tt(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Dl[s.type],c=Ks[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,m;if(f&&f!==h){const p=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let _=t.cache.get(M);_||(v=new c(a,p*f,s.count*f/u),_=new ag(v,f/u),t.cache.add(M,_)),m=new _h(_,l,d%f/u,g)}else a===null?v=new c(s.count*l):v=new c(a,d,s.count*l),m=new Tt(v,l,g);if(s.sparse!==void 0){const p=Dl.SCALAR,M=Ks[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new M(o[1],_,s.sparse.count*p),x=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,R=w.length;A<R;A++){const S=w[A];if(m.setX(S,x[A*l]),l>=2&&m.setY(S,x[A*l+1]),l>=3&&m.setZ(S,x[A*l+2]),l>=4&&m.setW(S,x[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Md[d.magFilter]||rn,u.minFilter=Md[d.minFilter]||oi,u.wrapS=Sd[d.wrapS]||Mi,u.wrapT=Sd[d.wrapT]||Mi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==rn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=s.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;const d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){const m=new Gt(v);m.needsUpdate=!0,d(m)}),t.load(Br.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),mi(h,o),h.userData.mimeType=o.mimeType||HM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Uf,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ff,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return xi}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){const h=s[ot.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Le(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],_n),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,kt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=In);const u=r.alphaMode||Ll.OPAQUE;if(u===Ll.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ll.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ai&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new fe(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==ai&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ai){const h=r.emissiveFactor;a.emissive=new Le().setRGB(h[0],h[1],h[2],_n)}return r.emissiveTexture!==void 0&&o!==ai&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){const h=new o(a);return r.name&&(h.name=r.name),mi(h,r),t.associations.set(h,{materials:e}),r.extensions&&fs(s,h,r),h})}createUniqueName(e){const t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return bd(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],u=BM(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=bd(new $t,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?FM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const v=u[f],m=o[f];let p;const M=c[f];if(m.mode===Gn.TRIANGLES||m.mode===Gn.TRIANGLE_STRIP||m.mode===Gn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ns(v,M):new Ht(v,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Gn.TRIANGLE_STRIP?p.geometry=_d(p.geometry,Ef):m.mode===Gn.TRIANGLE_FAN&&(p.geometry=_d(p.geometry,Fc));else if(m.mode===Gn.LINES)p=new mg(v,M);else if(m.mode===Gn.LINE_STRIP)p=new bh(v,M);else if(m.mode===Gn.LINE_LOOP)p=new gg(v,M);else if(m.mode===Gn.POINTS)p=new vg(v,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&OM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),mi(p,r),m.extensions&&fs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&fs(s,h[0],r),h[0];const d=new _i;r.extensions&&fs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pn(Te.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ao(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const h=o[c];if(h){a.push(h);const d=new Fe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Mh(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const f=s.channels[h],g=s.samplers[f.sampler],v=f.target,m=v.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let _=0,y=d.length;_<y;_++){const w=d[_],x=f[_],A=g[_],R=v[_],S=m[_];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const b=n._createAnimationTracks(w,x,A,R,S);if(b)for(let T=0;T<b.length;T++)p.push(b[T])}const M=new Rg(r,void 0,p);return mi(M,s),M})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,zM)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new xh:c.length>1?u=new _i:c.length===1?u=c[0]:u=new Lt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),mi(u,r),r.extensions&&fs(n,u,r),r.matrix!==void 0){const h=new Fe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new _i;n.name&&(r.name=s.createUniqueName(n.name)),mi(r,n),n.extensions&&fs(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);const c=u=>{const h=new Map;for(const[d,f]of s.associations)(d instanceof jn||d instanceof Gt)&&h.set(d,f);return u.traverse(d=>{const f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,l=[];ji[r.path]===ji.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ji[r.path]){case ji.weights:c=sr;break;case ji.rotation:c=rr;break;case ji.translation:case ji.scale:c=or;break;default:n.itemSize===1?c=sr:c=or;break}const u=s.interpolation!==void 0?kM[s.interpolation]:Yr,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+ji[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Xc(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof rr?NM:Jf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function GM(i,e,t){const n=e.attributes,s=new hn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){const u=Xc(Ks[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new P,l=new P;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const v=Xc(Ks[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new di;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function bd(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=Wc[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ht.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),mi(i,e),GM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?UM(i,e.targets,t):i})}const Nl=(()=>{const i=new Uint8Array([255,255,255,255]),e=new ss(i,1,1,on);return e.needsUpdate=!0,e})(),De={keyDirView:{value:new P(.42,.55,.72).normalize()},keyDirWorld:{value:new P(.42,.55,.72).normalize()},headForward:{value:new P(0,0,1)},headRight:{value:new P(-1,0,0)},headUp:{value:new P(0,1,0)},headOrigin:{value:new P(0,1.51,0)},camDist:{value:2.6},softLight:{value:.72},backFill:{value:0},dummy:{value:Nl},hairShadowMap:{value:Nl},hairShadowMatrix:{value:new Fe},hasHairShadow:{value:0},hairShadowStrength:{value:.22},hatShadowMap:{value:Nl},hasHatShadow:{value:0},hatShadowStrength:{value:.16},keyLightColor:{value:new Le(16774374).multiplyScalar(.58)}},zo=64;function Qn(i){const e=new Uint8Array(zo);for(let n=0;n<zo;n++){const s=(n+.5)/zo;e[n]=Math.round(Te.clamp(i(s),0,1)*255)}const t=new ss(e,zo,1,Ua);return t.minFilter=rn,t.magFilter=rn,t.wrapS=Un,t.wrapT=Un,t.generateMipmaps=!1,t.needsUpdate=!0,t}const bn=(i,e,t)=>{const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},WM={cloth:Qn(i=>.46+.24*bn(.4,.5,i)+.22*bn(.52,.62,i)+.08*bn(.68,.8,i)),stockings:Qn(i=>.52+.28*bn(.32,.54,i)+.2*bn(.56,.78,i)),face:Qn(i=>.94+.06*bn(.25,.65,i)),skin:Qn(i=>.8+.2*bn(.34,.62,i)),hair:Qn(i=>.16+.36*bn(.28,.56,i)+.48*bn(.52,.92,i)),metal:Qn(i=>.4+.3*bn(.38,.5,i)+.3*bn(.52,.65,i)),eye:Qn(i=>.95+.05*bn(.2,.6,i)),irisRing:Qn(i=>.95+.05*bn(.2,.6,i)),cornea:Qn(()=>1),lashShadow:Qn(()=>1),glass:Qn(i=>.72+.28*bn(.35,.65,i))};function Qf(i){return WM[i]}const XM={cloth:{rim:.22,rimPower:3.4,spec:.1,specColor:16773860,shininess:28},stockings:{rim:.14,rimPower:3,spec:.18,specColor:16771296,shininess:36},face:{rim:.018,rimPower:3.8,spec:0,specColor:16773864,shininess:20},skin:{rim:.025,rimPower:3.5,spec:.05,specColor:16773864,shininess:22},hair:{rim:.043,rimPower:3.2,spec:0,specColor:15591679,shininess:36},metal:{rim:.28,rimPower:2.6,spec:.78,specColor:16773332,shininess:56},eye:{rim:0,rimPower:4,spec:0,specColor:16777215,shininess:64},irisRing:{rim:0,rimPower:4,spec:0,specColor:16777215,shininess:64},cornea:{rim:0,rimPower:4,spec:0,specColor:16777215,shininess:90},lashShadow:{rim:0,rimPower:4,spec:0,specColor:16777215,shininess:16},glass:{rim:.24,rimPower:2.8,spec:.4,specColor:16777215,shininess:48}},jM=`
varying vec2 vGameUv;
varying vec2 vFaceSdfUv;
varying vec3 vGameTangent;
varying vec3 vWorldPos;
`,qM=`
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
`,YM=`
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
`,KM=`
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
`,$M=`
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
`;function ep(i,e,t){const n=XM[e],s=e==="hair"&&i.name.startsWith("MI_AlfDefault_"),r=t?.params?.scalars??{},o=t?.params?.colors??{},a=(h,d)=>typeof r[h]=="number"?r[h]:d,l=(h,d)=>{const f=o[h];return f?new Le().setRGB(f[0],f[1],f[2]):new Le().setRGB(d[0],d[1],d[2])},c=t?.textures??{},u={uKeyDirView:De.keyDirView,uKeyDirWorld:De.keyDirWorld,uHeadForward:De.headForward,uHeadRight:De.headRight,uHeadUp:De.headUp,uHeadOrigin:De.headOrigin,uNoseV:{value:/AlfDefault/.test(i.name)?.595:/AshleyDefault/.test(i.name)?.613:/FaessyDefault/.test(i.name)?.563:/RosyDefault/.test(i.name)?.573:.584},uWideBrim:{value:Number(/MuninDefault/.test(i.name))},uKeyLightColor:De.keyLightColor,uStudioFill:De.softLight,uBackFill:De.backFill,uRimLit:{value:new Le().setRGB(1,.96,.92)},uRimShadow:{value:new Le().setRGB(.76,.74,.88)},uRimStrength:{value:n.rim},uRimPower:{value:n.rimPower},uSpecColor:{value:new Le(n.specColor)},uSpecStrength:{value:n.spec},uShininess:{value:n.shininess},uSat:{value:e==="eye"?.94:e==="face"?.91:a("Saturation",1.04)},uBright:{value:e==="face"?1:e==="skin"?.93:a("Brightness",1)},uKindHair:{value:e==="hair"?1:0},uKindFace:{value:e==="face"?1:0},uKindEye:{value:e==="eye"?1:0},uKindCornea:{value:e==="cornea"?1:0},uAnisoMap:{value:c.aniso??De.dummy.value},uHasAniso:{value:c.aniso?1:0},uKajiya1Inner:{value:l("Kajiya1_Inner Color",[.95,.9,.96])},uKajiya1Edge:{value:l("Kajiya1_Edge Color",[.58,.5,.66])},uKajiya2:{value:l("Kajiya2_Color",[.52,.6,.78])},uKajiya1Strength:{value:a("Kajiya1_Strength",a("Kajiya1 Strength",.28))},uKajiya2Strength:{value:a("Kajiya2_Strength",a("Kajiya2 Strength",.12))},uKajiya1Shift:{value:a("Kajiya1_Specular Shift",-.14)},uKajiya2Shift:{value:a("Kajiya2_Specular Shift",-.34)},uSdfMap:{value:c.sdf??De.dummy.value},uHasSdf:{value:c.sdf?1:0},uSdfSmooth:{value:a("SDF Shadow Smooth Hard",.09)},uSdfDivLineColor:{value:l("SDF DividingLine Color",[1,.56722,.44792])},uLipPivotV:{value:a("LipSpecularPivotV",.673)},uLipSpecStrength:{value:a("Lip Specular Light Strength",.4)},uDynAoMap:{value:c.dynAO??De.dummy.value},uHasDynAo:{value:c.dynAO?1:0},uDynAoStrength:{value:a("DynAO Strength",.22)},uSdfSpecMap:{value:c.sdfSpec??De.dummy.value},uHasSdfSpec:{value:c.sdfSpec?1:0},uMatcapMap:{value:c.matcap??De.dummy.value},uHasMatcap:{value:c.matcap?1:0},uMatcapColor:{value:l("Matcap Color",[1,1,1])},uMatcapStrength:{value:Math.min(1.6,a("Matcap Intensity Light",1.1)*.5)},uEmissiveMap:{value:c.emissive??De.dummy.value},uHasEmissive:{value:c.emissive?1:0},uEmissiveColor:{value:l("Emissive Color",[1,1,1])},uEmissiveScale:{value:e==="metal"?.55:.35},uHairShadowMap:De.hairShadowMap,uHairShadowMatrix:De.hairShadowMatrix,uHasHairShadow:De.hasHairShadow,uHairShadowStrength:De.hairShadowStrength,uHatShadowMap:De.hatShadowMap,uHasHatShadow:De.hasHatShadow,uHatShadowStrength:De.hatShadowStrength,uJitter1Map:{value:c.jitter1??De.dummy.value},uJitter2Map:{value:c.jitter2??De.dummy.value},uHairLineMap:{value:c.hairLine??De.dummy.value},uHasJitter1:{value:c.jitter1?1:0},uHasJitter2:{value:c.jitter2?1:0},uHasHairLine:{value:c.hairLine?1:0},uLinesColor:{value:l("Lines_Color",[.2762,.28718,.38542])},uScatterColor:{value:l("Scatter Color",[.67954,.34786,.26545])},uHasScatter:{value:o["Scatter Color"]?1:0},uScatterStrength:{value:a("Scatter Strength",.5)},uCausticStrength:{value:Te.clamp(a("Caustic Light Strength",2)*.5,0,1)},uEyeParallaxStrength:{value:.024}};s&&(u.uRimShadow.value.setRGB(.94,.52,.48),u.uKajiya2.value=l("BaseKajiya_Color",[.59,.48,.48])),is(i,`toon-v5-${e}${s?"-peach":""}`,h=>{Object.assign(h.uniforms,u);const d=e==="face";h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${d?`#ifndef USE_UV1
attribute vec2 uv1;
#endif
`:""}${jM}`).replace("#include <begin_vertex>",`#include <begin_vertex>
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
${qM}
vec3 gFaceDirectRgb;
vec3 gFaceIndirectRgb;
${YM}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${$M}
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
        `),e==="eye"&&(h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",KM))})}function ZM(i,e){if(e&&i===e)return"stockings";const t=i.toLowerCase();return/cornea/.test(t)?"cornea":/lashshadow/.test(t)?"lashShadow":/irisring/.test(t)?"irisRing":/pupil|iris|lash/.test(t)?"eye":t.includes("face")||t.endsWith("_special01_a")?"face":t.includes("skin")?"skin":t.includes("ashleydefault_c_hair01_b")?"glass":t.includes("hair")?"hair":/equip|sword|revolver|rifle|suitcase|chain|metal|belt|buckle/.test(t)?"metal":/glass|duct|mi_(munin|alf)default_c_body01_c|rosydefault_c_body01_d/.test(t)?"glass":"cloth"}function JM(i){const e=new ai({name:i.name,color:i.color.clone(),map:i.map??null,transparent:!0,opacity:.29,depthWrite:!1,depthTest:i.depthTest,side:i.side,blending:ya,premultipliedAlpha:!0,toneMapped:!0,fog:!1});return is(e,"lash-shadow-v1",t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      diffuseColor.rgb = mix(vec3(1.0), diffuseColor.rgb, diffuseColor.a);
      diffuseColor.a = 1.0;
      outgoingLight = diffuseColor.rgb;
      #include <opaque_fragment>
      `)}),e}function Ih(i,e,t){if(e==="lashShadow")return JM(i);const n=e==="cornea",s=e==="irisRing",r=new Bf({name:i.name,color:i.color.clone(),map:n?null:i.map??null,normalMap:i.normalMap??null,normalScale:i.normalScale?i.normalScale.clone():new fe(1,1),emissive:i.emissive?i.emissive.clone():new Le(0),emissiveMap:i.emissiveMap??null,emissiveIntensity:i.emissiveIntensity??1,gradientMap:Qf(e),opacity:n?.55:s?.6:i.opacity,transparent:n||s?!0:i.transparent,alphaTest:n||s?0:i.alphaTest,side:i.side,depthWrite:n||s?!1:i.depthWrite,depthTest:i.depthTest,blending:n?Gr:i.blending,vertexColors:i.vertexColors,fog:!1});return r.toneMapped=!0,ep(r,e,t),r}const QM=`
varying vec2 vGameUv;
varying vec3 vGameTangent;
`,e1=`
vGameUv = uv;
#ifdef USE_TANGENT
  vGameTangent = normalize(transformedTangent);
#else
  vGameTangent = vec3(1.0, 0.0, 0.0);
#endif
`,t1=`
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
`,n1=`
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
`;function wd(i,e,t){const n=i.clone();n.name=i.name,n.aoMap&&(n.aoMap.channel=0,n.aoMapIntensity=.65);const s=e==="metal"?.94:e==="glass"?1.15:e==="stockings"?.12:.52;if(n.envMapIntensity=s,n.map&&(n.map.anisotropy=8),n.toneMapped=!0,e==="glass"&&i.name.startsWith("MI_AshleyDefault_C_Hair01_B"))return n.roughness=.92,n.envMapIntensity=0,n.opacity=.035,n;if(e==="glass"&&i.name.startsWith("MI_AlfDefault_")){const h=i.name.endsWith("Duct01_A");return n.roughness=h?.32:.11,n.metalness=0,n.map=null,is(n,h?"alf-liquid":"alf-glass",d=>{d.uniforms.uTankMatcap={value:t?.textures?.matcap??De.dummy.value},d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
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
          #include <opaque_fragment>`)}),n}e==="glass"&&(n.transparent=!0,n.depthWrite=!1,n.opacity=.16,n.roughness=.12,n.metalness=.15,n.color.setRGB(.88,.86,1));const r=t?.params?.scalars??{},o=t?.params?.colors??{},a=t?.textures??{},l=(h,d)=>typeof r[h]=="number"?r[h]:d,c=(h,d)=>{const f=o[h];return f?new Le().setRGB(f[0],f[1],f[2]):new Le().setRGB(d[0],d[1],d[2])},u={uHyKeyDirView:De.keyDirView,uStudioFill:De.softLight,uBackFill:De.backFill,uHyKindMetal:{value:e==="metal"?1:0},uHyHat:{value:/hat01/i.test(i.name)?1:0},uHyCapeAtlas:{value:i.name==="MI_MuninDefault_C_Body01_B01"?1:0},uHyKindStockings:{value:e==="stockings"?1:0},uHyKindGlass:{value:e==="glass"?1:0},uHyEmissiveMap:{value:a.emissive??De.dummy.value},uHyHasEmissive:{value:a.emissive?1:0},uHyEmissiveColor:{value:c("Emissive Color",[1,1,1])},uHyBaseMap:{value:n.map??De.dummy.value},uHyHasBaseMap:{value:n.map?1:0},uHyGlassCenterTint:{value:c("Center Color Tint",[.37077,.32716,1])},uHyGlassParallax:{value:l("Parallax Strength",-.04)}};return is(n,`hybrid-npr-pbr-v2-${e}`,h=>{Object.assign(h.uniforms,u),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${QM}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${e1}`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
${t1}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${n1}`)}),n.needsUpdate=!0,n}function i1(i,e=2235176,t){const n=t?.map??null,s=new ai({color:n?16777215:t?.color??e,map:n,alphaTest:t?.alphaTest??0,side:cn,fog:!1,toneMapped:!1});return is(s,n?"toon-outline-v3-map":"toon-outline-v3",r=>{r.uniforms.uOutlineWidth={value:i},r.uniforms.uCamDist=De.camDist,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uOutlineWidth;
uniform float uCamDist;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float distScale = clamp(uCamDist * 0.33, 0.40, 1.0);
        transformed += normalize(normal) * (uOutlineWidth * distScale);
        `),n&&(r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_MAP
          diffuseColor.rgb = mix(diffuseColor.rgb * 0.23, vec3(0.026, 0.018, 0.035), 0.34);
        #endif
        `))}),s}function Td(i,e,t){const n=i1(e,void 0,t),s=new ns(i.geometry,n);return s.name=`${i.name||"mesh"}_outline`,s.bind(i.skeleton,i.bindMatrix),s.bindMode=i.bindMode,s.position.copy(i.position),s.quaternion.copy(i.quaternion),s.scale.copy(i.scale),s.frustumCulled=!1,s.castShadow=!1,s.receiveShadow=!1,s.visible=!1,i.parent?.add(s),s}const aa=Math.PI*2,wn=33,kl=.09,Nh=i=>i-Math.round(i),wt=i=>Math.min(1,Math.max(0,i));function pt(i,e,t){const n=wt((t-i)/(e-i));return n*n*(3-2*n)}function lr(i,e,t){return i.copy(e[0]).multiplyScalar(t.x).addScaledVector(e[1],t.y).addScaledVector(e[2],t.z)}class s1{constructor(e,t,n,s=kl,r=1){this.mesh=e,this.bottom=s,this.span=r;const o=S=>Array.from({length:t.length/3},(b,T)=>S?new P().fromArray(S,T*3):new P);this.rest=o(t),this.normals=o(n),this.points=o(),this.directions=o(),this.stamps=new Uint32Array(this.rest.length);const a=e.geometry.index;for(let S=0;S<a.count;S+=3){const b=[a.getX(S),a.getX(S+1),a.getX(S+2)],T=b.map(D=>this.rest[D]);this.triangles.push({id:S/3,ids:b,p:T,bounds:new hn().setFromPoints(T),side:Math.sign(T[0].x)})}for(const S of this.triangles)for(let b=Math.floor(S.bounds.min.y*200);b<=Math.floor(S.bounds.max.y*200);b++){const T=this.bands.get(b)??[];T.push(S),this.bands.set(b,T)}const l=new hn().setFromPoints(this.rest),c=s===kl?.134:l.min.y+.01,u=s===kl?.925:l.max.y-.1;for(const S of[-1,1]){const b=[];for(let T=0;T<wn;T++){const D=Te.clamp(s+r*T/(wn-1),c,u),N=new hn,I=new P;for(const{p:O,bounds:F,side:G}of this.triangles)if(!(G!==S||F.min.y>D||F.max.y<D))for(let U=0;U<3;U++){const z=O[U],B=O[(U+1)%3];z.y>D!=B.y>D&&N.expandByPoint(I.lerpVectors(z,B,(D-z.y)/(B.y-z.y)))}b.push(N.getCenter(I))}for(let T=0;T<wn;T++){const D=b[T].clone().multiplyScalar(.5).addScaledVector(b[Math.max(0,T-1)],.25).addScaledVector(b[Math.min(wn-1,T+1)],.25);this.centers.set([D.x,D.z],2*(T+(S>0?wn:0)))}}const h=this.rest.length,d=new Map,f=new Int32Array(h),g=[];for(let S=0;S<h;S++){const b=this.rest[S],T=`${Math.round(b.x*1e4)},${Math.round(b.y*1e4)},${Math.round(b.z*1e4)}`;let D=d.get(T);D===void 0&&(D=g.length,d.set(T,D),g.push(b)),f[S]=D}const v=g.length,m=new Map,p=Array.from({length:v},()=>[]),M=(S,b)=>{if(S===b)return;const T=S<b?S:b,D=S<b?b:S,N=T*65536+D,I=m.get(N)??0;if(m.set(N,I+1),I===0){const O=g[T].distanceTo(g[D]);p[T].push({to:D,len:O}),p[D].push({to:T,len:O})}};for(const S of this.triangles){const b=f[S.ids[0]],T=f[S.ids[1]],D=f[S.ids[2]];M(b,T),M(T,D),M(D,b)}const _=new Float32Array(v).fill(1/0),y=[],w=S=>{y.push(S);let b=y.length-1;for(;b>0;){const T=b-1>>1;if(_[y[T]]<=_[y[b]])break;const D=y[T];y[T]=y[b],y[b]=D,b=T}},x=()=>{const S=y[0],b=y.pop();if(y.length>0){y[0]=b;let T=0;const D=y.length;for(;;){let N=T;const I=T*2+1,O=I+1;if(I<D&&_[y[I]]<_[y[N]]&&(N=I),O<D&&_[y[O]]<_[y[N]]&&(N=O),N===T)break;const F=y[T];y[T]=y[N],y[N]=F,T=N}}return S};for(const[S,b]of m){if(b!==1)continue;const T=S%65536,D=(S-T)/65536;_[D]!==0&&(_[D]=0,w(D)),_[T]!==0&&(_[T]=0,w(T))}const A=.018;for(;y.length>0;){const S=x(),b=_[S];if(!(b>=A))for(const T of p[S]){const D=b+T.len;D<_[T.to]&&(_[T.to]=D,w(T.to))}}this.boundaryPin=new Float32Array(h);for(let S=0;S<h;S++){const b=_[f[S]];this.boundaryPin[S]=Number.isFinite(b)?pt(0,A,b):1}this.legRadii=new Float32Array(2*this.radRows*this.radCols);const R=new P;for(let S=0;S<2;S++){const b=S===0?-1:1;for(let T=0;T<this.radRows;T++){const D=this.bottom+T/(this.radRows-1)*(this.span*.94);this.center(b,D,R);for(let N=0;N<this.radCols;N++){const I=N/this.radCols,O=this.project(b,I,D),F=O?Math.hypot(O.bind.x-R.x,O.bind.z-R.z):0;this.legRadii[(S*this.radRows+T)*this.radCols+N]=F}}}}mesh;bottom;span;centers=new Float32Array(4*wn);triangles=[];rest;normals;boundaryPin;radCols=48;radRows=64;legRadii;points;directions;stamps;frame=1;bands=new Map;radiusAt(e,t,n){const s=e>0?1:0,r=wt((n-this.bottom)/(this.span*.94))*(this.radRows-1),o=Math.min(this.radRows-2,Math.floor(r)),a=r-o,l=(t-Math.floor(t))*this.radCols,c=Math.floor(l)%this.radCols,u=(c+1)%this.radCols,h=l-Math.floor(l),d=s*this.radRows*this.radCols,f=this.legRadii[d+o*this.radCols+c],g=this.legRadii[d+o*this.radCols+u],v=this.legRadii[d+(o+1)*this.radCols+c],m=this.legRadii[d+(o+1)*this.radCols+u];return(f*(1-h)+g*h)*(1-a)+(v*(1-h)+m*h)*a}center(e,t,n=new P){const s=wt((t-this.bottom)/this.span)*(wn-1),r=Math.min(wn-2,Math.floor(s)),o=s-r,a=2*(r+(e>0?wn:0)),l=this.centers;return n.set(l[a]+(l[a+2]-l[a])*o,t,l[a+1]+(l[a+3]-l[a+1])*o)}axis=new P;u(e){const t=this.center(e.x,e.y,this.axis),n=Math.atan2(e.x-t.x,e.z-t.z)/aa+.5;return n-Math.floor(n)}circumference(e){return aa*Te.clamp(e.distanceTo(this.center(e.x,e.y,this.axis)),.025,.095)}project(e,t,n){const s=(t-.5)*aa,r=new ws(this.center(e,n),new P(Math.sin(s),0,Math.cos(s))),o=new P;for(const a of this.bands.get(Math.floor(n*200))??[]){const{p:l,bounds:c}=a;if(a.side*e<=0||n<c.min.y||n>c.max.y||!r.intersectTriangle(l[0],l[1],l[2],!1,o))continue;const u=En.getBarycoord(o,l[0],l[1],l[2],new P);if(u)return{tri:a,bary:u,bind:o}}return null}beginPose(){this.frame++}vertex(e){if(this.stamps[e]!==this.frame){this.stamps[e]=this.frame;const t=this.mesh.applyBoneTransform(e,this.points[e].copy(this.rest[e]));this.mesh.applyBoneTransform(e,this.directions[e].addVectors(this.rest[e],this.normals[e])).sub(t).normalize()}return this.points[e]}pose(e,t,n){const[s,r,o]=e.tri.ids,a=e.bary;return t.copy(this.vertex(s)).multiplyScalar(a.x).addScaledVector(this.vertex(r),a.y).addScaledVector(this.vertex(o),a.z),n&&n.copy(this.directions[s]).multiplyScalar(a.x).addScaledVector(this.directions[r],a.y).addScaledVector(this.directions[o],a.z).normalize(),t}}const an={original:{label:"原版实机",category:"full",swatch:"#39333d",pattern:0,hemTop:0,defaultGloss:.35,style:[0,1,1,1],sheen:[.72,0,1,0],dye:[1,1,1],trim:[1,1,1],tintMix:0},sheer20:{label:"20D 超薄透肉",category:"full",swatch:"#917973",pattern:0,hemTop:0,defaultGloss:.42,style:[.35,1.14,1.22,.67],sheen:[.48,.026,.68,.005],dye:[.78,.79,.86],trim:[1,1,1],tintMix:0},glossy40:{label:"40D 微闪包芯丝",category:"full",swatch:"linear-gradient(115deg,#211d28,#796f83,#231f2b)",pattern:0,hemTop:0,defaultGloss:.78,style:[0,.39,.86,.95],sheen:[.19,.32,3.6,.036],dye:[.54,.56,.68],trim:[1,1,1],tintMix:0},velvet80:{label:"80D 哑光天鹅绒",category:"full",swatch:"#211e27",pattern:0,hemTop:0,defaultGloss:.12,style:[0,.047,.26,1.4],sheen:[.98,.002,.075,.024],dye:[.66,.69,.78],trim:[1,1,1],tintMix:0},pearlWhite:{label:"珍珠白丝",category:"full",swatch:"#eee9e0",pattern:0,hemTop:0,defaultGloss:.53,style:[.18,.9,.72,.85],sheen:[.39,.105,1.25,.025],dye:[.84,.82,.79],trim:[.9,.96,1],tintMix:1},nudeSilk:{label:"自然肤丝",category:"full",swatch:"#dcb59d",pattern:0,hemTop:0,defaultGloss:.39,style:[.53,1.25,.61,.56],sheen:[.51,.052,.64,.012],dye:[.71,.47,.35],trim:[1,.91,.85],tintMix:1},smokeGrad:{label:"烟灰渐变",category:"full",swatch:"linear-gradient(#918b95,#24212c)",pattern:1,hemTop:0,defaultGloss:.32,style:[.09,.63,.84,1],sheen:[.64,.041,.78,.012],dye:[.014,.013,.02],trim:[.205,.197,.218],tintMix:.94},amethyst:{label:"紫晶丝缎",category:"full",swatch:"linear-gradient(115deg,#30114f,#8756aa,#351358)",pattern:0,hemTop:0,defaultGloss:.74,style:[.015,.32,.8,1],sheen:[.22,.21,2.55,.034],dye:[.116,.026,.237],trim:[.81,.65,1],tintMix:.98},floralLace:{label:"花卉蕾丝",category:"full",swatch:"#482b41",pattern:2,hemTop:0,defaultGloss:.36,style:[.38,1.25,1.16,.87],sheen:[.54,.042,.88,.01],dye:[.028,.012,.026],trim:[.012,.004,.014],tintMix:.91},diamond:{label:"菱格提花",category:"full",swatch:"#514957",pattern:3,hemTop:0,defaultGloss:.41,style:[.22,.98,1,.96],sheen:[.49,.064,1.14,.013],dye:[.039,.033,.046],trim:[.012,.009,.018],tintMix:.9},fishnet:{label:"细网渔网",category:"full",swatch:"#30252d",pattern:4,hemTop:0,defaultGloss:.28,style:[0,.2,.43,1.22],sheen:[.64,.023,.64,.008],dye:[.012,.008,.013],trim:[.027,.021,.032],tintMix:1},thighHighLace:{label:"蕾丝过膝",category:"thighHigh",swatch:"#382837",pattern:5,hemTop:.635,defaultGloss:.37,style:[.24,1.05,1.05,.89],sheen:[.52,.048,1.05,.011],dye:[.019,.014,.021],trim:[.009,.004,.012],tintMix:.83},thighHighStripe:{label:"双线过膝",category:"thighHigh",swatch:"linear-gradient(#282630 15%,#fff4de 15% 23%,#282630 23% 33%,#fff4de 33% 41%,#282630 41%)",pattern:6,hemTop:.635,defaultGloss:.26,style:[.035,.45,.72,1.18],sheen:[.72,.021,.55,.014],dye:[.021,.02,.027],trim:[.87,.81,.69],tintMix:1},thighHighSatin:{label:"曜黑过膝",category:"thighHigh",swatch:"linear-gradient(110deg,#100e17,#524e62,#15121d)",pattern:7,hemTop:.635,defaultGloss:.72,style:[.06,.54,.71,1.03],sheen:[.24,.156,2.05,.029],dye:[.012,.01,.019],trim:[.005,.004,.009],tintMix:.94},cottonAnkle:{label:"奶油棉短袜",category:"ankle",swatch:"repeating-linear-gradient(90deg,#e2d6c2 0 2px,#f5eddf 2px 4px)",pattern:8,hemTop:.29,defaultGloss:.08,style:[0,.018,.2,1.45],sheen:[.9,.009,.065,.032],dye:[.85,.784,.67],trim:[.68,.59,.47],tintMix:1}},tp={plain:0,gradient:1,floral:2,diamond:3,fishnet:4},np={lace:1,stripe:2,satin:3,rib:4},ip={original:an.original,matte:an.velvet80,shimmer:{sheen:[.43,.09,1.65,.018],defaultGloss:.52},silk:an.glossy40,cotton:an.cottonAnkle},Ta={original:["原版","#39333d"],black:["黑色","#17141c"],pearlWhite:["珍珠白","#eee9e0"],nude:["自然肤","#dcb59d"],smoke:["烟灰","#635e69"],burgundy:["酒红","#791d38"],amethyst:["紫晶","#602c86"]},fn={denier:40,colorId:"original",customHex:"#4a1d32",weave:"plain",finish:"original",length:"full",cuff:"lace"},jc={original:fn,sheer20:{...fn,denier:20,colorId:"black"},glossy40:{...fn,colorId:"black",finish:"shimmer"},velvet80:{...fn,denier:80,colorId:"black",finish:"matte"},pearlWhite:{...fn,colorId:"pearlWhite",finish:"shimmer"},nudeSilk:{...fn,denier:10,colorId:"nude"},smokeGrad:{...fn,colorId:"smoke",weave:"gradient"},amethyst:{...fn,colorId:"amethyst",finish:"silk"},floralLace:{...fn,denier:20,colorId:"burgundy",weave:"floral"},diamond:{...fn,colorId:"smoke",weave:"diamond"},fishnet:{...fn,colorId:"black",weave:"fishnet"},cottonAnkle:{...fn,denier:100,colorId:"custom",customHex:"#ede5d6",finish:"cotton",length:"ankle",cuff:"rib"},thighHighLace:{...fn,colorId:"black",length:"thighHigh"},thighHighStripe:{...fn,colorId:"black",length:"thighHigh",cuff:"stripe",finish:"matte"},thighHighSatin:{...fn,colorId:"black",length:"thighHigh",cuff:"satin",finish:"silk"}},qc=["original","cottonAnkle","sheer20","thighHighLace","pearlWhite","fishnet"];function sp(i){const e={...fn,...i};if(!Number.isFinite(e.denier)||!/^#[0-9a-f]{6}$/i.test(e.customHex)||e.colorId!=="custom"&&!Object.hasOwn(Ta,e.colorId)||!Object.hasOwn(tp,e.weave)||!Object.hasOwn(ip,e.finish)||!Object.hasOwn(np,e.cuff)||!["full","thighHigh","ankle"].includes(e.length))throw new RangeError("无效的丝袜配置");return e.denier=Te.clamp(e.denier,10,120),e}function r1(i){const e=sp(i),t=e.length!=="full",n=tp[e.weave],s=!t&&!n&&e.denier===40&&e.colorId==="original"&&e.finish==="original";if(s)return{...an.original,cuff:0,calibrated:s};const r=e.denier/40,o=e.finish==="cotton"?[0,.045/Math.max(.65,r),.2,1.24+r*.08]:[.7*Math.max(0,1-r),Math.exp((1-r)*(r<1?.3:2.9)),Math.pow(1.45,1-r),Math.sqrt(r)],{sheen:a,defaultGloss:l}=ip[e.finish],c=e.colorId==="custom"?e.customHex:Ta[e.colorId][1],u=new Le().setHex(parseInt(c.slice(1),16),kt),h=e.colorId==="original",d=h?[1,1,1]:[u.r,u.g,u.b];e.cuff==="rib"?u.multiplyScalar(.78):u.lerp(new Le(1,.92,.88),.24);const f=[u.r,u.g,u.b];return{calibrated:s,style:o,sheen:a,defaultGloss:l,dye:d,trim:f,tintMix:h?0:1,pattern:n,cuff:t?np[e.cuff]:0,hemTop:e.length==="ankle"?.29:t?.635:0}}const Vt=512,Pr=38,Dr=46,gs=Math.PI*2,Ea=i=>Math.min(1,Math.max(0,i)),Wn=i=>Math.round(255*Ea(i));function Yc(i,e){const t=new ss(i,Vt,Vt,on,Yn);return t.name=e,t.wrapS=t.wrapT=Mi,t.minFilter=oi,t.magFilter=rn,t.generateMipmaps=!0,t.anisotropy=8,t.colorSpace=vi,t.needsUpdate=!0,t}function o1(){const i=Vt*Vt,e=new Uint8Array(4*i),t=new Uint8Array(4*i),n=new Float32Array(i),s=new Float32Array(i).fill(4),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),l=new Float32Array(i);let c=273;const u=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,h=Vt/Pr,d=Vt/Dr;for(let v=0;v<Dr;v++)for(let m=0;m<Pr;m++){const p=gs*u(),M=.134+.008*Math.sin(gs*(m*3/Pr+v/Dr))+.014*(u()-.5),_=.075*(u()-.5),y=.36+.048*(u()-.5),w=.094+.03*(u()-.5);for(const x of[-1,1]){let A=function(b,T,D,N,I,O,F){const G=R,U=S;for(let z=1;z<=8;z++){const B=z/8,q=1-B,oe=G*q**3+3*q*B*(q*(m+x*b+_)+B*(m+x*D+_))+B**3*(m+x*I+_),ae=U*q**3+3*q*B*(q*(v+T)+B*(v+N))+B**3*(v+O),ne=oe-R,J=ae-S,W=1/(ne*ne+J*J),te=Ye=>F===1?1:1-.55*Math.sin((F===0?1-Ye:Ye)*Math.PI/2)**2,re=te(B-.125),me=te(B)-re,pe=Math.floor((Math.min(R,oe)-.33)*h),Oe=(Math.max(R,oe)+.33)*h,We=Math.floor((Math.min(S,ae)-.33)*d),k=(Math.max(S,ae)+.33)*d;for(let Ye=We;Ye<k;Ye++)for(let Ve=pe;Ve<Oe;Ve++){const He=(Ve+.5)/h-R,Ee=(Ye+.5)/d-S,ut=Ea((He*ne+Ee*J)*W),Re=He-ut*ne,$e=Ee-ut*J,ge=(Re*Re+$e*$e)/(M*M),ve=(Ye&Vt-1)*Vt+(Ve&Vt-1);if(s[ve]=Math.min(s[ve],ge),ge>=1)continue;const L=re+ut*me,E=Math.sqrt(1-ge),V=L*E;if(F!==1&&(l[ve]=Math.max(l[ve],(1-L)*V)),V<=n[ve])continue;n[ve]=V;const Q=L*L/(V*M*M),$=ut>0&&ut<1?me*W*E:0;r[ve]=(ne*$-Re*Q)*Pr,o[ve]=(J*$-$e*Q)*Dr;const Y=($e*ne-Re*J)*Math.sqrt(W)/M,xe=F+(z-1+ut)/8;a[ve]=.3*Math.sin(p+3.2*Y+3*xe)+.16*Math.cos(7*Y-5*xe)}R=oe,S=ae}},R=m+x*.5,S=v-.085;A(.29,-.085,w-.035,-.05,w,.12,0),A(w+.045,.34,y,.67,y,.85,1),A(y,1.07,.2,1.155,0,1.155,2)}}const f=new tt(0,0,0,0),g=new tt(0,0,0,0);for(let v=0;v<i;v++){const m=(v%Vt+.5)/Vt,p=(Math.floor(v/Vt)+.5)/Vt,M=u(),_=v*4;e[_]=Wn(n[v]),e[_+1]=Wn(.5+a[v]+.28*(M-.5)),e[_+2]=Wn(.5+.17*Math.sin(gs*(3*m+p))*Math.cos(gs*(m-4*p))+.13*Math.sin(gs*(9*m-7*p))+.09*Math.cos(gs*(17*m+11*p))+.12*(u()-.5)),e[_+3]=Wn(M);const y=-.095*r[v]/Pr,w=-.095*o[v]/Dr,x=.5/Math.hypot(y,w,1);t[_]=Wn(.5+y*x),t[_+1]=Wn(.5+w*x),t[_+2]=Wn(1-.86*l[v]-.16*Math.sin(Math.PI*n[v]));const A=Ea(Math.sqrt(s[v])/1.62);t[_+3]=Wn(A*A*(3-2*A)),f.x+=e[_],f.y+=e[_+1],f.z+=e[_+2],f.w+=e[_+3],g.x+=t[_],g.y+=t[_+1],g.z+=t[_+2],g.w+=t[_+3]}return f.multiplyScalar(1/(255*i)),g.multiplyScalar(1/(255*i)),{fiberTex:Yc(e,"Jersey fiber"),fiberNormalTex:Yc(t,"Jersey relief"),fiberMean:f,normalMean:g}}let a1;function l1(){return a1??=o1()}const Nn=i=>i-Math.round(i);function sn(i,e){const t=Ea((Math.abs(i)-e+.003)/.006);return 1-t*t*(3-2*t)}function Ed(i,e){i=Nn(i),e=Nn(e);const t=Math.sqrt(i*i+e*e);if(t>.27)return 0;const n=Math.atan2(e,i)+.32*t,s=.085+.17*(.5+.5*Math.cos(5*n))**.52,r=.063+.103*(.5+.5*Math.cos(5*n+2.65)),o=t<s?.23+.46*sn(Nn(37*t+1.9*Math.sin(5*n)),.16):0,a=Math.sqrt((t-.043)**2+.001*Math.sin(5*n)**2);return Math.max(sn(t-s,.008),.76*sn(t-.83*s,.004),sn(t-r,.006),o,sn(a,.01),sn(t,.024))}function c1(i,e){const t=Nn(i-.22*Math.sin(e*gs)),n=Nn(2*e-.5),s=Nn(i-.5+.16*n),r=Math.sqrt(s*s+.24*n*n),o=Math.max(sn(Nn((i+e)*16),.095),sn(Nn((i-e)*16),.095));return Math.max(Ed(i,e),Ed(.5-i,e-.5),sn(t,.009),sn(Math.abs(t)-.024,.004),sn(r-.087,.006),sn(r-.062,.004),.19*o)}let Fl;function h1(){if(Fl)return Fl;const i=new Uint8Array(Vt*Vt*4);for(let e=0;e<Vt;e++)for(let t=0;t<Vt;t++){const n=(t+.5)/Vt,s=(e+.5)/Vt,r=4*(e*Vt+t),o=Math.min(Math.abs(Nn(n+s)),Math.abs(Nn(n-s))),a=Math.floor(2*(n+s))+Math.floor(2*(n-s))&1,l=sn(Nn((n+(2*a-1)*s)*38),.22);i[r]=Wn(c1(n,s)),i[r+1]=Wn(Math.max(sn(o,.01),.62*sn(o-.036,.004),a*(.075+.12*l))),i[r+2]=Wn(sn(o,.03));const c=Nn(4*n+.5*(Math.floor(4*s)%2)),u=Nn(4*s-.5);i[r+3]=Wn(sn(Math.sqrt(c*c+u*u),.115))}return Fl=Yc(i,"patternTex")}const Ad=new WeakMap;function is(i,e,t){const n=i.onBeforeCompile,s=Ad.get(i)??[];s.push(e),Ad.set(i,s),i.onBeforeCompile=((r,o)=>{n&&n.call(i,r,o),t(r,o)}),i.customProgramCacheKey=()=>s.join("|")}const u1=(()=>{const i=new Uint8Array([128,128,255,255]),e=new ss(i,1,1,on);return e.needsUpdate=!0,e})();function d1(i,{kneeY:e,ankleY:t,originalLight:n},s){const r=l1(),o=an.original;return{uFiberTex:{value:r.fiberTex},uFiberNormalTex:{value:r.fiberNormalTex},uFiberMean:{value:r.fiberMean},uNormalMean:{value:r.normalMean},uCotton:{value:0},uHosieryStyle:{value:new tt(...o.style)},uHosierySheen:{value:new tt(...o.sheen)},uHosieryDye:{value:new P(...o.dye)},uPatternTex:{value:h1()},uHosieryPattern:{value:new P(o.pattern,.045,0)},uHosieryColor:{value:new tt(...o.dye,o.tintMix)},uHosieryTrim:{value:new P(...o.trim)},uGlossScale:{value:1},uHemTop:{value:Number(o.hemTop)},uHemOffset:{value:new fe},uHemGrip:{value:new tt},uRainEnabled:{value:0},uRainTime:{value:0},uRainDrops:{value:new tt(0,1,1,0)},uRainSurface:{value:new tt(1,1,1,0)},uLegCenter:{value:i.surface.centers},uChartBounds:{value:new tt(i.surface.bottom,i.surface.span,e,t)},uLightBase:{value:n},uOriginalLight:{value:Number(n)},uSkinBase:{value:new Le(s)},damageTex:{value:i.damageTex},previousDamageTex:{value:i.previousDamageTex},uKnitBreak:{value:new P(1,1,0)},uBreakAnchor:{value:new P},uDamage:{value:0},uGrip:{value:new tt},uTravel:{value:new P},uSheer:{value:new fe(.76,.97)},uDetailNormal:{value:u1},uHasDetailNormal:{value:0},uDetailTile:{value:new fe(42,52)},uSilkKeyDirView:De.keyDirView,uYarnBounce:De.backFill}}class f1{count={value:0};data={value:this.allocate(8)};allocate(e){const t=new ss(new Float32Array(e*8),2,e,on,Xn);return t.needsUpdate=!0,t}sync(e){e.length>this.data.value.image.height&&(this.data.value.dispose(),this.data.value=this.allocate(e.length*2));const t=this.data.value.image.data;e.forEach((n,s)=>t.set([...n.anchor.bind.toArray(),n.radius,...n.normal.toArray(),n.seed],s*8)),this.count.value=e.length,this.data.value.needsUpdate=!0}apply(e){e.uniforms.previousDamageTex=this.data,e.uniforms.uFootHoles=this.count,e.fragmentShader=`uniform int uFootHoles;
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
          edge+=smoothstep(uFootCut-.012,uFootCut-.002,vRestPos.y);
          float dist=edge-sqrt(uDamage);
          float rim=1.-smoothstep(.01,.16,abs(dist));
          if(dist<-.035) discard;
          outgoingLight=mix(outgoingLight,outgoingLight*.54+.04*weaveSheen,rim);
          diffuseColor.a=mix(diffuseColor.a,.99,rim)*smoothstep(-.035,.022,dist);
        }
        #include <opaque_fragment>`)}dispose(){this.data.value.dispose()}}function Kc(i){return i.uRainEnabled.value>.5?"rain":i.uCotton.value||i.uHosieryPattern.value.x||i.uHosieryColor.value.w||i.uHemTop.value>0||i.uGlossScale.value!==1?"wardrobe":!1}const rp=`
uniform vec4 uChartBounds; // bind-space bottom, span, knee and ankle (metres)
vec2 HoseChart(vec3 p) {
  float f=clamp((p.y-uChartBounds.x)/uChartBounds.y,0.,1.)*${wn-1}.;
  int j=min(int(f),${wn-2});
  int k=j+(p.x>0.?${wn}:0);
  vec2 r=p.xz-mix(uLegCenter[k],uLegCenter[k+1],f-float(j));
  return vec2(fract(atan(r.x,r.y)*.159154943091895+.5),p.y);
}`,op=`
varying vec3 vRestPos;
uniform vec2 uLegCenter[${2*wn}];
uniform sampler2D uFiberTex;
uniform vec4 uFiberMean;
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

${rp}
vec2 periodic(vec2 d) { return vec2(d.x-round(d.x),d.y); }
float skinPores(vec2 skinChart,vec2 dx,vec2 dy,float detail) {
  if(detail<=0.) return 0.;
  const vec2 fine=vec2(8.,20.), coarse=vec2(2.,5.);
  float a=textureGrad(uFiberTex,skinChart*fine,dx*fine,dy*fine).a;
  float b=textureGrad(uFiberTex,skinChart*coarse,dx*coarse,dy*coarse).a;
  return detail*(.62*a+.38*b-uFiberMean.a);
}
float skinDetail(vec3 px,vec3 py) {
  return 1.-smoothstep(.00018,.00052,max(length(px),length(py)));
}
`,ap=`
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
`,lp=`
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
`,p1=`
${op}
uniform sampler2D damageTex,previousDamageTex,uDetailNormal,uFiberNormalTex;
uniform vec4 uHosieryStyle,uHosierySheen,uNormalMean;
uniform float uCotton,uYarnBounce;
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
`,m1=`
${ap}
uniform sampler2D uPatternTex;
uniform vec3 uHosieryPattern; // weave, material cuff width, cuff style
uniform vec4 uHosieryColor;   // linear albedo and replacement weight
uniform vec3 uHosieryTrim;
uniform float uGlossScale;

// Cuff masks in material space. Return trim coverage, elastic density and
// relief separately so an ivory stripe can stay as opaque as the black welt.
vec3 cuffMasks(vec2 c,vec2 dx,vec2 dy) {
  float d=uHemTop-c.y, aa=max(.00035,abs(dx.y)+abs(dy.y));
  float band=1.-smoothstep(uHosieryPattern.y-aa,uHosieryPattern.y+aa,d);
  if(uHosieryPattern.z==4.) {
    // Two-ply ribs in cylindrical coordinates. Remove stripe contrast past
    // the sampling limit instead of aliasing with the high-frequency yarn.
    float detail=1.-smoothstep(.19,.46,max(abs(dx.x),abs(dy.x))*52.);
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
`,g1=`
  if(uHemTop>0. && aBoundaryPin>0.) {
    float offset=aRestPos.x<0.?uHemOffset.x:uHemOffset.y;
    float sector=HoseHemArc(HoseChart(aRestPos).x,aRestPos.x);
    float top=uHemTop+offset+sector*uHemGrip.z;
    float depth=top-aRestPos.y;
    float relief=HoseHemRelief(depth,aRestPos.y,smoothstep(0.,.24,-offset),sector)
      +HoseRollRelief(aRestPos.y,uHemTop,top);
    transformed+=aRestNormal*(aBoundaryPin*relief);
  }
`,v1=`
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
  }`,y1=`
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
  }`,_1=`
  float design=uHosieryPattern.x,trimMask=0.,embroidery=0.,welt=0.;
  if(design==1.) {
    trimMask=smoothstep(.16,.73,chart.y);
    baseAlpha*=1.-.26*trimMask;
  } else if(design>=2. && design<=4.) {
    vec2 scale=design==4.?vec2(22.,58.):vec2(6.,14.);
    vec3 tile=textureGrad(uPatternTex,chart*scale,dx*scale,dy*scale).rgb;
    if(design==4.) {
      // Preserve the calibrated net at radius 1.22 while varying strand coverage.
      baseAlpha=.96*tile.b*clamp(uHosieryStyle.w/1.22,.45,1.04);
      embroidery=tile.b;
      trimMask=.45*tile.b;
    } else {
      embroidery=design==2.?tile.r:tile.g;
      trimMask=embroidery;
      baseAlpha=mix(baseAlpha,.988,embroidery);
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
    // Soft raised loops, following the same material coordinates on foot and leg.
    float freq=68.;
    float lod=1.-smoothstep(.17,.47,max(abs(dx.x),abs(dy.x))*freq);
    float loop=cos(6.2831853*freq*chart.x+.28*sin(1230.*chart.y));
    fleck+=.21*lod*loop+.30*macroDetail*mass;
  }
  vec3 yarnDye=mix(uHosieryColor.rgb,uHosieryTrim,trimMask);
  if(design>=2. || uHemTop>0.) {
    vec3 U=cross(py,silkN),W=cross(silkN,px);
    float det=dot(px,U);
    vec3 relief=(U*dFdx(embroidery)+W*dFdy(embroidery))*(.00032*sign(det)/max(1e-12,abs(det)));
    // The cuff's pattern can continue above the hem in texture space.
    // Apply its perturbed normal only where the stocking actually covers skin.
    silkN=normalize(silkN-covered*relief*inversesqrt(1.+4.*dot(relief,relief)));
    sunlight=smoothstep(-.30,.74,dot(silkN,sun));
  }`,x1=`
  float tintMix=uHosieryColor.w;
  if(tintMix==0. && (design>0. || uHemTop>0.)) {
    tintMix=trimMask;
    yarnDye=uHosieryTrim;
  }
  float occlusion=1.-inner*(.10+.23*thigh);
  vec3 yarnIrradiance=mix(vec3(.48,.43,.51),vec3(.97,.94,.91),sunlight)
    +vec3(.15,.17,.21)*skylight*(1.-.60*sunlight)
    +vec3(.11,.085,.065)*(1.-smoothstep(-.85,.15,silkN.y));
  #ifdef LIGHT_STOCKING_BASE
    if (uOriginalLight > .5) {
      // Cool pearl fibre over the warm underlay, retaining the B02 knee gradient.
      yarnDye = diffuseColor.rgb * vec3(.99,1.12,1.16) + vec3(.025,.068,.105);
      if(trimMask>0.) yarnDye=mix(yarnDye,uHosieryTrim,trimMask);
      yarnIrradiance = mix(yarnIrradiance,vec3(1.,.99,1.02),.22);
    }
  #endif
  vec3 dyedThread=yarnDye*yarnIrradiance*occlusion*(.77+.23*silkNdv)
    *(1.+.17*weaveSheen-.14*stretchCrease+.08*embroidery);
  thread=mix(thread,dyedThread,tintMix);`,M1=`
  // B02 is nearly black. Reconstruct the lit albedo before adding the
  // filament highlights, without multiplying the authored dye twice.
  outgoingLight=mix(outgoingLight*uHosieryDye,dyedThread,tintMix)
    *(1.+.12*fleck-.12*gathered*shape);
  if(tintMix>0. && design==0. && uHemTop==0.) pearl*=uHosieryTrim;
  float satin=uHosieryPattern.z==3.?welt:0.;
  reflected+=nap*(.024*embroidery+.15*satin)*(.24+.76*sunlight);
  reflected*=uGlossScale;
  if(uCotton>.5) {
    outgoingLight*=1.+.26*fleck+.06*embroidery;
    reflected=reflected*.22+.012*pow(1.-silkNdv,2.)*(.5+.5*skylight);
  }
  vec3 dryDiffuse=outgoingLight;`,S1=`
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
  }`,cp=i=>`      float key=smoothstep(-.45,1.0,dot(N,sun));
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
      float nh=max(dot(N,silkH),0.);
      flesh+=vec3(.055,.040,.030)*pow(nh,12.)*key;
`,b1=`
  if(design==4. || (uHemTop>0. && covered<1.)) {
      vec3 N=silkN;
      float skinGrain=silkNoise(vRestPos.xy*180.+vRestPos.z*90.);
${cp(!0)}
      flesh*=1.-skinContact;
      float cloth=design==4.?diffuseColor.a*covered:covered;
      float layer=design==4.?cloth:cloth*diffuseColor.a;
      float skin=(1.-cloth)*(1.-smoothstep(.0015,.009,vLift));
      diffuseColor.a=layer+skin;
      if(diffuseColor.a<.005) discard;
      outgoingLight=(layer*outgoingLight+skin*flesh)/diffuseColor.a;
  }`,w1=i=>`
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
${cp(i)}      vec2 uv=atlasUV(chart);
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
`,T1=i=>`
  vec2 chart=HoseChart(vRestPos);${i?v1:""}
  vec2 dx=periodic(dFdx(chart)), dy=periodic(dFdy(chart));${i?y1:""}
  vec3 px=-dFdx(vViewPosition), py=-dFdy(vViewPosition);
  vec2 repeat=mix(vec2(6.,15.),vec2(3.,8.),uCotton);
  vec2 fineScale=mix(vec2(12.,27.),vec2(5.,12.),uCotton);
  vec2 loops=max(abs(dx),abs(dy))*vec2(38.,46.);
  vec2 footprint=loops*repeat, fineFootprint=loops*fineScale;
  float midPx=max(footprint.x,footprint.y);
  float midDetail=(1.-smoothstep(.36,.66,midPx))*
    (1.-smoothstep(.00072,.00091,min(length(px),length(py))));
  float macroDetail=1.-smoothstep(.19,.415,max(fineFootprint.x,fineFootprint.y));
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
  float fleck=midDetail*(mid.b-uFiberMean.b)+.28*midStitch*(mid.r-uFiberMean.r);
  float mass=fine.r-uFiberMean.r;
  float pore=fiberNormal.a-uNormalMean.a;
  float knee=1.-smoothstep(0.,.084,abs(${i?"skinChart":"chart"}.y-uChartBounds.z+.009*inner));
  float ankle=1.-smoothstep(.018,.085,abs(${i?"skinChart":"chart"}.y-uChartBounds.w));
  float front=smoothstep(.04,.90,vRestNormal.z), back=smoothstep(.04,.88,-vRestNormal.z);
  float gathered=.19*knee*back+.14*ankle+.12*inner*thigh;
  float shape=max(midDetail,clamp(abs(1.-uHosieryStyle.y)*4.,0.,1.));
  float passLight=1.-baseAlpha;
  passLight=passLight*uHosieryStyle.y+uHosieryStyle.x*pow(silkNdv,1.65)*(.78+.22*sunlight);
  passLight*=1.+shape*(.13*knee*front-gathered);
  passLight+=shape*.009*knee*front*silkNdv;
  passLight*=1.-.12*fleck+macroDetail*uHosieryStyle.z*(.32*pore-.63*mass-.09*(fine.b-uFiberMean.b));
  baseAlpha=1.-passLight;

  // The deformed chart already elongates along the pull. Grow apertures from
  // their centres towards the shoulders while preserving dark strand cores.
  float stretchExt=clamp(vStrain.x,0.,1.);
  float stretchCrease=clamp(vStrain.y,-.5,.5);
  float aperture=smoothstep(.48-.41*stretchExt,.94-.31*stretchExt,fiberNormal.a);
  float opening=stretchExt*macroDetail*aperture*(1.-.76*fine.r);
  float thin=stretchExt*(.34+.12*stretchExt)*(1.-macroDetail*.76*fine.r)+.57*opening;
  thin*=min(1.,.44+.78*uHosieryStyle.z);
  baseAlpha=clamp(baseAlpha*(1.-thin)*(1.+.20*stretchCrease*smoothstep(0.,.08,stretchExt)),.08,uSheer.y);${i?_1:""}
`,E1=i=>`
  float nap=knitNap(silkN,silkLegT,silkH,uHosierySheen.x);
  float grazing=pow(1.-silkNdv,2.2)*smoothstep(.0,.29,silkNdv);
  float reflected=uHosierySheen.y*nap*(.24+.76*sunlight)+uHosierySheen.w*grazing;
  vec3 pearl=vec3(.98,.93,1.04)*(1.-.43*inner*thigh);
  ${i?M1:"outgoingLight*=uHosieryDye*(1.+.12*fleck-.12*gathered*shape);"}
  outgoingLight+=pearl*reflected;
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
    outgoingLight*=1.+macroDetail*(.48*wrapLight+.53*cavity+.24*mass+.16*filament);
    vec3 glint=pearl*(.103*macroDetail*uHosierySheen.z*sunlight*silkNdv*sparkle)${i?"*uGlossScale":""};
    outgoingLight+=max(-.65*outgoingLight,glint);
  }
`;function A1(i,e){const t=e.uLightBase.value;is(i,t?"silk-chart-light":"silk-chart-v3",s=>{const r=Kc(e),o=r!==!1,a=r==="rain";Object.assign(s.uniforms,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vSilkUv,vStrain;
varying vec3 vRestPos,vRestNormal;
varying float vLift;
attribute vec3 aRestPos,aRestNormal;
attribute vec2 aStrain;
attribute float aLift;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vSilkUv=uv; vRestPos=aRestPos; vRestNormal=aRestNormal; vStrain=aStrain; vLift=aLift;`),o&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
          attribute float aBoundaryPin;
          uniform vec2 uLegCenter[${2*wn}];
          ${rp}
          ${ap}`).replace("#include <begin_vertex>",`#include <begin_vertex>${g1}`)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${t?`#define LIGHT_STOCKING_BASE
uniform float uOriginalLight;
uniform vec3 uSkinBase;
`:""}${p1}${o?m1:""}${a?lp:""}
varying vec2 vSilkUv,vStrain; varying vec3 vRestNormal; varying float vLift;`).replace("#include <map_fragment>",`#include <map_fragment>
        vec3 silkN = normalize(vNormal);
        vec3 silkV = normalize(vViewPosition);
        if (!gl_FrontFacing) silkN = -silkN;
        float silkNdv = clamp(dot(silkN, silkV), 0.0, 1.0);

        // 接入原游戏丝袜针织细节法线（按屏幕微分自动抗摩尔纹，近看细腻经纬纹）
        float weaveSheen = 0.0;
        if (uHasDetailNormal > 0.5) {
          vec2 dUv = vSilkUv * uDetailTile;
          dUv.y += dUv.x * .095;
          // Stocks04_N 每张约 20 列、66 行，按每像素覆盖的线圈数衰减。
          vec2 footprint = fwidth(dUv) * vec2(20.,66.);
          float detailFade = 1. - smoothstep(.35,.73,max(footprint.x,footprint.y));
          vec3 dn = texture2D(uDetailNormal, dUv).xyz * 2. - 1.;
          // Hand off the authored weave to the resolved yarns at macro distance.
          weaveSheen = dot(dn.xy,vec2(.73,.48)) * detailFade *
            (1.-.82*skinDetail(dFdx(vViewPosition),dFdy(vViewPosition)));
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
        float thigh = smoothstep(.44,.78,vRestPos.y);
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
        through *= 1. + .16*weaveSheen;
        float baseAlpha = mix(uSheer.y, uSheer.x, clamp(through,0.,1.));

        #ifdef LIGHT_STOCKING_BASE
          if (uOriginalLight > .5)
            baseAlpha = mix(uSheer.y,uSheer.x,pow(silkNdv,1.65)*(.82+.18*sunlight));
          else
            baseAlpha = mix(.992,uSheer.x,clamp(through,0.,1.));
        #endif
        ${T1(o)}

        diffuseColor.a = baseAlpha;
        // 纤维自身的反射和透过来的底层肤色分开计算。
        vec3 thread = vec3(.0032,.0028,.0040) + diffuseColor.rgb * (.16 + .31*silkNdv);
        thread *= (1. + .22*weaveSheen) * mix(vec3(1.22,.86,.67),vec3(1.,1.03,1.02),thigh);
        thread *= 1. - (.18 + .27*thigh)*inner;
        thread *= 1.0 - 0.14 * stretchCrease;
        thread += vec3(.018,.014,.013) * stretchExt * (.35 + .65*silkNdv) * (.65 + .35*sunlight);${o?x1:""}
        diffuseColor.rgb = thread;

        // —— 双层各向异性丝绸光泽（主层暖褐柔光 + 副层暗酒红紫窄丝光，克制聚焦于迎光弧面）——
        vec3 silkH = normalize(uSilkKeyDirView + silkV);
        vec3 up = viewMatrix[1].xyz;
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
        float silkEdgeKeep = min(1.,uHosierySheen.z)${o?"*uGlossScale":""};
        float silkWeaveMod = 1.0 + clamp(weaveSheen, -1.0, 1.0) * 0.25;
        vec3 silkMainSheen = vec3(0.35, 0.30, 0.28) * silkSheen1 * 0.095;
        vec3 silkSubSheen = vec3(0.40, 0.17, 0.18) * silkSheen2 * 0.085;
        diffuseColor.rgb += (silkMainSheen + silkSubSheen) * silkEdgeKeep * silkWeaveMod * density * .38;
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        if(uHosieryStyle.y!=1.) roughnessFactor=uHosierySheen.x;`).replace("#include <opaque_fragment>",`
        float arc = smoothstep(.15, .91, silkNdv);
        vec3 fiber = mix(vec3(.0034,.0030,.0043), diffuseColor.rgb, arc);
        outgoingLight = fiber * (.72 + .28*sunlight) + outgoingLight * arc * .20 * silkEdgeKeep;

        ${E1(o)}${o?`
        float clothAlpha=baseAlpha*covered;
        outgoingLight*=1.+foldLight;
        vec3 drySpec=max(vec3(0.),outgoingLight-dryDiffuse*(1.+foldLight));`:""}
        ${w1(o)}${o?b1:""}${a?S1:""}
        // Keep the far side of dark knit readable against a backlit stage.
        // In open weaves the stationary skin is still the principal receiver.
        float darkFiber=1.-smoothstep(.018,.14,dot(outgoingLight,vec3(.2126,.7152,.0722)));
        float yarnCard=smoothstep(-.62,.88,dot(silkN,normalize(vec3(-.78,.26,.61))));
        outgoingLight+=uYarnBounce * vec3(.037,.032,.044) * darkFiber *
          (.43+.57*yarnCard)*(.48+.52*(1.-sunlight))*baseAlpha;
        #include <opaque_fragment>`)});const n=i.customProgramCacheKey;i.customProgramCacheKey=()=>n()+"|"+(Kc(e)||"calibrated")}const R1=`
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
  }`;function $c(i,e){is(i,e.uLightBase.value?"skin-backing-light":"skin-backing-v4",n=>{const s=e.uRainEnabled.value>.5,{uGrip:r,uTravel:o,uLegCenter:a,uChartBounds:l,uFiberTex:c,uFiberMean:u}=e,{uRainEnabled:h,uRainTime:d,uRainDrops:f,uRainSurface:g,uSilkKeyDirView:v}=e;Object.assign(n.uniforms,{uGrip:r,uTravel:o,uLegCenter:a,uChartBounds:l,uFiberTex:c,uFiberMean:u,uRainEnabled:h,uRainTime:d,uRainDrops:f,uRainSurface:g,uSilkKeyDirView:v}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRestPos; attribute vec3 aRestPos;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vRestPos=aRestPos;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${op}${s?lp+`uniform vec3 uSilkKeyDirView;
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
`),s&&(n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`${R1}
#include <opaque_fragment>`))});const t=i.customProgramCacheKey;i.customProgramCacheKey=()=>t()+(e.uRainEnabled.value>.5?"|rain":"")}const Tn=P,la=Fe,zn=Te.smoothstep,Ul={munin:{yaw:.63,pitch:-.16,roll:.06,height:-.006,along:-.091,thumb:-.39},alf:{yaw:.63,pitch:-.16,roll:.06,height:-.006,along:-.091,thumb:-.435},faessy:{yaw:.465,pitch:-.213,roll:.066,height:-.0068,along:-.088,thumb:-.425},ashley:{yaw:.674,pitch:.023,roll:-.129,height:-.0058,along:-.092,thumb:-.4},rosy:{yaw:.705,pitch:0,roll:.066,height:-.0145,along:-.096,thumb:-.6}};async function C1(){const{scene:i}=await so(new za,"./props/viewer-hand-bare.glb"),e=i.children.find(r=>r instanceof ns);if(!e||e.skeleton.bones.length!==16)throw Error("手模骨骼不完整");const t=e.material,n=Ih(t,"skin");for(const r of[t,n])r.transparent=!0,r.depthWrite=!0,r.side=qn,is(r,"viewer-wrist-bare",o=>{const a=`varying float wristFade, handZ;
`;o.vertexShader=a+o.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
handZ=position.z; wristFade=smoothstep(-.117,-.018,handZ);`),o.fragmentShader=a+o.fragmentShader.replace("#include <alphatest_fragment>","diffuseColor.a*=wristFade; if(diffuseColor.a<.003) discard;"),o.vertexShader=`attribute vec2 _palm; varying float palmBlend;
`+o.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
palmBlend=_palm.x;`),o.fragmentShader=`varying float palmBlend;
`+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.672,.445,.376),palmBlend);`).replace("#include <normal_fragment_maps>",`vec3 skinNormal=normal;
          #include <normal_fragment_maps>
          normal=normalize(mix(normal,skinNormal,palmBlend));`),r===n&&(o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
          float key=dot(normal,normalize(uKeyDirView));
          outgoingLight*=mix(vec3(.68,.57,.56),vec3(.99,.96,.93),smoothstep(-.56,.8,key));
          #include <opaque_fragment>`))});e.frustumCulled=!1,e.renderOrder=9,i.matrixAutoUpdate=!1,i.visible=!1,i.updateMatrixWorld(!0);const s=e.skeleton.bones.slice(1).map(r=>{const o=r.getWorldQuaternion(new Rt).invert(),a=r.name.startsWith("thumb"),l=new Tn(0,1,0).applyQuaternion(o),c=new Tn(1,0,0).applyQuaternion(o),u=Number(r.name.split("_")[1])-1;return{bone:r,axis:l,close:c,thumb:a,level:u,rest:r.quaternion.clone()}});return{scene:i,mesh:e,pbr:t,toon:n,joints:s}}class P1{constructor(e,t,n){this.shells=e,this.sign=t;for(const s of e){const r=s.geometry.attributes.position;for(const o of s.geometry.index.array)r.getY(o)>n.y*.54&&r.getY(o)<n.y*1.2&&(this.rear=Math.min(this.rear,r.getZ(o)))}if(!Number.isFinite(this.rear))throw Error("未找到鞋后帮");this.toShoe.makeRotationY(.78).setPosition(t*n.x,0,this.rear+.31*n.y),this.toShoe.premultiply(new la().makeScale(t,1,1)),this.toGrip.copy(this.toShoe).invert(),this.refresh()}shells;sign;grid=new Float32Array(320*320).fill(-1/0);toShoe=new la;rear=1/0;u(e){return(e+.145)*1e3}v(e){return(e+.03)*1e3}tri=[new Tn,new Tn,new Tn];toGrip=new la;version=-1;refresh(){let e=0;for(const s of this.shells){const r=s.geometry.attributes.position;r instanceof Tt&&(e+=r.version)}if(e===this.version)return;this.version=e,this.grid.fill(-1/0);const{tri:t,toGrip:n}=this;for(const s of this.shells){const{index:r,attributes:{position:o}}=s.geometry;for(let a=0;a<r.count;a+=3){for(let g=0;g<3;g++){const v=t[g].fromBufferAttribute(o,r.getX(a+g)).applyMatrix4(n);v.set(v.x,this.v(v.y),this.u(v.z))}const[l,c,u]=t,h=(c.z-l.z)*(u.y-l.y)-(c.y-l.y)*(u.z-l.z);if(Math.abs(h)<1e-7)continue;const d=Math.min(319,Math.max(l.y,c.y,u.y)),f=Math.min(319,Math.max(l.z,c.z,u.z));for(let g=Math.max(0,Math.ceil(Math.min(l.y,c.y,u.y)));g<=d;g++)for(let v=Math.max(0,Math.ceil(Math.min(l.z,c.z,u.z)));v<=f;v++){const m=((v-l.z)*(u.y-l.y)-(g-l.y)*(u.z-l.z))/h,p=((g-l.y)*(c.z-l.z)-(v-l.z)*(c.y-l.y))/h;if(m<0||p<0||m+p>1)continue;const M=g*320+v;this.grid[M]=Math.max(this.grid[M],l.x+m*(c.x-l.x)+p*(u.x-l.x))}}}}outer(e,t){const n=Math.round(this.v(e)),s=Math.round(this.u(t));if(n<1||n>=319||s<1||s>=319)return-1/0;const r=n*320+s,o=this.grid;return Math.max(o[r],o[r-1],o[r+1],o[r-320],o[r+320])}}class kh{constructor(e){this.model=e}model;heels=[];alpha=0;heel;scale=1;approach=Ul.munin;ankle=new Tn;active;support=new Tn;palm=new Tn;gripVertex=0;contacts=new Int32Array(5);gap=0;static async load(){return new kh(await C1())}prepare(e,t,n){this.heels[e]=new P1(t,e?-1:1,n)}begin(e,t,n,s,r){this.ankle.copy(n),this.approach=Ul[r],this.scale=Te.clamp(s/.214,.7,1.05),this.heel=this.heels[t],e.add(this.model.scene)}pose(e,t,n,s,r){if(!this.heel)return;this.heel.refresh();const{toShoe:o}=this.heel,a=this.model,{scene:l,mesh:c,joints:u}=a;this.active=a,this.alpha=s,l.visible=this.alpha>0,c.material=a[t],a[t].opacity=this.alpha;const h=.63+.23*zn(n,0,.26)+.036*zn(n,.26,.48)-.041*zn(n,.58,1),d=1-zn(this.ankle.y,.075,.11),f=this.approach,g=f===Ul.munin,v=g?(.271+.15*zn(n,.039,.106)-.086*zn(n,.107,.169)+.062*zn(n,.169,.2)-.137*zn(n,.206,.242))*(1-zn(n,.258,.304)):0,m=g?zn(n,.17,.2)*(1-zn(n,.207,.245)):0,p=new Rt;for(const{bone:I,axis:O,close:F,thumb:G,level:U,rest:z}of u){const B=I.name.startsWith("pinky"),q=I.name.startsWith("ring"),oe=I.name.startsWith("index"),ae=B?1.105+.14*d:q?1.165+.07*d:oe?1.06:1.145,J=h*(.18+.82*zn(r,(G?.32:oe?.09:B?.28:q?.21:.14)+U*.035,1)),W=G?[f.thumb-v-.85*(.89-h),-.13,-.14][U]:[.42,.88,.46][U]*ae;I.quaternion.copy(z).multiply(p.setFromAxisAngle(O,W*J));const te=G?[.03,.04,.02][U]:U?0:B?-.34:q?-.225:oe?.107:-.105;I.quaternion.multiply(p.setFromAxisAngle(F,te*J))}l.matrix.identity(),l.updateMatrixWorld(!0);const M=this.scale,_=Math.sin(Math.PI*r),y=new la().makeRotationFromEuler(new Kn(f.pitch-.13*(1-r)+.041*m,f.yaw+.16*(1-r),f.roll-.105*_-.027*m,"YXZ")).scale(new Tn(-M,M,M)),w=this.ankle.y*.79+f.height*M,x=f.along*M,A=new Tn,R=new Tn,S=new Float64Array(5).fill(-1/0);this.contacts.fill(-1);const{position:b,skinIndex:T}=c.geometry.attributes;let D=-1/0;for(let I=0;I<b.count;I++){c.getVertexPosition(I,A).applyMatrix4(y),A.y+=w,A.z+=x;const O=this.heel.outer(A.y,A.z)-A.x,F=Math.floor((T.getX(I)-1)/3);F>=0&&O>S[F]&&(S[F]=O,this.contacts[F]=I),O>D&&(D=O,R.copy(A),this.gripVertex=I)}if(!Number.isFinite(D))throw Error("手模未接触鞋壳");const N=55e-5+.078*M*(1-r)**1.32;this.gap=N*1e3,this.support.copy(R),this.support.x+=D,this.support.applyMatrix4(o).applyMatrix4(e),y.setPosition(D+N,w-M*(.036*(1-r)+.009*_),x-.058*M*(1-r)),y.premultiply(o).premultiply(e),this.palm.set(0,0,.07).applyMatrix4(y),l.matrix.copy(l.parent.matrixWorld).invert().multiply(y),l.updateMatrixWorld(!0)}measureContact(e){if(!this.active?.scene.visible)return null;const{mesh:t}=this.active,n=[this.gripVertex,...this.contacts].map(c=>c<0?null:t.getVertexPosition(c,new Tn).applyMatrix4(t.matrixWorld)),s=new En,r=new Tn,o=n.map(()=>1/0);for(const c of e){const u=c.geometry.index,h=new Map,d=f=>{const g=u.getX(f);return h.has(g)||h.set(g,c.getVertexPosition(g,new Tn).applyMatrix4(c.matrixWorld)),h.get(g)};for(let f=0;f<u.count;f+=3)s.set(d(f),d(f+1),d(f+2)),n.forEach((g,v)=>{g&&(s.closestPointToPoint(g,r),o[v]=Math.min(o[v],r.distanceToSquared(g)))})}const[a,...l]=o.map(c=>Math.sqrt(c)*1e3);return{contactMm:a,fingerMm:l}}state(){const e=this.active?.joints.find(t=>t.bone.name==="middle_02_r");return{handVisible:!!this.active?.scene.visible,handAlpha:this.alpha,fingerBend:e?.bone.quaternion.angleTo(e.rest)??0,handContact:this.active?this.support.toArray():null,handPalm:this.active?this.palm.toArray():null,handScale:this.scale,handGapMm:this.active?this.gap:null}}hide(){this.alpha=0,this.active=void 0,this.model.scene.visible=!1,this.model.scene.removeFromParent()}dispose(){this.hide(),this.heels.length=0;const{mesh:e,pbr:t,toon:n}=this.model;e.skeleton.dispose(),e.geometry.dispose(),t.map?.dispose(),t.normalMap?.dispose(),t.dispose(),n.dispose()}}class D1{dirs=Array.from({length:32},(e,t)=>{const n=t*Math.PI/16;return[Math.cos(n),Math.sin(n)]});rows=Array.from({length:20},()=>new Float32Array(32));v=new P;local=new Fe;sign;constructor(e){this.sign=e?-1:1}sample(e,t,n){const{v:s,dirs:r,rows:o,sign:a}=this;this.local.multiplyMatrices(t,e.matrixWorld);const l=e.geometry.attributes.aRestPos??e.geometry.attributes.position;for(let c=0;c<l.count;c+=n?1:3){if(l.getX(c)*a<=0||n&&(l.getY(c)<.177||l.getY(c)>.255))continue;e.getVertexPosition(c,s).applyMatrix4(this.local);const u=o[Math.round(s.y*100)-6];if(!u)continue;const h=s.x*a-.081,d=s.z+.015;for(let f=0;f<r.length;f++){const g=r[f];u[f]=Math.max(u[f],g[0]*h+g[1]*d)}}}update(e,t,n){for(const s of this.rows)s.fill(0);this.sample(t,e,!1),this.sample(n,e,!0)}fit(e,t,n,s){const{rows:r,sign:o}=this,a=Te.smoothstep,l=(.48+.52*a(s,0,.048))*(1-a(s,.25,.303)),c=(u,h)=>Math.max(r[u][h],r[u-1][h],r[u+1][h]);for(const u of n){const h=e.getX(u)*o,d=e.getY(u),f=e.getZ(u),g=h-.081,v=f+.015,m=Math.atan2(v*.76,g),p=Math.round(m*16/Math.PI+32)%32,[M,_]=this.dirs[p],y=M*g+_*v,w=Te.lerp(y,Math.min(y,.029+.007*_*_),a(d,.125,.167)),x=Te.clamp(d*100-6,1,r.length-3),A=Math.floor(x),R=Te.lerp(c(A,p),c(A+1,p),x-A),S=.003*a(f,-.033,.003)*(1-a(d,.115,.155)),b=l*a(d,.075,.106)*Te.clamp(R+.004+S-w,0,.043);t.setXYZ(u,(h+b*M)*o,d,f+b*_)}}}function L1(i,e,t){const n=i.geometry,s=n.attributes.position,r=n.index,o=Array.from({length:32},(M,_)=>[Math.cos(_*Math.PI/16),Math.sin(_*Math.PI/16)]),a=52,l=168,c=i.side?-1:1,u=Array.from({length:l-a+1},()=>new Float32Array(o.length).fill(-1/0)),h=new Set;for(let M=0;M<r.count;M++){let _=r.getX(M),y=r.getX(M%3===2?M-2:M+1);s.getY(_)>s.getY(y)&&([_,y]=[y,_]);const w=_*s.count+y;if(h.has(w))continue;h.add(w);const x=1e3*s.getY(_),A=1e3*s.getY(y);if(!(x===A||x>l||A<a))for(let R=Math.max(a,Math.ceil(x));R<=Math.min(A,l);R++){const S=(R-x)/(A-x),b=Te.lerp(s.getX(_),s.getX(y),S)*c,T=Te.lerp(s.getZ(_),s.getZ(y),S),D=u[R-a];for(let N=0;N<o.length;N++){const[I,O]=o[N];D[N]=Math.max(D[N],I*b+O*T)}}}const d=new P,f=t.clone().multiply(e.matrixWorld),g=e.geometry.attributes.aRestPos;let v=0,m=-1/0,p=[];for(let M=0;M<g.count;M++){if(g.getX(M)*c<0)continue;e.getVertexPosition(M,d).applyMatrix4(f);const _=u[Math.round(d.y*1e3)-a];if(_){v++;for(let y=0;y<o.length;y++){const[w,x]=o[y],A=1e3*(w*c*d.x+x*d.z-_[y]);A>m&&(m=A,p=[...d.toArray().map(R=>Math.round(R*1e3)),y])}}}return{n:v,excessMm:v?m:null,peak:p}}const st=P,je=Te.smoothstep,Rd={munin:{tip:.123,heel:.74,end:.93,rear:.045,opening:.009,height:.203,lift:.082,rise:.093},alf:{tip:.095,heel:.51,end:.68,rear:.05,opening:.014,height:.119,lift:.052,rise:.065},faessy:{tip:.123,heel:.51,end:.68,rear:.066,opening:.018,height:.147,lift:.067,rise:.078},ashley:{tip:.127,heel:.6,end:.79,rear:.062,opening:.014,height:.19,lift:.089,rise:.102},rosy:{tip:.127,heel:.74,end:.94,rear:.049,opening:.011,height:.224,lift:.093,rise:.118}};async function I1(){const[i,e]=await Promise.all([so(new za,"./props/barefoot-base.glb"),pr("./props/barefoot-meta.json").then(s=>{if(!s.ok)throw Error("脚模参数加载失败");return s.json()})]),t=i.scene.getObjectByName("BareSkin"),n=i.scene.getObjectByName("KnitShell");if(!t||!n)throw Error("脚模缺少皮肤或连趾外壳");return{mesh:t,sock:n,meta:e}}let Zc;function N1(i,e,t){const n=i.geometry,s=n.index,{position:r,skinIndex:o,skinWeight:a}=n.attributes,l=e.foot.shellTop,c=e.foot.trimSlot&&i.material.name.endsWith("_"+e.foot.trimSlot),u=Int32Array.from({length:r.count},(y,w)=>w);function h(y){for(;u[y]!==y;)u[y]=u[u[y]],y=u[y];return y}for(let y=0;y<s.count;y+=3){const w=h(s.getX(y));u[h(s.getX(y+1))]=w,u[h(s.getX(y+2))]=w}const d=new Map,f=i.skeleton.bones.map(y=>y.name);for(let y=0;y<r.count;y++){const w=h(y);let x=d.get(w);if(x||(x={foot:0,cuff:0,count:0,top:-1/0,side:Math.sign(r.getX(y))},d.set(w,x)),x.count++,x.top=Math.max(x.top,r.getY(y)),!(x.top>l))for(let A=0;A<4;A++){const R=f[o.getComponent(y,A)],S=a.getComponent(y,A);/^((foot|ball)_[lr]|toe_[lr]_end|dyn_.*foot.*)$/.test(R)?x.foot+=S:/^calf_twist_01_[lr]$/.test(R)&&(x.cuff+=S)}}for(const y of d.values())y.top<=l&&y.foot>y.count*.5&&t.add(y.side);const g=new Set;for(const[y,w]of d)w.top<=l&&(t.has(w.side)&&w.foot+w.cuff>w.count*.5||!c&&(e.foot.strategy==="open"||e.foot.includeCalfTrim))&&g.add(y);const v=new Int8Array(s.count/3).fill(-1),m=[[],[]],p=[[],[]],M=[];for(let y=0;y<s.count;y+=3){const w=h(s.getX(y));if(!g.has(w))continue;if(e.id==="rosy"&&[0,1,2].every(A=>{const R=s.getX(y+A),S=n.attributes.uv.getX(R),b=n.attributes.uv.getY(R);return r.getZ(R)>.08&&r.getY(R)<.05&&(S>=.732&&S<=.764&&b>=.965&&b<=.996||S>=.769&&S<=.801&&b>=.772&&b<=.804)})){M.push(y/3);continue}const x=d.get(w).side>0?0:1;if(e.id==="faessy"&&d.get(w).top>.14||c&&d.get(w).top>.18){p[x].push(y/3),v[y/3]=x;continue}v[y/3]=x,m[x].push(s.getX(y),s.getX(y+1),s.getX(y+2))}if(!g.size)return;if(M.length&&M.length!==276)throw Error("Rosy nail topology mismatch");const _=ca(n,v);return{mesh:i,triangles:m,trim:c,hide(y,w=!1,x=-1){for(const A of M)v[A]=w?2:-1;p.forEach((A,R)=>{for(const S of A)v[S]=R===x?-1:R}),_([...y,!0])}}}function ca(i,e){const t=i.index,n=t.array.slice(),s=i.attributes.position;return r=>{let o=0;for(let a=0;a<n.length;a+=3){const l=e?e[a/3]:s.getX(n[a])>0?0:1;r[l]||(t.array[o]=n[a],t.array[o+1]=n[a+1],t.array[o+2]=n[a+2],o+=3)}t.needsUpdate=!0,i.setDrawRange(0,o)}}class k1 extends ns{constructor(e,t,n){const s=new $t;for(const[r,o]of Object.entries(e.geometry.attributes))s.setAttribute(r,o);s.setIndex(t),super(s,e.material),this.original=e,this.side=n,this.bind(e.skeleton,e.bindMatrix),this.frustumCulled=!1,this.castShadow=e.castShadow,this.matrixAutoUpdate=!1,this.boundingSphere=new di}original;side;motion=new Fe;rigid;hold(e){if(!e&&!this.rigid)return;const t=this.original.geometry.attributes;if(e&&!this.rigid){const n=this.skeleton.bones.findIndex(o=>o.name===(this.side?"foot_r":"foot_l")),s=new Ts(t.position.count*4,4),r=new at(t.position.count*4,4);for(const o of this.geometry.index.array)s.setX(o,n),r.setX(o,1);this.rigid={index:s,weight:r}}this.geometry.setAttribute("skinIndex",e?this.rigid.index:t.skinIndex),this.geometry.setAttribute("skinWeight",e?this.rigid.weight:t.skinWeight)}collar;wrap;prepareCollar(e){if(this.collar)return;const t=this.original.geometry.attributes.position,n=Array.from(new Set(this.geometry.index.array)).filter(r=>t.getY(r)>(e?.08:.036));if(e&&(this.wrap=new D1(this.side)),!n.length)return;const s=new at(t.count*3,3).setUsage(tr);for(const r of this.geometry.index.array)s.setXYZ(r,t.getX(r),t.getY(r),t.getZ(r));this.collar={position:s,edge:n,progress:1},this.geometry.setAttribute("position",s)}openCollar(e,t,n,s){const r=this.collar;if(!r||(e>=.305&&(e=1),e===r.progress&&(!this.wrap||e===1)))return;r.progress=e;const o=this.original.geometry.attributes.position,a=r.position;if(this.wrap){e<1&&t&&n&&s&&this.wrap.update(t,n,s),this.wrap.fit(o,a,r.edge,e),a.needsUpdate=!0;return}const l=je(e,.039,.123)*(1-je(e,.186,.239)),c=je(e,.168,.219)*(1-je(e,.255,.305)),u=je(e,.048,.12)*(1-je(e,.206,.256)),h=1-je(e,.065,.121),d=this.side?-.08:.08;for(const f of r.edge){const g=o.getX(f),v=o.getY(f),m=o.getZ(f),p=je(v,.084,.149),M=je(m,-.02,.031),_=.023*M-.017*(1-M),y=je(v,.036,.055)*(1-je(v,.094,.15))*je(m,-.034,-.006),w=je(v,.08,.114)*(1-je(v,.128,.154))*(1-je(m,-.04,-.022)),x=.13*y*u+p*(.16*l+.385*c+.13*h);a.setXYZ(f,g+(g-d)*x,v,m+p*(l*_+c*.36*m+h*.005*M)-.013*h*w)}a.needsUpdate=!0}fade;source;setFade(e){const t=this.original.material;if(e>=1){this.material=t;return}(!this.fade||this.source!==t)&&(this.source=t,this.fade?.dispose(),this.fade=t.clone(),this.fade.onBeforeCompile=t.onBeforeCompile.bind(t),this.fade.customProgramCacheKey=()=>t.customProgramCacheKey()+"|leaving",this.fade.transparent=!0,this.fade.depthWrite=!0),this.fade.opacity=t.opacity*e,this.material=this.fade}disposeShell(){this.rigid&&this.hold(!0),this.fade?.dispose(),this.geometry.dispose()}updateMatrixWorld(e){this.matrix.copy(this.original.matrix),this.matrixWorldNeedsUpdate=!0,super.updateMatrixWorld(e),this.matrixWorld.premultiply(this.motion)}prepareRay(e){this.hold(!1),this.matrixWorld.copy(this.original.matrixWorld),this.bindMatrixInverse.copy(this.original.bindMatrixInverse),this.material=this.original.material,this.boundingSphere.set(e.clone().applyMatrix4(this.matrixWorld.clone().invert()),.27)}}function Hr(i,e,t){const n=new Map;for(const[s,r]of i)t<1&&n.set(s,r*(1-t));for(const[s,r]of e)t>0&&n.set(s,(n.get(s)??0)+r*t);return n}function F1(i,e){const{aRestPos:t,skinIndex:n,skinWeight:s,aRestNormal:r,uv:o}=i.attributes,a=i.index;function l(h){const d=new Map;for(let f=0;f<4;f++){const g=s.getComponent(h,f),v=n.getComponent(h,f);g&&d.set(v,(d.get(v)??0)+g)}return{point:new st().fromBufferAttribute(t,h),n:new st().fromBufferAttribute(r,h),uv:new fe(o.getX(h),o.getY(h)),weights:d,source:new Map([[h,1]])}}function c(h,d,f){return{point:h.point.clone().lerp(d.point,f),n:h.n.clone().lerp(d.n,f),uv:h.uv.clone().lerp(d.uv,f),source:Hr(h.source,d.source,f),weights:Hr(h.weights,d.weights,f)}}const u=[];for(let h=0;h<a.count;h+=3){const d=[];for(let f=0;f<3;f++){const g=a.getX(h+f),v=a.getX(h+(f+1)%3),m=t.getY(g),p=t.getY(v);m<e!=p<e&&d.push(c(l(g),l(v),(e-m)/(p-m)))}d.length===2&&d[0].point.distanceToSquared(d[1].point)>1e-20&&u.push([d[0],d[1]])}return[1,-1].map(h=>{const d=u.filter(([m,p])=>m.point.x*h>0&&p.point.x*h>0);if(!d.length)throw Error("未找到 B02 脚踝轮廓");const f=new hn().setFromPoints(d.flat().map(m=>m.point)).getCenter(new st),g=d.flat();return{project:m=>{const p=Math.atan2(m.z-f.z,m.x-f.x),M=Math.cos(p),_=Math.sin(p);let y=1/0,w;for(const[x,A]of d){const R=x.point.x-f.x,S=x.point.z-f.z,b=A.point.x-x.point.x,T=A.point.z-x.point.z,D=M*T-_*b;if(Math.abs(D)<1e-12)continue;const N=(R*_-S*M)/D,I=(R*T-S*b)/D;N<-1e-6||N>1.000001||I<=0||I>=y||(y=I,w=c(x,A,Te.clamp(N,0,1)))}if(!w)throw Error("B02 脚踝轮廓未闭合");return{...w,dx:M,dz:_}},center:f,corners:g}})}function Cd(i,e,t,n,s,r,o){const a=F1(e,t),l=i.index,{position:c,normal:u,uv:h}=i.attributes;function d(T,D,N,I,O){const F=a[I].project(T);return{v:T,n:D,tex:N,side:I,hit:F,h:T.y-t,sourceWeights:O}}const f=Array.from({length:c.count},(T,D)=>{const N=new st().fromBufferAttribute(c,D),I=N.x>0?0:1,O=new Map;for(let G=0;G<4;G++){const U=i.attributes.skinWeight.getComponent(D,G);if(U>0){const z=s[i.attributes.skinIndex.getComponent(D,G)];O.set(z,(O.get(z)??0)+U)}}const F=new fe(h.getX(D),h.getY(D));return r&&(F.y=o.offset[1]+F.y*o.scale[1]),d(n(N),new st().fromBufferAttribute(u,D),F,I,O)});let g=Array.from(l.array);for(const T of[0,-.009,-.018,-.025,-.035,-.045,-.055]){let D=function(O,F){const G=Math.min(O,F)+":"+Math.max(O,F),U=N.get(G);if(U!==void 0)return U;const z=f[O],B=f[F],q=(T-z.h)/(B.h-z.h),oe=d(z.v.clone().lerp(B.v,q),z.n.clone().lerp(B.n,q),z.tex.clone().lerp(B.tex,q),z.side,Hr(z.sourceWeights,B.sourceWeights,q));oe.h=T,oe.v.y=t+T;const ae=f.push(oe)-1;return N.set(G,ae),ae};const N=new Map,I=[];for(let O=0;O<g.length;O+=3){const F=[],G=[];for(let U=0;U<3;U++){const z=g[O+U],B=g[O+(U+1)%3],q=f[z].h-T,oe=f[B].h-T;if(q<=0&&F.push(z),q>=0&&G.push(z),q*oe<0){const ae=D(z,B);F.push(ae),G.push(ae)}}for(const U of T===0?[F]:[F,G])for(let z=2;z<U.length;z++)I.push(U[0],U[z-1],U[z])}g=I}const v=[];for(let T=0;T<g.length;T+=3){const D=g.slice(T,T+3),N=D.findIndex((re,me)=>f[re].h===0&&f[D[(me+1)%3]].h===0);if(N<0){v.push(...D);continue}const I=D[N],O=D[(N+1)%3],F=D[(N+2)%3],G=f[I],U=f[O],{center:z,corners:B}=a[G.side],q=G.v.x-z.x,oe=G.v.z-z.z,ae=U.v.x-G.v.x,ne=U.v.z-G.v.z,J=[];for(const{point:re}of B){const me=re.x-z.x,pe=re.z-z.z,Oe=(oe*me-q*pe)/(ae*pe-ne*me);Oe>1e-7&&Oe<1-1e-7&&(q+Oe*ae)*me+(oe+Oe*ne)*pe>0&&J.push(Oe)}let W=I,te=0;for(const re of[...J.sort((me,pe)=>me-pe),1]){if(re-te<1e-8)continue;const me=re===1?O:f.push(d(G.v.clone().lerp(U.v,re),G.n.clone().lerp(U.n,re),G.tex.clone().lerp(U.tex,re),G.side,Hr(G.sourceWeights,U.sourceWeights,re)))-1;f[me].h=0,v.push(W,me,F),W=me,te=re}}const m=new Map;function p(T){T.forEach((D,N)=>{m.has(D)||m.set(D,m.size),T[N]=m.get(D)})}p(v);const M=Array.from(m.keys(),T=>f[T]),_=M.length,y=new at(_*3,3),w=new at(_*2,2),x=new Ts(_*4,4),A=new at(_*4,4),R=w.clone();M.forEach(({v:T,side:D,hit:N,h:I,tex:O,sourceWeights:F},G)=>{const U=je(I,-.047,0),z=r?0:5e-4;if(T.x+=(N.point.x-N.n.x*z-T.x)*U,T.z+=(N.point.z-N.n.z*z-T.z)*U,y.setXYZ(G,T.x,T.y,T.z),r){const ae=N.uv.clone().lerp(new fe(o.atlas[2*D],o.atlas[2*D+1]),je(-I,0,.04));w.setXY(G,ae.x,ae.y),R.setXY(G,O.x,O.y)}else w.setXY(G,O.x,O.y);const q=[...Hr(F,N.weights,je(I,-.05,-.006))].sort((ae,ne)=>ne[1]-ae[1]).slice(0,4),oe=q.reduce((ae,[,ne])=>ae+ne,0);q.forEach(([ae,ne],J)=>{x.setComponent(G,J,ae),A.setComponent(G,J,ne/oe)})}),i.setAttribute("position",y).setAttribute("normal",new at(_*3,3)).setAttribute("uv",w).setAttribute("skinIndex",x).setAttribute("skinWeight",A);function S(T){T.computeVertexNormals();const{normal:D,position:N}=T.attributes,I=new Map,O=M.slice(0,N.count).map(({h:F},G)=>{if(!r&&F<=-.055)return"";const U=[N.getX(G),N.getY(G),N.getZ(G)].map(z=>Math.round(z*1e6)).join(",");return I.has(U)||I.set(U,new st),I.get(U).add(new st().fromBufferAttribute(D,G)),U});M.forEach(({h:F,n:G,hit:U},z)=>{if(z>=N.count)return;const B=G.clone().lerp(I.get(O[z])?.normalize()??G,r?.5:je(F,-.055,-.025)).lerp(U.n,je(F,-.009,0)).normalize();D.setXYZ(z,B.x,B.y,B.z)}),T.computeBoundingSphere(),T.computeBoundingBox()}i.setIndex(v),r&&i.setAttribute("aKnit",R),S(i);const b=M.flatMap(({h:T,hit:D},N)=>T===0?[{i:N,source:D.source}]:[]);for(const T of[0,1])if(!b.some(({i:D})=>M[D].side===T))throw Error("脚模未到达 B02 裁切面");return b}function hp(i,e,t=!1){const{supports:n,vampStart:s}=e;if(!n.length)return-1/0;const r=(i.z*1e3-s)*.5;if(r<0)return-1/0;const o=Math.min(Math.floor(r),n.length-2),a=Math.min(1,r-o),l=je(r,0,4);let c=-1/0;for(let u=0;u<n[o].length;u++){const h=2*Math.PI*u/n[o].length,d=Math.cos(h),f=Math.sin(h),g=Te.lerp(n[o][u],n[o+1][u],a),v=(Math.abs(i.x)*d+i.y*f)*1e3-g+e.clearanceMm;if(r>=4&&(c=Math.max(c,v)),t&&v>-1.5){const m=(v>1.5?v:(v+1.5)**2/6)*l*.001;i.x-=d*m,i.y-=f*m}}return c}function U1(i,e){let t=-1/0;for(const[n,s,r]of e.planes)t=Math.max(t,1e3*(Math.abs(i.x)*n+i.z*s)+r+e.clearanceMm);return Math.max(t,hp(i,e))}function O1(i,e,t,n,s){const r=n.foot,o=e.skeleton.bones.map(w=>w.name),a=i.mesh.skeleton.bones.map(w=>{const x=o.indexOf(w.name);return x<0&&/^toe_[lr]_end$/.test(w.name)?o.indexOf("ball_"+w.name[4]):x});if(a.some(w=>w<0))throw Error("角色缺少脚部骨骼");const l=w=>{const x=Math.sign(w.x),[A,R,S]=r.scale,[b,T,D]=r.offset;let N=Math.abs(w.x)*A+b;const I=je(w.z,.076,.132);r.strategy==="closed"&&(N+=.005*I),w.set(N,R*w.y+T+r.toeRise*I,w.z*S+D);for(const[O,F,G]of s.planes){const U=w.x*O+w.z*F+(G+s.clearanceMm)*.001;if(U<=-.002)continue;const z=U>=.002?U:(U+.002)**2/.008;w.x-=O*z,w.z-=F*z}return hp(w,s,!0),w.x*=x,w},c=i.mesh.geometry.clone(),u=i.sock.geometry.clone(),h=Cd(c,t.geometry,r.cut,l,a,!1,r),d=Cd(u,t.geometry,r.cut,l,a,!0,r),f=u.clone();for(const w of[c,f]){const{position:x,normal:A}=w.attributes;if(w===f)for(let R=0;R<x.count;R++)x.setXYZ(R,x.getX(R)-A.getX(R)*55e-5,x.getY(R)-A.getY(R)*55e-5,x.getZ(R)-A.getZ(R)*55e-5);w.setAttribute("aRestPos",x.clone()),w.setAttribute("aRestNormal",A.clone())}const g=e.skeleton,v=new Fe,m=new st,p=new st,M=new Map;function _(w,x,A,R=!1){const{skinIndex:S,skinWeight:b,position:T}=w.attributes;let D=0;for(const{i:N,source:I}of x){m.setScalar(0);for(const[O,F]of I)m.addScaledVector(A.getVertexPosition(O,p),F);v.elements.fill(0);for(let O=0;O<4;O++){const F=b.getComponent(N,O);if(!F)continue;const G=S.getComponent(N,O);let U=M.get(G);U||(U=new Fe().multiplyMatrices(g.bones[G].matrixWorld,g.boneInverses[G]).premultiply(e.bindMatrixInverse).multiply(e.bindMatrix),M.set(G,U));for(let z=0;z<16;z++)v.elements[z]+=F*U.elements[z]}R?D=Math.max(D,m.distanceTo(p.fromBufferAttribute(T,N).applyMatrix4(v))):(m.applyMatrix4(v.invert()),T.setXYZ(N,m.x,m.y,m.z))}return R||(T.needsUpdate=!0),D*1e3}function y(w,x=!1){M.clear();let A=0;for(const[R,S]of t.ankleLayers.entries())x||S.sync(),A=Math.max(A,_(S.g,S.edge,R===0?e:t.backing,x));return w?Math.max(A,_(u,d,e,x),_(f,d,t.backing,x)):Math.max(A,_(c,h,t.backing,x))}return{geo:c,shell:u,lining:f,align:y,sizing:s}}function B1(i,e,t){const n=i.clone();n.roughness=.56,n.normalScale.setScalar(.26);const s=Ih(n,"skin");s.toneMapped=!1;const r={value:0};for(const o of[n,s]){$c(o,e.uniforms);const a=o.onBeforeCompile,l=o.customProgramCacheKey;o.customProgramCacheKey=()=>l.call(o)+"|foot-skin",o.onBeforeCompile=(c,u)=>{a.call(o,c,u),Object.assign(c.uniforms,{uLining:r,uFootCut:{value:t.foot.cut},uSkinGain:{value:new st(...t.foot.skinGain)},uSkinTexture:{value:e.skinTexture}}),c.fragmentShader=c.fragmentShader.replace("uniform float uKindHair;","const float uKindHair=0.;").replace("uniform float uKindFace;","const float uKindFace=0.;").replace("uniform float uKindEye;","const float uKindEye=0.;"),c.fragmentShader=`uniform float uFootCut,uLining; uniform vec3 uSkinGain; uniform sampler2D uSkinTexture;
`+c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          float detail=(1.-uLining)*(1.-smoothstep(.042,uFootCut-.022,vRestPos.y));
          float nail=(1.-uLining)*step(vMapUv.y,.09)*step(.48,vMapUv.x)*step(vMapUv.x,.57);
          vec3 base=texture2D(uSkinTexture,vRestPos.xz*2.+.5).rgb;
          vec3 variation=clamp(diffuseColor.rgb/vec3(.665,.467,.405),vec3(.32),vec3(1.18));
          diffuseColor.rgb=mix(base,base*uSkinGain*variation,detail*.82);
          diffuseColor.rgb=mix(diffuseColor.rgb,base*vec3(1.05,.84,.87),nail);`).replace("#include <normal_fragment_maps>",`vec3 beforeMap=normal;
          #include <normal_fragment_maps>
          normal=normalize(mix(beforeMap,normal,detail));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.34,nail);`).replace("toonSp * uSpecStrength","toonSp * (uSpecStrength+.105*nail)")}}return e.registerSkin(n,s),{pbr:n,toon:s,covered:r}}function H1(i,e,t,n){const{position:s,skinIndex:r,skinWeight:o}=i.attributes,a=i.index,l=new hn,c=new st;let u=-1/0,h=0,d=0;for(let _=0;_<s.count;_++){c.fromBufferAttribute(s,_),u=Math.max(u,U1(c,t)),c.x>0&&l.expandByPoint(c);for(let y=0;y<4;y++)e.skeleton.bones[r.getComponent(_,y)].name.startsWith("ball_")&&(h=Math.max(h,o.getComponent(_,y)))}const f=l.getSize(new st).multiplyScalar(1e3),g=l.max.z-.019*n/.175,v=new Map,m=[new st,new st,new st];for(let _=0;_<a.count;_+=3){if(s.getX(a.getX(_))<0)continue;m.forEach((w,x)=>{w.fromBufferAttribute(s,a.getX(_+x)),w.y-=n}),d+=m[0].dot(c.crossVectors(m[1],m[2]))/6;const y=[];m.forEach((w,x)=>{const A=m[(x+1)%3];w.z<g!=A.z<g&&(c.copy(w).lerp(A,(g-w.z)/(A.z-w.z)),y.push(Math.round(c.x*1e6)+","+Math.round(c.y*1e6)))}),y.length===2&&y.forEach((w,x)=>{v.has(w)||v.set(w,[]),v.get(w).push(y[1-x])})}const p=new Set;let M=0;for(const _ of v.keys())if(!p.has(_)){M++;const y=[_];for(;y.length;){const w=y.pop();p.has(w)||(p.add(w),y.push(...v.get(w)))}}return{lengthMm:f.z,widthMm:f.x,volumeMl:Math.abs(d)*1e6,excessMm:u,ball:h,loops:M}}function Pd(){return Zc??=I1().catch(i=>{throw Zc=void 0,i})}class z1{constructor(e,t,n,s){this.target=e,this.def=n,this.useOriginal=s,this.style=n.defaultStockingsVisible?"socked":"barefoot";const r=new Set;for(const o of t){const a=N1(o,n,r);a&&this.shells.push(a)}}target;def;useOriginal;get mode(){return this.hidden?this.style:"shoes"}get stockingsVisible(){return this.style==="socked"}get sockVisible(){return this.layers?.sock.visible??!1}progress=0;hand;elapsed=0;exit=0;retreat=0;retreatFrame;reverseFrom=0;reverseTime=0;reach=0;get gaze(){return this.moving<0?0:this.reach*(1-je(this.exit,0,.43))*(this.returning?1-je(this.reverseTime,0,.09+.28*this.reverseFrom):1)}get catchPhase(){return je(this.progress,.095,.17)*(1-je(this.progress,.32,.5))}bias=0;settlingSide=-1;settlingLift=0;get needsPose(){return this.moving>=0||this.settlingSide>=0||!!this.retreatFrame}get lift(){if(this.moving<0)return this.settlingLift;const e=this.def.foot.cut/.175,t=Rd[this.def.id],n=this.progress,s=.024*e*je(this.reach,.2,.98),r=t.lift*je(n,0,.17),o=t.rise*je(n,.15,.32);return s+r+o+.023*je(n,.42,.91)+.0014*Math.sin(this.elapsed*9)*this.catchPhase}get liftedSide(){return this.moving<0?this.settlingSide:this.moving}ticket=0;drop=0;pitch=[0,0];steps=[0,0];extractionAxis=new st(0,1,0);worldToShoe=new Fe;shoeHull=[[],[]];prepareShoeHull(){const e=this.shells[0].mesh.geometry.attributes.position,t=[new Map,new Map];for(let n=0;n<e.count;n++){const s=e.getX(n),r=e.getY(n),o=e.getZ(n);if(r>=.08)continue;const a=Math.floor(s*180)*128+Math.floor(o*180),l=t[s>0?0:1],c=l.get(a);(c===void 0||e.getY(c)>r)&&l.set(a,n)}this.shoeHull=t.map(n=>Array.from(n.values()))}stepHeight(e){const t=this.shells[0].mesh,n=new st;t.skeleton.getBoneByName(e?"foot_r":"foot_l").updateWorldMatrix(!0,!0);let r=1/0;for(const o of this.shoeHull[e])r=Math.min(r,t.getVertexPosition(o,n).applyMatrix4(t.matrixWorld).y);return Number.isFinite(r)?r*je(r,.007,.015):0}releasePitch(e){return e!==this.moving?0:(this.def.id==="munin"?.38:.22)*je(this.progress,.313,.65)*(1-this.freeAmount(e))}freeAmount(e){return this.moving!==e?Number(this.removed[e]):je(this.progress,.61,1)*(.55+.45*je(this.exit,0,.36))}solePoints=new WeakMap;solePatch(e){const t=this.stockingsVisible?this.layers.sock:this.layers.skin,n=t.geometry,s=n.attributes.aRestPos;let r=this.solePoints.get(n);if(!r){const l=Array.from({length:2},()=>Array.from({length:3},()=>new Map)),c=this.def.foot;for(let u=0;u<s.count;u++){const h=s.getX(u),d=s.getY(u),f=(s.getZ(u)-c.offset[2])/c.scale[2];if(d>c.cut-.05||f>=-.012&&f<=.04)continue;const g=l[h>0?0:1][f<0?0:f<.094?1:2],v=Math.floor(f*155)+Math.floor(h*105)*128,m=g.get(v);(m===void 0||d<s.getY(m))&&g.set(v,u)}r=l.map(u=>u.map(h=>[...h.values()])),this.solePoints.set(n,r)}const o=new st;return t.skeleton.getBoneByName(e?"foot_r":"foot_l").updateWorldMatrix(!0,!0),r[e].map(l=>{const c=new st(0,1/0,0);for(const u of l)t.applyBoneTransform(u,o.fromBufferAttribute(s,u)).applyMatrix4(t.matrixWorld),o.y<c.y&&c.copy(o);return c})}support(e,t,n,s){if(!n||!this.layers)return s;const r=Te.clamp;for(let a=0;a<2;a++){const[l,c,u]=this.solePatch(t);if(!Number.isFinite(l.y+c.y+u.y))return s;const h=(g,v,m=0)=>Math.atan2(v.y-g.y-m,Math.max(.033,Math.hypot(g.x-v.x,g.z-v.z))),d=r(h(l,c),-.28,.26)*n,f=r(h(c,u,.001)-d,-.27,.27)*n;e.rollFoot(t,d,f),this.pitch[t]+=d}const o=Math.min(...this.solePatch(t).map(a=>a.y));return Te.lerp(s,r(o-this.steps[t]-55e-5,.025,.14),n)}poseFeet(e,t,n){const s=t==="stand",r=t==="sit",o=this.def.id==="alf",a=this.def.foot.strategy==="open",l=o?.456:a?.555:.532,c=o?.048:a?.066:.064,u=[0,0];this.drop=0,s&&(n.position.y=0);for(let h=0;h<2;h++){const d=this.freeAmount(h),g=h===this.liftedSide&&(s||r)?this.lift:0,v=je(g,0,c*1.6),m=d*(s?1-.27*v:r?.72:.38),p=s&&this.removed[h]?je(d,.8,1)*(1-v):0;this.steps[h]=p?this.stepHeight(h):0;const M=this.releasePitch(h);this.pitch[h]=-l*m-M,e.rollFoot(h,this.pitch[h],l*m*(o?1.02:1.045)+M*.76);const _=s?this.support(e,h,p,c*d):0;this.drop=Math.max(this.drop,_*(1-v)),u[h]=g-_}s&&(n.position.y=-this.drop);for(let h=0;h<2;h++)u[h]+this.drop>1e-4&&e.liftShoe(h,u[h]+this.drop)}layers;removed=[!1,!1];style="socked";shells=[];proxies=[];moving=-1;disposed=!1;dragFabric;returning=!1;desired=0;settledFrom=0;settlingTime=0;renderMode="toon";get loaded(){return!!this.layers}get hidden(){return this.removed.every(Boolean)}ensureProxies(){if(!this.proxies.length)for(const{mesh:e,triangles:t}of this.shells)t.forEach((n,s)=>{n.length&&this.proxies.push(new k1(e,n,s))})}pick(e){if(this.hidden||this.moving>=0)return;this.ensureProxies();let t;for(const n of this.proxies){if(this.removed[n.side])continue;const s=this.target.skeleton.getBoneByName(n.side?"foot_r":"foot_l"),r=new st().setFromMatrixPosition(s.matrixWorld);if(e.ray.distanceSqToPoint(r)>.27**2)continue;n.prepareRay(r);const o=e.intersectObject(n,!1)[0];o&&(!t||o.distance<t.distance)&&(t={side:n.side,point:o.point,distance:o.distance})}return t&&!Zc&&Pd().catch(()=>{}),t}sample(e,t,n){this.ensureProxies();const s=new wa,r=new st;for(const o of this.proxies){if(o.side!==e||this.removed[e])continue;const a=o.geometry.index;for(let l=0;l<a.count;l+=33){const c=a.getX(l);if(o.geometry.attributes.position.getY(c)>.095)continue;const u=new st;r.setScalar(0);for(let f=0;f<3;f++)r.add(o.original.getVertexPosition(a.getX(l+f),u));if(r.multiplyScalar(1/3).applyMatrix4(o.original.matrixWorld).project(t),Math.abs(r.x)>.92||Math.abs(r.y)>.85)continue;s.setFromCamera(new fe(r.x,r.y),t);const h=this.pick(s);if(h?.side!==e)continue;const d=this.sockVisible&&n.raycast(s);if(!(d&&d.foot&&d.pointWorld.distanceTo(s.ray.origin)+.001<h.distance))return r}}}get visibleSides(){const e=this.layers?.skin,t=[!1,!1];if(e?.visible){const{index:n,attributes:s,drawRange:r}=e.geometry;for(let o=0;o<r.count;o+=3)t[s.position.getX(n.getX(o))>0?0:1]=!0}return t}async prepare(e){if(this.layers)return;const[t,n]=await Promise.all([Pd(),kh.load()]);if(this.disposed||this.layers){n.dispose();return}this.hand=n;const s=t.meta.sizing[this.def.id]??await pr("./models/"+this.def.dir+"/foot.json").then(r=>{if(!r.ok)throw Error("Missing shoe measurements");return r.json()});if(!(this.disposed||this.layers)){this.layers=this.build(t,e,s),this.prepareShoeHull(),this.solePatch(0),this.ensureProxies();for(const r of[0,1]){const o=this.proxies.filter(a=>a.side===r);for(const a of o)a.hold(!0),(this.def.id==="munin"||this.def.id==="rosy")&&a.prepareCollar(this.def.id==="rosy");n.prepare(r,o,this.bindAnkle(r))}this.syncLayers(e,this.removed)}}syncLayers(e,t){if(!this.layers)return;const{skin:n,sock:s,filterSkin:r,filterLining:o,filterSock:a,geo:l,lining:c,covered:u}=this.layers,h=this.stockingsVisible,d=!!this.useOriginal&&(h||t.some(Boolean));this.useOriginal&&(this.useOriginal(!d),e.backing.visible=d,d&&(t=[!0,!0]));const f=t.map(g=>!g);r(f),o(f),a(f),n.geometry=h?c:l,n.visible=t.some(Boolean),n.castShadow=!h,u.value=Number(h),s.visible=n.visible&&h;for(const g of this.shells)g.hide(this.removed.map((v,m)=>v||m===this.moving),d,this.moving);e.setVisible(h),e.setAnkleCut(this.def.foot.cut,t),this.setRenderMode(this.renderMode)}setStockings(e,t){this.style=e?"socked":"barefoot",this.syncLayers(t,[this.removed[0]||this.moving===0,this.removed[1]||this.moving===1])}bindAnkle(e){const t=this.target.skeleton,n=t.bones.findIndex(s=>s.name===(e?"foot_r":"foot_l"));return new st().setFromMatrixPosition(t.boneInverses[n].clone().invert())}warm(e,t){const n=this.stockingsVisible;try{this.setStockings(!0,e);for(const s of[[!1,!0],[!0,!0]])this.syncLayers(e,s),t();this.begin(0,e),this.reach=1,this.progress=.17,this.tick();for(const s of[!1,!0]){this.setStockings(s,e),this.solePatch(0);for(const r of this.proxies)r.side===0&&r.setFade(.95);t()}}finally{this.stop(),this.settlingSide=-1,this.settlingLift=this.settledFrom=0,this.setStockings(n,e)}}begin(e,t){this.ensureProxies(),this.retreatFrame=void 0,this.moving=e,this.elapsed=this.exit=this.retreat=this.reach=0,this.dragFabric=t,this.syncLayers(t,[this.removed[0]||e===0,this.removed[1]||e===1]);for(const o of this.proxies)o.side===e&&(o.hold(!0),o.material=o.original.material,o.original.parent.add(o));const n=this.target.skeleton,s=n.bones.findIndex(o=>o.name===(e?"foot_r":"foot_l")),r=new st().setFromMatrixPosition(n.boneInverses[s].clone().invert());this.hand.begin(this.target.parent,e,r,this.layers.stats[1].lengthMm*.001,this.def.id)}move(e,t){this.desired=e,this.bias=t}rebound(){this.returning=!0,this.reverseFrom=this.progress,this.reverseTime=0}commit(){this.moving<0||(this.removed[this.moving]=!0,this.exit=Number.EPSILON)}advance(e){if(this.retreatFrame&&(this.retreat+=e,this.retreat>=.2&&(this.retreatFrame=void 0,this.hand?.hide())),this.settlingSide>=0&&(this.settlingTime+=e,this.settlingLift=this.settledFrom*(1-je(this.settlingTime,0,.34)),this.settlingLift||(this.settlingSide=-1)),!(this.moving<0))if(this.elapsed+=e,this.reach=je(this.elapsed,0,.27),this.returning){this.reverseTime+=e;const t=.09+.28*this.reverseFrom;if(this.progress=this.reverseFrom*(1-je(this.reverseTime,0,t)),!this.progress){const n=this.target.skeleton,s=n.bones.findIndex(r=>r.name===(this.moving?"foot_r":"foot_l"));this.retreatFrame=new Fe().multiplyMatrices(n.bones[s].matrixWorld,n.boneInverses[s]),this.stop(this.dragFabric,!0)}}else{const t=Math.min(this.desired,je(this.elapsed,.05,.43)),n=e*(3.9-1.45*this.catchPhase);this.progress+=Te.clamp(t-this.progress,-n,n),this.exit&&this.progress>=.999&&(this.exit+=e,this.exit>=.49&&this.stop())}}rollCounter(e,t){const n=this.progress,s=Rd[this.def.id],r=this.def.id==="munin",o=this.moving?-1:1,a=je(n,.01,.196),l=je(n,.159,.319),c=s.heel*a+(s.end-s.heel)*l,u=s.tip-(s.tip-s.rear)*a-(s.rear-s.opening)*je(n,.163,.262),h=.017-(r?.008:.003)*Math.sin(Math.PI*a)+(r?.01:.006)*a**3+(s.height-(r?.027:.023))*l,d=a*(1-je(n,.246,.38)),f=new st(1+.13*d,1,1+.073*d),g=new Rt().setFromAxisAngle(new st(1,0,0),-c),v=new st(e.x,.017,s.tip),m=e.clone().sub(new st(e.x,h,u)).multiply(f).applyQuaternion(g).add(v),p=je(n,.315,1);if(p){const M=this.def.foot.cut/.175,_=this.def.foot.travel??.157,y=this.bias+.105*o*t,w=e.clone().add(new st(y,-_-.01,.306*M+.102*t)),x=o*Math.sin(11*(n-.28))*(1-p),A=new Rt().setFromEuler(new Kn(-.14-.08*t,.105*x+.07*o*t,.12*x-.034*o));m.lerp(w,p),g.slerp(A,p)}return new Fe().compose(m,g,f).multiply(new Fe().makeTranslation(-e.x,-e.y,-e.z))}keepAboveFloor(e){if(this.progress<.31)return;const t=this.shells[0].mesh.geometry.attributes.position,n=e.elements;let s=1/0;for(const r of this.shoeHull[this.moving])s=Math.min(s,n[1]*t.getX(r)+n[5]*t.getY(r)+n[9]*t.getZ(r)+n[13]);n[13]+=Math.max(0,.014-s)*je(this.progress,.31,.42)}tick(){if(this.layers?.skin.visible&&this.layers.align(this.stockingsVisible),this.retreatFrame){const g=this.reach*(1-je(this.retreat,0,.2));this.hand?.pose(this.retreatFrame,this.renderMode,0,g,g)}if(this.moving<0)return;const e=this.target.skeleton,t=this.moving?"r":"l",n=e.bones.findIndex(g=>g.name==="foot_"+t),s=new Fe().multiplyMatrices(e.bones[n].matrixWorld,e.boneInverses[n]),r=e.bones.findIndex(g=>g.name==="ball_"+t),o=new st().setFromMatrixPosition(e.boneInverses[r].clone().invert()),a=this.progress,l=je(this.exit,0,.49),c=1-je(this.exit,.12,.49),u=this.rollCounter(o,l),h=s.clone(),d=this.pitch[this.moving];if(d){const g=this.bindAnkle(this.moving);h.multiply(new Fe().makeTranslation(g.x,g.y,g.z)).multiply(new Fe().makeRotationX(-d)).multiply(new Fe().makeTranslation(-g.x,-g.y,-g.z))}h.multiply(u),this.keepAboveFloor(h),this.extractionAxis.set(0,1,0).transformDirection(h),this.worldToShoe.copy(h).invert();const f=h.clone().multiply(s.invert());for(const g of this.proxies)g.side===this.moving&&(g.openCollar(a,this.worldToShoe,this.stockingsVisible?this.layers.sock:this.layers.skin,this.target),g.motion.copy(f),g.setFade(c),g.updateMatrixWorld(!0));this.hand?.pose(h,this.renderMode,a,c*this.reach,this.reach)}stop(e=this.dragFabric,t=!1){t||(this.hand?.hide(),this.retreatFrame=void 0,this.reach=0),this.exit=this.retreat=0,this.dragFabric=void 0,this.moving>=0&&(this.settlingSide=this.moving,this.settledFrom=this.settlingLift=this.lift,this.settlingTime=0),this.moving=-1,e&&this.syncLayers(e,this.removed),this.returning=!1,this.desired=this.progress=this.bias=0;for(const n of this.proxies)n.removeFromParent(),n.motion.identity(),n.openCollar(1);for(const n of this.shells)n.hide(this.removed,!!this.useOriginal&&(this.stockingsVisible||this.removed.some(Boolean)))}build(e,t,n){const s=this.target;if(![0,1].every(f=>this.shells.some(g=>g.triangles[f].length)))throw Error("未识别鞋壳");const r=O1(e,s,t,this.def,n),{geo:o,shell:a,lining:l}=r,c=B1(e.mesh.material,t,this.def),u=new ns(o,c.pbr),h=t.createSock(a,this.def.foot.cut);for(const f of[u,h])f.bind(s.skeleton,s.bindMatrix),f.bindMode=s.bindMode,f.position.copy(s.position),f.quaternion.copy(s.quaternion),f.scale.copy(s.scale),f.frustumCulled=!1,s.parent.add(f);u.name="RosySkin",u.castShadow=!0;const d=[o,a].map(f=>H1(f,s,r.sizing,this.def.foot.cut));return{skin:u,sock:h,...c,...r,stats:d,filterSkin:ca(o),filterLining:ca(l),filterSock:ca(a)}}bounds(e){const t=new hn,n=new st,s=this.layers;if(!s)return;const r=s.sock.visible?s.sock:s.skin,o=[...this.shells.filter(a=>!a.trim).map(a=>a.mesh),...this.proxies.filter(a=>a.parent)];r.visible&&o.push(r);for(const a of o){const{index:l,attributes:c,drawRange:u}=a.geometry,h=new Set;for(let d=0;d<Math.min(l.count,u.count);d++){const f=l.getX(d);h.has(f)||c.position.getY(f)>this.def.foot.shellTop||(h.add(f),a.getVertexPosition(f,n).applyMatrix4(a.matrixWorld),e&&n.project(e),t.expandByPoint(n))}}return[t.min.toArray(),t.max.toArray()]}audit(e=!1){if(!this.layers)return;const{align:t,stats:n,sizing:s,skin:r,sock:o}=this.layers;let a=0,l=0,c=null,u=null,h=null;if(this.moving>=0){const m=o.visible?o:r,p=this.target.skeleton,M=p.bones.findIndex(z=>z.name===(this.moving?"foot_r":"foot_l")),_=new st(0,1,0).applyAxisAngle(new st(1,0,0),this.releasePitch(this.moving)).transformDirection(new Fe().multiplyMatrices(p.bones[M].matrixWorld,p.boneInverses[M])),y=new st,w=new st().setFromMatrixPosition(p.boneInverses[M].clone().invert()),x=[],A=[],R=p.bones.findIndex(z=>z.name===(this.moving?"ball_r":"ball_l")),S=w.distanceTo(new st().setFromMatrixPosition(p.boneInverses[R].clone().invert())),b=p.bones[M].getWorldPosition(new st).distanceTo(p.bones[R].getWorldPosition(new st));l=1e3*Math.abs(S-b);const T=new st,D=new st,N=m.geometry.attributes;for(let z=0;z<N.position.count;z++)T.fromBufferAttribute(N.aRestPos,z),!(T.y>w.y||(T.x>0?0:1)!==this.moving)&&(D.fromBufferAttribute(N.position,z),a=Math.max(a,1e3*Math.abs(D.distanceTo(w)-T.distanceTo(w))));let I=1/0,O=-1/0,F=1/0,G=-1/0,U=1/0;for(const z of[m,...this.proxies.filter(B=>B.side===this.moving)]){const{index:B,attributes:q,drawRange:oe}=z.geometry,ae=new Set;for(let ne=0;ne<Math.min(B.count,oe.count);ne++){const J=B.getX(ne);if(ae.has(J)||(q.position.getX(J)>0?0:1)!==this.moving)continue;ae.add(J);const W=z.getVertexPosition(J,y).applyMatrix4(z.matrixWorld).dot(_);if(z===m){I=Math.min(I,W),F=Math.min(F,y.dot(this.extractionAxis));const te=q.aRestPos;te.getZ(J)<w.z&&te.getY(J)<w.y&&x.push(y.clone())}else O=Math.max(O,W),G=Math.max(G,y.dot(this.extractionAxis)),U=Math.min(U,y.y),q.position.getY(J)>this.def.foot.cut&&q.position.getZ(J)<w.z&&A.push(y.clone())}}if(c=Math.max(I-O,F-G)*1e3,h=U*1e3,x.length&&A.length){let z=1/0;for(const B of x)for(const q of A)z=Math.min(z,B.distanceToSquared(q));u=Math.sqrt(z)*1e3}}const d=this.stockingsVisible?o:r,f=[0,1].map(m=>{if(!this.removed[m]&&m!==this.moving)return null;const p=[1/0,1/0,1/0],M=d.geometry.attributes.aRestPos,_=new st;for(let y=0;y<M.count;y++){if((M.getX(y)>0?0:1)!==m)continue;const w=(M.getZ(y)-this.def.foot.offset[2])/this.def.foot.scale[2],x=w<-.012?0:w>.094?2:w>.04?1:-1;x>=0&&(p[x]=Math.min(p[x],d.getVertexPosition(y,_).applyMatrix4(d.matrixWorld).y*1e3))}return p}),g=e&&this.moving>=0&&this.def.id==="munin"&&this.proxies.find(m=>m.side===this.moving&&m.original.material.name.endsWith("_Body01_B01"));return{fit:g?L1(g,d,this.worldToShoe):null,soleHeightsMm:f,stepHeightMm:this.steps.map(m=>m*1e3),rigidFootErrorMm:a,ankleToBallErrorMm:l,bare:n[0],sock:n[1],innerMm:s.innerMm,separationMm:c,heelRimMm:u,shoeFloorMm:h,contactMm:null,...this.moving>=0?this.hand?.measureContact(this.proxies.filter(m=>m.side===this.moving)):null,seamMm:r.visible?t(this.stockingsVisible,!0):null}}async set(e,t,n){if(!["shoes","socked","barefoot"].includes(e))throw RangeError("未知足部状态");const s=++this.ticket;if(n!==void 0&&(e=this.style),e!=="shoes"&&!this.layers&&(await this.prepare(t),s!==this.ticket||this.disposed))return!1;e!=="shoes"&&(this.style=e);const r=e!=="shoes";return this.removed=n===void 0?[r,r]:[this.removed[0]||n===0,this.removed[1]||n===1],this.stop(t),!0}setRenderMode(e){this.renderMode=e,this.target.visible=this.stockingsVisible;for(const r of this.proxies)r.material=r.original.material;if(!this.layers)return;const{skin:t,pbr:n,toon:s}=this.layers;t.material=e==="toon"?s:n}ground(e){e.position.y=this.removed.some(Boolean)?-this.drop:0,e.updateMatrixWorld(!0)}dispose(){this.disposed=!0,this.hand?.dispose(),this.ticket++;for(const r of this.proxies)r.removeFromParent(),r.disposeShell();if(!this.layers)return;const{skin:e,sock:t,pbr:n,toon:s}=this.layers;for(const r of[e,t])r.removeFromParent();for(const r of[this.layers.geo,this.layers.shell,this.layers.lining])r.dispose();n.dispose(),s.dispose()}}class V1{constructor(e,t,n,s){this.thigh=e,this.calf=t,this.foot=n,this.side=s}thigh;calf;foot;side;load=new P;target=new P;velocity=new P;catchTime=0;knee=new P;ankle=new P;sole=new Rt;bend=new P;upper=0;lower=0;advance(e){const t=2/(this.target.lengthSq()?.085:.155),n=Math.exp(-t*e),s=this.load.clone().sub(this.target),r=this.velocity.clone().addScaledVector(s,t).multiplyScalar(e);return this.velocity.addScaledVector(r,-t).multiplyScalar(n),this.load.copy(s).add(r).multiplyScalar(n).add(this.target),this.catchTime>0&&(this.catchTime-=e)<=0&&this.target.setScalar(0),!this.target.lengthSq()&&this.load.lengthSq()<1e-6&&this.velocity.lengthSq()<1e-4&&(this.load.setScalar(0),this.velocity.setScalar(0)),this.load.length()}snapshot(){const e=this.thigh.getWorldPosition(new P);this.calf.getWorldPosition(this.knee),this.foot.getWorldPosition(this.ankle),this.foot.getWorldQuaternion(this.sole),this.upper=e.distanceTo(this.knee),this.lower=this.knee.distanceTo(this.ankle),this.bend.subVectors(this.knee,e).projectOnPlane(this.ankle.clone().sub(e).normalize()),this.bend.lengthSq()<1e-6&&this.bend.set(0,0,1),this.bend.normalize()}plant(e,t){const n=this.thigh.getWorldPosition(new P),s=this.ankle.clone().sub(n),r=s.length();s.normalize();const o=(this.upper**2-this.lower**2+r*r)/(2*r),a=Math.sqrt(Math.max(0,this.upper**2-o**2)),l=n.clone().addScaledVector(s,o),c=new P(-this.side,0,0),u=this.bend.clone().addScaledVector(c,.13*e+.32*this.load.length()).addScaledVector(this.load,.22).projectOnPlane(s).normalize();if(l.clone().addScaledVector(u,a).sub(this.knee).dot(c)>t&&a>1e-6){const f=c.clone().projectOnPlane(s),g=a*f.length(),v=Te.clamp((this.knee.clone().sub(l).dot(c)+t)/g,-1,1),m=s.clone().cross(f.normalize());u.dot(m)<0&&m.negate(),u.copy(f).multiplyScalar(v).addScaledVector(m,Math.sqrt(1-v*v))}const d=(f,g,v)=>{const m=f.getWorldPosition(new P),p=g.getWorldPosition(new P).sub(m).normalize(),M=v.clone().sub(m).normalize(),_=new Rt().setFromUnitVectors(p,M),y=f.parent.getWorldQuaternion(new Rt);f.quaternion.premultiply(y.clone().invert().multiply(_).multiply(y)).normalize()};d(this.thigh,this.calf,l.addScaledVector(u,a)),d(this.calf,this.foot,this.ankle),this.foot.quaternion.copy(this.calf.getWorldQuaternion(new Rt)).invert().multiply(this.sole)}}const Ol=()=>({active:!1,maxFootDrift:0,maxSoleAngle:0,pelvisDrop:0,kneeShift:0});class G1{constructor(e,t){this.bones=e,this.mesh=t,this.hips=e.get("pelvis"),this.legs=["l","r"].map((n,s)=>new V1(e.get("thigh_"+n)[0],e.get("calf_"+n)[0],e.get("foot_"+n)[0],s?-1:1))}bones;mesh;enabled=!0;diagnostics=Ol();legs;hips;pending=!1;dispose(){this.setEnabled(!1),this.diagnostics=Ol()}get needsUpdate(){return this.pending||this.diagnostics.active}getDiagnostics(){return{...this.diagnostics}}setEnabled(e){if(this.enabled=e,!e){for(const t of this.legs)t.load.setScalar(0),t.target.setScalar(0),t.velocity.setScalar(0),t.catchTime=0;this.pending=!1}}pull(e){if(!this.enabled)return;const t=this.legs[e.side>0?0:1];if(e.tore)t.catchTime=.085;else{t.catchTime=0;const n=e.active?Te.smoothstep(e.tension,.06,.96):0;t.target.fromArray(e.delta).applyMatrix3(new Je().setFromMatrix4(this.mesh.matrixWorld)).normalize().multiplyScalar(n*(.86+.14*Te.smoothstep(e.height,.12,.66)))}this.pending=this.legs.some(n=>n.target.lengthSq()>0||n.load.lengthSq()>0)}rollFoot(e,t,n){if(!t&&!n)return;const{skeleton:s}=this.mesh;for(const r of["foot","ball"]){const o=r+(e===0?"_l":"_r"),a=s.bones.findIndex(u=>u.name===o);if(a<0)continue;const l=new P(1,0,0).transformDirection(s.boneInverses[a]),c=new Rt().setFromAxisAngle(l,r==="foot"?t:n);for(const u of this.bones.get(o))u.quaternion.multiply(c).normalize()}}liftShoe(e,t){if(t<=0||e<0)return;const n=this.legs[e];n.snapshot(),n.ankle.addScaledVector(new P(.24*n.side,1,.16),t),n.bend.lerp(new P(.12*n.side,0,1),Te.smoothstep(t,0,.1)*.65).normalize(),n.plant(0,0);for(const s of[n.thigh,n.calf,n.foot])for(const r of this.bones.get(s.name))r!==s&&r.quaternion.copy(s.quaternion)}apply(e){if(!this.needsUpdate)return;const t=this.diagnostics=Ol();if(!this.enabled)return;const[n,s]=this.legs,r=Math.max(n.advance(e),s.advance(e));if(this.pending=this.legs.some(h=>h.target.lengthSq()>0),!r)return;t.active=!0,n.snapshot(),s.snapshot();const o=Math.min(n.upper+n.lower,s.upper+s.lower),a=o*.0052*r,l=this.hips[0].getWorldPosition(new P),c=l.y;l.y-=a,this.hips[0].parent.worldToLocal(l);for(const h of this.hips)h.position.copy(l);t.pelvisDrop=c-this.hips[0].getWorldPosition(l).y;const u=Math.max(0,n.knee.x-s.knee.x-.116*o);for(const h of this.legs){h.plant(r,u*.48);for(const d of[h.thigh,h.calf,h.foot])for(const f of this.bones.get(d.name))f!==d&&f.quaternion.copy(d.quaternion);t.kneeShift=Math.max(t.kneeShift,h.calf.getWorldPosition(l).distanceTo(h.knee));for(const d of this.bones.get(h.foot.name))t.maxFootDrift=Math.max(t.maxFootDrift,d.getWorldPosition(l).distanceTo(h.ankle)),t.maxSoleAngle=Math.max(t.maxSoleAngle,d.getWorldQuaternion(new Rt).normalize().angleTo(h.sole.normalize()))}}}const ha={NaturalHugChest:"交臂抱胸",IdleLoop_F:"自然站立",Detail_Loop01:"侧身错步",NaturalAkimbo:"单手叉腰",SitLoop:"坐姿 · 闲坐",SitPlot:"坐姿 · 优雅坐",LieLapPillow:"躺姿 · 卧憩",SquatLoop:"蹲姿 · 下蹲"},Jc={LookAtIdleFacial:"自然神态",Default:"平静",Smile01:"微笑",Shy:"害羞",Serious:"认真",Surprise01:"惊讶",ShySP01:"绯红害羞",Pain:"吃痛惊呼",Anger:"嗔怒",Doubt:"疑惑",Worry:"慌张担忧"};async function W1(i){const[e,t]=await Promise.all(["json","bin"].map(async r=>{const o=await pr(i+"anims/clips."+r);if(!o.ok)throw new Error("动画载入失败 "+o.status);return o})),n=await e.json(),s=new Float32Array(await t.arrayBuffer());if(n.floats!==s.length)throw new Error("动画数据长度不符");return{library:n,samples:s}}const vs=Te.clamp,Vo=i=>Te.smoothstep(i,0,1),ps=Te.randFloat,Dd=new Rt,X1=new P(1,1,1);class Zi{p=new P;q=new Rt;s=new P(1,1,1);copy(e){return this.p.copy(e.p),this.q.copy(e.q),this.s.copy(e.s),this}mix(e,t){this.p.lerp(e.p,t),this.q.slerp(e.q,t),this.s.lerp(e.s,t)}}class j1{constructor(e){this.data=e}data;i=0;j=0;alpha=0;v=new P;q=new Rt;seek(e,t,n=!0){const s=e.frames/e.fps,o=(n?t%s/s:vs(t/s,0,1))*(e.frames-1);this.i=Math.floor(o),this.j=Math.min(this.i+1,e.frames-1),this.alpha=o-this.i}value(e){return e<0?this.data[-1-e]:Te.lerp(this.data[e+this.i],this.data[e+this.j],this.alpha)}vector(e,t){t<0?e.fromArray(this.data,-1-t):e.fromArray(this.data,t+3*this.i).lerp(this.v.fromArray(this.data,t+3*this.j),this.alpha)}read(e,[t,n,s]){t!==null&&this.vector(e.p,t),n!==null&&(n<0?e.q.fromArray(this.data,-1-n):e.q.fromArray(this.data,n+4*this.i).slerp(this.q.fromArray(this.data,n+4*this.j),this.alpha)),s!==null&&this.vector(e.s,s)}}class q1{constructor(e){this.bones=e;const t=e[0];this.rest.p.copy(t.position),this.rest.q.copy(t.quaternion),this.rest.s.copy(t.scale),this.body.copy(this.rest)}bones;rest=new Zi;body=new Zi;previous=new Zi;pose=new Zi;sync(){for(const e of this.bones)e.position.copy(this.pose.p),e.quaternion.copy(this.pose.q),e.scale.copy(this.pose.s)}}function Y1(i,e,t,n){const s=new Map,r=i?.geometry.morphAttributes.position;if(!r||!i.geometry.morphTargetsRelative)throw new Error("缺少面部相对形变");const o=t.get("face_main").bones[0].getWorldQuaternion(new Rt).invert(),{skinIndex:a,skinWeight:l}=i.geometry.attributes,c=new P;for(const u of n){const h=/mouth/i.test(u)?/^(lip|angulusoris|jaw)/:u.startsWith("Eye_Close")?/eyelid/:u.startsWith("Brow_")?/^eyebrow/:null,d=i.morphTargetDictionary?.[u];if(!h||d===void 0)continue;const f=r[d],g=new Map,v=new Map;for(let m=0;m<f.count;m++){c.fromBufferAttribute(f,m);for(let p=0;p<4;p++){const M=l.getComponent(m,p);if(!M)continue;const _=i.skeleton.bones[a.getComponent(m,p)];if(_.parent?.name!=="face_main"||!h.test(_.name))continue;const y=t.get(_.name);g.has(y)||g.set(y,new P),g.get(y).addScaledVector(c,M),v.set(y,(v.get(y)??0)+M)}}for(const[m,p]of g)p.divideScalar(v.get(m)),p.lengthSq()<1e-14&&g.delete(m);if(g.size){for(const m of e){const p=m.morphTargetDictionary?.[u];if(p===void 0)continue;const M=m.geometry,{skinIndex:_,skinWeight:y}=M.attributes,w=m.skeleton.bones.map(R=>g.get(t.get(R.name))),x=M.morphAttributes.position;if(!x?.[p])continue;const A=x[p].clone();for(let R=0;R<A.count;R++){c.fromBufferAttribute(A,R);for(let S=0;S<4;S++){const b=w[_.getComponent(R,S)];b&&c.addScaledVector(b,-y.getComponent(R,S))}A.setXYZ(R,c.x,c.y,c.z)}x[p]=A}for(const m of g.values())m.applyQuaternion(o);s.set(u,g)}}return s}function K1({library:i,samples:e},t,n,s,r=!1){const{clips:o,aim:a,blinkPeak:l}=i,c=new Map([...t].map(([ge,ve])=>[ge,new q1(ve)])),u=new Map;for(const ge of n)if(ge.morphTargetInfluences)for(const[ve,L]of Object.entries(ge.morphTargetDictionary??{}))u.has(ve)||u.set(ve,[]),u.get(ve).push({array:ge.morphTargetInfluences,index:L});const h=Y1(s,n,c,new Set(Object.values(o).flatMap(ge=>Object.keys(ge.weights)))),d=new j1(e),f=new Zi,g=new Zi,v=Object.fromEntries(Object.entries(o).map(([ge,ve])=>{const L=Object.entries(ve.bones).map(([E,V])=>{const Q=c.get(E);if(!Q)throw new Error("动画骨骼缺失 "+E);let $;if(r&&/^dyn_skirt_[a-z]_/.test(E)&&ge in ha){$=new Zi().copy(Q.rest);const Y=new Zi,xe=Math.min(32,ve.frames);for(let le=0;le<xe;le++)d.seek(ve,ve.frames*le/(xe*ve.fps),!1),d.read(Y.copy(Q.rest),V),$.mix(Y,1/(le+1))}return{joint:Q,channels:V,drape:$}});return[ge,{tracks:L,weights:Object.entries(ve.weights)}]})),m=new Map;let p="NaturalHugChest",M="LookAtIdleFacial",_=0,y=0,w=0,x=null,A="",R=0,S=[];function b(ge){S=ge}const T=new fe,D=new fe,N=new fe,I=new fe;function O(ge,ve,L){I.set((ge===0?1:-1)*(.22+.1*L)*ve,-ve)}const F=new fe,G=new fe;let U=0,z=0;const B=o.LookAtBlink,q=B.frames/B.fps;let oe=ps(2.8,5.5),ae=!1,ne=-1/0,J=null,W=!1;const te=new Rt,re=(ge,ve)=>m.set(ge,(m.get(ge)??0)+ve),me=ge=>o[ge].posture??"stand";function pe(ge,ve){if(!Object.hasOwn(ha,ge))throw new RangeError("未知待机动作 "+ge);if(ge===p)return me(ge);for(const E of c.values())E.previous.copy(E.body);const L=x?void 0:ge==="NaturalHugChest"?"fold":p==="NaturalHugChest"?"unfold":void 0;return x=ve||me(p)!=="stand"||me(ge)!=="stand"?null:{bridge:L,duration:L?o[L].frames/o[L].fps:.55},p=ge,_=0,me(ge)}function Oe(ge,ve){if(!Object.hasOwn(Jc,ge))throw new RangeError("未知表情 "+ge);ge!==M&&(A=M,R=ve?0:.24,M=ge)}function We(ge,ve,L){N.set(vs(ge,-1,1),vs(ve,-1,1)),z=w,F.set(0,0),L&&(T.copy(N),D.copy(N))}function k(ge){J=ge<0?null:vs(ge,0,1),ne=-1/0,ae=!1,oe=w+ps(2.8,5.5)}function Ye(ge){w+=ge,_+=ge,y+=ge,R=Math.max(0,R-ge),x&&_>=x.duration&&(x=null),w>=oe&&J===null&&(ne=w,ae=!ae&&Math.random()<.1,oe=w+(ae?ps(.38,.5):ps(2.8,5.5))),w>=U&&(F.set(ps(-.065,.065),ps(-.045,.045)),U=w+ps(.65,1.8)),G.copy(N),w-z>.45&&G.add(F),T.lerp(G,1-Math.exp(-ge*16)),D.lerp(N,1-Math.exp(-ge*5))}function Ve(){const ge=o[p];d.seek(ge,_);for(const ve of c.values())ve.body.copy(ve.rest);for(const{joint:ve,channels:L,drape:E}of v[p].tracks)d.read(ve.body,L),E&&ve.body.mix(E,p==="IdleLoop_F"?.94:.86);if(x){const{bridge:ve,duration:L}=x,E=_/L;if(ve){d.seek(o[ve],_,!1);for(const V of c.values())V.pose.copy(V.rest);for(const{joint:V,channels:Q}of v[ve].tracks)d.read(V.pose,Q);for(const V of c.values())V.body.mix(V.pose,Vo((1-E)/.27)),V.body.mix(V.previous,1-Vo(E/.27))}else for(const V of c.values())V.body.mix(V.previous,1-Vo(E))}for(const ve of c.values())ve.pose.copy(ve.body)}function He(ge,ve,L,E=!0){if(L){d.seek(o[ge],ve,E);for(const{joint:V,channels:Q}of v[ge].tracks)d.read(f.copy(g),Q),V.pose.p.addScaledVector(f.p,L),V.pose.q.premultiply(f.q.slerp(Dd,1-L)),V.pose.s.multiply(f.s.lerp(X1,1-L));for(const[V,Q]of v[ge].weights)re(V,d.value(Q)*L)}}function Ee(ge,ve){for(const[L,E]of Object.entries(ge.rotations))c.get(L).pose.q.premultiply(te.fromArray(E).slerp(Dd,1-ve));for(const[L,E]of Object.entries(ge.curves))re(L,E*ve)}function ut(ge){ge>0&&Ye(ge),Ve(),m.clear();const ve=Vo(R/.24),L=Math.max(0,1-S.reduce(($,Y)=>$+Y.weight,0));ve&&He(A,y,ve*L),He(M,y,(1-ve)*L);for(const $ of S)He($.id,$.seconds,$.weight,!1);const E=(M==="LookAtIdleFacial"?1-ve:0)+(A==="LookAtIdleFacial"?ve:0);E&&re("output_mouth_A",.16*E*L);const V=J===null?w-ne:J*l/(B.frames-1)*q;W=V>=0&&V<q,W&&He("LookAtBlink",V,1,!1);const Q=vs(m.get("Eye_Close01_L")??0,0,1);for(const[$,Y]of m)$.startsWith("Eye_")&&!$.startsWith("Eye_Close")&&m.set($,Y*(1-Q));for(const[$,Y,xe]of[["Eye",T,.32],["Head",D,.21]]){const le=xe*($==="Eye"?1-Q:1)*(1+I.y);if(Ee(a[$][Y.x>0?"L":"R"],Math.abs(Y.x)*le),Ee(a[$][Y.y>0?"FU":"FD"],Math.abs(Y.y)*le),I.y<0){const Ae=$==="Eye"?.84*(1-Q):.64;Ee(a[$][I.x>0?"L":"R"],Math.abs(I.x)*Ae),Ee(a[$].FD,-I.y*Ae)}}for(const[$,Y]of u){const xe=vs(m.get($)??0,0,1);for(const{array:Ae,index:Ne}of Y)Ae[Ne]=xe;const le=h.get($);if(xe&&le)for(const[Ae,Ne]of le)Ae.pose.p.addScaledVector(Ne,xe)}for(const $ of c.values())$.sync()}function Re(){x=null,w=_=y=R=z=0,U=0,k(-1),We(0,0,!0)}function $e(){const ge=o[p],ve=c.get("head").bones[0],L=new P().setFromMatrixColumn(ve.matrixWorld,2).normalize(),E=Object.fromEntries(["pelvis","thigh_l","thigh_r","head","cap_m","dyn_hair_main","hand_l","hand_r","lowerarm_l","lowerarm_r","calf_l","calf_r","foot_l","foot_r"].filter($=>c.has($)).map($=>{const Y=c.get($).bones,xe=new P().setFromMatrixPosition(Y[0].matrixWorld),le=Math.max(...Y.map(Ae=>new P().setFromMatrixPosition(Ae.matrixWorld).distanceTo(xe)*1e3));return[$,{xyz:xe.toArray(),parts:Y.length,errorMm:le}]})),V=new Set;for(const[$,Y]of h)if((m.get($)??0)>1e-4)for(const xe of Y.keys())V.add(xe);const Q=Object.fromEntries(["head","neck_01","eyeBall_l","eyeBall_r","upeyelid_l","loweyelid_l","eyebrow01_r","lipup_m","lipdown_m","angulusoris_l","jaw_02","jaw_01"].filter($=>c.has($)).map($=>{const Y=c.get($).pose;return[$,{position:Y.p.toArray(),rotation:Y.q.toArray()}]}));return{skirtJoints:v[p].tracks.filter($=>$.drape).length,skirtDeviation:Math.max(0,...v[p].tracks.map($=>$.drape?$.joint.body.q.angleTo($.drape.q)*Te.RAD2DEG:0)),animation:p,posture:me(p),expression:M,time:_,faceTime:y,transition:x?.bridge??(x?"fade":null),frames:ge.frames,fps:ge.fps,tracks:ge.tracks,drivenBones:v[p].tracks.length,expressionBones:v[M].tracks.length,blinkBones:v.LookAtBlink.tracks.length,blink:vs(m.get("Eye_Close01_L")??0,0,1),blinking:W&&J!==0,autoBlink:J===null,nextBlinkIn:J===null?oe-w:null,lookAt:{target:N.toArray(),eye:T.toArray(),head:D.toArray(),forward:L.toArray(),shoe:I.toArray()},aimSources:Object.fromEntries(Object.entries(a).map(([$,Y])=>[$,Object.values(Y).map(xe=>xe.source)])),morphs:Object.fromEntries([...m].filter(([$,Y])=>u.has($)&&Y>1e-4)),transforms:Q,world:E,shapeBones:V.size,animations:Object.keys(ha),expressions:Object.keys(Jc),clips:Object.fromEntries(Object.entries(o).map(([$,Y])=>[$,{frames:Y.frames,fps:Y.fps,tracks:Y.tracks,drivenBones:v[$].tracks.length,morphs:v[$].weights.length}]))}}return{get id(){return p},get posture(){return me(p)},update:ut,reset:Re,setAnimation:pe,setExpression:Oe,setTouchLayers:b,setBlink:k,setLookAt:We,focusShoe:O,summary:$e}}const Fh={id:"munin",name:"Munin",label:"雾宁",subtitle:"丝织工坊",defaultStockingsVisible:!0,defaultAnimation:"NaturalHugChest",views:{full:{pos:[.76,1,3.36],target:[0,.84,0]},face:{pos:[.18,1.54,.78],target:[0,1.48,0]},legs:{pos:[.46,.56,1.24],target:[0,.52,0]}},asset:"Munin",dir:"munin",parts:[{file:"body.glb",label:"Body"},{file:"face.glb",label:"Face"},{file:"hair01.glb",label:"Hair"},{file:"hat01.glb",label:"Hat"}],foot:{strategy:"closed",shellSlots:["Body01_B01","Body01_C"],shellTop:.24,cut:.175,scale:[.954,.91,.969],offset:[.007,.005,.001],toeRise:.005,skinGain:[1,.99,1],atlas:[.06,.932,.378,.932]},fabric:{material:"MI_MuninDefault_C_Body01_B02",underlayColor:14795441,bottom:.09,span:1,hemTop:.635,kneeY:.52,ankleY:.195,originalLight:!1,sheer:[.725,.999],detailTile:[25,8]}},$1={id:"alf",name:"Alf",label:"阿芙",subtitle:"丝织工坊",asset:"Alf",dir:"alf",parts:Fh.parts.map(i=>({...i})),defaultStockingsVisible:!0,defaultAnimation:"IdleLoop_F",views:{full:{pos:[.68,.88,2.95],target:[0,.72,0]},face:{pos:[.16,1.32,.72],target:[0,1.28,0]},legs:{pos:[.42,.45,1.12],target:[0,.43,0]}},foot:{strategy:"closed",shellSlots:["Body01_B01"],shellTop:.17,cut:.145,travel:.076,scale:[.753,.675,.773],offset:[.001,.008,-.003],toeRise:.003,skinGain:[1,1,1],atlas:[.458,.917,.105,.769]},fabric:{material:"MI_AlfDefault_C_Body01_B02",underlayColor:15255992,bottom:.02,span:.96,hemTop:.56,kneeY:.45,ankleY:.14,originalLight:!0,sheer:[.64,.94],detailTile:[24,12]}},Bl=Fh.parts,Ld={strategy:"open",cut:.18,scale:[1,1,1],offset:[0,0,0],toeRise:0,skinGain:[1,1,1],atlas:[.5,.5,.5,.5]},Id={deriveTop:.97,bottom:.1,span:.92,hemTop:.72,kneeY:.618,ankleY:.18,originalLight:!1,sheer:[.65,.97],detailTile:[24,10]},Aa={munin:Fh,alf:$1,ashley:{id:"ashley",name:"Ashley",asset:"Ashley",dir:"ashley",label:"厄什栗",subtitle:"丝织工坊",parts:Bl,defaultAnimation:"IdleLoop_F",defaultStockingsVisible:!1,views:{full:{pos:[.72,1.05,3.59],target:[0,.91,0]},face:{pos:[.18,1.658,.87],target:[0,1.598,0]},legs:{pos:[.46,.57,2.05],target:[0,.53,0]}},foot:{...Ld,shellSlots:["Body01_B02","Body01_A"],trimSlot:"Body01_A",shellTop:.235,travel:.18,scale:[.985,1,.99],offset:[.001,0,0]},fabric:{...Id,material:"MI_AshleyDefault_C_LegHose",underlayColor:14992824,mirrorAnkle:!0}},faessy:{id:"faessy",name:"Faessy",asset:"Faessy",dir:"faessy",label:"菲斯",subtitle:"丝织工坊",parts:Bl,defaultAnimation:"NaturalHugChest",defaultStockingsVisible:!0,views:{full:{pos:[.72,1,3.38],target:[0,.85,0]},face:{pos:[.16,1.59,.81],target:[0,1.53,0]},legs:{pos:[.44,.53,1.92],target:[0,.48,0]}},foot:{strategy:"closed",shellSlots:["Body01_B01"],shellTop:.29,includeCalfTrim:!0,travel:.136,cut:.19,scale:[.94,.91,.963],offset:[.007,.005,.001],toeRise:.004,skinGain:[1,.99,1],atlas:[.534,.718,.534,.718]},fabric:{material:"MI_FaessyDefault_C_Body01_B02",underlayColor:14927029,bottom:.04,span:.84,hemTop:.67,kneeY:.576,ankleY:.16,originalLight:!1,sheer:[.67,.98],detailTile:[25,9]}},rosy:{id:"rosy",name:"Rosy",asset:"Rosy",dir:"rosy",label:"红蔷薇",subtitle:"丝织工坊",parts:Bl,defaultAnimation:"IdleLoop_F",defaultStockingsVisible:!1,views:{full:{pos:[.7,1.06,3.54],target:[0,.89,0]},face:{pos:[.19,1.61,.83],target:[0,1.55,0]},legs:{pos:[.48,.58,2.05],target:[0,.53,0]}},foot:{...Ld,shellSlots:["Body01_A01"],shellTop:.225,travel:.201},fabric:{...Id,material:"MI_RosyDefault_C_LegHose",underlayColor:14729651}}};async function Z1(i){try{const e=await pr(`${i}materials.json`);if(!e.ok)return{};const n=(await e.json()).materials??{},s=new Gf,r=new Map,o=(l,c)=>{const u=`${c}|${l}`;let h=r.get(u);return h||(h=so(s,l).then(d=>{d.flipY=!1,d.colorSpace=c==="matcap"||c==="emissive"?kt:vi;const f=c==="detailNormal"||c==="jitter1"||c==="jitter2"||c==="hairLine";return d.wrapS=f?Mi:Un,d.wrapT=f?Mi:Un,d.anisotropy=4,d.needsUpdate=!0,d}).catch(()=>null),r.set(u,h)),h},a={};return await Promise.all(Object.entries(n).map(async([l,c])=>{const u={};await Promise.all(Object.entries(c.textures??{}).map(async([h,d])=>{typeof d=="string"&&(u[h]=await o(d,h))})),a[l]={params:c.params,textures:u}})),a}catch(e){return console.warn("materials.json 载入失败，退回默认风格化参数",e),{}}}async function J1(i,e="./models/"){const t=new za,n=`${e}${i.dir}/`,[s,r,o]=await Promise.all([Promise.all(i.parts.map(B=>so(t,n+B.file))),Z1(n),W1(n)]),a=new _i;a.name=`Rig_${i.id}`;const l=[],c=new Map,u=[],h=[],d=[];let f=null,g=null;s.forEach((B,q)=>{const oe=i.parts[q].label;a.add(B.scene),B.scene.traverse(ae=>{if(ae.isBone){const ne=ae;c.has(ne.name)||c.set(ne.name,[]),c.get(ne.name).push(ne),ne.name==="head"&&oe==="Face"&&(g=ne)}else if(ae.isSkinnedMesh){const ne=ae;ne.frustumCulled=!1,ne.castShadow=!0;const J=ne.material,W=ZM(J.name,i.fabric.material);if(/^MI_(Munin|Alf)Default_C_Body01_B01$/.test(J.name)&&(J.alphaTest=.5),J.name==="MI_AlfDefault_C_Body01_B03"&&(J.alphaTest=.33,J.side=In),J.name.startsWith("MI_AshleyDefault_C_Hair01_B")&&(J.opacity=.03,J.side=qn),W==="glass"&&i.id==="alf"){const Ye=J.name.endsWith("Duct01_A");ne.renderOrder=Ye?1:2,J.transparent=!0,J.depthWrite=!1,J.alphaTest=0,J.opacity=Ye?.84:.22,J.color.set(Ye?16757402:16641262),Ye&&(J.emissive.set(16629176),J.emissiveIntensity=.22)}ne.receiveShadow=W==="cloth"||W==="metal"||W==="skin",W==="cornea"?(J.transparent=!0,J.depthWrite=!1,J.blending=Gr,J.opacity=.25):W==="lashShadow"&&(J.transparent=!0,J.depthWrite=!1,J.blending=ya,J.premultipliedAlpha=!0,J.opacity=.29),W==="glass"&&(ne.castShadow=!1),J.transparent&&i.id!=="alf"&&i.id!=="munin"&&(ne.castShadow=!1,J.depthWrite=!1),(W==="cornea"||W==="lashShadow"||W==="irisRing")&&(ne.castShadow=!1,ne.renderOrder=W==="cornea"?4:W==="lashShadow"?3:2);const te=r[J.name],me=W==="cloth"||W==="metal"||W==="stockings"||W==="glass"?wd(J,W,te):Ih(J,W,te);let pe=null;const Oe=!J.transparent&&!(J.alphaTest>0),We=!J.transparent&&J.alphaTest>0;if(!(W==="face"||W==="eye"||W==="irisRing"||W==="cornea"||W==="lashShadow"||W==="glass"||W==="stockings")&&(Oe||We))if(Oe){const Ye=W==="hair"?.0011:W==="metal"?.001:W==="skin"?.0011:.0013,Ve=W==="skin"?6044732:W==="hair"?3091006:1972260;pe=Td(ne,Ye,{map:J.map??null,color:Ve})}else pe=Td(ne,9e-4,{map:J.map??null,alphaTest:J.alphaTest,color:1775138});l.push({mesh:ne,pbr:J,toon:me,outline:pe,kind:W,part:oe}),W==="hair"&&(u.push(ne),ne.layers.enable(1)),oe==="Hat"&&(h.push(ne),ne.layers.enable(2)),W==="face"&&d.push(ne),J.name===i.fabric.material&&(f=ne)}})});let v;if(i.fabric.deriveTop){const B=l.find(ae=>ae.part==="Body"&&ae.pbr.name.endsWith("_Skin01_A"));v=lM(B.mesh,i.fabric.material,i.fabric.deriveTop,!!i.fabric.mirrorAnkle);const{mesh:q,material:oe}=v;l.push({mesh:q,pbr:oe,toon:wd(oe,"stockings",r[oe.name]),outline:null,kind:"stockings",part:"Body"}),f=q}if(!f)throw new Error(`${i.name}：未找到丝袜网格（${i.fabric.material}）`);g||(g=c.get("head")?.[0]??null);const m=K1(o,c,l.map(B=>B.mesh),d.find(B=>/_Face01_A$/.test(B.material.name))??d[0],i.id==="rosy");m.setAnimation(i.defaultAnimation,!0);const p=new Fe,M=new P,_=new P,y=new P,w=new P,x=new P;let A=0;for(const B of c.values())A+=B.length;const R=new cM(c,l.map(B=>B.mesh),u,i.id==="rosy"),S=new G1(c,f),b=new z1(f,i.foot.shellSlots.flatMap(B=>l.filter(q=>q.part==="Body"&&q.pbr.name.endsWith("_"+B)).map(q=>q.mesh)),i,v?.useOriginal);let T=!0;const D=(B,q=!0)=>{m.focusShoe(b.liftedSide,b.gaze,b.progress),m.update(q?B:0),S.apply(B),b.poseFeet(S,m.posture,a),R.apply(B),a.updateMatrixWorld(!0),g&&(p.copy(g.matrixWorld),M.setFromMatrixColumn(p,2).normalize(),_.setFromMatrixColumn(p,1).normalize(),y.setFromMatrixColumn(p,0).normalize(),w.crossVectors(_,M),y.dot(w)<0&&y.negate(),g.getWorldPosition(x),De.headForward.value.copy(M),De.headRight.value.copy(_),De.headUp.value.copy(y),De.headOrigin.value.copy(x))};function N(){const B=a.matrixWorld.clone().invert(),q=me=>new P().setFromMatrixPosition(c.get(me)[0].matrixWorld).applyMatrix4(B),oe=q("pelvis"),ae=q("head"),ne=["thigh_l","thigh_r"].map(q),J=["calf_l","calf_r"].map(q),W=["foot_l","foot_r"].map(q),te=[oe,...["spine_01","spine_02","spine_03"].map(q)];let re=1/0;if(m.posture==="sit"){const me=new P;for(const{mesh:pe,pbr:Oe}of l){if(i.id==="rosy"&&!i.foot.shellSlots.some(Ye=>Oe.name.endsWith("_"+Ye)))continue;const We=pe.geometry.attributes.position,k=new Fe().multiplyMatrices(B,pe.matrixWorld);for(let Ye=0;Ye<We.count;Ye++)We.getY(Ye)<.08&&(re=Math.min(re,pe.getVertexPosition(Ye,me).applyMatrix4(k).y))}}return{pelvis:oe,head:ae,thighs:ne,knees:J,feet:W,torso:te,soleY:re}}let I;const O=i.id!=="faessy"?[]:l.flatMap(({mesh:B,part:q,pbr:oe})=>{if(q!=="Body"||!/_(?:Skin01_A|Body01_B01)$/.test(oe.name))return[];const{position:ae,skinIndex:ne,skinWeight:J}=B.geometry.attributes,W=B.skeleton.bones.map(re=>/^(?:pelvis|thigh_|dyn_body_thigh)/.test(re.name)),te=[];for(let re=0;re<ae.count;re++){if(ae.getY(re)<.77||ae.getY(re)>1.055)continue;let me=0;for(let pe=0;pe<4;pe++)W[ne.getComponent(re,pe)]&&(me+=J.getComponent(re,pe));me>.45&&te.push(re)}return[{mesh:B,indices:te}]});function F(){const B=new P,q=[],oe=z.stockings,ae=oe.geometry.attributes.position;for(let ne=0;ne<ae.count;ne++)ae.getY(ne)<i.foot.cut||ae.getY(ne)>i.fabric.kneeY+.59||(oe.getVertexPosition(ne,B).applyMatrix4(oe.matrixWorld),q.push(B.clone()));for(const{mesh:ne,indices:J}of O)for(const W of J)q.push(ne.getVertexPosition(W,B).applyMatrix4(ne.matrixWorld).clone());return q}function G(B,q,oe){const ae=F(),ne=Math.min(...q.map(pe=>pe.z-B.z))-.085;let J=Te.clamp(ne,.065,.175);const W=i.id==="alf"?.285:.334;let te=B.y-.09;for(let pe=0;pe<2;pe++){let Oe=1/0;for(const We of ae){const k=We.z-B.z;Math.abs(We.x-B.x)>W||k>J+.006||k<-.231||We.y>B.y-.215&&We.y<B.y+.025&&(Oe=Math.min(Oe,We.y))}Number.isFinite(Oe)&&(te=Oe-.004);for(const We of ae)Math.abs(We.x-B.x)>W||We.y>=te-.006||We.z<=B.z||(We.y>te-.152?J=Math.min(J,We.z-B.z-.022):We.y>te-.45&&(J=Math.min(J,We.z-B.z+.043)));J=Math.max(.043,J)}const re=Te.clamp(te-oe+.002,.34,.665),me=(.225+J)*.5;return a.position.set(-B.x,re-te,me-J-B.z),{height:re,radiusZ:me,radiusX:W,front:J}}let U;const z={root:a,meshes:l.map(B=>B.mesh),hairMeshes:u,hatMeshes:h,faceMeshes:d,stockings:f,stockingsLook:r[i.fabric.material],parts:i.parts.map(B=>B.label),boneCount:A,def:i,renderMode:"toon",outlineCount:l.filter(B=>B.outline).length,animation:m,cloth:R,legs:S,footwear:b,setOutlinesVisible(B){T=B;for(const q of l)q.outline&&(q.outline.visible=B&&z.renderMode==="toon"&&q.mesh.visible)},updatePose:D,capturePosture(){for(const B of z.meshes)B.boundingSphere&&B.computeBoundingSphere(),B.boundingBox&&B.computeBoundingBox();U=m.posture==="stand"?void 0:N()},get seat(){return I},seatAudit(){if(!I)return null;const{height:B,radiusX:q,radiusZ:oe}=I,ae=F();let ne=1/0,J=0;for(const{x:W,y:te,z:re}of ae){const me=Math.hypot(W/q,re/oe);me<.9&&te>B-.055&&(ne=Math.min(ne,te-B));const pe=te>=B*.788?1:te>=B*.68?.943:0;te<B&&me<pe&&(J=Math.max(J,Math.min(B-te,(pe-me)*oe)))}return{gapMm:ne*1e3,legDepthMm:J*1e3,samples:ae.length}},fitProp(B){if(I=void 0,a.position.set(0,0,0),a.rotation.y=0,a.updateMatrixWorld(!0),!U)return D(0),new P;const{pelvis:q,head:oe,thighs:ae,knees:ne,feet:J,torso:W,soleY:te}=U;if(B&&m.posture==="sit")I=G(q,ne,te);else if(B&&m.posture==="lie"){const re=oe.clone().sub(J[0].clone().lerp(J[1],.5)),me=Math.hypot(re.x,re.z)>Math.abs(re.y);if(me)a.rotation.y=Math.atan2(re.z,re.x);else{const We=ne[0].clone().lerp(ne[1],.5).sub(q);a.rotation.y=-Math.atan2(We.x,We.z)}const Oe=new hn().setFromPoints([oe,...W,...ae,...ne,...J].map(We=>We.clone().applyQuaternion(a.quaternion))).getCenter(new P);if(a.position.set(-Oe.x,B.seatY+.08-Math.min(...W.map(We=>We.y)),.09*B.size[2]-Oe.z),!me){const We=q.clone().applyQuaternion(a.quaternion);a.position.z=.18*B.size[2]-We.z}}return D(0),a.localToWorld(q.clone().lerp(oe,.42))},resetPose(){m.reset(),D(0)},setRenderMode(B){z.renderMode=B;for(const q of l)q.mesh.material=B==="toon"?q.toon:q.pbr,q.mesh.visible=B==="pbr"||q.pbr.name!=="MI_MuninDefault_C_Equip01_A"&&!q.pbr.name.startsWith("MI_RosyDefault_C_Pistol02_"),q.outline&&(q.outline.visible=T&&B==="toon"&&q.mesh.visible);b.setRenderMode(B)},dispose(){b.dispose(),R.dispose(),S.dispose();const B=new Set,q=new Set,oe=new Set;for(const ne of Object.values(r))for(const J of Object.values(ne.textures??{}))J&&oe.add(J);for(const ne of l){B.add(ne.mesh.geometry),q.add(ne.mesh.skeleton);for(const J of Object.values(ne.pbr))J instanceof Gt&&oe.add(J);ne.pbr.dispose(),ne.toon.dispose(),ne.outline&&(ne.outline.removeFromParent(),ne.outline.material.dispose())}for(const ne of B)ne.dispose();for(const ne of q)ne.dispose();const ae=new Set;for(const ne of oe)typeof ImageBitmap<"u"&&ne.image instanceof ImageBitmap&&ae.add(ne.image),ne.dispose();for(const ne of ae)ne.close();a.removeFromParent(),a.clear()}};return z.setRenderMode("toon"),z.updatePose(0),z}const Q1=["KeyA","KeyD","KeyW","KeyS","KeyQ","KeyE","ShiftLeft","ShiftRight"],eS=i=>i instanceof HTMLElement&&i.matches("input, select, textarea, [contenteditable]");class tS{constructor(e,t,n,s,r){this.camera=e,this.controls=t,this.available=n,this.interrupt=s,this.markMoved=r,t.enablePan=!0,t.screenSpacePanning=!0,t.mouseButtons.RIGHT=xs.PAN,t.panSpeed=.94,t.zoomToCursor=!0,t.minDistance=.105,t.maxDistance=7.5,t.minPolarAngle=.035,t.maxPolarAngle=Math.PI-.045,this.button.onclick=()=>this.set(!this.active),t.addEventListener("start",()=>{this.available()&&this.markMoved()}),window.addEventListener("blur",()=>this.held.clear()),window.addEventListener("keyup",o=>this.held.delete(o.code)),window.addEventListener("keydown",o=>{o.isComposing||o.ctrlKey||o.metaKey||o.altKey||eS(o.target)||!this.available()||(!o.repeat&&o.code==="KeyC"&&this.set(!this.active),this.active&&(o.code==="Escape"&&this.set(!1),Q1.includes(o.code)&&(o.preventDefault(),this.interrupt(),this.held.add(o.code))))})}camera;controls;available;interrupt;markMoved;active=!1;held=new Set;delta=new P;button=document.querySelector("#btn-view-free");set(e){this.active=e,this.held.clear(),this.button.setAttribute("aria-pressed",String(e)),document.body.classList.toggle("camera-mode",e),e&&this.available()&&(this.interrupt(),this.markMoved())}tick(e){if(!this.active||!this.held.size||!this.available())return;const t=r=>Number(this.held.has(r));if(this.delta.set(t("KeyD")-t("KeyA"),t("KeyE")-t("KeyQ"),t("KeyS")-t("KeyW")),!this.delta.lengthSq())return;const n=t("ShiftLeft")||t("ShiftRight"),s=Math.max(.19,Math.min(this.controls.getDistance(),3));this.delta.normalize().applyQuaternion(this.camera.quaternion).multiplyScalar(e*s*(n?1.45:.48)),this.camera.position.add(this.delta),this.controls.target.add(this.delta),this.markMoved()}}const Nd={grab:135,shoeDrag:135,stretchHigh:65,shoeHeel:65,tear:0,shoeOff:0,repair:0,hemSlide:0,cloth:0},nS=i=>typeof i=="string"&&/^[^/\\\x00-\x1f]+\.(wav|ogg|mp3)$/i.test(i);class iS{constructor(e,t){this.character=e,this.changed=t;try{this.enabled=localStorage.getItem("silk.voice.on")==="1";const n=localStorage.getItem("silk.voice.volume");n&&Number.isFinite(Number(n))&&(this.level=Math.min(1,Math.max(0,Number(n))))}catch{}pr("./voices/manifest.json",{cache:"no-cache"}).then(n=>n.ok?n.json():{}).then(n=>{for(const[s,r]of Object.entries(n??{})){if(s.startsWith("_")||!r||typeof r!="object")continue;const o={},a=n._sources?.[s];typeof a=="string"&&this.sources.set(s,a);for(const l of Object.keys(Nd)){const c=r[l];Array.isArray(c)&&(o[l]=[...new Set(c.filter(nS))])}this.banks.set(s,o)}this.changed()}).catch(()=>{})}character;changed;enabled=!1;level=.35;sources=new Map;banks=new Map;player;releaseSource;timer;lastAt=-1/0;lastFile="";lastEvent=null;variants=new Map;previewIndex=0;count=0;errors=0;clips(){const e=this.character(),t=e&&this.banks.get(e);return t?[...new Set(Object.values(t).flat())]:[]}state(){return{voiceVolume:this.level,voiceSource:this.sources.get(this.character())??"",voiceEnabled:this.enabled,voiceCount:this.count,voiceClips:this.clips().length,voiceFile:this.lastFile,voiceEvent:this.lastEvent,voiceErrors:this.errors,voicePlaying:!!this.player&&!this.player.paused,voicePending:this.timer!==void 0}}setEnabled(e){this.enabled=e;try{localStorage.setItem("silk.voice.on",e?"1":"0")}catch{}e||this.stop(),this.changed()}setVolume(e){if(!Number.isFinite(e))return;const t=this.level=Math.min(1,Math.max(0,e));try{localStorage.setItem("silk.voice.volume",String(t))}catch{}t?this.player&&(this.player.volume=t):this.stop(),this.changed()}cancelTimer(){window.clearTimeout(this.timer),this.timer=void 0}stop(){this.cancelTimer(),this.lastAt=-1/0;const e=this.player;this.player=void 0,e?.pause(),this.releaseSource?.(),this.releaseSource=void 0}clear(){this.stop(),this.lastEvent=null,this.lastFile="",this.variants.clear(),this.previewIndex=0}start(e,t,n){const s=Fp("./voices/"+e+"/"+encodeURIComponent(n));this.releaseSource=s.dispose;const r=this.player=new Audio(s.url);r.volume=this.level,this.lastAt=performance.now(),r.onended=()=>{this.player===r&&(this.player=void 0,this.releaseSource?.(),this.releaseSource=void 0)},r.play().then(()=>{this.player===r&&(this.lastFile=n,this.lastEvent=t,this.count++)}).catch(()=>{this.player===r&&(this.player=void 0,this.releaseSource?.(),this.releaseSource=void 0,this.lastAt=-1/0,this.errors++)})}preview(e){const t=this.character(),n=this.clips();if(!t||!n.length||!this.enabled||!this.level)return;this.stop();const s=e??this.previewIndex%n.length;if(!(!Number.isInteger(s)||!n[s]))return this.previewIndex=s+1,this.start(t,"preview",n[s]),{index:s+1,total:n.length}}trigger(e){const t=this.character();if(!t||!this.enabled||!this.level)return;const n=this.banks.get(t)?.[e];if(!n?.length)return;this.cancelTimer();const s=()=>{if(this.timer=void 0,!this.enabled||!this.level||this.character()!==t||this.player)return;const o=e==="repair"?0:e==="tear"||e==="shoeOff"?780:1350;if(performance.now()-this.lastAt<o)return;let a=(this.variants.get(e)??0)%n.length;n.length>1&&n[a]===this.lastFile&&(a=(a+1)%n.length),this.variants.set(e,a+1),this.start(t,e,n[a])},r=e==="repair"&&this.player?Math.max(0,940-(performance.now()-this.lastAt)):Nd[e];r>0?this.timer=window.setTimeout(s,r):s()}}const kd={grab:["Shy",1.2],stretchHigh:["Worry",1.4],tear:["Pain",.75],hemSlide:["ShySP01",1.5],shoeDrag:["Shy",1],shoeHeel:["ShySP01",1.4],shoeOff:["ShySP01",2],cloth:["Surprise01",1.1],repair:["Smile01",1.6]},Fd=i=>i<=0?0:i>=1?1:i*i*(3-2*i);class sS{constructor(e,t){this.rig=e,this.voice=new iS(()=>e()?.def.id,t)}rig;enabled=!0;voice;lastEvent=null;activeExpression=null;follow=null;angry=!1;started=0;hold=0;releaseAt=1/0;releaseDuration=.52;layers=[];previous=[];state(){const{enabled:e,activeExpression:t,lastEvent:n}=this,s=this.layers.reduce((r,o)=>r+o.weight,0);return{enabled:e,activeExpression:t,lastEvent:n,expressionWeight:s,fading:t!==null&&performance.now()/1e3>=this.releaseAt,...this.voice.state()}}setEnabled(e){this.enabled=e,e||this.stopFace()}trigger(e){if(!Object.hasOwn(kd,e)||!this.rig())return;const t=performance.now()/1e3;if(this.activeExpression&&this.lastEvent===e&&t-this.started<.25||(this.lastEvent=e,this.voice.trigger(e),!this.enabled))return;this.follow=null,e==="tear"&&(this.follow=this.angry?"Anger":"ShySP01",this.angry=!this.angry);const[n,s]=kd[e];this.start(e==="shoeHeel"&&this.rig()?.def.id==="alf"?"Surprise01":n,s,t)}start(e,t,n){this.releaseAt=1/0,this.previous=this.layers.filter(s=>s.weight>.001),this.activeExpression=e,this.started=n,this.hold=t}release(){if(!this.activeExpression||this.follow||this.lastEvent==="repair"||this.lastEvent==="tear"||this.lastEvent==="shoeOff")return;const e=this.lastEvent==="shoeDrag"||this.lastEvent==="shoeHeel";this.releaseAt=Math.min(this.releaseAt,Math.max(this.started+.2,performance.now()/1e3+.045)),this.releaseDuration=e?.68:.5}tick(){if(!this.activeExpression)return!1;const e=performance.now()/1e3;this.follow&&e>=this.started+this.hold&&(this.start(this.follow,2,this.started+this.hold),this.follow=null);const t=e-this.started,n=Fd(t/(this.activeExpression==="Pain"?.085:.19)),r=(this.lastEvent==="shoeDrag"||this.lastEvent==="shoeHeel")&&this.rig()?.footwear.needsPose;t>=this.hold&&!r&&!Number.isFinite(this.releaseAt)&&(this.releaseAt=this.started+this.hold,this.releaseDuration=.6);const o=1-Fd((e-this.releaseAt)/this.releaseDuration);return n===1&&(this.previous=[]),this.layers=this.previous.map(a=>({...a,weight:a.weight*(1-n)*o})),o>0?this.layers.push({id:this.activeExpression,seconds:Math.min(e,this.releaseAt)-this.started,weight:n*o}):this.activeExpression=null,this.rig()?.animation.setTouchLayers(this.layers),!0}stopFace(){if(this.releaseAt=1/0,this.follow=null,this.activeExpression=null,this.previous=[],!this.layers.length)return;this.layers=[];const e=this.rig();e?.animation.setTouchLayers([]),e?.updatePose(0,!1)}clear(){this.stopFace(),this.voice.clear(),this.lastEvent=null}}const Go={id:"atelier-seat",label:"软垫坐凳",file:"",available:!0,seatY:.49,size:[.65,.49,.4]};function rS(){const i=new _i,e=new xi({color:4799573,roughness:.88}),t=new xi({color:12290899,metalness:.66,roughness:.33}),n=new xi({color:2432298,roughness:.43}),s=new xi({color:9597834,roughness:.66});function r(c,u,h=64){const d=new Th(c.map(([g,v])=>new fe(g,v)),h),f=new Ht(d,u);return f.castShadow=f.receiveShadow=!0,i.add(f),f}r([[0,.788],[.91,.788],[.965,.8],[.995,.832],[1,.89],[.995,.94],[.977,.974],[.94,.994],[.9,1],[0,1]],e),r([[.994,.866],[1.004,.87],[1.005,.878],[.998,.883]],s),r([[0,.668],[.82,.668],[.88,.698],[.92,.744],[.955,.794],[.95,.81]],n),r([[.86,.681],[.89,.697],[.895,.708],[.887,.713]],t),r([[.94,.761],[.961,.77],[.962,.785],[.958,.792]],t);const o=r([[.04,.023],[.047,.1],[.065,.46],[.083,.52],[.077,.555],[.063,.578],[.085,.637],[.098,.705],[0,.705]],n,16),a=r([[0,0],[.042,0],[.049,.014],[.05,.085],[.047,.107],[0,.107]],t,16),l=r([[.07,.49],[.085,.515],[.085,.53],[.078,.54]],t,16);for(const c of[o,a,l])for(const u of[-1,1])for(const h of[-1,1]){const d=u===1&&h===1?c:c.clone();d!==c&&i.add(d),d.scale.z=1.5,d.position.set(.579*u,0,.49*h),d.rotation.z=.055*u,d.rotation.x=-.047*h}return i}function oS(i){const e=new _i;e.name="Furniture",i.add(e);const t=new za,n=new Map,s=rS();s.visible=!1,e.add(s);function r(h){s.scale.set(h.radiusX,h.height,h.radiusZ),s.updateMatrixWorld(!0)}let o=[Go];const a=pr("./props/manifest.json").then(async h=>{if(!h.ok)return;const d=await h.json();o=[Go,...d.filter(f=>f.id==="sofa-long"&&f.available===!0&&Number.isFinite(f.seatY)&&Array.isArray(f.size)&&f.size.length===3&&f.size.every(g=>Number.isFinite(g)&&g>0))]}).catch(()=>{});async function l(h){const{scene:d}=await so(t,"./props/"+h.file);return d.visible=!1,d.traverse(f=>{if(f instanceof Ht){f.castShadow=f.receiveShadow=!0;for(const g of Array.isArray(f.material)?f.material:[f.material])g instanceof xi&&(g.roughness=Te.clamp(g.roughness,.45,1),g.envMapIntensity=.75)}}),e.add(d),d}let c=0;async function u(h){const d=++c;for(const v of e.children)v.visible=!1;if(!h)return null;await a;const f=o.find(v=>v.id===h);if(!f||d!==c)return null;if(f===Go)return s.visible=!0,Go;n.has(h)||n.set(h,l(f).catch(v=>(n.delete(h),console.warn("家具载入失败",h,v),null)));const g=await n.get(h);return!g||d!==c?null:(g.visible=!0,f)}return{ready:a,getManifest:()=>o,setProp:u,fitSeat:r}}function Ud(i,e){return(i==="sit"?["atelier-seat"]:i==="lie"?["bed-chapter001","sofa-long"]:[]).find(n=>e.some(s=>s.id===n))??null}const Od={studio:{sky:["#4a4650","#34323c","#222029"],key:16773595,fill:10404095,rim:13819135,top:12440831,bounce:9333588,power:[2.65,.68,.64,.64],height:3.5,env:1},sunset:{sky:["#5a3c48","#352736","#1c1622"],key:16758904,fill:13147903,rim:16756882,top:16493972,bounce:12410950,power:[2.8,.56,1.12,.61],height:1.32,env:.68},moonlight:{sky:["#2b3148","#1b1f31","#101320"],key:12113151,fill:6124232,rim:13945087,top:8953822,bounce:5391465,power:[1.76,.41,1.48,.46],height:2.82,env:.42},mirror:{sky:["#332e42","#1e1b29","#12101a"],key:16775152,fill:11839471,rim:12962815,top:11774947,bounce:6838398,power:[2.43,.42,1.78,.48],height:3.16,env:.62}},Qc=Te.radToDeg(Math.atan2(2.6,2.2)),up={time:12,azimuth:Qc,lockLight:!1,softLight:.72},Bd=new P(0,1,0);function aS(i,e){function t(x){const A=document.createElement("canvas");A.width=A.height=512;const R=A.getContext("2d"),S=R.createRadialGradient(256,226,12,256,226,360);S.addColorStop(0,x[0]),S.addColorStop(.52,x[1]),S.addColorStop(1,x[2]),R.fillStyle=S,R.fillRect(0,0,512,512);const b=new Hc(A);return b.colorSpace=kt,b}const n=new Map,s=new sa(16773595,2.65);s.position.set(2.6,3.5,2.2);function r(){const x=new kf,A=new Ht(new Eh(12,48,24),new en({side:cn,depthWrite:!1,toneMapped:!1,uniforms:{sun:{value:s.position.clone().normalize()}},vertexShader:`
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
        }`}));x.add(A);const R=new Vc(e),S=R.fromScene(x,.015,.1,30);return A.geometry.dispose(),A.material.dispose(),R.dispose(),S}const o=r();i.environment=o.texture;const a=new kg(12440831,9333588,.64);i.add(a),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.near=.6,s.shadow.camera.far=7.5,s.shadow.camera.left=-.9,s.shadow.camera.right=.9,s.shadow.camera.top=2,s.shadow.camera.bottom=-.1,s.shadow.camera.updateProjectionMatrix(),s.shadow.bias=-5e-4,s.shadow.normalBias=.004,s.shadow.radius=3,i.add(s);const l=new sa(10404095,.68);l.position.set(-2.3,1.6,2),i.add(l);const c=new sa(13819135,.64);c.position.set(-.6,2.3,-2.5),i.add(c);const u=(()=>{const x=document.createElement("canvas");x.width=x.height=512;const A=x.getContext("2d"),R=A.createRadialGradient(256,256,18,256,256,252);R.addColorStop(0,"rgba(184, 148, 119, 0.88)"),R.addColorStop(.5,"rgba(143, 110, 91, 0.62)"),R.addColorStop(1,"rgba(98, 83, 82, 0)"),A.fillStyle=R,A.fillRect(0,0,512,512);const S=new Hc(x);return S.colorSpace=kt,S})(),h=new Ht(new Jr(2.3,72),new ai({map:u,transparent:!0,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=-.002,i.add(h);const d=new Ht(new Jr(2.3,72),new yg({color:1841190,opacity:.59,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=-.001,d.receiveShadow=!0,d.renderOrder=1,i.add(d);const f=new lS(i,h,d);let g="studio";const v={...up};let m=!0,p=1;const M=new Le,_=new P;function y(x){g=x,n.has(x)||n.set(x,t(Od[x].sky)),i.background=n.get(x),h.material.color.set(x==="mirror"?5261410:16777215),f.enabled=x==="mirror",f.enabled&&(f.blur=2.5)}y("studio");function w(x,A,R){const S=Od[g],b=Math.cos((v.time-12)*Math.PI/12),T=Te.smoothstep(b,0,1),D=Te.smoothstep(-b,0,.8),N=1-T-D,I=Te.degToRad(v.azimuth-Qc)+(v.lockLight?A:0);if(s.position.set(2.6,S.height*T+1.02*N+2.65*D,2.2),l.position.set(-2.3,1.6,2),c.position.set(-.6,2.3,-2.5),I)for(const z of[s,l,c])z.position.applyAxisAngle(Bd,I);const O=1-Te.smoothstep(Math.cos(A-I-Te.degToRad(Qc)),-.88,.52),F=v.softLight*O;De.softLight.value=v.softLight,De.backFill.value=F,F>0&&(_.set(-1.1,1.05,2.6).applyAxisAngle(Bd,A),l.position.lerp(_,F*.83)),s.shadow.intensity=1-.22*v.softLight,i.environmentRotation.y=I,i.environmentIntensity=(R?.52:.62)*S.env*(T+.69*N+.36*D);function G(z,B,q,oe){z.setHex(B),N&&z.lerp(M.setHex(q),N),D&&z.lerp(M.setHex(oe),D)}G(s.color,S.key,16755560,10075647),G(l.color,S.fill,13147903,6717393),G(c.color,S.rim,16760469,13221119),G(a.color,S.top,16758171,8822247),G(a.groundColor,S.bounce,11425083,4604011);const U=Number(m);if(p=Te.damp(p,U,18,x),Math.abs(U-p)<.001&&(p=U),s.intensity=S.power[0]*(T+.86*N+.53*D),l.intensity=S.power[1]*(1-.38*D),c.intensity=S.power[2]*p*(1+.35*D),a.intensity=S.power[3]*(1-.42*D),v.softLight>0){const z=1-.42*D;l.intensity+=.44*F*z,a.intensity+=(.055*v.softLight+.32*F)*z,a.groundColor.lerp(M.setRGB(.55,.48,.52),v.softLight*(.24+.4*O)*z),i.environmentIntensity+=.18*F*z}}return{keyLight:s,mirror:f,setPreset:y,update:w,setLighting(x){x.time!==void 0&&(v.time=Te.clamp(x.time,0,24)),x.azimuth!==void 0&&(v.azimuth=Te.clamp(x.azimuth,0,360)),x.softLight!==void 0&&Number.isFinite(x.softLight)&&(v.softLight=Te.clamp(x.softLight,0,1)),x.lockLight!==void 0&&(v.lockLight=x.lockLight)},setRimLightEnabled(x){m=x},state:()=>({preset:g,...v,backFill:De.backFill.value,rimEnabled:m,keyPosition:s.position.toArray(),rimIntensity:c.intensity,mirrorEnabled:f.enabled,mirrorBlur:f.blur,mirrorOpacity:f.opacity})}}class lS{constructor(e,t,n){this.scene=e,this.floor=t,this.shadow=n,this.plane.rotation.x=-Math.PI/2,this.plane.visible=!1,e.add(this.plane)}scene;floor;shadow;enabled=!1;blur=2.5;opacity=.84;camera=new pn;target;direction=new P;savedKey=new P;size=new fe;material=new en({transparent:!0,depthWrite:!1,uniforms:{reflection:{value:null},radius:{value:new fe},opacity:{value:1}},vertexShader:`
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
      }`});plane=new Ht(new Jr(2.3,96),this.material);render(e,t){const{scene:n,camera:s,plane:r,shadow:o,floor:a}=this;if(r.visible=!1,!this.enabled||!this.opacity||t.position.y<=0)return;const l=e.getDrawingBufferSize(this.size).multiplyScalar(.5).ceil(),c=this.target??=new Rn(l.x,l.y,{type:ci});c.setSize(l.x,l.y);const u=this.material.uniforms;u.reflection.value=c.texture,u.radius.value.set(this.blur/l.x,this.blur/l.y),u.opacity.value=this.opacity,s.copy(t,!1),s.position.y*=-1;const h=t.getWorldDirection(this.direction);h.y*=-1,s.lookAt(h.add(s.position)),s.updateMatrixWorld();const d=e.getRenderTarget(),f=e.shadowMap.autoUpdate,g=a.visible,v=o.visible,m=De.keyDirView.value;this.savedKey.copy(m);try{a.visible=o.visible=!1,e.shadowMap.autoUpdate=!1,m.copy(De.keyDirWorld.value).transformDirection(s.matrixWorldInverse),e.setRenderTarget(c),e.render(n,s)}finally{e.setRenderTarget(d),m.copy(this.savedKey),e.shadowMap.autoUpdate=f,a.visible=g,o.visible=v,r.visible=!0}}}const zr=i=>Math.max(0,Math.min(1,i));function Hd(){const i=new AudioBuffer({numberOfChannels:2,length:144e3,sampleRate:48e3});for(let e=0;e<2;e++){const t=i.getChannelData(e);let n=0,s=0,r=0;for(let o=0;o<t.length;o++){const a=Math.random()*2-1;n=.99765*n+a*.099046,s=.963*s+a*.2965164,r=.57*r+a*1.0526913,t[o]=.16*(n+s+r+.1848*a)}}return i}function cS(i,e,t){const n=i.createGain();n.gain.value=e,n.connect(i.destination);function s(m){const p=i.createBufferSource();return p.buffer=t,p.loop=m,p}function r(m,p,M){const _=i.createBiquadFilter();return _.type=m,_.frequency.value=p,_.Q.value=M,_}const o=s(!0),a=i.createGain(),l=i.createGain(),c=[r("bandpass",1600,1.85),r("bandpass",3200,2.25)];for(const m of c)o.connect(m).connect(a);o.connect(r("highpass",980,.7)).connect(l),a.gain.value=l.gain.value=0,a.connect(n),l.connect(n),o.start();function u(m,p,M){const _=i.createGain();return _.gain.setValueAtTime(0,m),_.gain.linearRampToValueAtTime(M,m+Math.min(.006,p*.13)),_.gain.exponentialRampToValueAtTime(1e-5,m+p),_.connect(n),_}function h(m,p,M,_,y){const w=s(!1),x=r(y?"bandpass":"highpass",M,y?4:.7);y&&(x.frequency.setValueAtTime(M,m),x.frequency.exponentialRampToValueAtTime(y,m+p)),w.connect(x).connect(u(m,p,_)),w.start(m,Math.random()*2,p)}function d(m,p,M,_=.065){const y=i.createOscillator();y.frequency.setValueAtTime(p,m),y.frequency.exponentialRampToValueAtTime(p*.38,m+_),y.connect(u(m,_,M)),y.start(m),y.stop(m+_)}let f=0,g=0;function v(m,p=1){const M=i.currentTime,_=zr("intensity"in m?m.intensity??.5:.5),y=zr("speed"in m?m.speed??_:_);switch(m.type){case"grab":case"grip":d(M,240,.054*p),h(M,.045,2500,.34*p);break;case"slide":case"hemSlide":case"drag":case"stretch":{const w=m.type==="slide"||m.type==="hemSlide";c[0].frequency.setTargetAtTime(w?980:1600+1100*_,M,.025),c[1].frequency.setTargetAtTime(w?2050:2800+1600*_,M,.025),f=Math.max(f,p*(w?.16:.34)*Math.sqrt(y)*(.32+.68*_));break}case"tear":{f=0;const w=.4+.6*zr("severity"in m?m.severity??_:_);h(M,.105,4100,.62*w);for(const x of[0,.027,.073,.134])d(M+x,660+Math.random()*640,.065*w,.024),h(M+x,.062,2100+Math.random()*2500,.44*w);break}case"release":f=0,d(M,190+140*_,.043*p),h(M,.09,1850,.17*p);break;case"repair":h(M,.72,1100,.38,7200),h(M+.085,.52,2900,.22,9100)}}return{play:v,volume(m){n.gain.setTargetAtTime(m,i.currentTime,.012)},tick(m,p){const M=i.currentTime;(f||a.gain.value>1e-5)&&(a.gain.setTargetAtTime(f,M,.022),f=f<1e-4?0:f*Math.exp(-16*m)),p!==g&&(l.gain.setTargetAtTime(.034*p,M,.18),g=p),p&&Math.random()<11*m*p&&h(M,.045,2e3+Math.random()*4e3,.064*p)}}}class hS{ctx;engine;volume=.75;bed;prepare(){window.AudioBuffer&&(this.bed??=Hd())}getVolume(){return this.volume}setVolume(e){Number.isFinite(e)&&(this.volume=zr(e),this.engine?.volume(this.volume))}unlock(){if(!(!this.volume||!window.AudioContext))try{const e=this.ctx??=new AudioContext;this.engine??=cS(e,this.volume,this.bed??=Hd()),e.state==="suspended"&&e.resume().catch(()=>{})}catch{}}handleFabricEvent(e){this.volume&&this.ctx?.state==="running"&&this.engine?.play(e)}handleClothEvent(e,t=.45){this.volume&&this.ctx?.state==="running"&&this.engine?.play({type:e==="pin"?"grip":e,speed:t,intensity:t},.56)}tick(e,t){this.ctx?.state==="running"&&this.engine?.tick(e,this.volume?zr(t):0)}}function Ot(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)&65535)/65535}const{abs:yn,max:nn,min:Ii,sin:ei,floor:ii,round:Di}=Math,ua=Te.lerp,dp=.00165;class uS{constructor(e,t,n,s,r){this.anchor=e,this.strength=s,this.seed=r;const o=g=>Ot(g,r);this.side=Math.sign(e.bind.x),this.u=t.u(e.bind),this.circumference=t.circumference(e.bind),this.phase=aa*o(11);const a=this.severity=pt(0,1,s);n.lengthSq()<1e-7&&n.set(0,1),n.normalize();const l=yn(n.x),c=yn(n.y);this.width=Te.clamp(1.2*(.0042+.0215*a)*(.62+.6*l)*(.84+.32*o(23)),.014,.032);const u=nn(.028,1.15*(.013+.027*a)*(.87+.4*c)*(.84+.3*o(37))),d=(c>.28?Math.sign(n.y):o(41)<.5?-1:1)*(.18+.24*o(43)),f=Ii(u,.052/(1+yn(d)));this.upper=f*(1+d),this.lower=f*(1-d),this.height=nn(this.upper,this.lower),this.lean=(.12+.76*l*c)*n.x*(n.y<0?-1:1)+.1*(o(53)-.5),this.curve=.56*(o(59)-.5),this.twist=.66*(o(61)-.5),this.sideBias=.12*n.x+.22*(o(83)-.5),this.runBias=.12*n.y+.3*(o(89)-.5);for(const g of[-1,1])for(let v=-24;v<=24;v++)this.lanes.set(g*50+v,this.runLength(v,g));this.longest=nn(...this.lanes.values())}anchor;strength;seed;side;u;circumference;phase;width;upper;lower;height;lean;lanes=new Map;longest;curve;twist;sideBias;runBias;severity;noise(e,t){const n=ii(e),s=this.seed+t;return ua(Ot(n,s),Ot(n+1,s),pt(0,1,e-n))*2-1}tip(e){return e<0?this.lower:this.upper}center(e){const t=this.tip(e),n=Te.clamp(e/t,-1,1),s=this.curve*n*n+this.twist*n*(1-n*n)+.095*(this.noise(n*3.1+this.phase,17)-this.noise(this.phase,17))+.035*(this.noise(n*8.7+this.phase,39)-this.noise(this.phase,39));return Te.clamp(this.lean*n*t+this.width*s,-.016,.016)}half(e,t){const n=e/this.tip(e),s=this.phase;if(yn(n)>=1)return 0;const r=-.34+.68*Ot(t<0?67:71,this.seed),o=yn(n-r)/(n<r?1+r:1-r),a=.58+.86*Ot(n<r?79:73,this.seed)+.1*t+.16*(1-this.strength),l=(.94+.32*this.noise(n*2.7+s,101+23*t)+.17*this.noise(n*6.3+s,151+41*t))*(1+t*this.sideBias),c=(.15+.28*this.severity)*nn(0,this.noise(n*10.7+s,211+59*t)),u=.1*this.noise(e*380+s,263+13*t)+.045*this.noise(e*810+s,307+67*t);return this.width*Math.pow(nn(0,1-o),a)*Te.clamp(l-c+u,.12,1.35)}border(e,t){return this.center(e)+t*this.half(e,t)}contains(e,t){const n=e.y-this.anchor.bind.y;if(e.x*this.side<=0||yn(n)>=this.tip(n))return!1;const s=Nh(t-this.u)*this.circumference;return s>this.border(n,-1)&&s<this.border(n,1)}runLength(e,t){const n=this.strength,s=e*dp/this.width,r=this.seed,o=(Ot(97,r)<.5?-1:1)*(.4+.16*Ot(t,r+109)),a=wt(1-yn(s-.16*ei(this.phase+t))/(.22+.18*n)),l=wt(1-yn(s-o)/(.11+.17*n))*pt(.2,.72,n),c=wt(1-yn(s+.84*o)/(.1+.1*n))*pt(.62,.96,n),u=nn(a,.86*l,.68*c),h=Ot(e,r+t*31);if(!u||h<.06+.09*(1-n))return 0;const d=.35*h+.65*Ot(ii(e/3),r+t*137);return Ii(.11,Math.pow(u,.55)*(.028+.102*d*d)*(.14+.86*this.severity)*(1+t*this.runBias))}}const Wo=8,Ut=1024,tn=241,Xo=120;function zd(i){const e=new ss(i,Ut,2*Ut,on,Yn);return e.wrapS=Mi,e.magFilter=rn,e.minFilter=oi,e.generateMipmaps=!0,e.needsUpdate=!0,e}const jo=(i,e)=>4*(e*Ut+(i&Ut-1)),Hl=i=>i>0?Ut:0;function Vd(i,e,t){for(let n=0;n<6;n++){const s=n%2?e:i,r=n%2?i:e;for(let o=0;o<tn;o++){let a=0;const l=o*tn;for(let c=0;c<t;c++)a+=s[l+c];for(let c=0;c<tn;c++)c+t<tn&&(a+=s[l+c+t]),c>t&&(a-=s[l+c-t-1]),r[c*tn+o]=a/(2*t+1)}}}class dS{constructor(e){this.surface=e}surface;pixels=new Uint8Array(Ut*Ut*8);damageTex=zd(this.pixels);previousDamageTex=zd(new Uint8Array(this.pixels.length));field=new Float32Array(tn*tn);broad=new Float32Array(tn*tn);scratch=new Float32Array(tn*tn);rowAt(e,t){const{bottom:n,span:s}=this.surface;return Hl(t)+Ii(Ut-1,ii(wt((e-n)/s)*Ut))}index(e){return jo(ii(this.surface.u(e)*Ut),this.rowAt(e.y,e.x))}open(e){return this.pixels[this.index(e)]>175}append(e,t){t&&(this.previousDamageTex.image.data.set(this.pixels),this.previousDamageTex.needsUpdate=!0),this.draw(e),this.pressure(e),this.damageTex.needsUpdate=!0}rebuild(e){this.pixels.fill(0);for(const t of e)this.draw(t),this.pressure(t);this.damageTex.needsUpdate=!0}dispose(){this.damageTex.dispose(),this.previousDamageTex.dispose()}draw(e){const t=Hl(e.side),n=this.rowAt(e.anchor.bind.y,e.side),s=e.seed,r=Math.ceil(174/this.surface.span);for(let o=nn(t+Wo,n-r);o<=Ii(t+Ut-1-Wo,n+r);o++){const a=this.surface.bottom+(o-t+.5)/Ut*this.surface.span-e.anchor.bind.y,l=a<0?-1:1,c=e.tip(l),u=yn(a)-c;if(u>.111)continue;const h=e.center(a),d=e.half(a,-1),f=e.half(a,1),g=e.center(l*c)+.035*u*ei(e.phase)+7e-4*ei(82*u+e.phase),v=e.width+.002,m=ii((e.u+Ii(h-d-.0022,g-v)/e.circumference)*Ut),p=Math.ceil((e.u+nn(h+f+.0022,g+v)/e.circumference)*Ut),M=.21*ei(96*a+e.phase),_=.33*ei(a*131);for(let y=m;y<p;y++){const w=((y+.5)/Ut-e.u)*e.circumference,x=w-h,A=nn(u,yn(x)-(x<0?d:f));let R=wt(.5-A/.00115),S=wt(1-yn(A-45e-5)/.00165),b=0;if(u>-.038&&yn(w-g)<v){let I=(w-g)/dp;I+=.18*ei(I*1.53+a*74)+.45*ei(I*.57-a*99+e.phase)+M,I+=.22*ei(I*.81+a*213)*pt(-.025,.035,u);const O=Di(I),F=e.lanes.get(l*50+O)??0;if(F>.005&&u<F){const G=-.029+.019*Ot(O,l+s+93),U=I-O,z=Ot(ii(O/3),s+l*331),B=a*294+(.38+.54*z)*U*U+.24*ei(1.14*I+e.phase)+_+.12*ei(a*347+I*.52),q=Ot(O,ii(B)+s),oe=(1-pt(.058+.082*z,.39+.07*q,yn(U)))*(.6+.4*q),ae=wt(1-yn(B-ii(B)-.5)*3.6)*(q<.21?.05:1),ne=pt(G,G+.014,u)*wt((F-u)/.011)*(.62+.38*z)*(.85+.15*ei(a*178+O*.76));b=nn(oe,ae)*ne*(1-R),R=nn(R,(.46-.42*nn(oe,ae))*ne*(1-.48*wt(u/F))),S*=1-ne}}if(!R&&!S&&!b)continue;const T=jo(y,o),D=this.pixels;D[T]=nn(D[T],Di(255*R));const N=1-pt(122,250,D[T]);D[T+1]=Ii(Di(255*N),nn(D[T+1],Di(255*S))),D[T+2]=Ii(Di(255*N),nn(D[T+2],Di(255*b)))}}}pressure(e){const t=ii(e.u*Ut),n=this.rowAt(e.anchor.bind.y,e.side),s=Hl(e.side),r=Ut/(1e3*e.circumference),{field:o,broad:a,scratch:l,pixels:c}=this;for(let d=0;d<tn;d++){const f=Te.clamp(n+Di((d-Xo)*Ut/(1e3*this.surface.span)),s,s+Ut-1);for(let g=0;g<tn;g++){const v=jo(t+Di((g-Xo)*r),f);o[d*tn+g]=wt((c[v]-122)/133)}}a.set(o),Vd(o,l,3),Vd(a,l,12);for(let d=0;d<o.length;d++)o[d]=.27*o[d]+.73*a[d];const u=Ii(Ut/2,Math.ceil((1.35*e.width+.055)*1e3*r)),h=Math.ceil(96/this.surface.span);for(let d=nn(s+Wo,n-h);d<=Ii(s+Ut-1-Wo,n+h);d++){const f=Xo+(d-n)*1e3*this.surface.span/Ut,g=ii(f),v=f-g;for(let m=-u;m<=u;m++){const p=Xo+m/r,M=ii(p),_=p-M,y=g*tn+M,w=ua(ua(o[y],o[y+1],_),ua(o[y+tn],o[y+tn+1],_),v),x=jo(t+m,d)+3;c[x]=nn(c[x],Di(255*w))}}}}const Bt=P,Lr=1/120;class fS{constructor(e,t,n,s,r,o,a=0){this.vertexIds=e,this.influence=s,this.grip=r,this.hole=o,this.rest=t.clone(),this.normal=n.clone().normalize(),this.rBias=a}vertexIds;influence;grip;hole;rest;normal;offset=new Bt;velocity=new Bt;force=new Bt;delta=new Bt;laplace=new Bt;render=new Bt;renderNormal=new Bt;load=1;failure=0;travel=0;along=0;weight=0;crease=0;extension=0;area=0;restArea=0;rBias=0}function Gd(i,e,t){const n=new Bt().subVectors(e,i),s=new Bt().subVectors(t,i),r=n.lengthSq()>1e-12?n.normalize():new Bt(1,0,0),o=new Bt().crossVectors(r,s);o.lengthSq()<1e-12?o.set(0,0,1):o.normalize();const a=new Bt().crossVectors(o,r).normalize();return new Je().set(r.x,a.x,o.x,r.y,a.y,o.y,r.z,a.z,o.z)}class pS{constructor(e,t,n,s,r,o,a,l,c,u,h){this.surface=e,this.atlas=t,this.uniforms=n,this.hit=s,this.radius=r,this.limit=o,this.posAttr=a,this.normAttr=l,this.origNorm=c,this.strainAttr=u,this.liftAttr=h,this.anchorBind=s.bind.clone();const[d,f,g]=s.tri.ids;this.axisBind=lr(new Bt,[e.normals[d],e.normals[f],e.normals[g]],s.bary).normalize();const v=e.u(this.anchorBind),m=e.circumference(this.anchorBind),p=new Map,M=new Map,_=new Set,y=x=>{const A=M.get(x);if(A)return A;const R=e.rest[x],S=`${Math.round(R.x*1e5)},${Math.round(R.y*1e5)},${Math.round(R.z*1e5)}`;let b=p.get(S);if(b===void 0){b=this.nodes.length,p.set(S,b);const T=Nh(e.u(R)-v),D=T*(m+e.circumference(R))*.5,N=R.distanceTo(this.anchorBind)/r,I=Math.max(N,Math.hypot(D/.88,(R.y-this.anchorBind.y)/1)/r),O=pt(0,.52,Math.cos(T*2*Math.PI)),F=e.boundaryPin[x],G=Math.pow(1-pt(0,1,I),1.2)*O*F,U=(1-pt(.05,.3,N))*O*F,z=e.center(R.x,R.y,this.diff),B=Math.hypot(R.x-z.x,R.z-z.z),q=e.radiusAt(R.x,e.u(R),R.y),oe=q>.01?Math.min(0,B-q):0,ae=new fS([x],R,e.normals[x],G,U,t.open(R),oe);this.nodes.push(ae)}else this.nodes[b].vertexIds.push(x);return M.set(x,this.nodes[b]),this.nodes[b]},w=(x,A)=>{const R=this.nodes.indexOf(x),S=this.nodes.indexOf(A);if(R===S||R<0||S<0)return;const b=Math.min(R,S)*65536+Math.max(R,S);if(!_.has(b)&&(_.add(b),!x.hole&&!A.hole&&!this.crossesHole(x,A))){const T=new Bt().subVectors(A.rest,x.rest);this.edges.push({a:x,b:A,rest:T,length:T.length(),cut:!1})}};for(const x of e.triangles){if(x.side*this.anchorBind.x<=0||x.bounds.distanceToPoint(this.anchorBind)>r*1.05)continue;const A=y(x.ids[0]),R=y(x.ids[1]),S=y(x.ids[2]);if(!(A.influence+R.influence+S.influence))continue;const b={tri:x,ka:A,kb:R,kc:S};this.activeTris.push(b),this.triById.set(x.id,b),w(A,R),w(R,S),w(S,A)}for(const{ka:x,kb:A,kc:R}of this.activeTris){const S=this.cross.crossVectors(this.tmp.subVectors(A.rest,x.rest),this.diff.subVectors(R.rest,x.rest)).length();x.restArea+=S,A.restArea+=S,R.restArea+=S}for(const x of[.15,.32,.53,.74,.91]){const A=e.center(-this.anchorBind.x,x,new Bt);let R=1/0,S=0;for(let b=0;b<8;b++){const T=e.project(-this.anchorBind.x,b/8,x);T&&(R=Math.min(R,A.distanceTo(T.bind)),S++)}S>=6&&this.opposite.push({center:A,r:R})}this.updatePoseFrame()}surface;atlas;uniforms;hit;radius;limit;posAttr;normAttr;origNorm;strainAttr;liftAttr;nodes=[];edges=[];activeTris=[];triById=new Map;opposite=[];anchorBind;axisBind;pullBind=new Bt;pending=0;elapsed=0;lastDistance=0;lastTime=performance.now();loadingRate=0;peak=0;tmp=new Bt;diff=new Bt;cross=new Bt;target=new Bt;poseToBind=new Je;bindToPose=new Je;tension=0;held=!0;rupturing=!1;maxDisp=0;crossesHole(e,t){if(!this.uniforms.uDamage.value)return!1;const n=e.rest,s=t.rest,r=Math.ceil(n.distanceTo(s)/8e-4);for(let o=1;o<r;o++)if(this.atlas.open(this.tmp.lerpVectors(n,s,o/r)))return!0;return!1}updatePoseFrame(){const{p:e,ids:t}=this.hit.tri,n=Gd(e[0],e[1],e[2]),r=Gd(this.surface.vertex(t[0]),this.surface.vertex(t[1]),this.surface.vertex(t[2])).clone().transpose();this.poseToBind.multiplyMatrices(n,r),this.bindToPose.copy(this.poseToBind).transpose()}offsetAt(e,t){t.setScalar(0);const n=this.triById.get(e.tri.id);return n&&(t.copy(n.ka.delta).multiplyScalar(e.bary.x).addScaledVector(n.kb.delta,e.bary.y).addScaledVector(n.kc.delta,e.bary.z),t.applyMatrix3(this.bindToPose)),t}pinLocal(e){return this.surface.pose(this.hit,e).add(this.offsetAt(this.hit,this.tmp))}drag(e){this.updatePoseFrame();const t=e.clone().applyMatrix3(this.poseToBind),n=performance.now(),s=Math.max(.001,(n-this.lastTime)/1e3);this.lastTime=n;const r=t.length(),o=Math.max(0,r-this.lastDistance)/(s*this.limit);this.loadingRate+=(o-this.loadingRate)*(1-Math.exp(-s/.05)),this.lastDistance=r,this.tension=r/this.limit;const a=1/Math.sqrt(1+1.35*this.tension*this.tension),l=t.dot(this.axisBind)*a;this.pullBind.copy(t).multiplyScalar(a).addScaledVector(this.axisBind,-l);const c=Math.max(0,l)+.003*pt(0,.015,r)+.36*this.pullBind.length();if(this.pullBind.multiplyScalar(1-.12*wt(this.tension)).addScaledVector(this.axisBind,c).clampLength(0,this.limit*1.25),this.tension<1)return null;const u=pt(.65,7.5,this.loadingRate),h=wt(.18+.65*u+.16*this.peak+.12*wt((this.tension-1)*2)),d=(this.surface.u(this.anchorBind)-.5)*Math.PI*2;return{severity:h,dir:new fe(t.x*Math.cos(d)-t.z*Math.sin(d),t.y)}}release(e){if(this.held&&(this.held=!1,this.elapsed=0,this.rupturing=!!e,!!e)){for(const t of this.nodes)t.failure=.045+.16*wt(Math.abs(t.rest.y-this.anchorBind.y)/e.height)+.022*Ot(Math.floor(t.rest.y*410),e.seed),t.hole=this.atlas.open(t.rest);for(const t of this.edges)t.cut=t.a.hole||t.b.hole||this.crossesHole(t.a,t.b)}}contact(e,t){const n=t.length();if(n<1e-7){t.setScalar(0);return}const s=e.normal,r=Math.min(.0024,.085*n);t.addScaledVector(s,Math.max(0,r-s.dot(t)));const o=pt(2e-4,.005,n),a=this.target.addVectors(e.rest,t),l=e.rest.x,c=this.surface.center(l,a.y,this.diff),u=a.x-c.x,h=a.z-c.z,d=Math.hypot(u,h);if(d>1e-5){const f=Math.atan2(u,h)/(Math.PI*2)+.5,g=this.surface.radiusAt(l,f,a.y),v=g>.01?g+e.rBias+.001*o*wt(e.influence*6):0;if(d<v){const m=v/d;a.x=c.x+u*m,a.z=c.z+h*m}}for(let f=1;f<this.opposite.length;f++){const g=this.opposite[f-1],v=this.opposite[f],m=this.diff.subVectors(v.center,g.center),p=wt(this.tmp.subVectors(a,g.center).dot(m)/Math.max(1e-8,m.lengthSq())),M=this.tmp.addScaledVector(m,-p),_=g.r+(v.r-g.r)*p;M.lengthSq()<_*_&&a.addScaledVector(M,_/Math.max(1e-5,M.length())-1)}t.subVectors(a,e.rest),t.addScaledVector(s,Math.max(0,-s.dot(t)))}simulate(e){for(const n of this.nodes){if(!n.influence)continue;const s=n.load=this.held?1:this.rupturing?1-pt(n.failure-.04,n.failure+.065,e):0,r=380+(260+240*n.influence+1250*n.grip-380)*s,o=24+(8+8*n.influence+26*n.grip)*s;n.force.copy(this.pullBind).multiplyScalar(n.travel*s).sub(n.offset).multiplyScalar(r).addScaledVector(n.velocity,-o)}let t=0;for(const{a:n,b:s,rest:r,length:o,cut:a}of this.edges){const l=a?Math.min(n.load,s.load):1;if(!l)continue;const c=this.diff.subVectors(s.offset,n.offset),u=this.tmp.addVectors(r,c),h=Math.max(1e-5,u.length());o>.001&&(t=Math.max(t,h/o-1));const d=u.multiplyScalar((h-o)/h*(h>o?625:135)).addScaledVector(c,26);n.force.addScaledVector(d,l),s.force.addScaledVector(d,-l)}this.peak+=.14*(wt(t*.4)-this.peak);for(const n of this.nodes){if(!n.influence)continue;const s=n.delta.copy(n.offset).addScaledVector(n.velocity.addScaledVector(n.force,Lr),Lr);this.contact(n,s),s.multiplyScalar(wt(n.influence*12)),n.velocity.subVectors(s,n.offset).divideScalar(Lr),n.offset.copy(s)}}tick(e){this.elapsed+=e;const t=this.rupturing?.68:.48;if(!this.held&&this.elapsed>t+.22)return!1;this.updatePoseFrame();const n=this.pullBind.clone().projectOnPlane(this.axisBind);n.lengthSq()>1e-10?n.normalize():n.set(1,0,0);const s=new Bt().crossVectors(this.axisBind,n).normalize();for(const d of this.nodes){d.along=this.tmp.subVectors(d.rest,this.anchorBind).dot(n)/this.radius;const f=d.influence*(.38+.54*d.influence)*(1+.14*d.along);d.travel=Te.lerp(wt(f),1,d.grip)}for(this.pending+=e;this.pending>=Lr;)this.pending-=Lr,this.simulate(this.elapsed-this.pending);!this.held&&this.elapsed>(this.rupturing?.15:0)&&(this.tension*=Math.exp(-12*e));for(const d of this.nodes){const f=d.along,v=this.tmp.subVectors(d.rest,this.anchorBind).dot(s)/this.radius*9/(.6+Math.abs(f)),m=.5+.38*Math.sin(v)+.12*Math.sin(v*2+.85),p=pt(-.35,.55,f),M=4*d.influence*(1-d.influence)*(1-d.grip)*wt(this.tension);d.crease=(.5-m)*M*(.45+.3*p),d.delta.copy(d.offset).addScaledVector(d.normal,(55e-5+95e-5*p)*M*m),d.area=0,d.renderNormal.setScalar(0)}for(let d=0;d<2;d++){for(const f of this.nodes)f.laplace.setScalar(0),f.weight=0;for(const{a:f,b:g,length:v,cut:m}of this.edges){if(m)continue;const p=1/Math.max(v,1e-4),M=this.diff.subVectors(g.delta,f.delta);f.laplace.addScaledVector(M,p),g.laplace.addScaledVector(M,-p),f.weight+=p,g.weight+=p}for(const f of this.nodes)f.influence&&f.weight&&f.delta.addScaledVector(f.laplace,.45*wt(10*f.influence)*(1-.6*f.grip)/f.weight)}this.maxDisp=0;const r=this.held?1:1-pt(t,t+.22,this.elapsed);for(const d of this.nodes){d.influence&&(this.contact(d,d.delta),d.delta.multiplyScalar(r));const f=d.delta.length();f>this.maxDisp&&(this.maxDisp=f),d.render.addVectors(d.rest,d.delta)}for(const{ka:d,kb:f,kc:g}of this.activeTris){const v=this.cross.crossVectors(this.tmp.subVectors(f.render,d.render),this.diff.subVectors(g.render,d.render)),m=v.length();d.area+=m,f.area+=m,g.area+=m,d.renderNormal.add(v),f.renderNormal.add(v),g.renderNormal.add(v)}const o=this.posAttr.array,a=this.normAttr.array,l=this.strainAttr.array,c=this.liftAttr.array,u=pt(4e-4,.01,this.maxDisp);for(const d of this.nodes){const f=d.delta.length();d.extension=d.restArea>1e-10?wt(1-d.restArea/Math.max(1e-10,d.area))*wt(d.influence*6)*u:0;const g=wt(d.influence*4)*r*u;d.renderNormal.lengthSq()>1e-12?(d.renderNormal.normalize(),d.renderNormal.dot(d.normal)<0&&d.renderNormal.negate()):d.renderNormal.copy(d.normal);for(const v of d.vertexIds){const m=v*3;o[m]=d.render.x,o[m+1]=d.render.y,o[m+2]=d.render.z;const p=this.tmp.set(this.origNorm[m],this.origNorm[m+1],this.origNorm[m+2]).lerp(d.renderNormal,g).normalize();a[m]=p.x,a[m+1]=p.y,a[m+2]=p.z;const M=v*2;l[M]=d.extension*r,l[M+1]=d.crease*r,c[v]=f}}this.posAttr.needsUpdate=!0,this.normAttr.needsUpdate=!0,this.strainAttr.needsUpdate=!0,this.liftAttr.needsUpdate=!0,this.uniforms.uGrip.value.set(this.anchorBind.x,this.anchorBind.y,this.anchorBind.z,this.maxDisp>15e-5?this.radius:0);const h=this.triById.get(this.hit.tri.id);return h?this.uniforms.uTravel.value.copy(h.ka.delta).multiplyScalar(this.hit.bary.x).addScaledVector(h.kb.delta,this.hit.bary.y).addScaledVector(h.kc.delta,this.hit.bary.z):this.uniforms.uTravel.value.setScalar(0),!0}dispose(){const e=this.posAttr.array,t=this.normAttr.array,n=this.strainAttr.array,s=this.liftAttr.array;for(const r of this.nodes)for(const o of r.vertexIds){const a=o*3;e[a]=this.surface.rest[o].x,e[a+1]=this.surface.rest[o].y,e[a+2]=this.surface.rest[o].z,t[a]=this.origNorm[a],t[a+1]=this.origNorm[a+1],t[a+2]=this.origNorm[a+2];const l=o*2;n[l]=0,n[l+1]=0,s[o]=0}this.posAttr.needsUpdate=!0,this.normAttr.needsUpdate=!0,this.strainAttr.needsUpdate=!0,this.liftAttr.needsUpdate=!0,this.uniforms.uGrip.value.setScalar(0),this.uniforms.uTravel.value.setScalar(0)}}const Xt=P;function zl(i,e,t){return lr(t,e.tri.ids.map(n=>i.getVertexPosition(n,new Xt)),e.bary)}const Wd=new WeakMap;function mS(i,e){if(!i.visible||!["foot_l","foot_r"].some(I=>e.ray.distanceSqToPoint(new Xt().setFromMatrixPosition(i.skeleton.getBoneByName(I).matrixWorld))<.32**2)||!e.layers.test(i.layers))return null;const{origin:t,direction:n}=e.ray,s=(Math.abs(n.y)<.9?new Xt(0,1,0):new Xt(1,0,0)).cross(n).normalize(),r=new Xt().crossVectors(n,s),o=i.geometry,a=o.index,{aRestPos:l,aRestNormal:c,uv:u}=o.attributes;let h=Wd.get(o);h||(h={xyz:new Float64Array(3*l.count),seen:new Uint8Array(l.count)},Wd.set(o,h));const{xyz:d,seen:f}=h,g=new Xt;f.fill(0);function v(I){const O=a.getX(I),F=O*3;return f[O]||(i.getVertexPosition(O,g).applyMatrix4(i.matrixWorld).sub(t),d[F]=g.dot(s),d[F+1]=g.dot(r),d[F+2]=g.dot(n),f[O]=1),F}const{start:m,count:p}=o.drawRange,M=Math.min(a.count,m+p),_=i.material.side,y=new Xt;let w=-1,x=e.far;for(let I=m;I<M;I+=3){const O=v(I),F=v(I+1),G=v(I+2),U=d[F]*d[G+1]-d[F+1]*d[G],z=d[G]*d[O+1]-d[G+1]*d[O],B=d[O]*d[F+1]-d[O+1]*d[F],q=U+z+B;if(Math.abs(q)<1e-16||_===qn&&q>0||_===cn&&q<0)continue;const oe=U/q,ae=z/q,ne=B/q;if(Math.min(oe,ae,ne)<-1e-7)continue;const J=oe*d[O+2]+ae*d[F+2]+ne*d[G+2];J<e.near||J>=x||(w=I,x=J,y.set(Math.max(0,oe),Math.max(0,ae),Math.max(0,ne)))}if(w<0)return null;y.divideScalar(y.x+y.y+y.z);const A=[a.getX(w),a.getX(w+1),a.getX(w+2)],R=A.map(I=>new Xt().fromBufferAttribute(l,I)),S=new fe;if(u)for(let I=0;I<3;I++){const O=y.getComponent(I);S.x+=u.getX(A[I])*O,S.y+=u.getY(A[I])*O}const b=lr(new Xt,R,y),T=lr(new Xt,A.map(I=>new Xt().fromBufferAttribute(c,I)),y).normalize(),D=w/3;return{foot:!0,tri:{ids:A,p:R,id:D,side:Math.sign(b.x),bounds:new hn().setFromPoints(R)},bary:y,bind:b,anchorRest:b,normalRest:T,pointWorld:e.ray.at(x,g),uv:S,faceIndex:D}}function gS(i,e){const t=i.clone().sub(e.anchor.bind);return i.x*e.anchor.bind.x>0&&t.lengthSq()+3*t.dot(e.normal)**2<e.radius**2}class vS{constructor(e,t,n,s,r){this.mesh=e,this.hit=t,this.u=n;const{aRestPos:o,aRestNormal:a}=e.geometry.attributes;this.limit=r*s/.175,this.radius=.061*s/.175;const l=new Xt,c=new Xt;for(let u=0;u<o.count;u++){l.fromBufferAttribute(o,u);const h=s-l.y;if(l.x*t.bind.x<=0||h<.001)continue;l.sub(t.bind);const d=l.length()/this.radius;if(d>=1)continue;c.fromBufferAttribute(a,u);const f=pt(-.25,.55,c.dot(t.normalRest)),g=pt(.001,.033,h),v=(1-d*d)**3*g*f/(1+5*d*d);if(v<1e-6)continue;const m=l.clone().multiplyScalar(-v*(6/(1-d*d)+10/(1+5*d*d))/this.radius**2),p=(h-.001)/.032;p<1&&(m.y-=6*p*(1-p)/.032*v/g),this.nodes.push({i:u,weight:v,gradient:m})}}mesh;hit;u;held=!0;tension=0;maxDisp=0;maxLift=0;maxStrain=0;offset=new Xt;target=new Xt;velocity=new Xt;nodes=[];radius;limit;drag(e){const{skinIndex:t,skinWeight:n}=this.mesh.geometry.attributes,{skeleton:s,bindMatrixInverse:r,bindMatrix:o}=this.mesh,a=new Fe,l=new Fe;l.elements.fill(0),this.hit.tri.ids.forEach((d,f)=>{for(let g=0;g<4;g++){const v=this.hit.bary.getComponent(f)*n.getComponent(d,g);if(!v)continue;const m=t.getComponent(d,g);a.multiplyMatrices(s.bones[m].matrixWorld,s.boneInverses[m]);for(let p=0;p<16;p++)l.elements[p]+=v*a.elements[p]}}),l.premultiply(r).multiply(o);const c=e.clone().applyMatrix3(new Je().setFromMatrix4(l).invert());this.tension=c.length()/this.limit;const u=this.hit.normalRest,h=c.dot(u);return this.target.copy(c).addScaledVector(u,-h).multiplyScalar(.48),this.target.addScaledVector(u,.62*c.length()+.23*Math.max(0,h)).multiplyScalar(1/Math.sqrt(1+.76*this.tension**2)),this.tension>=1}tear(e){return{foot:!0,anchor:this.hit,normal:this.hit.normalRest,seed:e,radius:this.radius*(.305+.045*Math.min(1,this.tension-1))}}release(){this.held=!1,this.target.setScalar(0),this.tension=0}tick(e){const t=this.held?54:32,n=this.offset.clone().sub(this.target),s=this.velocity.clone().addScaledVector(n,t).multiplyScalar(e);return this.velocity.addScaledVector(s,-t).multiplyScalar(Math.exp(-t*e)),this.offset.copy(n).add(s).multiplyScalar(Math.exp(-t*e)).add(this.target),!this.held&&this.offset.lengthSq()<1e-9&&this.velocity.lengthSq()<1e-5?!1:(this.write(),!0)}write(){const{position:e,normal:t,aRestPos:n,aRestNormal:s,aStrain:r,aLift:o}=this.mesh.geometry.attributes,a=new Xt,l=new Xt,c=new Xt;this.maxDisp=this.maxLift=this.maxStrain=0;for(const{i:u,weight:h,gradient:d}of this.nodes){a.fromBufferAttribute(n,u),l.fromBufferAttribute(s,u),c.copy(this.offset).multiplyScalar(h);const f=Math.max(0,c.dot(l));c.addScaledVector(l,f-c.dot(l)),a.add(c),e.setXYZ(u,a.x,a.y,a.z),this.maxDisp=Math.max(this.maxDisp,c.length()),a.copy(l).multiplyScalar(Math.max(.28,1+d.dot(this.offset))).addScaledVector(d,-this.offset.dot(l)).normalize(),t.setXYZ(u,a.x,a.y,a.z),o.setX(u,f),r.setXY(u,Math.min(1,c.length()/this.limit*1.45+.38*d.length()*this.offset.length()),Te.clamp(d.dot(this.offset)*.36,-.45,.45)),this.maxLift=Math.max(this.maxLift,o.getX(u)),this.maxStrain=Math.max(this.maxStrain,r.getX(u))}e.needsUpdate=t.needsUpdate=o.needsUpdate=r.needsUpdate=!0,this.u.uGrip.value.set(...this.hit.bind.toArray(),this.maxDisp?this.radius:0),this.u.uTravel.value.copy(this.offset)}dispose(){this.offset.setScalar(0),this.write(),this.u.uGrip.value.setScalar(0)}}const Vn=P;function Uh(i,e,t){const n=i.uHemOffset.value,s=i.uHemGrip.value,r=e*s.y>0?1-pt(0,.34,Math.abs(Nh(t-s.x))):0;return i.uHemTop.value+(e<0?n.x:n.y)+s.z*r}function Oh(i){return .028+.026*pt(0,.16,i)+.02*pt(.12,.45,i)}function fp(i,e){const t=Math.max(0,i-e);return Math.min(i,e)-Te.lerp(.12,Oh(t),pt(0,.22,t))}function pp(i,e,t){if(t<0||t===e)return i;if(i>=t)return e+(i-t);const n=fp(e,t);if(i<=n)return i;const s=(i-n)/(t-n);return e>t?i+(e-t)*s*s:n+(e-n)*s}function yS(i,e,t){if(t<0||t===e)return i;if(i>=e)return t+(i-e);const n=fp(e,t);if(i<=n)return i;const s=t-n,r=i-n;return e<=t?n+r*s/(e-n):n+2*r/(1+Math.sqrt(1+4*(e-t)*r/(s*s)))}function mp(i,e,t){return e-t<=.004||i>t?0:pt(.004,.065,e-t)*(1-pt(.58,1,(t-i)/Oh(e-t)))}function Ra(i,e,t,n=!1){const s=e.uHemTop.value;if(!s)return t;const r=t.bind,o=i.u(r),a=Uh(e,r.x,o),l=yS(r.y,s,a);return l>a||n&&(a-l<.002||mp(l,s,a)>.45)?null:l===r.y?t:i.project(r.x,o,l)}function _S(i){return new en({uniforms:{heightPx:{value:1},age:i.uKnitBreak,visibility:i.uDamage,key:i.uSilkKeyDirView,style:i.uHosieryStyle,sheen:i.uHosierySheen,dyeScale:i.uHosieryDye,yarnColor:i.uHosieryColor,originalLight:i.uOriginalLight,glossScale:i.uGlossScale},transparent:!0,side:In,depthWrite:!1,forceSinglePass:!0,vertexShader:`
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
      }`})}class xS{constructor(e,t,n,s){this.surface=e,this.uniforms=t;const r=_S(t);this.object=new Ht(this.geometry,r),this.object.name="TornYarn",this.object.frustumCulled=!1,this.object.renderOrder=5,this.object.onBeforeRender=h=>{r.uniforms.heightPx.value=h.getDrawingBufferSize(this.height).y};for(const h of n)this.build(h,n,s&&h===n[n.length-1]);const o=[],a=[],l=[],c=[];let u=0;for(const{path:h,fresh:d}of this.paths)for(let f=0;f<h.length;f++){const g=h[f];for(let v=0;v<2;v++){for(let p=0;p<2;p++)l.push(g.thickness,g.clearance,d?g.delay:-2,g.brightness),c.push(p,v*2-1);const m=u+v*2;f>0&&(v?o:a).push(m-4,m,m-3,m-3,m,m+1)}u+=4}this.geometry.setAttribute("yarn",new at(l,4)),this.geometry.setAttribute("ribbon",new at(c,2)),this.geometry.setIndex(a.concat(o)),this.fullIndex=this.geometry.index.clone();for(const h of["position","normal","travel","strandDirection"])this.geometry.setAttribute(h,new Tt(new Float32Array(u*3),3).setUsage(tr));e.mesh.add(this.object)}surface;uniforms;paths=[];geometry=new $t;object;tmp=new Vn;kick=new Vn;tangent=new Vn;join=new Vn;height=new fe;lastTop=0;lastOffset=new fe;lastGrip=new tt;fullIndex;hiddenRoots=0;bridges=0;ends=0;get strands(){return this.paths.length}build(e,t,n){const{side:s,u:r,circumference:o,seed:a}=e,l=(d,f)=>this.surface.project(s,r+d/o,e.anchor.bind.y+f),c=d=>t.some(f=>f!==e&&f.contains(d.bind,this.surface.u(d.bind))),u=(d,f="lip")=>{d.length>1&&this.paths.push({path:d,fresh:n,kind:f})};for(const d of[-1,1]){let f=[];for(let g=0;g<=152;g++){const v=Math.sin(Math.PI*(g/152-.5)),m=e.tip(v)*v,p=l(e.border(m,d),m);if(!p||c(p)){u(f),f=[];continue}const M=.36+.32*Math.sin(221*m+e.phase*d)+.32*Ot(Math.floor(g/3),d+a),_=1-pt(.58,.96,Math.abs(v));f.push({sample:p,thickness:(8e-5+56e-5*M*M)*(.18+.82*_),clearance:48e-5+85e-5*M,delay:.17+.63*Math.abs(v)+.13*M,brightness:.72+.27*M,recoil:.004*M,t:0,point:new Vn,contact:new Vn,normal:new Vn})}u(f)}const h=(d,f,g,v,m,p,M,_)=>{const y=Ot(d,a+21),w=Ot(d,a+43),x=_?1:Math.min(.49,(.002+.022*y*y)/Math.max(.004,Math.abs(v-f))),A=_?28:18,R=Math.sign(v-f),S=[];for(let b=0;b<=A;b++){const T=b/A,D=_?4*T*(1-T):T*T,N=Math.sin(T*(5+7*w)+d)*D,I=_?.25+.65*y:1;let O=f+(v-f)*x*T,F=g+(m-g)*x*T-D*(6e-4+.005*w)*I+.0013*N*I;if(!_){const U=Math.max(0,(T-.54)/.46),z=U*(2.4+2.7*y);O-=R*T*T*T*(.001+.004*w+.0012*N),F+=D*(w-.38)*.016,O+=R*.0024*U*Math.sin(z),F+=(w>.5?1:-1)*.0016*U*(1-Math.cos(z))}const G=l(O,F);if(!G)return;if((!b||_&&b===A)&&c(G)){this.hiddenRoots++;return}S.push({sample:G,thickness:(75e-6+105e-6*w)*(_?1:1-.83*T),clearance:36e-5+D*(55e-5+.0019*y),delay:M,brightness:.56+.36*w,recoil:_?D*.007:0,join:_?void 0:p,t:T,point:new Vn,contact:new Vn,normal:new Vn})}_?this.bridges++:this.ends++,u(S,_?"bridge":"end")};for(let d=0;d<59;d++){const f=d>=48;if(f?d!==50&&d!==51&&d!==55&&Ot(d,a+307)>.86-.64*e.strength:Ot(Math.floor(d/2),a+211)>.46+.5*e.strength)continue;const g=Ot(d,a+73),v=Ot(d,a+4),m=Ot(Math.floor(d/4),a+12),p=(Math.floor(d/4)+.16+.62*m+.052*(d%4)+.038*g)/12,M=f?d%5===0?.98*(g-.5):(d%2===0?1:-1)*(.62+.34*g):-.96+1.92*p,_=e.tip(M)*M,y=Te.clamp(_+(v-.5)*.011+e.lean*.025,-.98*e.lower,.98*e.upper),w=e.border(_,-1),x=e.border(y,1),A=.31+.38*g,R=l(w+(x-w)*A,_+(y-_)*A);if(!R)continue;const S=.1+.56*Math.abs(M)+.3*v;h(d,w,_,x,y,R,S,f),f||h(d+127,x,y,w,_,R,S,!1)}}refit(){const{uHemTop:e,uHemOffset:t,uHemGrip:n}=this.uniforms;if(this.lastTop===e.value&&this.lastOffset.equals(t.value)&&this.lastGrip.equals(n.value))return;this.lastTop=e.value,this.lastOffset.copy(t.value),this.lastGrip.copy(n.value);const s=this.geometry.index;let r=0,o=0;for(const{path:a,kind:l}of this.paths){for(const u of a)u.worn=Ra(this.surface,this.uniforms,u.sample,!0);let c=l!=="bridge"||a.every(u=>u.worn);for(let u=1;u<a.length;u++,r+=6)if(l==="end"&&!a[u-1].worn&&(c=!1),!(!c||!a[u-1].worn||!a[u].worn))for(let h=0;h<6;h++){const d=this.fullIndex.getX(r+h);s.setX(o,d),s.setX(o+this.fullIndex.count/2,d+2),o++}}s.array.copyWithin(o,this.fullIndex.count/2,this.fullIndex.count/2+o),s.needsUpdate=!0,this.geometry.setDrawRange(0,o*2)}update(e){this.refit();const{position:t,normal:n,travel:s,strandDirection:r}=this.geometry.attributes;let o=0;for(const{path:a,fresh:l}of this.paths){for(const c of a){const u=c.worn??c.sample;this.surface.pose(u,c.contact,c.normal),c.point.copy(c.contact),e&&c.point.add(e.offsetAt(u,this.tmp))}if(l&&a[0].join){const c=Ra(this.surface,this.uniforms,a[0].join,!0)??a[0].worn??a[0].sample;this.surface.pose(c,this.join),e&&this.join.add(e.offsetAt(c,this.tmp))}for(let c=0;c<a.length;c++){const u=a[c],h=u.point,d=u.normal,f=this.tangent.subVectors(a[Math.min(c+1,a.length-1)].point,a[Math.max(0,c-1)].point).normalize();f.lengthSq()||f.set(0,1,0);const g=this.tmp.subVectors(a[Math.min(c+1,a.length-1)].contact,a[Math.max(0,c-1)].contact).normalize();g.lengthSq()||g.copy(f);const v=this.kick.copy(d).multiplyScalar(u.recoil);l&&u.join&&v.lerpVectors(a[0].point,this.join,u.t).sub(h).addScaledVector(d,u.t*.004);for(let m=0;m<4;m++,o++){const p=m<2?u.contact:h,M=m<2?g:f;t.setXYZ(o,p.x,p.y,p.z),n.setXYZ(o,d.x,d.y,d.z),r.setXYZ(o,M.x,M.y,M.z),m<2?s.setXYZ(o,h.x-u.contact.x,h.y-u.contact.y,h.z-u.contact.z):s.setXYZ(o,v.x,v.y,v.z)}}}t.needsUpdate=n.needsUpdate=s.needsUpdate=r.needsUpdate=!0}rootError(){const e=this.geometry.attributes.position;let t=0,n=0;const s=new Vn,r=new Vn;for(const{path:o}of this.paths){const{tri:a,bary:l}=o[0].worn??o[0].sample;r.setScalar(0),a.ids.forEach((c,u)=>r.addScaledVector(this.surface.mesh.getVertexPosition(c,s),l.getComponent(u))),n=Math.max(n,r.distanceTo(s.fromBufferAttribute(e,t+2))),t+=4*o.length}return n}dispose(){this.object.removeFromParent(),this.geometry.dispose(),this.object.material.dispose()}}const qo=5e-4,MS={influenceRadius:.112,tearThreshold:.068,healDuration:.85,sheerFacing:.76,sheerGrazing:.97,detailNormal:null,detailTile:[42,52],bottom:.09,span:1,kneeY:.52,ankleY:.195,hemTop:.635,originalLight:!1},Vl=i=>i<0?-1:1,Gl=i=>i<0?0:1,Ir=.028;class SS extends dS{constructor(e,t){super(e),this.knit=t}knit;at=new P;axis=new P;cut(e,t){return e.y===t?super.open(e):(this.at.subVectors(e,this.surface.center(e.x,e.y,this.axis)),super.open(this.at.add(this.surface.center(e.x,t,this.axis))))}open(e){const t=this.knit(),n=t.uHemTop.value;if(!n)return super.open(e);const s=Uh(t,e.x,this.surface.u(e));if(e.y>s)return!1;const r=pp(e.y,n,s);return this.cut(e,r)?mp(e.y,n,s)<.5?!0:this.cut(e,Math.max(s-Oh(n-s),r-Math.min(.12,.65*(n-s)))):!1}}function Xd(i,e,t){return t===0?i.getX(e):t===1?i.getY(e):t===2?i.getZ(e):i.getW(e)}function bS(i){const e=i.getIndex();if(!e)return i;const t=$s(i.getAttribute("position")),n=$s(i.getAttribute("normal")),s=i.getAttribute("skinIndex"),r=i.getAttribute("skinWeight"),o=[],a=new Map;for(const x of Object.keys(i.attributes))x==="position"||x==="normal"||x==="skinIndex"||x==="skinWeight"||(o.push(x),a.set(x,$s(i.getAttribute(x))));const l=t.count,c=Array.from(t.array),u=Array.from(n.array),h=[],d=[];if(s&&r)for(let x=0;x<l;x++)for(let A=0;A<4;A++)h.push(Math.round(Xd(s,x,A))),d.push(Xd(r,x,A));const f=new Map;for(const x of o)f.set(x,Array.from(a.get(x).array));const g=new Map;let v=l;const m=(x,A)=>{const R=new Map;for(const T of[x,A])for(let D=0;D<4;D++){const N=d[T*4+D]*.5;if(N<=0)continue;const I=h[T*4+D];R.set(I,(R.get(I)??0)+N)}const S=[...R.entries()].sort((T,D)=>D[1]-T[1]).slice(0,4),b=S.reduce((T,D)=>T+D[1],0)||1;for(let T=0;T<4;T++)h.push(S[T]?.[0]??0),d.push((S[T]?.[1]??0)/b)},p=(x,A)=>{const R=Math.min(x,A),S=Math.max(x,A),b=R*65536+S,T=g.get(b);if(T!==void 0)return T;const D=v++;g.set(b,D),c.push((c[x*3]+c[A*3])*.5,(c[x*3+1]+c[A*3+1])*.5,(c[x*3+2]+c[A*3+2])*.5);const N=u[x*3]+u[A*3],I=u[x*3+1]+u[A*3+1],O=u[x*3+2]+u[A*3+2],F=Math.hypot(N,I,O)||1;u.push(N/F,I/F,O/F),s&&r&&m(x,A);for(const G of o){const U=a.get(G),z=f.get(G),B=U.itemSize;for(let q=0;q<B;q++)z.push((z[x*B+q]+z[A*B+q])*.5)}return D},M=e.count/3,_=new Uint32Array(M*12);let y=0;for(let x=0;x<M;x++){const A=e.getX(x*3),R=e.getX(x*3+1),S=e.getX(x*3+2),b=p(A,R),T=p(R,S),D=p(S,A);_[y++]=A,_[y++]=b,_[y++]=D,_[y++]=b,_[y++]=R,_[y++]=T,_[y++]=D,_[y++]=T,_[y++]=S,_[y++]=b,_[y++]=T,_[y++]=D}const w=new $t;w.setIndex(new Tt(_,1)),w.setAttribute("position",new at(c,3).setUsage(tr)),w.setAttribute("normal",new at(u,3).setUsage(tr)),s&&r&&(w.setAttribute("skinIndex",new Ts(h,4)),w.setAttribute("skinWeight",new at(d,4)));for(const x of o){const A=a.get(x);w.setAttribute(x,new at(f.get(x),A.itemSize))}return w.computeBoundingBox(),w.computeBoundingSphere(),w}function $s(i){if(!i.isInterleavedBufferAttribute)return i;const e=i.count,t=i.itemSize,n=new Float32Array(e*t);for(let s=0;s<e;s++){const r=s*t;t>0&&(n[r]=i.getX(s)),t>1&&(n[r+1]=i.getY(s)),t>2&&(n[r+2]=i.getZ(s)),t>3&&(n[r+3]=i.getW(s))}return new Tt(n,t,i.normalized)}function jd(i,e){const t=i.length/3,n=new Map,s=new Array(t);for(let o=0;o<t;o++){const a=o*3,l=`${Math.round(i[a]*2e3)},${Math.round(i[a+1]*2e3)},${Math.round(i[a+2]*2e3)}`;s[o]=l;const c=n.get(l);c?(c[0]+=e[a],c[1]+=e[a+1],c[2]+=e[a+2]):n.set(l,[e[a],e[a+1],e[a+2]])}const r=new Float32Array(i.length);for(let o=0;o<t;o++){const a=n.get(s[o]),l=Math.hypot(a[0],a[1],a[2])||1,c=o*3;r[c]=a[0]/l,r[c+1]=a[1]/l,r[c+2]=a[2]/l}return r}function wS(i){const t=document.createElement("canvas");t.width=t.height=512;const n=t.getContext("2d"),s=i>>16&255,r=i>>8&255,o=i&255;n.fillStyle=`rgb(${s},${r},${o})`,n.fillRect(0,0,512,512);let a=(Math.imul(i>>>0,2654435761)^2654435769)>>>0||1;const l=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296);for(let u=0;u<420;u++){const h=l()*512,d=l()*512,f=10+l()*l()*54,g=l()>.45,v=.02+l()*.035,m=g?Math.min(255,s+18):Math.max(0,s-14),p=g?Math.max(0,r-4):Math.max(0,r-12),M=Math.max(0,o-8),_=n.createRadialGradient(h,d,0,h,d,f);_.addColorStop(0,`rgba(${m},${p},${M},${v})`),_.addColorStop(1,`rgba(${m},${p},${M},0)`),n.fillStyle=_,n.beginPath(),n.arc(h,d,f,0,Math.PI*2),n.fill()}const c=new Hc(t);return c.colorSpace=kt,c.wrapS=c.wrapT=Un,c.needsUpdate=!0,c}function qd(i,e){const t=i.attributes.aRestPos,n=i.index,s=[],r=[],o=[],a=new Map;function l(f,g,v){const m=Math.min(f,g)*t.count+Math.max(f,g);let p=a.get(m);if(p!==void 0)return p;const M=(v-t.getY(f))/(t.getY(g)-t.getY(f));return p=t.count+o.length,o.push({i:p,source:new Map([[f,1-M],[g,M]])}),a.set(m,p),p}for(let f=0;f<n.count;f+=3){const g=e[t.getX(n.getX(f))>0?0:1],v=[];for(let m=0;m<3;m++){const p=n.getX(f+m),M=n.getX(f+(m+1)%3);t.getY(p)>=g&&v.push(p),(t.getY(p)-g)*(t.getY(M)-g)<0&&v.push(l(p,M,g))}for(let m=2;m<v.length;m++)s.push(v[0],v[m-1],v[m]),r.push(f/3)}const c=new $t().setIndex(s),u=[];for(const[f,g]of Object.entries(i.attributes)){const v=g,m=v.itemSize,p=f==="skinIndex"?new Ts((t.count+o.length)*m,m):new at((t.count+o.length)*m,m);c.setAttribute(f,p);let M=-1;const _=()=>{if(M!==v.version){if(M=v.version,p.array.set(v.array),f!=="skinIndex"&&f!=="skinWeight")for(const{i:y,source:w}of o)for(let x=0;x<m;x++){let A=0;for(const[R,S]of w)A+=S*v.getComponent(R,x);p.setComponent(y,x,A)}p.needsUpdate=!0}};_(),u.push(_)}const{skinIndex:h,skinWeight:d}=c.attributes;for(const{i:f,source:g}of o){const v=new Map;for(const[M,_]of g)for(let y=0;y<4;y++){const w=h.getComponent(M,y);v.set(w,(v.get(w)??0)+d.getComponent(M,y)*_)}const m=[...v].sort((M,_)=>_[1]-M[1]).slice(0,4),p=m.reduce((M,[,_])=>M+_,0);m.forEach(([M,_],y)=>{h.setComponent(f,y,M),d.setComponent(f,y,_/p)})}return{g:c,edge:o,faceMap:r,sync:()=>u.forEach(f=>f())}}class TS{mesh;geometry;material;options;uniforms;restPos;restNorm;origNorm;rawGeo;rawRestPos;rawRestNorm;positionAttr;normalAttr;strainAttr;liftAttr;indexAttr;vertexCount;underlay=null;underlayGeo=null;underlayPbrMat;underlayToonMat;skinMap;boundMaterials=new Set;variant=!1;gloss=an.original.defaultGloss;hemDrag=null;settling=null;pullState=null;onAudioEvent;onPullState;seedCounter=0;surface;atlas;tears=[];history=[];redoStack=[];footTears=[];footDamage=new f1;footPatch;patch=null;yarn=null;preset="original";config=jc.original;nativeGloss=an.original.defaultGloss;glossOverride;repairTime=0;healInProgress=!1;tornThisDrag=!1;constructor(e,t,n=14268841){this.mesh=e,this.rawGeo=e.geometry;const s=$s(this.rawGeo.getAttribute("position")),r=$s(this.rawGeo.getAttribute("normal"));this.rawRestPos=new Float32Array(s.array),this.rawRestNorm=jd(this.rawRestPos,r.array),this.geometry=bS(this.rawGeo),this.mesh.geometry=this.geometry,this.material=e.material,this.options={...MS,...t??{}},this.positionAttr=this.geometry.getAttribute("position"),this.normalAttr=this.geometry.getAttribute("normal"),this.indexAttr=this.geometry.getIndex(),this.vertexCount=this.positionAttr.count,this.restPos=new Float32Array(this.positionAttr.array.length),this.restPos.set(this.positionAttr.array),this.origNorm=new Float32Array(this.normalAttr.array.length),this.origNorm.set(this.normalAttr.array),this.restNorm=jd(this.restPos,this.origNorm),this.strainAttr=new Tt(new Float32Array(this.vertexCount*2),2).setUsage(tr),this.liftAttr=new Tt(new Float32Array(this.vertexCount),1).setUsage(tr),this.geometry.setAttribute("aStrain",this.strainAttr),this.geometry.setAttribute("aLift",this.liftAttr),this.surface=new s1(e,this.restPos,this.restNorm,this.options.bottom,this.options.span),this.geometry.setAttribute("aBoundaryPin",new Tt(this.surface.boundaryPin,1)),this.atlas=new SS(this.surface,()=>this.uniforms),this.uniforms=d1(this.atlas,this.options,n),this.uniforms.uSheer.value.set(this.options.sheerFacing,this.options.sheerGrazing),this.options.detailNormal&&(this.uniforms.uDetailNormal.value=this.options.detailNormal,this.uniforms.uHasDetailNormal.value=1),this.options.detailTile&&this.uniforms.uDetailTile.value.set(this.options.detailTile[0],this.options.detailTile[1]),this.geometry.setAttribute("aRestPos",new Tt(new Float32Array(this.restPos),3)),this.geometry.setAttribute("aRestNormal",new Tt(new Float32Array(this.restNorm),3)),this.skinMap=wS(n),this.underlayPbrMat=new xi({name:"StockingSkinUnderlayPBR",color:16777215,map:this.skinMap,roughness:.56,metalness:0,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}),$c(this.underlayPbrMat,this.uniforms),this.underlayToonMat=new Bf({name:"StockingSkinUnderlayToon",color:16777215,map:this.skinMap,gradientMap:Qf("skin"),polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2}),this.underlayToonMat.toneMapped=!1,ep(this.underlayToonMat,"skin"),$c(this.underlayToonMat,this.uniforms),e.frustumCulled=!1,e.castShadow=!0,e.receiveShadow=!1,e.renderOrder=2,this.applyToMaterial(this.material)}sock;sockMaterials=new Map;ankleLayers=[];ankleVariants=new Map;footMaterials=[];get backing(){return this.underlay}get skinTexture(){return this.skinMap}registerSkin(...e){this.footMaterials.push(...e)}setVisible(e){!e&&this.mesh.visible&&this.stopPatch(),this.mesh.visible=e,this.backing.castShadow=!e}ankleCut=[0,0];setAnkleCut(e,t=[]){const n=[t[0]?e??0:0,t[1]?e??0:0];if(!(n[0]===this.ankleCut[0]&&n[1]===this.ankleCut[1])&&(this.ankleCut=n,this.ankleLayers=[],!!this.underlayGeo)){if(e!==null&&t.some(Boolean)){const s=n.join(",");let r=this.ankleVariants.get(s);if(!r)r=[qd(this.geometry,n),qd(this.underlayGeo,n)],this.ankleVariants.set(s,r);else for(const o of r)o.sync();this.ankleLayers=r}this.mesh.geometry=this.ankleLayers[0]?.g??this.geometry,this.backing.geometry=this.ankleLayers[1]?.g??this.underlayGeo}}sockMaterial(e){const t=this.sockMaterials.get(e);if(t)return t;const n=e.clone(),s=e.onBeforeCompile,r=e.customProgramCacheKey;return n.customProgramCacheKey=()=>r.call(e)+"|sock",n.onBeforeCompile=(o,a)=>{s.call(e,o,a),o.vertexShader=`attribute vec2 aKnit; varying vec2 vKnit;
`+o.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vKnit=aKnit;`),o.fragmentShader=`varying vec2 vKnit;
`+o.fragmentShader.replace("vec2 chart=HoseChart(vRestPos);",`vec2 chart=HoseChart(vRestPos);
          float bend=1.-smoothstep(uFootCut-.044,uFootCut-.009,vRestPos.y);
          vec2 shift=vKnit-chart;
          chart+=bend*vec2(shift.x-round(shift.x),shift.y);`).replace("vec2 dUv = vSilkUv * uDetailTile;",`vec2 dUv = mix(vSilkUv*uDetailTile,
          vKnit*vec2(10.,11.),1.-smoothstep(uFootCut-.04,uFootCut,vRestPos.y));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          if(uHosieryStyle.y==1.) roughnessFactor=max(roughnessFactor,.78*bend);`).replace("#include <normal_fragment_maps>",`vec3 knitBaseNormal=normal;
          #include <normal_fragment_maps>
          normal=normalize(mix(normal,knitBaseNormal,bend));`).replace("vec3 up = viewMatrix[1].xyz;",`vec3 wale = (py*dx.x-px*dy.x)*sign(dx.x*dy.y-dy.x*dx.y);
          vec3 up=mix(viewMatrix[1].xyz,normalize(wale+vec3(1e-9)),bend);`),o.uniforms.uFootCut={value:this.footCut},o.fragmentShader=`uniform float uFootCut;
`+o.fragmentShader,this.footDamage.apply(o)},this.sockMaterials.set(e,n),n}footCut=0;createSock(e,t){this.footCut=t;const{position:n,normal:s}=e.attributes;e.setAttribute("aRestPos",n.clone()),e.setAttribute("aRestNormal",s.clone());for(const o of["aStrain","aLift","aBoundaryPin"]){const a=o==="aStrain"?2:1;e.setAttribute(o,new Tt(new Float32Array(n.count*a),a))}for(const o of this.boundMaterials)this.sockMaterial(o);const r=new ns(e,this.sockMaterial(this.mesh.material));return this.sock=r,r.name="FootStockings",r.castShadow=!0,r.renderOrder=this.mesh.renderOrder,r}applyToMaterial(e){if(!this.boundMaterials.has(e)){if(this.boundMaterials.add(e),e.transparent=!0,e.depthWrite=!0,e.alphaTest=0,e.side=In,e.isMeshStandardMaterial){const t=e;t.roughness=Math.max(t.roughness??.8,.78),t.envMapIntensity=Math.min(t.envMapIntensity??.22,.22)}A1(e,this.uniforms),e.needsUpdate=!0}}get hosieryConfig(){return{...this.config}}get hosieryPreset(){return this.preset}setHosieryPreset(e){if(!Object.hasOwn(an,e))throw new RangeError("未知丝袜质感 "+e);this.config=jc[e],this.preset=e,this.glossOverride=void 0;const t=an[e];this.applyHosiery({...t,pattern:t.pattern<=4?t.pattern:0,cuff:t.pattern>4?t.pattern-4:0})}setHosieryConfig(e){const t=sp({...this.config,...e}),n=r1(t);this.config=t,this.preset=n.calibrated?"original":"custom",this.applyHosiery(n)}applyHosiery(e){const t=this.config.length==="ankle",{ankleY:n,kneeY:s}=this.options,r=t?n+.32*(s-n):e.hemTop?this.options.hemTop:0;this.uniforms.uCotton.value=+(this.config.finish==="cotton"),this.hemTop!==r&&(this.stopPatch(),this.resetHems()),this.uniforms.uHosieryStyle.value.fromArray(e.style),this.uniforms.uHosierySheen.value.fromArray(e.sheen),this.uniforms.uHosieryDye.value.fromArray(e.dye),this.uniforms.uHosieryColor.value.set(e.dye[0],e.dye[1],e.dye[2],e.tintMix),this.uniforms.uHosieryTrim.value.fromArray(e.trim),this.uniforms.uHosieryPattern.value.set(e.pattern,t?.036:.045,e.cuff),this.uniforms.uHemTop.value=r;const o=this.options.originalLight&&this.config.colorId==="original";this.uniforms.uOriginalLight.value=Number(o),o&&(this.uniforms.uHosieryColor.value.set(.84,.76,.82,1),this.config.finish==="original"&&this.uniforms.uHosierySheen.value.set(.52,.065,1,.034),!e.pattern&&!r&&this.uniforms.uHosieryTrim.value.set(.84,.92,1.1)),this.nativeGloss=e.defaultGloss,this.applyGloss(this.glossOverride??e.defaultGloss)}refreshVariant(){const e=Kc(this.uniforms);if(this.variant!==e){this.variant=e;for(const t of this.boundMaterials)t.needsUpdate=!0;for(const t of this.sockMaterials.values())t.needsUpdate=!0}}setGloss(e){Number.isFinite(e)&&(this.glossOverride=e,this.applyGloss(e))}applyGloss(e){const t=this.nativeGloss;this.gloss=Te.clamp(e,0,1),this.uniforms.uGlossScale.value=this.gloss<=t?this.gloss/t:1+1.2*(this.gloss-t)/(1-t),this.refreshVariant()}getGloss(){return this.gloss}setRainEnabled(e){if(e!==this.uniforms.uRainEnabled.value>.5){this.uniforms.uRainEnabled.value=e?1:0;for(const t of this.footMaterials)t.needsUpdate=!0;this.underlayPbrMat.needsUpdate=this.underlayToonMat.needsUpdate=!0,this.refreshVariant()}}setRainParams(e){const t=this.uniforms.uRainDrops.value,n=this.uniforms.uRainSurface.value,s=(o,a)=>o!==void 0&&Number.isFinite(o)?Te.clamp(o,0,2):a;e.density!==void 0&&(t.x=s(e.density,t.x+1)-1),t.y=s(e.size,t.y);const r=s(e.speed,t.z);t.w+=this.uniforms.uRainTime.value*(t.z-r),t.z=r,n.x=s(e.trail,n.x),n.y=s(e.moisture,n.y),n.z=s(e.specular,n.z)}getRainState(){const e=this.uniforms.uRainDrops.value,t=this.uniforms.uRainSurface.value;return{enabled:this.uniforms.uRainEnabled.value>.5,density:e.x+1,size:e.y,speed:e.z,trail:t.x,moisture:t.y,specular:t.z}}get hemTop(){return this.uniforms.uHemTop.value}get hemOffsets(){return this.uniforms.uHemOffset.value.toArray()}getHemOffsets(){return this.hemOffsets}isHemDragging(){return this.hemDrag!==null}setHemOffset(e,t){!Number.isFinite(t)||!this.hemTop||((this.patch||this.hemDrag?.side===e)&&this.stopPatch(),this.uniforms.uHemGrip.value.y===e&&this.clearGrip(),this.uniforms.uHemOffset.value.setComponent(Gl(e),this.clampHem(t)))}clampHem(e){const t=this.config.length==="ankle"?Math.max(this.footCut,this.options.ankleY)+.036:.18;return Te.clamp(e,t-this.hemTop,.03)}clearGrip(){this.settling=null,this.uniforms.uHemGrip.value.setScalar(0)}resetHems(){(this.hemDrag||this.hemTop&&this.patch)&&this.stopPatch(),this.clearGrip(),this.uniforms.uHemOffset.value.setScalar(0)}setRenderMode(e){const t=this.mesh.material;this.applyToMaterial(t),this.sock&&(this.sock.material=this.sockMaterial(t)),this.underlay&&(this.underlay.material=e==="toon"?this.underlayToonMat:this.underlayPbrMat)}attach(){const e=this.geometry.clone();e.deleteAttribute("aStrain"),e.deleteAttribute("aLift");const t=$s(e.getAttribute("position")),n=t.array,s=qo,r=t.count;for(let a=0;a<r;a++){const l=a*3;n[l]=this.restPos[l]-this.restNorm[l]*s,n[l+1]=this.restPos[l+1]-this.restNorm[l+1]*s,n[l+2]=this.restPos[l+2]-this.restNorm[l+2]*s}t.needsUpdate=!0,e.setAttribute("position",t),e.setAttribute("aRestPos",new Tt(new Float32Array(this.restPos),3)),e.setAttribute("aRestNormal",new Tt(new Float32Array(this.restNorm),3)),this.underlayGeo=e;const o=new ns(e,this.underlayToonMat);o.name="StockingSkinUnderlay",o.bind(this.mesh.skeleton,this.mesh.bindMatrix),o.bindMode=this.mesh.bindMode,o.position.copy(this.mesh.position),o.quaternion.copy(this.mesh.quaternion),o.scale.copy(this.mesh.scale),o.frustumCulled=!1,o.castShadow=!1,o.receiveShadow=!1,o.renderOrder=1,this.mesh.parent?.add(o),this.underlay=o}dispose(){this.stopPatch(),this.setAnkleCut(null);for(const e of this.ankleVariants.values())for(const t of e)t.g.dispose();this.ankleVariants.clear();for(const e of this.sockMaterials.values())e.dispose();this.sockMaterials.clear(),this.footDamage.dispose(),this.sock=void 0,this.boundMaterials.clear(),this.yarn?.dispose(),this.atlas.dispose(),this.underlay?.removeFromParent(),this.underlay=null,this.underlayGeo?.dispose(),this.underlayGeo=null,this.underlayPbrMat.dispose(),this.underlayToonMat.dispose(),this.skinMap.dispose(),this.rawGeo.dispose()}get tearCount(){return this.history.length}get redoCount(){return this.redoStack.length}get healing(){return this.healInProgress}get vertexTotal(){return this.vertexCount}get triangleTotal(){return this.indexAttr.count/3}get underlayGeometry(){return this.underlayGeo}vertexDisplacement(e){const t=this.positionAttr.array,n=e*3;return Math.hypot(t[n]-this.restPos[n],t[n+1]-this.restPos[n+1],t[n+2]-this.restPos[n+2])}underlayVertexDisplacement(e){if(!this.underlayGeo)return 0;const t=this.underlayGeo.getAttribute("position").array,n=e*3;if(n+2>=t.length)return 0;const s=this.restPos[n]-this.restNorm[n]*qo,r=this.restPos[n+1]-this.restNorm[n+1]*qo,o=this.restPos[n+2]-this.restNorm[n+2]*qo;return Math.hypot(t[n]-s,t[n+1]-r,t[n+2]-o)}pickVertex(e,t){let n=-1,s=1/0;for(let r=0;r<this.vertexCount;r++){const o=r*3,a=this.restPos[o],l=this.restPos[o+1],c=this.restPos[o+2];if(a*e<=0)continue;const u=Math.abs(l-t)-c*.08;u<s&&(s=u,n=r)}return n}getRestPosition(e,t){return t.fromArray(this.restPos,e*3)}getRestNormal(e,t){return t.fromArray(this.restNorm,e*3)}raycast(e){if(!this.mesh.visible)return null;const t=this.sock&&mS(this.sock,e),n=this.legHit(e);return t&&(!n||e.ray.origin.distanceToSquared(t.pointWorld)<e.ray.origin.distanceToSquared(n.pointWorld))?t:n}legHit(e){const t=e.intersectObject(this.mesh,!1)[0];if(t?.faceIndex==null)return null;const n=this.ankleLayers[0]?.faceMap[t.faceIndex]??t.faceIndex,s=this.surface.triangles[n],[r,o,a]=s.ids.map(h=>this.mesh.getVertexPosition(h,new P)),l=En.getBarycoord(this.mesh.worldToLocal(t.point.clone()),r,o,a,new P);if(!l)return null;const c=lr(new P,s.p,l);if(c.y<this.ankleCut[c.x>0?0:1]||this.hemTop&&this.hemDepth(c)<-Ir)return null;const u=s.ids.map(h=>this.getRestNormal(h,new P));return{tri:s,bary:l,bind:c,anchorRest:c,normalRest:lr(new P,u,l).normalize(),faceIndex:n,pointWorld:t.point.clone(),uv:t.uv??new fe}}isInHole3D(e,t=!1){return t?this.footTears.some(n=>gS(e,n)):this.hemTop&&Math.abs(this.hemDepth(e))<=Ir?!1:this.atlas.open(e)}hemDepth(e){return Uh(this.uniforms,e.x,this.surface.u(e))-e.y}beginPull(e,t){const n=Vl(e.bind.x);this.pullState={mode:t,side:n,height:e.bind.y,active:!0,tension:0,delta:[0,0,0]},this.onPullState?.({...this.pullState}),this.onAudioEvent?.({type:"grab",side:n,mode:t,intensity:0})}reportPull(e){const t=this.pullState;t&&(t.delta=e.toArray(),t.tension=this.getStrain(),this.hemDrag&&(t.height=this.hemTop+this.hemDrag.target-this.hemDrag.depth),this.onPullState?.({...t}),t.tension>0&&this.onAudioEvent?.({type:t.mode==="hem"?"hemSlide":"stretch",side:t.side,mode:t.mode,intensity:t.tension}))}finishPull(e="release",t){const n=this.pullState;n&&(this.pullState=null,this.onPullState?.({...n,active:!1,tension:0,tore:e==="tear"}),this.onAudioEvent?.({type:e,side:n.side,mode:n.mode,intensity:t??n.tension}))}stopPatch(){this.finishPull(),this.footPatch?.dispose(),this.footPatch=void 0,this.hemDrag=null,this.clearGrip(),this.patch?.dispose(),this.patch=null,this.tornThisDrag=!1}startPull(e){if(this.healing)return null;if(e.foot)return!this.sock?.visible||this.isInHole3D(e.bind,!0)?null:(this.stopPatch(),this.footPatch=new vS(this.sock,e,this.uniforms,this.footCut,this.options.tearThreshold),this.beginPull(e,"fabric"),this.footPatch);const t=this.hemTop?this.hemDepth(e.bind):1/0;if(t<-Ir||t>Ir&&this.atlas.open(e.bind))return null;if(this.stopPatch(),this.surface.beginPose(),t<=Ir){const s=Vl(e.bind.x),r=this.surface.u(e.bind),o=this.hemOffsets[Gl(s)],a=new P(0,1,0),l=this.surface.project(s,r,e.bind.y-.015),c=this.surface.project(s,r,e.bind.y+.015);l&&c&&this.surface.pose(c,a).sub(this.surface.pose(l,new P)).normalize();const u=e.bind.y+t-this.hemTop;return this.hemDrag={side:s,u:r,axis:a,start:u,target:u,depth:t},this.uniforms.uHemGrip.value.set(r,s,u-o,Math.min(1,Math.abs(u-o)/.026)),this.beginPull(e,"hem"),this.hemDrag}const n=Math.min(t*.94,Te.lerp(.064,this.options.influenceRadius,pt(.12,.68,e.bind.y)));return this.patch=new pS(this.surface,this.atlas,this.uniforms,e,n,this.options.tearThreshold,this.positionAttr,this.normalAttr,this.origNorm,this.strainAttr,this.liftAttr),this.beginPull(e,"fabric"),this.patch}advanceHem(e,t){const n=this.uniforms.uHemOffset.value,s=Gl(e.side),r=e.target-n.getComponent(s),o=Te.clamp(r,-.032,.032)*Math.exp(-18*t);n.setComponent(s,this.clampHem(e.target-o)),this.uniforms.uHemGrip.value.set(e.u,e.side,o,Math.min(1,Math.abs(o)/.026))}setDragTarget(e){if(this.footPatch?.held){const l=this.footPatch,c=l.drag(e);if(this.reportPull(e),c){const u=l.tear(++this.seedCounter);this.history.push(u),this.footTears.push(u),this.footDamage.sync(this.footTears),this.uniforms.uDamage.value=1,this.redoStack.length=0,l.release(),this.tornThisDrag=!0,this.finishPull("tear",1)}return}if(this.hemDrag){const l=this.hemDrag;l.target=this.clampHem(l.start+e.dot(l.axis)),this.advanceHem(l,0),this.reportPull(e);return}if(!this.patch?.held)return;const t=this.patch.drag(e);if(this.reportPull(e),!t)return;const n=this.patch.hit,s=n.bind,r=this.hemTop?pp(s.y,this.hemTop,s.y+this.hemDepth(s)):s.y,o=r===s.y?n:this.surface.project(s.x,this.surface.u(s),r);if(!o)return;const a=new uS(o,this.surface,t.dir,t.severity,++this.seedCounter);this.atlas.append(a,this.tears.length>0),this.uniforms.uKnitBreak.value.set(0,a.height,this.tears.length?1:0),this.uniforms.uBreakAnchor.value.copy(a.anchor.bind),this.tears.push(a),this.history.push(a),this.redoStack.length=0,this.patch.release(a),this.tornThisDrag=!0,this.syncYarn(!0),this.finishPull("tear",t.severity)}release(){if(this.hemDrag){this.advanceHem(this.hemDrag,1/60);const e=this.uniforms.uHemGrip.value;this.settling={elapsed:0,offset:e.z,tension:e.w},this.hemDrag=null}this.patch?.release(),this.footPatch?.release(),this.finishPull(),this.tornThisDrag=!1}getStrain(){return this.hemDrag?this.uniforms.uHemGrip.value.w:Math.min(1,this.footPatch?.tension??this.patch?.tension??0)}getPinWorld(e){if(this.footPatch?.held&&this.sock)return this.sock.localToWorld(zl(this.sock,this.footPatch.hit,e)),!0;if(this.hemDrag){const{side:t,u:n,target:s,depth:r}=this.hemDrag,o=this.surface.project(t,n,this.hemTop+s-r);return o?(this.mesh.localToWorld(this.surface.pose(o,e)),!0):!1}return this.patch?.held?(this.patch.pinLocal(e),this.mesh.localToWorld(e),!0):!1}syncYarn(e=!1){this.yarn?.dispose(),this.yarn=this.tears.length?new xS(this.surface,this.uniforms,this.tears,e):null,this.uniforms.uDamage.value=this.tearCount?1:0}replay(){this.stopPatch(),this.tears=this.history.filter(e=>!("foot"in e)),this.footTears=this.history.filter(e=>"foot"in e),this.footDamage.sync(this.footTears),this.atlas.rebuild(this.tears),this.uniforms.uKnitBreak.value.set(1,1,0),this.syncYarn()}undoTear(){return this.healing||!this.tearCount?!1:(this.redoStack.push(this.history.pop()),this.replay(),!0)}redoTear(){return this.healing||!this.redoCount?!1:(this.history.push(this.redoStack.pop()),this.replay(),!0)}repairAll(){return this.healing||!this.tearCount?!1:(this.stopPatch(),this.redoStack.length=0,this.repairTime=0,this.healInProgress=!0,this.onAudioEvent?.({type:"repair"}),!0)}reset(){this.resetHems(),this.clearDamage()}clearDamage(){this.history.length=this.redoStack.length=0,this.healInProgress=!1,this.repairTime=0,this.replay()}update(e){if(this.uniforms.uRainEnabled.value>.5&&(this.uniforms.uRainTime.value+=e),this.hemDrag&&this.advanceHem(this.hemDrag,e),this.settling){const n=this.settling,s=23*(n.elapsed+=e);if(s>=8)this.clearGrip();else{const r=(1+s)*Math.exp(-s);this.uniforms.uHemGrip.value.z=n.offset*r,this.uniforms.uHemGrip.value.w=n.tension*r}}if(this.footPatch&&!this.footPatch.tick(e)&&(this.footPatch.dispose(),this.footPatch=void 0),!this.patch&&!this.yarn&&!this.hemDrag&&!this.healing)return;this.surface.beginPose();const t=this.uniforms.uKnitBreak.value;if(t.x=Math.min(1,t.x+e),this.healing&&(this.repairTime+=e/this.options.healDuration,this.uniforms.uDamage.value=1-pt(0,1,this.repairTime),this.repairTime>=1)){this.clearDamage();return}this.patch&&!this.patch.tick(e)&&(this.patch.dispose(),this.patch=null),this.yarn?.update(this.patch)}regionCheck(){let e=0,t=0,n=0,s=0,r=0,o=0;const a=this.patch,l=this.underlayGeo?this.underlayGeo.getAttribute("position").count:0;for(let u=0;u<l;u++)r=Math.max(r,this.underlayVertexDisplacement(u));for(let u=0;u<this.vertexCount;u++){const h=this.vertexDisplacement(u);if(this.surface.boundaryPin[u]===0&&(n++,h>s&&(s=h)),h<1e-6)continue;if(!a){t++;continue}const d=u*3,f=this.restPos[d]-a.hit.bind.x,g=this.restPos[d+1]-a.hit.bind.y,v=this.restPos[d+2]-a.hit.bind.z;(Math.hypot(f,g,v)>a.radius*1.08+1e-4||this.restPos[d]*a.hit.bind.x<0)&&t++}if(a)for(const u of a.nodes)o=Math.max(o,Math.abs(u.crease)),u.delta.length()>=1e-6&&e++;const c=a?.maxDisp??0;return{moved:e,movedOutsideInfluence:t,boundaryCount:n,boundaryMaxDisp:s,underlayMaxDisp:r,fittedMaxDisp:0,crease:o,maxDisp:c,nodes:a?.nodes.length??0,sourceVertices:a?Math.round(a.nodes.length/4):0,transfer:a&&c>.008?255:Math.round(Math.min(1,c/.008)*255)}}getWaveStates(){return this.patch?[{active:this.patch.held,torn:this.patch.rupturing,disp:this.uniforms.uTravel.value.toArray()}]:[]}getTearStates(){return this.history.map(e=>"foot"in e?{foot:!0,anchor:e.anchor.bind.toArray(),rx:e.radius,seed:e.seed,side:Vl(e.anchor.bind.x),healing:this.healing,heal:this.repairTime}:{anchor:e.anchor.bind.toArray(),rx:e.width,run:e.longest,elong:e.height/e.width,healing:this.healing,heal:this.repairTime,seed:e.seed,strength:e.strength,chart:[e.u,e.anchor.bind.y],side:e.side,lanes:[...e.lanes.values()].filter(t=>t>.005).length})}get damageState(){return{age:this.uniforms.uKnitBreak.value.x,previous:this.uniforms.uKnitBreak.value.z,weight:this.uniforms.uDamage.value,bridges:this.yarn?.bridges??0,ends:this.yarn?.ends??0,hiddenRoots:this.yarn?.hiddenRoots??0}}auditDamage(){const e=this.atlas.pixels;let t=0,n=0,s=0,r=0,o=0,a=0,l=0,c=0;for(let h=0;h<e.length;h+=4){if(!(e[h]|e[h+1]|e[h+2]|e[h+3]))continue;c=Math.imul(c^h^e[h]^e[h+1]<<8^e[h+2]<<16^e[h+3]<<24,16777619);const d=this.tears[0]?.side>0;if(h<e.length/2===d&&o++,this.uniforms.uKnitBreak.value.z){const f=this.atlas.previousDamageTex.image.data;f[h+1]>128&&e[h]===255&&e[h+3]>f[h+3]+32&&e[h+3]>154&&l++}e[h]>245&&t++,e[h+1]&&n++,e[h+2]&&s++,e[h+3]&&r++,e[h]===255&&e[h+1]&&a++}const u=this.tears.slice(1).some(h=>{const d=this.tears[0];for(let f=1;f<32;f++){const g=d.anchor.bind.clone().lerp(h.anchor.bind,f/32),v=this.surface.u(g);if(d.contains(g,v)&&h.contains(g,v))return!0}return!1});return{missing:t,rim:n,threads:s,pressure:r,opposite:o,internalRim:a,releasedRim:l,checksum:c,overlap:u,rootError:this.yarn?.rootError()??0}}chartPoint(e,t,n){this.surface.beginPose();const s=this.surface.project(e,t,n);return s?this.surface.pose(s,new P):null}tearAnchorPosition(e,t){const n=this.history[e];if(n&&"foot"in n)return this.sock&&zl(this.sock,n.anchor,t);const s=n&&Ra(this.surface,this.uniforms,n.anchor);return s?this.surface.pose(s,t):null}anchorWorld(){const e=this.history[0],t=this.footPatch?.hit??(e&&"foot"in e?e.anchor:void 0);if(t&&this.sock)return this.sock.localToWorld(zl(this.sock,t,new P));if(this.hemDrag){const s=new P;return this.getPinWorld(s)?s:null}const n=this.patch?.hit??(this.tears[0]&&Ra(this.surface,this.uniforms,this.tears[0].anchor));return n?this.mesh.localToWorld(this.surface.pose(n,new P)):null}footState(){const e=this.footPatch;return{held:!!e?.held,maxDisp:e?.maxDisp??0,tears:this.footTears.length,maxLift:e?.maxLift??0,maxStrain:e?.maxStrain??0}}footSamples(e,t="instep"){const n=this.sock;if(!n?.visible)return[];const{index:s,drawRange:r,attributes:{aRestPos:o,aRestNormal:a}}=n.geometry,l={instep:[.07,.08,0,1,0],toe:[.04,.15,0,.5,1],heel:[.06,-.05,0,0,-1],sole:[.01,.09,0,-1,0],ankle:[.143,0,1,0,0]},[c,u,h,d,f]=l[t]??l.instep,g=this.footCut/.175,v=new Map;for(let m=0;m<r.count;m+=3){const p=s.getX(m);(o.getX(p)>0?0:1)!==e||v.has(p)||v.set(p,Math.hypot(o.getY(p)-c*g,o.getZ(p)-u*g)-.044*(a.getY(p)*d+a.getZ(p)*f+Math.abs(a.getX(p))*h))}return[...v].sort((m,p)=>m[1]-p[1]).slice(0,72).map(([m])=>n.getVertexPosition(m,new P).applyMatrix4(n.matrixWorld))}}const qt=new hS;qt.prepare();const xt=document.getElementById("stage"),da=document.getElementById("loading"),Wl=da.querySelector("span"),Yo=document.getElementById("cursor-ring"),Xl=document.getElementById("toast"),ES=document.getElementById("view-sub"),Yd=document.getElementById("strain-val"),Ko=document.getElementById("strain-bar"),AS=document.getElementById("tear-count"),gp=document.getElementById("fps"),RS=document.getElementById("model-info"),Kd=document.getElementById("btn-view-full"),$d=document.getElementById("btn-view-face"),Zd=document.getElementById("btn-view-legs"),vp=document.getElementById("btn-undo"),yp=document.getElementById("btn-redo"),_p=document.getElementById("btn-repair"),xp=document.getElementById("btn-reset"),eh=document.getElementById("chk-sway"),cr=document.querySelector("#hosiery-preset");for(const[i,e]of Object.entries(an))cr.add(new Option(e.label,i));const hr=document.querySelector("#animation"),Qr=document.querySelector("#expression");for(const[i,e]of Object.entries(ha))hr.add(new Option(e,i));const Mp=document.querySelector("#natural-face"),th=document.querySelector("#chk-touch-reaction"),Ca=document.querySelector("#chk-voice"),fa=document.querySelector("#voice-preview"),CS=document.querySelector("#voice-empty"),nh=new Option("选择表情","LookAtIdleFacial");nh.disabled=nh.hidden=!0;Qr.add(nh);for(const[i,e]of Object.entries(Jc))i!=="LookAtIdleFacial"&&Qr.add(new Option(e,i));function Va(i){Qr.value=i,Mp.setAttribute("aria-pressed",String(i==="LookAtIdleFacial"))}Va("LookAtIdleFacial");const ct=new Bx({canvas:xt,antialias:!0,alpha:!1,powerPreference:"high-performance"});ct.setPixelRatio(Math.min(window.devicePixelRatio,2));ct.setSize(window.innerWidth,window.innerHeight,!1);ct.outputColorSpace=kt;ct.toneMapping=Ui;ct.shadowMap.enabled=!0;ct.shadowMap.type=lf;const An=new kf,Ni=oS(An),Si=document.querySelector("#prop-select");let li="auto",pa=null,jl=0,Pa=!0;Ni.ready.then(()=>{for(const i of Ni.getManifest())i.id==="atelier-seat"&&Si.add(new Option(i.label,i.id));Si.value=li});const Jt=aS(An,ct),{keyLight:$o}=Jt,_e=new pn(32,window.innerWidth/window.innerHeight,.02,50);let Ji="munin";function Ga(i){const{pos:e,target:t}=Aa[Ji].views[i],n=new P(...e),s=new P(...t);if(_e.aspect<.68){const r=i==="full"?.61:i==="face"?.53:.49;n.sub(s).multiplyScalar(Math.max(1,Math.min(1.55,r/_e.aspect))).add(s)}return{pos:n,target:s}}const Sp=Ga("full");_e.position.copy(Sp.pos);const nt=new zx(_e,xt);nt.target.copy(Sp.target);nt.enableDamping=!0;nt.dampingFactor=.08;nt.rotateSpeed=.85;nt.zoomSpeed=.9;nt.update();const PS={name:"SilkStudioGrade",uniforms:{tDiffuse:{value:null},uVignette:{value:.045}},vertexShader:`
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
  `},DS=new Rn(window.innerWidth,window.innerHeight,{type:ci,samples:4}),ui=new sM(ct,DS);let bp=0,wp=0;class LS extends rM{render(e,t,n,s,r){super.render(e,t,n,s,r),bp=e.info.render.calls,wp=e.info.render.triangles}}const IS=new LS(An,_e),Da=new ar(new fe(window.innerWidth,window.innerHeight),.15,.48,1.2),NS=new $f(PS),kS=new aM;ui.addPass(IS);ui.addPass(Da);ui.addPass(NS);ui.addPass(kS);ui.setPixelRatio(ct.getPixelRatio());ui.setSize(window.innerWidth,window.innerHeight);const Zo=512,Tp=()=>{const i=new wh(Zo,Zo);return i.format=er,i.type=ts,i.minFilter=jt,i.magFilter=jt,new Rn(Zo,Zo,{minFilter:jt,magFilter:jt,depthTexture:i,depthBuffer:!0,stencilBuffer:!1})},ql=Tp(),Yl=Tp(),ti=new ao(-.28,.28,.28,-.28,.1,2.2);ti.layers.set(1);let K=null;const yt=new sS(()=>K,La),Yi=document.querySelector("#voice-picker");function La(){const{voiceClips:i,voiceEnabled:e,voiceVolume:t,voiceSource:n}=yt.voice.state(),s=yt.voice.clips(),r={light:"轻咦",soft:"轻哼",hmm:"吸气",breath:"换气",hurt:"吃痛",hey:"嘿",relief:"松气",done:"好了",good:"很好",yi:"咦",en:"嗯",ei:"诶",wu:"唔",ya:"呀",hei:"嘿",oh:"哦",hao:"好"};Ca.checked=e,Xh.get("voice-volume")?.(t),fa.hidden=Yi.hidden=!i,fa.disabled=!ln||!e||!t,fa.title=e?t?"试听所选片段，随后切换到下一段":"请先调高语音音量":"请先打开右上角语音",At("voice-source").textContent=n||"角色语音",(Yi.dataset.bank!==K?.def.id||Yi.options.length!==s.length)&&(Yi.replaceChildren(...s.map((o,a)=>{const l=o.replace(/\.[^.]+$/,""),c=new Option($i(a+1)+"　"+(r[l]||l),String(a));return ah||(c.title=o),c})),Yi.dataset.bank=K?.def.id??""),CS.hidden=!ln||!!i}let ie=null,ln=!1,ur="toon",Ki=!0,Jd=-1,Qd=-1,ih=!1,Ia=0;const kn=new wa,Qi=new fe,ef=new P,Jo=new P;let qe=null,St=null,tf=!1,nf=0,Pt=null;function Bh(){Pt&&(Pt=null,nt.enabled=!0)}const Bi=new tS(_e,nt,()=>ln&&!qe&&!St,Bh,()=>to("free"));function Na(){nt.enableDamping=!1,nt.update(),nt.enableDamping=!0}xt.addEventListener("wheel",Bh,{capture:!0,passive:!0});xt.addEventListener("dblclick",i=>{if(!Bi.active||!K||!ln||i.button!==0)return;eo(i.clientX,i.clientY),kn.setFromCamera(Qi,_e);const e=kn.intersectObjects(K.meshes.filter(n=>n.visible),!1)[0];if(!e)return;const t=_e.position.clone().sub(nt.target).clampLength(.32,1.15);Hh(e.point.clone().add(t),e.point,.34)});let sf=0;function xn(i){Xl.textContent=i,Xl.classList.add("show"),window.clearTimeout(sf),sf=window.setTimeout(()=>Xl.classList.remove("show"),1600)}function eo(i,e){const t=xt.getBoundingClientRect();Qi.x=(i-t.left)/t.width*2-1,Qi.y=-((e-t.top)/t.height)*2+1}function Fn(i,e,t,n){Yo.style.setProperty("--x",`${i}px`),Yo.style.setProperty("--y",`${e}px`),Yo.classList.toggle("visible",t),Yo.classList.toggle("pulling",n),xt.style.cursor=n?"grabbing":t?"grab":"default"}function Hh(i,e,t=.65){if(Na(),matchMedia("(prefers-reduced-motion: reduce)").matches){Pt=null,_e.position.copy(i),nt.target.copy(e),nt.enabled=!0,nt.update();return}Pt={fromPos:_e.position.clone(),toPos:i.clone(),fromTarget:nt.target.clone(),toTarget:e.clone(),t:0,dur:t},nt.enabled=!1}function FS(i){if(!Pt)return;Pt.t=Math.min(1,Pt.t+i/Pt.dur);const e=Pt.t*Pt.t*(3-2*Pt.t);_e.position.lerpVectors(Pt.fromPos,Pt.toPos,e),nt.target.lerpVectors(Pt.fromTarget,Pt.toTarget,e),_e.lookAt(nt.target),Pt.t>=1&&(Pt=null,nt.enabled=!0,nt.update())}function to(i){Kd.classList.toggle("active",i==="full"),Zd.classList.toggle("active",i==="legs"),$d.classList.toggle("active",i==="face");for(const e of[Kd,$d,Zd])e.setAttribute("aria-pressed",String(e.classList.contains("active")));ES.textContent={full:"全身",face:"面部特写",legs:"腿部特写",free:"自由镜头"}[i]}function Ss(i=!1){if(!ie)return;const e=ie.tearCount,t=ie.redoCount;if(!i&&e===Jd&&t===Qd)return;Jd=e,Qd=t;const n=ie.healing||!ln;AS.textContent=String(e),vp.disabled=e===0||n,yp.disabled=t===0||n,_p.disabled=e===0||n,xp.disabled=n}function no(i,e=!0){ur=i,Jt.update(0,nt.getAzimuthalAngle(),i==="toon"),K?.setRenderMode(i),ie?.setRenderMode(i),e&&xn(i==="toon"?"风格化渲染":"PBR 材质对照")}function US(i){const e=ct.getRenderTarget(),t=i.getGloss();try{ct.setRenderTarget(ui.readBuffer);for(const n of["pbr","toon"])no(n,!1),i.setRainEnabled(!0),ct.compile(An,_e),i.setRainEnabled(!1),i.setGloss(1),ct.compile(i.mesh,_e,An),i.setGloss(t),ct.compile(i.mesh,_e,An)}finally{i.setRainEnabled(!1),i.setGloss(t),no("toon",!1),ct.setRenderTarget(e)}}const ma=document.querySelectorAll("[data-character]");let Kl=!1;async function zh(i){if(!Object.hasOwn(Aa,i))throw new RangeError("未知角色 "+i);if(Kl||ln&&i===Ji)return;Kl=!0,dr(),yt.clear(),ln=!1,La();const e=K,t=ie,n=ur,s=Aa[i];for(const a of ma)a.disabled=!0;Wl.textContent=e?`正在切换至 ${s.label} …`:`正在载入 ${s.label} …`,da.classList.remove("hidden"),es(),qe&&Ms(new PointerEvent("pointercancel",{pointerId:qe.pointerId})),Fn(0,0,!1,!1),Pt=null,nt.enabled=!1;let r,o;try{ah&&await Up(i,f=>{Wl.textContent=`正在载入${s.label} · ${f}%`});const a=r=await J1(s),l=s.fabric;o=new TS(a.stockings,{...l,sheerFacing:l.sheer[0],sheerGrazing:l.sheer[1],detailNormal:a.stockingsLook?.textures?.detailNormal},l.underlayColor),o.attach();for(const f of["pbr","toon"])a.setRenderMode(f),o.setRenderMode(f);await a.footwear.prepare(o);let c=!1,u=!1;o.onAudioEvent=f=>{f.type==="grab"?(c=!1,u=!1):f.type==="tear"||f.type==="repair"?yt.trigger(f.type):f.type==="hemSlide"&&!c?(c=!0,yt.trigger("hemSlide")):f.type==="stretch"&&(!c&&f.intensity>.55?(c=!0,yt.trigger("stretchHigh")):!c&&!u&&f.intensity>.02&&(u=!0,yt.trigger("grab"))),f.type==="stretch"||f.type==="hemSlide"?qt.handleFabricEvent({type:f.type==="stretch"?"stretch":"slide",intensity:f.intensity,speed:rh}):qt.handleFabricEvent(f)},o.onPullState=f=>a.legs.pull(f),o.setHosieryPreset("original"),a.setOutlinesVisible(Vr),a.cloth.setBreeze(e?.cloth.getState().breeze??0),a.legs.setEnabled(Pa),e?.root.removeFromParent(),An.add(a.root),K=a,ie=o,US(o);const h=ct.getRenderTarget();try{ct.setRenderTarget(ui.readBuffer),a.footwear.warm(o,()=>ct.render(An,_e))}finally{ct.setRenderTarget(h)}n!==ur&&no(n,!1);const d=t?.getRainState();d&&(o.setRainParams(d),o.setRainEnabled(d.enabled)),Ji=i,li!=="none"&&(Si.value=li="auto"),ka(a,!1),hr.value=s.defaultAnimation,Va("LookAtIdleFacial"),At("char-name").textContent=s.label,At("char-role").textContent={munin:"侦探",alf:"女仆",ashley:"灰姑娘",faessy:"招待",rosy:"舞者"}[i],document.title=s.label+" · "+s.subtitle,RS.textContent=`${s.label} · ${K.parts.length} 件 · 织物 ${ie.triangleTotal} 面`;for(const f of ma){const g=f.dataset.character===i;f.classList.toggle("active",g),f.setAttribute("aria-pressed",String(g))}fr.querySelector('[data-preset="original"] i').style.background=l.originalLight?"#e6d7df":an.original.swatch,Pe.setHosieryPreset("original"),Pe.setStockingsVisible(s.defaultStockingsVisible),Na(),Pe.setView("full"),ih=!1,Wh(0),gp.textContent="-- FPS",Fr=va=Ia=0,ga=0,t?.dispose(),e?.dispose(),ln=!0,Ss(!0),da.classList.add("hidden")}catch(a){o?.dispose(),r?.dispose(),K=e,ie=t;const l=`载入失败：${a.message}`;throw e?(An.add(e.root),Ji=e.def.id,e.updatePose(0,!1),no(n,!1),ln=!0,da.classList.add("hidden"),xn(l)):Wl.textContent=l,a}finally{Op(K?.def.id),nt.enabled=!0,Kl=!1,La();for(const a of ma)a.disabled=!1}}for(const i of ma)i.onclick=()=>{zh(i.dataset.character).catch(console.error)};function Vh(i){if(!ie||ie.healing)return null;const e=ie.raycast(i);return!e||ie.isInHole3D(e.anchorRest,e.foot)?null:e}function sh(i){const e=Vh(i),t=!e||Ji==="alf"?K?.cloth.pick(i):void 0;return t&&(!e||i.ray.origin.distanceToSquared(t.point)<i.ray.origin.distanceToSquared(e.pointWorld))?{hit:null,cloth:t}:{hit:e,cloth:void 0}}let rh=0;window.addEventListener("pointerdown",()=>qt.unlock(),{capture:!0});function OS(i){if(Qt||St||qe||i.target!==xt||!ln||!ie||(Bh(),i.button!==0||i.shiftKey||i.ctrlKey||i.metaKey||Bi.active))return;eo(i.clientX,i.clientY),kn.setFromCamera(Qi,_e);const e=K?.footwear.pick(kn),t=e&&K?.footwear.sockVisible?Vh(kn):null;if(e&&K&&!(t?.foot&&t.pointWorld.distanceTo(kn.ray.origin)+.001<e.distance)){i.stopPropagation(),i.preventDefault(),xt.setPointerCapture(i.pointerId),nt.enabled=!1;const u=2*e.distance*Math.tan(Te.degToRad(_e.fov/2))/(xt.clientHeight*_e.zoom);St={pointerId:i.pointerId,side:e.side,x:i.clientX,y:i.clientY,scale:u,progress:0},K.footwear.begin(e.side,ie),yt.trigger("shoeDrag"),qt.handleClothEvent("grip"),Fn(i.clientX,i.clientY,!0,!0);return}const{hit:n,cloth:s}=sh(kn);if(n){if(ie.startPull(n)===null)return}else if(s)K.cloth.start(s.node),yt.trigger("cloth"),Dt(),qt.handleClothEvent("grip");else return;i.stopPropagation(),i.preventDefault();try{xt.setPointerCapture(i.pointerId)}catch{}nt.enabled=!1;const o=2*_e.position.distanceTo(n?.pointWorld??s.point)*Math.tan(Te.degToRad(_e.fov*.5))/(xt.clientHeight*_e.zoom),a=new P().setFromMatrixColumn(_e.matrixWorld,0).normalize(),l=new P().setFromMatrixColumn(_e.matrixWorld,1).normalize(),c=new Fe().copy(ie.mesh.matrixWorld).invert();c.setPosition(0,0,0),qe={cloth:!!s,lastX:i.clientX,lastY:i.clientY,lastTime:i.timeStamp,pointerId:i.pointerId,startX:i.clientX,startY:i.clientY,worldPerPixel:o,right:a,up:l,toLocal:c},Fn(i.clientX,i.clientY,!0,!0)}function Gh(i,e=0){if(!St||!K||!Number.isFinite(i))return;const t=St.progress;St.progress=Te.clamp(i,0,1),t<.5&&i>=.5&&yt.trigger("shoeHeel"),t>=.5&&i<.5&&yt.trigger("shoeDrag"),K.footwear.move(St.progress,e),qt.handleFabricEvent({type:"slide",intensity:.28+.48*Math.sin(Math.PI*St.progress),speed:Math.min(1,Math.abs(t-St.progress)*9)})}function BS(i){if(!ln||!ie)return;if(St&&K){if(i.pointerId!==St.pointerId)return;const t=St,n=i.clientX-t.x,s=i.clientY-t.y;Gh(Math.max(Math.hypot(n*.7,s)*t.scale/.105,Math.hypot(n,s)/76),Te.clamp(n*t.scale,-.014,.014)),Fn(i.clientX,i.clientY,!0,!0);return}if(!qe&&(Bi.active||i.shiftKey||i.ctrlKey||i.metaKey||i.buttons)){Fn(0,0,!1,!1);return}if(Ki&&!qe&&i.target===xt&&(eo(i.clientX,i.clientY),K?.animation.setLookAt(Qi.x,Qi.y,!1)),qe&&i.pointerId===qe.pointerId){const t=i.clientX-qe.startX,n=i.clientY-qe.startY,s=new P().addScaledVector(qe.right,t*qe.worldPerPixel).addScaledVector(qe.up,-n*qe.worldPerPixel);rh=Math.min(1,Math.hypot(i.clientX-qe.lastX,i.clientY-qe.lastY)*qe.worldPerPixel*1e3/Math.max(8,i.timeStamp-qe.lastTime)),qe.lastTime=i.timeStamp,qe.lastX=i.clientX,qe.lastY=i.clientY,qe.cloth?K?.cloth.getState().activeChain&&(K.cloth.drag(s),qt.handleClothEvent("drag",rh)):ie.setDragTarget(s.applyMatrix4(qe.toLocal)),Fn(i.clientX,i.clientY,!0,!0);return}if(qe)return;if(i.target!==xt){Fn(i.clientX,i.clientY,!1,!1);return}const e=performance.now();e-nf>45&&(nf=e,eo(i.clientX,i.clientY),kn.setFromCamera(Qi,_e),tf=!!K?.footwear.pick(kn)||Vh(kn)!==null||!!K?.cloth.pick(kn)),Fn(i.clientX,i.clientY,tf,!1)}let Qt=null;function dr(){Qt&&(Qt=null,St?.pointerId===-2&&es(!1),Dt())}function HS(){if(!(!K||!ln||qe||St||Qt||K.footwear.hidden)){if(matchMedia("(prefers-reduced-motion: reduce)").matches){Pe.setShoes(!1);return}Qt={side:-1,time:0},Dt()}}function zS(i){if(!Qt||!K||!ie||!ln)return;const e=K.footwear;if(Qt.side<0){if(e.needsPose)return;if(e.hidden)return dr();Qt.side=e.removed[0]?1:0,St={pointerId:-2,side:Qt.side,x:0,y:0,scale:0,progress:0},e.begin(Qt.side,ie),yt.trigger("shoeDrag"),qt.handleClothEvent("grip")}const t=Qt.time+=i,n=(r,o)=>Te.smoothstep(t,r,o),s=.165*n(.2,.68)+.16*n(.705,1.085)+.25*n(1.035,1.39)+.425*n(1.35,1.88);Gh(Math.min(1,s),.006*(Qt.side?-1:1)*Math.sin(s*Math.PI)),t>=1.89&&(Qt.side=-1,Qt.time=0,es(!0))}function es(i=!1){if(!St||!K||!ie)return;const{side:e,pointerId:t,progress:n}=St,s=K;if(St=null,yt.release(),t>=0&&xt.hasPointerCapture(t)&&xt.releasePointerCapture(t),nt.enabled=!Pt,Fn(0,0,!1,!1),!i||n<1){s.footwear.rebound(),qt.handleClothEvent("release");return}s.footwear.commit(),ln&&yt.trigger("shoeOff"),qt.handleFabricEvent({type:"slide",intensity:.65,speed:.7}),Qt||xn(e===0?"已脱下左鞋":"已脱下右鞋"),Dt()}function Ms(i){if(St&&i.pointerId===St.pointerId){es(i.type==="pointerup");return}if(!(!qe||!ie)&&!(i.pointerId!==void 0&&i.pointerId!==qe.pointerId)){qe.cloth?(K?.cloth.release(),qt.handleClothEvent("release")):ie.release(),yt.release(),nt.enabled=!0;try{xt.releasePointerCapture(qe.pointerId)}catch{}qe=null,Fn(i.clientX,i.clientY,!1,!1)}}window.addEventListener("pointerdown",OS,{capture:!0});window.addEventListener("pointermove",BS,{passive:!0});window.addEventListener("pointerup",Ms);window.addEventListener("pointercancel",Ms);xt.addEventListener("lostpointercapture",Ms);window.addEventListener("pointerleave",()=>{Ki&&K?.animation.setLookAt(0,0,!1),qe||Fn(0,0,!1,!1)});window.addEventListener("blur",()=>{dr(),yt.clear(),es(),qe&&ie&&(qe.cloth?K?.cloth.release():ie.release(),qe=null,nt.enabled=!0,Fn(0,0,!1,!1))});let rf=Promise.resolve();async function ka(i,e){const t=++jl,n=i.animation.posture;pa=null,Si.removeAttribute("title"),Ni.setProp(null);const s=i.fitProp(null);if(n==="stand"&&i.footwear.ground(i.root),e&&n==="stand"&&(_e.zoom=1,_e.updateProjectionMatrix(),Wa("full")),li!=="none"&&(li!=="auto"||n==="sit"||n==="lie")){if(await Ni.ready,t!==jl||i!==K)return;let r=Ni.getManifest();const o=Ud(n,r);let a=o,l=null;for(;a;){if(l=await Ni.setProp(a),t!==jl||i!==K)return;if(l||li!=="auto")break;r=r.filter(c=>c.id!==a),a=Ud(n,r)}l?(pa=l.id,Si.title=l.label,s.copy(i.fitProp(l)),i.seat?Ni.fitSeat(i.seat):n==="stand"&&i.footwear.ground(i.root)):o&&xn("家具不可用")}if(e&&n!=="stand"){const{pos:r,target:o}=Ga("full");r.sub(o),n==="lie"&&(r.set(.32,1.15,3.35),r.setLength(Math.min(nt.maxDistance,Math.max(r.length(),5.5/_e.aspect))),pa&&(s.x=0)),_e.zoom=1,_e.updateProjectionMatrix(),Hh(r.add(s),s),to("full")}}function Wa(i){Bi.set(!1);const{pos:e,target:t}=Ga(i),n=K?.animation.posture;if(K&&n!=="stand"){const{world:s}=K.animation.summary(),r=new P().fromArray(s.head.xyz);i==="legs"?r.fromArray(s.calf_l.xyz).lerp(new P().fromArray(s.calf_r.xyz),.5):i==="full"&&(r.lerp(new P().fromArray(s.pelvis.xyz),.65),r.y=Math.max(.5,r.y-.1)),e.sub(t).add(r),t.copy(r)}_e.zoom=1,_e.updateProjectionMatrix(),Hh(e,t),to(i)}for(const i of["full","face","legs"])document.getElementById("btn-view-"+i).onclick=()=>Wa(i);vp.addEventListener("click",()=>{ie?.undoTear()&&(xn("已撤销最近一条破口"),Ss(!0))});yp.addEventListener("click",()=>{ie?.redoTear()&&(xn("已重做破口"),Ss(!0))});_p.addEventListener("click",()=>{ie?.repairAll()&&(xn("正在修复…"),Ss(!0))});xp.addEventListener("click",()=>{!ie||!K||(yt.clear(),Pe.setTouchReaction(!0),Pe.setFootwear("shoes"),ie.reset(),K.cloth.reset(),K.legs.setEnabled(!1),K.updatePose(0),Pe.setHosieryPreset("original"),Pe.setStockingsVisible(K.def.defaultStockingsVisible),Pe.setRain(!1,{density:1,size:1,speed:1,trail:1,moisture:1,specular:1}),Pe.setStagePreset("studio"),Pe.setMirror(!1,2.5,.84),Pe.setLighting(up),Pe.setBloomEnabled(!0),Pe.setOutlinesEnabled(!0),Pe.setRimLightEnabled(!0),Pe.setAudioVolume(.75),io("quick"),_e.zoom=1,_e.updateProjectionMatrix(),K.animation.setAnimation(K.def.defaultAnimation,!0),K.animation.setExpression("LookAtIdleFacial",!0),hr.value=K.def.defaultAnimation,Va("LookAtIdleFacial"),K.resetPose(),K.capturePosture(),Si.value=li="auto",ka(K,!1),Pe.setLegReaction(!0),Wa("full"),xn("已重置"),Ss(!0))});eh.addEventListener("change",()=>Pe.setSway(eh.checked));cr.addEventListener("change",()=>Pe.setHosieryPreset(cr.value));Si.addEventListener("change",()=>{Pe.setProp(Si.value)});hr.addEventListener("change",()=>Pe.setAnimation(hr.value));Qr.addEventListener("change",()=>Pe.setExpression(Qr.value));Mp.onclick=()=>Pe.setExpression("LookAtIdleFacial");th.onchange=()=>Pe.setTouchReaction(th.checked);Ca.onchange=()=>Pe.setVoiceEnabled(Ca.checked);fa.onclick=()=>{const i=yt.voice.preview(Yi.selectedIndex);i&&(xn(Yi.selectedOptions[0].text+"　·　"+i.index+" / "+i.total),Yi.selectedIndex=i.index%i.total)};window.addEventListener("resize",()=>{const i=window.innerWidth,e=window.innerHeight,t=Math.min(window.devicePixelRatio,2),n=_e.aspect;_e.aspect=i/e,_e.updateProjectionMatrix(),ct.setPixelRatio(t),ct.setSize(i,e,!1),ui.setPixelRatio(t),ui.setSize(i,e);const s=document.querySelector(".views button.active")?.id.slice(9);ln&&s&&!Bi.active&&!Pt&&!St&&!qe&&(n<.68||_e.aspect<.68)&&Wa(s)});let ga=performance.now(),va=0,Fr=0;function VS(i){if(!ie)return;const e=St?.progress??ie.getStrain();!St&&ie.tornThisDrag?(Yd.textContent="已撕裂",Ko.style.width="100%",Ko.classList.add("hot")):(Yd.textContent=`${Math.round(e*100)}%`,Ko.style.width=`${(e*100).toFixed(1)}%`,Ko.classList.toggle("hot",e>.72));const n=ie.healing;n!==ih&&(ih=n,Ss(!0),n||xn("已修复全部破口")),Ss(),i&&(va++,Fr+=i,Fr>=.5&&(Ia=va/Fr,gp.textContent=`${Ia.toFixed(0)} FPS`,va=0,Fr=0))}function Ep(i){requestAnimationFrame(Ep);const e=ga?Math.max(0,(i-ga)/1e3):0,t=Math.min(e,.05);if(ga=i,K&&ie){zS(t);const n=Ki&&!ie.healing,s=yt.tick(),r=K.footwear.needsPose;K.footwear.advance(t),(r||n||s||K.legs.needsUpdate||K.cloth.needsUpdate)&&K.updatePose(t,n),qt.tick(t,ie.uniforms.uRainEnabled.value*(1+ie.uniforms.uRainDrops.value.x)*.6),ie.update(t),K.footwear.tick(),r&&!K.footwear.needsPose&&K.footwear.hidden&&K.animation.posture==="stand"&&K.footwear.ground(K.root),VS(e)}if(qe&&!qe.cloth&&ie?.getPinWorld(Jo)){Jo.project(_e);const n=xt.getBoundingClientRect(),s=n.left+(Jo.x*.5+.5)*n.width,r=n.top+(-Jo.y*.5+.5)*n.height;Fn(s,r,!0,!0)}Bi.tick(t),Pt?FS(t):!qe&&!St&&nt.update(),Wh(t)}function Wh(i){_e.updateMatrixWorld();const e=Math.atan2(_e.position.x-nt.target.x,_e.position.z-nt.target.z);if(Jt.update(i,e,ur==="toon"),ef.copy($o.position).normalize().transformDirection(_e.matrixWorldInverse),De.keyDirView.value.copy(ef),De.keyDirWorld.value.copy($o.position).normalize(),De.keyLightColor.value.copy($o.color).multiplyScalar($o.intensity*.24),De.camDist.value=_e.position.distanceTo(nt.target),ur==="toon"&&K){const t=De.headOrigin.value;ti.position.copy(t).addScaledVector(De.keyDirWorld.value,.95),ti.lookAt(t),ti.updateMatrixWorld(),ti.updateProjectionMatrix();const n=ct.shadowMap.autoUpdate,s=An.background;ct.shadowMap.autoUpdate=!1,An.background=null,De.hairShadowMap.value=De.dummy.value,De.hatShadowMap.value=De.dummy.value,ti.layers.set(1),ct.setRenderTarget(ql),ct.clear(),ct.render(An,ti),ct.setRenderTarget(null),De.hairShadowMap.value=De.dummy.value,De.hatShadowMap.value=De.dummy.value,ti.layers.set(2),ct.setRenderTarget(Yl),ct.clear(),ct.render(An,ti),ct.setRenderTarget(null),An.background=s,ct.shadowMap.autoUpdate=n,ql.depthTexture&&(De.hairShadowMap.value=ql.depthTexture),Yl.depthTexture&&(De.hatShadowMap.value=Yl.depthTexture),De.hairShadowMatrix.value.multiplyMatrices(ti.projectionMatrix,ti.matrixWorldInverse),De.hasHairShadow.value=1,De.hasHatShadow.value=1}else De.hasHairShadow.value=0,De.hasHatShadow.value=0;Jt.mirror.render(ct,_e),ui.render()}requestAnimationFrame(Ep);let $l="stockings",Vr=!0,Ap="quick";const At=i=>document.getElementById(i),fr=At("swatches"),oh=At("btn-unpin"),si=i=>At(i),Xh=new Map,of=i=>Math.round(i*100)+"%",$i=i=>String(i).padStart(2,"0"),GS=i=>$i(Math.floor(i))+":"+$i(Math.round(i*60)%60);function ni(i,e,t,n,s=1,r=.01,o=of,a=0){const l=document.createElement("label");l.className="control",l.innerHTML=`<span class="scale">${t}<output for="${e}"></output></span>
    <input id="${e}" type="range" min="${a}" max="${s}" step="${r}" aria-label="${t}">`;const c=l.querySelector("input"),u=l.querySelector("output");Xh.set(e,h=>{c.value=String(h),c.style.setProperty("--fill",of((h-a)/(s-a))),u.value=o(h)}),c.oninput=()=>n(c.valueAsNumber),At(i).append(l)}function io(i){Ap=i;for(const e of["quick","high","all"])At("filter-"+e).setAttribute("aria-pressed",String(i===e));for(const e of fr.querySelectorAll("button")){const t=e.dataset.preset;e.hidden=i==="high"&&an[t].category!=="thighHigh"||i==="quick"&&!qc.includes(t)}}const Rp=new Map;function WS(){ni("denier-control","hosiery-denier","厚度 · 丹尼数",t=>Pe.setHosieryConfig({denier:t}),120,1,t=>t+"D",10);const i=si("hosiery-custom-color");i.oninput=()=>Pe.setHosieryConfig({colorId:"custom",customHex:i.value});function e(t,n,s,r){const o=t==="colorId"?"color":t,a=document.createElement("button");a.dataset[o]=String(n),r?(a.style.setProperty("--chip",r),a.title=s,a.setAttribute("aria-label",s)):a.textContent=s,a.onclick=()=>Pe.setHosieryConfig({[t]:n}),Rp.set(a,l=>l[t]===n),At(o+"-options").insertBefore(a,r?i:null)}for(const t of[10,20,40,80,120])e("denier",t,t+"D");for(const t of Object.keys(Ta)){const[n,s]=Ta[t];e("colorId",t,n,s)}for(const[t,n]of[["plain","平纹"],["fishnet","渔网"],["diamond","菱格"],["floral","花卉"],["gradient","渐变"]])e("weave",t,n);for(const[t,n]of[["original","原版"],["matte","哑光"],["shimmer","微闪"],["silk","丝光"],["cotton","棉袜"]])e("finish",t,n);e("length","full","连裤袜"),e("length","thighHigh","过膝袜"),e("length","ankle","短袜"),e("cuff","lace","蕾丝"),e("cuff","stripe","双线"),e("cuff","satin","缎面"),e("cuff","rib","罗纹")}function Dt(){const i=K?.footwear,e=i?.removed.some(Boolean)&&!i.hidden;At("shoe-status").textContent=Qt?"正在脱鞋":e?i?.removed[0]?"左鞋已脱":"右鞋已脱":"鞋子";for(const l of document.querySelectorAll("[data-shoes]"))l.setAttribute("aria-pressed",e?"mixed":String(l.dataset.shoes==="off"==!!i?.hidden));for(const l of document.querySelectorAll("[data-stockings]"))l.setAttribute("aria-pressed",String(l.dataset.stockings==="on"===(i?.stockingsVisible??!0)));const t=Jt.state();for(const l of document.querySelectorAll("[data-stage]"))l.setAttribute("aria-pressed",String(t.preset===l.dataset.stage));for(const l of fr.querySelectorAll("button"))l.setAttribute("aria-pressed",String(l.dataset.preset===cr.value));const n=ie?.hosieryConfig??jc.original;for(const[l,c]of Rp)l.setAttribute("aria-pressed",String(c(n)));const s=si("hosiery-custom-color");s.value=n.customHex,s.classList.toggle("active",n.colorId==="custom"),At("cuff-options").hidden=At("hem-row").hidden=n.length==="full";const r=ie?.getRainState(),o={"hosiery-denier":n.denier,gloss:ie?.getGloss()??.35,time:t.time,azimuth:t.azimuth,"mirror-blur":t.mirrorBlur,"mirror-opacity":t.mirrorOpacity,"soft-light":t.softLight,"voice-volume":yt.voice.state().voiceVolume,volume:qt.getVolume(),breeze:K?.cloth.getState().breeze??0};for(const[l,c]of Xh)c(o[l]??r?.[l.slice(5)]??1);si("chk-rain").checked=!!r?.enabled,At("rain-controls").hidden=!r?.enabled,si("chk-lock-light").checked=t.lockLight,si("chk-mirror").checked=t.mirrorEnabled,At("mirror-controls").hidden=!t.mirrorEnabled,si("chk-rim").checked=t.rimEnabled,si("chk-bloom").checked=Da.enabled,si("chk-outlines").checked=Vr,si("chk-leg-reaction").checked=Pa,si("chk-leg-reaction").disabled=!!K&&K.animation.posture!=="stand";const a=K?.cloth.getState().pinnedCount??0;oh.disabled=!a,oh.textContent="松开固定点 · "+a}function XS(){for(const u of document.querySelectorAll("[data-shoes]"))u.onclick=()=>u.dataset.shoes==="off"?HS():void Pe.setShoes(!0).catch(h=>xn(h.message));for(const u of document.querySelectorAll("[data-stockings]"))u.onclick=()=>Pe.setStockingsVisible(u.dataset.stockings==="on");WS();const i=Object.keys(an);At("filter-all").querySelector("b").textContent=String(i.length),At("filter-high").querySelector("b").textContent=String(i.filter(u=>an[u].category==="thighHigh").length);for(const u of[...qc,...i.filter(h=>!qc.includes(h))]){const h=an[u],d=document.createElement("button"),f=document.createElement("i");f.style.background=h.swatch,d.append(f,h.label),d.dataset.preset=u,d.onclick=()=>Pe.setHosieryPreset(u),fr.append(d)}for(const u of document.querySelectorAll("[role=tab]"))u.onclick=()=>Pe.setTab(u.id.slice(4));for(const u of document.querySelectorAll("[data-stage]"))u.onclick=()=>Pe.setStagePreset(u.dataset.stage);for(const u of["quick","all","high"])At("filter-"+u).onclick=()=>io(u);io("quick"),At("btn-hem-reset").onclick=()=>Pe.resetHems(),At("btn-screenshot").onclick=Cp,At("btn-hide-hud").onclick=()=>Pe.setHudHidden(!0),At("btn-show-hud").onclick=()=>Pe.setHudHidden(!1),oh.onclick=()=>Pe.unpinAll(),ni("gloss-control","gloss","光泽度",Pe.setGloss);const e={density:"雨滴密度",size:"雨滴大小",speed:"流动速度",trail:"水痕长度",moisture:"湿润程度",specular:"高光强度"};for(const[u,h]of Object.entries(e))ni("rain-controls","rain-"+u,h,d=>Pe.setRainParams({[u]:d}),2);ni("light-controls","time","时间",u=>Pe.setLighting({time:u}),24,1/60,GS),ni("light-controls","azimuth","光线方向",u=>Pe.setLighting({azimuth:u}),360,.01,u=>Math.round(u)+"°"),ni("light-controls","soft-light","柔光补偿",u=>Pe.setLighting({softLight:u})),ni("mirror-controls","mirror-blur","倒影模糊",u=>Pe.setMirror(Jt.mirror.enabled,u),10,.1,u=>u.toFixed(1)),ni("mirror-controls","mirror-opacity","倒影浓度",u=>Pe.setMirror(Jt.mirror.enabled,void 0,u)),ni("sound-controls","voice-volume","语音音量",Pe.setVoiceVolume),ni("sound-controls","volume","织物与雨声",Pe.setAudioVolume),ni("interaction-controls","breeze","微风吹拂",Pe.setBreeze);const t={rain:Pe.setRain,"lock-light":u=>Pe.setLighting({lockLight:u}),mirror:Pe.setMirror,bloom:Pe.setBloomEnabled,outlines:Pe.setOutlinesEnabled,rim:Pe.setRimLightEnabled,"leg-reaction":Pe.setLegReaction};for(const[u,h]of Object.entries(t)){const d=si("chk-"+u);d.onchange=()=>h(d.checked)}Pe.setTab("stockings"),La(),Dt();const n=At("workbench"),s=At("panel-toggle"),r=At("instructions"),o=At("btn-help"),a=matchMedia("(max-width: 860px), (max-height: 500px)");function l(u){r.hidden=!u,o.setAttribute("aria-expanded",String(u))}function c(u){n.hidden=!u,s.setAttribute("aria-expanded",String(u)),s.setAttribute("aria-label",u?"收起设置":"展开设置"),s.querySelector("span").textContent=u?"收起":"设置",u&&a.matches&&l(!1)}c(!a.matches),a.addEventListener("change",()=>c(!a.matches)),s.onclick=()=>c(n.hidden),o.onclick=()=>{r.hidden&&a.matches&&c(!1),l(r.hidden)},document.addEventListener("keydown",u=>{u.key==="Escape"&&(r.hidden?a.matches&&c(!1):l(!1))}),xt.addEventListener("pointerdown",()=>l(!1))}function Cp(){const i=new Date,e=document.createElement("a");e.download=Ji+"-silk-"+i.getFullYear()+$i(i.getMonth()+1)+$i(i.getDate())+"-"+$i(i.getHours())+$i(i.getMinutes())+$i(i.getSeconds())+".png",e.href=Pe.captureCleanDataUrl(),e.click(),xn("已保存高清截图")}window.addEventListener("keydown",i=>{i.repeat||i.ctrlKey||i.metaKey||i.altKey||i.isComposing||(i.code==="KeyF"&&qe?.cloth&&K?.cloth.getState().activeChain&&(K.cloth.pin()?(qt.handleClothEvent("pin"),xn("已固定"),Dt()):xn("最多固定 4 处")),i.code==="Escape"&&dr(),i.code==="KeyH"&&Pe.setHudHidden(!document.body.classList.contains("hud-hidden")),i.code==="KeyP"&&!i.target?.matches("input,select,textarea,[contenteditable]")&&Cp())});const Pe={setCharacter:zh,setTouchReaction(i){th.checked=i,yt.setEnabled(i)},setVoiceEnabled(i){Ca.checked=i,yt.voice.setEnabled(i)},triggerTouchReaction(i){yt.trigger(i)},setVoiceVolume(i){yt.voice.setVolume(i)},setGloss(i){Pe.setStockingsVisible(!0),ie?.setGloss(i),Dt()},setRain(i,e){typeof i=="object"&&(e=i,i=i.enabled??!0),e&&ie?.setRainParams(e),ie?.setRainEnabled(i),Dt()},setRainParams(i){ie?.setRainParams(i),Dt()},setHemOffset(i,e){ie?.setHemOffset(i==="left"?1:i==="right"?-1:i,e)},getHemOffsets(){return ie?.hemOffsets},resetHems(){ie?.resetHems()},setStagePreset(i){Jt.setPreset(i),Dt()},setLighting(i,e,t){Jt.setLighting(typeof i=="number"?{time:i,azimuth:e,lockLight:t}:i),Dt()},setMirror(i,e,t){typeof i=="object"&&({blur:e,opacity:t}=i,i=i.enabled),Jt.mirror.enabled=i,e!==void 0&&(Jt.mirror.blur=Te.clamp(e,0,10)),t!==void 0&&(Jt.mirror.opacity=Te.clamp(t,0,1)),Dt()},setBloomEnabled(i){Da.enabled=i,Dt()},setOutlinesEnabled(i){Vr=i,K?.setOutlinesVisible(i),Dt()},setRimLightEnabled(i){Jt.setRimLightEnabled(i),Dt()},setBreeze(i){K?.cloth.setBreeze(i),Dt()},setLegReaction(i){Pa=i,K?.legs.setEnabled(i&&K.animation.posture==="stand"),Dt()},setAudioVolume(i){qt.setVolume(i),navigator.userActivation.isActive&&qt.unlock(),Dt()},audioEvent(i){qt.handleFabricEvent(i)},setTab(i){$l=i;for(const e of document.querySelectorAll("[role=tab]")){const t=e.id.slice(4);e.setAttribute("aria-selected",String(i===t)),At(t).hidden=i!==t}document.querySelector(".content").scrollTop=0},setHudHidden(i){document.body.classList.toggle("hud-hidden",i),i&&document.activeElement?.blur()},captureCleanDataUrl(){return Wh(0),xt.toDataURL("image/png")},unpinAll(){K?.cloth.unpinAll(),Dt()},legDiagnostics(){return K?.legs.getDiagnostics()},clothState(){return K?.cloth.getState()},dragClothSample(i="cape"){if(!K)return null;const e=new wa;for(const t of K.cloth.samples(i)){const n=t.project(_e);if(!(Math.abs(n.x)>.96||Math.abs(n.y)>.96||n.z>1)&&(e.setFromCamera(new fe(n.x,n.y),_e),sh(e).cloth?.node.kind===i))return[(n.x*.5+.5)*xt.clientWidth,(.5-n.y*.5)*xt.clientHeight]}return null},get ready(){return ln},summary(){return!K||!ie?null:{character:Ji,characters:Object.keys(Aa),renderMode:ur,outlines:Vr&&K.renderMode==="toon"?K.outlineCount:0,parts:K.parts,meshCount:K.meshes.length,boneCount:K.boneCount,separateUnderlayGeometry:ie.underlayGeometry!==null&&ie.underlayGeometry!==ie.geometry,stockings:{material:K.stockings.material.name,vertices:ie.vertexTotal,triangles:ie.triangleTotal,hasDetailNormal:ie.uniforms.uHasDetailNormal.value>.5,presets:Object.keys(an)}}},chartScreenPoint(i,e,t){const n=ie?.chartPoint(i,e,t);return!n||!ie?null:(ie.mesh.localToWorld(n).project(_e),[(n.x*.5+.5)*xt.clientWidth,(.5-n.y*.5)*xt.clientHeight])},auditDamage(){return ie?.auditDamage()},focusKnit(i,e,t){if(!ie)return;const n=t&&ie.chartPoint(...t),s=n?ie.mesh.localToWorld(n):ie.anchorWorld();s&&(Pt=null,nt.target.copy(s),_e.position.copy(s).addScaledVector(new P(...i).normalize(),.5),_e.zoom=Math.tan(Te.degToRad(_e.fov*.5))/e,_e.updateProjectionMatrix(),_e.lookAt(s),_e.updateMatrixWorld())},setView(i){Pt=null,nt.enabled=!0,_e.zoom=1,_e.updateProjectionMatrix(),Bi.set(!1),Na();const e=Ga(i);_e.position.copy(e.pos),nt.target.copy(e.target),nt.update(),to(i)},setCamera(i,e){to("free"),Pt=null,nt.enabled=!0,_e.zoom=1,_e.updateProjectionMatrix(),Na(),_e.position.set(i[0],i[1],i[2]),nt.target.set(e[0],e[1],e[2]),nt.update()},setRenderMode(i){no(i,!1)},setHosieryConfig(i){ie&&(Pe.setStockingsVisible(!0),ie.setHosieryConfig(i),cr.value=ie.hosieryPreset,ie.hosieryConfig.length!=="thighHigh"&&Ap==="high"&&io("all"),Dt())},setHosieryPreset(i){ie&&(i==="original"&&yt.clear(),Pe.setStockingsVisible(!0),ie.setHosieryPreset(i),cr.value=i,fr.querySelector('[data-preset="'+i+'"]')?.hidden&&io("all"),Dt(),$l==="stockings"&&fr.querySelector("[aria-pressed=true]")?.scrollIntoView({block:"nearest"}))},setSway(i){Ki=i,eh.checked=i},resetPose(){yt.clear(),K?.resetPose()},seatAudit(){return K?.seatAudit()},setFreeCamera(i){Bi.set(i)},setShoeDragProgress(i,e){if(!K||!ie||qe||Qt||!ln||i!==0&&i!==1||K.footwear.removed[i]||!Number.isFinite(e))return!1;if(!St){if(K.footwear.needsPose)return!1;St={pointerId:-1,side:i,x:0,y:0,scale:0,progress:0},K.footwear.begin(i,ie),yt.trigger("shoeDrag")}return St.side!==i?!1:(Gh(e),!0)},releaseShoeDrag(i=!0){es(i)},sockScreenPoint(i,e="instep"){if(!ie||!K)return null;_e.updateMatrixWorld();const t=new wa,n=xt.getBoundingClientRect();for(const s of ie.footSamples(i,e)){const r=s.clone().project(_e);if(Math.abs(r.x)>.93||Math.abs(r.y)>.91||r.z>1)continue;t.setFromCamera(new fe(r.x,r.y),_e);const o=sh(t).hit;if(!o?.foot||(o.bind.x>0?0:1)!==i||o.pointWorld.distanceTo(s)>.008)continue;const a=K.footwear.pick(t);if(!(a&&a.distance<=o.pointWorld.distanceTo(t.ray.origin)+.001))return{x:n.left+(1+r.x)*n.width/2,y:n.top+(1-r.y)*n.height/2,world:o.pointWorld.toArray(),bind:o.bind.toArray(),pixelsPerMeter:n.height*_e.zoom/(2*_e.position.distanceTo(o.pointWorld)*Math.tan(Te.degToRad(_e.fov/2)))}}return null},shoeScreenPoint(i){_e.updateMatrixWorld();const e=ie&&K?.footwear.sample(i,_e,ie);if(!e)return null;const t=xt.getBoundingClientRect();return[t.left+(1+e.x)*t.width/2,t.top+(1-e.y)*t.height/2]},reviewBounds(){if(!K)return;_e.updateMatrixWorld();const i=new P,e=n=>{let s=1/0,r=-1/0;for(const o of n)for(let a=0;a<o.geometry.attributes.position.count;a++)o.getVertexPosition(a,i).applyMatrix4(o.matrixWorld).project(_e),s=Math.min(s,i.y),r=Math.max(r,i.y);return[s,r]},t=K.footwear.bounds(_e);return{head:e([...K.hatMeshes,...K.hairMeshes]),face:e(K.faceMeshes),feet:[t[0][1],t[1][1]]}},footBounds(i=!1){return _e.updateMatrixWorld(),K?.footwear.bounds(i?_e:void 0)},footAudit(i=!1){return K?.footwear.audit(i)},setStockingsVisible(i){!K||!ie||K.footwear.stockingsVisible===i||(qe&&!qe.cloth&&Ms(new PointerEvent("pointercancel",{pointerId:qe.pointerId})),K.footwear.setStockings(i,ie),K.animation.posture==="stand"&&K.footwear.hidden&&K.footwear.ground(K.root),Dt())},async setShoes(i){await Pe.setFootwear(i?"shoes":K?.footwear.stockingsVisible?"socked":"barefoot")},async setFootwear(i){if(!K||!ie)return;dr();const e=K;qe&&!qe.cloth&&Ms(new PointerEvent("pointercancel",{pointerId:qe.pointerId})),es(),await e.footwear.set(i,ie),e===K&&(e.updatePose(0),e.footwear.tick(),e.animation.posture==="stand"&&e.footwear.ground(e.root),Dt())},async setProp(i){if(i!=="auto"&&i!=="none"&&(await Ni.ready,!Ni.getManifest().some(t=>t.id===i))){xn("家具不可用");return}if(Si.value=li=i,!K)return;const e=K.animation.posture;if(i==="none"&&(e==="sit"||e==="lie"))Pe.setAnimation(K.def.defaultAnimation);else if(i!=="auto"&&i!=="none"&&(e==="stand"||e==="squat"))Pe.setAnimation(i.startsWith("bed")?"LieLapPillow":"SitLoop");else{await ka(K,e!=="stand");return}await rf},setAnimation(i){if(!K)return;const e=K.animation.posture,t=K.animation.id!==i,n=K.animation.setAnimation(i,!Ki);return hr.value=i,t&&dr(),t&&(n!=="stand"||e!=="stand")?(es(),qe&&Ms(new PointerEvent("pointercancel",{pointerId:qe.pointerId})),K.legs.setEnabled(Pa&&n==="stand"),K.updatePose(0),K.capturePosture(),(n==="stand"||n==="squat")&&li!=="none"&&(Si.value=li="auto"),rf=ka(K,!0),Dt()):(K.updatePose(0),t&&n==="stand"&&K.footwear.ground(K.root)),n},setExpression(i){K&&(yt.clear(),K.animation.setExpression(i,!Ki),Va(i),K.updatePose(0))},setBlink(i){K?.animation.setBlink(i),K?.updatePose(0)},setLookAt(i,e){K?.animation.setLookAt(i,e,!Ki),K?.updatePose(0)},animationSummary(){return K?{...K.animation.summary(),frozen:!Ki||!!ie?.healing}:null},pickVertex(i,e){return ie?ie.pickVertex(i,e):-1},screenOfVertex(i){if(!ie)return[0,0];const e=new P;ie.mesh.getVertexPosition(i,e),ie.mesh.localToWorld(e),e.project(_e);const t=xt.getBoundingClientRect();return[t.left+(e.x*.5+.5)*t.width,t.top+(-e.y*.5+.5)*t.height]},regionCheck(){return ie?ie.regionCheck():null},tearScreenPoint(i){if(!ie)return null;const e=new P;if(!ie.tearAnchorPosition(i,e))return null;ie.mesh.localToWorld(e),e.project(_e);const t=xt.getBoundingClientRect();return[t.left+(e.x*.5+.5)*t.width,t.top+(-e.y*.5+.5)*t.height]},isHoleAtScreen(i,e){if(!ie)return!1;eo(i,e),kn.setFromCamera(Qi,_e);const t=ie.raycast(kn);return t?ie.isInHole3D(t.anchorRest,t.foot):!1},state(){return ie?{character:Ji,footwear:K?.footwear.mode??"shoes",shoesRemoved:K?[...K.footwear.removed]:[!1,!1],shoeDragging:!!St,shoeAssist:!!Qt,shoeMoving:!!K?.footwear.needsPose,handStyle:"bare",...K?.footwear.hand?.state(),shoeDragProgress:K?.footwear.progress??0,footKnit:ie.footState(),barefootLoaded:K?.footwear.loaded??!1,footSkinVisible:K?.footwear.visibleSides??[!1,!1],shoesHidden:K?.footwear.hidden??!1,stockingsVisible:K?.footwear.stockingsVisible??!0,legStockingsVisible:K?.stockings.visible??!1,sockVisible:K?.footwear.sockVisible??!1,shoeProgress:K?.footwear.progress??0,posture:K?.animation.posture,prop:pa,propMode:li,seat:K?.seat,characterOffset:K?.root.position.toArray(),hemTop:ie.hemTop,fps:Number(Ia.toFixed(1)),hosieryPreset:ie.hosieryPreset,hosieryConfig:ie.hosieryConfig,gloss:ie.getGloss(),hemOffsets:ie.hemOffsets,hemDragging:ie.isHemDragging(),rain:ie.getRainState(),stage:Jt.state().preset,lighting:Jt.state(),mirrorEnabled:Jt.mirror.enabled,mirrorBlur:Jt.mirror.blur,mirrorOpacity:Jt.mirror.opacity,bloom:Da.enabled,outlines:Vr,legReaction:K?.legs.enabled,cloth:K?.cloth.getState(),audioVolume:qt.getVolume(),tab:$l,touchReaction:yt.state(),hudHidden:document.body.classList.contains("hud-hidden"),tears:ie.getTearStates(),damage:ie.damageState,redoCount:ie.redoCount,waves:ie.getWaveStates(),strain:ie.getStrain(),healing:ie.healing,camera:{moving:Pt!==null,free:Bi.active,pos:_e.position.toArray().map(i=>Number(i.toFixed(4))),target:nt.target.toArray().map(i=>Number(i.toFixed(4)))},renderInfo:{memory:{...ct.info.memory},programs:ct.info.programs?.length??0,calls:bp,triangles:wp}}:null}};ah||(window.__fabric=Pe);XS();zh("munin").catch(console.error);
